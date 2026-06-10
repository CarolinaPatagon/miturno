// Calcula los horarios libres de un profesional para una fecha y una practica.
function aMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function aHHMM(min) {
  const h = String(Math.floor(min / 60)).padStart(2, "0");
  const m = String(min % 60).padStart(2, "0");
  return `${h}:${m}`;
}

export function calcularSlots({ horarios, turnosOcupados, duracion, paso = 15 }) {
  const ocupados = turnosOcupados.map((t) => ({
    inicio: aMinutos(t.hora),
    fin: aMinutos(t.hora) + t.duracion,
  }));

  const slots = [];
  for (const h of horarios) {
    const inicio = aMinutos(h.horaInicio);
    const fin = aMinutos(h.horaFin);
    for (let t = inicio; t + duracion <= fin; t += paso) {
      const tFin = t + duracion;
      const choca = ocupados.some((o) => t < o.fin && tFin > o.inicio);
      if (!choca) slots.push(aHHMM(t));
    }
  }
  return slots;
}
