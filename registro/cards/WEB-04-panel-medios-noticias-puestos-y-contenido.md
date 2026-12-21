# WEB-04 · Panel: medios, noticias, puestos y contenido

|             |                                        |
| ----------- | -------------------------------------- |
| Estado      | terminada                              |
| Repo        | Catsa-Web                              |
| Entregable  | Panel administrativo con acceso seguro |
| Responsable | KnotFix                                |
| Actualizada | 2026-12-21                             |
| Depende de  | WEB-02                                 |

## Qué es

Pantallas del panel para la biblioteca de medios, el editor de noticias por bloques, puestos y los espacios editables.

## Definición de terminado

- [x] Borradores con autoguardado
- [x] Publicar se ve en el sitio en la primera visita

## Avance

- 2026-11-02 · Se implementaron los módulos del panel con `apiPanel()` e `intentar()` (`cf93cf7`).
- 2026-12-11 · Subir un archivo desde el selector de medios ya no envía el formulario de fondo (puesto, espacio, ajustes): se agregó `e.stopPropagation()` en el `onSubmit` de `subir-medio.tsx`. Pasaron format:check, lint, typecheck y build (`1afed3e`).
- 2026-12-15 · El panel pregunta antes de salir con cambios sin guardar (`c1380ae`); esqueletos con la forma de cada página y aviso cuando no puede cargar (`2cebd01`); barra lateral fija que se minimiza a solo iconos (`33e1648`).
- 2026-12-21 · Si la sesión vence al guardar, lo escrito no se pierde y se avisa con "Entrar en otra pestaña" (`components/shared/avisar-fallo.ts`). Los bloques a medio llenar ya no desaparecen al publicar: se marcan y no se envía nada. Si otra persona guardó antes, se avisa y se elige qué versión queda (`components/shared/aviso-conflicto.tsx`; API-03, API-04 y API-05 en Catsa-Api). Todo en `8d5afdd`, ya en `dev` y desplegado en el sitio de pruebas.

## Artefactos

- `src/app/admin/(panel)/`
- `src/features/medios/`
- `src/features/medios/components/subir-medio.tsx` (commit `1afed3e`)
- Commits `c1380ae`, `2cebd01` y `33e1648` (2026-12-15). Archivos no informados en el parte.
- Commit `8d5afdd`: `src/components/shared/avisar-fallo.ts`, `src/components/shared/aviso-conflicto.tsx`.

## Notas

- 2026-12-11: el selector de medios se abre en un diálogo en portal, y aun así el envío del formulario de subida llegaba al formulario de fondo. Cualquier formulario nuevo dentro de un diálogo del panel debe cortar la propagación del `submit`.
