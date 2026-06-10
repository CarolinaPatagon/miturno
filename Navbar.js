"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/turnos", texto: "Turnos" },
  { href: "/pacientes", texto: "Pacientes" },
  { href: "/profesionales", texto: "Profesionales" },
  { href: "/practicas", texto: "Prácticas" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/login") return null;

  async function salir() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <header className="bg-primario-800 text-white">
      <div className="mx-auto max-w-6xl px-4 flex items-center justify-between h-14">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-lg tracking-tight">
            mi<span className="text-primario-100">TURNO</span>
          </Link>
          <nav className="flex gap-1">
            {enlaces.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                  pathname === e.href || (e.href !== "/" && pathname.startsWith(e.href))
                    ? "bg-primario-700 text-white"
                    : "text-primario-100 hover:bg-primario-700/60"
                }`}
              >
                {e.texto}
              </Link>
            ))}
          </nav>
        </div>
        <button onClick={salir} className="text-sm text-primario-100 hover:text-white">
          Salir
        </button>
      </div>
    </header>
  );
}
