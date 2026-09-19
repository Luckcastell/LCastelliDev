/* Flechas, puntos y rotación del carrusel de servicios.
 *
 * Todo esto es una mejora: el carrusel ya se desplaza solo con `scroll-snap`
 * (ver estilos/carrusel.css). Acá no se toma el control de nada, se le pide al
 * contenedor que se desplace y se le pregunta dónde está. Si este archivo no
 * carga, el carrusel sigue andando con el dedo, la rueda y el teclado.
 *
 * Script clásico y no módulo, a propósito: `type="module"` se bloquea por CORS
 * al abrir el index con doble clic (file://), y eso tiene que funcionar.
 */

(function () {
  "use strict";

  var ESPERA = 6000; // lo que tarda en pasar sola. Alcanza para leer una tarjeta.

  var carrusel = document.querySelector(".carrusel");
  if (!carrusel) return;

  var via = carrusel.querySelector(".carrusel__via");
  var tarjetas = Array.prototype.slice.call(via.querySelectorAll(".tarjeta"));
  if (tarjetas.length < 2) return;

  var quietoPorSistema = window.matchMedia("(prefers-reduced-motion: reduce)");

  function cabenTodas() {
    // Con margen de un pixel: los anchos fraccionarios mienten por poco.
    return via.scrollWidth <= via.clientWidth + 1;
  }

  function comoDesplazar() {
    return quietoPorSistema.matches ? "auto" : "smooth";
  }

  // ---- controles --------------------------------------------------------

  var controles = document.createElement("div");
  controles.className = "carrusel__controles";

  function boton(clase, etiqueta, dibujo) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = clase;
    b.setAttribute("aria-label", etiqueta);
    b.innerHTML = dibujo;
    return b;
  }

  var flecha = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' +
    '<path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var anterior = boton("carrusel__boton", "Servicio anterior", flecha);
  var siguiente = boton("carrusel__boton", "Servicio siguiente",
    flecha.replace('d="M15 4 7 12l8 8"', 'd="M9 4l8 8-8 8"'));

  var puntos = document.createElement("div");
  puntos.className = "carrusel__puntos";

  var botonesDePunto = tarjetas.map(function (tarjeta, indice) {
    var titulo = tarjeta.querySelector(".tarjeta__titulo");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "carrusel__punto";
    b.setAttribute("aria-label", "Ir a " + (titulo ? titulo.textContent.trim() : "servicio " + (indice + 1)));
    b.addEventListener("click", function () {
      detenerPorLaPersona();
      irA(indice);
    });
    puntos.appendChild(b);
    return b;
  });

  var pausa = document.createElement("button");
  pausa.type = "button";
  pausa.className = "carrusel__boton carrusel__pausa";
  pausa.setAttribute("aria-pressed", "false");
  pausa.textContent = "Pausar rotación";

  controles.appendChild(anterior);
  controles.appendChild(siguiente);
  controles.appendChild(puntos);
  controles.appendChild(pausa);
  carrusel.appendChild(controles);

  // ---- moverse ----------------------------------------------------------

  var actual = 0;

  function irA(indice) {
    actual = (indice + tarjetas.length) % tarjetas.length;
    via.scrollTo({ left: tarjetas[actual].offsetLeft - via.offsetLeft, behavior: comoDesplazar() });
  }

  anterior.addEventListener("click", function () {
    detenerPorLaPersona();
    irA(actual - 1);
  });

  siguiente.addEventListener("click", function () {
    detenerPorLaPersona();
    irA(actual + 1);
  });

  // Cuál se está viendo se pregunta mirando, no llevando la cuenta: el dedo y
  // la rueda mueven el carrusel sin avisar.
  if ("IntersectionObserver" in window) {
    var mirada = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        actual = tarjetas.indexOf(entrada.target);
        botonesDePunto.forEach(function (b, i) {
          if (i === actual) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
      });
    }, { root: via, threshold: 0.6 });
    tarjetas.forEach(function (t) { mirada.observe(t); });
  }

  // ---- rotación ---------------------------------------------------------

  var reloj = 0;
  var frenadaPorLaPersona = false;

  function rotando() {
    return reloj !== 0;
  }

  function arrancar() {
    if (rotando() || frenadaPorLaPersona) return;
    if (quietoPorSistema.matches || cabenTodas()) return;
    reloj = window.setInterval(function () { irA(actual + 1); }, ESPERA);
    pausa.setAttribute("aria-pressed", "false");
    pausa.textContent = "Pausar rotación";
  }

  function frenar() {
    if (!rotando()) return;
    window.clearInterval(reloj);
    reloj = 0;
  }

  /* Quien tocó una flecha, un punto o el botón está mirando algo: la rotación
     no vuelve sola, porque moverle el contenido bajo la vista es lo más molesto
     que puede hacer un carrusel. */
  function detenerPorLaPersona() {
    frenadaPorLaPersona = true;
    frenar();
    pausa.setAttribute("aria-pressed", "true");
    pausa.textContent = "Reanudar rotación";
  }

  pausa.addEventListener("click", function () {
    if (rotando()) {
      detenerPorLaPersona();
    } else {
      frenadaPorLaPersona = false;
      arrancar();
    }
  });

  // Pausas temporales: mientras el puntero está encima, mientras hay foco
  // adentro —si no, al navegar con teclado se corre el contenido bajo el foco—
  // y mientras la pestaña no se ve.
  carrusel.addEventListener("pointerenter", frenar);
  carrusel.addEventListener("pointerleave", arrancar);
  carrusel.addEventListener("focusin", frenar);
  carrusel.addEventListener("focusout", function (evento) {
    if (!carrusel.contains(evento.relatedTarget)) arrancar();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) frenar();
    else arrancar();
  });

  // Si las cuatro entran en pantalla, mover algo que ya se ve entero sólo
  // molesta: se esconden los controles y no rota.
  function acomodarALoQueEntra() {
    var sobran = cabenTodas();
    controles.hidden = sobran;
    if (sobran) frenar();
    else arrancar();
  }

  window.addEventListener("resize", acomodarALoQueEntra);
  if (quietoPorSistema.addEventListener) {
    quietoPorSistema.addEventListener("change", acomodarALoQueEntra);
  }

  acomodarALoQueEntra();
})();
