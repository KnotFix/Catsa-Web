# WEB-05 · Panel: Administración e historial de cambios

|             |                                        |
| ----------- | -------------------------------------- |
| Estado      | terminada                              |
| Repo        | Catsa-Web                              |
| Entregable  | Panel administrativo con acceso seguro |
| Responsable | KnotFix                                |
| Actualizada | 2026-12-21                             |
| Depende de  | WEB-04                                 |

## Qué es

Usuarios, invitaciones, registro de accesos e historial de cambios dentro de Administración.

## Definición de terminado

- [x] Acciones sensibles con confirmación
- [x] Cada registro del historial enlaza a su ficha

## Avance

- 2026-11-02 · Se implementó Administración con usuarios y registro de accesos (`40b3b9b`).
- 2026-11-02 · Se agregó la pestaña Historial de cambios (`5b8b02c`).
- 2026-12-21 · Botón "Enlace para crear contraseña" en el usuario (`8d5afdd`, ya en `dev` y desplegado en el sitio de pruebas).

## Artefactos

- `src/features/usuarios/`
- `src/features/usuarios/components/enlace-clave.tsx` (commit `8d5afdd`)

## Notas

Ninguna.
