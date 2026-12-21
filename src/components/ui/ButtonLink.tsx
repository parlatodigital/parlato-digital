import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "outline-light";

const base =
  "inline-flex min-h-12 items-center justify-center px-6 text-base font-medium transition-colors";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-ink hover:bg-brand-hover",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  "outline-light":
    "border border-white/50 text-white hover:bg-white hover:text-ink",
};

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: Variant;
};

/** Link de navegação interna com aparência de botão. */
export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props} />
  );
}
