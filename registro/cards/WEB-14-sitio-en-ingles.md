# WEB-14 · Sitio en inglés

|             |                                   |
| ----------- | --------------------------------- |
| Estado      | en revisión                       |
| Repo        | Catsa-Web                         |
| Entregable  | Rediseño de las páginas del sitio |
| Responsable | KnotFix                           |
| Actualizada | 2026-12-21                        |
| Depende de  | API-05                            |

## Qué es

El sitio completo en inglés bajo `/en`, con botón ES / EN. Noticias y puestos quedan solo en español, y los textos editables y el horario se pueden escribir en inglés desde el panel.

## Definición de terminado

- [x] Seis páginas en `/en` (`/en`, `/en/about`, `/en/how-we-work`, `/en/products`, `/en/community`, `/en/contact`)
- [x] Botón ES / EN, `hreflang` y sitemap
- [x] Textos editables en inglés desde el panel (pestaña Inglés) y horario en inglés
- [ ] CATSA revisa las traducciones

## Avance

- 2026-12-21 · Sitio completo en `/en` con botón ES / EN, `hreflang` y sitemap. Noticias y puestos solo en español. Textos editables en inglés desde el panel (pestaña Inglés) y horario en inglés. Fichas técnicas en `features/sitio/productos-en.ts`. Cada página se escribe una vez en `app/_paginas/` (`8d5afdd`, ya en `dev`, CI en verde).
- 2026-12-21 · Verificado en el sitio de pruebas: las 6 páginas responden 200 y sin errores a 320 y 1280 px. Falta que CATSA revise las traducciones (por eso `en revisión`).

## Artefactos

- Commit `8d5afdd`: `src/app/_paginas/`, `src/features/sitio/productos-en.ts`. Resto de archivos no informado en el parte.

## Notas

- 2026-12-21: un texto cambiado solo en español en el panel no llega a `/en`. Hoy pasa con el cierre de la página de inicio, editado el 2026-12-15.
- Va de la mano con API-05 en Catsa-Api (textos en inglés de los espacios y horario).
