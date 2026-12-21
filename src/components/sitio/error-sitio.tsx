"use client";

import Link from "next/link";
import { Contenedor } from "@/components/shared/contenedor";
import { enlace, traductor, type Idioma } from "@/config/idioma";

/** Aviso cuando una página del sitio falla al cargar, con salida a las demás secciones. */
export function ErrorSitio({ idioma, retry }: { idioma: Idioma; retry: () => void }) {
  const t = traductor(idioma);
  return (
    <Contenedor className="pt-36 pb-24 text-center">
      <h1 className="text-3xl text-catsa-ink">
        {t("No pudimos cargar esta página", "We couldn't load this page")}
      </h1>
      <p className="mx-auto mt-3 max-w-[52ch] text-catsa-body">
        {t(
          "Es un problema pasajero de nuestro lado. Intente de nuevo en un momento o siga por otra sección del sitio.",
          "It's a temporary problem on our side. Please try again in a moment or continue to another section.",
        )}
      </p>
      <button type="button" className="btn btn-primary mt-8" onClick={retry}>
        {t("Reintentar", "Try again")}
      </button>
      <p className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[1.0625rem] font-bold text-catsa-green">
        <Link href={enlace("/", idioma)}>{t("Inicio", "Home")}</Link>
        {idioma === "es" ? (
          <>
            <Link href="/noticias">Noticias</Link>
            <Link href="/puestos">Trabaje con nosotros</Link>
          </>
        ) : (
          <Link href={enlace("/productos", idioma)}>Products</Link>
        )}
        <Link href={enlace("/contacto", idioma)}>{t("Contáctenos", "Contact us")}</Link>
      </p>
    </Contenedor>
  );
}
