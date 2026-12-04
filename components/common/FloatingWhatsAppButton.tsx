'use client';

import React, { useEffect, useState } from 'react';
import { trackWhatsAppClick } from '../../lib/analytics/events';

interface FloatingWhatsAppButtonProps {
  phone: string;
  message: string;
  label?: string;
  /** De dónde salió el clic, para la medición. */
  source?: string;
  /** Solo en escritorio (en las páginas de servicio el celular ya trae su barra fija). */
  soloEscritorio?: boolean;
}

/**
 * Botón flotante de WhatsApp.
 * Se esconde solo mientras haya otro botón de WhatsApp a la vista en la página, para no repetir
 * el mismo botón dos veces en pantalla. No cuenta los del menú de arriba (nav/header), que
 * siempre están visibles.
 */
export const FloatingWhatsAppButton = ({
  phone,
  message,
  label = '¿Dudas? Escríbenos',
  source = 'floating',
  soloEscritorio = false,
}: FloatingWhatsAppButtonProps) => {
  const [hayOtro, setHayOtro] = useState(true);
  const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    const UMBRAL = 0.2; // cuenta cuando se ve al menos una quinta parte del botón
    const visibles = new Set<Element>();
    // Un botón oculto (menú cerrado, pestaña sin abrir) no cuenta aunque esté "dentro" de la pantalla.
    const seVe = (el: Element) => {
      for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
        const s = getComputedStyle(n);
        if (s.display === 'none' || s.visibility === 'hidden') return false;
      }
      return true;
    };
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const r = e.intersectionRect;
          if (e.intersectionRatio >= UMBRAL && r.width > 0 && r.height > 0 && seVe(e.target)) visibles.add(e.target);
          else visibles.delete(e.target);
        }
        setHayOtro(visibles.size > 0);
      },
      { threshold: [0, UMBRAL, 1] },
    );
    const observados = new Set<Element>();
    const observar = () => {
      document.querySelectorAll('a[href*="wa.me"]').forEach((a) => {
        if (observados.has(a) || a.closest('[data-flotante-wa], nav, header, [data-wa-ignorar]')) return;
        observados.add(a);
        io.observe(a);
      });
      // Los que ya no existen (p. ej. un resultado que cambió) dejan de contar.
      let quitados = false;
      for (const a of observados) {
        if (!a.isConnected) {
          observados.delete(a);
          visibles.delete(a);
          io.unobserve(a);
          quitados = true;
        }
      }
      // Sin ningún otro botón en la página, el observador nunca avisa: se muestra de una vez.
      if (quitados || observados.size === 0) setHayOtro(visibles.size > 0);
    };
    observar();
    const mo = new MutationObserver(observar);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div
      data-flotante-wa
      className={`fixed bottom-6 right-6 z-50 items-center group transition-all duration-300 ${
        soloEscritorio ? 'hidden md:flex' : 'flex'
      } ${hayOtro ? 'pointer-events-none translate-y-4 opacity-0' : 'translate-y-0 opacity-100'}`}
      aria-hidden={hayOtro}
    >
      {/* Etiqueta (visible al pasar el mouse) */}
      <span className="mr-3 hidden rounded-full border border-slate-100 bg-white px-4 py-2 text-sm font-bold text-[#0F3C5C] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">
        {label}
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hayOtro ? -1 : 0}
        onClick={() => trackWhatsAppClick(source)}
        aria-label="Contactar por WhatsApp"
        className="flex transform items-center justify-center rounded-full bg-[#25D366] p-4 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#128C7E] active:scale-95"
      >
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
        </svg>
      </a>
    </div>
  );
};
