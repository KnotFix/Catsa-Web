import { metadatos, PaginaProductos } from "@/app/_paginas/productos";

export const generateMetadata = () => metadatos("es");

export default function Page() {
  return <PaginaProductos idioma="es" />;
}
