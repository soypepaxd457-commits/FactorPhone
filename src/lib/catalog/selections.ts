export type SelectionRef = { path: string; sku: string | null };
export type SelectionKind = "compare" | "favorites";
export type ShopSelections = { compare: SelectionRef[]; favorites: SelectionRef[] };
export const emptySelections: ShopSelections = { compare: [], favorites: [] };
export const maxComparison = 3;
export const selectionStorageKey = "factor-phone:selections:v1";

export function selectionRef(value: unknown): SelectionRef | null {
  if (!value || typeof value !== "object") return null;
  const { path, sku } = value as Record<string, unknown>;
  if (typeof path !== "string" || !/^(?:\/demo)?\/celulares\/[a-z0-9_-]{1,120}\/[a-z0-9_-]{1,180}$/.test(path)) return null;
  if (sku !== null && (typeof sku !== "string" || !/^[A-Z0-9][A-Z0-9_-]{0,63}$/.test(sku))) return null;
  return { path, sku };
}

export function selectionKey(ref: SelectionRef, kind: SelectionKind = "compare") {
  return kind === "favorites" ? ref.path : JSON.stringify([ref.path, ref.sku]);
}

export function readSelections(snapshot: string): ShopSelections {
  if (!snapshot) return emptySelections;
  let raw: Partial<ShopSelections> | null;
  try {
    raw = JSON.parse(snapshot);
  } catch {
    return emptySelections;
  }
  if (!raw || typeof raw !== "object") return emptySelections;
  const decode = (kind: SelectionKind) => {
    const input = raw[kind];
    if (!Array.isArray(input)) return [];
    const unique = new Map<string, SelectionRef>();
    for (const item of input) {
      const ref = selectionRef(item);
      if (!ref || (kind === "compare" && !ref.sku)) continue;
      const key = selectionKey(ref, kind);
      if (!unique.has(key)) unique.set(key, ref);
      if (kind === "compare" && unique.size === maxComparison) break;
    }
    return [...unique.values()];
  };
  return { compare: decode("compare"), favorites: decode("favorites") };
}

export function changeSelection(state: ShopSelections, kind: SelectionKind, ref: SelectionRef, remove = false) {
  const list = state[kind];
  const key = selectionKey(ref, kind);
  const exists = list.some((entry) => selectionKey(entry, kind) === key);
  if (remove) {
    return { state: exists ? { ...state, [kind]: list.filter((entry) => selectionKey(entry, kind) !== key) } : state, full: false };
  }
  if (exists || !selectionRef(ref) || (kind === "compare" && !ref.sku)) return { state, full: false };
  if (kind === "compare" && list.length >= maxComparison) return { state, full: true };
  return { state: { ...state, [kind]: [...list, ref] }, full: false };
}

export function variantHref(ref: SelectionRef) {
  return ref.sku ? `${ref.path}?variante=${encodeURIComponent(ref.sku)}` : ref.path;
}
