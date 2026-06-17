import { type ReactNode } from "react";
import { Eyebrow, Title } from "@/components/primitives";
import { Reveal } from "./Reveal";
import styles from "./SectionHead.module.scss";

type SectionHeadProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "start" | "center";
  size?: "h2" | "h3";
  className?: string;
};

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "start",
  size = "h2",
  className,
}: SectionHeadProps) {
  return (
    <Reveal
      className={[styles.head, styles[align], className].filter(Boolean).join(" ")}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title size={size} align={align}>
        {title}
      </Title>
      {intro && <p className={styles.intro}>{intro}</p>}
    </Reveal>
  );
}
