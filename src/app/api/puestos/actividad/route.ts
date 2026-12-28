import { registrarActividad } from "@/features/puestos/server/actividad";

// Lo llama el sitio (features/puestos/actividad.ts) al abrir un puesto o tocar el botón para postularse.
export async function POST(request: Request) {
  await registrarActividad(request);
  // Siempre lo mismo, se haya contado o no: a la página no le cambia nada.
  return new Response(null, { status: 204 });
}
