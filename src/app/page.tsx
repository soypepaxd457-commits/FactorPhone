import { StoreIntro } from "./components/store-intro";
import Link from "next/link";
import { Carousel } from "./components/carousel";
import { showcasePhone } from "./components/catalog-product";
import { CatalogCards } from "./components/catalog-results";
import { RangeTiles } from "./components/range-tiles";
import { draftCatalog, localPreviewEnabled, publishedCatalog } from "../lib/catalog/read-catalog";
import { rangeLabel } from "../lib/catalog/view-model";
import { brands, featured, navigation } from "./shop-preview";

export const dynamic = "force-dynamic";

export default async function Home() {
  const demo = localPreviewEnabled();
  const products = await (demo ? draftCatalog() : publishedCatalog());
  const catalogBrands = demo
    ? [...new Map(products.map(({ brand }) => [brand.slug, brand.name]))].sort(([, a], [, b]) => a.localeCompare(b, "es-DO"))
    : brands.map(([name, slug]): [string, string] => [slug, name]);
  const fullCatalog = Object.entries(rangeLabel).map(([range, label]) => ({
    range,
    label,
    items: products.filter((product) => product.range === range).map((product) => ({ product })),
  })).filter(({ items }) => items.length > 0);
  const photographed = products.filter((product) => product.image);
  const featuredProducts = demo ? featured.flatMap((id) => {
    const product = photographed.find((item) => item.variants.some((variant) => variant.sku === "DEMO-" + id));
    return product ? [product] : [];
  }) : photographed.slice(0, 5);
  const showcase = featuredProducts.flatMap(showcasePhone);
  return (
    <>
      <StoreIntro />
      <main id="contenido" className="shell home">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="orbis-stage" id="orbis-stage" aria-hidden="true" />
          <div className="orbis-welcome">
            <h1 id="hero-heading">Encuentra tu próximo celular.</h1>
            <div className="store-hero-actions">
              <Link className="button" href="/celulares">Ver catálogo</Link>
              <Link href="/comparar">Comparar modelos <span aria-hidden="true">›</span></Link>
            </div>
          </div>
          {showcase.length > 0 && <Carousel entries={showcase} />}
          {demo && <p className="demo-notice">Catálogo de muestra · Precios y disponibilidad por confirmar.</p>}
        </section>
        <div id="explorar">
          <section id="gamas" className="range-section" aria-labelledby="gamas-heading" data-store-reveal>
            <div className="section-heading"><h2 id="gamas-heading">Elige por gama</h2><Link href="/celulares">Ver todos <span aria-hidden="true">›</span></Link></div>
            <RangeTiles entries={navigation.slice(2, 6)} />
          </section>

          <section id="marcas" className="brand-section" aria-labelledby="brands-heading" data-store-reveal>
            <h2 id="brands-heading">Busca por marca</h2>
            <ul className="brand-list">{catalogBrands.map(([slug, name]) => <li key={slug}><Link href={{ pathname: "/celulares", query: { marca: slug } }}>{name}</Link></li>)}</ul>
          </section>

          <section id="presupuesto" className="budget" aria-labelledby="budget-heading" data-store-reveal>
            <h2 id="budget-heading">Busca por presupuesto</h2>
            <form action="/celulares">
              <label>Desde (RD$)<input name="min" type="number" min="0" step="0.01" placeholder="Opcional" /></label>
              <label>Hasta (RD$)<input name="max" type="number" min="0" step="0.01" placeholder="Monto máximo" required /></label>
              <label>Marca<select name="marca"><option value="">Todas</option>{catalogBrands.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}</select></label>
              <label>Gama<select name="gama"><option value="">Todas</option>{navigation.slice(2, 6).map(([name, href]) => <option key={href} value={href.split("/").at(-1)}>{name}</option>)}</select></label>
              <button className="button" type="submit">Buscar celulares</button>
            </form>
          </section>
        </div>

        <section id="catalogo-en-inicio" className="home-catalog" aria-labelledby="home-catalog-heading" data-store-reveal>
          <div className="section-heading">
            <h2 id="home-catalog-heading">Todos los celulares</h2>
            <Link href="/celulares?filtrar=si#filtros">Filtrar <span aria-hidden="true">›</span></Link>
          </div>
          {!!fullCatalog.length && <nav className="catalog-nav home-range-index" aria-label="Saltar a una gama">
            {fullCatalog.map(({range,label,items}) => <a key={range} href={"#home-range-"+range}>{label} <small>{items.length}</small></a>)}
          </nav>}
          {fullCatalog.map(({ range, label, items }) => (
            <section key={range} className="catalog-group" aria-labelledby={`home-range-${range}`}>
              <h3 id={`home-range-${range}`}>{label}</h3>
              <CatalogCards items={items} back="/celulares" />
            </section>
          ))}
          {fullCatalog.length === 0 && <p className="catalog-note">Todavía no hay celulares publicados.</p>}
        </section>

      </main>
    </>
  );
}
