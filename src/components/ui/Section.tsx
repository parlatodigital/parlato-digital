import type { ComponentPropsWithoutRef } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

/** Seção de página com espaçamento vertical padrão. */
export function Section({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section className={cn("py-14 sm:py-20", className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
