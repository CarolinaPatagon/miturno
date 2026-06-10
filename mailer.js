import nodemailer from "nodemailer";

function transporteConfigurado() {
  return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function enviarEmail({ para, asunto, html }) {
  if (!transporteConfigurado() || !para) return { enviado: false };
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: para,
      subject: asunto,
      html,
    });
    return { enviado: true };
  } catch (e) {
    console.error("Error enviando email:", e.message);
    return { enviado: false, error: e.message };
  }
}

export function plantillaTurno({ titulo, paciente, fecha, hora, profesional, practica, extra }) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
    <div style="background:#0f766e;color:#fff;padding:18px 24px">
      <h2 style="margin:0">miTURNO</h2>
    </div>
    <div style="padding:24px;color:#1e293b">
      <h3 style="margin-top:0">${titulo}</h3>
      <p>Hola <strong>${paciente}</strong>,</p>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:6px 0;color:#64748b">Fecha</td><td><strong>${fecha}</strong></td></tr>
        <tr><td style="padding:6px 0;color:#64748b">Hora</td><td><strong>${hora} hs</strong></td></tr>
        <tr><td style="padding:6px 0;color:#64748b">Profesional</td><td>${profesional}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b">Práctica</td><td>${practica}</td></tr>
      </table>
      ${extra ? `<p style="margin-top:16px">${extra}</p>` : ""}
      <p style="color:#64748b;font-size:13px;margin-top:24px">Si no podés asistir, por favor avisá al centro médico con anticipación.</p>
    </div>
  </div>`;
}
