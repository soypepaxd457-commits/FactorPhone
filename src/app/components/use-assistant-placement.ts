"use client";

import { useLayoutEffect, type RefObject } from "react";

export function useAssistantPlacement(
  originRef: RefObject<HTMLDivElement | null>,
  targetRef: RefObject<HTMLSpanElement | null>,
  launcherRef: RefObject<HTMLButtonElement | null>,
  onDock: (value: boolean) => void,
) {
  useLayoutEffect(() => {
    const origin = originRef.current;
    const target = targetRef.current;
    const launcher = launcherRef.current;
    if (!origin || !target || !launcher) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let atDock = false;
    let progress = 0;
    let lastTime = 0;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const ease = (value: number) => value * value * (3 - 2 * value);
    const lerp = (start: number, finish: number, t: number) => start + (finish - start) * t;

    const update = (time = performance.now()) => {
      frame = 0;
      const from = origin.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const goal = clamp(window.scrollY / Math.max(240, from.height + 80));
      const dt = Math.min(48, time - lastTime);
      progress = !lastTime || reduced.matches || Math.abs(goal - progress) < .002
        ? goal : progress + (goal - progress) * (1 - Math.exp(-Math.max(1, dt) / 62));
      lastTime = time;
      if (progress !== goal) schedule();
      const travel = progress;
      const compact = reduced.matches ? travel > .3 : travel >= (atDock ? .93 : .99);
      const size = reduced.matches ? Number(compact) : ease(clamp(travel / .8));
      const horizontal = reduced.matches ? Number(compact) : ease(travel);
      const vertical = reduced.matches ? Number(compact) : ease(clamp((travel - .22) / .78));
      const x = lerp(from.left, to.left, horizontal);
      const y = lerp(Math.max(8, from.top + window.scrollY - travel * Math.max(240, from.height + 80)), to.top, vertical);
      launcher.style.setProperty("--assistant-x", `${x.toFixed(2)}px`);
      launcher.style.setProperty("--assistant-y", `${y.toFixed(2)}px`);
      launcher.style.setProperty("--assistant-scale", String(lerp(1, to.width / Math.max(1, from.width), size)));
      launcher.style.setProperty("--intro-scale", String(Math.min(innerWidth * .83, innerHeight * .56, 440) / Math.max(1, from.width)));
      origin.parentElement?.style.setProperty("--greeting-opacity", `${(1 - clamp(travel * 3)).toFixed(2)}`);
      if (launcher.dataset.compact !== String(compact)) launcher.dataset.compact = String(compact);
      launcher.dataset.positioned = "true";
      if (compact !== atDock) {
        atDock = compact;
        onDock(compact);
      }
    };

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(origin);
    observer?.observe(target);
    observer?.observe(document.body);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      observer?.disconnect();
    };
  }, [originRef, targetRef, launcherRef, onDock]);
}
