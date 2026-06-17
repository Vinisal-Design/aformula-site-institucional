import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "LGPD & Privacidade" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="LGPD"
      title="Privacidade e dados"
      text="Política de privacidade e tratamento de dados pessoais serão publicados nesta página."
      icon="shield"
    />
  );
}
