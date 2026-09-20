/* El año del pie.
 *
 * Está escrito en el HTML para que se lea sin JavaScript, y acá se corrige
 * solo: si no, en enero el sitio sigue diciendo el año pasado y parece
 * abandonado justo cuando alguien lo está mirando para decidir si escribe.
 *
 * Script clásico y no módulo, a propósito: `type="module"` se bloquea por CORS
 * al abrir la página con doble clic (file://), y eso tiene que funcionar.
 */

(function () {
  "use strict";

  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
})();
