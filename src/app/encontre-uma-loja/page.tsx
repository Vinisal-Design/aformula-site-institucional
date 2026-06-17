import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui";

export const metadata: Metadata = { title: "Encontre uma loja" };

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Encontre uma loja"
      title="Uma unidade perto de você"
      text="O mapa de lojas e o buscador por cidade entram aqui, integrados ao CMS e ao Google Maps."
      icon="store"
    />
  );
}
