import { metadatos, PaginaContacto } from "@/app/_paginas/contacto";

export const generateMetadata = () => metadatos("en");

export default function Page() {
  return <PaginaContacto idioma="en" />;
}
