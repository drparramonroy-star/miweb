/*
 * Bloque «Lo que te pasa» de las páginas de servicio:
 * tres momentos del día a día en tarjetas escalonadas + el pensamiento que se repite, en globo.
 */

import React from 'react';
import { Aparecer } from './interactivos';

export type Momento = { etiqueta: string; texto: React.ReactNode };

/** La parte de la frase que más duele, resaltada. */
export function Enfasis({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-[linear-gradient(transparent_62%,var(--acento-suave)_62%)] font-extrabold text-[var(--acento-fuerte)] [box-decoration-break:clone]">
      {children}
    </span>
  );
}

const DESFASE = ['md:mr-10', 'md:ml-10', 'md:mr-4 md:ml-4'];

export function MomentosDolor({ momentos, className = '' }: { momentos: Momento[]; className?: string }) {
  return (
    <ol className={`space-y-4 ${className}`}>
      {momentos.map((m, i) => (
        <li key={m.etiqueta} className={DESFASE[i % DESFASE.length]}>
          <Aparecer
            retraso={i * 110}
            className="flex items-start gap-4 rounded-2xl border border-[var(--linea)] bg-white p-5 shadow-[0_22px_50px_-34px_rgba(14,36,51,0.5)] transition-transform duration-300 hover:-translate-y-1 md:p-6"
          >
            <span
              aria-hidden="true"
              className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[var(--acento-suave)] text-[15px] font-extrabold text-[var(--acento)]"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[var(--suave)]">{m.etiqueta}</p>
              <p className="mt-1.5 text-[18px] font-semibold leading-snug text-[var(--tinta)] md:text-[19px]">{m.texto}</p>
            </div>
          </Aparecer>
        </li>
      ))}
    </ol>
  );
}

export function Pensamiento({ antes, frase, className = '' }: { antes: string; frase: string; className?: string }) {
  return (
    <Aparecer retraso={250} className={className}>
      <p className="max-w-md text-[16px] leading-snug text-[var(--suave)]">{antes}</p>
      <div className="relative mt-4 inline-block">
        <p className="rounded-[28px] rounded-bl-md bg-[var(--tinta)] px-6 py-4 text-[24px] font-extrabold leading-tight tracking-[-0.01em] text-white shadow-[0_24px_50px_-26px_rgba(14,36,51,0.7)] md:px-7 md:py-5 md:text-[30px]">
          {frase}
        </p>
        <span aria-hidden="true" className="absolute -bottom-2.5 left-7 h-4 w-4 rounded-full bg-[var(--tinta)]" />
        <span aria-hidden="true" className="absolute -bottom-6 left-4 h-2.5 w-2.5 rounded-full bg-[var(--tinta)]" />
      </div>
    </Aparecer>
  );
}
