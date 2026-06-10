import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enviarEmail, plantillaTurno } from "@/lib/mailer";

export const dynamic = "force-dynamic";

// GET /api/turnos?desde=2026-06-15&hasta=2026-06-21&profesionalId=...
export async function GET(req) {
  const sp = req.nextUrl.searchParams;
  const where = {};
  if (sp.get("desde") && sp.get("hasta")) {
    where.fecha = { gte: sp.get("desde"), lte: sp.get("hasta") };
  }
  if (sp.get("profesionalId")) where.profesionalId = sp.get("profesionalId");
  if (sp.get("fecha")) where.fecha = sp.get("fecha");

  const turnos = await prisma.turno.findMany({
    where,
    include: { paciente: true, profesional: true, practica: true },
    orderBy: [{ fecha: "asc" }, { hora: "asc" }],
  });
  return NextResponse.json(turnos);
}

export async function POST(req) {
  const data = await req.json();
  const { pacienteId, profesionalId, practicaId, fecha, hora } = data;
  if (!pacienteId || !profesionalId || !practicaId || !fecha || !hora) {
    return NextResponse.json({ error: "Faltan datos del turno" }, { status: 400 });
  }

  const practica = await prisma.practica.findUnique({ where: { id: practicaId } });

  const turno = await prisma.turno.create({
    data: {
      pacienteId,
      profesionalId,
      practicaId,
      fecha,
      hora,
      duracion: practica?.duracionMinutos || 30,
      notas: data.notas || null,
    },
    include: { paciente: true, profesional: true, practica: true },
  });

  // Email de confirmacion (si hay SMTP configurado y el paciente tiene email)
  enviarEmail({
    para: turno.paciente.email,
    asunto: `Turno reservado - ${turno.fecha} ${turno.hora} hs`,
    html: plantillaTurno({
      titulo: "Tu turno fue reservado",
      paciente: `${turno.paciente.nombre} ${turno.paciente.apellido}`,
      fecha: turno.fecha,
      hora: turno.hora,
      profesional: `${turno.profesional.nombre} ${turno.profesional.apellido}`,
      practica: turno.practica.nombre,
    }),
  }).catch(() => {});

  return NextResponse.json(turno, { status: 201 });
}
