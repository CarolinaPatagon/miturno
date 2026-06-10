"use client";

import { useEffect, useRef, useState } from "react";

// Boton de microfono: convierte voz a texto usando el reconocimiento
// de voz del navegador (Chrome / Edge). El texto reconocido se agrega
// al campo a traves de onTexto(textoNuevo).
export default function DictadoVoz({ onTexto }) {
  const [grabando, setGrabando] = useState(false);
  const [soportado, setSoportado] = useState(true);
  const recRef = useRef(null);

  useEffect(() => {
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      setSoportado(false);
      return;
    }
    const rec = new SR();
    rec.lang = "es-AR";
    rec.continuous = true;
    rec.interimResults = false;

    rec.onresult = (e) => {
      let texto = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) texto += e.results[i][0].transcript;
      }
      if (texto.trim()) onTexto(texto.trim() + " ");
    };
    rec.onend = () => setGrabando(false);
    rec.onerror = () => setGrabando(false);

    recRef.current = rec;
    return () => rec.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!soportado) return null;

  function alternar() {
    if (grabando) {
      recRef.current?.stop();
      setGrabando(false);
    } else {
      try {
        recRef.current?.start();
        setGrabando(true);
      } catch {}
    }
  }

  return (
    <button
      type="button"
      onClick={alternar}
      title={grabando ? "Detener dictado" : "Dictar por voz"}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
        grabando
          ? "bg-red-600 text-white animate-pulse"
          : "bg-primario-100 text-primario-800 hover:bg-primario-500 hover:text-white"
      }`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3z" />
        <path d="M19 11a7 7 0 0 1-14 0H3a9 9 0 0 0 8 8.94V23h2v-3.06A9 9 0 0 0 21 11h-2z" />
      </svg>
      {grabando ? "Grabando... (tocá para parar)" : "Dictar"}
    </button>
  );
}
