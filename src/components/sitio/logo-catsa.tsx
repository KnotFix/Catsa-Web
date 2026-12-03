import Image from "next/image";
import { cn } from "@/lib/utils";

/** Medidas del archivo (public/sitio/logo), recortado al borde del logo. */
const ANCHO = 475;
const ALTO = 500;

/**
 * Logo oficial de CATSA (Libro de marca): triángulo verde lima (Pantone 375 C)
 * y "CATSA" en verde (347 C). `color` sobre fondos claros y `blanco` sobre el
 * verde oscuro o una foto, como pide el libro en "Aplicación positivo y
 * negativo". No se deforma ni se recolorea.
 *
 * Margen de seguridad: la altura de la "C" de CATSA, un 20 % del alto del
 * logo. Quien lo coloque debe dejar al menos ese espacio libre alrededor.
 *
 * CATSA entregó el logo en PNG (960 px); cuando haya un vector (SVG, AI o EPS)
 * se cambian aquí los dos archivos.
 */
export function LogoCatsa({
  tono = "color",
  alto,
  className,
}: {
  tono?: "color" | "blanco";
  alto: number;
  className?: string;
}) {
  return (
    <Image
      src={tono === "color" ? "/sitio/logo/catsa.png" : "/sitio/logo/catsa-blanco.png"}
      alt="CATSA, Central Azucarera Tempisque"
      width={Math.round((alto * ANCHO) / ALTO)}
      height={alto}
      priority
      className={cn("block", className)}
    />
  );
}
