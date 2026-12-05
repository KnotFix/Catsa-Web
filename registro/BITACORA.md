# Bitácora · Catsa-Web

Qué pasó y cuándo. Solo se agrega al final; si algo quedó mal, una entrada nueva lo corrige.
La escribe el agente `registro`. Las decisiones que CATSA aprueba van a la bitácora técnica del cliente (D-###).

## 2026-11-02

- **WEB-01 · Estructura inicial y CI**: Se creó la estructura inicial con login BFF, permisos por módulo y caché revalidable (`b403656`).
- **WEB-01 · Estructura inicial y CI**: El CI pasó a correr también en la rama `dev` (`923f395`).
- **WEB-02 · Acceso al panel y configuración de 2FA**: Se implementó `/admin/configurar-2fa` y `exigirPanel()` (`9d41e1c`).
- **WEB-02 · Acceso al panel y configuración de 2FA**: Se agregó la recuperación de contraseña (`40b3b9b`).
- **WEB-03 · Sitio conectado a la API: noticias, puestos y espacios**: Se conectaron noticias, puestos y espacios con `src/types/api.d.ts` generado (`6961b0b`).
- **WEB-04 · Panel: medios, noticias, puestos y contenido**: Se implementaron los módulos del panel con `apiPanel()` e `intentar()` (`cf93cf7`).
- **WEB-05 · Panel: Administración e historial de cambios**: Se implementó Administración con usuarios y registro de accesos (`40b3b9b`).
- **WEB-05 · Panel: Administración e historial de cambios**: Se agregó la pestaña Historial de cambios (`5b8b02c`).
- **WEB-06 · Ajustes del sitio en el panel y el pie**: Se agregaron los ajustes al panel y al pie (`7198663`).
- **WEB-06 · Ajustes del sitio en el panel y el pie**: Se corrigió el build para que no dependa de la API (`f2fdefb`).
- **WEB-07 · Sitio público con el diseño aprobado**: Se portó el boceto aprobado a las 13 páginas (`dfab6da`).

## 2026-11-03

- **WEB-08 · Fotos propias y datos reales de CATSA**: Se copiaron las fotos a `public/sitio/` y se reescribió el contenido con datos reales; fichas de 9 productos (`abb1aca`).
- **WEB-09 · Cifras, entradas y salidas**: Se movieron las cifras a Sobre nosotros y se agregaron las entradas y salidas de página (`4b10774`).
- **WEB-10 · Datos por confirmar con CATSA**: Se detectaron inconsistencias al pasar el contenido real. Bloqueada: depende de que CATSA confirme los datos.
- Se creó `registro/` con el tablero, esta bitácora y una card por cada parte del trabajo hecho hasta hoy, reconstruidas desde el historial de commits.

## 2026-11-19

- **WEB-11 · Revisión de diseño de toda la aplicación** → en curso. Se rediseñó el Inicio con escaparate de productos y las cifras de Sobre nosotros en blanco con detalles en verde y dibujos de caña de azúcar (`a326f31`, ya en `dev`). Falta revisar el resto del sitio y el panel.
- Se actualizó Next.js a 16.4.6 para corregir dos fallas de seguridad de la caché del sitio (`2657dfc`)

- **WEB-11 · Revisión de diseño de toda la aplicación** → terminada. Se revisaron 13 páginas del sitio y el panel, en escritorio y móvil, y la navegación con teclado. Hallazgos 1 a 9: menú del panel en móvil, 404 con encabezado y pie, inicio del panel con tarjetas por módulo, títulos sr-only, contraste y puntos del carrusel (`13bb5ae`). Hallazgos 10 a 12: error de hidratación del editor de noticias, recuadro neutro cuando un archivo subido no carga y enlaces para volver a Noticias (`63df259`). Teclado: Escape y `aria-expanded` en Nosotros, flechas en las pestañas de producto, foco del menú móvil y salto al contenido en el panel (`40e59c3`). Pruebas con teclado simulado en Chrome headless, sin lector de pantalla real. Queda sin corregir un detalle menor: las barras de formato de Tiptap suman 8 paradas de Tab por editor.

## 2026-11-22

- **WEB-13 · Control de calidad y publicación** → en curso. Commit del 2026-11-04: se preparó el build para Dokploy con `SITE_URL`, `MEDIA_URL` e `INDEXAR` como argumentos de build; el sitio queda fuera de buscadores salvo en producción (`INDEXAR=true`) (`11a35a3`). Falta el control de calidad final y la publicación.
- **WEB-03 · Sitio conectado a la API: noticias, puestos y espacios**: Commit del 2026-11-05: los encabezados de página, los cierres, misión y visión y guanacastequidad salen de Contenido del sitio, con su texto por defecto si nunca se editaron (`a35958e`). Sigue terminada.
- **WEB-02 · Acceso al panel y configuración de 2FA**: Commit del 2026-11-19: `datosDelVisitante()` en `src/features/auth/server/allauth.ts` manda a Django la IP que anota el proxy (`X-Real-IP` o el último valor de `X-Forwarded-For`) en lugar del primer valor, que el visitante puede inventar y con el que evitaba el bloqueo por intentos fallidos. Es parte de la revisión de seguridad registrada como API-14 en Catsa-Api (`3428696`). Sigue terminada. Falta confirmar en el ambiente dev de Dokploy que el registro de accesos muestra la IP real del visitante.

## 2026-11-27

- **WEB-11 · Revisión de diseño de toda la aplicación** → en curso (se reabrió). Optimización visual del sitio público con los medios que entregó CATSA (33 fotos y 7 videos; fotos a WebP de 2400 px, fuera del repo salvo las que usa el sitio) (`dbe8820`, ya en `dev`). Hero del inicio con video sin sonido en AV1 y H.264, póster como LCP, botón de pausa y sin video con movimiento reducido o ahorro de datos. Cinta de certificaciones con sellos a su tamaño real y tarjetas con luz que sigue al puntero en `/certificaciones`. Áreas en cuatro paneles que se expanden, con fotos nuevas y cifras confirmadas. Foto del escaparate que se desliza con el scroll. Sala de prensa con noticia destacada y foto de respaldo para noticias sin portada. Cierre y pie con la pradera de caña en canvas (adaptación de "Meadow Rise Footer"). Se descartó una banda de foto con parallax porque al cliente no le gustó. Pendiente de CATSA: logo de Esencial Costa Rica en mejor resolución y foto propia del Área Administrativa.

## 2026-12-03

- **WEB-11 · Revisión de diseño de toda la aplicación** → sigue en curso. Tres avances, todos ya en `dev`:
  - Commit del 2026-11-29 (`1cdf8f3`): Trabaje con nosotros más vistoso, con tarjetas de puesto con foto del área y aviso de cierre, beneficios con íconos, pasos para postularse y ficha del puesto con portada, columna lateral y botón de compartir. Productos en el inicio. Áreas pasó a ser sección de Sobre nosotros (`#areas`) y Certificaciones de Cómo trabajamos (`#certificaciones`); `/areas` y `/certificaciones` redirigen ahí (decisión D-020 de la bitácora del cliente). Cierre con pradera en noticias y puestos.
  - Commit del 2026-12-01 (`600bcbe`): en el panel, la imagen elegida en el selector de medios ya no ensancha el formulario cuando tiene una descripción larga; Categorías y Áreas muestran el color de cada una y el título de sus columnas.
  - Commit del 2026-12-03 (`5818349`): ronda de ajustes pedidos por el cliente. Logo oficial del Libro de marca (PNG de 960 px, color y blanco) en `public/sitio/logo/`, componente `logo-catsa.tsx` e íconos del navegador y del teléfono con el triángulo de la marca; se quitaron el SVG trazado desde catsa.net y `favicon.ico`; barra del sitio a 66 px. Verdes del Libro de marca como tokens `--catsa-*` en `globals.css` (`--catsa-green` #007a3b, `--catsa-green-d` #004d27, `--catsa-marca` #009a4d solo para superficies sin texto, `--catsa-sprout` #94c83d, `--catsa-sprout-bg` #eef5e3, `--catsa-foot` #0a3a1f); las 24 copias sueltas del verde anterior pasaron a `color-mix` sobre los tokens. Video de la portada cambiado a "CATSA Atardecer" (34 s, sin franjas negras ni sonido; AV1 5,3 MB, H.264 7 MB y 2,7 MB para móvil, en `public/sitio/video/atardecer-*`); el anterior (`portada-*`) sigue en el repo. Comunidad (`/rse`) con fotos nuevas de la entrega de CATSA (laguna Armadillo, equipo en el campo, colaborador con bicicleta, río Colorado) y del jabirú, temáticas y no de los programas. Cómo trabajamos sin el separador bajo el encabezado; en escritorio una ruta en zigzag fija a la izquierda une las siete fases y se dibuja con el scroll, con ícono por estación y adornos por etapa, y solo esa mitad cambia de color según la fase; en móvil, una línea baja por las insignias; respeta movimiento reducido (`fases.tsx`, `como-trabajamos/estilos.css`). Puestos más sobrios y puntos del Excel de revisión del cliente. Panel: el login y la sesión esperan hasta 20 s a la API (antes 8 s; con la base en Neon fallaba con "No pudimos conectar con el servidor") en `allauth.ts` y `dal.ts`; tablas de Accesos y Cambios ya no se cortan en móvil; formulario de acceso con ancho máximo. Responsive revisado en todo el sitio y el panel.

## 2026-12-04

- **WEB-11 · Revisión de diseño de toda la aplicación** → sigue en curso. Commit `c04f988`, ya en `dev`: las fichas técnicas de producto se abren en un panel lateral dentro de `/productos` (`?ficha=<slug>`) y `/productos/<slug>` redirige ahí; Trabaje con nosotros en dos columnas como bolsa de empleo (lista a la izquierda y puesto elegido a la derecha desde `tablet:`, página propia en el celular), ambas en la decisión D-022 de la bitácora del cliente. Portada con el texto a la izquierda y velo de tres degradados; productos del inicio que entran una vez y se deslizan en el celular; barra sin puntos verdes; franja de especificaciones en verde oscuro, tablas como tarjetas en móvil, controles de 44 px en móvil, "Borradores" en plural en el panel y teléfono de Contacto sin partirse. Queda en observación un aviso de hidratación intermitente en `/productos`.
