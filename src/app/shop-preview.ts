export const navigation = [
  ["Inicio", "/"], ["Todas las gamas", "/celulares"], ["Entrada", "/gamas/entrada"],
  ["Media", "/gamas/media"], ["Media-alta", "/gamas/media-alta"], ["Alta", "/gamas/alta"],
  ["Ofertas", "/ofertas"], ["Novedades", "/novedades"], ["Accesorios", "/accesorios"],
] as const;

export const brands = [
  ["Apple", "apple"], ["Samsung", "samsung"], ["Xiaomi", "xiaomi"], ["Motorola", "motorola"],
  ["Honor", "honor"], ["POCO", "poco"], ["Tecno", "tecno"], ["Infinix", "infinix"],
] as const;

// Ordered by the first visible model, followed by its right-hand neighbors.
export const featured = ["04-02", "05-07", "03-08", "03-09", "04-06"] as const;
