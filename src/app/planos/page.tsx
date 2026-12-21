import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderNotice } from "@/components/ui/PlaceholderNotice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Planos e preços",
  description: "Planos e preços da Parlato Digital.",
};

export default function PlanosPage() {
  return (
    <>
      <PageHeader
        title="Planos e preços"
        description="Opções de contratação e valores."
      />
      <Section>
        <PlaceholderNotice>
          Os planos e os valores serão publicados nesta página.
        </PlaceholderNotice>
      </Section>
    </>
  );
}
