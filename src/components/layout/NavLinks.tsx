"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

type NavLinksProps = {
  orientation: "horizontal" | "vertical";
  onNavigate?: () => void;
};

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Lista de links principais, com indicação da página atual. */
export function NavLinks({ orientation, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const horizontal = orientation === "horizontal";

  return (
    <ul className={cn(horizontal ? "flex items-center gap-7" : "flex flex-col")}>
      {siteConfig.nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "block font-medium transition-colors",
                horizontal
                  ? "border-b-2 py-1 text-sm"
                  : "border-l-4 py-3.5 pl-4 text-lg",
                active
                  ? "border-brand text-brand"
                  : "border-transparent text-muted hover:text-brand",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
