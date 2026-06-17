import { ComingSoon } from "@/components/ui";

export default function NotFound() {
  return (
    <ComingSoon
      eyebrow="Erro 404"
      title="Página não encontrada"
      text="O endereço que você buscou não existe ou foi movido. Volte ao início para continuar."
      icon="drop"
    />
  );
}
