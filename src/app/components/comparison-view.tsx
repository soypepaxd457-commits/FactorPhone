"use client";

import Link from "next/link";
import { useState } from "react";
import { visibleComparisonRows, type SelectionDevice } from "../../lib/catalog/comparison";
import { selectionKey, variantHref } from "../../lib/catalog/selections";
import { SelectionPicture } from "./selection-picture";
import { clearComparison, setSelection, useShopSelections } from "./selections-store";
import { useSelectionDevices } from "./use-selection-devices";

function ComparisonCell({ device, field }: {
  device: SelectionDevice; field: ReturnType<typeof visibleComparisonRows>[number][1];
}) {
  const value = device.values[field];
  return (
    <td data-field={field} className={value ? undefined : "unknown-value"}>
      {value ?? "Sin datos"}
      {field === "antutu" && value && device.antutuSource && <><br /><a href={device.antutuSource} target="_blank" rel="noreferrer">Fuente de AnTuTu</a></>}
    </td>
  );
}

export function ComparisonView() {
  const { compare } = useShopSelections();
  const { devices, pending, error } = useSelectionDevices(compare);
  const [hideEqual, setHideEqual] = useState(false);
  const valid = new Set(devices.map((device) => selectionKey(device.ref)));
  const unavailable = compare.filter((ref) => !valid.has(selectionKey(ref)));

  return (
    <main id="contenido" className="shell catalog-main compare-page">
      <h1>Comparar celulares</h1>
      {compare.length ? <Link href="/celulares">← Volver al catálogo</Link> :
        <section className="compare-start shop-state">
          <svg viewBox="0 0 122 94" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="6" y="10" width="43" height="76" rx="9"/><rect x="73" y="4" width="43" height="82" rx="9"/>
            <path d="M22 79h11m56 0h11M33 38h56l-8-8M89 54H33l8 8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h2>¿Entre cuáles estás decidiendo?</h2>
          <p>Abre la ficha de cada celular con «Ver» y pulsa «Comparar». Puedes comparar hasta tres modelos.</p>
          <Link href="/celulares" className="button">Elegir celulares →</Link>
        </section>}
      {compare.length > 0 && <div className="comparison-page-actions">
        <p>{compare.length}/3 variantes seleccionadas</p>
        <label><input type="checkbox" checked={hideEqual} disabled={devices.length < 2} onChange={(event) => setHideEqual(event.target.checked)} /> Ocultar características iguales</label>
        <button type="button" className="plain-button" onClick={clearComparison}>Quitar todas</button>
      </div>}
      {pending && <p className="catalog-note" role="status">Cargando las fichas…</p>}
      {error && <p className="catalog-note" role="alert">No se pudieron consultar las fichas. Recarga para reintentar.</p>}
      {!pending && !error && unavailable.length > 0 && <ul className="catalog-note unavailable-selections">
        {unavailable.map((ref) => <li key={selectionKey(ref)}>Variante sin publicar <button type="button" className="plain-button" onClick={() => setSelection("compare", ref, true)}>Quitar</button></li>)}
      </ul>}
      {devices.length === 1 && <p className="catalog-note">Abre la ficha de otro celular y pulsa «Comparar» para añadirlo.</p>}
      {devices.length > 0 && (
        <>
          {devices.some((device) => device.mode !== "published") && <p className="catalog-note">Selección de muestra. Los borradores pueden tener especificaciones pendientes de verificación.</p>}
          <p className="compare-scroll-hint" id="compare-scroll-tip">Desliza la tabla para ver los demás celulares.</p>
          <div aria-describedby="compare-scroll-tip" className="comparison-table-scroll" tabIndex={0} role="region" aria-label="Tabla de comparación con desplazamiento horizontal">
            <table className="comparison-table">
              <caption className="sr-only">Características de las variantes seleccionadas</caption>
              <thead>
                <tr>
                  <th scope="col">Característica</th>
                  {devices.map((device) => (
                    <th scope="col" key={selectionKey(device.ref)}>
                      <SelectionPicture image={device.image} large />
                      <span>{device.brand} {device.name}</span><small>{device.values.variant}</small>
                      <Link href={variantHref(device.ref)}>Ver variante</Link>
                      {device.source && <a href={device.source.href} target="_blank" rel="noreferrer">{device.source.label}</a>}
                      <button type="button" className="plain-button" aria-label={`Quitar ${device.name}, ${device.values.variant ?? device.ref.sku}`}
                        onClick={() => setSelection("compare", device.ref, true)}>Quitar</button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleComparisonRows(devices, hideEqual).map(([label, field]) => (
                  <tr key={field}><th scope="row">{label}</th>
                    {devices.map((device) => <ComparisonCell key={selectionKey(device.ref)} device={device} field={field} />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
