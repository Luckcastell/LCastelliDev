/* Las dos cosas que hace la barra: abrirse y cerrarse en el celular, y marcar
 * la sección que se está viendo.
 *
 * Las dos son mejoras. El botón de menú lo crea este archivo, así que sin
 * JavaScript no aparece y la barra queda como estaba: una lista que se desplaza
 * de costado. Script clásico y no módulo, para que el index abra con doble clic.
 */

(function () {
  "use strict";

  // ---- el menú del celular ----------------------------------------------

  var barra = document.querySelector(".barra");
  var nav = barra && barra.querySelector(".barra__nav");

  if (barra && nav) {
    var angosta = window.matchMedia("(max-width: 47.99em)");

    nav.id = nav.id || "menu-principal";
    barra.classList.add("barra--desplegable");

    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "barra__boton";
    boton.setAttribute("aria-controls", nav.id);
    boton.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
      '<path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round"/></svg>';
    barra.querySelector(".barra__interior").insertBefore(boton, nav);

    function abierto() {
      return barra.getAttribute("data-menu") === "abierto";
    }

    function mostrar(quiero) {
      if (quiero) barra.setAttribute("data-menu", "abierto");
      else barra.removeAttribute("data-menu");
      boton.setAttribute("aria-expanded", quiero ? "true" : "false");
      boton.setAttribute("aria-label", quiero ? "Cerrar el menú" : "Abrir el menú");
    }

    mostrar(false);

    boton.addEventListener("click", function () {
      mostrar(!abierto());
    });

    // Elegir un destino cierra el menú: si no, tapa justo la sección a la que
    // se acaba de llegar.
    nav.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) mostrar(false);
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && abierto()) {
        mostrar(false);
        boton.focus();
      }
    });

    document.addEventListener("click", function (evento) {
      if (abierto() && !barra.contains(evento.target)) mostrar(false);
    });

    // Al ensanchar la pantalla el menú deja de existir, y un estado abierto
    // escondido en un atributo vuelve a aparecer al angostarla de nuevo.
    var alCambiarDeAncho = function () {
      if (!angosta.matches) mostrar(false);
    };
    if (angosta.addEventListener) angosta.addEventListener("change", alCambiarDeAncho);
    else window.addEventListener("resize", alCambiarDeAncho);
  }

  // ---- la sección que se está viendo ------------------------------------

  if (!("IntersectionObserver" in window)) return;

  var enlaces = Array.prototype.slice.call(
    document.querySelectorAll('.barra__lista a[href^="#"]')
  );
  if (!enlaces.length) return;

  var porSeccion = {};
  var secciones = [];

  enlaces.forEach(function (enlace) {
    var id = enlace.getAttribute("href").slice(1);
    var seccion = document.getElementById(id);
    if (!seccion) return;
    porSeccion[id] = enlace;
    secciones.push(seccion);
  });

  function marcar(id) {
    enlaces.forEach(function (enlace) {
      if (enlace === porSeccion[id]) enlace.setAttribute("aria-current", "true");
      else enlace.removeAttribute("aria-current");
    });
  }

  /* El margen de arriba descuenta la barra fija: sin eso, la sección se da por
     visible cuando todavía está tapada. El de abajo deja «activa» la que ocupa
     la parte de arriba de la pantalla, que es lo que uno está leyendo. */
  var mirada = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) marcar(entrada.target.id);
      });
    },
    { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
  );

  secciones.forEach(function (seccion) {
    mirada.observe(seccion);
  });
})();
