import type { NextConfig } from "next";

// Origen desde donde se sirven las imágenes subidas: Django, en localhost en
// desarrollo y en /media del mismo dominio en producción (Traefik lo enruta).
const MEDIA_URL = process.env.MEDIA_URL ?? "http://localhost:8000";

const desarrollo = process.env.NODE_ENV === "development";

// CSP sin nonces: con Cache Components la página sale estática y un nonce
// obligaría a renderizar cada visita (la guía de Next lo marca incompatible
// con el prerender parcial). Por eso los scripts propios van con
// 'unsafe-inline'; lo demás queda cerrado a nuestro dominio, al de las
// imágenes subidas (MEDIA_URL) y al mapa de Google de Contáctenos.
const politicaContenido = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${desarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${new URL(MEDIA_URL).origin}`,
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self'${desarrollo ? " ws:" : ""}`,
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(desarrollo ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const cabecerasSeguridad = [
  { key: "Content-Security-Policy", value: politicaContenido },
  // Solo tiene efecto sobre HTTPS; en local por http el navegador la ignora.
  ...(desarrollo ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  // Imagen de Docker mínima: solo lo necesario para correr `node server.js`.
  output: "standalone",
  poweredByHeader: false,
  experimental: {
    // La biblioteca acepta archivos de hasta 10 MB; el resto es margen del multipart.
    serverActions: { bodySizeLimit: "11mb" },
    // Hay varios layouts raíz (español, inglés y panel): el 404 trae su propio documento.
    globalNotFound: true,
  },
  images: {
    remotePatterns: [new URL(`${MEDIA_URL}/**`)],
    // En desarrollo las imágenes vienen de Django en localhost, que Next bloquea
    // por defecto (protección SSRF). En producción vienen de un dominio público.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    // Las fotos del sitio y las subidas no cambian con el mismo nombre (las
    // subidas reciben uno aleatorio): la versión optimizada dura 30 días.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Nuestras áreas y Certificaciones pasaron a ser secciones de Sobre nosotros
  // y Cómo trabajamos. Las direcciones viejas siguen llevando al mismo contenido.
  async redirects() {
    return [
      { source: "/areas", destination: "/sobre-nosotros#areas", permanent: true },
      { source: "/certificaciones", destination: "/como-trabajamos#certificaciones", permanent: true },
      // Las fichas técnicas dejaron de ser páginas: se abren en un panel del catálogo.
      { source: "/productos/:slug", destination: "/productos?ficha=:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: cabecerasSeguridad },
      // El video de la portada no se vuelve a descargar en cada visita. Si cambia,
      // el archivo nuevo lleva otro nombre (features/sitio/imagenes.ts).
      {
        source: "/sitio/video/:archivo*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
