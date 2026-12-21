import { metadatos, PaginaInicio } from "@/app/_paginas/inicio";

export const generateMetadata = () => metadatos("en");

export default function Page() {
  return <PaginaInicio idioma="en" />;
}
