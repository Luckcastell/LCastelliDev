/* Marca en la barra el enlace de la sección que se está viendo.
 *
 * Es una ayuda y nada más: sin JavaScript la barra funciona igual, sólo que sin
 * resaltado. Script clásico y no módulo, para que el index abra con doble clic.
 */

(function () {
  "use strict";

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
