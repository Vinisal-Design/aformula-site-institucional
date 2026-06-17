"use client";

import { type ElementType, type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.scss";

type RevealProps = {
  as?: ElementType;
  /** atraso em ms para efeito stagger */
  delay?: number;
  className?: string;
  children: ReactNode;
};

/** Revela o conteúdo ao entrar na viewport. Respeita prefers-reduced-motion via CSS. */
export function Reveal({ as: Tag = "div", delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={[styles.reveal, shown ? styles.shown : "", className].filter(Boolean).join(" ")}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
