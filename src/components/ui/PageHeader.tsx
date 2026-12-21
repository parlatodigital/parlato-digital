import { Container } from "@/components/ui/Container";

type PageHeaderProps = {
  title: string;
  description?: string;
};

/** Cabeçalho de página interna: título principal (h1) e descrição. */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="border-b border-line">
      <Container className="py-14 sm:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-xl text-lg text-muted">{description}</p>
        ) : null}
      </Container>
    </div>
  );
}
