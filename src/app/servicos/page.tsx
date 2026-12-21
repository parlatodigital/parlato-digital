import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Conheça os serviços de criação de sites da Parlato Digital e encontre a solução ideal para o seu negócio.",
};

const services = [
  {
    name: "Site simples",
    price: "R$ 149",
    message:
      "Olá! Tenho interesse no Site Simples da Parlato Digital, no valor de R$ 149. Gostaria de solicitar um orçamento.",
    description:
      "Uma presença profissional na internet para apresentar seu negócio e facilitar o contato com seus clientes.",
    features: [
      "Apresentação do negócio",
      "Informações sobre produtos ou serviços",
      "Layout responsivo para celular e computador",
      "Botões de contato",
    ],
  },
  {
    name: "Site de vendas e agendamentos",
    price: "R$ 199",
    message:
      "Olá! Tenho interesse no Site de Vendas e Agendamentos da Parlato Digital, no valor de R$ 199. Gostaria de solicitar um orçamento.",
    description:
      "Uma página pensada para facilitar o recebimento de pedidos e solicitações de agendamento.",
    features: [
      "Apresentação de produtos ou serviços",
      "Estrutura para receber pedidos ou solicitações de agendamento",
      "Informações e canais de contato",
      "Layout responsivo para celular e computador",
    ],
    featured: true,
  },
  {
    name: "Site empresarial",
    price: "R$ 249",
    message:
      "Olá! Tenho interesse no Site Empresarial da Parlato Digital, no valor de R$ 249. Gostaria de solicitar um orçamento.",
    description:
      "Uma apresentação mais completa e organizada para empresas que desejam fortalecer sua presença digital.",
    features: [
      "Apresentação completa da empresa",
      "Páginas organizadas por áreas",
      "Informações sobre serviços e atividades",
      "Canais de contato",
      "Layout responsivo para celular e computador",
    ],
  },
];

export default function ServicosPage() {
  const whatsappNumber = siteConfig.contact.whatsapp;

  return (
    <>
      <PageHeader
        title="Serviços"
        description="Soluções digitais para apresentar seu negócio, conquistar clientes e fortalecer sua presença na internet."
      />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            O que fazemos
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Um site para cada momento do seu negócio.
          </h2>
          <p className="mt-4 text-muted">
            Escolha a opção que combina com seu objetivo. Todos os projetos são
            desenvolvidos para funcionar bem em celulares e computadores.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.name}
              className={`relative flex h-full flex-col border p-7 ${
                service.featured
                  ? "border-brand bg-brand/5 shadow-lg"
                  : "border-line bg-paper"
              }`}
            >
              {service.featured ? (
                <span className="mb-5 inline-flex w-fit bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                  Mais escolhido
                </span>
              ) : null}
              <h3 className="text-xl font-semibold">{service.name}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-muted">
                {service.description}
              </p>
              <p className="mt-6 text-sm text-muted">A partir de</p>
              <p className="text-4xl font-semibold tracking-tight">
                {service.price}
              </p>
              <div className="my-7 h-px bg-line" />
              <p className="text-sm font-semibold">O que está incluído:</p>
              <ul className="mt-4 flex-1 space-y-3 text-sm text-muted">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="font-bold text-brand" aria-hidden="true">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(service.message)}`}
                className="mt-8 w-full"
              >
                Solicitar orçamento pelo WhatsApp
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Vamos conversar?
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Tem uma ideia diferente?
          </h2>
          <p className="mt-4 text-muted">
            Conte um pouco sobre seu projeto. Vamos entender o que você precisa
            e encontrar a melhor solução para o seu negócio.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá! Gostaria de conversar sobre um projeto de site para meu negócio.")}`}
            >
              Fale com a Parlato Digital pelo WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
