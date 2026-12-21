import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getContactChannels } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com a Parlato Digital.",
};

export default function ContatoPage() {
  const channels = getContactChannels();
  const whatsapp = channels.find((channel) => channel.id === "whatsapp");
  const instagram = channels.find((channel) => channel.id === "instagram");
  const location = channels.find((channel) => channel.id === "location");

  return (
    <>
      <PageHeader
        title="Vamos conversar?"
        description="Escolha o melhor canal para falar com a Parlato Digital. Estamos prontos para conhecer seu projeto."
      />
      <Section>
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {whatsapp ? (
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-44 flex-col justify-between border border-brand bg-brand p-7 text-ink transition-transform hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-xl" aria-hidden="true">
                ↗
              </span>
              <span>
                <span className="block text-xl font-semibold">Fale pelo WhatsApp</span>
                <span className="mt-2 block text-sm text-ink/75">Tire dúvidas e converse sobre seu site.</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                  Chamar agora <span aria-hidden="true">→</span>
                </span>
              </span>
            </a>
          ) : null}

          {instagram ? (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-44 flex-col justify-between border border-line bg-paper p-7 transition-transform hover:-translate-y-1 hover:border-brand"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand text-xl text-brand" aria-hidden="true">
                ◎
              </span>
              <span>
                <span className="block text-xl font-semibold">Acompanhe no Instagram</span>
                <span className="mt-2 block text-sm text-muted">Veja novidades e conheça nosso trabalho.</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
                  {instagram.value} <span aria-hidden="true">↗</span>
                </span>
              </span>
            </a>
          ) : null}
        </div>

        {location ? (
          <div className="mx-auto mt-5 flex max-w-4xl flex-col gap-5 border border-line bg-paper p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xl text-brand" aria-hidden="true">
                ⌖
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Nossa localização</p>
                <h2 className="mt-2 text-xl font-semibold">{location.value}</h2>
                <p className="mt-1 text-sm text-muted">Atendimento e desenvolvimento de projetos a partir de Monte Sião, Minas Gerais.</p>
              </div>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.value)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              Ver no mapa <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </div>
        ) : null}
      </Section>
    </>
  );
}
