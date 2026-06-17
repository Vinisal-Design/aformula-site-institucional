import styles from "./Aurora.module.scss";

type AuroraProps = {
  /** intensidade/posição do conjunto de blobs */
  variant?: "hero" | "soft" | "dark";
  className?: string;
};

/** Mesh-gradient decorativo (aria-hidden). Blobs com blur compõem atmosfera premium. */
export function Aurora({ variant = "hero", className }: AuroraProps) {
  return (
    <div
      className={[styles.aurora, styles[variant], className].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      <span className={styles.blob1} />
      <span className={styles.blob2} />
      <span className={styles.blob3} />
      <span className={styles.grain} />
    </div>
  );
}
