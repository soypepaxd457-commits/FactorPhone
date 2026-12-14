"use client";

import { usePathname } from "next/navigation";

export default function Loading() {
  const path = usePathname();
  const home = path === "/";
  const product = /^\/(?:demo\/)?celulares\/[^/]+\/[^/]+$/.test(path);
  return (
    <main id="contenido" className="shell route-page route-loading" aria-busy="true">
      <p className="sr-only" role="status">Cargando…</p>
      <div aria-hidden="true">
        {home ? <div className="hero loading-hero">
          <div className="loading-hero-copy">
            <div className="route-placeholder route-placeholder-title" />
            <div className="route-placeholder route-placeholder-title" />
            <div className="route-placeholder loading-action" />
          </div>
          <div className="route-placeholder loading-orb" />
        </div> : product ? <div className="loading-product">
          <div className="route-placeholder route-placeholder-card" />
          <div className="route-placeholder route-placeholder-card" />
        </div> : <>
          <div className="route-placeholder route-placeholder-title" />
          <div className="route-placeholder route-placeholder-bar" />
        </>}
        {!product && <div className="route-placeholder-grid">
          {[1, 2, 3, 4].map(item => <span key={item} className="route-placeholder route-placeholder-card" />)}
        </div>}
      </div>
    </main>
  );
}
