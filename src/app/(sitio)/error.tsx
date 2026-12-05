"use client";

import Link from "next/link";
import { Contenedor } from "@/components/shared/contenedor";
import { Button } from "@/components/ui/button";

export default function ErrorSitio({ reset }: { error: Error; reset: () => void }) {
  return (
    <Contenedor className="pt-36 pb-24 text-center">
      <h1 className="text-3xl text-catsa-ink">No pudimos cargar esta página</h1>
      <p className="mx-auto mt-3 max-w-[52ch] text-catsa-body">
        Es un problema pasajero de nuestro lado. Intente de nuevo en un momento o siga por otra sección del
        sitio.
      </p>
      <Button className="mt-8" onClick={reset}>
        Reintentar
      </Button>
      <p className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] font-bold text-catsa-green">
        <Link href="/">Inicio</Link>
        <Link href="/noticias">Noticias</Link>
        <Link href="/puestos">Trabaje con nosotros</Link>
        <Link href="/contacto">Contáctenos</Link>
      </p>
    </Contenedor>
  );
}
