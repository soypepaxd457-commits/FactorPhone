"use client";

import Image from "next/image";
import type { Ref } from "react";
import styles from "./shopping-assistant.module.css";

export type AssistantExpression = "neutral" | "happy" | "curious" | "surprise" | "focused" | "confused" | "thinking" | "rest" | "attention";

export function AssistantFace({ faceRef, expression = "neutral", priority = false }: {
  faceRef?: Ref<HTMLSpanElement>;
  expression?: AssistantExpression;
  priority?: boolean;
}) {
  return (
    <span className={styles.face} ref={faceRef} data-expression={expression} aria-hidden="true">
      <span className={styles.orb} data-orbis-art="">
        <Image src="/marca/orbis-web.webp" unoptimized alt="" fill sizes={priority ? "(max-width: 680px) 124vw, 760px" : "120px"} preload={priority} />
        <span className={styles.eye} data-side="left"><span className={styles.lid} /><span className={styles.gaze}><span /></span></span>
        <span className={styles.eye} data-side="right"><span className={styles.lid} /><span className={styles.gaze}><span /></span></span>
      </span>
    </span>
  );
}
