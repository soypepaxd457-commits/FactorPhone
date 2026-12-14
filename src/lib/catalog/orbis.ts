import { normalizeSearch } from "./search.ts";
import type { SelectionDevice } from "./comparison.ts";

export type Guide = "catalog" | "compare" | "offers" | "search" | "budget" | "specs";
export type Reply = { text: string; guide?: Guide; link?: string; close?: boolean; cancel?: boolean };
export const destinations: Record<Guide, string> = {
  catalog: '.primary-nav a[href="/celulares"]',
  compare: '.tools a[href="/comparar"]',
  offers: '.primary-nav a[href="/ofertas"]',
  search: "#search",
  budget: "#presupuesto input[name=max]",
  specs: "#ficha-tecnica summary",
};
export function interpret(input: string, device: SelectionDevice | null, brands: string[]): Reply {
  const q = normalizeSearch(input);
  if (/\b(cancela(r)?|deten|cancelar guia)\b/.test(q)) return { text:"Guía cancelada.", cancel:true };
  if (/\b(cierra|cerrar|minimiza)( (la )?ayuda| orbis| el asistente)?$/.test(q)) return { text:"", close:true };
  if (/\b(abre|abrir|muestra) (la ayuda|orbis|el asistente)\b/.test(q)) return {text:"Estoy aquí. ¿Qué quieres consultar?"};
  if (/\b(comprar|pagar|ordenar|reservar)\b/.test(q) && !/\b(presupuesto|barat[oa])\b/.test(q))
    return {text:"Puedo ayudarte a encontrar un equipo. Para comprar o reservar, usa los controles de la tienda."};
  if (/\bcompar(ar|acion|a)\b/.test(q)) return {guide:"compare",link:"/comparar",text:"Aquí está Comparar. En la ficha de cada celular, pulsa Comparar para añadirlo."};
  if (/\b(ofertas?|promociones?)\b/.test(q)) return {guide:"offers",link:"/ofertas",text:"Aquí puedes consultar las ofertas vigentes."};
  if (/\b(catalogo|ver (celulares|telefonos)|donde estan los (celulares|telefonos))\b/.test(q)) return {guide:"catalog",link:"/celulares",text:"Por aquí, toca este botón"};
  const brand = brands.find(name => (" "+q+" ").includes(" "+normalizeSearch(name)+" "));
  if (brand || /\b(busca(r)?|encuentra|marca)\b/.test(q) && !/\b(jugar|bateria|economica|barat[oa])\b/.test(q))
    return {guide:"search",link:brand ? "/celulares?q="+encodeURIComponent(brand) : "/celulares",text:brand ? "Busca "+brand+" aquí o abre sus resultados." : "Escribe el nombre, marca o modelo en este buscador."};
  if (/\b(economica|economico|barat[oa]|alternativa|presupuesto)\b/.test(q)) {
    const cents = device?.values.price?.replace(/[^\d.]/g,"");
    return cents && device?.mode === "published"
      ? {guide:"budget",link:"/celulares?max="+encodeURIComponent(String(Number(cents)-.01))+"&stock=disponible&orden=menor-precio",text:"Puedes filtrar por precios confirmados inferiores al de este equipo. Revisa el stock de los resultados."}
      : {guide:"budget",link:"/#presupuesto",text:"Sin un precio confirmado no puedo afirmar qué equipo sale más barato. Puedes filtrar por presupuesto."};
  }
  const tech = q.match(/\b(antu[t]?u|rendimiento|juegos?|jugar|bateria|autonomia|especificaciones|caracteristicas|ram|procesador|almacenamiento)\b/);
  if (tech) {
    if (!device) return {text:"Abre la vista rápida o la ficha de un celular para revisar sus datos.",link:"/celulares"};
    const { values } = device;
    if (tech[0] === "bateria" || tech[0] === "autonomia") return {text: values.bateria
      ? "Batería indicada: "+values.bateria+". El catálogo no indica horas de autonomía medidas."
      : "La ficha no incluye una capacidad ni horas de autonomía confirmadas."};
    const parts = [values.processor, values.ram && values.ram+" de RAM", values.storage && values.storage+" de almacenamiento",values.antutu && "AnTuTu: "+values.antutu].filter(Boolean);
    return {text:(parts.length ? device.name+": "+parts.join(" · ")+". " : "Faltan especificaciones confirmadas. ")+
      (/\b(juego|juegos|jugar)\b/.test(q) ? "El catálogo no incluye pruebas de FPS en juegos." : ""),
      link:/\b(especificaciones|caracteristicas)\b/.test(q) ? device.ref.path+"#ficha-tecnica" : undefined};
  }
  return {text:"Puedo orientarte al catálogo, ofertas o comparador, buscar una marca y consultar los datos de una ficha. ¿Qué necesitas?"};
}

