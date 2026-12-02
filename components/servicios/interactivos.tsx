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

/* ---------- «¿Qué es lo que más te molesta?»: eliges una y ves el mensaje que le vas a mandar ---------- */
export type OpcionMolestia = {
  id: string;
  /** Lo que se lee en el botón, en primera persona. */
  etiqueta: string;
  /** Lo que revisa el Dr. Parra en ese caso (2 renglones). */
  texto: React.ReactNode;
  /** Mensaje completo de WhatsApp: el del tema + lo que eligió. */
  mensaje: string;
};

export function QueTePasa({
  opciones,
  telefono,
  mensajeGeneral,
  source,
  textoBoton = 'Enviar por WhatsApp',
}: {
  opciones: OpcionMolestia[];
  telefono: string;
  mensajeGeneral: string;
  source: string;
  textoBoton?: string;
}) {
  const [elegida, setElegida] = useState<string | null>(null);
  const resultado = useRef<HTMLDivElement>(null);
  const opcion = opciones.find((o) => o.id === elegida) ?? null;

  const elegir = (id: string) => {
    setElegida(id);
    pushEvent('que_te_pasa', { tema: source, opcion: id });
  };

  // En celular el resultado queda abajo de las opciones: lo acercamos sin brincos.
  useEffect(() => {
    if (!elegida || !resultado.current) return;
    const r = resultado.current.getBoundingClientRect();
    if (r.bottom > window.innerHeight) resultado.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [elegida]);

  return (
    <div className="rounded-2xl border border-[var(--linea)] bg-white p-5 shadow-[0_20px_60px_-30px_rgba(14,36,51,0.35)] md:p-7">
      <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[var(--acento)]">Cuéntanos qué te pasa</p>
      <p className="mt-2 text-[21px] font-extrabold leading-snug text-[var(--tinta)]">¿Qué es lo que más te molesta?</p>

      <div role="radiogroup" aria-label="¿Qué es lo que más te molesta?" className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {opciones.map((o) => {
          const activa = o.id === elegida;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={activa}
              onClick={() => elegir(o.id)}
              className={`group flex min-h-[64px] items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-[15.5px] font-semibold leading-snug transition-all duration-200 ${
                activa
                  ? 'border-[var(--acento)] bg-[var(--acento)] text-white shadow-[0_10px_24px_-12px_rgba(11,124,142,0.8)]'
                  : 'border-[var(--linea)] bg-[var(--hueso)] text-[var(--tinta)] hover:-translate-y-0.5 hover:border-[var(--acento)]/60 hover:bg-white'
              }`}
            >
              {o.etiqueta}
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 flex-none items-center justify-center rounded-full text-sm transition-all ${
                  activa ? 'bg-white text-[var(--acento)]' : 'bg-white text-[var(--suave)] group-hover:text-[var(--acento)]'
                }`}
              >
                {activa ? '✓' : '→'}
              </span>
            </button>
          );
        })}
      </div>

      <div ref={resultado} aria-live="polite" className="scroll-mb-24">
        {opcion ? (
          <div key={opcion.id} className="mt-5 animate-[entrar_.4s_ease-out_both] rounded-2xl bg-[var(--tinta)] p-5 text-white md:p-6">
            <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#7FD3E0]">Lo que revisa el Dr. Parra</p>
            <p className="mt-2 text-[16px] leading-snug text-slate-100">{opcion.texto}</p>

            <p className="mt-5 text-[13px] font-bold text-slate-300">Tu mensaje, ya escrito:</p>
            <div className="mt-2 rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-4 py-3 text-[15px] leading-snug text-[#1F2C34] shadow-sm">
              {opcion.mensaje}
            </div>

            <BotonWA
              telefono={telefono}
              mensaje={opcion.mensaje}
              texto={textoBoton}
              source={`${source}_${opcion.id}`}
              variante="claro"
              sinFlecha
              className="mt-4 w-full"
            />
          </div>
        ) : (
          <p className="mt-5 text-[15px] leading-snug text-[var(--suave)]">
            Elige una y te decimos qué revisa el Dr. Parra en tu caso.{' '}
            <a
              href={`https://wa.me/${telefono.replace(/\D/g, '')}?text=${encodeURIComponent(mensajeGeneral)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`${source}_directo`)}
              className="whitespace-nowrap font-bold text-[var(--acento)] underline underline-offset-4"
            >
              O escríbele directo →
            </a>
          </p>
        )}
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

/* ---------- Cabecera propia de las páginas de servicio ----------
 * Sin botón de WhatsApp: en escritorio lo hace el botón flotante (que se esconde cuando hay
 * otro botón a la vista) y en celular la barra fija de abajo. */
export function Cabecera() {
  const [abajo, setAbajo] = useState(false);
  useEffect(() => {
    const f = () => setAbajo(window.scrollY > 480);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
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
      </div>
    </header>
  );
}
