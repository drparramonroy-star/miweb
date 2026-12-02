'use client';

/*
 * Piezas con interacción de las páginas de servicio (vesícula, hernia, aparato digestivo).
 * Ligeras a propósito: nada de librerías, para no tocar la velocidad de carga.
 */

import React, { useEffect, useRef, useState } from 'react';
import { trackWhatsAppClick, pushEvent } from '../../lib/analytics/events';

/* ---------- Aparición suave al entrar en pantalla (apagada con reduced-motion) ---------- */
export function Aparecer({ children, className = '', retraso = 0 }: { children: React.ReactNode; className?: string; retraso?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Lo que ya está en pantalla (o arriba) se muestra de inmediato: nunca se queda en blanco.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight) {
      setVisible(true);
      return;
    }
    // Se dispara un poco ANTES de entrar en pantalla, para que al llegar ya esté visible.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px 15% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${retraso}ms` }}
      className={`transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Botón de WhatsApp (un mensaje por tema) ---------- */
export function BotonWA({
  telefono,
  mensaje,
  texto,
  source,
  variante = 'solido',
  sinFlecha = false,
  className = '',
}: {
  telefono: string;
  mensaje: string;
  texto: string;
  source: string;
  variante?: 'solido' | 'claro';
  sinFlecha?: boolean;
  className?: string;
}) {
  const url = `https://wa.me/${telefono.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
  const estilos =
    variante === 'solido'
      ? 'bg-[var(--acento)] text-white hover:bg-[var(--acento-fuerte)] shadow-[0_10px_30px_-10px_rgba(11,124,142,0.7)]'
      : 'bg-white text-[var(--tinta)] hover:bg-[var(--hueso)]';
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source)}
      className={`group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-2xl px-5 py-3 text-center text-[16px] font-bold leading-tight sm:px-6 sm:text-[17px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acento)] ${estilos} ${className}`}
    >
      <IconoWhatsApp className="h-6 w-6 flex-none" />
      <span>{texto}</span>
      {!sinFlecha && (
        <span aria-hidden="true" className="hidden transition-transform duration-200 group-hover:translate-x-1 sm:inline">
          →
        </span>
      )}
    </a>
  );
}

export function IconoWhatsApp({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
    </svg>
  );
}

/* ---------- Autoevaluación: «¿Te pasa esto?» ---------- */
export function Autoevaluacion({
  sintomas,
  telefono,
  mensaje,
  textoBoton,
  source,
  detalle = 'En una valoración sales sabiendo si tu vesícula se tiene que operar.',
}: {
  sintomas: string[];
  telefono: string;
  mensaje: string;
  textoBoton: string;
  source: string;
  /** Segundo renglón del resultado: cambia por tema. */
  detalle?: string;
}) {
  const [marcados, setMarcados] = useState<boolean[]>(sintomas.map(() => false));
  const total = marcados.filter(Boolean).length;
  // El evento sale después de actualizar el estado (nunca dentro del setState).
  const tocado = useRef(false);
  useEffect(() => {
    if (tocado.current) pushEvent('autoevaluacion', { tema: source, marcados: total });
  }, [total, source]);
  const alternar = (i: number) => {
    setMarcados((prev) => prev.map((m, j) => (j === i ? !m : m)));
    tocado.current = true;
  };
  return (
    <div className="rounded-2xl border border-[var(--linea)] bg-white p-5 shadow-[0_20px_60px_-30px_rgba(14,36,51,0.35)] md:p-8">
      <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[var(--acento)]">Toca lo que te pasa</p>
      <ul className="mt-5 grid gap-3">
        {sintomas.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => alternar(i)}
              aria-pressed={marcados[i]}
              className={`flex w-full items-start gap-3.5 rounded-xl border-2 px-4 py-3.5 text-left text-[16px] leading-snug transition-all duration-200 ${
                marcados[i]
                  ? 'border-[var(--acento)] bg-[var(--acento-suave)] text-[var(--tinta)]'
                  : 'border-[var(--linea)] bg-white text-[var(--texto)] hover:border-[var(--acento)]/50'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md border-2 transition-colors ${
                  marcados[i] ? 'border-[var(--acento)] bg-[var(--acento)] text-white' : 'border-slate-300'
                }`}
                aria-hidden="true"
              >
                {marcados[i] && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5">
                    <path d="M5 12l5 5L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              {s}
            </button>
          </li>
        ))}
      </ul>
      <div
        className={`grid transition-all duration-300 ${total > 0 ? 'mt-6 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        aria-live="polite"
      >
        <div className="overflow-hidden">
          <div className="rounded-2xl bg-[var(--tinta)] p-5 text-white md:p-6">
            <p className="text-lg font-bold">
              {total >= 2
                ? `Marcaste ${total}. No tienes que seguir viviendo así.`
                : 'Con una que te pase seguido, ya vale la pena saber qué tienes.'}
            </p>
            <p className="mt-1 text-slate-200">{detalle}</p>
            <BotonWA telefono={telefono} mensaje={mensaje} texto={textoBoton} source={source} variante="claro" className="mt-4 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Comparador: lo que suele fallar / cómo lo resuelve ---------- */
export function Comparador({
  antes,
  despues,
  etiquetaAntes,
  etiquetaDespues,
}: {
  antes: { t: string; d: React.ReactNode }[];
  despues: { t: string; d: React.ReactNode }[];
  etiquetaAntes: string;
  etiquetaDespues: string;
}) {
  const [lado, setLado] = useState<'antes' | 'despues'>('despues');
  const items = lado === 'antes' ? antes : despues;
  return (
    <div>
      <div role="tablist" className="grid w-full grid-cols-2 rounded-2xl bg-[var(--hueso)] p-1.5 sm:inline-grid sm:w-auto">
        {(['antes', 'despues'] as const).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={lado === k}
            onClick={() => {
              setLado(k);
              pushEvent('comparador', { lado: k });
            }}
            className={`rounded-xl px-3 py-2.5 text-[14px] font-bold leading-tight transition-all duration-200 md:px-6 md:text-base ${
              lado === k ? 'bg-white text-[var(--tinta)] shadow-sm' : 'text-[var(--suave)] hover:text-[var(--tinta)]'
            }`}
          >
            {k === 'antes' ? etiquetaAntes : etiquetaDespues}
          </button>
        ))}
      </div>
      <ul key={lado} className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((it, i) => (
          <li
            key={it.t}
            style={{ animationDelay: `${i * 60}ms` }}
            className={`animate-[entrar_.45s_ease-out_both] rounded-2xl border p-5 md:p-6 ${
              lado === 'antes' ? 'border-[var(--linea)] bg-white' : 'border-transparent bg-[var(--tinta)] text-white'
            }`}
          >
            <p className={`flex items-center gap-2 font-bold ${lado === 'antes' ? 'text-[var(--tinta)]' : 'text-white'}`}>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                  lado === 'antes' ? 'bg-slate-100 text-slate-500' : 'bg-[var(--acento)] text-white'
                }`}
              >
                {lado === 'antes' ? '✕' : '✓'}
              </span>
              {it.t}
            </p>
            <p className={`mt-2 text-[16px] leading-snug ${lado === 'antes' ? 'text-[var(--suave)]' : 'text-slate-200'}`}>{it.d}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Cabecera propia de las páginas de servicio ---------- */
export function Cabecera({ telefono, mensaje }: { telefono: string; mensaje: string }) {
  const [abajo, setAbajo] = useState(false);
  useEffect(() => {
    const f = () => setAbajo(window.scrollY > 480);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const url = `https://wa.me/${telefono.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        abajo ? 'bg-white/90 shadow-[0_1px_0_rgba(14,36,51,0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <img src="/images/logo-bahia.png" alt="Bahía Surgery" width={44} height={44} className="h-10 w-10 rounded-full md:h-11 md:w-11" />
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold text-[var(--tinta)]">Dr. Jorge Parra</span>
            <span className="block text-xs text-[var(--suave)]">Cirujano general · Tepic y Vallarta</span>
          </span>
        </a>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('cabecera')}
          className={`hidden items-center gap-2 rounded-xl bg-[var(--acento)] px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[var(--acento-fuerte)] md:inline-flex ${
            abajo ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
          }`}
        >
          <IconoWhatsApp className="h-4 w-4" /> Agenda tu valoración
        </a>
      </div>
    </header>
  );
}
