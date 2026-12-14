import { BuySample } from "../carrito/cart";
import Image from "next/image";
import Link from "next/link";
import { isActiveOffer, safeCatalogBack } from "../../lib/catalog/search";
import { DeviceLink } from "./device-browser";
import { summarizeDevice, technicalGroups } from "../../lib/catalog/comparison";
import {
  conditionLabel, formatDop, priceLabel, productHref, rangeLabel, stockLabel, variantLabel,
  type CatalogProduct, type CatalogVariant,
} from "../../lib/catalog/view-model";
import { PhoneArt } from "./phone-art";
import { SelectionButtons } from "./selection-buttons";
import type { ShowcaseEntry } from "./carousel";
import detailStyles from "./product-detail.module.css";

function ProductPicture({ product, compact = false, tone }: { product: CatalogProduct; compact?: boolean; tone?: string }) {
  return (
    <div className={`product-image catalog-image${product.image ? " catalog-photo" : ""}`}>
      {product.image
        ? <Image src={product.image.src} alt={product.image.alt} fill loading={compact ? "lazy" : "eager"}
          sizes={compact ? "(max-width: 590px) 85vw, (max-width: 810px) 45vw, 30vw" : "(max-width: 760px) 86vw, (max-width: 1300px) 48vw, 670px"} />
        : <><PhoneArt tone={tone} /><span className={compact ? "sr-only" : undefined}>Foto pendiente</span></>}
    </div>
  );
}

function BasicSpecs({ spec }: { spec: CatalogVariant["specification"] | undefined }) {
  return (
    <dl className="basic-specs">
      <div><dt>Procesador</dt><dd>{spec?.processor ?? "No especificado"}</dd></div>
      <div><dt>RAM física</dt><dd>{spec?.physicalRamGb == null ? "No especificada" : `${spec.physicalRamGb} GB`}</dd></div>
      <div><dt>Almacenamiento</dt><dd>{spec?.storageGb == null ? "No especificado" : `${spec.storageGb} GB`}</dd></div>
    </dl>
  );
}

function ProductLabel({ product }: { product: CatalogProduct }) {
  return <p className="catalog-label">{product.brand.name} · {rangeLabel[product.range]}{product.mode !== "published" && ` · ${product.mode === "draft" ? "Borrador" : "Prueba ficticia"}`}</p>;
}

function displayName(product: CatalogProduct) {
  return product.name.startsWith(product.brand.name) || product.brand.slug === "apple"
    ? product.name : product.brand.name + " " + product.name;
}

export function showcasePhone(product: CatalogProduct): ShowcaseEntry[] {
  if (!product.image) return [];
  const path = productHref(product);
  const first = product.variants[0];
  const device = summarizeDevice(product, first, { path, sku: first?.sku ?? null });
  return [{ device, href: path, label: displayName(product), image: product.image }];
}

export function CatalogCard({ product, variant, back, tone }: {
  product: CatalogProduct; variant?: CatalogVariant; back?: string; tone?: string;
}) {
  const first = variant ?? product.variants[0];
  const path = productHref(product);
  const params = new URLSearchParams();
  if (variant) params.set("variante", variant.sku);
  if (back) params.set("volver", back);
  const device = summarizeDevice(product, first, { path, sku: first?.sku ?? null });
  return (
    <article className="product-card catalog-card">
      <DeviceLink device={device} href={params.size ? `${path}?${params}` : path}>
        <ProductPicture product={product} compact tone={tone} />
        <div className="product-copy">
          <h3>{displayName(product)}</h3>
          <BasicSpecs spec={first?.specification} />
        </div>
      </DeviceLink>
      <SelectionButtons item={{ path, sku: first?.sku ?? null }} name={product.name} compact />
    </article>
  );
}

export function ProductDetail({ product, sku, back }: { product: CatalogProduct; sku?: string; back?: string }) {
  const active = product.variants.find((variant) => variant.sku === sku) ?? product.variants[0];
  const spec = active?.specification;
  const benchmark = spec?.antutu;
  const promotion = product.mode === "published" && active && isActiveOffer(active) ? active.promotion : null;
  const returnUrl = safeCatalogBack(back);

  return (
    <main id="contenido" className="shell catalog-main">
      <Link className={detailStyles.back} href={returnUrl}>← Volver al catálogo</Link>
      <div className={detailStyles.stage} key={productHref(product)}>
        <div className={detailStyles.visual}><ProductPicture product={product} /></div>
        <article className={`detail-copy ${detailStyles.panel}`} aria-labelledby="product-title" data-orbis-device={JSON.stringify(summarizeDevice(product, active, {path:productHref(product),sku:active?.sku ?? null}))}>
          <header className={detailStyles.heading}>
            <ProductLabel product={product} />
            <h1 id="product-title">{product.name}</h1>
            <p>{product.biography}</p>
          </header>
          <div className={detailStyles.actions}>
            {product.variants.length > 1 && <fieldset className="variant-list"><legend>Variantes</legend>
              {product.variants.map((variant) => (
                <Link key={variant.sku} aria-current={variant.sku === active?.sku ? "true" : undefined} href={{ pathname: productHref(product), query: { variante: variant.sku, ...(back ? { volver: returnUrl } : {}) } }}>
                  <span>{variantLabel(variant)}</span><small>{priceLabel(product, variant)}</small>
                </Link>
              ))}
            </fieldset>}
            {product.mode === "sample" && active && <BuySample key={active.sku} sku={active.sku} stock={active.stockOnHand ?? 0} />}
            <SelectionButtons item={{ path: productHref(product), sku: active?.sku ?? null }} name={product.name} />
          </div>
          <div className={detailStyles.facts}>
            <BasicSpecs spec={spec} />
            <div id="precio-y-disponibilidad" className="catalog-price" tabIndex={-1}>
              <strong>{priceLabel(product, active)}</strong>
              {promotion && <p>Oferta · Antes <del>{formatDop(promotion.previousPriceMinor)}</del></p>}
              <p>{stockLabel(product, active)} · {conditionLabel(active)}</p>
            </div>
            <div className="catalog-benchmark">
              <span>AnTuTu {benchmark?.version}</span>
              {benchmark ? <strong>{new Intl.NumberFormat("es-DO").format(benchmark.score)} puntos</strong> : <span>Por verificar</span>}
              {benchmark && <a href={benchmark.sourceUrl} target="_blank" rel="noreferrer">Ver fuente</a>}
              {spec?.benchmarkNote && <small className="benchmark-note">{spec.benchmarkNote}</small>}
            </div>
            {product.mode !== "published" && <p className={detailStyles.disclaimer}>{product.mode === "draft" ? "Datos preliminares. Este modelo no está a la venta." : "Precio y disponibilidad ficticios para comprobar las variantes."}</p>}
            {product.mode === "published" && active?.stockOnHand ? <p className="catalog-note">Compra en línea en preparación.</p> : null}
            <details id="ficha-tecnica" className="technical-panel">
              <summary>Ficha técnica</summary>
              <BasicSpecs spec={spec} />
              <dl className="basic-specs technical-specs">
                {technicalGroups.map(([label, field]) => <div key={field}><dt>{label}</dt><dd>{spec?.details[field] || "No especificado"}</dd></div>)}
              </dl>
              <p>{spec?.verifiedAt ? `Verificación: ${spec.verifiedAt.slice(0, 10)}` : "Especificaciones por verificar."}</p>
              {spec?.sourceUrl && <a href={spec.sourceUrl} target="_blank" rel="noreferrer">Consultar fuente técnica ↗</a>}
            </details>
          </div>
        </article>
      </div>
    </main>
  );
}
