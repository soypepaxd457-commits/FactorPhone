"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { suggestionKey, type SearchSuggestion } from "../../lib/catalog/search";

export function CatalogSearch() {
  const listId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState({ query: "", items: [] as SearchSuggestion[] });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const items = open && current.query === query ? current.items : [];
  const expanded = items.length > 0;
  const pending = open && !!query.trim() && current.query !== query;

  useEffect(() => {
    if (!open || !query.trim()) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const url = `/api/catalogo/sugerencias?q=${encodeURIComponent(query)}`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Sugerencias no disponibles.");
        const found: SearchSuggestion[] = await response.json();
        if (!controller.signal.aborted) setCurrent({ query, items: found });
      } catch {
        if (!controller.signal.aborted) setCurrent({ query, items: [] });
      }
    }, 160);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  useLayoutEffect(() => {
    if (expanded && active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"});
  },[active,expanded,listId]);

  function close() {
    setOpen(false);
    setActive(-1);
  }

  function choose(value: string) {
    if (!inputRef.current || !formRef.current) return;
    inputRef.current.value = value;
    setQuery(value);
    close();
    formRef.current.requestSubmit();
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const action = suggestionKey(event.key, active, items);
    if (!action) {
      if (event.key === "Escape") close();
      return;
    }
    event.preventDefault();
    if (action.kind === "close") close();
    else if (action.kind === "move") setActive(action.index);
    else choose(action.value);
  }

  return (
    <form ref={formRef} className="header-search" action="/celulares" role="search"
      onSubmit={close}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <div className="search-field" data-pending={pending}>
        <label className="sr-only" htmlFor="search">Buscar por nombre, marca o modelo</label>
        <input ref={inputRef} id="search" role="combobox" type="search" name="q"
          placeholder="Buscar marca o modelo" required maxLength={160} autoComplete="off"
          aria-autocomplete="list" aria-expanded={expanded} aria-controls={listId}
          aria-activedescendant={expanded && active >= 0 ? `${listId}-${active}` : undefined}
          onChange={(event) => { setQuery(event.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => setOpen(true)} onKeyDown={onKeyDown} />
        {query && <button className="search-clear" type="button" aria-label="Borrar búsqueda" onClick={() => {
          if (inputRef.current) inputRef.current.value = "";
          setQuery("");
          close();
          inputRef.current?.focus();
        }}>×</button>}
        <span className="search-progress" aria-hidden="true" />
        <ul role="listbox" id={listId} className="search-options" aria-label="Sugerencias de celulares"
          data-open={expanded} aria-hidden={!expanded} inert={!expanded}>
          {items.map((item,index) => (
            <li key={`${item.kind}:${item.value}`} id={`${listId}-${index}`} role="option"
              aria-selected={active === index} onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(item.value)}>
              <span>{item.label}</span><small>{item.kind}</small>
            </li>
          ))}
        </ul>
      </div>
      <button type="submit" aria-label="Buscar"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/></svg></button>
    </form>
  );
}
