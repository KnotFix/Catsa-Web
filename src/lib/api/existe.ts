import "server-only";
import { ApiError } from "./errores";
import { apiFetch } from "./http";

// Lo usa proxy.ts para responder 404 de verdad a una noticia o un puesto que no
// existe. Con Cache Components la página empieza a enviarse con 200 antes de
// leer los datos, así que la revisión tiene que pasar antes de renderizar.
// Se recuerda un rato para no consultar a Django en cada visita. Lo que no
// existe se recuerda poco: una noticia recién publicada aparece enseguida.
const VIGENCIA_EXISTE_MS = 5 * 60 * 1000;
const VIGENCIA_NO_EXISTE_MS = 20 * 1000;
const recordados = new Map<string, { existe: boolean; hasta: number }>();

/**
 * `false` solo si Django responde 404. Si la API no responde se da por
 * existente: la página lo resuelve sola con su respaldo, sin cortar el sitio.
 */
export async function existeEnApi(ruta: string): Promise<boolean> {
  const ahora = Date.now();
  const recordado = recordados.get(ruta);
  if (recordado && recordado.hasta > ahora) return recordado.existe;

  let existe = true;
  try {
    await apiFetch(ruta, { method: "HEAD", timeoutMs: 3000 });
  } catch (error) {
    if (!(error instanceof ApiError && error.noEncontrado)) return true;
    existe = false;
  }
  if (recordados.size > 500) recordados.clear();
  recordados.set(ruta, {
    existe,
    hasta: ahora + (existe ? VIGENCIA_EXISTE_MS : VIGENCIA_NO_EXISTE_MS),
  });
  return existe;
}
