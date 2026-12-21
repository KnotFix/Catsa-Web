import { metadatos, PaginaRse } from "@/app/_paginas/rse";

export const generateMetadata = () => metadatos("es");

export default function Page() {
  return <PaginaRse idioma="es" />;
}
