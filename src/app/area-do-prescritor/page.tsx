import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Área do prescritor" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Área do prescritor"
      title="Espaço de quem prescreve"
      text="Login, materiais e suporte ao prescritor serão habilitados aqui, com acesso autenticado."
      icon="microscope"
    />
  );
}
