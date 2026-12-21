import { metadatos, PaginaComo } from "@/app/_paginas/como-trabajamos";

export const generateMetadata = () => metadatos("en");

export default function Page() {
  return <PaginaComo idioma="en" />;
}
