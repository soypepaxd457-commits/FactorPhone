"use server";

import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { draftCatalog, localPreviewEnabled } from "../../lib/catalog/read-catalog";
import { calculate, cancel, history, ownerHash, reserve, transact, type Item, type Delivery } from "../../lib/checkout/sandbox";

type Operation = { kind: "list" } | { kind: "cancel"; id: string } |
  { kind: "quote"; items: Item[]; delivery: Delivery } |
  { kind: "confirm"; items: Item[]; delivery: Delivery; total: number; request: string };

export async function checkout(action: Operation) {
  if (!localPreviewEnabled()) return { error: "Simulación desactivada." } as const;
  try {
    const jar = await cookies();
    let token = jar.get("fp-guest")?.value;
    if (!token) {
      if (action.kind === "list") return { orders: [] as import("../../lib/checkout/sandbox").Receipt[] };
      if (action.kind !== "quote") return { error: "Sesión vencida. Vuelve a revisar tu pedido." } as const;
      token = randomUUID();
      jar.set("fp-guest", token, { httpOnly: true, sameSite: "strict", path: "/", maxAge: 86400 * 7 });
    }
    const owner = ownerHash(token);
    const product = (await draftCatalog(true)).find(item => item.mode === "sample")!;
    if (action.kind === "quote") return { quote: calculate(product, action.items, action.delivery), request: randomUUID() } as const;
    mkdirSync(".factor-phone", { recursive: true });
    const orders = transact(".factor-phone/checkout-demo.sqlite", db => {
      if (action.kind === "list") return history(db, owner);
      if (action.kind === "cancel") return cancel(db, owner, action.id);
      if (action.kind !== "confirm" || !/^[a-f0-9-]{36}$/.test(action.request)) throw Error("Pedido inválido.");
      return reserve(db, product, owner, action.request, action.items, action.delivery, action.total);
    });
    return { orders } as const;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    return { error: /^(Revisa |El total |Ya hay |Reserva no |Selección )/.test(message) ? message : "No se pudo completar la prueba. Inténtalo de nuevo." } as const;
  }
}
