"use client";

import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EnlaceCargando } from "@/components/shared/enlace-cargando";
import { cn } from "@/lib/utils";
import { Ayuda } from "./ayuda-barra";

/** Enlace de la barra lateral; se marca activo según la ruta actual. */
export function EnlacePanel({
  href,
  titulo,
  children,
}: {
  href: Route;
  titulo: string;
  children: ReactNode;
}) {
  const ruta = usePathname();
  const activo = href === "/admin" ? ruta === href : ruta.startsWith(href);

  return (
    <Ayuda texto={titulo}>
      <Link
        href={href}
        aria-current={activo ? "page" : undefined}
        className={cn(
          "relative flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-sidebar-accent",
          activo && "bg-sidebar-accent font-semibold text-sidebar-primary",
        )}
      >
        {children}
        <span className="truncate barra-mini:sr-only">{titulo}</span>
        <EnlaceCargando />
      </Link>
    </Ayuda>
  );
}
