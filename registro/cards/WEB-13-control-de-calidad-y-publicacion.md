# WEB-13 · Control de calidad y publicación

|             |                                  |
| ----------- | -------------------------------- |
| Estado      | en curso                         |
| Repo        | Catsa-Web                        |
| Entregable  | Control de calidad y publicación |
| Responsable | KnotFix                          |
| Actualizada | 2026-12-11                       |
| Depende de  | WEB-10, WEB-11, WEB-12           |

## Qué es

Verificación de salida: todas las páginas, panel, accesibilidad, rendimiento, vistas previas al compartir y 2FA activa.

## Definición de terminado

- [ ] Lista de verificación de salida firmada

## Avance

- 2026-11-04 · Se preparó el build para Dokploy: `SITE_URL`, `MEDIA_URL` e `INDEXAR` como argumentos de build; el sitio queda fuera de buscadores salvo en producción (`INDEXAR=true`) (`11a35a3`). Falta el control de calidad final y la publicación.
- 2026-12-10 · Rendimiento y seguridad (`f229db4`, ya en `dev`):
  - Los fondos de Comunidad, historia y misión de Sobre nosotros pasan por `next/image`: en móvil, Sobre nosotros bajó de unos 1,2 MB de imágenes a 412 KB y Comunidad de unos 975 KB a 182 KB.
  - El video de la portada lleva `preload="none"` y empieza a bajar después del evento `load`, para no competir con el póster (LCP).
  - El mapa de Contacto se carga al acercarse (`features/sitio/components/mapa-diferido.tsx`): el JS de Contacto bajó de 625 KB a 195 KB y el LCP en móvil lento simulado, de 8,6 s a 2,0 s.
  - LCP móvil simulado (mediana de 3, latencia 150 ms, 1,6 Mbps, CPU 4x) entre 2,0 y 3,8 s según la página, CLS 0 en todas; en escritorio, bajo 2,5 s. Tiptap no llega al sitio público.
  - `Content-Security-Policy` sin nonces (con Cache Components los nonces obligan a renderizar cada visita) y `Strict-Transport-Security` fuera de desarrollo, en `next.config.ts`. Probado en el build de producción: 0 bloqueos en 17 páginas, el mapa de Google carga y sin sesión el panel manda al login.
  - Se creó `docs/pendientes.md` con la lista de pendientes del front (traducciones, imágenes, rendimiento, seguridad, panel, datos de CATSA y publicación).
- 2026-12-11 · `MEDIA_URL` apunta a la dirección pública de Cloudflare R2 en `.env.local` y en Dokploy (variable de entorno y argumento de build), porque los archivos subidos del ambiente de pruebas pasaron a R2 (API-12 en Catsa-Api, D-023). La CSP `img-src` y `next/image` la toman de ahí sin cambios de código. Verificado en el servidor de pruebas: la CSP incluye `r2.dev` y `/_next/image` con imágenes de R2 responde 200.

## Artefactos

- `Dockerfile` y configuración de build (commit `11a35a3`)
- Commit `f229db4`: `src/features/sitio/components/mapa-diferido.tsx` (nuevo), `next.config.ts`, `docs/pendientes.md` (nuevo). Resto de archivos no informado en el parte.

## Notas

- 2026-12-10: Lighthouse no se pudo correr en esta máquina; las mediciones se hicieron con Playwright. Falta Lighthouse oficial en el ambiente de pruebas.
- 2026-12-10: Falta revisar la CSP con el `MEDIA_URL` real.
- 2026-12-11: Resuelto para el ambiente de pruebas: la CSP ya toma el `MEDIA_URL` de R2. En producción hay que repetir la revisión con su `MEDIA_URL`.
- 2026-12-10: Por decidir: si se borran unos 25 MB sin uso en `public/sitio/` (el video `portada-*` y 10 fotos).

- Va de la mano con API-11 y API-12 en Catsa-Api.
