import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Planos e preços",
  description:
    "Compare os planos de criação de sites da Parlato Digital e escolha a opção ideal para o seu negócio.",
};

const plans = [
  {
    name: "Essencial",
    subtitle: "Site simples",
    price: "R$ 149",
    description:
      "O começo ideal para apresentar seu negócio de forma profissional na internet.",
    features: [
      "Apresentação do negócio",
      "Informações sobre produtos ou serviços",
      "Layout responsivo para celular e computador",
      "Botões de contato",
    ],
    message:
      "Olá! Tenho interesse no plano Essencial (Site Simples) da Parlato Digital, no valor de R$ 149. Gostaria de conversar sobre meu projeto.",
  },
  {
    name: "Profissional",
    subtitle: "Site de vendas e agendamentos",
    price: "R$ 199",
    description:
      "Para quem quer facilitar o recebimento de pedidos e solicitações de agendamento.",
    features: [
      "Apresentação de produtos ou serviços",
      "Estrutura para receber pedidos ou solicitações de agendamento",
      "Informações e canais de contato",
      "Layout responsivo para celular e computador",
    ],
    featured: true,
    message:
      "Olá! Tenho interesse no plano Profissional (Site de Vendas e Agendamentos) da Parlato Digital, no valor de R$ 199. Gostaria de conversar sobre meu projeto.",
  },
  {
    name: "Empresarial",
    subtitle: "Site empresarial",
    price: "R$ 249",
    description:
      "Uma presença digital mais completa, com as informações da empresa organizadas por áreas.",
    features: [
      "Apresentação completa da empresa",
      "Páginas organizadas por áreas",
      "Informações sobre serviços e atividades",
      "Canais de contato",
      "Layout responsivo para celular e computador",
    ],
    message:
      "Olá! Tenho interesse no plano Empresarial da Parlato Digital, no valor de R$ 249. Gostaria de conversar sobre meu projeto.",
  },
];

export default function PlanosPage() {
  const whatsappNumber = siteConfig.contact.whatsapp;

  return (
    <>
      <PageHeader
        title="Planos e preços"
        description="Encontre a solução ideal para apresentar sua marca, receber contatos e fortalecer a presença do seu negócio na internet."
      />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Escolha seu plano
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Seu próximo passo começa com um bom site.
          </h2>
          <p className="mt-4 text-muted">
            Compare as opções e escolha a que combina com o momento do seu
            negócio. Todos os planos incluem layout adaptado para celulares e
            computadores.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex h-full flex-col border p-7 ${
                plan.featured
                  ? "border-brand bg-brand/5 shadow-lg"
                  : "border-line bg-paper"
              }`}
            >
              {plan.featured ? (
                <span className="mb-5 inline-flex w-fit bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                  Mais escolhido
                </span>
              ) : null}

              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">
                {plan.name}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{plan.subtitle}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-muted">
                {plan.description}
              </p>

              <p className="mt-6 text-sm text-muted">A partir de</p>
              <p className="text-4xl font-semibold tracking-tight">
                {plan.price}
              </p>

              <div className="my-7 h-px bg-line" />
              <p className="text-sm font-semibold">O que está incluído:</p>
              <ul className="mt-4 flex-1 space-y-3 text-sm text-muted">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="font-bold text-brand" aria-hidden="true">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(plan.message)}`}
                className="mt-8 w-full"
              >
                Escolher este plano
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Ainda tem dúvidas?
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Vamos encontrar a melhor opção para sua ideia.
          </h2>
          <p className="mt-4 text-muted">
            Se não souber qual plano escolher ou precisar de algo diferente,
            fale com a gente. Conte o que você precisa e vamos conversar.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá! Estou conhecendo os planos da Parlato Digital e gostaria de tirar algumas dúvidas.")}`}
            >
              Conversar pelo WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
