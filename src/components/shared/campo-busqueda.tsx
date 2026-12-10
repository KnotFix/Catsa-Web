import type { ComponentProps } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

/**
 * Buscador de los listados del panel. Va dentro de un `<form>` GET: filtra al
 * presionar Enter o el botón de la lupa, que deja claro cómo se busca.
 */
export function CampoBusqueda(props: Omit<ComponentProps<"input">, "type">) {
  return (
    <div className="relative">
      <Input type="search" {...props} className="pr-11 movil:pr-9" />
      <button
        type="submit"
        aria-label="Buscar"
        className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-lg text-catsa-muted transition-colors duration-200 ease-catsa outline-none hover:text-catsa-ink focus-visible:ring-3 focus-visible:ring-ring/50 movil:w-9"
      >
        <Search className="size-4" aria-hidden />
      </button>
    </div>
  );
}
