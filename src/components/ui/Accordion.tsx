"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import styles from "./Accordion.module.scss";

export type AccordionItem = { title: string; body: string };

export function Accordion({ items, tone = "dark" }: { items: AccordionItem[]; tone?: "dark" | "light" }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={[styles.accordion, styles[tone]].join(" ")}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={[styles.item, isOpen ? styles.open : ""].join(" ")}>
            <button
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.title}>{it.title}</span>
              <span className={styles.chevron}><Icon name="plus" size={20} /></span>
            </button>
            <div className={styles.panel} hidden={!isOpen}>
              <p>{it.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
