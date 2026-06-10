import { NextResponse } from "next/server";
import { tokenEsperado, COOKIE_SESION } from "@/lib/auth";

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  // Rutas publicas
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/login") ||
    pathname.startsWith("/api/recordatorios") ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  const cookie = req.cookies.get(COOKIE_SESION)?.value;
  const esperado = await tokenEsperado();

  if (cookie === esperado) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
