/* El cálculo del presupuesto orientativo.
 *
 * Los precios de Luca están en dólares, pero la página no le pregunta la
 * cotización a nadie: no hay pedidos a terceros. La pone el visitante, y así el
 * número está al día sin depender de ningún servicio que se caiga o cambie.
 *
 * Script clásico y no módulo, a propósito: `type="module"` se bloquea por CORS
 * al abrir la página con doble clic (file://), y eso tiene que funcionar.
 */

(function () {
  "use strict";

  /* En dólares. Es lo único que hay que tocar cuando cambien los precios.
     Hoy el sistema del catálogo y el sistema a medida salen lo mismo: si algún
     día el de a medida sale más, se cambia acá y nada más. */
  var PRECIOS = {
    paginaComun: 120,
    tiendaACodigo: 140,
    tiendaEnPlataforma: 100,
    sistemaDelCatalogo: 120,
    sistemaAMedida: 120
  };

  var form = document.getElementById("calculadora");
  if (!form) return;

  var dolar = document.getElementById("dolar");
  var campoPagina = document.getElementById("campo-pagina");
  var campoComo = document.getElementById("campo-como");
  var campoSistema = document.getElementById("campo-sistema");
  var monto = document.getElementById("monto");
  var detalle = document.getElementById("detalle");
  var laCosa = document.getElementById("la-cosa");
  var salvedadSoporte = document.getElementById("salvedad-soporte");

  function elegido(nombre) {
    var marcado = form.querySelector('input[name="' + nombre + '"]:checked');
    return marcado ? marcado.value : null;
  }

  // Las mismas condiciones que usa Luca al presupuestar, en el mismo orden.
  function enDolares() {
    if (elegido("que") === "sistema") {
      return elegido("sistema") === "medida" ? PRECIOS.sistemaAMedida : PRECIOS.sistemaDelCatalogo;
    }
    if (elegido("pagina") !== "tienda") return PRECIOS.paginaComun;
    return elegido("como") === "plataforma" ? PRECIOS.tiendaEnPlataforma : PRECIOS.tiendaACodigo;
  }

  // Intl no está en navegadores viejos, y por un formato no se deja de mostrar
  // el número.
  function enPesos(cantidad) {
    try {
      return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
      }).format(cantidad);
    } catch (error) {
      return "$ " + Math.round(cantidad);
    }
  }

  function actualizar() {
    var esSistema = elegido("que") === "sistema";
    var esTienda = !esSistema && elegido("pagina") === "tienda";

    campoPagina.hidden = esSistema;
    campoComo.hidden = !esTienda;
    campoSistema.hidden = !esSistema;

    laCosa.textContent = esSistema ? "el sistema" : "la página";
    salvedadSoporte.hidden = esSistema;

    var cotizacion = parseFloat(dolar.value);
    var dolares = enDolares();

    if (!(cotizacion > 0)) {
      monto.textContent = "Poné a cuánto está el dólar";
      detalle.textContent = "y te muestro cuánto sale, más o menos.";
      return;
    }

    monto.textContent = enPesos(dolares * cotizacion);
    detalle.textContent = "Son " + dolares + " dólares, al valor que pusiste. Es un número aproximado.";
  }

  form.addEventListener("input", actualizar);
  form.addEventListener("change", actualizar);
  // No hay servidor adonde mandar nada: si alguien aprieta Enter, se calcula.
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    actualizar();
  });

  actualizar();
})();
