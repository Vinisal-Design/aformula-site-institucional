import { type ReactNode } from "react";
import styles from "./Title.module.scss";

type TitleProps = {
  as?: "h1" | "h2" | "h3" | "h4";
  /** tamanho visual independente do nível semântico */
  size?: "display" | "h1" | "h2" | "h3";
  align?: "start" | "center";
  className?: string;
  children: ReactNode;
};

/** Título de seção com controle separado de semântica e escala. */
export function Title({
  as: Tag = "h2",
  size = "h2",
  align = "start",
  className,
  children,
}: TitleProps) {
  return (
    <Tag
      className={[styles.title, styles[size], styles[align], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
