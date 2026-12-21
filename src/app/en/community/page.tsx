import { metadatos, PaginaRse } from "@/app/_paginas/rse";

export const generateMetadata = () => metadatos("en");

export default function Page() {
  return <PaginaRse idioma="en" />;
}
