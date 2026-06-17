import { type ElementType, type ReactNode } from "react";
import styles from "./Container.module.scss";

type ContainerProps = {
  as?: ElementType;
  /** largura máxima do conteúdo */
  size?: "default" | "narrow" | "wide";
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={[styles.container, styles[size], className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
