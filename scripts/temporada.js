/* Qué temporada es hoy, y con eso el texto y el enlace de los descuentos.
 *
 * Los trece textos viven acá y no en el HTML porque son trece variantes de lo
 * mismo y el sitio no tiene compilación: repartirlos en trece archivos sería
 * cambiar un descuento en trece lugares. Lo que está escrito en el HTML es la
 * temporada del día en que se publicó, así que sin JavaScript la página sigue
 * diciendo algo con sentido, sólo que viejo.
 *
 * Script clásico y no módulo, a propósito: `type="module"` se bloquea por CORS
 * al abrir la página con doble clic (file://), y eso tiene que funcionar.
 */

(function () {
  "use strict";

  /* Los rangos encadenan: una termina y la siguiente empieza al día siguiente.
     Quedan dos huecos a propósito —del 22/1 al 31/1 y del 22/10 al 31/10—, y
     ahí se anuncia la que viene con el botón apagado. */
  var TEMPORADAS = [
    {
      clave: "carnaval", nombre: "Carnaval", desde: [2, 1], hasta: [2, 19],
      indice: "Son dos feriados sin atender: el momento justo para dejar el negocio listo para el resto del año.",
      pagina: "Carnaval cae en el medio de la semana y el negocio baja el ritmo. Aprovechá esos días para ordenar lo que venías postergando."
    },
    {
      clave: "fin-verano", nombre: "Fin del Verano", desde: [2, 20], hasta: [3, 20],
      indice: "Se termina el verano y en marzo arranca el movimiento fuerte: mejor llegar con todo en orden.",
      pagina: "Se termina el verano y en marzo vuelve el movimiento de siempre. Es la última ventana tranquila para cambiar cómo trabaja el negocio."
    },
    {
      clave: "inicio-otono", nombre: "Comienzo del Otoño", desde: [3, 21], hasta: [4, 21],
      indice: "Empieza el otoño y las ventas se acomodan: queda tiempo para poner el negocio en orden.",
      pagina: "Empieza el otoño y el movimiento se acomoda. Con el local más tranquilo se nota menos cualquier cambio en la forma de trabajar."
    },
    {
      clave: "dia-trabajo", nombre: "Día del Trabajo", desde: [4, 22], hasta: [5, 19],
      indice: "Por el 1° de mayo: descuentos para que el trabajo de todos los días te lleve menos tiempo.",
      pagina: "Por el Día del Trabajo, el 1° de mayo. La idea es simple: que las horas que hoy se te van en anotar y contar las uses en otra cosa."
    },
    {
      clave: "fin-otono", nombre: "Fin del Otoño", desde: [5, 20], hasta: [6, 20],
      indice: "Se termina el otoño y se viene la temporada de fin de año: conviene llegar con el sistema andando.",
      pagina: "Se termina el otoño y lo que viene después es la temporada más movida del año. Lo que se arma ahora llega probado a diciembre."
    },
    {
      clave: "inicio-invierno", nombre: "Comienzo del Invierno", desde: [6, 21], hasta: [7, 21],
      indice: "Empieza el invierno, entra menos gente al local y sobra tiempo para lo que venías dejando.",
      pagina: "Empieza el invierno y entra menos gente al local. Es el mejor momento del año para cambiar algo sin que el negocio lo sufra."
    },
    {
      clave: "receso", nombre: "Receso invernal", desde: [7, 22], hasta: [7, 31],
      indice: "Dos semanas más tranquilas, justo para cambiar cómo trabaja el negocio sin que se note.",
      pagina: "Receso invernal: dos semanas de movimiento distinto. Si hay algo para cambiar en el negocio, se hace ahora y nadie se entera."
    },
    {
      clave: "dia-utn", nombre: "Día de la UTN", desde: [8, 1], hasta: [8, 19],
      indice: "El 19 de agosto es el Día de la UTN, y lo festejo con descuentos.",
      pagina: "El 19 de agosto es el Día de la Universidad Tecnológica Nacional, y lo festejo bajando los precios."
    },
    {
      clave: "fin-invierno", nombre: "Fin del Invierno", desde: [8, 20], hasta: [9, 20],
      indice: "Se termina el invierno y en primavera repunta la venta: llegá con la página y el sistema listos.",
      pagina: "Se termina el invierno y con la primavera repunta la venta. Llegar con la página y el sistema andando es llegar con ventaja."
    },
    {
      clave: "inicio-primavera", nombre: "Comienzo de la Primavera", desde: [9, 21], hasta: [10, 21],
      indice: "Arranca la primavera y la gente sale a la calle: buen momento para mostrar el negocio como se merece.",
      pagina: "Arranca la primavera, la gente sale a la calle y mira vidrieras. La de internet también se mira, y conviene tenerla linda."
    },
    {
      clave: "dia-estudiante", nombre: "Día del Estudiante de la UTN", desde: [11, 1], hasta: [11, 19],
      indice: "El 5 de noviembre es el Día del Estudiante de la UTN, y lo festejo con descuentos.",
      pagina: "El 5 de noviembre es el Día del Estudiante de la UTN, y lo festejo bajando los precios."
    },
    {
      clave: "fin-primavera", nombre: "Fin de la Primavera", desde: [11, 20], hasta: [12, 20],
      indice: "Se viene diciembre, el mes más movido del año: mejor tener todo ordenado antes de que arranque.",
      pagina: "Se viene diciembre, el mes más movido del año. Todo lo que hoy se hace a mano, en diciembre se hace a mano y apurado."
    },
    {
      clave: "fiestas", nombre: "Felices Fiestas", desde: [12, 21], hasta: [1, 21],
      indice: "Cerramos el año con descuentos, para arrancar el que viene con el negocio en orden.",
      pagina: "Fin de año, balance y planes para enero. Si en la lista de propósitos está ordenar el negocio, este es el momento más barato para hacerlo."
    }
  ];

  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
    "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* Un número que crece parejo todo el año, sin importar cuántos días tiene
     cada mes: alcanza para ordenar y comparar fechas sin años ni horarios. */
  function indiceDe(mes, dia) {
    return (mes - 1) * 31 + dia;
  }

  function dentro(temporada, hoy) {
    var desde = indiceDe(temporada.desde[0], temporada.desde[1]);
    var hasta = indiceDe(temporada.hasta[0], temporada.hasta[1]);
    // Felices Fiestas cruza el año: empieza en diciembre y termina en enero.
    return desde <= hasta ? hoy >= desde && hoy <= hasta : hoy >= desde || hoy <= hasta;
  }

  function laDeHoy(hoy) {
    for (var i = 0; i < TEMPORADAS.length; i++) {
      if (dentro(TEMPORADAS[i], hoy)) return TEMPORADAS[i];
    }
    return null;
  }

  function laQueViene(hoy) {
    var mejor = null;
    var falta = Infinity;
    TEMPORADAS.forEach(function (temporada) {
      var cuanto = indiceDe(temporada.desde[0], temporada.desde[1]) - hoy;
      if (cuanto <= 0) cuanto += 12 * 31; // la del año que viene
      if (cuanto < falta) { falta = cuanto; mejor = temporada; }
    });
    return mejor;
  }

  function cuandoEmpieza(temporada) {
    return temporada.desde[1] + " de " + MESES[temporada.desde[0] - 1];
  }

  function poner(id, texto) {
    var donde = document.getElementById(id);
    if (donde) donde.textContent = texto;
  }

  var ahora = new Date();
  var hoy = indiceDe(ahora.getMonth() + 1, ahora.getDate());
  var temporada = laDeHoy(hoy);
  var proxima = temporada || laQueViene(hoy);

  // ---- la sub-sección del índice ----------------------------------------

  var enlace = document.getElementById("temporada-enlace");
  if (enlace) {
    poner("temporada-nombre", proxima.nombre);
    poner("temporada-texto", temporada
      ? temporada.indice
      : "Se vienen los descuentos de " + proxima.nombre + ", desde el " + cuandoEmpieza(proxima) + ".");

    /* En los huecos el botón queda apagado: sin `href` no se puede tocar ni
       tabular, y `aria-disabled` se lo cuenta al lector de pantalla. */
    if (temporada) {
      enlace.setAttribute("href", "descuentos.html");
      enlace.removeAttribute("aria-disabled");
      enlace.textContent = "Ver los descuentos";
    } else {
      enlace.removeAttribute("href");
      enlace.setAttribute("aria-disabled", "true");
      enlace.textContent = "Todavía no están disponibles";
    }
  }

  // ---- la página de descuentos ------------------------------------------

  var cartel = document.getElementById("cartel");
  if (cartel) {
    /* La clase va en el <body> y no en el cartel: así los dos colores de la
       temporada llegan también a las tarjetas de los descuentos. */
    document.body.className = document.body.className.replace(/temporada--[a-z-]+/, "temporada--" + proxima.clave);
    poner("cartel-nombre", proxima.nombre);
    poner("cartel-texto", temporada
      ? temporada.pagina
      : "Los descuentos vuelven el " + cuandoEmpieza(proxima) + ", con " + proxima.nombre + ".");

    var motivo = document.getElementById("cartel-motivo");
    if (motivo) motivo.setAttribute("href", "#motivo-" + proxima.clave);

    var espera = document.getElementById("cartel-espera");
    if (espera) espera.hidden = Boolean(temporada);
  }
})();
