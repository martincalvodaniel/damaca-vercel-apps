# Damaca Digest

Biblioteca privada de lecturas con Next.js 16, React 19 y TypeScript. La aplicación incluye captura de artículos por MCP, búsqueda y filtros, edición de fichas y un vocabulario privado de topics. La evolución de la captura MCP y la biblioteca está documentada en el [histórico de iteraciones](plan/iterations.md). Incluye acceso con Google mediante Better Auth, administradores definidos por entorno y usuarios autorizados en MongoDB, rutas protegidas, una capa MongoDB con conexión compartida y el workflow de desarrollo del monorepo.

## Qué incluye realmente

- App Router con Server Components; `src/app/**` contiene las entradas de rutas y layouts.
- Better Auth persiste identidades, sesiones y el estado OAuth en MongoDB. El identificador persistido se usa en la biblioteca web y en MCP. La aplicación comprueba los permisos actuales en cada operación.
- Autorización en el layout protegido mediante `requireAuthorizedSession()`. El proxy comprueba la presencia de una cookie como optimización de redirección; no sustituye la autorización de cada operación.
- Driver nativo MongoDB, conexión compartida, registro central de colecciones e índices. La colección `user_access` registra los usuarios normales autorizados y tiene un índice único por correo normalizado.
- Tailwind CSS 4, Biome, pruebas con Bun y comprobación de TypeScript. SWR y Zod están instalados para las funcionalidades que los requieran.
- Pantallas de acceso, biblioteca reciente y ficha de artículo. El roadmap recoge búsqueda, edición y topics.

Las versiones exactas están en `package.json` y `bun.lock`. Bun es el gestor de paquetes de este repositorio; mantener un único lockfile evita instalaciones divergentes.

## Configuración de Vercel

[vercel.ts](vercel.ts) contiene la configuración solicitada: región `cdg1` y una regla que deniega las peticiones cuando `x-vercel-ip-country` no coincide con `ES`, incluida su ausencia. MCP, tokens, JWKS y los dos documentos de descubrimiento tienen excepciones de ruta exacta. Usa `@vercel/config` con versión exacta en el lockfile Bun. El formato se describe en la [documentación oficial](https://vercel.com/docs/project-configuration/vercel-ts).

La regla corresponde al despliegue en Vercel; no se aplica al servidor local de Next. Añadir este archivo no crea un proyecto, conecta el repositorio ni ejecuta un despliegue. La comprobación efectiva del filtro geográfico queda para un despliegue autorizado en Vercel.

## Iconos

Regenera el favicon y los iconos de instalación desde la raíz con `bun run icons:generate damaca-digest`. El [PNG de 512 px](public/icons/icon-512.png) está listo para usar como avatar del proyecto en Vercel.

## Arranque local

Requisitos: Bun, Node.js (24 en CI) y credenciales OAuth de Google. MongoDB debe estar accesible antes de iniciar sesión, porque Better Auth persiste el estado de OAuth en la base.

```bash
bun install --frozen-lockfile
cp .env.example .env.local
openssl rand -base64 32
```

Completa `.env.local` con valores propios de esta aplicación:

| Variable                                    | Uso                                                                                                                                     |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Credenciales de un cliente OAuth de tipo web.                                                                                           |
| `BETTER_AUTH_SECRET`                        | Secreto independiente por aplicación, generado con el comando anterior.                                                                 |
| `BETTER_AUTH_URL`                           | Origen de la aplicación; en local, `http://localhost:3009`.                                                                             |
| `ALLOWED_EMAILS`                            | Correos de administradores, separados por comas. Los usuarios normales se gestionan en `/admin`; no reciben permisos de administración. |
| `MONGODB_URI`                               | URI de MongoDB para permisos de usuarios y demás datos de la aplicación.                                                                |
| `MONGODB_DB`                                | Base independiente por aplicación y entorno; valor de ejemplo: `damaca-digest`.                                                         |

Si usas MongoDB local y el puerto 27017 está libre, puedes crear una instancia persistente que escuche solo en loopback:

```bash
docker run -d --name damaca-digest-mongo \
  -p 127.0.0.1:27017:27017 \
  -v damaca-digest-mongo-data:/data/db mongo:8 --replSet digest --bind_ip_all
docker exec damaca-digest-mongo mongosh --eval 'rs.initiate({_id:"digest",members:[{_id:0,host:"localhost:27017"}]})'
```

Usa `MONGODB_URI=mongodb://127.0.0.1:27017/?directConnection=true`. En sesiones posteriores arranca la instancia con `docker start damaca-digest-mongo` si está detenida. Un `MongoServerSelectionError` seguido de un 503 de inicio de sesión indica que el servidor no pudo seleccionar un servidor MongoDB antes de iniciar OAuth.

Configura en Google el origen `http://localhost:3009` y la URI de retorno `http://localhost:3009/api/auth/callback/google`. Añade los orígenes y retornos correspondientes cuando despliegues y configura los usuarios de prueba si la pantalla de consentimiento lo requiere.

```bash
bun run dev --filter=@damaca/damaca-digest
```

Ejecuta el comando desde la raíz del monorepo. El script de Digest arranca Next.js con Node para que Turbopack resuelva los módulos externos de servidor. Bun gestiona el workspace y ejecuta las pruebas.

Abre [localhost:3009](http://localhost:3009). La ruta `/` requiere sesión y redirige a `/auth/signin`. Las variables de autenticación se leen al cargar su configuración: deben estar disponibles también durante la compilación. Los archivos `.env.local` y demás credenciales quedan fuera de Git; `.env.example` contiene únicamente ejemplos públicos.

## Navegación y ajustes

Las rutas autorizadas comparten una barra inferior en móvil y superior desde 768px. Los destinos son **Home** (`/`), con icono de casa, y **Settings** (`/settings`), con la foto del perfil de Google y estado activo accesible. Si falta la imagen o no carga, se muestran las iniciales como respaldo. Los destinos se definen una sola vez en `src/config/navigation.ts`. La barra móvil respeta el área segura y el contenido reserva espacio para no quedar cubierto.

Ajustes muestra el nombre, correo y rol de la sesión verificada y autorizada. Incluye cambio de cuenta y, para administradores, enlace a la gestión del sitio. La ruta mantiene las comprobaciones de autorización en servidor.

El selector **Theme** ofrece Sistema, Claro y Oscuro. La preferencia se guarda en este navegador, no en MongoDB ni en la cuenta, con la clave `webapp:theme:v1`. Se aplica antes de hidratar React y se sincroniza entre pestañas del mismo origen que tengan Ajustes abierto. Sistema sigue la preferencia del dispositivo mediante CSS; si el almacenamiento está bloqueado, el cambio sigue funcionando y se informa de que no se conservará. La clave y el evento se definen en `src/config/theme.ts`.

## Administración y acceso

`ALLOWED_EMAILS` determina exclusivamente los administradores. Estos pueden entrar en `/admin` desde el enlace del inicio y conceder o revocar acceso a otros correos de Google. Los usuarios normales se guardan en `user_access`, no pueden administrar el sitio y no pueden promoverse mediante campos enviados por el navegador.

Una cuenta de Google verificada sin permiso se dirige a `/auth/access`, donde puede pulsar **Request access**, consultar si está pendiente o rechazada y cambiar de cuenta. Identificarse con Google no concede acceso al producto. La solicitud usa exclusivamente el correo de la sesión; nunca un correo enviado por el navegador. No se envía un email: la solicitud se guarda en MongoDB y aparece en **Pending requests** dentro de `/admin`.

Los administradores pueden **Approve** (concede acceso normal) o **Reject** (no concede acceso). La decisión solo afecta a la versión pendiente revisada; una pestaña antigua no puede aceptar una nueva solicitud creada después de un rechazo. Los envíos repetidos mientras está pendiente no crean duplicados. Tras un rechazo, la cuenta puede volver a solicitarlo; tras una aceptación, puede usar **Check access** sin repetir el login.

Los correos se recortan y convierten a minúsculas; las altas repetidas son idempotentes. La lista se pagina de 50 en 50. Los administradores no se modifican desde esta lista: se gestionan cambiando `ALLOWED_EMAILS` en el entorno y reiniciando/desplegando la aplicación según el hosting.

La sesión debe pertenecer a un correo verificado por el proveedor. Cada petición protegida consulta el permiso actual del usuario normal; la revocación afecta al siguiente acceso al servidor aunque conserve cookies válidas. No borra la identidad de Google, cierra las cookies en otros dispositivos ni interrumpe una petición ya en curso. El contenido ya mostrado en una pestaña puede seguir visible hasta navegar o recargar.

Una lista vacía de administradores impide administrar, aunque los usuarios previamente autorizados en MongoDB conservan su acceso normal. Los administradores se resuelven antes de consultar MongoDB; la pantalla de gestión y los usuarios normales sí dependen de la base de datos. Una incidencia de MongoDB no concede acceso por defecto.

## Organización

```text
plan/                  Objetivo, decisiones, iteraciones y evidencias
src/app/               Páginas, layouts y route handlers
src/features/          Componentes, hooks y acciones por dominio
src/components/        Componentes genéricos reutilizables
src/config/            Acceso a variables de entorno
src/lib/auth/          Configuración, cliente y autorización
src/lib/db/            Conexión, colecciones e índices de MongoDB
scripts/               Operaciones explícitas de mantenimiento
test/                  Preparación del entorno de pruebas
```

Crea `src/schemas/` y `src/types/` cuando sean necesarios; deben ser importables desde cliente y servidor. El soporte PDF es una extensión futura, no una dependencia instalada.

## Validación y mantenimiento

```bash
bun run lint
bun run type-check
bun run test
bun run build
```

`bun run test` sustituye el marcador `server-only` únicamente en el entorno de pruebas; no verifica por sí solo las fronteras de Next. La compilación comprueba esas fronteras y descarga las fuentes Geist de Google si no están disponibles en caché. La suite habitual es unitaria. Las comprobaciones opt-in de Mongo y del Next compilado se describen a continuación; no acreditan un login real con Google.

```bash
bun run db:ensure-indexes
```

Este comando conecta a la base configurada y aplica los índices registrados. `getDatabase()` también los aplica en el primer acceso de cada proceso. Revisa siempre el entorno de destino; se registran `email_unique` sobre `user_access.email` y `status_asc_email_asc` para paginar solicitudes pendientes, sin migraciones destructivas automáticas. El comando usa la condición `react-server` para ejecutar módulos protegidos con `server-only` fuera de Next.

Otros comandos: `bun run lint:fix`, `bun run format`, `bun run test:watch` y `bun run knip` (análisis auxiliar de código sin uso).

## Pruebas de acceso con recursos aislados

- `src/lib/db/user-access.integration.ts`: ejecutar explícitamente con `bun --no-env-file --conditions=react-server src/lib/db/user-access.integration.ts`, proporcionando `MONGODB_URI` de un MongoDB desechable en `127.0.0.1:<puerto>` y `MONGODB_DB=template_access_test_<identificador>`. Comprueba concurrencia, reconexión, revocación, solicitudes idempotentes, decisiones atómicas/obsoletas, compatibilidad con permisos anteriores, paginación e índices. Usa una base nueva por ejecución y elimina únicamente los recursos de prueba al terminar.
- `test/access-http.ts`: ejecutar con `bun --no-env-file --conditions=react-server test/access-http.ts` contra un `next start` compilado y aislado. Ambos procesos deben compartir las variables de prueba: base/origen loopback, secreto aleatorio exclusivo, credenciales Google ficticias y `ALLOWED_EMAILS=admin@example.com`. Crea sesiones persistidas y cookies firmadas de prueba y verifica rutas, solicitudes propias, rechazo/reenvío, aprobación y Server Actions reales sin llamar a Google. Nunca ejecutarlo contra una aplicación o base de usuario.

Las dos entradas rechazan destinos que no cumplan sus guardias de aislamiento y no forman parte de `bun run test`. Se necesita aportar las variables al proceso explícitamente: `--no-env-file` evita cargar credenciales locales. Estas pruebas no hacen limpieza destructiva automática; elimina el contenedor o base desechable que hayas creado.

## Captura con ChatGPT

En cada entorno autorizado, configura `CHATGPT_CLIENT_ID`, `CHATGPT_CLIENT_SECRET` y `CHATGPT_REDIRECT_URI` con un cliente estático y la URL de retorno HTTPS que indique ChatGPT. Configura el MCP privado con OAuth en `/api/integrations/mcp` y usa las credenciales de ese entorno. La cuenta de Google debe tener acceso vigente a Digest. Para comprobar el flujo, pide guardar una fuente pública y verifica el contenido, el nivel de acceso y la ficha que devuelve `save_article`.

Antes de guardar, ChatGPT busca en `list_topics` los temas candidatos y reutiliza nombres y alias del catálogo. Si el contenido disponible no permite proponer un tema, pide al usuario que indique uno, espera su respuesta y consulta el catálogo. `save_article` requiere al menos un tema, resuelve nombres y alias dentro de la biblioteca y devuelve los temas que quedaron asignados. Refresca el conector en ChatGPT para que descubra el contrato actualizado.

Al recapturar una ficha antigua sin temas, se pueden completar aunque el nivel de acceso siga igual. Una recaptura conserva los temas ya asignados y las ediciones. Si el usuario los retiró expresamente, ChatGPT pide autorización antes de volver a asignarlos. En la web, **Topics** permite renombrar, añadir alias y fusionar equivalencias. **Edit article** permite cambiar los temas de la ficha.

Para buscar por texto y filtros desde ChatGPT, habilita `search_articles` y `get_article`. Usa `find_related_articles` para buscar lecturas con temas en común a partir de un ID. Esas herramientas necesitan el scope `articles:read`. Después de desplegarlas, actualiza el conector y concede el nuevo permiso. Mantén `articles:write` para capturar y listar los topics de la captura. Las respuestas de las herramientas de lectura excluyen las notas personales. `get_reading_digest` agrupa las capturas de un intervalo inclusivo por fecha UTC y devuelve hasta 20 registros por página.

Las asignaciones de topics y el borrado de topics vacíos usan transacciones MongoDB y requieren un replica set. Las pruebas HTTP usan un replica set desechable en loopback, credenciales ficticias y sesiones de prueba. Ejecutar desde la raíz con `bash apps/damaca-digest/test/run-topic-replica-http.sh`. El runner compila Next, comprueba OAuth/MCP y el control de acceso web y elimina el contenedor al terminar. La prueba de Google y ChatGPT reales requiere un entorno HTTPS autorizado.

## Relacionados y descargas

La ficha muestra hasta tres lecturas recientes con topics en común. **Download Markdown** y **Download JSON** exportan la ficha y sus notas personales mediante una descarga autenticada. En **Settings → Export library** se pueden descargar todos los artículos y notas de la cuenta en cualquiera de los dos formatos.

## Compartir un enlace desde Android

Instala Damaca Digest desde Chrome. En la app de origen, abre **Compartir** y selecciona **Damaca Digest**. La página **Capture a link** prepara un prompt con el enlace. Pulsa **Copy prompt** para pegarlo en una sesión de ChatGPT que ya tengas abierta. Selecciona **@damaca-digest-int** para `int` o **@damaca-digest** para producción y confirma el envío. **Copy prompt and open ChatGPT** y **Open ChatGPT** intentan abrir la app en Android y iOS y recurren a la web si el enlace no lo gestiona la app. También puedes abrir **Capture link** desde la biblioteca y pegar una URL. La recepción prepara el prompt y deja el guardado para el flujo OAuth/MCP habitual. [Web Share Target en Chrome](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target).

La documentación de OpenAI describe la selección del conector con `@` en el compositor. No encontramos una API documentada para preseleccionar un MCP privado de ChatGPT a partir de un intent de Android o un enlace externo, ni para enviar automáticamente ese mensaje. La captura usa el portapapeles y abre ChatGPT con un intent en Chrome para Android o un enlace universal en iOS. Si el navegador impide copiar, el prompt sigue seleccionable. [Conectar y usar un servidor MCP en ChatGPT](https://developers.openai.com/api/docs/guides/custom-mcp-server).

### Comprobación en un dispositivo

Tras publicar los cambios, instala Digest desde Chrome en Android y comparte una fuente pública desde Chrome y desde otra app. Comprueba que **Damaca Digest** aparece en el menú de compartir y que el prompt conserva el enlace esperado. Completa el envío con el complemento del entorno en ChatGPT y abre la ficha que devuelve. Repite el enlace con un parámetro de tracking y confirma que devuelve el mismo `articleId`. La revisión a 320 px y la inspección de manifiestos se hicieron en local. Esta comprobación requiere el registro real de la PWA en Android y el conector del entorno donde se publique.

## Trabajar con agentes

Empieza por [AGENTS.md](AGENTS.md) y el [workflow común](../../plan/workflow.md). Consulta el [plan de producto](plan/master.md) cuando el cambio afecte a su alcance o decisiones. `CLAUDE.md` remite a las mismas reglas.

Consulta el [flujo agéntico común](../../plan/workflow.md) para delegación, capacidad, cierre y publicación.

### Compatibilidad del registro de acceso

`user_access` mantiene un único documento por correo normalizado. Los permisos anteriores sin `status` se consideran aprobados. Los nuevos estados son `pending`, `rejected` y `approved`; únicamente `approved` concede acceso normal. Las solicitudes añaden `requestId` (UUID), `requestedAt` y, al resolverse, `resolvedAt`. La aceptación cambia el estado en una única escritura condicional: no necesita transacciones multirregistro ni una réplica MongoDB. Revocar elimina el permiso y una posterior solicitud obtiene otra identidad, por lo que las decisiones antiguas no se reaplican.

La [política de capacidad común](../../plan/workflow.md#capacidad-de-codex) rige las dos ventanas de 5h y 7d en este repositorio.

### Recuperación de fuentes por MCP

Si la lectura web de ChatGPT falla o es parcial, `fetch_article({ url })` puede buscar el cuerpo editorial mediante HTTP directo, Jina Reader y Firecrawl, en ese orden. Usa `articles:write`, como la captura, y consume una cuota independiente de cinco recuperaciones por usuario y minuto, con una recuperación simultánea por usuario. El cuerpo Markdown solo se devuelve en la respuesta MCP. El cliente puede adjuntar el diagnóstico a `save_article` cuando el usuario pida guardar. Recapturar con el mismo nivel de acceso o uno inferior conserva la ficha anterior.

- Los tres flags `ARTICLE_FETCH_{DIRECT,JINA,FIRECRAWL}_ENABLED` vienen desactivados. Para una prueba en `int`, activar Directo y Jina y configurar `ARTICLE_FETCH_PROVIDER_HOSTS=www.xda-developers.com`. Añadir otros hosts exactos solo para muestras públicas aprobadas. La configuración se aplica al desplegar ese entorno.
- `ARTICLE_FETCH_EXTERNAL_CONFIRMATION_ENABLED` viene desactivado. En Preview, limitar el valor `true` a la rama `int` y redesplegar. Si falta el host en la lista y se cumplen las demás comprobaciones, `fetch_article` ofrece la URL y los proveedores habilitados. ChatGPT pide confirmación explícita en el chat y repite la llamada con `externalFallbackToken` solo tras un sí. El permiso dura diez minutos, sirve para esa URL y se consume una vez. Digest depende del cliente para comprobar la respuesta del usuario. Validar una aceptación y un rechazo tras refrescar el conector; para desactivar el piloto, revertir el flag y redesplegar.
- Jina acepta una clave opcional en `JINA_API_KEY`. Firecrawl requiere flag y `FIRECRAWL_API_KEY`; reserva hasta diez peticiones por día UTC y base del entorno, incluso cuando el proveedor agota el tiempo. `ARTICLE_FETCH_FIRECRAWL_DAILY_LIMIT` admite un límite entre 1 y 10. La separación de cuotas depende de que `int` y producción utilicen bases distintas.
- Los proveedores externos reciben una URL HTTPS aprobada sin query ni fragmento. Cada proveedor realiza la petición y puede resolver y seguir redirecciones por su cuenta. Digest comprueba la URL reportada antes de aceptar el cuerpo. Revisar los términos y la retención antes de ampliar el piloto. `storeInCache: false` controla la caché de extracción de Firecrawl. [Jina y Elastic](https://jina.ai/legal/) · [API de Firecrawl](https://docs.firecrawl.dev/api-reference/endpoint/scrape).
- En enlaces de YouTube Shorts, Digest quita los parámetros de compartición `is` y `si` de la URL canónica y de la URL que puede enviar a Jina o Firecrawl. La ficha conserva el enlace original. Al recapturar una ficha antigua, se actualiza su URL canónica en la misma ficha y se conservan sus ediciones. Una consulta que siga presente tras normalizar impide el envío externo.
- Los límites de tiempo son 30 s por recuperación y 5, 10 y 15 s por intento. Se pueden reducir con los valores de `.env.example`. La ruta pide 45 s en Vercel. Si ChatGPT corta antes, reducir los presupuestos en el entorno de prueba. Para desactivar un proveedor, cambiar su flag y redesplegar ese entorno. [Duración de funciones de Vercel](https://vercel.com/docs/functions/configuring-functions/duration).
- Refrescar primero `damaca-digest-int` en ChatGPT para descubrir la herramienta. Probar una consulta sin guardar y después una recaptura explícita. Comparar XDA, Substack público, una fuente breve y una página dinámica. Registrar estado, proveedor, latencia y consumo sin almacenar cuerpos o URLs. Una respuesta de bloqueo puede devolver el extracto editorial visible y detiene los intentos siguientes.

La clasificación limpia controles de reproductores, avisos de interfaz y enlaces aislados antes de medir la longitud. Los títulos y menús no acreditan lectura del cuerpo. Si un proveedor solo devuelve interfaz, su intento queda como `failed/no_content` y se conserva una extracción parcial útil anterior. Esta comprobación es heurística y las pruebas del piloto siguen incluyendo la revisión del contenido real.
