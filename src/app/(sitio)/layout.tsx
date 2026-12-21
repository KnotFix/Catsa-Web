import type { Metadata } from "next";
import { Documento, metadatosRaiz } from "@/components/layout/documento";
import { MarcoSitio } from "@/components/layout/sitio/marco";
import { openGraphSitio } from "@/features/contenido/ajustes";

// Imagen por defecto al compartir cualquier página que no traiga la suya (Ajustes del sitio).
export async function generateMetadata(): Promise<Metadata> {
  return { ...metadatosRaiz("es"), openGraph: await openGraphSitio() };
}

// Sitio público en español. El grupo (sitio) no aparece en la URL; el inglés está en app/en.
export default function SitioLayout({ children }: LayoutProps<"/">) {
  return (
    <Documento idioma="es">
      <MarcoSitio idioma="es">{children}</MarcoSitio>
    </Documento>
  );
}
