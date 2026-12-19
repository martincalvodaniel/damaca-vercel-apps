# Flujo agéntico del monorepo

Este documento rige el trabajo de agentes en todas las aplicaciones. Las restricciones de producto y tecnología de cada app complementan este flujo; no lo redefinen. El usuario revisa `int` y gestiona la promoción a `main`.

## Inicio y alcance

- Leer el `AGENTS.md` raíz y las instrucciones de la app o rutas afectadas. Consultar documentación de producto y antecedentes solo cuando aporten contexto para el cambio.
- Inspeccionar estado de Git, rama, remoto y commits locales pendientes. Preservar cambios ajenos y evitar reset, stash, rebase, force-push o traslados implícitos.
- Trabajar en `int`. Usar la rama local, seguir `origin/int` si solo existe la remota o crearla desde `origin/main` si falta. Actualizar referencias cuando haga falta. Si cambiar de rama exige tocar cambios ajenos o resolver conflictos fuera del alcance, comunicar el bloqueo.
- Definir el objetivo y las comprobaciones pertinentes antes de editar. Resolver decisiones rutinarias dentro del alcance autorizado.

## Seguimiento

- Resolver directamente los cambios acotados y resumir el cambio y su validación al entregar.
- Usar [GitHub Issues](../docs/agents/issue-tracker.md) cuando el trabajo sea complejo y necesite seguimiento por varias entregas, dependencias pendientes o continuidad entre sesiones. Reutilizar la issue existente. Una issue recoge el objetivo y la aceptación, y conserva el punto de reanudación si el trabajo se interrumpe.
- Conservar las reglas de producto y decisiones duraderas en la documentación de la app o del componente compartido. Los planes maestros existentes siguen disponibles para este fin mientras se revisan. Las iteraciones, registros y archivos anteriores se conservan en su ubicación como referencia histórica. Contrastar los pendientes históricos antes de trasladar a Issues los que sigan vigentes y requieran seguimiento.

## Capacidad de Codex

Consultar las ventanas de 5 h y 7 d al planificar entregas largas o cuando haya indicios de que la capacidad puede limitar el cierre. Usar `mcp__codex_app__get_usage_limits` o su equivalente y evaluar cada ventana por separado. Dejar al menos un 7 % de 5 h y un 2 % de 7 d de reserva para el usuario. Si el trabajo completo queda ajustado, reducir el alcance a una entrega validable o dejar un punto de reanudación. Una lectura ausente deja la capacidad sin confirmar. Los porcentajes de cada consulta son información de sesión.

## Implementación, validación y cierre

- Entregar el corte coherente más pequeño que satisfaga la petición y su aceptación. Trabajar secuencialmente por defecto. Delegar solo con autorización humana explícita aplicable al trabajo actual, margen suficiente, rutas disjuntas y una persona responsable de integración. La capacidad disponible no autoriza delegación.
- Ejecutar comandos desde la raíz. Código: `bun run lint --changed --since=<base>` para la comparación pertinente, o `bun run lint --staged` para lo preparado; `bun run type-check`, pruebas pertinentes y `bun run build` con `--filter=@damaca/<app>` para las apps afectadas. En un cambio transversal, identificar las apps alcanzadas y ejecutar los filtros correspondientes. La CI actual ejecuta Biome incremental, tipos y tests; no sustituye un build local cuando este sea aceptación necesaria. Corregir todos los hallazgos del Biome en cada archivo editado.
- No usar `bun run lint` sin filtro como sinónimo de lint incremental: ejecuta Biome en el repositorio. No ejecutar `lint:fix` sobre cambios ajenos.
- En cambios exclusivamente documentales, validar enlaces locales, coherencia y `git diff --check`; no ejecutar builds o pruebas que no correspondan.
- Comunicar las comprobaciones realizadas y las limitaciones relevantes. Para una entrega con issue, dejar allí el resultado y enlazar el commit publicado y CI cuando estén disponibles. Cerrar la issue cuando se cumpla su aceptación.
- Revisar el diff, los archivos exactos preparados, secretos, cambios ajenos y commits no publicados. Crear un Conventional Commit con los cambios de la entrega validada.
- Publicar con `git push -u origin int` si `int` aún no tiene seguimiento, o `git push origin int` en otro caso. Verificar directamente que `refs/heads/int` remoto coincide con el SHA del commit local. Nunca publicar en `main`: el usuario mantiene, revisa e integra esa rama.
- Si falla commit, push o la comprobación remota, conservar los cambios, identificar el paso pendiente y resolverlo antes de iniciar otra entrega. No declarar publicada una entrega local.

La autorización de publicación se limita al remoto configurado y a `int`. No cambia remotos, aprovisiona infraestructura, despliega producción ni autoriza trabajo desatendido. Si publicar `int` activa una preproducción configurada por esa app, seguir sus reglas documentadas.

## Lint incremental

El script raíz `bun run lint` ejecuta Biome sobre el repositorio según sus reglas e ignores. Usa `bun run lint --staged` para comprobar lo preparado. Usa `bun run lint --changed --since=<base>` para comparar con una referencia Git, por ejemplo el SHA base del corte. Selecciona la base pertinente y revisa explícitamente archivos nuevos no cubiertos por la comparación.

## Interrupciones y bloqueos

Dejar un punto de reanudación breve con el bloqueo, lo comprobado y el siguiente paso. Usar la issue si existe y la conversación para los cambios acotados. El cierre requiere evidencia de las comprobaciones y de la publicación aplicables.
