# CLAUDE.md

Guía para Claude Code (claude.ai/code) al trabajar en este repositorio.

Sitio de presentación de **Luca Castelli**, desarrollador freelance en la Ciudad
de Buenos Aires. Le habla a negocios chicos —comercios de barrio, no empresas de
tecnología—, así que el texto va sin vocabulario técnico y el sitio tiene que
abrir rápido en un celular con señal mala.

Una página con anclas para presentarse, más dos aparte —la calculadora de
presupuestos y los descuentos de temporada—, en HTML, CSS y JavaScript a mano.
**Leer `PLAN.md` antes de escribir código**: ahí están las fases, lo que falta que defina Luca y
las decisiones ya cerradas.

## Cómo responderme

Dos reglas, en este orden de prioridad:

1. **Contestar todo lo que se preguntó, sin omitir nada.** Si la consigna tiene
   varias partes, cada una lleva respuesta. La única excepción es cuando hace
   falta dejar algo de lado para concentrarse en un punto puntual de la pregunta.
2. **Contestar breve y conciso.** Sin preámbulos, sin repetir la pregunta, sin
   resumir al final lo que ya se dijo. Cede sólo si la pregunta pide desarrollo
   (una explicación, un repaso largo) o si acortar chocaría con la regla 1: ante
   la duda, completo antes que corto.

## Comandos

No hay instalación, ni compilación, ni pruebas automáticas: se verifica mirando.

```bash
xdg-open index.html                             # abrir tal cual, sin servidor
python3 -m http.server 8000 --bind 127.0.0.1    # servido, en http://localhost:8000
python3 -m http.server 8000 --bind 0.0.0.0      # para abrirlo desde el celular
ip -4 addr | grep inet                          # qué dirección escribir en el celular
grep -rn "PENDIENTE" . --include='*.html' --include='*.css' --include='*.js'
```

El `grep` de pendientes tiene que dar **cero** antes de publicar.

Servido se prueba lo que con `file://` no se ve: `robots.txt`, el `404.html` y
los tipos de contenido. El carrusel se prueba **en un celular de verdad**: el
emulador del navegador no reproduce ni el enganche ni la inercia del dedo.

## Estructura

```
index.html          # la página principal: cinco secciones con anclas
presupuesto.html    # la calculadora de presupuestos
descuentos.html     # los descuentos, que se decoran según la temporada
estilos/
├── base.css        # variables, las dos paletas, tipografía, botones, foco
├── secciones.css   # barra, hero, dónde trabajo, contacto, pie
├── carrusel.css    # el carrusel de servicios
├── presupuesto.css # la calculadora, sólo en presupuesto.html
└── descuentos.css  # los colores y dibujos de las trece temporadas
scripts/
├── navegacion.js   # el menú del celular y el enlace de la sección visible
├── carrusel.js     # puntos, rotación y sus frenos
├── presupuesto.js  # el cálculo, y los precios en dólares
├── temporada.js    # qué temporada es hoy, y los trece textos
└── pie.js          # el año del pie, para que no envejezca solo
imagenes/           # favicon (también logo de la barra), retrato, imagen para
                    # compartir, y las cuatro filas de contacto en imagen
robots.txt, 404.html
```

El orden de los `<link>` en `index.html` **es** la cascada. Nada de `@import`,
que encadena pedidos en lugar de hacerlos juntos.

## Invariantes

- **Cero dependencias y cero pedidos externos.** Ninguna fuente de Google, ningún
  CDN, ninguna analítica, ningún mapa embebido. Cada tercero agrega demora, un
  punto de falla y datos del visitante que salen del sitio.
- **Sin compilación.** Se edita un archivo y se recarga. Si algún día hace falta
  un paso de construcción, es una decisión a discutir, no algo que se cuela.
- **Tiene que abrir con doble clic**, con `file://`. Por eso los scripts son
  clásicos con `defer` y **no** módulos: `type="module"` se bloquea por CORS al
  abrir un archivo local. Tampoco se usa `fetch` para cargar partes del sitio.
- **Rutas relativas, sin barra inicial.** El hosting está sin decidir y el sitio
  tiene que andar igual en la raíz de un dominio que en un subdirectorio. La
  única excepción es `404.html`: el hosting lo sirve para cualquier dirección,
  incluso `/una/carpeta/honda/`, y desde ahí una ruta relativa apunta a
  cualquier lado.
- **Las únicas direcciones absolutas** son `canonical`, `og:url`, `og:image` y,
  cuando exista, el JSON-LD. Están juntas en el bloque comentado del `<head>`,
  que es el único lugar a tocar al publicar.
- **Todos los colores salen de variables** de `base.css`. Así la paleta oscura es
  un bloque de veinte líneas y no una copia del sitio entero. La única excepción
  son los colores de las temporadas, que viven en `descuentos.css` porque sólo
  existen en esa página.
- **Los identificadores de ancla son dirección pública**: `#inicio`, `#zona`,
  `#servicios`, `#presupuesto`, `#contacto`. Renombrarlos rompe los enlaces que Luca ya
  haya mandado por WhatsApp.
- **Toda imagen lleva `width` y `height`**, aunque el CSS la redimensione: es lo
  que reserva el lugar y evita que el texto salte mientras carga.
- **La fuente de verdad del carrusel es el contenedor que se desplaza.** El
  JavaScript pregunta y pide, nunca lleva la cuenta por su lado: el dedo y la
  rueda lo mueven sin avisarle a nadie.
- **El contenido que falta se marca, no se inventa.** Ver «Contenido pendiente».

## Convenciones

- Todo en español: nombres de archivo, clases, identificadores, comentarios y
  mensajes de commit.
- Clases al estilo BEM, en español: `.tarjeta`, `.tarjeta__titulo`,
  `.boton--principal`.
- Los comentarios dicen **por qué**, no qué. Lo que hace el código ya se lee.
- Un solo `<h1>`, `<h2>` por sección, `<h3>` dentro. Sin saltos de nivel. La
  sección `#presupuesto` es la excepción: tiene dos sub-secciones, cada una con
  su `<h2>`, y por eso la sección no lleva título propio.
- `<button>` para acciones y `<a>` para ir a lugares. Nada de `div` con click.
- Los mensajes de commit empiezan en infinitivo o con «Que…», igual que en los
  otros repositorios de Luca.

## Contenido pendiente

Lo que Luca todavía no definió está marcado de cuatro formas, para que no se
pueda publicar por accidente:

1. **Visible en la página**, entre corchetes dobles: `[[SOBRE MÍ: …]]`.
2. **Un comentario HTML al lado** con la especificación: largo, tono y qué tiene
   que responder ese texto.
3. **Valores obviamente falsos**: `mailto:PENDIENTE@ejemplo.com`,
   `https://wa.me/PENDIENTE`, `https://PENDIENTE-DOMINIO/`. Un enlace roto es
   mucho mejor que un teléfono equivocado que parezca de verdad.
4. **Nombres de archivo que avisan**: `og-compartir-PENDIENTE.jpg`.

Los precios de la calculadora no entran acá: están en dólares, en el objeto
`PRECIOS` de `scripts/presupuesto.js`, y son los únicos números del sitio. La
cotización la pone el visitante, porque el sitio no le pregunta nada a nadie.

Los trece textos de temporada están en `TEMPORADAS`, en `scripts/temporada.js`:
son trece variantes de lo mismo y sin compilación no hay forma de tenerlas en el
HTML sin repetir todo trece veces. Lo que sí está escrito en el HTML es la
temporada del día en que se publicó, para que sin JavaScript se lea algo.

Al completar un texto, borrar también su comentario de especificación.

## Trampas conocidas

- **Barra fija y anclas se llevan mal.** Sin `scroll-padding-top` en `html` —y
  `scroll-margin-top` en las secciones— el título de la sección queda tapado al
  llegar desde el menú. Las dos medidas salen de `--alto-barra`.
- **`scroll-behavior: smooth` va siempre dentro de
  `@media (prefers-reduced-motion: no-preference)`**: para quien pidió menos
  movimiento, el desplazamiento animado puede marear de verdad.
- **La rotación del carrusel tiene que frenar con `focusin`.** Si no, a quien
  navega con teclado se le corre el contenido bajo el foco mientras lee.
- **`overscroll-behavior-x: contain` en el carrusel.** Sin eso, el gesto que
  llega al final sigue de largo y el navegador se va para atrás en el historial.
- **`scroll-snap-type: mandatory` puede trabar el desplazamiento** si alguna
  tarjeta es más alta que la pantalla. Si aparece, pasar a `proximity`.
- **WhatsApp cachea la vista previa** y no ejecuta JavaScript: `og:image` tiene
  que ser dirección absoluta, en JPG o PNG —con WebP falla— y de menos de 300 KB.
  Al cambiarla, cambiarle el nombre al archivo o no se actualiza nunca.
- **`100vh` miente en el celular**: la barra del navegador aparece y desaparece.
  Usar `100svh` o `100dvh`.
- **Nunca `outline: none`** sin poner otra cosa en su lugar: es lo único que ve
  quien navega con teclado.
- **El navegador cachea el CSS** aunque el servidor no diga nada: al no ver un
  cambio, recargar con `Ctrl+Shift+R` antes de buscar el error en otro lado.
- **`env(safe-area-inset-*)` vale cero** si el `<meta viewport>` no lleva
  `viewport-fit=cover`. Las tres páginas lo llevan; el `404.html` no lo
  necesita porque no tiene nada pegado a los bordes.
- **Lo que flota tapa lo que hay debajo.** Los atajos de contacto son fijos en
  el celular, así que el `<body>` lleva relleno abajo y el pie, a la derecha.
  Cualquier cosa nueva pegada a ese borde hay que probarla con los botones
  puestos.

## Decisiones cerradas (no reabrir sin que Luca lo pida)

- HTML, CSS y JavaScript a mano, sin dependencias ni compilación.
- Una sola página con anclas para presentarse, más dos páginas aparte que Luca
  pidió porque no entran en una sección: `presupuesto.html`, la calculadora, y
  `descuentos.html`, que se decora y se presenta según la temporada del día.
- Todo en español rioplatense.
- Sitio agnóstico del hosting.
- Carrusel con `scroll-snap` y JavaScript sólo como mejora, no un carrusel
  manejado enteramente por JavaScript.
- En el celular la barra se despliega desde un botón —Luca lo pidió el 20 de
  septiembre de 2026, en reemplazo de la decisión anterior de no tener uno— y
  los tres atajos de contacto flotan fijos abajo a la derecha. El botón lo crea
  `navegacion.js`: sin JavaScript no aparece y la lista se desplaza de costado,
  como antes.
- Sin formulario de contacto: no hay servidor, y los enlaces a mail y WhatsApp
  abren la aplicación en el celular.
- Sin botón de tema claro/oscuro: se sigue el del sistema.
- Sin fuentes externas: las del sistema.

## Decisiones pendientes

Dónde se publica, el dominio, si suma una sección de trabajos hechos o
testimonios, y si se mide el tráfico y con qué.
