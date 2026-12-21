import { metadatos, PaginaProductos } from "@/app/_paginas/productos";

export const generateMetadata = () => metadatos("en");

export default function Page() {
  return <PaginaProductos idioma="en" />;
}
