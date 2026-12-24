# LCastelliDev — Sitio web profesional

Sitio web personal de Luca Castelli, técnico en computación y desarrollador de software freelance en Buenos Aires, Argentina. Está orientado a presentar servicios de desarrollo web y sistemas de gestión para comercios y emprendimientos.

**Sitio web:** [lcastelli.com.ar](https://lcastelli.com.ar)

## Funcionalidades

- Página principal con presentación profesional, servicios y canales de contacto.
- Diseño adaptable a celulares y escritorio, con navegación por secciones.
- Calculadora de presupuestos orientativos ejecutada en el navegador.
- Página de promociones y lógica de descuentos de temporada.
- Carrusel, navegación adaptable y apoyo al modo claro/oscuro.
- Metadatos para SEO y vistas previas en redes sociales.

## Tecnologías

HTML5, CSS3 y JavaScript sin frameworks. El sitio es estático, sin backend ni proceso de compilación. El presupuesto se calcula del lado del cliente.

## Estructura

```text
index.html          # Página principal
presupuesto.html    # Calculadora de presupuestos
descuentos.html     # Promociones de temporada
404.html            # Página de error
estilos/            # Hojas de estilos organizadas por componentes y páginas
scripts/            # Navegación, carrusel, presupuesto y promociones
imagenes/           # Recursos gráficos
robots.txt          # Directivas para rastreadores
```

## Ejecución local

Clonar el repositorio y abrir `index.html` en un navegador. De manera alternativa:

```bash
git clone https://github.com/Luckcastell/LCastelliDev.git
cd LCastelliDev
python3 -m http.server 8000 --bind 127.0.0.1
```

Abrir [http://localhost:8000](http://localhost:8000). No es necesario instalar dependencias de JavaScript ni ejecutar una compilación.

## Desarrollo y mantenimiento

El sitio prioriza el acceso desde dispositivos móviles, la navegación clara y la presentación de servicios con lenguaje comprensible para clientes. Los scripts y estilos se mantienen separados para facilitar cambios.

El repositorio contiene documentación de planificación y desarrollo en [PLAN.md](PLAN.md) y [AGENTS.md](AGENTS.md). El código se desarrolla con asistencia de IA, con supervisión y revisión de cambios.

Antes de publicar una nueva versión, verificar las rutas, imágenes, metadatos, enlaces de contacto y comportamiento en distintas resoluciones. Los marcadores de dominio e imagen social que todavía figuren en el código deben reemplazarse por los valores definitivos.

## Estado

Proyecto web personal y profesional en mantenimiento. El código del repositorio puede encontrarse en una revisión distinta de la versión publicada.
