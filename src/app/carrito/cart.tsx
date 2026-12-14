"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import type { Item } from "../../lib/checkout/sandbox";

const key = "factor-phone:demo-cart:1";
function listen(change: () => void) {
  window.addEventListener("storage", change);
  window.addEventListener("cart-change", change);
  return () => {
    window.removeEventListener("storage", change);
    window.removeEventListener("cart-change", change);
  };
}
export function readCart() {
  try { return localStorage.getItem(key) ?? "[]"; } catch { return "[]"; }
}
export function useCart(): Item[] {
  const raw = useSyncExternalStore(listen, readCart, () => "[]");
  try {
    const items = JSON.parse(raw);
    if (Array.isArray(items) && items.length <= 10 && items.every(item => typeof item.sku === "string"
      && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99)) return items;
  } catch { return []; }
  return [];
}
export function writeCart(items: Item[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event("cart-change"));
    return true;
  } catch { return false; }
}

export function CartLink() {
  const count = useCart().reduce((sum, item) => sum + item.quantity, 0);
  return <Link href="/carrito" className="cart-link" aria-label={`Carrito, ${count} unidades`}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h3l3 13h11l3-9H6M10 20h.1M18 20h.1"/></svg>
    {count > 0 && <span className="selection-count">{count}</span>}
  </Link>;
}

export function BuySample({ sku, stock }: { sku: string; stock: number }) {
  const items = useCart();
  const router = useRouter();
  const [notice, setNotice] = useState("");
  const quantity = items.find(item => item.sku === sku)?.quantity ?? 0;
  function add(now: boolean) {
    const next = [...items.filter(item => item.sku !== sku), { sku, quantity: now ? Math.max(1, quantity) : quantity + 1 }];
    if (!writeCart(next)) return setNotice("Activa el almacenamiento del navegador.");
    if (now) router.push("/carrito?paso=entrega");
    else setNotice("Añadido al carrito.");
  }
  return <div className="sample-buy">
    <button className="button" disabled={!stock || quantity >= stock} onClick={() => add(false)}>
      {!stock ? "Agotado" : quantity >= stock ? "Máximo añadido" : "Agregar al carrito"}
    </button>
    <button className="button" disabled={!stock} onClick={() => add(true)}>Comprar ahora</button>
    <span role="status">{notice}</span>
    {!!quantity && <Link href="/carrito">Ver carrito →</Link>}
  </div>;
}
