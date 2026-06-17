import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Trabalhe conosco" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Trabalhe conosco"
      title="Faça parte do time"
      text="Vagas e cadastro de currículo serão listados aqui."
      icon="sparkle"
    />
  );
}
