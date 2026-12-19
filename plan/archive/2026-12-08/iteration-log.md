# Evidencia archivada del monorepo

[Registro vigente](../../iteration-log.md)

## AGW-20 — Branch deployment environments

- Actualizada la skill: main autoriza Production y sus dominios; int usa Preview. Ajustadas selección, target API y asignación de alias para coherencia.
- Revisión documental y diff check; Biome staged al cierre. Sin deployment real. Capacidad inicial: 79% de 5h y 29% semanal.

## AGW-21 — Manifiestos de instalación para Billing y Home Management

- Capacidad inicial disponible: 99% de 5 h y 14% de 7 d.
- Ambos manifiestos usan los PNG existentes, incluida la variante maskable. Inicio y alcance en la raíz, con apertura en modo independiente.
- Biome en ambos archivos nuevos, comprobación de tipos y 1.212 pruebas superadas. El build normal encontró restricciones de acceso a Google Fonts y de apertura de puertos de Turbopack en este entorno. El build con `-- --webpack` pasó en ambas apps.
- Verificados el JSON generado en `/manifest.webmanifest`, el enlace en el HTML compilado y las dimensiones reales de los PNG. Pendiente comprobar la instalación en Chrome Android tras desplegar.

## AGW-22 — Align Vercel configuration

- [Aceptación](../../iterations.md#agw-22--align-vercel-configuration). Los once archivos coinciden al normalizar el nombre del paquete. Las dos ramas del comando de instalación se verificaron con un sustituto local de bunx.
- Biome comprobó explícitamente los once archivos y la prueba actualizada del Hub. Pasaron los tipos, la suite del Hub, las seis pruebas del generador y `git diff --check`.
- Builds de Hub, Damaca POCs y LBDP completados.
- La regla geográfica incluye los endpoints OAuth/OIDC del Hub. Las llamadas servidor a servidor clasificadas fuera de España o sin país quedan bloqueadas. Sin verificación de tráfico en Vercel.

## AGW-23 — Nombres de instalación de Dalis

- Inicio: 2026-11-08, rama `int` limpia, 94 % de 5 h y 98 % de 7 d restantes. [Aceptación](../../iterations.md#agw-23--nombres-de-instalación-de-dalis).
- Ambos manifiestos y títulos de Apple usan el nombre configurado por rama. Turbo separa la caché por referencia Git en cada app.
- Verificados ambos manifiestos con `int`, `main` y valor vacío. La compilación webpack de `int` produjo los dos manifiestos y títulos Apple esperados. El primer intento local falló al descargar Geist y Geist Mono; la compilación con acceso a red pasó.
- Biome y tipos correctos. Home Management: 187 pruebas correctas. Tasks: 1392 correctas y 225 omitidas por su configuración de pruebas. Cero fallos. Sin instalación en dispositivo ni despliegue.

## AGW-24 — Diseño compacto en móvil

Inicio: 75% de 5 h y 95% de 7 d disponibles (10:10 CET).

- Biome, tipos y build de Ebrias correctos.
- En Chrome a 320 × 568, 390 × 844 y 1440 × 900, el título, el botón y el dibujo completo se ven sin desplazamiento horizontal ni vertical para alcanzarlos.

## AGW-25 — Retirar un workspace y actualizar el inventario

- Inicio el 11 de noviembre de 2026 a las 11:00 CET, con 99 % de 5 h y 67 % de 7 d disponibles. [Aceptación](../../iterations.md#agw-25--retirar-un-workspace-y-actualizar-el-inventario).
- Retirado el workspace solicitado y regenerado `bun.lock`. La comprobación del README confirmó las nueve aplicaciones, sus puertos y los enlaces locales. La búsqueda de referencias al workspace retirado quedó vacía.
- Pasaron `bun install --frozen-lockfile`, `bun run turbo ls`, las seis pruebas de `bun run test:generator` y `git diff --check`. Biome incremental terminó con cero archivos aplicables. El código de las aplicaciones activas queda fuera del alcance de las comprobaciones de tipos y builds de este corte.

## AGW-26 — Verificar la selección de base MongoDB

- [Criterios](../../iterations.md#agw-26--verificar-la-selección-de-base-mongodb). Inicio a las 11:18 CET del 11 de noviembre de 2026, con 95 % de 5 h y 66 % de 7 d disponibles.
- Ebrias seleccionaba su valor predeterminado incluso con `MONGODB_DB` configurado. Tras el cambio, se verificaron el override y el valor predeterminado en desarrollo, integración y producción. Better Auth, los repositorios y los scripts usan la misma conexión.
- Confirmados el override y el valor predeterminado en Billing, Dalis Home, Dalis Tasks, Hub y una app generada con `mongo-google`. Pasó la regresión de Damaca POCs. Las comprobaciones observaron la base seleccionada en el driver con configuración ficticia y sin conexión a MongoDB.
- Pasaron las seis pruebas del generador, los tipos y el build de Ebrias, Biome y `git diff --check`.

## AGW-27 — Iconos de Damaca Secrets

- Capacidad inicial de Codex de 59 % en 5 horas y 33 % en 7 días.
- El generador compartido produce el favicon ICO, los PNG de 192 y 512 px, la variante maskable, el icono de Apple de 180 px y el SVG del Hub. El manifiesto y los recursos de instalación forman parte de la interfaz disponible sin conexión.
- Pasaron Biome, TypeScript y el build Webpack. Se verificaron los tres tamaños del ICO, las dimensiones PNG, los metadatos de la página de acceso y HTTP 200 para cada recurso y el manifiesto.
- La API de Vercel confirmó la carga y la lectura posterior del avatar de Damaca Secrets. La instalación en un dispositivo real sigue pendiente.
- El commit queda local porque `int` contiene el commit ajeno sin publicar `44e6431`.

## AGW-28 — Instalación uniforme de webapps

- [Alcance y aceptación](../../iterations.md#agw-28--instalación-uniforme-de-webapps). Inicio en `int`, árbol limpio y base remota `f3830f7`. Capacidad inicial del 89% en 5h y 23% en 7d.
- Diez manifiestos con los nombres acordados y sufijo de integración. Metadatos de instalación alineados, arte local para los manifiestos nuevos y referencia Git incluida en la clave de caché. La regla se aplica en las dos bases del generador y está documentada en AGENTS.md.
- Biome, tipos, pruebas de los 10 workspaces con suites y seis pruebas del generador correctos. Las integraciones que requieren MongoDB aislado conservaron sus exclusiones. El primer pase restringido no pudo abrir el puerto local que usa la suite de identidad y pasó al ejecutarla con acceso a ese puerto.
- Compiladas las diez apps para cada rama y contrastados los 20 manifiestos generados. Se usó Webpack donde Turbopack falló por fuentes o puertos locales. Las rutas de inicio y los identificadores existentes se conservaron.
- Por HTTP local con el build de `int` se verificaron en las diez apps los manifiestos e iconos públicos y el enlace al manifiesto, `application-name` y título Apple en el HTML. Los procesos que sirven rutas dinámicas recibieron la misma referencia Git que el build. No se realizó una instalación en un dispositivo Android.

## AGW-29 — Actualizar dependencias del monorepo

- [Aceptación](../../iterations.md#agw-29--actualizar-dependencias-del-monorepo). Inicio en `int` con cambios locales en el catálogo y lockfile. Capacidad inicial del 66% en 5h y 19% en 7d.
- La instalación congelada y los tipos de los 12 workspaces pasan. Los mocks de índices de cuatro apps aceptan las opciones opcionales de MongoDB 7.9 sin cambiar las pruebas de comportamiento. Se sincronizó la versión del esquema de Biome.
- Pasaron las seis pruebas del generador y nueve de las diez suites del monorepo. Web Push 4 entregó una petición cifrada con VAPID a un servidor HTTPS local y conservó el tipo y el código de error para respuestas 404 y 410.
- La suite de identidad pasa 18 de 18 en la versión base. En el lote actualizado pasan 12 y fallan 6. El mismo fallo se reproduce en una copia aislada al actualizar únicamente Better Auth y su proveedor OAuth a 1.7.23. El primer fallo devuelve la redirección al Hub en lugar de a la app consumidora.
- El fallo de autenticación impide validar el lote. Quedan por resolver esa incompatibilidad y pasar los builds. Los cambios se conservan localmente.

- Resolución: la actualización exige HTTPS para los callbacks web. Se conserva el flujo HTTP local con una excepción que solo se activa cuando la URL del Hub es HTTP de loopback y el destino también es de loopback. Better Auth sigue exigiendo que el callback esté registrado. La prueba rechaza destinos HTTP externos y rutas de loopback sin registrar.
- Validación final: instalación congelada, Biome, tipos en los 12 workspaces, 18 pruebas de identidad, 10 suites, 6 pruebas del generador y builds de las diez apps y los paquetes compartidos. Las pruebas que requieren MongoDB aislado conservan sus omisiones. La autenticación se probó con servidores locales.

## AGW-30 — Generar los iconos de Damaca Digest

- [Aceptación](../../iterations.md#agw-30--generar-los-iconos-de-damaca-digest). Inicio en `int`, árbol limpio, base `8571cd0` y capacidad inicial del 68% en 5h y 53% en 7d.
- El generador raíz produjo ICO 16/32/48, PNG de 192/512, variante maskable opaca y Apple Touch de 180 px desde un SVG de Digest. El PNG de 512 px queda disponible para el avatar de Vercel.
- Pasaron Biome y tipos. Los builds Webpack de `main` e `int` sirvieron por HTTP los manifiestos, vínculos HTML, favicon, SVG y los PNG con sus dimensiones esperadas. La instalación en Android y la carga del avatar a Vercel no se realizaron.

## AGW-31 — Hacer recuperable la inicialización de la plantilla MongoDB

- [Aceptación](../../iterations.md#agw-31--hacer-recuperable-la-inicialización-de-la-plantilla-mongodb). Inicio en `int`, base `9888847`. Capacidad inicial del 61% en 5h y 52% en 7d.
- La base `mongo-google` comparte una inicialización diferida de Better Auth y descarta la promesa rechazada. Conserva las sesiones por cookie. Las instrucciones indican cómo esperar al cliente conectado si la app añade su propio adaptador persistente.
- Pasaron las 6 pruebas del generador, los tipos, 37 pruebas, el build y la prueba HTTP de acceso de una app recién generada. Se ajustó el mock de índices a la firma MongoDB vigente para que pasen los tipos de la app generada.
- En una copia de prueba de esa app, se activó un adaptador MongoDB persistente usando la secuencia documentada. Con MongoDB detenido, la consulta devolvió 503. Al arrancar la base desechable, tres peticiones devolvieron 200 sin reiniciar Next y sin `MongoTopologyClosedError`.

## AGW-32 — Esqueleto del sistema de diseño

[Aceptación](../../iterations.md#agw-32--esqueleto-del-sistema-de-diseño) · [Plan del catálogo](../../../apps/design-system/plan/master.md)

- El catálogo provisional usa la exportación estática de Next.js y consume `@damaca/ui/button` y `@damaca/ui/styles.css`. Documenta las variantes primario, secundario y destructivo, dos tamaños, foco y desactivación. Storybook queda abierto para el drill de la issue.
- Instalación congelada con la caché local de Bun, Biome en los dos workspaces, tipos del catálogo y del paquete, dos pruebas de Button y seis pruebas del generador superadas. El lockfile añade solo los dos workspaces y sus enlaces.
- Desarrollo verificado con HTTP 200 en el puerto 3010. Builds estáticos `main` e `int` superados. Verificados por HTTP el manifiesto, sus metadatos HTML, modo `standalone` y PNG de 192×192 y 512×512 de ambos builds. Instalación nativa en Android pendiente.
- Chrome a 320 px y 1440 px, inspección visual clara y oscura sin desbordamiento horizontal. Verificados salto al contenido, foco visible, activación con Enter y Espacio, selector de variantes y tamaños, desactivación, ejemplo de código y navegación interna. En los pares comprobados, contraste mínimo de texto 5,54:1 claro y 7,15:1 oscuro, y de foco 4,48:1 claro y 8,68:1 oscuro.
- Alcance de publicación: rama `int`. El alojamiento del catálogo sigue pendiente de decisión.
