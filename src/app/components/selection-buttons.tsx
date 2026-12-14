"use client";

import Link from "next/link";
import { useState } from "react";
import { selectionKey, type SelectionRef } from "../../lib/catalog/selections";
import { setSelection, useShopSelections } from "./selections-store";

export function SelectionButtons({ item, name, compact = false }: {
  item: SelectionRef; name: string; compact?: boolean;
}) {
  const store = useShopSelections();
  const favorite = store.favorites.some((entry) => entry.path === item.path);
  const compared = store.compare.some((entry) => selectionKey(entry) === selectionKey(item));
  const [limit, setLimit] = useState(false);
  return (
    <div className={`selection-controls${compact ? " selection-controls-compact" : ""}`}>
      <button type="button" aria-label={`Favorito: ${name}`} aria-pressed={favorite} title={favorite ? "Quitar de favoritos" : "Guardar en favoritos"}
        onClick={() => { setSelection("favorites", item, favorite); }}>
        <svg className="favorite-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21 3.5 12A5.7 5.7 0 0 1 12 4.6 5.7 5.7 0 0 1 20.5 12Z" />
        </svg>{!compact && <span>{favorite ? "Guardado" : "Favorito"}</span>}
      </button>
      {!compact && item.sku && <button type="button" aria-label={`Comparar: ${name}`} aria-pressed={compared}
        onClick={() => setLimit(setSelection("compare", item, compared))}>
        {compared ? "En comparación" : "Comparar"}
      </button>}
      {!compact && limit && store.compare.length === 3 && <p role="status">Ya elegiste 3 variantes. Quita una para añadir otra.</p>}
    </div>
  );
}

export function SelectionLinks() {
  const { compare, favorites } = useShopSelections();
  return (
    <>
      <Link href="/comparar"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h17l-4-4M21 17H4l4 4"/></svg><span className="tool-name">Comparar</span>{compare.length > 0 && <span className="selection-count"> {compare.length}</span>}</Link>
      <Link href="/favoritos"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21 3.5 12A5.7 5.7 0 0 1 12 4.6 5.7 5.7 0 0 1 20.5 12Z"/></svg><span className="tool-name">Favoritos</span>{favorites.length > 0 && <span className="selection-count"> {favorites.length}</span>}</Link>
    </>
  );
}
