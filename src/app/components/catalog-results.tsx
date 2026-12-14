import Link from "next/link";
import { draftCatalog, localPreviewEnabled, publishedCatalog } from "../../lib/catalog/read-catalog";
import { catalogUrl, parseCatalogQuery, ranges, searchCatalog, sortOptions } from "../../lib/catalog/search";
import { rangeLabel, type CatalogProduct, type CatalogVariant } from "../../lib/catalog/view-model";
import { CatalogCard } from "./catalog-product";

type Result = { product: CatalogProduct; variant?: CatalogVariant };

export function CatalogCards({ items, back }: { items: Result[]; back: string }) {
  return <ul className="catalog-grid">{items.map(({ product, variant }) => (
    <li key={`${product.brand.slug}/${product.slug}`}><CatalogCard product={product} variant={variant} back={back} /></li>
  ))}</ul>;
}

export async function CatalogResults({
  searchParams, offersOnly = false,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  offersOnly?: boolean;
}) {
  const demo = localPreviewEnabled();
  const [query, products] = await Promise.all([searchParams, demo ? draftCatalog() : publishedCatalog()]);
  const filters = parseCatalogQuery(query, offersOnly);
  const { results, total, page, pages, grouped } = searchCatalog(products, filters);
  const groups = Object.entries(rangeLabel).map(([range, label]) => ({
    range, label, items: results.filter(({ product }) => product.range === range),
  })).filter((group) => group.items.length > 0);
  const brands = [...new Map(products.map(({ brand }) => [brand.slug, brand.name])).entries()]
    .sort((a,b) => a[1].localeCompare(b[1], "es-DO"));
  const base = offersOnly ? "/ofertas" : "/celulares";
  const back = catalogUrl(filters, page);
  const activeFilters: { label: string; remove: Partial<typeof filters> }[] = [];
  if (filters.query) activeFilters.push({label: `Búsqueda: ${filters.query}`,remove:{query:""}});
  if (filters.range) activeFilters.push({label:rangeLabel[ranges[filters.range]],remove:{range:""}});
  if (filters.min) activeFilters.push({label:`Desde RD$ ${filters.min}`,remove:{min:""}});
  if (filters.max) activeFilters.push({label:`Hasta RD$ ${filters.max}`,remove:{max:""}});
  if (filters.condition) activeFilters.push({label:`Condición: ${filters.condition}`,remove:{condition:""}});
  if (filters.stock) activeFilters.push({label:`Disponibilidad: ${filters.stock}`,remove:{stock:""}});
  if (filters.sort !== "relevancia") activeFilters.push({label:sortOptions[filters.sort],remove:{sort:"relevancia"}});
  for (const brand of filters.brands) activeFilters.push({
    label: brands.find(([slug]) => slug === brand)?.[1] ?? brand,
    remove: {brands:filters.brands.filter(slug => slug !== brand)},
  });
  const alternatives = !filters.error && !total && !offersOnly && !!products.length
    ? searchCatalog(products, parseCatalogQuery({ q: filters.query })).results.slice(0, 4)
    : [];

  return (
    <main id="contenido" className="shell catalog-main">
      <h1>{offersOnly ? "Ofertas" : "Catálogo de celulares"}</h1>
      {demo && !offersOnly && <p className="catalog-note">Precios y disponibilidad por confirmar.</p>}
      <nav className="catalog-nav" aria-label="Secciones del catálogo">
        <Link href={catalogUrl({...filters,range:""})} aria-current={!filters.range ? "page" : undefined}>Todas las gamas</Link>
        {Object.entries(ranges).map(([slug,range]) => (
          <Link key={slug} href={catalogUrl({ ...filters, range: slug as keyof typeof ranges })}
            aria-current={filters.range === slug ? "page" : undefined}>{rangeLabel[range]}</Link>
        ))}

      </nav>
      <details className="filter-disclosure" open={!!filters.error || query.filtrar === "si"}>
        <summary>Filtros <span>{activeFilters.length ? activeFilters.length + " aplicados" : "Marca, presupuesto y disponibilidad"}</span></summary>
      <form id="filtros" className="catalog-filters" action={base} role="search" aria-label="Filtrar celulares">
        <div className="filter-fields">
          <label>Nombre, marca o modelo<input name="q" type="search" maxLength={160} defaultValue={filters.query} /></label>
          <label>Desde (RD$)<input name="min" inputMode="decimal" autoComplete="off" defaultValue={filters.min} /></label>
          <label>Hasta (RD$)<input name="max" inputMode="decimal" autoComplete="off" defaultValue={filters.max} /></label>
          <label>Gama<select name="gama" defaultValue={filters.range}><option value="">Todas</option>
            {Object.entries(ranges).map(([key, range]) => <option key={key} value={key}>{rangeLabel[range]}</option>)}
          </select></label>
          <label>Condición<select name="condicion" defaultValue={filters.condition}>
            <option value="">Todas</option><option value="nuevo">Nuevo</option><option value="usado">Usado</option><option value="reacondicionado">Reacondicionado</option>
          </select></label>
          <label>Disponibilidad<select name="stock" defaultValue={filters.stock}>
            <option value="">Todas</option><option value="disponible">Disponible</option><option value="agotado">Agotado</option>
          </select></label>
          <input type="hidden" name="orden" value={filters.sort} />
        </div>
        {brands.length > 0 && <fieldset className="filter-brands"><legend>Marcas</legend>
          {brands.map(([slug, name]) => <label key={slug}><input name="marca" type="checkbox" value={slug} defaultChecked={filters.brands.includes(slug)} /> {name}</label>)}
        </fieldset>}
        <div className="filter-actions"><button className="button" type="submit">Aplicar filtros</button><Link href={base}>Limpiar filtros</Link></div>
      </form>
      </details>
      {!!activeFilters.length && <ul className="active-filters" aria-label="Filtros aplicados">
        {activeFilters.map(({label,remove}) => <li key={catalogUrl({...filters,...remove})}>
          <Link href={catalogUrl({...filters,...remove})} aria-label={`Quitar ${label}`}>{label} <span aria-hidden="true">×</span></Link>
        </li>)}
        <li><Link href={base}>Quitar todos</Link></li>
      </ul>}
      {filters.error && <p className="catalog-note" role="alert">{filters.error}</p>}
      {!filters.error && <div className="catalog-results-bar">
        <p className="catalog-count" role="status">{total} {total === 1 ? "resultado" : "resultados"}{filters.query && (" para «"+filters.query+"»")}</p>
        {total > 0 && <details className="catalog-sort" key={back}>
          <summary>Ordenar <span>{sortOptions[filters.sort]}</span></summary>
          <ul>{Object.entries(sortOptions).map(([key,label]) => <li key={key}>
            <Link href={catalogUrl({...filters,sort:key as keyof typeof sortOptions})}
              aria-current={filters.sort === key ? "true" : undefined}>{label}</Link>
          </li>)}</ul>
        </details>}
      </div>}
      {total > 0 && (grouped ? groups.map(({ range, label, items }) => (
        <section className="catalog-group" key={range} aria-labelledby={range}>
          <h2 id={range}>{label}</h2>
          <CatalogCards items={items} back={back} />
        </section>
      )) : <CatalogCards items={results} back={back} />)}
      {!filters.error && !total && (
        <section className="shop-state">
          <h2>{offersOnly ? "Por ahora no hay ofertas" : products.length ? "No encontramos coincidencias" : "El catálogo está en preparación"}</h2>
          <p>{offersOnly ? "Mientras tanto, puedes explorar los celulares del catálogo." : products.length ? "Prueba con otro nombre, una marca distinta o quita los filtros." : "Vuelve al inicio para ver las opciones disponibles."}</p>
          <Link className="button" href={products.length || offersOnly ? "/celulares" : "/"}>
            {offersOnly ? "Explorar celulares" : products.length ? "Ver todo el catálogo" : "Volver al inicio"}
          </Link>
        </section>
      )}
      {alternatives.length > 0 && <section className="catalog-group" aria-labelledby="catalog-alternatives">
        <h2 id="catalog-alternatives">Alternativas sin los filtros seleccionados</h2>
        <CatalogCards items={alternatives} back={back} />
      </section>}
      {pages > 1 && <nav className="catalog-pagination" aria-label="Páginas de resultados">
        {page > 1 && <Link href={catalogUrl(filters,page - 1)}>← Anterior</Link>}
        <span aria-current="page">Página {page} de {pages}</span>
        {page < pages && <Link href={catalogUrl(filters,page + 1)}>Siguiente →</Link>}
      </nav>}
    </main>
  );
}
