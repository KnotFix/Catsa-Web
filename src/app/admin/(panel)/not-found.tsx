import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

// 404 del panel: queda dentro de la barra lateral para que quien trabaja en el
// panel no salga al sitio público. Lo usan las direcciones que no existen bajo
// /admin ([...resto]) y las páginas que llaman a notFound(), como una noticia,
// un puesto o un usuario que ya no existe.
export default function NoEncontradaPanel() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center rounded-xl border bg-card px-6 py-12 text-center tablet:mt-12">
      <SearchX className="size-10 text-catsa-green" aria-hidden />
      <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-catsa-green uppercase">Error 404</p>
      <h1 className="mt-2 text-2xl text-catsa-ink">No encontramos esta página</h1>
      <p className="mt-2 text-catsa-muted">
        Revise que la dirección esté completa. Si llegó desde un enlace, puede que lo que buscaba se haya
        eliminado.
      </p>
      <Button asChild className="mt-8">
        <Link href="/admin">
          <ArrowLeft aria-hidden />
          Volver al inicio del panel
        </Link>
      </Button>
    </section>
  );
}
