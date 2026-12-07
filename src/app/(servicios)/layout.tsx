import React from 'react';
import localFont from 'next/font/local';
import { SITE_CONFIG } from '../../../content/config';
import { getMedicalBusinessSchema } from '../../../lib/seo/jsonld';

/*
 * Molde de las páginas de servicio (vesícula, hernia, aparato digestivo).
 * Sin el menú del sitio: quien llega de un anuncio no se distrae.
 * Tipografía: Manrope variable, alojada en el propio sitio (./fuentes, solo latín: cubre el español).
 * Se precarga y va con font-display: optional, así el texto NUNCA brinca (CLS): si la fuente no
 * llega en los primeros ~100 ms, esa visita se queda con la letra del sistema y la siguiente ya la
 * trae de caché. Con «swap» el diseño se movía al llegar Manrope (CLS 0.24 en PageSpeed, 7-dic-2026):
 * la letra de respaldo de Arial no existe en Android ni en Linux. Sin Google Fonts: next/font/google
 * truena con Turbopack en Next 16.1.6.
 */

const manrope = localFont({
  src: './fuentes/manrope-latin.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'optional',
  preload: true,
  adjustFontFallback: 'Arial',
  variable: '--font-manrope',
});

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${manrope.variable} min-h-screen bg-white font-[family-name:var(--font-cuerpo)] text-[var(--texto)] antialiased`}
      style={
        {
          '--tinta': '#0E2433',
          '--texto': '#1C2B36',
          '--suave': '#4A5B66',
          '--linea': '#DCE5E9',
          '--hueso': '#F1F5F6',
          '--acento': '#0B7C8E',
          '--acento-fuerte': '#086675',
          '--acento-suave': '#E3F3F5',
          '--font-titulo': 'var(--font-manrope), ui-sans-serif, system-ui, sans-serif',
          '--font-cuerpo': 'var(--font-manrope), ui-sans-serif, system-ui, sans-serif',
        } as React.CSSProperties
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getMedicalBusinessSchema()) }}
      />
      {children}
      <footer className="border-t border-[var(--linea)] bg-[var(--hueso)] pb-28 pt-12 md:pb-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 text-[15px] text-[var(--suave)] sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="font-[family-name:var(--font-titulo)] text-lg font-bold text-[var(--tinta)]">{SITE_CONFIG.doctor}</p>
            <p className="mt-1">Cirujano general</p>
            <p className="mt-3">
              Cédula profesional {SITE_CONFIG.credentials.cedulaProfesional}
              <br />
              Cédula de especialidad {SITE_CONFIG.credentials.cedulaEspecialidad}
            </p>
          </div>
          <div>
            <p className="font-bold text-[var(--tinta)]">Tepic</p>
            <p>Paseo de la Loma 407, Centro</p>
            <p className="mt-3 font-bold text-[var(--tinta)]">Puerto Vallarta</p>
            <p>Hospital CMQ Premiere, Av. Francisco Villa 1749</p>
          </div>
          <div>
            <p className="font-bold text-[var(--tinta)]">WhatsApp y teléfono</p>
            <p>311 105 0399</p>
            <p className="mt-3">
              <a href="/" className="font-semibold text-[var(--acento)] underline-offset-4 hover:underline">
                bahiasurgery.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
