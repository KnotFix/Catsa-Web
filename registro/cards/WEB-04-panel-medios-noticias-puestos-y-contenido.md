# WEB-04 · Panel: medios, noticias, puestos y contenido

|             |                                        |
| ----------- | -------------------------------------- |
| Estado      | terminada                              |
| Repo        | Catsa-Web                              |
| Entregable  | Panel administrativo con acceso seguro |
| Responsable | KnotFix                                |
| Actualizada | 2026-12-11                             |
| Depende de  | WEB-02                                 |

## Qué es

Pantallas del panel para la biblioteca de medios, el editor de noticias por bloques, puestos y los espacios editables.

## Definición de terminado

- [x] Borradores con autoguardado
- [x] Publicar se ve en el sitio en la primera visita

## Avance

- 2026-11-02 · Se implementaron los módulos del panel con `apiPanel()` e `intentar()` (`cf93cf7`).
- 2026-12-11 · Subir un archivo desde el selector de medios ya no envía el formulario de fondo (puesto, espacio, ajustes): se agregó `e.stopPropagation()` en el `onSubmit` de `subir-medio.tsx`. Pasaron format:check, lint, typecheck y build (`1afed3e`).

## Artefactos

- `src/app/admin/(panel)/`
- `src/features/medios/`
- `src/features/medios/components/subir-medio.tsx` (commit `1afed3e`)

## Notas

- 2026-12-11: el selector de medios se abre en un diálogo en portal, y aun así el envío del formulario de subida llegaba al formulario de fondo. Cualquier formulario nuevo dentro de un diálogo del panel debe cortar la propagación del `submit`.
