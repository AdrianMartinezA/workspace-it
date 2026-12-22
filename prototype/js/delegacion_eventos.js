// =========================================================
// Referencias a los elementos de la página
// =========================================================

const tablaCalendario = document.getElementById("tablaCalendario");
const formReserva = document.getElementById("formReserva");
const inputFechaReserva = document.getElementById("fechaReserva");
const calAviso = document.getElementById("calAviso");
const calDetalleDia = document.getElementById("calDetalleDia");
const calDetalleTitulo = document.getElementById("calDetalleTitulo");
const calDetalleLista = document.getElementById("calDetalleLista");

// =========================================================
// Funciones auxiliares para mostrar información
// =========================================================

// Convierte "2027-01-07" en "07 de enero de 2027"
function formatearFechaLarga(fechaISO) {
  const [anio, mes, dia] = fechaISO.split("-");
  const nombreMes = MESES[Number(mes) - 1].toLowerCase();
  return `${dia} de ${nombreMes} de ${anio}`;
}

// Muestra un aviso dentro de la página
function mostrarAviso(mensaje) {
  calAviso.textContent = mensaje;
  calAviso.classList.remove("d-none");
}

// Oculta el aviso de error
function ocultarAviso() {
  calAviso.textContent = "";
  calAviso.classList.add("d-none");
}

// Muestra las franjas libres y reservadas del día seleccionado
function mostrarDetalleDia(fechaISO) {
  const reservas = obtenerReservasDelDia(fechaISO);

  calDetalleTitulo.textContent = `Disponibilidad para el ${formatearFechaLarga(fechaISO)}`;
  calDetalleLista.innerHTML = "";

  RECURSO_ACTUAL.franjas.forEach((franja) => {
    const li = document.createElement("li");
    li.classList.add(
      "d-flex",
      "justify-content-between",
      "align-items-center",
      "py-1",
      "border-bottom",
    );

    const reservaEncontrada = reservas.find((r) => r.franja === franja);

    if (reservaEncontrada) {
      li.innerHTML = `
                <span>${franja}</span>
                <span class="badge text-bg-danger">Ocupada (${reservaEncontrada.usuario})</span>
            `;
    } else {
      li.innerHTML = `
                <span>${franja}</span>
                <span class="badge text-bg-success">Libre</span>
            `;
    }

    calDetalleLista.appendChild(li);
  });

  calDetalleDia.classList.remove("d-none");
}

// =========================================================
// Delegación de eventos en la tabla del calendario
// =========================================================

// Seleccionar un día al hacer clic
tablaCalendario.addEventListener("click", (evento) => {
  // Buscar la celda de día pulsada
  const celda = evento.target.closest("td.cal-dia");

  // Si se hizo clic en la cabecera, bordes o huecos vacíos, ignoramos
  if (!celda) return;

  const esReservable = celda.dataset.reservable === "true";

  // Si no es reservable, informamos en el documento y no seleccionamos
  if (!esReservable) {
    mostrarAviso(
      celda.dataset.motivo || "Este día no está disponible para reservar.",
    );
    return;
  }

  // Quitar la selección anterior si existe
  const anteriorSeleccionada = tablaCalendario.querySelector(
    "td.cal-seleccionado",
  );
  if (anteriorSeleccionada) {
    anteriorSeleccionada.classList.remove("cal-seleccionado");
  }

  // Marcamos el nuevo día seleccionado y quitamos el hover
  celda.classList.remove("cal-hover");
  celda.classList.add("cal-seleccionado");

  // Guardar la fecha seleccionada
  const fechaISO = celda.dataset.fecha;
  fechaSeleccionada = fechaISO;

  // Ocultamos avisos previos, rellenamos el input del formulario y mostramos detalle
  ocultarAviso();
  inputFechaReserva.value = fechaISO;
  mostrarDetalleDia(fechaISO);

  // Mensaje obligatorio por consola
  console.log(`Día seleccionado: ${formatearFechaLarga(fechaISO)}`);
});

// Resaltar un día reservable al pasar el ratón
tablaCalendario.addEventListener("mouseover", (evento) => {
  const celda = evento.target.closest("td.cal-dia");
  if (!celda) return;

  const esReservable = celda.dataset.reservable === "true";
  const estaSeleccionada = celda.classList.contains("cal-seleccionado");

  // Solo resaltamos si es reservable Y no está seleccionada
  if (esReservable && !estaSeleccionada) {
    celda.classList.add("cal-hover");
  }
});

// Quitar el resaltado al salir el ratón
tablaCalendario.addEventListener("mouseout", (evento) => {
  const celda = evento.target.closest("td.cal-dia");
  if (!celda) return;

  // Si el ratón sigue dentro de la misma celda, no quitamos el resaltado
  if (celda.contains(evento.relatedTarget)) return;

  celda.classList.remove("cal-hover");
});

// =========================================================
// Comprobación del formulario
// =========================================================

// La fecha es de solo lectura, así que "required" no actúa sobre ella
formReserva.addEventListener("submit", (evento) => {
  if (inputFechaReserva.value === "") {
    evento.preventDefault();
    mostrarAviso("Elige primero un día disponible en el calendario.");
    calAviso.scrollIntoView({ block: "center" });
  }
});
