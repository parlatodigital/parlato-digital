import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Planos e preços",
  description:
    "Compare os planos e encontre o investimento ideal para o site do seu negócio.",
};

const plans = [
  {
    name: "Essencial",
    price: "149",
    summary: "Para começar sua presença digital.",
    ideal: "Profissionais autônomos e pequenos negócios",
    included: ["Apresentação do negócio", "Produtos ou serviços", "Layout responsivo", "Botões de contato"],
    message: "Olá! Quero saber mais sobre o plano Essencial de R$ 149.",
  },
  {
    name: "Profissional",
    price: "199",
    summary: "Para facilitar pedidos e solicitações.",
    ideal: "Negócios que recebem pedidos ou agendamentos",
    included: ["Tudo para apresentar seu negócio", "Estrutura para receber pedidos ou solicitações de agendamento", "Informações e canais de contato", "Layout responsivo"],
    featured: true,
    message: "Olá! Quero saber mais sobre o plano Profissional de R$ 199.",
  },
  {
    name: "Empresarial",
    price: "249",
    summary: "Para apresentar sua empresa com mais organização.",
    ideal: "Empresas com diferentes áreas ou serviços",
    included: ["Apresentação completa da empresa", "Páginas organizadas por áreas", "Informações sobre serviços e atividades", "Canais de contato", "Layout responsivo"],
    message: "Olá! Quero saber mais sobre o plano Empresarial de R$ 249.",
  },
];

export default function PlanosPage() {
  const whatsapp = siteConfig.contact.whatsapp;

  return (
    <>
      <PageHeader
        title="Planos e preços"
        description="Investimento transparente para tirar seu site do papel. Compare as opções e escolha a estrutura que faz sentido para seu negócio."
      />

      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Investimento</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Escolha com clareza.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Três opções, cada uma pensada para uma necessidade diferente. Veja o que combina com seu momento.
            </p>
          </div>

          <div className="space-y-4">
            {plans.map((plan, index) => (
              <article
                key={plan.name}
                className={`grid gap-6 border p-6 sm:grid-cols-[1fr_1.2fr_auto] sm:items-center sm:p-8 ${
                  plan.featured ? "border-brand bg-brand/5" : "border-line bg-paper"
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold tabular-nums text-muted">0{index + 1}</span>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">{plan.name}</p>
                    {plan.featured ? (
                      <span className="bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-ink">Mais escolhido</span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-lg font-semibold">{plan.summary}</p>
                  <p className="mt-2 text-sm text-muted">Indicado para: {plan.ideal}.</p>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">O que contempla</p>
                  <ul className="grid gap-2 text-sm text-muted sm:grid-cols-2">
                    {plan.included.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="font-bold text-brand" aria-hidden="true">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-5 border-t border-line pt-5 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="text-xs text-muted">Investimento</p>
                    <p className="text-3xl font-semibold tracking-tight">R$ {plan.price}</p>
                  </div>
                  <ButtonLink
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(plan.message)}`}
                    className="shrink-0"
                  >
                    Tenho interesse
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs leading-5 text-muted">
            Os valores apresentados são os preços iniciais dos planos. O escopo final do projeto é alinhado na conversa antes da contratação.
          </p>
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Precisa de orientação?</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Vamos escolher o plano certo para seu projeto.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Se estiver em dúvida ou precisar de algo diferente, explique sua ideia para a Parlato Digital.
            </p>
          </div>
          <ButtonLink
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de ajuda para escolher um plano para meu site.")}`}
          >
            Falar com a equipe
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
