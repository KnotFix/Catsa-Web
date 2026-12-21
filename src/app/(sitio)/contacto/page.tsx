import { metadatos, PaginaContacto } from "@/app/_paginas/contacto";

export const generateMetadata = () => metadatos("es");

export default function Page() {
  return <PaginaContacto idioma="es" />;
}
