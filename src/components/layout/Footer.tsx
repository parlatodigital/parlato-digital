import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getContactChannels } from "@/lib/contact";

const linkClass =
  "text-muted-dark underline decoration-line-dark underline-offset-4 transition-colors hover:text-paper hover:decoration-brand";

/** Rodapé compartilhado por todas as páginas. */
export function Footer() {
  const channels = getContactChannels();

  return (
    <footer className="bg-ink text-paper">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-muted-dark">
            {siteConfig.description}
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-semibold">Navegação</h2>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold">Contato</h2>
          <ul className="mt-4 space-y-2.5 text-muted-dark">
            {channels.map((channel) => (
              <li key={channel.id}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    className={linkClass}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {channel.value}
                  </a>
                ) : (
                  channel.value
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line-dark">
        <Container className="py-6 text-sm text-muted-dark">
          © {siteConfig.name}. Todos os direitos reservados.
        </Container>
      </div>
    </footer>
  );
}
