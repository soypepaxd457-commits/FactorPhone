"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { SelectionDevice } from "../../lib/catalog/comparison";
import { SelectionButtons } from "./selection-buttons";

export type CarouselDirection = -1 | 1;

type Preview = {
  device: SelectionDevice;
  href: string;
  origin: HTMLAnchorElement;
  move?: (direction: CarouselDirection) => void;
  direction?: CarouselDirection;
};

const PreviewContext = createContext<{ preview: Preview | null; show: (preview: Preview) => void } | null>(null);

export function useDevicePreview() {
  return useContext(PreviewContext);
}

export function DeviceLink({ device, href, children, onOpen, linkRef }: {
  device: SelectionDevice;
  href: string;
  children: ReactNode;
  onOpen?: (origin: HTMLAnchorElement) => void;
  linkRef?: (element: HTMLAnchorElement | null) => void;
}) {
  const preview = useDevicePreview();
  const open = onOpen ?? (preview && ((origin: HTMLAnchorElement) => preview.show({ device, href, origin })));
  return (
    <Link ref={linkRef} className="catalog-card-link" href={href} aria-haspopup="dialog"
      onClick={event => {
        if (!open || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        open(event.currentTarget);
      }}>
      {children}
      <span className="catalog-card-view">Ver <span aria-hidden="true">↗</span></span>
    </Link>
  );
}

export function DeviceBrowser({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <BrowserSession key={pathname}>{children}</BrowserSession>;
}

function BrowserSession({ children }: { children: ReactNode }) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const show = useCallback((next: Preview) => setPreview(next), []);
  return (
    <PreviewContext.Provider value={{ preview, show }}>
      {children}
      {preview && <DeviceWindow preview={preview} dismiss={() => setPreview(null)} />}
    </PreviewContext.Provider>
  );
}

function moveGrid(change: () => void, origin: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = reduced ? [] : Array.from(document.querySelectorAll<HTMLElement>(".catalog-card"))
    .map(card => ({ card, rect: card.getBoundingClientRect() }))
    .filter(({rect}) => rect.height && rect.bottom > 0 && rect.top < innerHeight);
  const position = origin.getBoundingClientRect();
  for (const {card} of cards) {
    card.getAnimations().filter(animation => animation.id === "preview-reflow").forEach(animation => animation.cancel());
  }
  change();
  if (!origin.closest(".showcase") && position.bottom > 0 && position.top < innerHeight && origin.isConnected) {
    window.scrollBy({top:origin.getBoundingClientRect().top - position.top,behavior:"instant"});
  }
  const frames = cards.map(({card,rect}) => ({card,rect,next:card.getBoundingClientRect()}));
  for (const {card,rect,next} of frames) {
    if (!next.width || !next.height) continue;
    const x = rect.x - next.x;
    const y = rect.y - next.y;
    if (Math.abs(x)+Math.abs(y)+Math.abs(rect.width-next.width) < 1) continue;
    const animation = card.animate([
      {transformOrigin:"0 0",transform:`translate(${x}px,${y}px) scale(${Math.min(rect.width/next.width,rect.height/next.height)})`},
      {transformOrigin:"0 0",transform:"none"},
    ],{duration:250,easing:"cubic-bezier(.22,.78,.25,1)"});
    animation.id = "preview-reflow";
  }
}

function DeviceWindow({ preview, dismiss }: { preview: Preview; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closing = useRef<Animation | null>(null);
  const { device, href, origin, move, direction } = preview;
  const initialOrigin = useRef(origin);
  const activeOrigin = useRef(origin);
  const { values } = device;

  useLayoutEffect(() => {
    const panel = dialog.current!;
    const mobile = matchMedia("(max-width: 900px)");
    function position() {
      if (panel.open && panel.matches(":modal") !== mobile.matches) panel.close();
      if (!panel.open) {
        if (mobile.matches) panel.showModal();
        else panel.show();
      }
      panel.scrollTop = 0;
      panel.querySelector<HTMLButtonElement>("[data-preview-close]")?.focus({ preventScroll: true });
    }
    if (mobile.matches) position();
    else moveGrid(position, initialOrigin.current);
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        panel.querySelector<HTMLButtonElement>("[data-preview-close]")?.click();
      }
    }
    const observer = new MutationObserver(() => { if (!activeOrigin.current.isConnected) panel.close(); });
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("keydown", escape);
    mobile.addEventListener("change", position);
    return () => {
      closing.current?.cancel();
      closing.current = null;
      observer.disconnect();
      document.removeEventListener("keydown", escape);
      mobile.removeEventListener("change", position);
    };
  }, []);

  useLayoutEffect(() => {
    closing.current?.cancel();
    closing.current = null;
    activeOrigin.current = origin;
    origin.setAttribute("aria-expanded", "true");
    if (dialog.current) dialog.current.scrollTop = 0;
    return () => origin.removeAttribute("aria-expanded");
  }, [origin]);

  function close() {
    const panel = dialog.current;
    if (!panel?.open || closing.current) return;

    function finish() {
      if (!panel?.open) return;
      if (panel.matches(":modal")) panel.close();
      else moveGrid(() => panel.close(), origin);
      const focusTarget = activeOrigin.current;
      if (focusTarget.isConnected) focusTarget.focus({ preventScroll: true });
      dismiss();
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    closing.current = panel.animate([
      { opacity: getComputedStyle(panel).opacity },
      { opacity: 0, translate: panel.matches(":modal") ? "0 8px" : "10px 0" },
    ], { duration: 150, easing: "ease-in", fill: "forwards" });
    void closing.current.finished.then(finish, () => {});
  }

  return (
    <dialog ref={dialog} className="device-window" data-orbis-device={JSON.stringify(device)} aria-labelledby="preview-title"
      onKeyDown={event => {
        if (!move || !(event.target instanceof HTMLElement) || !event.target.closest(".preview-controls")) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
      onClose={event => { if (!event.currentTarget.open) dismiss(); }}
      onCancel={event => { event.preventDefault(); close(); }}>
      <div className="preview-top">
        <span>{device.brand} · {values.range}</span>
        <div className="preview-controls">
          {move && <>
            <button type="button" aria-label="Ver modelo anterior" onClick={() => move(-1)}>‹</button>
            <button type="button" aria-label="Ver modelo siguiente" onClick={() => move(1)}>›</button>
          </>}
          <button type="button" aria-label="Cerrar ficha" data-preview-close="" onClick={close}>×</button>
        </div>
      </div>
      <div key={href} className="preview-content" data-direction={direction === -1 ? "previous" : direction === 1 ? "next" : undefined}>
        <div className="preview-photo">
          {device.image ? <Image src={device.image.src} alt={device.image.alt} fill sizes="360px" loading="eager" /> : "Foto pendiente"}
        </div>
        <h2 id="preview-title" aria-live="polite">{device.name}</h2>
        <p>{values.price ?? "Precio por confirmar"}</p>
        {values.stock && <small>{values.stock}</small>}
        <dl>
          <div><dt>Procesador</dt><dd>{values.processor ?? "Por verificar"}</dd></div>
          <div><dt>RAM</dt><dd>{values.ram ?? "Por verificar"}</dd></div>
          <div><dt>Almacenamiento</dt><dd>{values.storage ?? "Por verificar"}</dd></div>
          <div><dt>AnTuTu</dt><dd>{values.antutu ?? "Por verificar"}</dd></div>
        </dl>
        <SelectionButtons item={device.ref} name={device.name} />
        <button className="preview-orbis" type="button" onClick={() => window.dispatchEvent(new Event("orbis:open"))}>¿Dudas? Pregunta a Orbis</button>
        <div data-orbis-panel-slot />
        <Link href={href} onClick={event => {
          if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) dismiss();
        }}>Ficha completa ↗</Link>
      </div>
    </dialog>
  );
}
