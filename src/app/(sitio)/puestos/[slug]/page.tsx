import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Cierre } from "@/components/sitio/cierre";
import { Skeleton } from "@/components/ui/skeleton";
import { openGraphSitio } from "@/features/contenido/ajustes";
import { obtenerPuesto } from "@/features/puestos/api";
import { BarraPostular } from "@/features/puestos/components/barra-postular";
import { BeneficiosResumen } from "@/features/puestos/components/beneficios-puestos";
import { ContarActividad } from "@/features/puestos/components/contar-actividad";
import { DetallePuesto } from "@/features/puestos/components/detalle-puesto";
import { OtrosPuestos } from "@/features/puestos/components/otros-puestos";
import { enlacePostulacion } from "@/features/puestos/postular";
import { fotoDeArea } from "@/features/sitio/imagenes";

export async function generateMetadata({ params }: PageProps<"/puestos/[slug]">): Promise<Metadata> {
  const puesto = await obtenerPuesto((await params).slug);
  if (!puesto) return { title: "Página no encontrada" };
  const foto = fotoDeArea(puesto.area.slug);
  return {
    title: puesto.titulo,
    description: puesto.resumen,
    alternates: { canonical: `/puestos/${puesto.slug}` },
    openGraph: await openGraphSitio({
      url: `/puestos/${puesto.slug}`,
      title: `${puesto.titulo} · CATSA`,
      description: puesto.resumen,
      images: [{ url: foto.src, alt: foto.alt }],
    }),
  };
}

export default function PuestoPage({ params }: PageProps<"/puestos/[slug]">) {
  return (
    <>
      <Suspense fallback={<CargandoDetalle />}>
        <Detalle params={params} />
      </Suspense>
      <Cierre
        antetitulo="Trabaje con nosotros"
        titulo="Conozca dónde va a trabajar."
        texto="Del campo al despacho: quiénes somos, cómo trabajamos y lo que hacemos por Guanacaste."
        principal={{ titulo: "Sobre nosotros", href: "/sobre-nosotros" }}
        secundario={{ titulo: "Ver puestos disponibles", href: "/puestos" }}
      />
    </>
  );
}

async function Detalle({ params }: Pick<PageProps<"/puestos/[slug]">, "params">) {
  const puesto = await obtenerPuesto((await params).slug);
  if (!puesto) notFound();
  // Los avisos de cierre cuentan desde hoy: se arma en cada petición, no al construir.
  await connection();

  return (
    <>
      <ContarActividad slug={puesto.slug} />
      <DetallePuesto puesto={puesto} />
      <BeneficiosResumen />
      <OtrosPuestos actual={puesto.slug} area={puesto.area.slug} />
      {puesto.recibe_postulaciones && (
        <BarraPostular titulo={puesto.titulo} href={enlacePostulacion(puesto)} />
      )}
    </>
  );
}

function CargandoDetalle() {
  return (
    <>
      <Skeleton className="h-[360px] w-full rounded-none" />
      <div className="mx-auto grid max-w-[1160px] gap-12 px-7 py-14 tablet:grid-cols-[minmax(0,1fr)_340px]">
        <Skeleton className="h-96" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </>
  );
}
