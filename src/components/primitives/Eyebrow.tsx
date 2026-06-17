import { type ReactNode } from "react";
import styles from "./Eyebrow.module.scss";

type EyebrowProps = {
  className?: string;
  children: ReactNode;
};

/** Overline/kicker acima de títulos de seção. */
export function Eyebrow({ className, children }: EyebrowProps) {
  return <span className={[styles.eyebrow, className].filter(Boolean).join(" ")}>{children}</span>;
}
