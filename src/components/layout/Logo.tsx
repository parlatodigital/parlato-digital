import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

/**
 * Identidade textual temporária. Não é um logotipo:
 * apenas o nome da empresa em texto, que leva à página inicial.
 */
export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — página inicial`}
      className={cn("text-lg font-semibold tracking-[0.14em]", className)}
    >
      {siteConfig.wordmark}
    </Link>
  );
}
