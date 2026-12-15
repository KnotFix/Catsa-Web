import { Suspense, type ReactNode } from "react";
import type { Modulo } from "@/config/modulos";
import { CargandoFormulario } from "@/components/shared/cargando";
import { exigirModulo } from "../server/dal";

/**
 * Envuelve el contenido de una página del panel. Valida la sesión y el permiso
 * del módulo antes de mostrar nada. Va dentro de Suspense porque lee cookies:
 * así el resto de la página (layout, barra lateral) no espera a Django.
 */
export function Protegido({ modulo, children }: { modulo: Modulo; children: ReactNode }) {
  return (
    <Suspense fallback={<CargandoFormulario encabezado campos={2} />}>
      <Verificar modulo={modulo}>{children}</Verificar>
    </Suspense>
  );
}

async function Verificar({ modulo, children }: { modulo: Modulo; children: ReactNode }) {
  await exigirModulo(modulo);
  return children;
}
