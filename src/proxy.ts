import { NextResponse, type NextRequest } from "next/server";
import { enOtroIdioma } from "@/config/idioma";
import { existeEnApi } from "@/lib/api/existe";

// Revisión optimista: solo mira si existe la cookie, sin llamar a Django.
// La validación real está en features/auth/server/dal.ts.
const COOKIE_SESION = "catsa_sesion";
const COOKIE_PENDIENTE = "catsa_sesion_pendiente";
const RUTAS_ACCESO = ["/admin/login", "/admin/verificar", "/admin/olvide", "/admin/restablecer"];

// Detalle de noticias y puestos: la ruta del sitio y la de Catsa-Api que la respalda.
const DETALLES = [
  { patron: /^\/noticias\/([^/]+)\/?$/, api: (slug: string) => `/api/noticias/${slug}/` },
  { patron: /^\/puestos\/([^/]+)\/?$/, api: (slug: string) => `/api/puestos/${slug}/` },
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin")) return revisarPanel(request);

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    // Con par en español es una página de verdad; lo demás es el 404 en inglés.
    if (enOtroIdioma(pathname.replace(/\/$/, ""), "en").misma) return NextResponse.next();
    return NextResponse.rewrite(new URL("/en/no-encontrada", request.url), { status: 404 });
  }

  // Una noticia o un puesto que no existe responde 404 antes de renderizar: con
  // Cache Components la página empieza a enviarse con 200 y ya no se puede cambiar.
  for (const { patron, api } of DETALLES) {
    const slug = patron.exec(pathname)?.[1];
    if (slug && !(await existeEnApi(api(slug)))) {
      return NextResponse.rewrite(new URL("/_no-encontrada", request.url), { status: 404 });
    }
  }
  return NextResponse.next();
}

function revisarPanel(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const tieneSesion = request.cookies.has(COOKIE_SESION);
  const enAcceso = RUTAS_ACCESO.some((r) => pathname.startsWith(r));

  if (!enAcceso && !tieneSesion) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  if (pathname.startsWith("/admin/verificar") && !request.cookies.has(COOKIE_PENDIENTE)) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/noticias/:slug", "/puestos/:slug", "/en/:path*"],
};
