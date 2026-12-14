"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Entry, Fields } from "../../lib/admin/catalog";
import { rangeLabel } from "../../lib/catalog/view-model";
import { normalizeSearch } from "../../lib/catalog/search";
import { technicalGroups } from "../../lib/catalog/comparison";

type Data = {
  catalog: Entry[];
  expires?: number;
  history: { id:number; actor:string; sku:string; created:number; keys:string[]; canRevert:boolean; stockBefore?:number | null; stockAfter:number | null }[];
};
const labels: Record<string,string> = {
  name:"Modelo", brand:"Marca", price:"Precio (RD$)", stock:"Unidades disponibles",
  color:"Color", processor:"Procesador", ram:"RAM (GB)", storage:"Almacenamiento (GB)",
  score:"AnTuTu", version:"Versión", source:"Fuente de AnTuTu", biography:"Descripción",
  range:"Gama", hidden:"Visibilidad", details:"Ficha técnica",
};

export function Console() {
  const router = useRouter();
  const [data,setData] = useState<Data>();
  const [busy,setBusy] = useState(true);
  const [notice,setNotice] = useState("");
  const [search,setSearch] = useState("");
  const [view,setView] = useState("all");
  const [adding,setAdding] = useState<"new" | "copy">();
  const [sku,setSku] = useState("");
  const [token,setToken] = useState("");
  const [dirty,setDirty] = useState(false);
  const selected = data?.catalog.find(row => row.sku === sku) ?? data?.catalog[0];
  const counts = {
    all: data?.catalog.length ?? 0,
    hidden: data?.catalog.filter(row => row.data.hidden).length ?? 0,
    low: data?.catalog.filter(row => row.data.stock !== null && row.data.stock >= 1 && row.data.stock <= 3).length ?? 0,
    empty: data?.catalog.filter(row => row.data.stock === 0).length ?? 0,
    pending: data?.catalog.filter(row => row.data.stock === null).length ?? 0,
  };
  const list = data?.catalog.filter(({sku,data:d}) => {
    if (!normalizeSearch([sku,d.brand,d.name].join(" ")).includes(normalizeSearch(search))) return false;
    if (view === "hidden") return d.hidden;
    if (view === "low") return d.stock !== null && d.stock >= 1 && d.stock <= 3;
    if (view === "empty") return d.stock === 0;
    if (view === "pending") return d.stock === null;
    return true;
  });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/system",{signal:controller.signal,cache:"no-store"}).then(async response => {
      if (response.ok) setData(await response.json());
    }).catch(() => { if (!controller.signal.aborted) setNotice("No se pudo cargar el panel."); })
      .finally(() => { if (!controller.signal.aborted) setBusy(false); });
    return () => controller.abort();
  }, []);

  async function act(action:string, payload:object = {}) {
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/system", {
        method:action === "save" ? "PATCH" : "POST",
        headers:{"Content-Type":"application/json"}, body:JSON.stringify({action,...payload}),
      });
      const result = await response.json();
      if (response.status === 401 || action === "logout") {
        setData(undefined);
        setToken("");
        setDirty(false);
      }
      if (!response.ok) return setNotice(result.error);
      if (action === "logout") return;
      if (action === "issue" || action === "revoke") setToken(result.token ?? "");
      if (action === "create") {
        setAdding(undefined);
        setSku(result.sku);
        setView("all");
        setSearch("");
      }
      if (["create","save","stock","revert"].includes(action)) {
        setDirty(false);
        router.refresh();
        setNotice(action === "create" ? "Borrador creado y oculto." : action === "revert" ? "Se restauró la versión anterior." : "Cambios guardados.");
      }
      const fresh = await fetch("/api/system",{cache:"no-store"});
      if (fresh.ok) setData(await fresh.json());
      else setNotice("Actualiza la página para consultar el catálogo.");
    } catch { setNotice("Comprueba tu conexión y vuelve a cargar el panel."); }
    finally { setBusy(false); }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    const form = new FormData(event.currentTarget);
    const text = (key:string) => String(form.get(key) ?? "").trim();
    const number = (key:string) => text(key) ? Number(text(key)) : null;
    const patch: Fields = {
      name:text("name"),brand:text("brand"),range:text("range") as Fields["range"],
      price:text("price"),stock:number("stock"),hidden:form.has("hidden"),biography:text("biography"),
      color:text("color"),processor:text("processor"),ram:number("ram"),storage:number("storage"),
      score:number("score"),version:text("version"),source:text("source"),
      details:Object.fromEntries(technicalGroups.map(([,id])=>[id,text(id)])),
    };
    void act("save",{sku:selected.sku,revision:selected.revision,patch});
  }

  if (!data || !selected) return <form className="login-box" onSubmit={event => {
    event.preventDefault();
    void act("login", Object.fromEntries(new FormData(event.currentTarget)));
  }}>
    <p>Factor Phone · System</p><h1>Administración</h1>
    <label>Correo<input name="email" autoComplete="username" type="email" required /></label>
    <label>Contraseña<input name="password" autoComplete="current-password" type="password" required /></label>
    <button className="button" disabled={busy}>Iniciar sesión</button>
    <p role="status">{notice}</p>
  </form>;

  const d = selected.data;
  function field(key: keyof Fields, type="text") {
    return <label key={key}>{labels[key]}
      <input name={key} type={type} step={key==="price" ? "0.01" : undefined} min={type==="number"?0:undefined}
        defaultValue={String(d[key] ?? "")} required={key==="brand" || key==="name"} />
    </label>;
  }
  return <>
    <div className="system-title"><div><p>System · Administración local</p><h1>Catálogo</h1></div>
      <button className="button" disabled={busy} onClick={()=>act("logout")}>Cerrar sesión</button></div>
    <div className="system-toolbar">
      <button className="button" disabled={busy || dirty} onClick={()=>setAdding("new")}>Nuevo dispositivo</button>
      <button className="button" disabled={busy || dirty} onClick={()=>setAdding("copy")}>Duplicar seleccionado</button>
    </div>
    <div className="system-metrics" aria-label="Resumen de inventario">
      {([["all","Dispositivos"],["hidden","Ocultos"],["low","Stock bajo"],["empty","Agotados"],["pending","Stock pendiente"]] as const).map(([key,label])=>
        <button key={key} type="button" aria-pressed={view===key} onClick={()=>setView(key)}><strong>{counts[key]}</strong>{label}</button>)}
    </div>
    {adding && <form className="system-extra" onSubmit={event=>{
      event.preventDefault();
      const fields = Object.fromEntries(new FormData(event.currentTarget));
      void act("create",{...fields,...(adding === "copy" ? {copy:selected.sku} : {})});
    }}>
      <h2>{adding === "copy" ? "Duplicar "+selected.data.name : "Nuevo dispositivo"}</h2>
      <p>El equipo empieza oculto, con precio y stock pendientes.</p>
      <div className="system-fields">
        <label>Modelo<input name="name" required maxLength={120}/></label>
        {adding === "new" && <>
          <label>Marca<input name="brand" required maxLength={60}/></label>
          <label>Gama<select name="range">{Object.entries(rangeLabel).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        </>}
      </div>
      <div className="system-toolbar"><button className="button" disabled={busy || dirty}>Crear borrador</button>
      <button type="button" disabled={busy} onClick={()=>setAdding(undefined)}>Cancelar</button></div>
      <p role="status">{notice}</p>
    </form>}
    <div className="system-layout">
      <section className="system-list">
        <label>{list?.length} dispositivos<input type="search" placeholder="Marca, modelo o SKU" value={search} onChange={e=>setSearch(e.target.value)} /></label>
        {!list?.length && <p>No hay equipos con ese filtro.</p>}
        <div>{list?.map(row=><button key={row.sku} disabled={busy} aria-pressed={row.sku===selected.sku} onClick={()=>{
          if (row.sku === selected.sku) return;
          if (dirty && !confirm("¿Descartar los cambios sin guardar?")) return;
          setDirty(false); setSku(row.sku); setNotice("");
        }}>
          {row.image ? <Image src={row.image} alt="" width={40} height={48}/> : <span className="system-no-photo" aria-hidden="true">▯</span>}
          <span>{row.data.brand} {row.data.name}<small>{row.data.hidden ? "Oculto" : row.data.stock === null ? "Stock pendiente" : row.data.stock+" unidades"}</small></span>
        </button>)}</div>
      </section>
      <form className="system-editor" key={selected.sku+":"+selected.revision} onSubmit={save} onChange={()=>setDirty(true)}>
        <p>{selected.sku} · Vista de prueba</p><h2>{d.name}</h2>
        <div className="system-fields">
          {field("price","number")}{field("stock","number")}{field("brand")}{field("name")}
          <label>Gama<select name="range" defaultValue={d.range}>{Object.entries(rangeLabel).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
          {field("color")}{field("processor")}{field("ram","number")}{field("storage","number")}
        </div>
        <label>Descripción<textarea name="biography" defaultValue={d.biography}/></label>
        <details><summary>Ficha técnica y AnTuTu</summary>
          <div className="system-fields">
            {field("score","number")}{field("version")}{field("source","url")}
            {technicalGroups.map(([label,id])=><label key={id}>{label}<input name={id} defaultValue={d.details[id]}/></label>)}
          </div>
        </details>
        <label className="visibility"><input name="hidden" type="checkbox" defaultChecked={d.hidden}/> Ocultar este dispositivo en la tienda</label>
        <div className="system-save"><button className="button" disabled={busy || !dirty}>Guardar cambios</button>
          <span role="status">{notice}</span></div>
      </form>
    </div>
    <details className="system-extra"><summary>Ajustar inventario de {d.name}</summary>
      {d.stock === null ? <p>Guarda primero el total contado en «Unidades disponibles».</p> : <form key={selected.sku+":"+selected.revision} onSubmit={event=>{
        event.preventDefault();
        const delta = Number(new FormData(event.currentTarget).get("delta"));
        void act("stock",{sku:selected.sku,revision:selected.revision,delta});
      }}>
        <p>Stock actual: <strong>{d.stock}</strong>. Usa un número negativo para registrar una salida.</p>
        <label>Ajuste de unidades<input type="number" name="delta" placeholder="Ej. 5 o -2" required/></label>
        <button className="button" disabled={busy || dirty}>Aplicar ajuste</button>
      </form>}
    </details>
    <details className="system-extra"><summary>Acceso para IA</summary>
      <p>Permite consultar el catálogo y modificar precios, stock, color y especificaciones durante una hora. Generar una nueva llave invalida la anterior.</p>
      <p>{data.expires ? "Activa hasta "+new Date(data.expires).toLocaleTimeString() : "Desactivado"}</p>
      <button className="button" disabled={busy || dirty} onClick={()=>act("issue")}>Generar llave</button>
      {data.expires && <button className="button" disabled={busy || dirty} onClick={()=>act("revoke")}>Revocar</button>}
      {token && <label>Llave privada · Guárdala en el gestor de secretos de la integración<input readOnly value={token} onFocus={e=>e.target.select()} /></label>}
    </details>
    <details className="system-extra"><summary>Últimos cambios</summary>
      {!data.history.length && <p>Todavía no hay cambios.</p>}
      {data.history.map(row=><div className="system-history" key={row.id}>
        <p>{new Date(row.created).toLocaleString("es-DO")} · {row.actor==="admin"?"Administrador":"IA"} · {row.sku}</p>
        <p>{row.canRevert ? (row.keys.map(key=>labels[key]).join(", ") || "Sin diferencias") : "Borrador creado"}
          {row.keys.includes("stock") && row.canRevert && ` · Stock: ${row.stockBefore ?? "pendiente"} → ${row.stockAfter ?? "pendiente"}`}</p>
        {row.canRevert && data.catalog.some(entry=>entry.sku===row.sku && entry.revision===row.id) &&
          <button className="button" disabled={busy || dirty} onClick={()=>{
            if (confirm("¿Restaurar la versión anterior de este dispositivo?")) void act("revert",{sku:row.sku,revision:row.id});
          }}>Restaurar versión anterior</button>}
      </div>)}
    </details>
  </>;
}
