import Link from "next/link";
import { Button } from "@/components/ui/button";

/** Contenido del 404 del sitio. La raíz lo envuelve con barra y pie; dentro de (sitio) ya los pone el layout. */
export function NoEncontrada() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-7 pt-40 pb-24 text-center">
      <p className="text-xs font-semibold tracking-[0.16em] text-catsa-green uppercase">Error 404</p>
      <h1 className="mt-3 text-3xl text-catsa-ink">No encontramos esta página</h1>
      <p className="mt-3 text-catsa-body">Puede que se haya movido o que el enlace esté incompleto.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Volver al inicio</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contacto">Contáctenos</Link>
        </Button>
      </div>
    </div>
  );
}
