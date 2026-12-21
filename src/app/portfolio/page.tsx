import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderNotice } from "@/components/ui/PlaceholderNotice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Portfólio",
  description: "Projetos desenvolvidos pela Parlato Digital.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portfólio"
        description="Projetos desenvolvidos pela Parlato Digital."
      />
      <Section>
        <PlaceholderNotice>
          Os projetos serão exibidos nesta página.
        </PlaceholderNotice>
      </Section>
    </>
  );
}
