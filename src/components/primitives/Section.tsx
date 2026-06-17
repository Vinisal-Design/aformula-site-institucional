import { type ElementType, type ReactNode } from "react";
import styles from "./Section.module.scss";

type SectionProps = {
  as?: ElementType;
  /** fundo da seção */
  tone?: "default" | "surface" | "dark" | "primary";
  /** padding vertical */
  spacing?: "sm" | "md" | "lg";
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Section({
  as: Tag = "section",
  tone = "default",
  spacing = "lg",
  id,
  className,
  children,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={[styles.section, styles[tone], styles[spacing], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
