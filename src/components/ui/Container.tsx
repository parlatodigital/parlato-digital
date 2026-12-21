import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Limita a largura do conteúdo e define as margens laterais do site. */
export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}
      {...props}
    />
  );
}
