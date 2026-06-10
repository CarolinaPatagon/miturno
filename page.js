"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EstadoBadge from "@/components/EstadoBadge";

function hoyISO() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });
}

export default function Inicio() {
  const [turnosHoy, setTurnosHoy] = useState([]);
  const [pacientes, setPacientes] = useState(0);
  const [espera, setEspera] = useState(0);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/turnos?fecha=${hoyISO()}`).then((r) => (r.ok ? r.json() : [])),
      fetch("/api/pacientes").then((r) => (r.ok ? r.json() : [])),
      fetch("/api/lista-espera").then((r) => (r.ok ? r.json() : [])),
    ]).then(([t, p, le]) => {
      setTurnosHoy(t);
      setPacientes(p.length);
      setEspera(le.length);
      setCargando(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Hoy en el centro</h1>
        <Link href="/turnos" className="boton">+ Nuevo turno</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="tarjeta p-5">
          <p className="text-sm text-slate-500">Turnos de hoy</p>
          <p className="text-3xl font-bold text-primario-800">{cargando ? "—" : turnosHoy.length}</p>
        </div>
        <div className="tarjeta p-5">
          <p className="text-sm text-slate-500">Pacientes registrados</p>
          <p className="text-3xl font-bold text-primario-800">{cargando ? "—" : pacientes}</p>
        </div>
        <div className="tarjeta p-5">
          <p className="text-sm text-slate-500">En lista de espera</p>
          <p className="text-3xl font-bold text-primario-800">{cargando ? "—" : espera}</p>
        </div>
      </div>

      <div className="tarjeta">
        <div className="px-5 py-4 border-b border-slate-200 font-semibold">Agenda de hoy</div>
        {cargando ? (
          <p className="p-5 text-sm text-slate-500">Cargando...</p>
        ) : turnosHoy.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">No hay turnos para hoy. Agendá uno desde la sección Turnos.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {turnosHoy.map((t) => (
              <li key={t.id} className="px-5 py-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="font-mono font-semibold text-primario-800">{t.hora}</span>
                  <Link href={`/pacientes/${t.pacienteId}`} className="font-medium hover:underline">
                    {t.paciente.apellido}, {t.paciente.nombre}
                  </Link>
                  <span className="text-slate-500">{t.practica.nombre}</span>
                  <span className="text-slate-400">· {t.profesional.apellido}</span>
                </div>
                <EstadoBadge estado={t.estado} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
