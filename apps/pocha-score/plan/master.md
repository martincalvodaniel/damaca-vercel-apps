# Plan de producto

## Estado actual

Pocha Score es un marcador local, estático e instalable para partidas presenciales de pocha. Una persona anota desde un dispositivo compartido entre 3 y 6 jugadores. Interfaz y mensajes en español. El producto conserva almacenamiento local, instalación y funcionamiento offline; no requiere cuentas, telemetría ni sincronización.

## Alcance vigente

- Crear múltiples partidas con nombres únicos, orden de juego y primer repartidor.
- Generar y previsualizar rondas sube-baja. Baraja de 40 cartas, sin doses para tres jugadores; máximo inicial 12, 10, 8 o 6 para 3, 4, 5 o 6 jugadores y opción de reducirlo.
- Repetir por defecto tantas rondas de una carta al inicio, máximo y final como jugadores. Personalizar cada repetición con mínimo una; combinar repeticiones en un único bloque si el máximo es una carta.
- Rotar repartidor; quien pide después del repartidor abre y este pide último. Las pedidas no pueden sumar exactamente las bazas disponibles.
- Calcular acierto como 10 + 5 por baza y fallo como -5 por baza de diferencia. Completar rondas solo cuando las bazas conseguidas suman el total disponible.
- Guardar automáticamente rondas y borradores, reanudar, corregir cualquier ronda cerrada con recálculo posterior, consultar historial y decidir empates finales con victoria compartida o ronda extra de una carta.
- La ronda activa permite editar pedidas y conseguidas a la vez, en orden de petición. Ambas columnas se guardan automáticamente y deben ser válidas para cerrar la ronda. Las partidas anteriores se reanudan con sus valores originales. El gráfico plegable permite ampliar y consultar los puntos acumulados tras cada ronda cerrada, incluidos los desempates.
- La clasificación incluye el gráfico plegable y muestra la racha actual de cada jugador y los puntos ganados o perdidos en ella. Cuenta las últimas rondas cerradas consecutivas con puntuación del mismo signo y se recalcula al corregir una ronda.
- La corrección de una ronda muestra los aciertos, los fallos y los puntos provisionales de cada jugador. Si faltan valores, el resultado del jugador queda pendiente. La clasificación solo cambia al guardar la corrección.
- Al anotar las conseguidas se muestra la puntuación que obtendría cada jugador con los valores actuales. Solo cuenta al cerrar la ronda. El historial muestra la última ronda cerrada y permite desplegar las anteriores de más reciente a más antigua. Cada fila abre la corrección de esa ronda.
- Exportar todas las partidas a JSON validado e importar como copias nuevas sin sobreescritura.
- Priorizar el uso móvil con márgenes y separaciones compactos, texto legible y diseño responsive. Los campos numéricos usan controles táctiles minimalistas con decremento a la izquierda e incremento a la derecha.
- Las pedidas y bazas conseguidas de las rondas nuevas empiezan en cero. La interfaz reduce aún más márgenes, rellenos y separaciones en todas las vistas.
- Cada partida guarda su instante de inicio en UTC. Las listas y el historial lo muestran con la zona horaria local del dispositivo; las copias JSON conservan el instante original al importar.

## Decisiones técnicas

- Mantener Next.js 16 con exportación estática, PWA instalable, IndexedDB, Zod y la arquitectura existente. Añadir store de partidas con migración no destructiva de base 1 a 2; conservar preferencias.
- Mantener puntuación y calendario como funciones puras. No guardar acumulados derivados.
- Guardar con revisiones para detectar cambios de otra pestaña. El conflicto pide recargar en vez de sobrescribir.
- Los datos pertenecen al origen, navegador, perfil y dispositivo. La exportación es el mecanismo de copia manual; instalación no es respaldo.
- Sin multiplicadores, subastas, juego de cartas, penalización de renuncio ni variantes.

## Criterios de producto

Una partida puede configurarse, pausarse, reabrirse y completarse sin cuenta ni conexión. La app valida entradas y sumas, mantiene puntuaciones correctas al corregir rondas, resuelve empates y conserva la información tras cerrar y abrir. Una exportación válida puede recuperarse como otra partida; un archivo inválido no modifica datos. La interfaz es legible, compacta y operable con teclado y táctil en móvil y escritorio; los valores numéricos se pueden escribir o ajustar con controles −/+.

## Referencias y dudas

- La regla de puntuación, prohibición de sumar las bazas pedidas y variantes de calendario se basan en [Ludoteka: reglas de la pocha](https://www.ludoteka.com/games/pocha/rules). Las reglas varían por mesa; la secuencia elegida aquí es configurable.
- No quedan decisiones de producto pendientes para el MVP. Producción y alojamiento no forman parte de esta entrega.

## Identidad y acceso — decisión sustituida

AGW-05 añadió login obligatorio, pero la petición posterior AGW-08 lo retira. La aplicación es pública, local y offline; conserva IndexedDB y copias sin cambios. La implementación transversal y evidencia se registran en [AGW-08 raíz](../../../plan/iterations.md#agw-08--public-games-and-hub-managed-oidc-clients) y [su registro](../../../plan/iteration-log.md#agw-08-public-games-and-hub-managed-oidc-clients).

## Application icons

Browser and home-screen icons use local SVG sources, a 16/32/48-pixel ICO fallback, installation PNGs and an Apple Touch Icon. Existing PWA manifests also declare an opaque maskable variant. Regenerate with `bun run icons:generate` from the repository root. Shared status and evidence: [AGW-10](../../../plan/iterations.md#agw-10--application-favicons) and [delivery log](../../../plan/iteration-log.md#agw-10-application-favicons).

La publicación Vercel pasa a ser manual bajo petición mediante `git.deploymentEnabled: false`. Registro transversal: [AGW-17](../../../plan/iterations.md#agw-17--manual-vercel-deployments).
