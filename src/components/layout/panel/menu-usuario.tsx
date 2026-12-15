import { LogOut } from "lucide-react";
import { cerrarSesion } from "@/features/auth/actions";
import { Ayuda } from "./ayuda-barra";

export function MenuUsuario({ nombre, email }: { nombre: string; email: string }) {
  return (
    <div className="mt-6 border-t border-sidebar-border px-3 pt-4">
      <p className="truncate text-sm font-semibold barra-mini:hidden">{nombre}</p>
      <p className="truncate text-xs text-sidebar-foreground/60 barra-mini:hidden">{email}</p>
      <form action={cerrarSesion} className="mt-3 barra-mini:mt-0" data-sale-del-panel>
        <Ayuda texto="Cerrar sesión">
          <button
            type="submit"
            className="flex items-center gap-2 py-1 text-xs text-sidebar-foreground/80 transition-colors hover:text-sidebar-primary"
          >
            <LogOut className="size-3.5 shrink-0" aria-hidden />
            <span className="whitespace-nowrap barra-mini:sr-only">Cerrar sesión</span>
          </button>
        </Ayuda>
      </form>
    </div>
  );
}
