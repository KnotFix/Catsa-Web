import { LogoCatsa } from "@/components/sitio/logo-catsa";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { navegacionPanel } from "@/config/modulos";
import { exigirPanel } from "@/features/auth/server/dal";
import { BotonBarra } from "./boton-barra";
import { EnlacePanel } from "./enlace-panel";
import { MenuMovil } from "./menu-movil";
import { MenuUsuario } from "./menu-usuario";

// El marco de la barra se prerenderiza; los módulos dependen del usuario y
// llegan después, detrás de Suspense. Desde 900 px es una columna fija del alto de
// la ventana: no crece con la página y «Cerrar sesión» siempre queda a la vista. Debajo,
// los mismos módulos se abren con el botón de menú (<MenuMovil>).
//
// La flecha del borde la minimiza: los estilos `barra-mini:` la dejan solo con los
// iconos. El nombre de cada módulo se esconde a la vista, no al lector de pantalla.
export function BarraLateral() {
  return (
    <aside
      id="barra-lateral"
      aria-label="Panel administrativo"
      className="barra-lateral sticky top-0 z-20 hidden h-dvh w-64 shrink-0 bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-catsa motion-reduce:transition-none tablet:block barra-mini:w-18"
    >
      <div className="flex h-full flex-col overflow-x-hidden overflow-y-auto px-4 py-6">
        <div className="flex items-center gap-3 px-3 barra-mini:px-0">
          <LogoCatsa tono="blanco" alto={44} className="shrink-0" />
          <p className="text-xs whitespace-nowrap text-sidebar-foreground/60 barra-mini:hidden">
            Panel administrativo
          </p>
        </div>
        <Modulos />
      </div>
      <BotonBarra />
    </aside>
  );
}

export function BarraMovil() {
  return (
    <MenuMovil>
      <Modulos />
    </MenuMovil>
  );
}

function Modulos() {
  return (
    <Suspense fallback={<CargandoModulos />}>
      <ModulosDelUsuario />
    </Suspense>
  );
}

async function ModulosDelUsuario() {
  const usuario = await exigirPanel();
  const visibles = navegacionPanel.filter((e) => !e.modulo || usuario.modulos.includes(e.modulo));

  return (
    <>
      <nav aria-label="Módulos" className="mt-8 flex-1">
        <ul className="space-y-1 text-sm">
          {visibles.map(({ titulo, href, icono: Icono }) => (
            <li key={href}>
              <EnlacePanel href={href} titulo={titulo}>
                <Icono className="size-4 shrink-0" aria-hidden />
              </EnlacePanel>
            </li>
          ))}
        </ul>
      </nav>
      <MenuUsuario nombre={usuario.nombre} email={usuario.email} />
    </>
  );
}

function CargandoModulos() {
  return (
    <div className="mt-8 grid gap-2 px-3 barra-mini:px-0">
      {Array.from({ length: 5 }, (_, i) => (
        <Skeleton key={i} className="h-8 bg-sidebar-accent" />
      ))}
    </div>
  );
}
