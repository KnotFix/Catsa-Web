# WEB-13 · Control de calidad y publicación

|             |                                  |
| ----------- | -------------------------------- |
| Estado      | en curso                         |
| Repo        | Catsa-Web                        |
| Entregable  | Control de calidad y publicación |
| Responsable | KnotFix                          |
| Actualizada | 2026-12-27                       |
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
- 2026-12-14 · Correcciones del informe de QA externo del ambiente de pruebas (Alejandro, KnotFix, 2026-12-12 y 2026-12-13). Verificado en local con build de producción (`next build` + `next start` contra la API local): pasan format:check, lint, typecheck y build. Sin commit todavía (pendiente del OK).
  - E-01/E-02: `/noticias/<inexistente>` y `/puestos/<inexistente>` responden HTTP 404 con el título "Página no encontrada · CATSA" y un solo encabezado y pie. `src/proxy.ts` consulta el slug en Catsa-Api (HEAD, con el nuevo `src/lib/api/existe.ts`; recuerda 5 min si existe y 20 s si no; si la API no responde, deja pasar la página) y reescribe al 404 antes de renderizar, porque con Cache Components la página empieza a transmitirse con 200. Nuevos `src/app/(sitio)/not-found.tsx` y `src/components/sitio/no-encontrada.tsx` (compartido); `generateMetadata` devuelve ese título.
  - P-01/P-03/P-04/E-03: video de la portada recodificado: AV1 de 1600 px en 0,99 MB (antes 5,3 MB), H.264 de 1600 px en 2,3 MB como respaldo y H.264 de 960 px en 1,3 MB para móvil (antes 2,7 MB). Archivos `atardecer-1600.av1.mp4`, `atardecer-1600.mp4` y `atardecer-960.mp4`. Se quitaron de `public/` los `atardecer-1920*` y `atardecer-1280` anteriores y los videos `portada-*` sin uso (unos 15 MB; quedan en el historial de git). `/sitio/video/*` sale con `Cache-Control` de 1 año `immutable` (`next.config.ts`).
  - P-02: las noticias recientes se prerenderizan en el build (`generateStaticParams` en `noticias/[slug]`); CLS medido 0 y sin esqueleto.
  - P-06: `minimumCacheTTL` de `next/image` a 30 días.
  - A-01: anillo de foco verde con halo exterior crema (`sitio.css`), para que se vea sobre fondos oscuros.
  - A-02: el botón "Nosotros" lleva `aria-controls` hacia su submenú.
  - A-03: texto alternativo en las fotos de la línea de tiempo (Sobre nosotros) y en las 4 fotos de programas de RSE.
  - A-05: los enlaces que abren pestaña nueva lo anuncian al lector de pantalla (nuevo `src/components/shared/pestana-nueva.tsx`) en Contáctenos, el pie y el PDF del puesto.
  - A-06: los id de degradados SVG de los dibujos de caña ya no se repiten (`useId`); sin id duplicados en el DOM del inicio.
  - A-07: números 01 a 04 de RSE con un color más claro para el contraste.
  - S-01: `og:url` en todas las páginas con el nuevo `metadatosPagina()` en `features/contenido/ajustes.ts` (canonical, `og:url` e imagen para compartir por defecto).
  - S-04: meta descripciones de Sobre nosotros y Cómo trabajamos recortadas a menos de 160 caracteres.
  - F-03: se agregó `/favicon.ico` (marca de CATSA); respondía 404.
  - R-01/R-02: pie en móvil con el bloque de marca a todo el ancho y los grupos de enlaces en dos columnas (Empresa a la izquierda, Productos y Más a la derecha), enlaces de 44 px de alto.
  - R-03: en tablet la figura del encabezado de las páginas internas se queda a la derecha del título.
  - Sin cambio, con motivo: F-01 (`rrhh@catsa.test`) y C-01 ("Nombre de quien habla · Cargo") son datos de ejemplo (`sembrar_ejemplos` y noticias de prueba), la plantilla muestra lo que está cargado. P-07: el mapa ya carga diferido (`MapaDiferido`). S-03: `robots.txt` referencia el sitemap en producción (`INDEXAR=true`) y se omite a propósito en pruebas. SEC-02: `unsafe-inline` es decisión, los nonces obligan a renderizar cada visita con Cache Components. A-04: los sellos del inicio mantienen `alt=""` porque el texto del enlace ya nombra el sello; en Cómo trabajamos tienen alt. R-01 (correos y puntos del carrusel): los correos ya tienen área táctil de 44 px con `.area-toque`; los puntos miden 24 px (mínimo de WCAG 2.2 AA) con flechas de 44 px. P-05: las fotos de los paneles de áreas se ven grandes al abrir un panel; se mantienen los tamaños.
  - Pendiente del administrador del servidor (no es código): cambiar la contraseña de Dokploy y activar ahí la 2FA; desactivar la expiración de la llave de Tailscale.
- 2026-12-14 · Revisión del panel administrativo en el navegador: 14 páginas, móvil a 375 px, sin errores de consola. Va con la revisión del backend registrada como API-14 en Catsa-Api. Pasan format:check, lint, typecheck y build; probado en el build de producción local. Sin commit todavía (pendiente del OK).
  - ADM-02: el registro de accesos muestra y filtra "Cuenta bloqueada" (`src/features/usuarios/types.ts`, `src/app/admin/(panel)/usuarios/accesos/page.tsx`).
  - ADM-04: pestaña "Vencidos" en Puestos (`FiltroPuesto` en `src/features/puestos/types.ts`, `src/features/puestos/server/panel.ts`, `src/app/admin/(panel)/puestos/page.tsx`); en móvil las pestañas pasan a la línea siguiente.
  - ADM-05: nuevo `src/lib/aviso-al-salir.ts` (`useAvisoAlSalir`), usado en el editor de noticias, el formulario de puestos y ahora también en Contenido del sitio y Ajustes, que antes no avisaban al salir con cambios sin guardar.
  - ADM-06: borrar una categoría o un área pide confirmación (`src/components/shared/gestor-etiquetas.tsx`).
  - `src/types/api.d.ts` regenerado con `npm run api:tipos`.
- 2026-12-21 · Lo anotado el 2026-12-14 como "sin commit" quedó en `dev`, con CI en verde y desplegado en el sitio de pruebas: `dadc141` (404 real, video, accesibilidad, datos para compartir) y `05f3a3c` (bloqueos, vencidos, aviso al salir, confirmaciones). También del 2026-12-14: `8f11f33` (el sitio se construye en Dokploy aunque la API no responda) y `3d6de98` (el panel tiene su propia página 404).
- 2026-12-21 · QA completo del 2026-12-17: 16 hallazgos (Q1 a Q16) y prueba responsive en 21 anchos de 320 a 2560 px: 8 hallazgos (R1 a R8). Informes en `Documentación de Proyecto/Informe_QA_2026-12-17_INTERNO.md` e `Informe_Responsive_2026-12-17_INTERNO.md` (fuera del repo). Corregidos en `8d5afdd`: Q1, Q2, Q3, Q7 y R1 a R8 (ventanas del panel que no cabían en el teléfono, dirección larga en el editor, Contacto y How we work a 320 px, nombres de áreas cortados, filtros de Noticias, zonas de toque).
- 2026-12-21 · Verificado en el sitio de pruebas: 17 páginas a 320 y 1280 px sin errores, imágenes rotas ni scroll horizontal; en el panel, un borrador de noticia se guardó dos veces y se eliminó.
- 2026-12-21 · Pendiente: hallazgos Q4 a Q6 y Q8 a Q16; probar en Safari, Firefox y teléfonos reales; reactivar la 2FA antes de publicar (API-11).
- 2026-12-21 · Arreglos de la lista de pendientes del QA (`b731446`, ya en `dev`, CI en verde):
  - El panel avisa al salir sin guardar en Usuarios, Categorías y Áreas (Q4). Usuarios muestra un aviso cuando la lista o la búsqueda no trae resultados.
  - La sección del agua pide imágenes más pequeñas en el celular (Q5).
  - El menú del celular se cierra cuando el foco del teclado sale de él (Q6).
  - La pestaña inactiva tiene más contraste (Q9).
  - El enlace a un producto ya no cae en la categoría del mismo nombre: las tarjetas usan `#producto-<slug>` (Q12).
  - El texto del sitio pasó de px a rem y respeta el tamaño de letra del navegador (Q16).
  - La ayuda y el error de cada campo del panel quedan asociados a su control para el lector de pantalla.
  - Los filtros de los listados del panel pasaron a un componente común (`filtro-enlaces.tsx`); colores sueltos de Contacto pasaron a tokens; se actualizó `package-lock.json`.
- 2026-12-21 · Comprobado en el sitio de pruebas tras desplegar `b731446`: 14 páginas a 375, 1040 y 1440 px sin errores ni desbordes.

## Artefactos

- `Dockerfile` y configuración de build (commit `11a35a3`)
- Commit `f229db4`: `src/features/sitio/components/mapa-diferido.tsx` (nuevo), `next.config.ts`, `docs/pendientes.md` (nuevo). Resto de archivos no informado en el parte.
- Commits `dadc141`, `05f3a3c`, `8f11f33` y `3d6de98` (2026-12-14, ya en `dev`) y `8d5afdd` (2026-12-21, QA del 2026-12-17). Archivos de `8d5afdd` no informados en el parte.
- Correcciones del QA externo (2026-12-14, en `dadc141`): `src/proxy.ts`, `src/lib/api/existe.ts` (nuevo), `src/app/(sitio)/not-found.tsx` (nuevo), `src/components/sitio/no-encontrada.tsx` (nuevo), `src/components/shared/pestana-nueva.tsx` (nuevo), `src/features/contenido/ajustes.ts` (`metadatosPagina()`), `src/app/(sitio)/sitio.css`, `next.config.ts`, `public/sitio/video/atardecer-1600.av1.mp4`, `atardecer-1600.mp4`, `atardecer-960.mp4` (nuevos), `public/favicon.ico` (nuevo). Resto de archivos no informado en el parte.
- Revisión del panel (2026-12-14, en `05f3a3c`): `src/features/usuarios/types.ts`, `src/app/admin/(panel)/usuarios/accesos/page.tsx`, `src/features/puestos/types.ts`, `src/features/puestos/server/panel.ts`, `src/app/admin/(panel)/puestos/page.tsx`, `src/lib/aviso-al-salir.ts` (nuevo), `src/components/shared/gestor-etiquetas.tsx`, `src/types/api.d.ts` (regenerado). Los formularios de noticias, puestos, Contenido del sitio y Ajustes usan `useAvisoAlSalir`; sus archivos no se informan en el parte.
- Commit `b731446`: `src/components/shared/filtro-enlaces.tsx` (nuevo), `campo.tsx`, `gestor-etiquetas.tsx`, `src/features/usuarios/components/formulario-usuario.tsx`, `src/app/admin/(panel)/usuarios/page.tsx`, `src/features/sitio/components/agua.tsx`, `catalogo-productos.tsx`, `src/components/layout/sitio/encabezado.tsx`, `src/components/ui/tabs.tsx`, `src/app/globals.css`, hojas de estilo del sitio, `package-lock.json`.

## Notas

- 2026-12-10: Lighthouse no se pudo correr en esta máquina; las mediciones se hicieron con Playwright. Falta Lighthouse oficial en el ambiente de pruebas.
- 2026-12-10: Falta revisar la CSP con el `MEDIA_URL` real.
- 2026-12-11: Resuelto para el ambiente de pruebas: la CSP ya toma el `MEDIA_URL` de R2. En producción hay que repetir la revisión con su `MEDIA_URL`.
- 2026-12-10: Por decidir: si se borran unos 25 MB sin uso en `public/sitio/` (el video `portada-*` y 10 fotos).
- 2026-12-14: Se quitaron los videos `portada-*` y los `atardecer-*` anteriores (unos 15 MB). Las 10 fotos sin uso no se mencionan en el parte.
- 2026-12-14: `/sitio/video/*` se guarda un año en caché (`immutable`): un video que cambie debe llevar un nombre nuevo.
- 2026-12-14: El 404 de noticias y puestos depende de que `src/proxy.ts` consulte el slug en la API; si la API no responde, la página pasa y no hay 404 real.

- Va de la mano con API-11 y API-12 en Catsa-Api.
- 2026-12-27: Sigue sin arreglar Q13: sin JavaScript, los listados que llegan por streaming no se ven (se quedan en el esqueleto).
