import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Downloads" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Downloads"
      title="Materiais para baixar"
      text="Catálogos, tabelas e materiais de apoio ficarão disponíveis aqui."
      icon="award"
    />
  );
}
