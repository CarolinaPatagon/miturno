// Token de sesion: HMAC del email del admin con el secreto.
// Funciona tanto en Node (API routes) como en Edge (middleware).
export async function tokenEsperado() {
  const secreto = process.env.AUTH_SECRET || "miturno-secreto";
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secreto),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const firma = await crypto.subtle.sign("HMAC", key, enc.encode("miturno-admin"));
  return Array.from(new Uint8Array(firma))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const COOKIE_SESION = "miturno_sesion";
