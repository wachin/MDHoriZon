# Privacidad y cookies

MDHoriZon es un sitio de guías y manuales de Software Libre, de código abierto (GPL-3.0). Esta página explica qué se guarda en tu navegador, qué servicios de terceros intervienen cuando usas el sitio y cómo eliges.

## Tu elección

En tu primera visita —y de nuevo a los seis meses o cuando cambie esta política— un panel te pide **Aceptar todo**, **Rechazar todo** o **Configurar** tus preferencias. Puedes volver a abrirlo cuando quieras con **Configurar cookies** en el pie de página de todas las páginas.

- El **almacenamiento necesario** (el propio del sitio, listado abajo) está siempre activo: sin él la web no puede recordar tu tema, tu progreso de lectura ni las páginas que guardas para leer sin conexión.
- La **publicidad (Google AdSense)** y los **comentarios (Disqus)** son servicios de terceros que pueden instalar cookies y tratar datos. Solo se cargan **si los permites**: no se pide nada a Google ni a Disqus antes de que elijas.
- **Rechazar todo** es igual de fácil que **Aceptar todo**, y puedes permitir un servicio sin el otro.
- Puedes cambiar o retirar tu elección en cualquier momento. Al retirar un servicio la página se recarga para que sus scripts dejen de cargarse. Las cookies que un tercero ya instaló no son nuestras y este sitio no puede borrarlas: elimínalas en tu navegador o deja que caduquen (enlaces abajo).
- Tu decisión se guarda en tu navegador (`mdhorizon:consent`) con su fecha y la versión de esta política. No guardamos copia en ningún servidor. Se respeta durante seis meses y después se te vuelve a preguntar.
- Si rechazas, la web funciona con normalidad: no hay anuncios y la sección de comentarios muestra un botón **Cargar comentarios** por si luego quieres permitirlos. GitHub Pages y el almacenamiento propio del sitio no dependen de esta elección.

## Cookies y almacenamiento: la lista completa

### Almacenamiento propio (necesario, siempre activo)

MDHoriZon **no pone cookies propias**: ni de analítica, ni de publicidad, ni de idioma. El idioma lo decide la dirección (`…/es/` o `…/en/`). Usa estas entradas del navegador:

| Nombre                | Dónde                          | Para qué                                                                                 | Duración                                       |
| --------------------- | ------------------------------ | ---------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `mdhorizon:theme`     | localStorage                   | recuerda si elegiste el tema claro o el oscuro                                           | hasta que lo borres                            |
| `mdhorizon:reading`   | localStorage                   | entradas leídas recientemente, posición de lectura y marcadores                          | hasta que lo borres                            |
| `mdhorizon:consent`   | localStorage                   | tus decisiones de cookies (anuncios/comentarios), la versión de esta política y la fecha | seis meses; después se te vuelve a preguntar   |
| `mdhorizon-shell-*`   | Cache Storage (service worker) | la aplicación, páginas, imágenes y estilos, para que el sitio funcione sin conexión      | hasta que el navegador lo reemplace o lo borre |
| `mdhorizon-runtime-*` | Cache Storage (service worker) | páginas y recursos que visitas, para leer sin conexión                                   | hasta que el navegador lo reemplace o lo borre |

### Publicidad — Google AdSense (solo si permites la publicidad)

Cuando permites la publicidad, el sitio carga el script de AdSense de Google; Google puede entonces instalar estas cookies y entradas de almacenamiento. Los nombres, dominios y duraciones son los que el sitio observó en el sitio publicado el 29 de diciembre de 2026:

| Nombre              | Dominio            | Para qué                                                      | Duración            |
| ------------------- | ------------------ | ------------------------------------------------------------- | ------------------- |
| `FCCDCF`            | `wachin.github.io` | señal de consentimiento/medición de Google para su publicidad | hasta 390 días      |
| `FCNEC`             | `wachin.github.io` | señal de consentimiento/medición de Google para su publicidad | hasta 365 días      |
| `test_cookie`       | `.doubleclick.net` | comprueba si el navegador acepta cookies                      | hasta 15 minutos    |
| `IDE`               | `.doubleclick.net` | personalización y medición de anuncios                        | hasta 400 días      |
| `google_ama_config` | localStorage       | configuración de AdSense                                      | hasta que lo borres |

Google puede instalar otras cookies según tu región y tu configuración; consulta la [Política de Privacidad de Google](https://policies.google.com/privacy), [cómo usa Google las cookies](https://policies.google.com/technologies/cookies) y la [Configuración de anuncios](https://adssettings.google.com) (allí puedes desactivar la publicidad personalizada). En el EEE y el Reino Unido, Google puede mostrarte su propio mensaje de consentimiento (Funding Choices) para sus socios publicitarios; el panel del sitio es la primera puerta y el mensaje de Google es adicional.

### Comentarios — Disqus y sus socios publicitarios (solo si permites los comentarios)

Cuando permites los comentarios, las entradas cargan Disqus. Disqus instala cookies propias y de sus socios de publicidad y medición. El sitio observó estas el 29 de diciembre de 2026:

| Proveedor (dominio)                          | Cookies o almacenamiento                                                    | Para qué                                            | Duración             |
| -------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------- | -------------------- |
| Disqus (`disqus.com`, `wachin.github.io`)    | `dsq__u`, `dsq__s`, `__jid`, `disqus_unique`                                | comentarios, sesión de acceso y preferencias        | de sesión a 365 días |
| LiveIntent (`liadm.com`, `wachin.github.io`) | `_li_dcdm_c`, `_lc2_fpi`, `_lc2_fpi_js`, `lidid`, `_li_duid` (localStorage) | medición publicitaria y sincronización de identidad | de sesión a 400 días |
| Pippio (`pippio.com`)                        | `did`, `didts`, `nnls`, `pxrc`                                              | medición publicitaria y sincronización de identidad | de 60 a 365 días     |
| OpenX (`openx.net`)                          | `i`                                                                         | publicidad                                          | hasta 365 días       |
| Rezync (`rezync.com`, `live.rezync.com`)     | `zync-uuid`, `sd-session-id`                                                | sincronización de identidad publicitaria            | hasta 390 días       |
| Rocket Fuel (`rfihub.com`)                   | `eud`, `euds`, `rud`, `ruds`                                                | segmentación y medición publicitaria                | de sesión a 390 días |
| `rlcdn.com`                                  | `pxrc`, `rlas3`                                                             | segmentación y medición publicitaria                | de 60 a 365 días     |
| TapAd (`tapad.com`)                          | `TapAd_3WAY_SYNCS`, `TapAd_DID`, `TapAd_TS`                                 | publicidad entre dispositivos                       | hasta 60 días        |
| Narrative (`narrative.io`)                   | `io.narrative.guid.v2`                                                      | datos publicitarios                                 | hasta 400 días       |

Disqus y sus socios pueden instalar otras cookies según tu país y tu configuración, y cambian con el tiempo; la tabla es una instantánea de lo observado. Estas cookies no las instala MDHoriZon. Consulta la [Política de Privacidad de Disqus](https://disqus.com/privacy-policy/) y su [información sobre cookies](https://help.disqus.com/en/articles/1717103-disqus-privacy-policy) para más detalles y opciones de baja.

### YouTube (solo si pulsas «play»)

Los videos se muestran como una imagen con un botón de reproducción; el reproductor solo se carga al pulsar «play», desde `youtube-nocookie.com`. En ese momento YouTube y Google pueden instalar cookies (por ejemplo `VISITOR_INFO1_LIVE`, `YSC`, `PREF` o `GPS`) y tratar datos; su duración sigue la [política de cookies de Google](https://policies.google.com/technologies/cookies). Reproducir un video es decisión tuya.

### Alojamiento y enlaces a otros sitios

- **GitHub Pages** aloja el sitio; GitHub recibe tu dirección IP y datos técnicos de la petición para servir las páginas y proteger el servicio. GitHub Pages no instala cookies para este sitio.
- Los **enlaces externos** (X, Facebook, Instagram, YouTube, GitHub, correo) solo se contactan si haces clic; a partir de ahí se aplican sus propias políticas.

## Lo que no hacemos

No usamos herramientas de analítica propias, ni publicidad propia, ni rastreo propio entre sitios, y no vendemos datos. No creamos perfiles sobre ti. Los servicios de terceros nombrados arriba pueden medir sus propios anuncios o comentarios cuando los permites.

## Bases jurídicas

- **Almacenamiento propio necesario** y registro del consentimiento: estrictamente necesario para prestar el servicio que pides (Directiva ePrivacy, art. 5(3)(b); RGPD, art. 6(1)(b) y (f) según corresponda).
- **Publicidad, comentarios y reproducción de YouTube**: tu consentimiento (Directiva ePrivacy, art. 5(3); RGPD, art. 6(1)(a)). Puedes retirarlo en cualquier momento; retirarlo no afecta al tratamiento anterior.
- **Alojamiento y seguridad** (GitHub Pages): interés legítimo en servir y proteger el sitio (RGPD, art. 6(1)(f)).

## Cómo retirar el consentimiento o borrar los datos

- Usa **Configurar cookies** en el pie: desmarca el servicio y guarda; la página se recarga y deja de cargarlo.
- Borra los datos de este sitio en tu navegador (cookies, almacenamiento local, caché). Eso elimina también las cookies de terceros guardadas en el dominio del sitio y las entradas `mdhorizon:*`.
- Para publicidad y comentarios, usa los enlaces de arriba ([Configuración de anuncios de Google](https://adssettings.google.com), [privacidad de Disqus](https://disqus.com/privacy-policy/)) para gestionar los datos de esos proveedores.
- Para las cookies de sus propios dominios (por ejemplo `.doubleclick.net` o `.disqus.com`), usa los controles de cookies de tu navegador o las herramientas de los proveedores; este sitio no puede leerlas ni borrarlas.

## Tus derechos

Puedes solicitar el acceso, la rectificación, la supresión, la limitación, la oposición o la portabilidad de tus datos, y retirar tu consentimiento en cualquier momento, escribiendo a [linuxfrontier@proton.me](mailto:linuxfrontier@proton.me). También puedes reclamar ante la autoridad de protección de datos de tu país. Retirar el consentimiento no afecta al tratamiento anterior; algunos datos (por ejemplo el almacenamiento propio del sitio o las cookies que ya instalaron terceros) solo están en tu navegador y puedes borrarlos ahí.

## Contacto

Responsable del tratamiento y contacto: Washington Indacochea Delgado — [linuxfrontier@proton.me](mailto:linuxfrontier@proton.me). El código fuente está en [GitHub](https://github.com/wachin/MDHoriZon), con licencia GPL-3.0.

_Última actualización: 29 de diciembre de 2026._
