import { metadatos, PaginaComo } from "@/app/_paginas/como-trabajamos";

export const generateMetadata = () => metadatos("es");

export default function Page() {
  return <PaginaComo idioma="es" />;
}
