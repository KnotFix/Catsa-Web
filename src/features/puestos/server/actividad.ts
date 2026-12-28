import "server-only";
import { userAgent } from "next/server";
import { z } from "zod";
import { leerTokenSesion } from "@/features/auth/server/cookies";
import { apiFetch } from "@/lib/api/http";
import { datosDelVisitante } from "@/lib/api/visitante";

const cuerpo = z.object({
  slug: z.string().regex(/^[-\w]{1,200}$/),
  tipo: z.enum(["visita", "postulacion"]),
});

// Los que Next no reconoce como bot: navegadores automáticos y revisores de rendimiento.
const AUTOMATICO = /bot|crawl|spider|headless|lighthouse|preview/i;

/**
 * Suma una visita o un toque en el botón para postularse. A Django solo le
 * llega "uno más" (y la IP, para el límite por minuto; no la guarda).
 *
 * No cuentan los buscadores, ni quien tiene abierto el panel: el equipo revisa
 * sus propios puestos y ensuciaría el número. Si algo falla no se avisa: el
 * conteo nunca puede estorbarle a quien busca trabajo.
 */
export async function registrarActividad(request: Request): Promise<void> {
  const origen = request.headers.get("sec-fetch-site");
  if (origen && origen !== "same-origin") return;
  const agente = userAgent(request);
  if (agente.isBot || !agente.ua || AUTOMATICO.test(agente.ua)) return;
  if (await leerTokenSesion()) return;

  const datos = cuerpo.safeParse(await request.json().catch(() => null));
  if (!datos.success) return;
  const { slug, tipo } = datos.data;
  try {
    await apiFetch(`/api/puestos/${slug}/actividad/`, {
      method: "POST",
      body: { tipo },
      headers: await datosDelVisitante(),
    });
  } catch {
    // Sin conteo esta vez.
  }
}
