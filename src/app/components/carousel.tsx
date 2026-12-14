"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { SelectionDevice } from "../../lib/catalog/comparison";
import { DeviceLink, useDevicePreview, type CarouselDirection } from "./device-browser";

export type ShowcaseEntry = {
  device: SelectionDevice;
  href: string;
  label: string;
  image: NonNullable<SelectionDevice["image"]>;
};

export function Carousel({ entries }: { entries: ShowcaseEntry[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<CarouselDirection>();
  const start = useRef<{ x: number; y: number } | null>(null);
  const links = useRef(new Map<number, HTMLAnchorElement>());
  const section = useRef<HTMLElement>(null);
  const preview = useDevicePreview();
  const count = entries.length;
  const current = index % count;

  function select(position: number, step?: CarouselDirection, open = false) {
    const next = (position + count) % count;
    setIndex(next);
    setDirection(step);
    const origin = links.current.get(next);
    if (open && origin) {
      preview?.show({
        device: entries[next].device, href: entries[next].href, origin, direction: step,
        move: count > 1 ? (arrow) => select(next + arrow, arrow, true) : undefined,
      });
    }
  }

  function move(step: CarouselDirection) {
    const origin = preview?.preview?.origin;
    select(current + step, step, !!origin && !!section.current?.contains(origin));
  }

  return (
    <section ref={section} className="showcase" aria-label="Celulares destacados" aria-roledescription="carrusel"
      data-direction={direction === -1 ? "previous" : direction === 1 ? "next" : undefined}
      onKeyDown={event => {
        if (count < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        if (event.target instanceof Element && event.target.closest("a")) {
          event.currentTarget.querySelector("button")?.focus({ preventScroll: true });
        }
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={event => {
        if (!start.current) return;
        const dx = event.changedTouches[0].clientX - start.current.x;
        const dy = event.changedTouches[0].clientY - start.current.y;
        start.current = null;
        if (count > 1 && Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
      }}>
      {count > 1 && <button type="button" aria-label="Modelo anterior" onClick={() => move(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>}
      <ul className="showcase-track">
        {entries.map(({ device, href, label, image }, i) => {
          const delta = (i - current + count) % count;
          const position = delta === 0 ? "center" : count < 3 ? "away" :
            delta === 1 ? "right" : delta === count - 1 ? "left" : "away";
          return (
            <li key={href} data-slot={position} inert={position === "away"}>
              <DeviceLink device={device} href={href}
                linkRef={link => { if (link) links.current.set(i, link); else links.current.delete(i); }}
                onOpen={() => select(i, undefined, true)}>
                <div className="showcase-photo">
                  <Image src={image.src} alt="" fill loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"} sizes="(max-width: 600px) 70vw, 400px" />
                </div>
                <strong>{label}</strong>
              </DeviceLink>
            </li>
          );
        })}
      </ul>
      {count > 1 && <button type="button" aria-label="Modelo siguiente" onClick={() => move(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>}
      <span className="sr-only" aria-live="polite" aria-atomic="true">{entries[current].label}, {current + 1} de {count}</span>
    </section>
  );
}
