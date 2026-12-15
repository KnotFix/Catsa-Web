"use client";

import Link from "next/link";
import { CloudAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Aviso cuando una página del panel no se puede cargar. Lo usan dos error.tsx:
 * el de (panel), que conserva la barra lateral, y el de admin, para cuando la
 * API no responde y tampoco la barra puede cargar. `retry` vuelve a pedir los
 * datos; `reset` no.
 */
export function ErrorPanel({ retry }: { retry: () => void }) {
  return (
    <section
      role="alert"
      className="mx-auto flex max-w-lg flex-col items-center rounded-xl border bg-card px-6 py-12 text-center tablet:mt-12"
    >
      <CloudAlert className="size-10 text-catsa-green" aria-hidden />
      <h1 className="mt-4 text-2xl text-catsa-ink">No pudimos cargar esta página</h1>
      <p className="mt-2 text-catsa-muted">
        Es un problema pasajero de conexión con el sistema. Intente de nuevo en un momento.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={retry}>Reintentar</Button>
        <Button asChild variant="outline">
          <Link href="/admin">Ir al inicio del panel</Link>
        </Button>
      </div>
    </section>
  );
}
