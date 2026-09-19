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

Una sola página, cinco secciones con ancla: `#inicio`, `#sobre-mi`,
`#servicios`, `#zona`, `#contacto`. El árbol de archivos está en `CLAUDE.md`.

## 4. Fases

Cada fase termina en algo que se puede abrir y mirar, con su commit.

**Fase 0 — Cimientos. HECHA.** Carpeta, git, `.gitignore`, `CLAUDE.md`,
`PLAN.md`. `index.html` con idioma, viewport, salto al contenido y las cinco
secciones. `base.css` con las variables y las dos paletas.

**Fase 1 — Navegación y armazón. HECHA.** Barra fija con los cinco enlaces, que
en el celular se desplaza de costado en vez de esconderse detrás de un botón.
`scroll-padding-top` para que el título no quede tapado. Pie y contenedor.

**Fase 2 — Contenido. HECHA la estructura, PENDIENTE el texto.** Hero, Sobre mí,
Dónde trabajo —Caballito y Flores, toda CABA, y virtual para el resto—, Contacto
con enlaces a mail y WhatsApp, y pie. Todo lo que Luca tiene que definir está
marcado (ver §5).

**Fase 3 — Carrusel. HECHA.** Las cuatro tarjetas de servicios con `scroll-snap`,
usables sin JavaScript; flechas, puntos y rotación como agregado. La rotación no
arranca si las cuatro tarjetas ya entran en pantalla, ni con movimiento reducido,
y frena con el puntero encima, con el foco adentro o con la pestaña oculta.

**Fase 4 — Metadatos. HECHA menos las direcciones.** Título, descripción, Open
Graph, `theme-color`, favicon, `robots.txt` y `404.html`. Faltan el dominio y la
imagen para compartir. El JSON-LD queda comentado hasta tener datos reales:
inventarlos es peor que no ponerlo.

**Fase 5 — Contenido y publicación. PENDIENTE.** Completar todo lo de §5, elegir
dónde publicar, subirlo, completar las cuatro direcciones absolutas y mandarse el
enlace por WhatsApp para ver cómo queda la vista previa.

**Fase 6 — Más adelante, si hace falta.** Sección de trabajos hechos o
testimonios, fuente propia alojada en el sitio, medición de tráfico.

## 5. Qué falta que definas

Todo esto está marcado en el código con `PENDIENTE` o `[[ENTRE CORCHETES]]`:

- **Hero**: el título de una línea y las dos oraciones que lo siguen.
- **Sobre mí**: tres o cuatro oraciones. Quién sos, desde cuándo, cómo trabajás
  con el cliente, y por qué te elegiría alguien que no entiende de sistemas.
- **Servicios**: dos o tres oraciones por cada uno de los cuatro. Qué incluye y
  qué gana el negocio, en resultados y no en tecnologías.
- **Contacto**: el mail, el número de WhatsApp con código de país, y una frase
  invitando a escribir.
- **Pie**: qué va además del nombre y el año.
- **Imágenes**: un retrato en `.webp` de menos de 150 KB, y una imagen para
  compartir de 1200×630 en JPG.
- **Dominio** y dónde se publica.
- Si se pueden **nombrar los negocios** de Caballito y Flores con los que ya
  trabajaste, o pedirles un testimonio.

## 6. Riesgos

- **El contenido es el camino crítico, no el código.** El sitio ya funciona; lo
  que falta es lo que sólo puede escribir Luca.
- **La vista previa de WhatsApp queda cacheada** y engaña al probar: si se cambia
  la imagen, hay que cambiarle el nombre al archivo.
- **El retrato es lo único que puede arruinar el peso de la página.** Exportarlo
  chico antes de sumarlo.
- **El plan gratuito de Vercel es para proyectos no comerciales**, y esta página
  ofrece servicios. Cloudflare Pages, Netlify y GitHub Pages permiten uso
  comercial en sus planes gratuitos. El dominio `.com.ar` se puede comprar en
  DonWeb y apuntarlo a cualquiera de ellos.

## 7. Decisiones cerradas

Están en `CLAUDE.md`, sección «Decisiones cerradas». En resumen: sin
dependencias ni compilación, una sola página, todo en español, agnóstico del
hosting, carrusel con `scroll-snap`, sin hamburguesa, sin formulario, sin botón
de tema y sin fuentes externas.
