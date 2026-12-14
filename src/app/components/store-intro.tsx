"use client";

import { useLayoutEffect, useRef } from "react";
import { getOrbisAudio, playOrbisTone } from "./orbis-audio";
import styles from "./store-intro.module.css";

const INTRO_MS = 5000;

export function StoreIntro() {
  const overlay = useRef<HTMLDivElement>(null);
  const skipButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const dialog = overlay.current;
    if (!root.dataset.welcome || !dialog) return;
    const shop = Array.from(document.querySelectorAll<HTMLElement>(".site-header, .footer, .comparison-tray, .skip, #contenido"));
    const previous = shop.map(el => el.inert);
    const launcher = document.querySelector<HTMLElement>("[data-orbis-launcher]");
    const image = launcher?.querySelector("img");
    let finished = false;
    let keyboard = false;
    let timeout = 0;
    const cues: OscillatorNode[] = [];
    let scheduled = false;
    const skip = skipButton.current;
    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      delete root.dataset.welcome;
      root.style.removeProperty("--intro-offset");
      shop.forEach((el,i) => { el.inert = previous[i]; });
      window.removeEventListener("pagehide", finish);
      document.removeEventListener("visibilitychange", cancelAudio);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("click", unlockAudio, true);
      window.removeEventListener("keydown", unlockAudio, true);
      skip?.removeEventListener("click", finish);
      cues.forEach(cue => cue.stop());
      image?.removeEventListener("error", finish);
      launcher?.removeEventListener("animationend", landed);
      if (keyboard && dialog?.contains(document.activeElement)) {
        document.querySelector<HTMLElement>(".header-wordmark")?.focus({ preventScroll:true });
      }
    }
    function landed(event: AnimationEvent) { if (event.target === launcher) finish(); }
    function escape(e: KeyboardEvent) { keyboard = true; if (e.key === "Escape") finish(); }
    function cancelAudio() { if (document.hidden) cues.forEach(cue => cue.stop()); }
    if (image?.complete && !image.naturalWidth) { finish(); return; }
    shop.forEach(el => { el.inert = true; });
    const start = Number(root.dataset.welcomeSince);
    const elapsed = Number.isFinite(start) ? Math.min(1600, Math.max(0, performance.now() - start)) : 0;
    const timelineStart = performance.now() - elapsed;
    async function scheduleSounds() {
      if (finished || scheduled) return;
      const context = await getOrbisAudio();
      if (!context || finished || scheduled) return;
      scheduled = true;
      for (const [time, pitch] of [[2250, 580], [3600, 690]]) {
        const delay = (timelineStart + time - performance.now()) / 1000;
        if (delay > 0) cues.push(playOrbisTone(context, context.currentTime + delay, pitch));
      }
    }
    function unlockAudio(event: Event) { if (event.isTrusted) void scheduleSounds(); }
    root.style.setProperty("--intro-offset", `${-elapsed}ms`);
    launcher?.addEventListener("animationend", landed);
    root.dataset.welcome = "playing";
    dialog.focus({preventScroll:true});
    skip?.addEventListener("click", finish);
    window.addEventListener("click", unlockAudio, true);
    window.addEventListener("keydown", unlockAudio, true);
    image?.addEventListener("error", finish);
    window.addEventListener("pagehide", finish);
    document.addEventListener("visibilitychange", cancelAudio);
    window.addEventListener("keydown", escape);
    void scheduleSounds();
    // Background tabs and failed styles may never deliver animationend.
    timeout = window.setTimeout(finish, INTRO_MS + 1100 - elapsed);
    return () => {
      const resumeSetup = !finished && dialog.isConnected && location.pathname === "/";
      finish();
      if (resumeSetup) {
        root.dataset.welcome = "waiting";
        queueMicrotask(() => { if (root.dataset.welcome === "waiting") delete root.dataset.welcome; });
      }
    };
  }, []);
  return (
    <div ref={overlay} className={styles.opening} role="dialog" aria-modal="true" aria-label="Bienvenida a Factor Phone" tabIndex={-1}>
      <span className={`${styles.caption} ${styles.question}`} aria-hidden="true">?</span>
      <span className={`${styles.caption} ${styles.greeting}`}>Hola, bienvenido</span>
      <div className={styles.controls}>
        <button ref={skipButton} type="button" className={styles.skip}>Saltar intro</button>
      </div>
    </div>
  );
}
