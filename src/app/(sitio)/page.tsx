import { metadatos, PaginaInicio } from "@/app/_paginas/inicio";

export const generateMetadata = () => metadatos("es");

export default function Page() {
  return <PaginaInicio idioma="es" />;
}
