import { metadatos, PaginaSobre } from "@/app/_paginas/sobre-nosotros";

export const generateMetadata = () => metadatos("en");

export default function Page() {
  return <PaginaSobre idioma="en" />;
}
