import { metadatos, PaginaSobre } from "@/app/_paginas/sobre-nosotros";

export const generateMetadata = () => metadatos("es");

export default function Page() {
  return <PaginaSobre idioma="es" />;
}
