"use client";

import { useEffect, useId, useState } from "react";
import { NavLinks } from "@/components/layout/NavLinks";
import { Container } from "@/components/ui/Container";

/** Menu de navegação para telas pequenas (abre abaixo do cabeçalho). */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="-mr-2 inline-flex min-h-11 items-center px-2 text-sm font-medium"
      >
        {open ? "Fechar" : "Menu"}
      </button>

      <nav
        id={panelId}
        aria-label="Menu principal"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-paper pb-4 shadow-[0_12px_16px_-12px_rgba(0,0,0,0.25)]"
      >
        <Container>
          <NavLinks orientation="vertical" onNavigate={() => setOpen(false)} />
        </Container>
      </nav>
    </div>
  );
}
