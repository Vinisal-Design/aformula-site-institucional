import { type CSSProperties, type ReactNode } from "react";
import styles from "./Grid.module.scss";

type GridProps = {
  /** colunas em desktop (mobile = 1) */
  cols?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Grid({ cols = 3, gap = "md", className, style, children }: GridProps) {
  return (
    <div
      className={[styles.grid, styles[`cols${cols}`], styles[gap], className]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}
