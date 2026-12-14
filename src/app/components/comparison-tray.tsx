"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { selectionKey, variantHref } from "../../lib/catalog/selections";
import { SelectionPicture } from "./selection-picture";
import { clearComparison, setSelection, useShopSelections } from "./selections-store";
import { useSelectionDevices } from "./use-selection-devices";

export function ComparisonTray() {
  const [compact, setCompact] = useState(false);
  const path = usePathname();
  const { compare } = useShopSelections();
  const visible = path !== "/system" && path !== "/carrito" && path !== "/comparar" && compare.length > 0;
  const { devices, pending, error } = useSelectionDevices(visible ? compare : []);
  if (!visible) return null;
  const byKey = new Map(devices.map((device) => [selectionKey(device.ref), device]));
  return (
    <aside aria-label="Selección para comparar" className="comparison-tray" data-folded={compact}>
      <div className="shell comparison-tray-inner">
        <ul hidden={compact} id="tray-models" aria-label="Variantes seleccionadas" className="comparison-tray-items">
          {compare.map((ref) => {
            const key = selectionKey(ref);
            const device = byKey.get(key);
            const name = device?.name ?? (pending ? "Cargando…" : error ? "No se pudo consultar" : "Variante sin publicar");
            return (
              <li key={key}>
                <SelectionPicture image={device?.image ?? null} />
                {device ? <Link href={variantHref(ref)} title={device.values.variant}>{device.brand} {name}</Link> : <span>{name}</span>}
                <button type="button" aria-label={`Quitar ${device?.name ?? ref.sku} de la comparación`}
                  onClick={() => setSelection("compare", ref, true)}>×</button>
              </li>
            );
          })}
        </ul>
        <div className="comparison-tray-actions">
          <button type="button" className="tray-toggle" aria-expanded={!compact} aria-controls="tray-models" onClick={() => setCompact(!compact)}>
            {compact ? "Mostrar" : "Ocultar"} ({compare.length}/3)
          </button>
          {!compact && <button type="button" className="plain-button" onClick={clearComparison}>Limpiar</button>}
          {compare.length >= 2
            ? <Link className="button" href="/comparar">Comparar</Link>
            : <button className="button" type="button" disabled>Comparar</button>}
        </div>
      </div>
    </aside>
  );
}
