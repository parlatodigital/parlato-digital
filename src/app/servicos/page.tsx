import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderNotice } from "@/components/ui/PlaceholderNotice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Conheça os serviços da Parlato Digital, empresa de criação e desenvolvimento de sites.",
};

export default function ServicosPage() {
  return (
    <>
      <PageHeader
        title="Serviços"
        description="Criação e desenvolvimento de sites."
      />
      <Section>
        <PlaceholderNotice>
          Os serviços da Parlato Digital serão detalhados nesta página.
        </PlaceholderNotice>
      </Section>
    </>
  );
}
