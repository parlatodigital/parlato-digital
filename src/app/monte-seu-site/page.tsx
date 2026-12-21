import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Configurator } from "./Configurator";

export const metadata: Metadata = {
  title: "Monte seu site",
  description: "Escolha o modelo do seu site e o plano mensal da Parlato Digital.",
};

export default function MonteSeuSitePage() {
  return (
    <>
      <PageHeader
        title="Monte seu site"
        description="Escolha o modelo ideal para seu negócio, selecione o plano mensal e envie sua escolha para a Parlato Digital."
      />
      <Section>
        <Configurator />
      </Section>
    </>
  );
}
