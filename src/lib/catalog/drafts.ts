const ranges = {
  "Gama entrada": "ENTRY",
  "Gama media": "MID",
  "Gama media alta": "UPPER_MID",
  "Gama alta": "HIGH",
  "Gama premium": "HIGH",
} as const;

function textField(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new TypeError(`Falta el campo ${field}.`);
  }
  return value.trim();
}

function capacity(value: unknown): number | null {
  if (typeof value !== "string" || !/^\d{1,5}$/.test(value.trim())) {
    return null;
  }

  const amount = Number(value);
  return amount > 0 ? amount : null;
}

function referenceUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value) {
    return null;
  }
  const url = URL.parse(value);
  return url?.protocol === "https:" ? url.href : null;
}

export function slugify(name: string): string {
  return name.normalize("NFD").replace(/\p{Mark}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function parseCatalogDrafts(source: unknown) {
  if (!Array.isArray(source) || !source.length) {
    throw new TypeError("Se esperaba un catálogo de borradores.");
  }

  const ids = new Set<string>();
  return source.map((value: unknown) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new TypeError("Cada ficha debe ser un objeto.");
    }
    const row = value as Record<string, unknown>;
    const id = textField(row.id, "id");
    if (!/^\d{2}-\d{2}$/.test(id) || ids.has(id)) {
      throw new TypeError(`ID demo inválido o repetido: ${id}.`);
    }
    ids.add(id);

    if (row.publicar !== false || row.estado !== "borrador" || row.disponibilidad !== "sin confirmar") {
      throw new TypeError(`La ficha ${id} debe ser un borrador sin disponibilidad confirmada.`);
    }
    const segment = textField(row.gama, "gama");
    if (!Object.hasOwn(ranges, segment)) {
      throw new TypeError(`Gama desconocida: ${segment}.`);
    }
    const brand = textField(row.marca, "marca");
    const model = textField(row.modelo, "modelo");
    const brandSlug = slugify(brand);
    const modelSlug = slugify(model);
    if (!brandSlug || !modelSlug) {
      throw new TypeError(`Marca o modelo sin slug válido: ${id}.`);
    }

    return {
      sourceId: id,
      sourceSegment: segment,
      range: ranges[segment as keyof typeof ranges],
      brand,
      brandSlug,
      name: model,
      slug: `demo-${id}-${modelSlug}`,
      sku: `DEMO-${id}`,
      biography: textField(row.descripcion, "descripcion"),
      processor: typeof row.procesador_referencia === "string" ? row.procesador_referencia.trim() || null : null,
      physicalRamGb: capacity(row.ram_fisica_referencia),
      storageGb: capacity(row.almacenamiento_gb),
      sourceUrl: referenceUrl(row.fuente_tecnica),
    };
  });
}
