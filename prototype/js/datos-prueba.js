// Recurso actual y sus franjas horarias
const RECURSO_ACTUAL = {
  id: "sala-lovelace",
  nombre: "Sala Lovelace",
  franjas: ["08:30 - 11:00", "11:30 - 14:00", "15:00 - 18:30"],
};

// Días festivos no disponibles para reservar
const DIAS_FESTIVOS = [
  "2026-12-25",
  "2027-01-01",
  "2027-01-06",
  "2027-03-26",
  "2027-10-12",
  "2027-11-01",
  "2027-12-06",
  "2027-12-08",
];

// Convierte año, mes y día a formato AAAA-MM-DD
function formatearFechaISO(anio, mes, dia) {
  const mesStr = String(mes + 1).padStart(2, "0");
  const diaStr = String(dia).padStart(2, "0");
  return `${anio}-${mesStr}-${diaStr}`;
}

// Devuelve la fecha del día laborable número N contando desde mañana.
// Así las reservas de prueba siempre quedan en el futuro.
function obtenerDiaLaborable(numero) {
  const fecha = new Date();
  let contados = 0;
  let fechaISO = "";

  while (contados < numero) {
    fecha.setDate(fecha.getDate() + 1);
    fechaISO = formatearFechaISO(
      fecha.getFullYear(),
      fecha.getMonth(),
      fecha.getDate(),
    );

    const esFinDeSemana = fecha.getDay() === 0 || fecha.getDay() === 6;
    if (!esFinDeSemana && !DIAS_FESTIVOS.includes(fechaISO)) {
      contados++;
    }
  }

  return fechaISO;
}

// Reservas de prueba repartidas en varios meses a partir de hoy
const RESERVAS_PRUEBA = [
  // Día laborable 1: parcial
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(1),
    franja: "08:30 - 11:00",
    usuario: "cperez",
  },
  // Día laborable 2: completo
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(2),
    franja: "08:30 - 11:00",
    usuario: "alopez",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(2),
    franja: "11:30 - 14:00",
    usuario: "mgarcia",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(2),
    franja: "15:00 - 18:30",
    usuario: "jruiz",
  },
  // Día laborable 6: parcial
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(6),
    franja: "08:30 - 11:00",
    usuario: "jruiz",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(6),
    franja: "11:30 - 14:00",
    usuario: "cperez",
  },
  // Día laborable 15: completo
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(15),
    franja: "08:30 - 11:00",
    usuario: "mgarcia",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(15),
    franja: "11:30 - 14:00",
    usuario: "alopez",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(15),
    franja: "15:00 - 18:30",
    usuario: "dnavarro",
  },
  // Día laborable 18: parcial
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(18),
    franja: "15:00 - 18:30",
    usuario: "dnavarro",
  },
  // Día laborable 32: completo
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(32),
    franja: "08:30 - 11:00",
    usuario: "alopez",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(32),
    franja: "11:30 - 14:00",
    usuario: "mgarcia",
  },
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(32),
    franja: "15:00 - 18:30",
    usuario: "jruiz",
  },
  // Día laborable 36: parcial
  {
    recurso: "Sala Lovelace",
    fecha: obtenerDiaLaborable(36),
    franja: "11:30 - 14:00",
    usuario: "cperez",
  },
];
