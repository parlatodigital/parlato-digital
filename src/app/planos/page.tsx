import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Planos mensais",
  description:
    "Conheça os planos mensais de hospedagem, manutenção e suporte da Parlato Digital.",
};

const plans = [
  {
    name: "Hospedagem",
    price: "19,90",
    description: "Para manter seu site publicado na internet.",
    features: [
      "Hospedagem do site",
      "Site disponível na internet",
    ],
    message:
      "Olá! Tenho interesse no plano mensal de Hospedagem da Parlato Digital, de R$ 19,90 por mês.",
  },
  {
    name: "Hospedagem + Manutenção",
    price: "39,90",
    description: "Para manter o site hospedado e receber cuidados básicos.",
    features: [
      "Tudo do plano Hospedagem",
      "Correções",
      "Atualizações simples",
      "Pequenos ajustes no site",
    ],
    featured: true,
    message:
      "Olá! Tenho interesse no plano mensal de Hospedagem + Manutenção da Parlato Digital, de R$ 39,90 por mês.",
  },
  {
    name: "Hospedagem + Manutenção + Suporte",
    price: "59,90",
    description: "Para quem também quer contar com ajuda e orientação.",
    features: [
      "Tudo do plano Hospedagem + Manutenção",
      "Ajuda com dúvidas relacionadas ao site",
      "Orientações de uso",
      "Esclarecimento de dúvidas",
    ],
    message:
      "Olá! Tenho interesse no plano mensal de Hospedagem + Manutenção + Suporte da Parlato Digital, de R$ 59,90 por mês.",
  },
];

export default function PlanosPage() {
  const whatsapp = siteConfig.contact.whatsapp;

  return (
    <>
      <PageHeader
        title="Planos mensais"
        description="Mantenha seu site no ar e escolha o nível de cuidado e suporte que combina com seu negócio."
      />

      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              Cuidado contínuo para seu site
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Escolha como quer cuidar do seu site.
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Os planos são mensais e oferecem opções diferentes de hospedagem,
              manutenção e suporte.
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
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold tabular-nums text-muted">
                      0{index + 1}
                    </span>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">
                      {plan.name}
                    </p>
                    {plan.featured ? (
                      <span className="bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-ink">
                        Mais escolhido
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {plan.description}
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Incluído no plano
                  </p>
                  <ul className="grid gap-2 text-sm text-muted sm:grid-cols-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="font-bold text-brand" aria-hidden="true">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-5 border-t border-line pt-5 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="text-xs text-muted">Por mês</p>
                    <p className="text-3xl font-semibold tracking-tight">
                      R$ {plan.price}
                    </p>
                  </div>
                  <ButtonLink
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(plan.message)}`}
                    className="shrink-0"
                  >
                    Assinar plano
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              Importante
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              A criação do site é contratada separadamente.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Os valores desta página correspondem aos serviços mensais de
              hospedagem, manutenção e suporte. O desenvolvimento ou criação
              inicial do site é orçado conforme o projeto.
            </p>
          </div>
          <ButtonLink
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de conhecer os planos mensais da Parlato Digital.")}`}
          >
            Tirar dúvidas
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
