// Config central do site — nav, marcas, contato.
// Rotas espelham o site atual (audit) + nova página Pet.

export const site = {
  name: "A Fórmula",
  tagline: "Manipulação com ciência, credibilidade e cuidado.",
  whatsapp: "https://wa.me/5500000000000",
  cms: "https://admin.aformulabr.com.br/wp-json",
};

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Sobre", href: "/sobre-nos" },
  { label: "A Fórmula Pet", href: "/pet" },
  { label: "Encontre uma loja", href: "/encontre-uma-loja" },
  { label: "Blog", href: "/blog" },
  { label: "Prescritor", href: "/area-do-prescritor" },
];

export const ctaNav: NavItem = { label: "Manipule sua receita", href: "/manipule-sua-receita" };

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Institucional",
    items: [
      { label: "Sobre nós", href: "/sobre-nos" },
      { label: "A Fórmula Pet", href: "/pet" },
      { label: "Trabalhe conosco", href: "/trabalhe-conosco" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Serviços",
    items: [
      { label: "Manipule sua receita", href: "/manipule-sua-receita" },
      { label: "Encontre uma loja", href: "/encontre-uma-loja" },
      { label: "Área do prescritor", href: "/area-do-prescritor" },
      { label: "Fale conosco", href: "/fale-conosco" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "LGPD", href: "/lgpd" },
      { label: "Downloads", href: "/download" },
    ],
  },
];
