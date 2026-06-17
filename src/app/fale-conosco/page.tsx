import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Fale conosco" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Fale conosco"
      title="A gente te responde"
      text="Canais de atendimento, WhatsApp e formulário de contato entram nesta página."
      icon="heart"
    />
  );
}
