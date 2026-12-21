import type { ReactNode } from "react";

type PlaceholderNoticeProps = {
  title?: string;
  children: ReactNode;
};

/** Aviso exibido em áreas cujo conteúdo ainda será definido. */
export function PlaceholderNotice({
  title = "Conteúdo em preparação",
  children,
}: PlaceholderNoticeProps) {
  return (
    <div className="max-w-2xl border border-line bg-surface p-6 sm:p-8">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 text-muted">{children}</p>
    </div>
  );
}
