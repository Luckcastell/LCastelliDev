/* Puntos y rotación del carrusel de servicios.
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

  var ESPERA = 15000; // lo que tarda en pasar sola. Sobra para leer una tarjeta.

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

  // Dónde queda cada tarjeta, medido desde la primera: así no importa quién sea
  // el offsetParent ni el relleno de la vía.
  function posicionDe(indice) {
    return tarjetas[indice].offsetLeft - tarjetas[0].offsetLeft;
  }

  // ---- puntos -----------------------------------------------------------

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

  carrusel.appendChild(puntos);

  // ---- moverse ----------------------------------------------------------

  var actual = 0;
  // A qué tarjeta se pidió ir. Hace falta porque las últimas comparten el tope
  // del recorrido: al pasar de la anteúltima a la última no se mueve nada, y
  // sin esto el punto se quedaría clavado y la rotación se saltearía una.
  var intencion = 0;

  function tope() {
    return via.scrollWidth - via.clientWidth;
  }

  // Adonde termina de verdad el pedido de ir a una tarjeta, ya recortado por
  // el tope del recorrido.
  function destinoDe(indice) {
    return Math.min(posicionDe(indice), tope());
  }

  function irA(indice) {
    intencion = (indice + tarjetas.length) % tarjetas.length;
    marcar(intencion);
    via.scrollTo({ left: destinoDe(intencion), behavior: comoDesplazar() });
  }

  function marcar(indice) {
    actual = indice;
    botonesDePunto.forEach(function (b, i) {
      if (i === indice) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
  }

  // Cuál se está viendo se pregunta mirando, no llevando la cuenta: el dedo y
  // la rueda mueven el carrusel sin avisar. Es la tarjeta más cerca del borde
  // izquierdo, salvo en el tope: ahí la última no puede llegar al borde.
  // Si el carrusel está donde lo dejó el último pedido, se respeta ese pedido:
  // es la única forma de distinguir dos tarjetas que comparten el tope.
  function cualSeVe() {
    if (via.scrollLeft >= via.scrollWidth - via.clientWidth - 1) return tarjetas.length - 1;
    var mejor = 0;
    tarjetas.forEach(function (t, i) {
      if (Math.abs(posicionDe(i) - via.scrollLeft) < Math.abs(posicionDe(mejor) - via.scrollLeft)) mejor = i;
    });
    return mejor;
  }

  // Un cálculo por cuadro alcanza: el evento de desplazamiento llega muchas
  // más veces que eso.
  var pendiente = false;
  via.addEventListener("scroll", function () {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(function () {
      pendiente = false;
      marcar(Math.abs(destinoDe(intencion) - via.scrollLeft) <= 2 ? intencion : cualSeVe());
    });
  }, { passive: true });

  intencion = cualSeVe();
  marcar(intencion);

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
  }

  function frenar() {
    if (!rotando()) return;
    window.clearInterval(reloj);
    reloj = 0;
  }

  /* Quien tocó un punto está mirando algo: la rotación no vuelve sola, porque
     moverle el contenido bajo la vista es lo más molesto que puede hacer un
     carrusel. Es también la forma de detenerla para siempre. */
  function detenerPorLaPersona() {
    frenadaPorLaPersona = true;
    frenar();
  }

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

  // Si entran todas en pantalla, mover algo que ya se ve entero sólo
  // molesta: se esconden los puntos y no rota.
  function acomodarALoQueEntra() {
    var sobran = cabenTodas();
    puntos.hidden = sobran;
    if (sobran) frenar();
    else arrancar();
  }

  window.addEventListener("resize", acomodarALoQueEntra);
  if (quietoPorSistema.addEventListener) {
    quietoPorSistema.addEventListener("change", acomodarALoQueEntra);
  }

  acomodarALoQueEntra();
})();
