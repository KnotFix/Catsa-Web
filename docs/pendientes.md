# Pendientes del front (Catsa-Web)

Lo que falta desarrollar o revisar en el sitio y el panel antes de publicar. Lo del API está en
`../Catsa-Api/docs/pendientes.md`. Al cerrar un punto se marca con `[x]` y la fecha.

Prioridad: **A** = antes de publicar · **B** = conviene antes de publicar · **C** = puede ir después.

---

## 1. Traducciones (idioma)

Hoy el sitio está solo en español (`lang="es-CR"`) y no tiene ninguna librería de traducción.

- [ ] **A** · Decidir con CATSA si el inglés entra en el alcance de la Propuesta 3 o es un extra.
- [ ] Si entra:
  - [ ] Rutas por idioma (`/en/...`) compatibles con Cache Components.
  - [ ] Qué se traduce: sitio público, contenido fijo (productos, áreas, RSE, certificaciones), espacios
        editables, noticias y puestos.
  - [ ] Quién traduce: CATSA entrega los textos o se contratan.
  - [ ] SEO: `hreflang`, un sitemap por idioma y `openGraph` con su `locale`.
  - [ ] El panel se queda en español.
- [x] **C** · Mensajes de validación del panel en español sin depender del idioma del navegador (10/12/2026,
      `components/shared/validacion-en-espanol.tsx`).

## 2. Imágenes y video

83 fotos WebP en `public/sitio/`. Todas pasan por `next/image`, que genera el tamaño justo para cada pantalla.

- [ ] **A** · Originales de las fotos de RSE y de algunas áreas (hoy de 550 px). Depende de CATSA (`WEB-10`).
- [x] **B** · Fotos pesadas (10/12/2026). Tres fondos en CSS (Comunidad, historia y misión de Sobre nosotros) bajaban el
      original sin optimizar; ahora usan `next/image`. En el teléfono: Sobre nosotros de 1,2 MB a 412 KB y Comunidad
      de 975 KB a 182 KB. Como pasan por `next/image`, el peso del archivo original ya no llega al visitante.
- [x] **B** · `sizes` correcto en cada `<Image>` (revisado el 10/12/2026).
- [x] **B** · `priority`/`preload` solo en la primera pantalla: logo, póster del video y portada de la noticia
      (revisado el 10/12/2026).
- [x] **B** · Video: 1280 px en teléfono, AV1 en escritorio, póster por `next/image`, sin reproducción con movimiento
      reducido o ahorro de datos. Desde el 10/12/2026 arranca después de que carga la página, para no competir
      con la foto de portada.
- [ ] **C** · Decidir si se borran los archivos sin uso de `public/sitio/` (unos 25 MB): el video anterior
      (`video/portada-*`, que se guardó a propósito) y 10 fotos de RSE y áreas que ya no aparecen.
- [ ] **C** · Textos alternativos de las fotos fijas (`features/sitio/imagenes.ts`).

## 3. Rendimiento y componentes

- [ ] **A** · Lighthouse en teléfono y escritorio en cada página pública. Meta: rendimiento ≥ 90,
      accesibilidad ≥ 95, LCP < 2,5 s, CLS < 0,1. La medición final, en el ambiente de pruebas.
  - Medición local del 10/12/2026 (build de producción, teléfono con red y CPU lentas, mediana de 3): CLS 0 en todas;
    LCP entre 1,8 y 3,8 s. La más lenta es Comunidad. En escritorio, todas por debajo de 2,5 s.
  - [x] Contáctenos: el mapa de Google se carga al acercarse a él. JavaScript de 625 KB a 195 KB y LCP de 8,6 s a 2 s.
- [x] **B** · JavaScript por página: unos 200 KB en el sitio; Tiptap no llega al sitio público (10/12/2026).
- [ ] **B** · Estados vacíos y de error con la API caída.
- [x] **B** · Accesibilidad (10/12/2026): axe sin avisos en 31 páginas del sitio y del panel, en teléfono y escritorio.
      Se corrigieron los paneles de áreas del inicio, el carrusel (ahora se recorre con teclado), el encabezado
      del panel en el teléfono y el foco del mapa. Con Tab, todo lo enfocable se ve marcado y lo primero es
      "Saltar al contenido".
- [ ] **B** · Probar con un lector de pantalla real (NVDA o VoiceOver) el inicio, una noticia y el login del panel.
- [x] **C** · Quitar CSS que ya no se usa: 31 reglas del boceto en `sitio.css` (10/12/2026). Los estilos del
      formulario de contacto se dejan a propósito.
- [ ] **C** · Vistas previas al compartir de cada página, noticia y puesto.

## 4. Seguridad

Ya hecho: `npm audit` sin vulnerabilidades. Next manda `nosniff`, `X-Frame-Options`, `Referrer-Policy` y
`Permissions-Policy`; el token de sesión vive en una cookie `httpOnly`.

- [x] **B** · `Content-Security-Policy` en `next.config.ts` (10/12/2026). Sin nonces, porque con Cache Components
      obligarían a renderizar cada visita; los scripts van con `'unsafe-inline'` y lo demás cerrado a nuestro
      dominio, a `MEDIA_URL` y al mapa de Google. Probada en el build de producción sin bloqueos.
- [x] **B** · `Strict-Transport-Security` en Next, solo fuera de desarrollo (10/12/2026).
- [ ] **A** · En el ambiente de pruebas, revisar la CSP con las imágenes reales de `MEDIA_URL` y el mapa.
- [x] Sin sesión, el panel manda al login (10/12/2026).
- [ ] **B** · Probar con un usuario de un solo módulo que no puede entrar a los demás por la URL.

## 5. Panel administrativo

- [x] La barra de guardar de los editores quedaba debajo del encabezado en teléfono y tableta (09/12/2026).
- [x] Categorías y Áreas sin "Color" y "Orden" en el teléfono (09/12/2026).
- [x] **B** · Pestañas de Administración cortadas en el teléfono: ahora bajan de línea (10/12/2026).
- [x] **C** · La búsqueda solo filtra con Enter: ahora tiene botón de lupa (10/12/2026).
- [x] **C** · "Nuevo puesto" muestra su título (10/12/2026). En los editores el título es el campo "Título".
- [x] **C** · Botón de borrar de cada cifra al lado de la cifra en el teléfono (10/12/2026).
- [ ] **A** · Cambiar la cita de ejemplo de la noticia "Todo listo para la zafra 2026-2027" (contenido).
- [ ] **B** · Recorrer los flujos completos con una persona de CATSA y con la 2FA activa.

## 6. Datos por confirmar con CATSA (`WEB-10`)

- [ ] Fichas de los alcoholes (LB-2401 / LB-2402).
- [ ] Hectáreas: 10.551 o 12.000.
- [ ] BONSUCRO.
- [ ] Contacto, horario, redes e imagen para compartir (se cargan en Ajustes del sitio).
- [ ] Fotografía propia.

## 7. Publicación (`WEB-12`, `WEB-13`)

- [ ] **A** · Lista de errores del sitio actual atendidos en el nuevo (`WEB-12`).
- [ ] **A** · `SITE_URL`, `MEDIA_URL` e `INDEXAR=true` en producción; `robots.txt` y `sitemap.xml` correctos.
- [ ] **A** · Redirecciones 301 desde las direcciones viejas de catsa.net con tráfico.
- [ ] **A** · Lista de verificación de salida firmada (`WEB-13`).
