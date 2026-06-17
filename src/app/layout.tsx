import type { Metadata } from "next";
import "./globals.scss";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "A Fórmula — Manipulação com ciência e cuidado",
    template: "%s · A Fórmula",
  },
  description:
    "Farmácia de manipulação A Fórmula: ciência, credibilidade e cuidado. Manipule sua receita, encontre uma loja e conheça A Fórmula Pet.",
  metadataBase: new URL("https://www.aformulabr.com.br"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
