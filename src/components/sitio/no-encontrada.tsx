import Link from "next/link";
import { enlace, traductor, type Idioma } from "@/config/idioma";

/** Contenido del 404 del sitio. La raíz lo envuelve con barra y pie; dentro de (sitio) ya los pone el layout. */
export function NoEncontrada({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-7 pt-40 pb-24 text-center">
      <p className="text-xs font-semibold tracking-[0.16em] text-catsa-green uppercase">Error 404</p>
      <h1 className="mt-3 text-3xl text-catsa-ink">
        {t("No encontramos esta página", "We couldn't find this page")}
      </h1>
      <p className="mt-3 text-catsa-body">
        {t(
          "Puede que se haya movido o que el enlace esté incompleto.",
          "It may have moved, or the link may be incomplete.",
        )}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link className="btn btn-primary" href={enlace("/", idioma)}>
          {t("Volver al inicio", "Back to home")}
        </Link>
        <Link className="btn btn-line" href={enlace("/contacto", idioma)}>
          {t("Contáctenos", "Contact us")}
        </Link>
      </div>
    </div>
  );
}
