import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Diário da saúde" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Diário da saúde"
      title="Conteúdo que cuida"
      text="Artigos sobre saúde, skincare e cuidado pet, vindos do WordPress headless, serão listados aqui."
      icon="leaf"
    />
  );
}
