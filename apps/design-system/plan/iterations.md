# Iteraciones del catálogo

El primer corte se coordina con el paquete compartido en [AGW-32](../../../plan/iterations.md#agw-32--esqueleto-del-sistema-de-diseño). Esa entrada es la fuente de estado.

[Plan](master.md) · [Registro](iteration-log.md)

## DS-02 — Publicación manual en Vercel

- Estado: `validated`.
- Objetivo: preparar el catálogo para el proyecto Vercel `design-system` y publicar el build de `main` mediante el flujo manual.
- Rutas: `apps/design-system/vercel.json` y planificación de la app. Proyecto Vercel con raíz `apps/design-system` y acceso al workspace compartido.
- Dependencias: Bun, Turbo y acceso al equipo de Vercel y al repositorio GitHub. Capacidad inicial el 8 de diciembre de 2026: 91% de 5 h y 98% de 7 d restantes.
- Aceptación: configuración versionada sin despliegues automáticos por Git, exportación estática válida, producción READY desde el SHA remoto de `main` y dominio estable verificado.
- Validación: Biome, build filtrado, SHA remoto y comprobación del despliegue y su dominio.
- [Evidencia](iteration-log.md#ds-02--publicación-manual-en-vercel).

El paquete compartido y las fichas de Button y TextField se amplían en [AGW-33](../../../plan/iterations.md#agw-33--textfield-y-enlaces-del-catálogo).
