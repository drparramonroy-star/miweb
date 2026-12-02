import React from 'react';
import { SITE_CONFIG } from '../../../content/config';
import { getMedicalBusinessSchema } from '../../../lib/seo/jsonld';

/*
 * Molde de las páginas de servicio (vesícula, hernia, aparato digestivo).
 * Sin el menú del sitio: quien llega de un anuncio no se distrae.
 * Tipografías: Bricolage Grotesque (títulos) y Figtree (texto).
 * BOCETO: se cargan de Google Fonts porque next/font/google truena con Turbopack en
 * Next 16.1.6. PENDIENTE antes de publicar: alojarlas en el sitio (next/font/local, woff2).
 */
const FUENTES =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Figtree:wght@400;600;700&display=swap';

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`min-h-screen bg-white font-[family-name:var(--font-cuerpo)] text-[var(--texto)] antialiased`}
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
          '--font-titulo': "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif",
          '--font-cuerpo': "'Figtree', ui-sans-serif, system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FUENTES} precedence="default" />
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
