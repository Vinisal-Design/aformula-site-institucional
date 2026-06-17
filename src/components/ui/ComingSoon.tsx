import { Container, Section, Button } from "@/components/primitives";
import { Aurora } from "./Aurora";
import { Icon, type IconName } from "./Icon";
import styles from "./ComingSoon.module.scss";

type ComingSoonProps = {
  eyebrow?: string;
  title: string;
  text: string;
  icon?: IconName;
};

/** Página de transição on-brand para rotas cujo conteúdo virá do CMS (E3). */
export function ComingSoon({ eyebrow = "Em breve", title, text, icon = "flask" }: ComingSoonProps) {
  return (
    <Section spacing="lg" className={styles.wrap}>
      <Aurora variant="soft" />
      <Container size="narrow" className={styles.inner}>
        <span className={styles.icon}><Icon name={icon} size={32} /></span>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.text}>{text}</p>
        <div className={styles.actions}>
          <Button href="/" variant="ghost" size="lg">Voltar ao início</Button>
          <Button href="/manipule-sua-receita" variant="primary" size="lg">Manipule sua receita</Button>
        </div>
      </Container>
    </Section>
  );
}
