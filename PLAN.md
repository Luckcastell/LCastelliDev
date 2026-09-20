# Sitio de presentación — Plan de trabajo

Documento de contexto para Claude Code. Leer antes de escribir código; las
convenciones y las trampas están en `CLAUDE.md`.

## 1. Qué es

Una página para que Luca Castelli se presente ante posibles clientes y muestre
qué servicios ofrece. El visitante típico es el dueño de un negocio chico de la
Ciudad de Buenos Aires que llega desde un mensaje de WhatsApp, la abre en el
celular y decide en treinta segundos si escribe o no.

De ahí salen las tres cosas que importan: que cargue rápido, que se entienda sin
saber de sistemas, y que escribir sea un solo toque.

## 2. Con qué está hecho

| | |
|---|---|
| Lenguajes | HTML, CSS y JavaScript a mano |
| Dependencias | ninguna |
| Compilación | ninguna |
| Previsualizar | `python3 -m http.server 8000 --bind 127.0.0.1`, o abrir el archivo |
| Publicación | sin decidir; el sitio no depende del hosting |

## 3. Estructura

Una página con cinco secciones con ancla: `#inicio`, `#zona`, `#servicios`,
`#presupuesto`, `#contacto`, más dos páginas aparte: `presupuesto.html`, la
calculadora, y `descuentos.html`, los descuentos de temporada. El árbol de
archivos está en `CLAUDE.md`.

## 4. Fases

Cada fase termina en algo que se puede abrir y mirar, con su commit.

**Fase 0 — Cimientos. HECHA.** Carpeta, git, `.gitignore`, `CLAUDE.md`,
`PLAN.md`. `index.html` con idioma, viewport, salto al contenido y las cinco
secciones. `base.css` con las variables y las dos paletas.

**Fase 1 — Navegación y armazón. HECHA.** Barra fija con los cinco enlaces, que
en el celular se despliega desde un botón, y sin JavaScript se desplaza de
costado.
`scroll-padding-top` para que el título no quede tapado. Pie y contenedor.

**Fase 2 — Contenido. HECHA la estructura, PENDIENTE el texto.** Hero, con la
presentación que antes estaba en Sobre mí; Dónde trabajo —Caballito y Flores,
toda CABA, y virtual para el resto—; Contacto con enlaces a mail y WhatsApp, y
pie. Todo lo que Luca tiene que definir está marcado (ver §5).

**Fase 3 — Carrusel. HECHA.** Las cinco tarjetas de servicios con `scroll-snap`,
usables sin JavaScript; puntos centrados y rotación cada 15 s como agregado, sin
flechas ni botón de pausa. La rotación no
arranca si las tarjetas ya entran todas en pantalla, ni con movimiento reducido; frena con el puntero encima, con
el foco adentro o con la pestaña oculta, y se detiene del todo al tocar un punto.

**Fase 4 — Metadatos. HECHA menos las direcciones.** Título, descripción, Open
Graph, `theme-color`, favicon, `robots.txt` y `404.html`. Faltan el dominio y la
imagen para compartir. El JSON-LD queda comentado hasta tener datos reales:
inventarlos es peor que no ponerlo.

**Fase 5 — Contenido y publicación. PENDIENTE.** Completar todo lo de §5, elegir
dónde publicar, subirlo, completar las cuatro direcciones absolutas y mandarse el
enlace por WhatsApp para ver cómo queda la vista previa.

**Fase 5b — Calculadora de presupuestos. HECHA.** `presupuesto.html` pregunta
la cotización del dólar —la pone el visitante, así no hace falta preguntarle a
ningún servicio— y después una o dos cosas más, según la rama: página común,
tienda a código, tienda en plataforma, sistema del catálogo o sistema a
medida. Los precios, en dólares, están en `PRECIOS`, arriba de
`scripts/presupuesto.js`. El resultado siempre va con las salvedades: el
precio es sólo por hacerla, revisar el proceso de trabajo puede costar aparte,
el soporte en línea no está incluido, y todo eso se detalla al hablar.

**Fase 5c — Descuentos de temporada. HECHA.** La sección `#presupuesto` quedó
en dos columnas: Presupuestos y Descuentos de temporada. `scripts/temporada.js`
mira la fecha y elige entre trece temporadas, cada una con su texto y su
decoración —dos colores y un dibujo— en `descuentos.html`. Del 22/1 al 31/1 y
del 22/10 al 31/10 no hay temporada: ahí se anuncia la que viene y el botón
queda apagado.

**Fase 5d — El celular. HECHA.** La barra se despliega desde un botón, con
Escape y toque afuera para cerrar; los tres atajos de contacto flotan fijos
abajo a la derecha en todas las páginas, y el pie y el `<body>` dejan lugar
para que no tapen nada. El `<meta viewport>` lleva `viewport-fit=cover`, que es
lo que hace que el relleno del notch valga algo.

**Fase 6 — Más adelante, si hace falta.** Sección de trabajos hechos o
testimonios, fuente propia alojada en el sitio, medición de tráfico.

## 5. Qué falta que definas

Todo esto está marcado en el código con `PENDIENTE` o `[[ENTRE CORCHETES]]`:

- **Hero**: el título de una línea. La bajada, los cinco servicios
  y la bajada de Dónde trabajo ya salen de los posteos de Instagram.
- **El seguro mensual**: cuánto sale, qué incluye y por cuánto tiempo, que es
  la condición de los descuentos del 50 % y del 30 %.
- **Precio del sistema a medida**: hoy sale lo mismo que uno del catálogo
  —120 dólares—, así que la pregunta no cambia el número. Si tiene que salir
  más, es un valor en `PRECIOS`.
- **Imagen para compartir**: 1200×630 en JPG. El retrato ya está: sale de
  `foto1.png`, exportado a 640×640 en WebP (17 KB).
- **Dominio** y dónde se publica.
- Si se pueden **nombrar los negocios** de Caballito y Flores con los que ya
  trabajaste, o pedirles un testimonio.

## 6. Riesgos

- **El contenido es el camino crítico, no el código.** El sitio ya funciona; lo
  que falta es lo que sólo puede escribir Luca.
- **La vista previa de WhatsApp queda cacheada** y engaña al probar: si se cambia
  la imagen, hay que cambiarle el nombre al archivo.
- **El retrato es lo único que puede arruinar el peso de la página.** Si se
  cambia, exportarlo chico —menos de 150 KB— antes de sumarlo.
- **El plan gratuito de Vercel es para proyectos no comerciales**, y esta página
  ofrece servicios. Cloudflare Pages, Netlify y GitHub Pages permiten uso
  comercial en sus planes gratuitos. El dominio `.com.ar` se puede comprar en
  DonWeb y apuntarlo a cualquiera de ellos.

## 7. Decisiones cerradas

Están en `CLAUDE.md`, sección «Decisiones cerradas». En resumen: sin
dependencias ni compilación, una sola página, todo en español, agnóstico del
hosting, carrusel con `scroll-snap`, menú desplegable sólo en el celular, sin
formulario, sin botón
de tema y sin fuentes externas.
