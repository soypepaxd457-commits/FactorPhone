import { NextRequest, NextResponse } from "next/server";
import { authorized, database, issue, login } from "../../../lib/admin/account";
import { adjustStock, createDraft, entries, revertChange, update } from "../../../lib/admin/catalog";
import { localPreviewEnabled, originalDrafts } from "../../../lib/catalog/read-catalog";

const cookie = "fp-admin";
function reply(data: unknown, status = 200) {
  return NextResponse.json(data, {status, headers: { "Cache-Control":"private, no-store" }});
}
async function handle(request: NextRequest) {
  if (!localPreviewEnabled() || !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(request.headers.get("host") ?? ""))
    return reply({error:"Acceso local únicamente."},404);
  const bearer = request.headers.get("authorization");
  const agent = bearer !== null;
  const method = request.method;
  if (method !== "GET" && (request.headers.get("content-type") !== "application/json" ||
      (!agent && request.headers.get("origin") !== "http://" + request.headers.get("host"))))
    return reply({error:"Origen inválido."},403);
  const db = database();
  try {
    const body = method === "GET" ? {} : await request.json();
    if (!agent && method === "POST" && body.action === "login") {
      const token = await login(db, String(body.email), String(body.password));
      if (!token) return reply({error:"No se pudo iniciar sesión. Revisa las credenciales. Tras cinco intentos espera cinco minutos."},401);
      const response = reply({ok:true});
      response.cookies.set(cookie, token, { httpOnly:true, sameSite:"strict", path:"/api/system", maxAge:3600 });
      return response;
    }
    const role = agent ? "agent" : "admin";
    const token = agent ? (/^Bearer [a-f0-9]{64}$/.test(bearer) ? bearer.slice(7) : "") : request.cookies.get(cookie)?.value ?? "";
    if (!authorized(db,token,role)) return reply({error:"Inicia sesión para continuar."},401);
    if (!agent && method === "POST") {
      if (body.action === "logout") {
        db.exec("DELETE FROM access WHERE role='admin'");
        const response = reply({ok:true});
        response.cookies.set(cookie,"",{path:"/api/system",maxAge:0});
        return response;
      }
      if (body.action === "issue") return reply({token:issue(db,"agent")});
      if (body.action === "revoke") {
        db.exec("DELETE FROM access WHERE role='agent'");
        return reply({ok:true});
      }
    }
    const products = await originalDrafts();
    if (!authorized(db,token,role)) return reply({error:"Sesión vencida."},401);
    if (!agent && method === "POST") {
      if (body.action === "create") return reply(createDraft(db,products,body),201);
      if (body.action === "stock") return reply(adjustStock(db,products,body.sku,body.revision,body.delta));
      if (body.action === "revert") return reply(revertChange(db,products,body.sku,body.revision));
    }
    if (method === "GET") {
      const catalog = entries(db, products);
      if (agent) return reply({catalog});
      const history = db.prepare("SELECT id,sku,actor,created,previous,record FROM changes ORDER BY id DESC LIMIT 20").all()
        .map(row => {
          const previous = JSON.parse(String(row.previous));
          const record = JSON.parse(String(row.record));
          const keys = Object.keys(record).filter(k => JSON.stringify(record[k]) !== JSON.stringify(previous[k]));
          return { id:row.id, sku:row.sku, actor:row.actor, created:row.created, keys, canRevert:!!previous.name, stockBefore:previous.stock, stockAfter:record.stock };
        });
      const expires = db.prepare("SELECT expires FROM access WHERE role='agent' AND expires>?").get(Date.now())?.expires;
      return reply({catalog,history,expires});
    }
    if (method === "PATCH") {
      return reply(update(db,products,role,body.sku,body.revision,body.patch));
    }
    return reply({error:"Operación no permitida."},403);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    return reply({error:/^(Recarga|Campo|Precio|Cantidad|Capacidad|Revisa|Texto|Ficha|AnTuTu|Introduce|El monto)/.test(message)
      ? message : "Revisa los datos e inténtalo de nuevo."},400);
  } finally { db.close(); }
}
export { handle as GET, handle as POST, handle as PATCH };
