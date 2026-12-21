import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const pages = siteConfig.nav.filter((item) => item.href !== "/");

  return (
    <>
      <section className="bg-ink text-paper">
        <Container className="py-20 sm:py-28 lg:py-36">
          <h1 className="max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Sites criados e desenvolvidos para o seu negócio.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-dark">
            {siteConfig.description} Estamos em {siteConfig.location}.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contato">Fale com a Parlato Digital</ButtonLink>
            <ButtonLink href="/servicos" variant="outline-light">
              Ver serviços
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section aria-labelledby="navegue">
        <h2
          id="navegue"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Navegue pelo site
        </h2>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {pages.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:justify-between md:gap-8"
              >
                <span className="text-2xl font-medium tracking-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-brand">
                  {item.label}
                </span>
                <span className="text-muted">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
