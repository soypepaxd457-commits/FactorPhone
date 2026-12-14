"use client";

import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import type { SelectionDevice } from "../../lib/catalog/comparison";
import { destinations, interpret, type Guide, type Reply } from "../../lib/catalog/orbis";
import { brands } from "../shop-preview";
import { AssistantFace, type AssistantExpression } from "./assistant-face";
import { soundOrbisAction } from "./orbis-audio";
import { useAssistantMotion } from "./use-assistant-motion";
import styles from "./shopping-assistant.module.css";

export function ShopAssistant() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<Reply | null>(null);
  const [device, setDevice] = useState<SelectionDevice | null>(null);
  const [reaction, setReaction] = useState<AssistantExpression>("neutral");
  const [hint, setHint] = useState(false);
  const [compact, setCompact] = useState(false);
  const [slot,setSlot] = useState<HTMLElement | null>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [seenDevice, setSeenDevice] = useState<string>();
  const [guide, setGuide] = useState<Guide>();
  const subject = useRef<HTMLElement | null>(null);
  const dock = useRef<HTMLSpanElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const face = useRef<HTMLSpanElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [closed,setClosed] = useState(false);
  const panelId = useId();
  const expression = guide ? "attention" : open ? "thinking" : reaction;
  useAssistantMotion(face, !!guide);

  useLayoutEffect(() => {
    const button = launcher.current;
    if (!button) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let scrollEnd = 0;
    let previousTarget: HTMLElement | null = null;
    let docked = false;
    function measure() {
      frame = 0;
      const stage = document.getElementById("orbis-stage")?.getBoundingClientRect();
      const tab = dock.current?.getBoundingClientRect();
      if (!tab || !button) return;
      let travel = 1;
      if (stage) {
        const lead = Math.min(150, innerHeight * .23);
        const maxScroll = Math.max(0, (document.scrollingElement?.scrollHeight ?? innerHeight) - innerHeight);
        const start = Math.max(0, Math.min(scrollY + stage.top - lead, maxScroll * .35));
        const end = Math.min(maxScroll, start + Math.max(400, Math.min(520, stage.height)));
        travel = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, end - start)));
      }
      const inPreview = !!document.querySelector(".device-window[open]");
      const compactTravel = inPreview ? 1 : travel;
      // Cross the space above the title first. Descend beside the photos.
      const horizontal = Math.min(1, compactTravel / .56);
      const vertical = Math.max(0, (compactTravel - .56) / .44);
      const across = horizontal * horizontal * (3 - 2 * horizontal);
      const down = vertical * vertical * (3 - 2 * vertical);
      const starting = stage ?? tab;
      const centerX = starting.left + starting.width / 2;
      const centerY = starting.top + starting.height / 2;
      const size = starting.width + (tab.width - starting.width) * across;
      let x = centerX + (tab.left + tab.width / 2 - centerX) * across;
      const visibleStartY = Math.max(centerY, size / 2 + 8);
      let y = visibleStartY + (tab.top + tab.height / 2 - visibleStartY) * down;
      const possible = guide ? document.querySelector<HTMLElement>(destinations[guide]) : null;
      const target = possible?.getClientRects().length ? possible : null;
      if (previousTarget !== target) {
        previousTarget?.removeAttribute("data-orbis-highlight");
        target?.setAttribute("data-orbis-highlight", "");
        previousTarget = target;
      }
      subject.current = target;
      const rect = target?.getBoundingClientRect();
      const visible = rect ? rect.top >= 0 && rect.bottom <= innerHeight : false;
      if (rect && visible && innerWidth > 900) {
        x = Math.max(35, Math.min(innerWidth - 35, rect.left + rect.width / 2));
        y = Math.min(innerHeight - 40, rect.bottom + 43);
      }
      button.style.setProperty("--assistant-x", x.toFixed(2)+"px");
      button.style.setProperty("--assistant-y", y.toFixed(2)+"px");
      button.style.setProperty("--assistant-scale", String((rect && visible ? tab.width : size) / 320));
      button.style.setProperty("--intro-scale", String(Math.min(innerWidth * .84, innerHeight * .63, 460) / 320));
      if (rect && visible) {
        const angle = Math.atan2(rect.top + rect.height / 2 - y, rect.left + rect.width / 2 - x);
        button.style.setProperty("--orbis-guide-x", (Math.cos(angle)*20)+"%");
        button.style.setProperty("--orbis-guide-y", (Math.sin(angle)*18)+"%");
      }
      button.dataset.positioned = "true";
      const next = compactTravel > (docked ? .87 : .98);
      if (docked !== next) { docked = next; setCompact(next); }
      setOffscreen(!!target && !visible);
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    function followScroll() {
      if (button && path === "/" && !guide) {
        // Scrolling supplies its own timeline. Restarting CSS transitions on
        // each frame makes the launcher lag and jump when the wheel stops.
        button.dataset.orbisScroll = "";
        clearTimeout(scrollEnd);
        scrollEnd = window.setTimeout(() => { delete button.dataset.orbisScroll; }, 160);
      }
      schedule();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const previewObserver = new MutationObserver(schedule);
    previewObserver.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open", "data-folded"] });
    const home = document.querySelector(".home");
    if (home) observer.observe(home);
    const landing = document.getElementById("orbis-stage");
    if (landing) observer.observe(landing);
    measure();
    let active = true;
    void document.fonts.ready.then(() => { if (active) schedule(); });
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", followScroll, {passive:true});
    media.addEventListener("change", schedule);
    return () => {
      active = false;
      observer.disconnect();
      previewObserver.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(scrollEnd);
      delete button.dataset.orbisScroll;
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", followScroll);
      media.removeEventListener("change", schedule);
      previousTarget?.removeAttribute("data-orbis-highlight");
    };
  }, [path, guide]);

  useEffect(() => {
    let timer = 0;
    let idle = 0;
    let lastPointer = -Infinity;
    const activity = () => {
      setReaction(current => current === "rest" ? "neutral" : current);
      clearTimeout(idle);
      idle = window.setTimeout(() => setReaction("rest"), 24000);
    };
    function pointerActivity(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastPointer < 400) return;
      lastPointer = now;
      activity();
    }
    let current = "";
    let lastCount: string | undefined;
    function reactTo(expression:AssistantExpression, delay = 3300) {
      setReaction(expression);
      clearTimeout(timer);
      timer = window.setTimeout(() => setReaction("neutral"),delay);
    }
    function refresh() {
      setSlot(document.querySelector<HTMLElement>(".device-window[open] [data-orbis-panel-slot]"));
      const next = document.querySelector<HTMLElement>(".device-window[open][data-orbis-device], .detail-copy[data-orbis-device]")?.dataset.orbisDevice ?? "";
      if (next !== current) {
        current = next;
        setDevice(next ? JSON.parse(next) : null);
        setResponse(null);
        if (next) reactTo("curious");
      }
      const count = document.querySelector(".catalog-count")?.textContent;
      if (count && count !== lastCount) {
        lastCount = count;
        if (count.includes(" para ")) reactTo(count.startsWith("0 ") ? "confused" : "happy");
      }
    }
    const observer = new MutationObserver(refresh);
    observer.observe(document.body,{subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:["data-orbis-device","open"]});
    refresh();
    activity();
    document.addEventListener("pointerdown",activity,{passive:true});
    document.addEventListener("pointermove",pointerActivity,{passive:true});
    document.addEventListener("keydown",activity);
    document.addEventListener("scroll",activity,{passive:true});
    const focus = (event:FocusEvent) => {
      if ((event.target as Element | null)?.id === "search") reactTo("focused");
    };
    const search = (event:Event) => {
      if ((event.target as Element | null)?.id === "search") reactTo("focused");
    };
    document.addEventListener("focusin", focus);
    document.addEventListener("input", search);
    return () => {
      clearTimeout(timer);
      clearTimeout(idle);
      document.removeEventListener("pointerdown",activity);
      document.removeEventListener("pointermove",pointerActivity);
      document.removeEventListener("keydown",activity);
      document.removeEventListener("scroll",activity);
      observer.disconnect();
      document.removeEventListener("focusin",focus);
      document.removeEventListener("input",search);
    };
  }, []);

  const deviceKey = device?.ref.path;
  useEffect(() => {
    if (open || closed || !deviceKey || seenDevice === deviceKey) return;
    const start = window.setTimeout(() => { setHint(true); setSeenDevice(deviceKey); },700);
    return () => clearTimeout(start);
  },[deviceKey,open,seenDevice,closed]);
  useEffect(() => {
    if (!hint) return;
    const stop = window.setTimeout(() => setHint(false),6200);
    return () => clearTimeout(stop);
  },[hint]);

  useEffect(() => {
    function reset() { setGuide(undefined); setOpen(false); setHint(false); setResponse(null); }
    const id = window.setTimeout(reset,0);
    return () => clearTimeout(id);
  },[path]);

  useEffect(() => {
    function keys(event:KeyboardEvent) {
      if (event.key !== "Escape" || (!open && !guide)) return;
      event.preventDefault();
      if (guide) { setGuide(undefined); setResponse(null); }
      else { setOpen(false); setClosed(true); launcher.current?.focus({preventScroll:true}); }
    }
    function reached(event:Event) {
      if (guide && event.target instanceof Node && subject.current?.contains(event.target)) {
        setGuide(undefined);
        setResponse(null);
      }
    }
    document.addEventListener("keydown",keys,true);
    document.addEventListener("click",reached,true);
    return () => {
      document.removeEventListener("keydown",keys,true);
      document.removeEventListener("click",reached,true);
    };
  },[open,guide]);

  useEffect(() => {
    const layer = document.querySelector<HTMLDialogElement>(".device-window[open]");
    if (!layer) return;
    const close = () => { if (!layer.open) { setOpen(false); setGuide(undefined); } };
    layer.addEventListener("close",close);
    return () => layer.removeEventListener("close",close);
  },[deviceKey]);

  useEffect(() => {
    const receive = () => {void soundOrbisAction(520);setOpen(true);setHint(false);setTimeout(() => input.current?.focus(),0);};
    window.addEventListener("orbis:open",receive);
    return () => window.removeEventListener("orbis:open",receive);
  },[]);

  function toggle() {
    setHint(false);
    if (open) { setOpen(false); setClosed(true); setGuide(undefined); }
    else { void soundOrbisAction(520); setOpen(true); setTimeout(() => input.current?.focus({preventScroll:true}),0); }
  }
  function ask(value:string) {
    if (!value.trim()) return;
    void soundOrbisAction(620);
    const answer = interpret(value.slice(0,200),device,brands.map(([name]) => name));
    setQuestion("");
    setGuide(answer.guide);
    setResponse(answer);
    if (answer.close) { setOpen(false); setClosed(true); launcher.current?.focus(); }
  }
  function submit(event: FormEvent) { event.preventDefault(); ask(question); }
  const alignment = path === "/" && !compact && !guide;
  if (path === "/system") return null;
  const panel = (
      <section id={panelId} className={styles.panel} hidden={!open} aria-labelledby={panelId+"-heading"}>
        <div className={styles.panelHeader}>
          <h2 id={panelId+"-heading"}>Orbis</h2>
          <button type="button" className={styles.close} aria-label="Minimizar ayuda" onClick={() => { toggle(); launcher.current?.focus(); }}>×</button>
        </div>
        {device && <p className={styles.context}>{device.brand} {device.name}</p>}
        <div className={styles.orbisReply} aria-live="polite">{response?.text || "¿Qué quieres encontrar?"}</div>
        {response?.link && <Link className={styles.orbisAction} href={response.link} onClick={() => {setOpen(false);setGuide(undefined);}}>Abrir destino ↗</Link>}
        {guide && offscreen &&  <button className={styles.orbisAction} onClick={()=>subject.current?.scrollIntoView({
          block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        })}>Mostrar control ↓</button>}
        {guide && <button type="button" className={styles.orbisAction} onClick={() => {setGuide(undefined);setResponse({text:"Guía cancelada."});}}>Cancelar guía</button>}
        <form className={styles.orbisForm} onSubmit={submit}>
          <label htmlFor={panelId+"-input"} className="sr-only">Pregunta a Orbis</label>
          <input id={panelId+"-input"} ref={input} value={question} maxLength={200} onChange={e=>setQuestion(e.target.value)} placeholder="Pregunta a Orbis"/>
          <button className="button" disabled={!question.trim()}>Enviar</button>
        </form>
        <div className={styles.orbisSuggestions}>
          {(device ? ["Rendimiento","Batería","Comparar"] : ["Catálogo","Ofertas","Comparar"]).map(text =>
            <button key={text} type="button" onClick={()=>ask(text)}>{text}</button>)}
        </div>
        <details className={styles.orbisMore}><summary>Ayuda y opciones</summary>
          <Link href="/#presupuesto" onClick={()=>setOpen(false)}>Buscar por presupuesto</Link>
          <Link href="/system" onClick={()=>setOpen(false)}>System · Configuración</Link>
        </details>
      </section>
  );
  return <>
    <span ref={dock} className={styles.orbisDockTarget} aria-hidden="true"/>
    <button type="button" data-orbis-launcher="" data-orbis-guide={guide ? "" : undefined}
      data-orbis-home={path === "/" ? "" : undefined} data-orbis-compact={compact ? "" : undefined}
      ref={launcher} className={styles.orbisLauncher} aria-label={open ? "Cerrar Orbis" : "Abrir Orbis"}
      aria-controls={panelId} aria-expanded={open} onClick={toggle}>
      <AssistantFace faceRef={face} expression={expression} priority={path === "/"}/>
    </button>
    <aside className={styles.orbisPanelDock} data-orbis-docked={alignment ? "false" : "true"}>
      {!slot && hint && !!device && !open && !closed && <button className={styles.orbisHint} onClick={toggle}>
        ¿Quieres conocer el rendimiento de este dispositivo?
      </button>}
      {!slot && panel}
    </aside>
    {slot && createPortal(panel,slot)}
  </>;
}

