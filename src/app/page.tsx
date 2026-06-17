import Link from "next/link";
import { Container, Section, Grid, Button } from "@/components/primitives";
import {
  Aurora,
  Icon,
  type IconName,
  MediaFrame,
  Marquee,
  Reveal,
  SectionHead,
} from "@/components/ui";
import s from "./home.module.scss";

const pillars: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "microscope",
    title: "Ciência que comprova",
    text: "Cada fórmula nasce de matéria-prima rastreável e controle de qualidade laboratorial. Nada de achismo — evidência em cada dose.",
  },
  {
    icon: "heart",
    title: "Cuidado que acolhe",
    text: "Atenção farmacêutica de verdade: nosso time orienta, ajusta e acompanha. O tratamento é seu, do começo ao fim.",
  },
  {
    icon: "shield",
    title: "Credibilidade que sustenta",
    text: "Décadas de história, milhões de fórmulas entregues e a confiança de prescritores em todo o país.",
  },
];

const forms: { icon: IconName; title: string; text: string }[] = [
  { icon: "capsule", title: "Cápsulas", text: "Dosagem precisa e liberação controlada, sob medida para cada protocolo." },
  { icon: "drop", title: "Cremes & géis", text: "Veículos dermatológicos personalizados para pele e absorção." },
  { icon: "beaker", title: "Soluções", text: "Orais e tópicas, formuladas para sabor, estabilidade e adesão." },
  { icon: "leaf", title: "Suplementos", text: "Nutracêuticos e fitoterápicos com a concentração que a receita pede." },
  { icon: "sparkle", title: "Cosméticos", text: "Skincare manipulado: ativos de alta performance, fórmula exclusiva." },
  { icon: "flask", title: "Sachês & doses", text: "Praticidade na medida certa — a posologia simplificada no dia a dia." },
];

const stats = [
  { n: "+30", label: "anos de história" },
  { n: "+40", label: "lojas pelo Brasil" },
  { n: "+1mi", label: "fórmulas manipuladas" },
  { n: "+5 mil", label: "prescritores parceiros" },
];

const journal = [
  { tag: "Saúde", title: "Como a manipulação personaliza o seu tratamento", read: "4 min" },
  { tag: "Skincare", title: "Ativos dermatológicos: o que a sua pele realmente precisa", read: "6 min" },
  { tag: "Pet", title: "Medicamento manipulado para pets: dose certa, sabor aceito", read: "5 min" },
];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <Section spacing="lg" className={s.heroSection}>
        <Aurora variant="hero" />
        <Container className={s.heroInner}>
          <div className={s.heroCopy}>
            <Reveal as="span" className={s.kicker}>
              <Icon name="leaf" size={16} /> Farmácia de manipulação · desde 1993
            </Reveal>
            <Reveal as="h1" delay={60} className={s.heroTitle}>
              A fórmula certa <em>existe</em>. <br />A gente manipula ela pra você.
            </Reveal>
            <Reveal as="p" delay={120} className={s.heroLead}>
              Ciência, credibilidade e cuidado em cada preparação. Da receita do seu médico
              ao pote na sua mão — com a precisão que a sua saúde merece.
            </Reveal>
            <Reveal delay={180} className={s.heroCta}>
              <Button href="/manipule-sua-receita" variant="primary" size="lg">
                Manipule sua receita <Icon name="arrow" size={18} />
              </Button>
              <Button href="/encontre-uma-loja" variant="ghost" size="lg">
                Encontre uma loja
              </Button>
            </Reveal>
            <Reveal delay={240} className={s.heroTrust}>
              {stats.slice(0, 3).map((st) => (
                <div key={st.label} className={s.heroTrustItem}>
                  <strong>{st.n}</strong>
                  <span>{st.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120} className={s.heroMedia}>
            <MediaFrame
              ratio="4/5"
              tone="teal"
              src="/images/home-hero.png"
              alt="Pote teal da A Fórmula com cápsulas manipuladas"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className={s.heroBadge}>
              <Icon name="shield" size={20} />
              <span>Controle de qualidade<br />em cada lote</span>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ---------- TRUST MARQUEE ---------- */}
      <div className={s.strip}>
        <Marquee speed={34}>
          {["Matéria-prima rastreável", "Atenção farmacêutica", "Laboratório próprio", "Prescritores parceiros", "A Fórmula Pet", "Skincare manipulado"].map(
            (w) => (
              <span key={w} className={s.stripItem}>
                <Icon name="sparkle" size={16} /> {w}
              </span>
            )
          )}
        </Marquee>
      </div>

      {/* ---------- PILLARS ---------- */}
      <Section spacing="lg">
        <Container>
          <SectionHead
            eyebrow="Por que A Fórmula"
            title={<>Três pilares que sustentam <em>cada</em> fórmula.</>}
            intro="Não basta manipular. É preciso comprovar, acolher e responder. É assim que tratamos a sua saúde há mais de três décadas."
          />
          <Grid cols={3}>
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <article className={s.pillar}>
                  <span className={s.pillarIcon}><Icon name={p.icon} size={26} /></span>
                  <h3 className={s.pillarTitle}>{p.title}</h3>
                  <p className={s.pillarText}>{p.text}</p>
                </article>
              </Reveal>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ---------- FORMAS FARMACÊUTICAS ---------- */}
      <Section tone="surface" spacing="lg">
        <Container>
          <div className={s.formsLayout}>
            <div className={s.formsAside}>
              <SectionHead
                eyebrow="Formas farmacêuticas"
                title={<>O que a ciência permite, <em>nós</em> manipulamos.</>}
                intro="Cada paciente é único. Por isso, a mesma molécula pode virar cápsula, creme, solução ou sachê — na dose e no veículo ideais para você."
              />
              <Button href="/manipule-sua-receita" variant="secondary" size="md">
                Ver como funciona
              </Button>
            </div>
            <Grid cols={2} className={s.formsGrid}>
              {forms.map((f, i) => (
                <Reveal key={f.title} delay={i * 60}>
                  <article className={s.formCard}>
                    <span className={s.formIcon}><Icon name={f.icon} size={24} /></span>
                    <div>
                      <h3 className={s.formTitle}>{f.title}</h3>
                      <p className={s.formText}>{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </Grid>
          </div>
        </Container>
      </Section>

      {/* ---------- DNA / STATS ---------- */}
      <Section tone="dark" spacing="lg" className={s.statsSection}>
        <Aurora variant="dark" />
        <Container className={s.statsInner}>
          <SectionHead
            eyebrow="Nosso DNA"
            title={<>Metade ciência, metade <em>cuidado</em>.</>}
            intro="Os números contam parte da história. O resto está em cada atendimento, em cada fórmula que devolve qualidade de vida."
            align="center"
          />
          <Grid cols={4} className={s.statsGrid}>
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 80}>
                <div className={s.stat}>
                  <strong className={s.statN}>{st.n}</strong>
                  <span className={s.statL}>{st.label}</span>
                </div>
              </Reveal>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ---------- PROVA SOCIAL ---------- */}
      <Section spacing="lg">
        <Container>
          <div className={s.proofGrid}>
            <Reveal className={s.quoteCard}>
              <Icon name="quote" size={40} className={s.quoteMark} />
              <blockquote className={s.quote}>
                Indico A Fórmula porque sei que a prescrição vai chegar exatamente como
                pensei — concentração, veículo e qualidade. Isso muda o resultado do
                tratamento.
              </blockquote>
              <footer className={s.quoteFooter}>
                <span className={s.quoteAvatar}><Icon name="heart" size={20} /></span>
                <div>
                  <strong>Dra. Marina Couto</strong>
                  <span>Dermatologista · parceira prescritora</span>
                </div>
              </footer>
            </Reveal>
            <Reveal delay={120} className={s.awards}>
              <h3 className={s.awardsTitle}>Reconhecimento que confirma o cuidado</h3>
              <ul className={s.awardsList}>
                {["Selo de boas práticas de manipulação", "Excelência em atenção farmacêutica", "Referência regional em dermatologia", "Programa de qualidade certificado"].map((a) => (
                  <li key={a}>
                    <Icon name="award" size={22} /> {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------- TEASER PET ---------- */}
      <div data-theme="pet">
        <Section tone="dark" spacing="lg" className={s.petSection}>
          <Aurora variant="dark" />
          <Container className={s.petInner}>
            <Reveal className={s.petCopy}>
              <span className={s.petKicker}><Icon name="paw" size={16} /> A Fórmula Pet</span>
              <h2 className={s.petTitle}>O mesmo rigor. Agora para quem <em>late e mia</em>.</h2>
              <p className={s.petLead}>
                Medicamentos manipulados para pets, com dose exata e sabor que eles aceitam.
                Porque cuidar da família inteira é parte da fórmula.
              </p>
              <Button href="/pet" variant="primary" size="lg">
                Conheça A Fórmula Pet <Icon name="arrow" size={18} />
              </Button>
            </Reveal>
            <Reveal delay={120} className={s.petMedia}>
              <MediaFrame
                ratio="1/1"
                tone="accent"
                src="/images/home-pet-teaser.png"
                alt="Cão e gato saudáveis lado a lado"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </Reveal>
          </Container>
        </Section>
      </div>

      {/* ---------- JOURNAL ---------- */}
      <Section spacing="lg">
        <Container>
          <SectionHead
            eyebrow="Diário da saúde"
            title={<>Conteúdo que <em>cuida</em> antes mesmo da receita.</>}
          />
          <Grid cols={3}>
            {journal.map((j, i) => (
              <Reveal key={j.title} delay={i * 80}>
                <Link href="/blog" className={s.article}>
                  <MediaFrame ratio="16/10" tone={i === 1 ? "light" : "teal"} icon="leaf" />
                  <div className={s.articleBody}>
                    <span className={s.articleTag}>{j.tag} · {j.read}</span>
                    <h3 className={s.articleTitle}>{j.title}</h3>
                    <span className={s.articleLink}>Ler artigo <Icon name="arrow" size={16} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ---------- CTA FINAL ---------- */}
      <Section spacing="md" className={s.ctaSection}>
        <Container size="narrow">
          <Reveal className={s.ctaCard}>
            <Aurora variant="hero" />
            <div className={s.ctaContent}>
              <h2 className={s.ctaTitle}>Tem uma receita em mãos?</h2>
              <p className={s.ctaText}>
                Envie sua prescrição e receba o orçamento. A gente cuida do resto — com a
                precisão de sempre.
              </p>
              <div className={s.ctaActions}>
                <Button href="/manipule-sua-receita" variant="primary" size="lg">
                  Manipule sua receita
                </Button>
                <Button href="/fale-conosco" variant="ghost" size="lg">
                  Falar com a farmácia
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
