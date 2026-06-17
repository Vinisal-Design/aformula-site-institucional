import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Manipule sua receita" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Manipule sua receita"
      title="Envie sua prescrição"
      text="O fluxo de envio de receita e orçamento será conectado ao CMS nesta página. Por enquanto, fale com a farmácia para iniciar sua manipulação."
      icon="flask"
    />
  );
}
