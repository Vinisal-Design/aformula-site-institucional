"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/primitives";
import { Wordmark } from "./Wordmark";
import { primaryNav, ctaNav } from "@/lib/site";
import styles from "./Header.module.scss";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="A Fórmula — início">
          <Wordmark />
        </Link>

        <nav
          className={[styles.nav, open ? styles.open : ""].filter(Boolean).join(" ")}
          aria-label="Navegação principal"
        >
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button href={ctaNav.href} variant="primary" className={styles.navCta}>
            {ctaNav.label}
          </Button>
        </nav>

        <div className={styles.actions}>
          <Button href={ctaNav.href} variant="primary" size="md" className={styles.desktopCta}>
            {ctaNav.label}
          </Button>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>
      </div>
    </header>
  );
}
