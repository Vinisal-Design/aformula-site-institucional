import styles from "./Wordmark.module.scss";

type WordmarkProps = {
  /** "pet" adiciona o sufixo de sub-marca */
  variant?: "default" | "pet";
  className?: string;
};

/** Wordmark textual da marca (placeholder até receber o SVG oficial). */
export function Wordmark({ variant = "default", className }: WordmarkProps) {
  return (
    <span className={[styles.wordmark, className].filter(Boolean).join(" ")}>
      <span className={styles.a}>A</span>
      <span className={styles.formula}>Fórmula</span>
      {variant === "pet" && <span className={styles.pet}>Pet</span>}
    </span>
  );
}
