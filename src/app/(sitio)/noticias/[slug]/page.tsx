import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Contenedor } from "@/components/shared/contenedor";
import { Cierre } from "@/components/sitio/cierre";
import { Skeleton } from "@/components/ui/skeleton";
import { openGraphSitio } from "@/features/contenido/ajustes";
import { listarNoticias, obtenerNoticia } from "@/features/noticias/api";
import { ArticuloNoticia } from "@/features/noticias/components/articulo-noticia";

// Las noticias más recientes salen completas al construir: sin esto la página
// llegaba con un esqueleto y el artículo, al aparecer, empujaba el cierre (CLS).
// Las que se publiquen después se arman al pedirlas. Cache Components exige al
// menos un parámetro: si la API no responde al construir (Dokploy construye sin
// ella), uno de relleno que no consulta a Django. Django nunca genera un slug que
// empiece con guion bajo, así que no choca con una noticia real.
const RELLENO = "_sin-noticias";

export async function generateStaticParams() {
  const { results } = await listarNoticias();
  return results.length ? results.map(({ slug }) => ({ slug })) : [{ slug: RELLENO }];
}

function leerNoticia(slug: string) {
  return slug === RELLENO ? Promise.resolve(null) : obtenerNoticia(slug);
}

export async function generateMetadata({ params }: PageProps<"/noticias/[slug]">): Promise<Metadata> {
  const noticia = await leerNoticia((await params).slug);
  if (!noticia) return { title: "Página no encontrada" };
  return {
    title: noticia.titulo,
    description: noticia.resumen,
    alternates: { canonical: `/noticias/${noticia.slug}` },
    openGraph: await openGraphSitio({
      url: `/noticias/${noticia.slug}`,
      type: "article",
      publishedTime: noticia.publicada_en,
      authors: noticia.autor ? [noticia.autor] : undefined,
      images: noticia.portada ? [{ url: noticia.portada.url, alt: noticia.portada.alt }] : undefined,
    }),
  };
}

// El slug se conoce en la petición, así que el artículo va detrás de Suspense.
// La lectura en sí está en caché (obtenerNoticia), así que el costo es mínimo.
export default function NoticiaPage({ params }: PageProps<"/noticias/[slug]">) {
  return (
    <>
      <Contenedor className="max-w-3xl pt-32 pb-16 tablet:pt-36 tablet:pb-24">
        <VolverANoticias className="mb-6" />
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <Articulo params={params} />
        </Suspense>
      </Contenedor>
      <Cierre
        antetitulo="Siga leyendo"
        titulo="Más de lo que pasa en CATSA."
        texto="La zafra, el ambiente, la comunidad y la empresa: todas las noticias en un solo lugar."
        principal={{ titulo: "Ver todas las noticias", href: "/noticias" }}
        secundario={{ titulo: "Contáctenos", href: "/contacto" }}
      />
    </>
  );
}

async function Articulo({ params }: Pick<PageProps<"/noticias/[slug]">, "params">) {
  const noticia = await leerNoticia((await params).slug);
  if (!noticia) notFound();

  return <ArticuloNoticia noticia={noticia} />;
}

function VolverANoticias({ className }: { className: string }) {
  return (
    <Link
      href="/noticias"
      className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-catsa-brown transition-colors ease-catsa hover:text-catsa-green ${className}`}
    >
      <ArrowLeft className="size-4" aria-hidden />
      Noticias
    </Link>
  );
}
