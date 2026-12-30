# WEB-15 · Visitas de los puestos

|             |                                        |
| ----------- | -------------------------------------- |
| Estado      | terminada                              |
| Repo        | Catsa-Web                              |
| Entregable  | Panel administrativo con acceso seguro |
| Responsable | KnotFix                                |
| Actualizada | 2026-12-27                             |
| Depende de  | La card de visitas de Catsa-Api        |

## Qué es

Pedido por los gerentes de CATSA: el panel muestra cuántas personas vieron cada puesto y cuántas tocaron el botón para postularse, por día.

## Definición de terminado

- [x] El sitio cuenta la visita y el toque para postularse, una vez al día por navegador y puesto
- [x] El panel muestra las visitas en la lista y el detalle dentro de cada puesto publicado
- [x] format, lint, tipos y build, y verificación en navegador en escritorio y a 375 px

## Avance

- 2026-12-27 · Terminada (`3c4b1b5`, ya en `dev`, CI en verde). El sitio avisa a `POST /api/puestos/actividad` (ruta de Next que reenvía a Catsa-Api) al abrir un puesto o tocar el botón para postularse, una vez al día por navegador y puesto (`localStorage`). No cuentan los bots, quien tiene la sesión del panel abierta ni la vista previa. En escritorio, el puesto que `/puestos` muestra de entrada solo cuenta si la persona lo toca, se postula o entra a su página.
- 2026-12-27 · Panel: columna Visitas en la lista y, dentro de cada puesto publicado, los totales, los últimos 30 días, una gráfica por día y una tabla. `datosDelVisitante` pasó de `allauth.ts` a `lib/api/visitante.ts` para reutilizarse.
- 2026-12-27 · Verificado con format, lint, tipos y build, y en navegador en un entorno aislado, en escritorio y a 375 px: pasaron todas las comprobaciones del conteo y del panel.

## Artefactos

- Commit `3c4b1b5`: `src/features/puestos/actividad.ts`, `server/actividad.ts`, `components/contar-actividad.tsx`, `components/panel/actividad-puesto.tsx` (nuevos), `src/app/api/puestos/actividad/route.ts` (nuevo), `src/lib/api/visitante.ts` (nuevo), páginas del panel de puestos, `src/lib/formato.ts`, `src/types/api.d.ts`, `README.md`.

## Notas

- 2026-12-27: Pendiente el despliegue en Dokploy (primero la API, después el sitio) y comprobarlo en el sitio de pruebas.
- 2026-12-27: Después de la prueba en navegador solo cambió el espacio de la columna Visitas; ese cambio no se revisó en pantalla.
- Va de la mano con la card de visitas de Catsa-Api.
- 2026-12-27: Decisión D-027 de la bitácora del cliente.
