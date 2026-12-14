// Lucian UX/UI Prompt #420 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#420
import Link from "next/link";
import styles from "./range-tiles.module.css";

const icons = [
  <><g className={styles.cursorA}><path d="M3.5 3.5 8 13.5l1.4-4.1 4.1-1.4z" /></g><g className={styles.cursorB}><path d="M18.5 18.5 14 8.5l-1.4 4.1-4.1 1.4z" opacity=".55" /></g></>,
  <><path className={styles.sparkle} d="M10 3c.5 4 2.5 6 6.5 6.5-4 .5-6 2.5-6.5 6.5-.5-4-2.5-6-6.5-6.5C7.5 9 9.5 7 10 3z" /><circle className={styles.sparkleDot} cx="17" cy="16.5" r="1.3" fill="currentColor" stroke="none" /></>,
  <><path className={styles.bolt} d="M12.5 2.5 5.5 12h5l-1 7.5L16.5 10h-5z" /><path className={styles.boltTrail} d="M18 4.5l1.5-1.5M19 8h2M3 16.5 1.5 18" /></>,
  <><rect x="4.5" y="9.5" width="13" height="9" rx="2.4" /><path className={styles.shackle} d="M7.5 9.5V7a3.5 3.5 0 0 1 7 0v2.5" /><path className={styles.keyhole} d="M11 13v2" /></>,
];

const descriptions = [
  "Para lo esencial del día a día",
  "Para fotos, redes y entretenimiento",
  "Más potencia para juegos y multitarea",
  "Cámaras y rendimiento avanzados",
];

export function RangeTiles({ entries }: { entries: readonly (readonly [string, string])[] }) {
  return (
    <ul className={styles.tiles}>
      {entries.map(([name, href], index) => (
        <li key={href}>
          <Link className={styles.tile} href={href}>
            <span className={styles.icon} aria-hidden="true"><svg viewBox="0 0 22 22">{icons[index]}</svg></span>
            <strong>Gama {index === 0 ? "de entrada" : name.toLowerCase()}</strong>
            <small>{descriptions[index]}</small>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
