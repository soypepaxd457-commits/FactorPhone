"use client";

import Link from "next/link";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main id="contenido" className="shell route-page">
      <section className="shop-state">
      <h1>No se pudo cargar la página</h1>
      <p>Intenta cargar esta página de nuevo o vuelve al catálogo.</p>
      <div className="shop-state-actions"><button className="button" type="button" onClick={reset}>Reintentar</button><Link href="/celulares">Volver al catálogo</Link></div>
      </section>
    </main>
  );
}
