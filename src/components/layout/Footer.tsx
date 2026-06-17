import Link from "next/link";
import { Container } from "@/components/primitives";
import { Wordmark } from "./Wordmark";
import { footerNav, site } from "@/lib/site";
import styles from "./Footer.module.scss";

export function Footer() {
  const year = 2026;
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Wordmark className={styles.brand} />
            <p className={styles.tagline}>{site.tagline}</p>
          </div>
          <div className={styles.cols}>
            {footerNav.map((col) => (
              <nav key={col.title} className={styles.col} aria-label={col.title}>
                <h3 className={styles.colTitle}>{col.title}</h3>
                <ul className={styles.list}>
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={styles.link}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© {year} A Fórmula. Todos os direitos reservados.</span>
          <span>Farmácia de manipulação · A Fórmula Pet</span>
        </div>
      </Container>
    </footer>
  );
}
