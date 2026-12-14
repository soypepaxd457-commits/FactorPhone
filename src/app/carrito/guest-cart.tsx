"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDop, productHref, variantLabel, type CatalogProduct } from "../../lib/catalog/view-model";
import type { Receipt, Delivery } from "../../lib/checkout/sandbox";
import { readCart, useCart, writeCart } from "./cart";
import { checkout } from "./actions";

const steps = ["Carrito", "Entrega", "Pago", "Revisión"];
export function GuestCart({ sample, direct }: { sample: CatalogProduct; direct: boolean }) {
  const items = useCart();
  const [step, setStep] = useState(direct ? 1 : 0);
  const [delivery, setDelivery] = useState<Delivery>("pickup");
  const [review, setReview] = useState<{ quote: Receipt["quote"]; request: string; cart: string }>();
  const [orders, setOrders] = useState<Receipt[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const cart = JSON.stringify(items);
  const current = review?.cart === cart ? review : undefined;
  const stage = step === 3 && !current ? 0 : step;

  useEffect(() => {
    let active = true;
    async function refresh() {
      const result = await checkout({ kind: "list" });
      if (!active) return;
      if (result.orders) setOrders(result.orders);
      else if (result.error) setError(result.error);
    }
    const load = () => refresh().catch(() => { if (active) setError("No se pudo actualizar el seguimiento."); });
    load();
    const timer = setInterval(load, 60000);
    return () => { active = false; clearInterval(timer); };
  }, []);

  async function submit(action: Parameters<typeof checkout>[0]) {
    setBusy(true);
    setError("");
    try {
      const result = await checkout(action);
      if (result.error) return setError(result.error);
      if (result.quote) {
        setReview({ quote: result.quote, request: result.request, cart });
        setStep(3);
      }
      if (result.orders) {
        setOrders(result.orders);
        if (action.kind === "confirm") {
          if (readCart() === cart) writeCart([]);
          setStep(0);
          setReview(undefined);
        }
      }
    } catch { setError("No se pudo completar la operación. Revisa el seguimiento antes de reintentar."); }
    finally { setBusy(false); }
  }

  function change(sku: string, quantity: number) {
    const updated = items.map(item => item.sku === sku ? { sku, quantity } : item).filter(item => item.quantity > 0);
    setError(writeCart(updated) ? "" : "No se pudo guardar el carrito.");
    setStep(0);
    setReview(undefined);
  }

  const quote = current?.quote;
  return <>
    <p className="cart-warning">Simulación local · Datos ficticios, sin cobros ni envíos reales.</p>
    {!!items.length && <section className="cart-box">
      <p className="cart-step">Paso {stage + 1} de 4</p>
      <h2>{steps[stage]}</h2>
      {items.map(item => {
        const variant = sample.variants.find(v => v.sku === item.sku);
        return <div key={item.sku} className="cart-line">
          <div><strong>{sample.name}</strong><p>{variant ? variantLabel(variant) : "Variante no disponible"}</p>
            {variant?.priceMinor && <p>{formatDop(variant.priceMinor)} por unidad</p>}</div>
          {stage === 0 ? <div className="cart-actions">
            <button aria-label="Restar unidad" disabled={item.quantity <= 1} onClick={() => change(item.sku, item.quantity - 1)}>−</button>
            <strong>{item.quantity}</strong>
            <button aria-label="Sumar unidad" disabled={item.quantity >= (variant?.stockOnHand ?? 0)} onClick={() => change(item.sku, item.quantity + 1)}>+</button>
            <button onClick={() => change(item.sku, 0)}>Quitar</button>
          </div> : <span>× {item.quantity}</span>}
        </div>;
      })}
      {stage === 0 && <p>Subtotal estimado · {formatDop(items.reduce((sum, item) =>
        sum + (sample.variants.find(v => v.sku === item.sku)?.priceMinor ?? 0) * item.quantity, 0))}</p>}
      {stage === 1 && <>
        <p>Invitado de prueba · cliente@example.test</p>
        <label><input type="radio" name="entrega" checked={delivery === "pickup"} onChange={() => setDelivery("pickup")} /> Recogida de prueba · Gratis</label>
        <label><input type="radio" name="entrega" checked={delivery === "delivery"} onChange={() => setDelivery("delivery")} /> Envío simulado · RD$150</label>
        {delivery === "delivery" && <p>Dirección ficticia · Calle de Prueba 01, Nagua</p>}
      </>}
      {stage === 2 && <p>Pago al recibir · Simulado. La reserva dura 15 minutos.</p>}
      {stage === 3 && quote && <>
        <p>{delivery === "pickup" ? "Recogida en tienda de prueba" : "Calle de Prueba 01, Nagua"} · Pago al recibir</p>
        <p>Subtotal {formatDop(quote.subtotal)} · Envío {formatDop(quote.shipping)}</p>
        <strong className="cart-price">Total de prueba {formatDop(quote.total)}</strong>
      </>}
      <div className="cart-actions">
        {stage > 0 && <button disabled={busy} onClick={() => setStep(stage - 1)}>Atrás</button>}
        {stage < 2 && <button className="button" onClick={() => setStep(stage + 1)}>{stage ? "Continuar al pago" : "Continuar como invitado"}</button>}
        {stage === 2 && <button className="button" disabled={busy} onClick={() => submit({ kind:"quote", items, delivery })}>Revisar total</button>}
        {stage === 3 && current && <button className="button" disabled={busy} onClick={() => submit({
          kind:"confirm", items, delivery, request:current.request, total:current.quote.total,
        })}>Confirmar simulación</button>}
      </div>
    </section>}
    {error && <p role="alert">{error}</p>}
    {!!orders.length && <section className="cart-box" aria-live="polite">
      <h2>Mis pedidos de prueba</h2>
      {orders.map(order => <div key={order.id} className="cart-line">
        <div><strong>#{order.id.slice(0,8)} · {order.status}</strong>
          <p>{formatDop(order.quote.total)} · {order.quote.delivery === "pickup" ? "Recogida" : "Envío"} · Sin cobro</p>
          {order.status === "Reservado" && <p>Vence a las {new Date(order.expires).toLocaleTimeString("es-DO")}</p>}
        </div>
        {order.status === "Reservado" && <button disabled={busy} onClick={() => submit({ kind:"cancel", id:order.id })}>Cancelar reserva</button>}
      </div>)}
      <small>Confirmación de prueba sin valor fiscal.</small>
    </section>}
    <section className="cart-box">
      {!items.length && !orders.length && <h2>Tu carrito está vacío</h2>}
      <p>Los 45 celulares del catálogo tienen precios pendientes. Puedes ensayar la compra con un equipo ficticio.</p>
      <div className="cart-actions"><Link className="button" href={productHref(sample)}>Ver equipo de prueba</Link>
      <Link href="/celulares">Volver al catálogo</Link></div>
    </section>
  </>;
}
