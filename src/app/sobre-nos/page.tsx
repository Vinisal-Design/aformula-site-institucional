import type { Metadata } from "next";
import { Container, Section, Grid, Button } from "@/components/primitives";
import {
  Accordion,
  type AccordionItem,
  Aurora,
  Icon,
  type IconName,
  Marquee,
  MediaFrame,
  Reveal,
  SectionHead,
} from "@/components/ui";
import s from "./sobre.module.scss";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "A Fórmula é ciência e cuidado em cada preparação. Conheça nosso DNA, nossa tecnologia de manipulação e a atenção farmacêutica que sustenta milhões de fórmulas.",
};

const stats = [
  { n: "+30", label: "anos manipulando saúde" },
  { n: "+40", label: "lojas em operação" },
  { n: "+1mi", label: "fórmulas entregues" },
  { n: "98%", label: "satisfação no atendimento" },
];

const tech: AccordionItem[] = [
  {
    title: "Controle de qualidade laboratorial",
    body: "Cada matéria-prima é testada e rastreada antes de entrar na fórmula. Análises físico-químicas e laudos garantem que o que está na receita é exatamente o que chega até você.",
  },
  {
    title: "Manipulação de precisão",
    body: "Balanças analíticas, áreas segregadas e protocolos validados asseguram dosagem exata — da micrograma ao grama — em cada preparação magistral.",
  },
  {
    title: "Formas farmacêuticas avançadas",
    body: "Liberação modificada, veículos dermatológicos de alta absorção, cápsulas vegetais e saborização inteligente. Tecnologia a serviço da adesão ao tratamento.",
  },
  {
    title: "Rastreabilidade ponta a ponta",
    body: "Do fornecedor ao paciente, cada lote é documentado. Transparência total: você sabe a origem, o processo e o destino da sua fórmula.",
  },
];

const care: { icon: IconName; title: string; text: string }[] = [
  { icon: "heart", title: "Orientação individual", text: "Nosso farmacêutico explica posologia, conservação e o que esperar do tratamento." },
  { icon: "shield", title: "Segurança em primeiro lugar", text: "Checagem de interações e adequação da dose ao seu perfil clínico." },
  { icon: "microscope", title: "Acompanhamento", text: "Ajustes finos junto ao prescritor para otimizar o resultado ao longo do tempo." },
];

export default function SobrePage() {
  return (
    <>
      {/* ---------- HERO LAB ---------- */}
      <header className={s.hero}>
        <div className={s.heroBg}>
          <MediaFrame
            ratio="16/9"
            tone="deep"
            src="/images/sobre-hero-lab.png"
            alt="Farmacêutico preparando uma fórmula no laboratório da A Fórmula"
            priority
            sizes="100vw"
            className={s.heroFrame}
          />
          <div className={s.heroOverlay} />
        </div>
        <Container className={s.heroInner}>
          <Reveal as="span" className={s.heroKicker}>
            <Icon name="leaf" size={16} /> Quem somos
          </Reveal>
          <Reveal as="h1" delay={60} className={s.heroTitle}>
            Metade ciência. <br />Metade <em>cuidado</em>.
          </Reveal>
          <Reveal as="p" delay={120} className={s.heroLead}>
            Há mais de três décadas transformamos prescrições em tratamentos sob medida —
            unindo rigor laboratorial e atenção humana em cada fórmula que sai daqui.
          </Reveal>
        </Container>
      </header>

      {/* ---------- STATS BAND ---------- */}
      <Section tone="primary" spacing="md">
        <Container>
          <Grid cols={4} className={s.stats}>
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 70}>
                <div className={s.stat}>
                  <strong>{st.n}</strong>
                  <span>{st.label}</span>
                </div>
              </Reveal>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ---------- NOSSO DNA ---------- */}
      <Section spacing="lg">
        <Container>
          <div className={s.dna}>
            <Reveal className={s.dnaMedia}>
              <MediaFrame
                ratio="4/5"
                tone="teal"
                src="/images/sobre-dna.png"
                alt="Mãos manipulando uma fórmula com precisão"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </Reveal>
            <div className={s.dnaCopy}>
              <SectionHead
                eyebrow="Nosso DNA"
                title={<>Nascemos para resolver o que a prateleira <em>não resolve</em>.</>}
                intro="A indústria fabrica para a média. Nós formulamos para a pessoa. Essa é a diferença que carregamos desde o primeiro dia."
              />
              <div className={s.dnaPoints}>
                {[
                  { t: "Personalização real", d: "Dose, veículo e associação pensados para o seu caso — não para um mercado." },
                  { t: "Time farmacêutico presente", d: "Gente que entende de manipulação e te acompanha, não um balcão de passagem." },
                  { t: "Qualidade inegociável", d: "Processos certificados e matéria-prima de procedência, sempre." },
                ].map((p, i) => (
                  <Reveal key={p.t} delay={i * 80} className={s.dnaPoint}>
                    <span className={s.dnaCheck}><Icon name="check" size={18} /></span>
                    <div>
                      <strong>{p.t}</strong>
                      <p>{p.d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------- RECONHECIMENTO ---------- */}
      <Section tone="surface" spacing="lg">
        <Container>
          <SectionHead
            eyebrow="Reconhecimento"
            title={<>A confiança de quem prescreve e de quem <em>se trata</em>.</>}
            align="center"
          />
        </Container>
        <Reveal className={s.sealStrip}>
          <Marquee speed={30}>
            {["Boas Práticas de Manipulação", "Excelência Farmacêutica", "Referência em Dermatologia", "Qualidade Certificada", "Atenção Farmacêutica", "A Fórmula Pet"].map((seal) => (
              <span key={seal} className={s.seal}>
                <Icon name="award" size={22} /> {seal}
              </span>
            ))}
          </Marquee>
        </Reveal>
      </Section>

      {/* ---------- TECNOLOGIA ---------- */}
      <Section tone="dark" spacing="lg" className={s.techSection}>
        <Aurora variant="dark" />
        <Container className={s.techInner}>
          <div className={s.techGrid}>
            <div className={s.techHead}>
              <SectionHead
                eyebrow="Tecnologia"
                title={<>O que acontece <em>antes</em> de chegar até você.</>}
                intro="Por trás de cada fórmula simples existe um processo rigoroso. Conheça as camadas."
              />
            </div>
            <Reveal className={s.techAccordion}>
              <Accordion items={tech} tone="dark" />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------- ATENÇÃO FARMACÊUTICA ---------- */}
      <Section spacing="lg">
        <Container>
          <div className={s.care}>
            <div className={s.careCopy}>
              <SectionHead
                eyebrow="Atenção farmacêutica"
                title={<>Não entregamos um pote. Entregamos um <em>acompanhamento</em>.</>}
                intro="A fórmula é o começo. O cuidado continua a cada dúvida, ajuste e retorno."
              />
              <Button href="/fale-conosco" variant="secondary" size="lg">
                Fale com nossa farmácia
              </Button>
            </div>
            <Grid cols={1} className={s.careList}>
              {care.map((c, i) => (
                <Reveal key={c.title} delay={i * 80}>
                  <article className={s.careCard}>
                    <span className={s.careIcon}><Icon name={c.icon} size={24} /></span>
                    <div>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </Grid>
          </div>
        </Container>
      </Section>
    </>
  );
}
