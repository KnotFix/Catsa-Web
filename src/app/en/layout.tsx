import type { Metadata } from "next";
import { Documento, metadatosRaiz } from "@/components/layout/documento";
import { MarcoSitio } from "@/components/layout/sitio/marco";
import { openGraphSitio } from "@/features/contenido/ajustes";

export async function generateMetadata(): Promise<Metadata> {
  return { ...metadatosRaiz("en"), openGraph: await openGraphSitio({}, "en") };
}

// Sitio público en inglés. Las páginas son las mismas de app/_paginas, con idioma="en".
export default function SitioEnInglesLayout({ children }: LayoutProps<"/en">) {
  return (
    <Documento idioma="en">
      <MarcoSitio idioma="en">{children}</MarcoSitio>
    </Documento>
  );
}
