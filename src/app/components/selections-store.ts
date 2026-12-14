"use client";

import { useMemo, useSyncExternalStore } from "react";
import { changeSelection, readSelections, selectionStorageKey, type SelectionKind, type SelectionRef, type ShopSelections } from "../../lib/catalog/selections";

let memory = "";
let useMemory = false;
const eventName = "factor-phone:selections";

function snapshot() {
  if (useMemory) return memory;
  try {
    return window.localStorage.getItem(selectionStorageKey) ?? "";
  } catch {
    return memory;
  }
}

function subscribe(notify: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === selectionStorageKey || event.key === null) notify();
  };
  window.addEventListener("storage", storage);
  window.addEventListener(eventName, notify);
  return () => {
    window.removeEventListener("storage", storage);
    window.removeEventListener(eventName, notify);
  };
}

function save(state: ShopSelections) {
  memory = JSON.stringify(state);
  try {
    window.localStorage.setItem(selectionStorageKey, memory);
    useMemory = false;
  } catch {
    useMemory = true;
  }
  window.dispatchEvent(new Event(eventName));
}

export function useShopSelections() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  return useMemo(() => readSelections(raw), [raw]);
}

export function setSelection(kind: SelectionKind, ref: SelectionRef, remove = false) {
  const state = readSelections(snapshot());
  const result = changeSelection(state, kind, ref, remove);
  if (result.state !== state) save(result.state);
  return result.full;
}

export function clearComparison() {
  save({ ...readSelections(snapshot()), compare: [] });
}
