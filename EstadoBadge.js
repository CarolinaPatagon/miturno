const estilos = {
  PENDIENTE: "bg-amber-100 text-amber-800",
  CONFIRMADO: "bg-emerald-100 text-emerald-800",
  ATENDIDO: "bg-slate-200 text-slate-600",
  AUSENTE: "bg-red-100 text-red-700",
  CANCELADO: "bg-slate-100 text-slate-400 line-through",
};

export default function EstadoBadge({ estado }) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${estilos[estado] || ""}`}>
      {estado}
    </span>
  );
}
