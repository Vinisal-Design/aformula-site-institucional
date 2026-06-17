import { type ReactNode } from "react";
import styles from "./Marquee.module.scss";

/** Faixa em loop infinito (prêmios, selos, palavras-chave). Duplica conteúdo p/ loop contínuo. */
export function Marquee({ children, speed = 32 }: { children: ReactNode; speed?: number }) {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track} style={{ animationDuration: `${speed}s` }}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group}>{children}</div>
      </div>
    </div>
  );
}
