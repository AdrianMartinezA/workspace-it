// Nombres de los meses del año
const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

// Fecha actual y sus componentes
const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();
const mesActual = fechaActual.getMonth();
const diaActual = fechaActual.getDate();

// Fecha de hoy a medianoche para comparar días
const hoySinHora = new Date(anioActual, mesActual, diaActual);

// Mes y año visibles en el calendario
let mesVisible = mesActual;
let anioVisible = anioActual;

// Fecha elegida por el usuario
let fechaSeleccionada = null;

// Referencias a los elementos del calendario
const calRecursoNombre = document.getElementById("calRecursoNombre");
const calTituloMes = document.getElementById("calTituloMes");
const calendarioCuerpo = document.getElementById("calendarioCuerpo");
const selectMes = document.getElementById("selectMes");
const selectAnio = document.getElementById("selectAnio");
const btnMesAnterior = document.getElementById("btnMesAnterior");
const btnMesSiguiente = document.getElementById("btnMesSiguiente");

// Convierte el día de la semana para empezar en lunes
function obtenerDiaSemanaEuropeo(fecha) {
  const dia = fecha.getDay();
  return dia === 0 ? 6 : dia - 1;
}

// Devuelve las reservas del recurso para una fecha
function obtenerReservasDelDia(fechaISO) {
  return RESERVAS_PRUEBA.filter(
    (r) => r.recurso === RECURSO_ACTUAL.nombre && r.fecha === fechaISO,
  );
}

// Calcula el estado de disponibilidad de un día
function calcularEstadoDia(anio, mes, dia) {
  const fechaObj = new Date(anio, mes, dia);
  const fechaISO = formatearFechaISO(anio, mes, dia);
  const diaSemana = fechaObj.getDay();

  // 1. Fecha ya pasada
  if (fechaObj < hoySinHora) {
    return {
      clase: "cal-no-disponible",
      simbolo: "—",
      etiqueta: "Fecha pasada",
      reservable: false,
      motivo: "No puedes reservar una fecha anterior a hoy.",
    };
  }

  // 2. Fin de semana
  if (diaSemana === 0 || diaSemana === 6) {
    return {
      clase: "cal-no-disponible",
      simbolo: "—",
      etiqueta: "Fin de semana",
      reservable: false,
      motivo: "La oficina permanece cerrada los fines de semana.",
    };
  }

  // 3. Festivo o cierre
  if (DIAS_FESTIVOS.includes(fechaISO)) {
    return {
      clase: "cal-no-disponible",
      simbolo: "—",
      etiqueta: "Festivo",
      reservable: false,
      motivo: "Este día es festivo y no admite reservas.",
    };
  }

  // 4. Comprobar reservas del recurso en esa fecha
  const reservas = obtenerReservasDelDia(fechaISO);
  const totalFranjas = RECURSO_ACTUAL.franjas.length;

  if (reservas.length >= totalFranjas) {
    return {
      clase: "cal-completo",
      simbolo: "✕",
      etiqueta: "Completo",
      reservable: false,
      motivo: "Todas las franjas horarias de este día están reservadas.",
    };
  }

  if (reservas.length > 0) {
    return {
      clase: "cal-parcial",
      simbolo: "◐",
      etiqueta: "Parcialmente ocupado",
      reservable: true,
      motivo: "",
    };
  }

  return {
    clase: "cal-disponible",
    simbolo: "✓",
    etiqueta: "Disponible",
    reservable: true,
    motivo: "",
  };
}

// Dibuja el calendario del mes y año indicados
function renderizarCalendario(anio, mes) {
  // Actualizar título y desplegables
  calTituloMes.textContent = `${MESES[mes]} ${anio}`;
  selectMes.value = mes;

  // Si el año no existe en el desplegable, lo añadimos ordenadamente
  if (!selectAnio.querySelector(`option[value="${anio}"]`)) {
    const opcion = document.createElement("option");
    opcion.value = anio;
    opcion.textContent = anio;
    if (anio < Number(selectAnio.options[0].value)) {
      selectAnio.insertBefore(opcion, selectAnio.options[0]);
    } else {
      selectAnio.appendChild(opcion);
    }
  }
  selectAnio.value = anio;

  // Vaciar el cuerpo anterior antes de volver a dibujarlo
  calendarioCuerpo.innerHTML = "";

  // Primer y último día del mes
  const primerDiaMes = new Date(anio, mes, 1);
  const huecosIniciales = obtenerDiaSemanaEuropeo(primerDiaMes);
  const totalDiasMes = new Date(anio, mes + 1, 0).getDate();

  let fila = document.createElement("tr");

  // 1. Celdas vacías antes del día 1
  for (let i = 0; i < huecosIniciales; i++) {
    const tdVacio = document.createElement("td");
    tdVacio.classList.add("cal-vacio");
    fila.appendChild(tdVacio);
  }

  // Celdas con los días del mes
  for (let dia = 1; dia <= totalDiasMes; dia++) {
    // Si la fila ya tiene 7 celdas, la añadimos y empezamos otra semana
    if (fila.children.length === 7) {
      calendarioCuerpo.appendChild(fila);
      fila = document.createElement("tr");
    }

    const td = document.createElement("td");
    const fechaISO = formatearFechaISO(anio, mes, dia);
    const estado = calcularEstadoDia(anio, mes, dia);

    // Guardamos metadatos en la celda para que delegacion_eventos.js los lea
    td.dataset.fecha = fechaISO;
    td.dataset.reservable = estado.reservable;
    td.dataset.motivo = estado.motivo;

    // Aplicamos clase de estado + accesibilidad
    td.classList.add("cal-dia", estado.clase);
    td.title = `${dia} de ${MESES[mes]}: ${estado.etiqueta}`;
    td.setAttribute(
      "aria-label",
      `${dia} de ${MESES[mes]} de ${anio}, ${estado.etiqueta}`,
    );

    // Marcar el día de hoy
    if (anio === anioActual && mes === mesActual && dia === diaActual) {
      td.classList.add("cal-hoy");
    }

    // Mantener marcado el día si ya estaba seleccionado
    if (fechaISO === fechaSeleccionada) {
      td.classList.add("cal-seleccionado");
    }

    // Número del día y símbolo de estado
    td.innerHTML = `
            <span class="cal-num">${dia}</span>
            <span class="cal-simbolo" aria-hidden="true">${estado.simbolo}</span>
        `;

    fila.appendChild(td);
  }

  // Rellenar huecos vacíos al final de la última semana
  while (fila.children.length > 0 && fila.children.length < 7) {
    const tdVacio = document.createElement("td");
    tdVacio.classList.add("cal-vacio");
    fila.appendChild(tdVacio);
  }

  if (fila.children.length > 0) {
    calendarioCuerpo.appendChild(fila);
  }
}

// Configura los desplegables y botones de navegación
function inicializarControles() {
  // Mostrar nombre del recurso en la cabecera del calendario
  calRecursoNombre.textContent = RECURSO_ACTUAL.nombre;

  // Rellenar desplegable de meses
  MESES.forEach((nombreMes, indice) => {
    const opcion = document.createElement("option");
    opcion.value = indice;
    opcion.textContent = nombreMes;
    selectMes.appendChild(opcion);
  });

  // Rellenar desplegable de años
  for (let a = anioActual - 1; a <= anioActual + 3; a++) {
    const opcion = document.createElement("option");
    opcion.value = a;
    opcion.textContent = a;
    selectAnio.appendChild(opcion);
  }

  // Cambio en desplegables
  selectMes.addEventListener("change", () => {
    mesVisible = Number(selectMes.value);
    renderizarCalendario(anioVisible, mesVisible);
  });

  selectAnio.addEventListener("change", () => {
    anioVisible = Number(selectAnio.value);
    renderizarCalendario(anioVisible, mesVisible);
  });

  // Retroceder un mes y bajar de año si es enero
  btnMesAnterior.addEventListener("click", () => {
    mesVisible--;
    if (mesVisible < 0) {
      mesVisible = 11;
      anioVisible--;
    }
    renderizarCalendario(anioVisible, mesVisible);
  });

  // Avanzar un mes y subir de año si es diciembre
  btnMesSiguiente.addEventListener("click", () => {
    mesVisible++;
    if (mesVisible > 11) {
      mesVisible = 0;
      anioVisible++;
    }
    renderizarCalendario(anioVisible, mesVisible);
  });
}

// Arranque inicial
inicializarControles();
renderizarCalendario(anioVisible, mesVisible);
