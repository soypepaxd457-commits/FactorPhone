"use client";

import { useEffect, useMemo, useState } from "react";
import type { SelectionDevice } from "../../lib/catalog/comparison";
import type { SelectionKind, SelectionRef } from "../../lib/catalog/selections";

export function useSelectionDevices(refs: SelectionRef[], kind: SelectionKind = "compare") {
  const key = JSON.stringify(refs);
  const [loaded, setLoaded] = useState<{
    key: string; devices: SelectionDevice[]; error: boolean;
  }>({ key: "[]", devices: [], error: false });

  useEffect(() => {
    const requested: SelectionRef[] = JSON.parse(key);
    if (!requested.length) return;
    const controller = new AbortController();
    const load = async () => {
      const requests: Promise<SelectionDevice[]>[] = [];
      for (let i = 0; i < requested.length; i += 10) {
        const query = new URLSearchParams();
        if (kind === "favorites") query.set("vista", "favoritos");
        for (const ref of requested.slice(i,i + 10)) query.append("ref", JSON.stringify(ref));
        requests.push(fetch(`/api/catalogo/seleccion?${query}`, { signal: controller.signal }).then((response) => {
          if (!response.ok) throw new Error("No se pudo consultar el catálogo.");
          return response.json();
        }));
      }
      try {
        const batches = await Promise.all(requests);
        if (!controller.signal.aborted) setLoaded({ key, devices: batches.flat(), error: false });
      } catch {
        if (!controller.signal.aborted) setLoaded({ key, devices: [], error: true });
      }
    };
    void load();
    return () => controller.abort();
  }, [key, kind]);

  const current = key === loaded.key;
  return useMemo(() => ({
    devices: current ? loaded.devices : [],
    error: current && loaded.error,
    pending: key !== "[]" && !current,
  }), [current, key, loaded]);
}
