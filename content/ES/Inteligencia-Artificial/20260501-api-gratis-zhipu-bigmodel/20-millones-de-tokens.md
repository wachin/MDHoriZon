---
description: "Cómo obtener una API gratuita de Zhipu AI (BigModel) con 20 millones de tokens desde Latinoamérica, usando Linux, Chrome y ChatGPT."
tags:
  - zhipu ai
  - bigmodel
  - api
  - inteligencia artificial
  - tokens
alternate: EN/Artificial-Intelligence/20260501-api-gratis-zhipu-bigmodel/free-zhipu-ai-bigmodel-api-20-million-tokens
---
# Cómo conseguí una API China Gratis de Zhipu AI (BigModel) con 20 millones de tokens, desde América Latina

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2026/05/como-consegui-una-api-gratis-de-zhipu-ai-dede-bigmodel.html

---

![](images/image_001.webp)

# Cómo Conseguí una API Gratis de Zhipu AI (BigModel) Desde América Latina Usando Linux y ChatGPT

Antes de que siga leyendo, para obtener los 20 millones de Tokens hay que tener instalado WeChat para escanear la cuenta oficial de Zhipu Enterprise

Yo vivo en Ecuador y hace poco descubrí que la empresa china **Zhipu AI** ofrece acceso gratuito a su plataforma de inteligencia artificial llamada **BigModel**, y logré obtener una API funcional

La verdad es que el proceso no fue nada sencillo, principalmente porque la página está en chino y utiliza CAPTCHAs con caracteres chinos. Pero después de varios intentos lo logré, y aquí quiero compartir todo el proceso para ayudar a otros desarrolladores de software libre y usuarios Linux.

* * *

# ¿Qué es Zhipu AI?

<https://open.bigmodel.cn/>

Zhipu AI es una empresa china de inteligencia artificial que ofrece modelos similares a ChatGPT mediante APIs.

La plataforma permite:

  * Crear agentes IA
  * Usar APIs de modelos de lenguaje
  * Automatizar tareas
  * Integrar IA en programas
  * Experimentar gratuitamente con herramientas de IA
* * *

# Requisitos

Antes de comenzar necesitas:

  * Google Chrome (desde Android, PC).- Debido a que traduce automáticamente los textos y la pagina sigue funcionando bien
  * Un número de teléfono real
  * Paciencia 😅
  * Una IA que pueda ayudarte a resolver CAPTCHAs chinos (yo usé ChatGPT)

**Nota**: Yo me registré desde el celular (Android Galaxy J5) y usando el Navegador Google Chrome y ChatGPT.

* * *

# Paso 1 — Entrar a la Página

Abre:

**Open BigModel (Zhipu AI)**  
<https://open.bigmodel.cn/>

Debes usar **Google Chrome**

* * *

# Paso 2 — Registrarse

En la página:

  1. Da clic en las **tres rayitas** del menú.
  2. Busca abajo la opción:

     * **“Iniciar sesión / Registrarse”**
* * *

# Paso 3 — Poner el Número de Teléfono

Aquí debes:

  * Elegir el código del país.
  * En mi caso:
    * Ecuador → **+593**
  * Luego escribir el número celular.
* * *

# El Problema Más Difícil: El CAPTCHA Chino

Aquí fue donde más sufrí 😅

El sistema muestra imágenes con caracteres chinos y te pide hacer clic en ellos en cierto orden.

Por ejemplo, puede aparecer algo como:

> “Por favor, haga clic en Chang Checai en secuencia”

Y aparecen caracteres chinos sobre una imagen:

![](images/image_002.webp)

* * *

# Cómo Logré Resolverlo

Lo que hice fue:

  1. Tomar una captura de pantalla.
  2. Subirla a ChatGPT (depende de la herramienta que use, se puede también copiar desde la herramienta y pegar directamente a ChatGPT).
  3. Yo le pregunté lo siguiente:

“Este es un chapta con caracteres chinos, analízalos bien, y dime cual es el orden en que debo dar clic”

Y ChatGPT me respondía algo así:

“Debes hacer clic en estos caracteres chinos en este orden:

常 → el carácter de arriba al centro 才 → el carácter grande del centro-izquierda 激 → el carácter de arriba a la izquierda

Y así pude resolver el CAPTCHA.”

* * *

# Importante: A Veces No Funciona

Algo curioso:

  * El primer día lo intenté de noche desde Ecuador y no funcionó.
  * Al día siguiente lo intenté durante el día y sí funcionó.

No sé si el sistema tiene problemas temporales o restricciones regionales, pero vale la pena insistir.

* * *

# Paso 4 — Verificación Deslizante

Después del CAPTCHA aparece una ventanita donde debes:

  * Mover una pieza deslizante (slider captcha)

Cuando la pases correctamente:

  * El sistema enviará un código SMS a tu celular.
* * *

# Paso 5 — Verificar el Código SMS

Cuando llegue el código:

  1. Escríbelo.
  2. Continúa el proceso.

Y listo, ya tendrás tu cuenta

![](images/image_003.webp)

como ven en la imagen allí dice:

"Agrega nuestra cuenta de WeChat para recibir +20 millones de tokens."  

hay que instalar en el celular a WeChat y registrarse y hacer eso para que regalen 20 millones de tokens por ser nuevo usuario

* * *

# Paso 6 — Buscar la Sección de APIs

Yo encontré ayuda aquí:

**Ayuda oficial de BigModel**  
<https://docs.bigmodel.cn/cn/faq/batch-api-issues>

Luego encontré la sección de agentes IA:

**Marketplace de Agentes BigModel**  
<https://open.bigmodel.cn/console/marketplace/index/agent>

Y desde allí llegué al panel para generar la API:

**Panel de API Keys de Zhipu AI**  
<https://open.bigmodel.cn/apikey/platform>

* * *

# Paso 7 — Generar la API

En esa página:

  1. Genera una nueva API Key.
  2. Cópiala.
  3. Guárdala en un lugar seguro.

Por ejemplo:

  * KeePassXC
  * Bitwarden
  * Un archivo cifrado
  * Variables de entorno en Linux
  * Otro
* * *

# Verificación Opcional de Identidad

Existe una opción para verificar identidad usando documentos oficiales.

Página:

**Verificación de identidad BigModel**  
<https://open.bigmodel.cn/usercenter/settings/auth>

Según la documentación, esto puede habilitar funciones adicionales como:

  * APIs Batch
  * Límites mayores
  * Más capacidades

**Nota**: Pero esto no lo he hecho yo.

* * *

# Mi Opinión

Sinceramente fue complicado por:

  * El idioma chino
  * Los CAPTCHAs
  * La falta de documentación en español

Pero sí se puede lograr

Lo más curioso fue usar inteligencia artificial para poder registrarme en otra inteligencia artificial 😄

* * *

# Enlaces Útiles

  * [BigModel / Zhipu AI](https://open.bigmodel.cn/)
  * [Ayuda oficial BigModel](https://docs.bigmodel.cn/cn/faq/batch-api-issues)
  * [Marketplace de agentes IA](https://open.bigmodel.cn/console/marketplace/index/agent)
  * [Generar API Key](https://open.bigmodel.cn/apikey/platform)
  * [Verificación de identidad](https://open.bigmodel.cn/usercenter/settings/auth)
