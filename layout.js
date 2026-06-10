import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "miTURNO - Gestión de pacientes y turnos",
  description: "Gestor de pacientes, turnos e historia clínica para centros médicos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
