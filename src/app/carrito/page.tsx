import { draftCatalog } from "../../lib/catalog/read-catalog";
import { GuestCart } from "./guest-cart";

export default async function CartPage({ searchParams }: { searchParams: Promise<{ paso?: string }> }) {
  const sample = (await draftCatalog(true)).find(product => product.mode === "sample");
  return <main id="contenido" className="shell cart-page">
    <h1>Tu carrito</h1>
    {sample ? <GuestCart sample={sample} direct={(await searchParams).paso === "entrega"} />
      : <p>Las compras estarán disponibles cuando se confirmen precios y existencias.</p>}
  </main>;
}
