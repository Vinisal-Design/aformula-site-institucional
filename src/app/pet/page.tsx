import type { Metadata } from "next";
import { Container, Section, Grid, Button } from "@/components/primitives";
import {
  Aurora,
  Icon,
  type IconName,
  MediaFrame,
  Reveal,
  SectionHead,
} from "@/components/ui";
import s from "./pet.module.scss";

export const metadata: Metadata = {
  title: "A Fórmula Pet",
  description:
    "Medicamentos e suplementos manipulados para cães, gatos e outros pets. Dose exata, sabor que eles aceitam e o mesmo rigor farmacêutico da A Fórmula.",
};

const value: { icon: IconName; title: string; text: string }[] = [
  { icon: "drop", title: "Dose exata por peso", text: "Cada pet tem seu tamanho. Manipulamos na concentração certa — sem cortar comprimido humano no olho." },
  { icon: "heart", title: "Sabor que eles aceitam", text: "Frango, carne, malte. Saborização que transforma a hora do remédio em algo simples." },
  { icon: "shield", title: "Segurança veterinária", text: "Formulado a partir da prescrição do veterinário, com matéria-prima de procedência." },
];

const lines: { icon: IconName; title: string; text: string }[] = [
  { icon: "capsule", title: "Cápsulas & comprimidos", text: "Posologia ajustada para cães e gatos de qualquer porte." },
  { icon: "drop", title: "Suspensões saborizadas", text: "Líquidos fáceis de administrar, com sabor aceito." },
  { icon: "leaf", title: "Suplementos & nutracêuticos", text: "Articulações, pele, pelagem e bem-estar na medida do seu pet." },
  { icon: "sparkle", title: "Dermatológicos", text: "Pomadas e géis para a pele e o pelo, sob orientação." },
];

const diffs = [
  "Atendimento que entende de pet e de manipulação",
  "Retirada na loja ou combinada com o tutor",
  "Mesma estrutura de qualidade da A Fórmula",
  "Parceria próxima com clínicas e veterinários",
];

export default function PetPage() {
  return (
    <div data-theme="pet">
      {/* ---------- HERO ---------- */}
      <Section spacing="lg" className={s.hero}>
        <Aurora variant="hero" />
        <Container className={s.heroInner}>
          <div className={s.heroCopy}>
            <Reveal as="span" className={s.kicker}>
              <Icon name="paw" size={16} /> A Fórmula Pet
            </Reveal>
            <Reveal as="h1" delay={60} className={s.heroTitle}>
              Cuidar deles é parte da <em>fórmula</em>.
            </Reveal>
            <Reveal as="p" delay={120} className={s.heroLead}>
              Medicamentos e suplementos manipulados para cães, gatos e companhia — com a
              dose exata, o sabor que eles topam e o rigor de sempre.
            </Reveal>
            <Reveal delay={180} className={s.heroCta}>
              <Button href="/manipule-sua-receita" variant="primary" size="lg">
                Manipular receita do pet <Icon name="arrow" size={18} />
              </Button>
              <Button href="/encontre-uma-loja" variant="ghost" size="lg">
                Encontre uma loja
              </Button>
            </Reveal>
          </div>
          <Reveal delay={120} className={s.heroMedia}>
            <MediaFrame
              ratio="4/5"
              tone="accent"
              src="/images/pet-hero.png"
              alt="Tutor abraçando seu cachorro feliz em casa"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <span className={s.heroPaw}><Icon name="bone" size={28} /></span>
          </Reveal>
        </Container>
      </Section>

      {/* ---------- VALOR ---------- */}
      <Section spacing="lg">
        <Container>
          <SectionHead
            eyebrow="Por que manipular para o pet"
            title={<>Remédio de bicho não devia ser <em>adaptado</em> — devia ser feito pra ele.</>}
            intro="Comprimido humano partido, dose estimada, briga na hora de dar. A manipulação resolve isso de raiz."
            align="center"
          />
          <Grid cols={3}>
            {value.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <article className={s.valueCard}>
                  <span className={s.valueIcon}><Icon name={v.icon} size={26} /></span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              </Reveal>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ---------- LINHAS ---------- */}
      <Section tone="surface" spacing="lg">
        <Container>
          <div className={s.linesLayout}>
            <div className={s.linesAside}>
              <SectionHead
                eyebrow="Linhas pet"
                title={<>Da articulação à <em>pelagem</em>.</>}
                intro="As formas que o tratamento do seu pet pode tomar — sempre a partir da prescrição do veterinário."
              />
            </div>
            <Grid cols={2} className={s.linesGrid}>
              {lines.map((l, i) => (
                <Reveal key={l.title} delay={i * 60}>
                  <article className={s.lineCard}>
                    <span className={s.lineIcon}><Icon name={l.icon} size={24} /></span>
                    <div>
                      <h3>{l.title}</h3>
                      <p>{l.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </Grid>
          </div>
        </Container>
      </Section>

      {/* ---------- DIFERENCIAIS ---------- */}
      <Section tone="dark" spacing="lg" className={s.diffSection}>
        <Aurora variant="dark" />
        <Container className={s.diffInner}>
          <Reveal className={s.diffMedia}>
            <MediaFrame
              ratio="1/1"
              tone="accent"
              src="/images/pet-diff.png"
              alt="Gato sereno recebendo cuidado"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </Reveal>
          <div className={s.diffCopy}>
            <SectionHead
              eyebrow="A diferença A Fórmula Pet"
              title={<>O mesmo padrão. Agora com <em>orelha e rabo</em>.</>}
            />
            <ul className={s.diffList}>
              {diffs.map((d, i) => (
                <Reveal key={d} delay={i * 70} as="li">
                  <span className={s.diffCheck}><Icon name="check" size={18} /></span>
                  {d}
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* ---------- CTA ---------- */}
      <Section spacing="md" className={s.ctaSection}>
        <Container size="narrow">
          <Reveal className={s.ctaCard}>
            <Aurora variant="hero" />
            <div className={s.ctaContent}>
              <span className={s.ctaPaw}><Icon name="paw" size={32} /></span>
              <h2 className={s.ctaTitle}>Tem receita do veterinário?</h2>
              <p className={s.ctaText}>
                Envie a prescrição e a gente manipula na medida do seu pet. Simples assim.
              </p>
              <Button href="/manipule-sua-receita" variant="primary" size="lg">
                Manipular agora
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
}
