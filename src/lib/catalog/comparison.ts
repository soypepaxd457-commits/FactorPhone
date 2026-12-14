import type { SelectionRef } from "./selections.ts";
import {
  conditionLabel, priceLabel, rangeLabel, stockLabel, variantLabel,
  type CatalogProduct, type CatalogVariant,
} from "./view-model.ts";

export const technicalGroups = [
  ["GPU", "gpu"], ["Pantalla", "pantalla"], ["Batería", "bateria"], ["Carga", "carga"],
  ["Cámara principal", "camaraPrincipal"], ["Cámara frontal", "camaraFrontal"],
  ["Conectividad", "conectividad"], ["Sistema operativo", "sistemaOperativo"],
  ["Tipo de RAM", "tipoRam"], ["Tipo de almacenamiento", "tipoAlmacenamiento"],
  ["Dimensiones", "dimensiones"], ["Peso", "peso"], ["Resistencia", "resistencia"],
] as const;

export const comparisonFields = [
  ["Variante", "variant"], ["Precio", "price"], ["Disponibilidad", "stock"], ["Condición", "condition"], ["Gama", "range"],
  ["Procesador", "processor"], ["RAM física", "ram"], ["Almacenamiento", "storage"],
  ["AnTuTu", "antutu"], ...technicalGroups,
] as const;

type ComparisonField = typeof comparisonFields[number][1];

export type SelectionDevice = {
  ref: SelectionRef;
  name: string;
  brand: string;
  image: CatalogProduct["image"];
  mode: CatalogProduct["mode"];
  source: { href: string; label: string } | null;
  antutuSource: string | null;
  values: Partial<Record<ComparisonField, string>>;
};

function verifiedValue(value: string | null | undefined) {
  const text = value?.trim();
  return text && !/^(pendiente|sin datos|no especificad|no disponible|por verificar)/i.test(text) ? text : undefined;
}

export function summarizeDevice(product: CatalogProduct, variant: CatalogVariant | undefined, ref: SelectionRef): SelectionDevice {
  const specs = variant?.specification;
  const technical = Object.fromEntries(technicalGroups.flatMap(([, key]) => {
    const value = verifiedValue(specs?.details[key]);
    return value ? [[key, value]] : [];
  }));
  const antutu = specs?.antutu;
  return {
    ref, name: product.name, brand: product.brand.name, image: product.image, mode: product.mode,
    source: specs?.sourceUrl ? { href: specs.sourceUrl, label: specs.verifiedAt ? "Fuente técnica verificada" : "Fuente técnica de referencia" } : null,
    antutuSource: antutu?.sourceUrl ?? null,
    values: {
      ...technical,
      variant: variant ? variantLabel(variant) : undefined,
      price: variant?.priceMinor == null ? undefined : priceLabel(product, variant),
      stock: variant?.stockOnHand == null ? undefined : stockLabel(product, variant),
      condition: variant?.condition ? conditionLabel(variant) : undefined,
      range: rangeLabel[product.range],
      processor: verifiedValue(specs?.processor),
      ram: specs?.physicalRamGb == null ? undefined : `${specs.physicalRamGb} GB`,
      storage: specs?.storageGb == null ? undefined : `${specs.storageGb} GB`,
      antutu: antutu ? `${new Intl.NumberFormat("es-DO").format(antutu.score)} puntos · ${antutu.version}` : undefined,
    },
  };
}

export function visibleComparisonRows(devices: SelectionDevice[], hideEqual: boolean) {
  return comparisonFields.filter(([, field]) => {
    if (!hideEqual || devices.length < 2) return true;
    const first = devices[0].values[field];
    return !first || !devices.every((device) => device.values[field] === first);
  });
}
