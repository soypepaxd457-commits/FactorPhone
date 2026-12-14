"use client";

import { useEffect, type RefObject } from "react";

export function useAssistantMotion(faceRef: RefObject<HTMLSpanElement | null>, paused = false) {
  useEffect(() => {
    const face = faceRef.current;
    if (!face) return;
    if (paused) {
      for (const prop of ["--look-x","--look-y","--move-x","--move-y"]) face.style.removeProperty(prop);
      return;
    }
    let pointer: { x: number; y: number } | null = null;
    let x = 0;
    let y = 0;
    let frame = 0;
    let last = 0;

    function setPose(poseX: number, poseY: number) {
      face?.style.setProperty("--look-x", `${(poseX * 29).toFixed(2)}%`);
      face?.style.setProperty("--look-y", `${(poseY * 20).toFixed(2)}%`);
      face?.style.setProperty("--move-x", `${(poseX * 8).toFixed(2)}px`);
      face?.style.setProperty("--move-y", `${(poseY * 6).toFixed(2)}px`);
      if (face) face.dataset.gaze = String(Math.abs(poseX) + Math.abs(poseY) > .05);
    }

    function stop() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      x = 0;
      y = 0;
      last = 0;
      setPose(0, 0);
    }

    function update() {
      frame = 0;
      const rect = face?.parentElement?.getBoundingClientRect();
      if (!rect?.width || rect.bottom <= 0 || rect.top >= window.innerHeight || document.hidden) {
        stop();
        return;
      }
      const dx = pointer ? pointer.x - (rect.left + rect.width / 2) : 0;
      const dy = pointer ? pointer.y - (rect.top + rect.height / 2) : 0;
      const distance = Math.max(70, Math.hypot(dx, dy));
      const targetX = dx / distance;
      const targetY = dy / distance;
      const now = performance.now();
      const elapsed = last ? Math.min(34, now - last) : 16.67;
      last = now;
      const alpha = 1 - Math.exp(-elapsed / 76);
      x += (targetX - x) * alpha;
      y += (targetY - y) * alpha;
      setPose(x, y);
      if (Math.abs(x - targetX) + Math.abs(y - targetY) > .01) schedule();
      else {
        last = 0;
        setPose(targetX, targetY);
      }
    }

    function schedule() {
      if (!frame && !document.hidden) frame = window.requestAnimationFrame(update);
    }

    function rest() {
      pointer = null;
      schedule();
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse" && event.type !== "pointerdown") return;
      if (document.documentElement.dataset.welcome) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) rest();
    }

    window.addEventListener("pointerdown", follow, { passive: true });
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      stop();
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [faceRef, paused]);
}
