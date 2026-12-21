import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { Container } from "@/components/ui/Container";

/** Cabeçalho compartilhado por todas as páginas. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Principal" className="hidden md:block">
          <NavLinks orientation="horizontal" />
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
