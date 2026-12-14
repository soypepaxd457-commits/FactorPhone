"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { navigation } from "../shop-preview";

export function StoreNavigation() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  function link([name,href]: readonly [string,string]) {
    return <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={close}>{name}</Link>;
  }
  return <nav className="primary-nav" aria-label="Navegación principal">
    {link(["Catálogo", "/celulares"])}
    {link(navigation[6])}
    <details ref={menu} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => { if (e.key === "Escape") { close(); menu.current?.querySelector("summary")?.focus(); } }}>
      <summary>Explorar</summary>
      <div className="nav-menu">
        <strong>Encontrar un celular</strong>
        {link(["Por gama", "/#gamas"])}
        {link(["Por marca", "/#marcas"])}
        {link(["Por presupuesto", "/#presupuesto"])}
        <strong>Más de la tienda</strong>
        {navigation.slice(7).map(link)}
        {link(["Mi cuenta", "/cuenta"])}
        <details><summary>Ayuda</summary>{link(["System · Configuración", "/system"])}</details>

      </div>
    </details>
  </nav>;
}
