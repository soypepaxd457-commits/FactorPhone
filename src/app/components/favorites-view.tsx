"use client";

import Link from "next/link";
import { selectionKey, variantHref } from "../../lib/catalog/selections";
import { DeviceLink } from "./device-browser";
import { SelectionButtons } from "./selection-buttons";
import { SelectionPicture } from "./selection-picture";
import { setSelection, useShopSelections } from "./selections-store";
import { useSelectionDevices } from "./use-selection-devices";

export function FavoritesView() {
  const { favorites } = useShopSelections();
  const { devices, pending, error } = useSelectionDevices(favorites, "favorites");
  const known = new Set(devices.map((device) => device.ref.path));
  const unavailable = favorites.filter((ref) => !known.has(ref.path));

  return (
    <main id="contenido" className="shell catalog-main">
      <h1>Mis favoritos</h1>
      <Link href="/celulares">← Volver al catálogo</Link>
      {favorites.length === 0 && <section className="shop-state"><h2>Guarda tus próximos favoritos</h2><p>Pulsa el corazón en las tarjetas o fichas para encontrarlos aquí.</p><Link href="/celulares" className="button">Explorar celulares</Link></section>}
      {pending && <p className="catalog-note" role="status">Cargando favoritos…</p>}
      {error && <p className="catalog-note" role="alert">No se pudieron consultar los favoritos. Recarga para reintentar.</p>}
      {devices.length > 0 && <ul className="catalog-grid favorites-grid">
        {devices.map((device) => (
          <li key={selectionKey(device.ref,"favorites")}>
            <article className="product-card catalog-card">
              <DeviceLink device={device} href={variantHref(device.ref)}>
                <SelectionPicture image={device.image} large />
                <div className="product-copy">
                  <h2>{device.name}</h2>
                  <dl className="basic-specs">
                    <div><dt>Procesador</dt><dd>{device.values.processor ?? "Sin datos"}</dd></div>
                    <div><dt>RAM física</dt><dd>{device.values.ram ?? "Sin datos"}</dd></div>
                    <div><dt>Almacenamiento</dt><dd>{device.values.storage ?? "Sin datos"}</dd></div>
                  </dl>
                </div>
              </DeviceLink>
              <SelectionButtons item={device.ref} name={device.name} compact />
            </article>
          </li>
        ))}
      </ul>}
      {!pending && !error && unavailable.length > 0 && <ul className="catalog-note unavailable-selections">
        {unavailable.map((ref) => <li key={ref.path}>Favorito sin publicar <button className="plain-button" type="button" onClick={() => setSelection("favorites", ref, true)}>Quitar</button></li>)}
      </ul>}
    </main>
  );
}
