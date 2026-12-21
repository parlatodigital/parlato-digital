import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderNotice } from "@/components/ui/PlaceholderNotice";
import { Section } from "@/components/ui/Section";
import { getContactChannels, hasPendingChannels } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com a Parlato Digital.",
};

export default function ContatoPage() {
  const channels = getContactChannels();

  return (
    <>
      <PageHeader title="Contato" description="Fale com a Parlato Digital." />
      <Section>
        <dl className="max-w-2xl divide-y divide-line border-y border-line">
          {channels.map((channel) => (
            <div
              key={channel.id}
              className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="text-muted">{channel.label}</dt>
              <dd className="text-lg font-medium">
                {channel.href ? (
                  <a
                    href={channel.href}
                    className="underline decoration-brand decoration-2 underline-offset-4"
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {channel.value}
                  </a>
                ) : (
                  channel.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        {hasPendingChannels() ? (
          <div className="mt-10">
            <PlaceholderNotice title="Mais canais em breve">
              Novos canais de contato serão disponibilizados nesta página.
            </PlaceholderNotice>
          </div>
        ) : null}
      </Section>
    </>
  );
}
