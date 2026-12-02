import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONFIG } from '../../../../content/config';
import {
  Aparecer,
  Autoevaluacion,
  BotonWA,
  Cabecera,
  Comparador,
  IconoWhatsApp,
} from '../../../../components/servicios/interactivos';

/*
 * Página de servicio: cirugía de vesícula.
 * Recibe el grupo «Vesícula» de la campaña de búsqueda de Tepic.
 * Texto aprobado por Funnel Go el 1-dic-2026 (borrador sin pitch):
 * clientes/dr-jorge-parra/landing/vesicula/04-copy.md
 *
 * MOSTRAR_PENDIENTES marca en amarillo lo que el Dr. Parra tiene que confirmar.
 * Antes de publicar: false, y se borra lo que no confirme.
 */
const MOSTRAR_PENDIENTES = true;

const TEL = SITE_CONFIG.phone;
const MENSAJE = 'Hola, Dr. Parra. Vi su anuncio y quiero una valoración por problemas de vesícula.';
const BOTON = 'Quiero mi valoración de vesícula';
const MAPS_TEPIC = 'https://www.google.com/maps/search/?api=1&query=Dr.%20Jorge%20Arturo%20Parra%20Monroy&query_place_id=ChIJPTIDFRU3J4QRbdAR2rjcJig';
const MAPS_PV = 'https://www.google.com/maps/search/?api=1&query=Dr.%20Jorge%20Parra&query_place_id=ChIJQ6wBdlBFIYQRHAUGBB9j4cQ';
const SEP = 'https://www.cedulaprofesional.sep.gob.mx/';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'Cirugía de Vesícula en Tepic y Puerto Vallarta | Dr. Jorge Parra',
  description:
    'Piedras en la vesícula: valoración y cirugía por laparoscopía con el Dr. Jorge Arturo Parra Monroy, cirujano general. Consulta en Tepic y Puerto Vallarta.',
  alternates: { canonical: '/cirugia-de-vesicula' },
  openGraph: {
    title: 'Cirugía de vesícula por laparoscopía | Dr. Jorge Parra',
    description: 'Vuelve a comer sin miedo al cólico. Consulta en Tepic y Puerto Vallarta.',
    url: `${SITE_CONFIG.url}/cirugia-de-vesicula`,
    images: ['/images/cirugia-laparoscopica.jpg'],
    locale: 'es_MX',
    type: 'website',
  },
};

/* ---------- piezas pequeñas ---------- */

function Confirmar({ children }: { children: React.ReactNode }) {
  if (!MOSTRAR_PENDIENTES) return <>{children}</>;
  return (
    <span className="rounded bg-amber-100 px-0.5 text-slate-900 underline decoration-amber-500 decoration-dotted underline-offset-4">
      {children}
      <sup className="ml-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">confirmar</sup>
    </span>
  );
}

function Estrellas({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-amber-400 ${className}`} aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[1em] w-[1em]" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

function Ceja({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <p className={`text-sm font-bold uppercase tracking-[0.14em] ${claro ? 'text-[#7FD3E0]' : 'text-[var(--acento)]'}`}>
      {children}
    </p>
  );
}

function H2({ children, claro = false, className = '' }: { children: React.ReactNode; claro?: boolean; className?: string }) {
  return (
    <h2
      className={`mt-3 text-balance font-[family-name:var(--font-titulo)] text-[2rem] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl ${
        claro ? 'text-white' : 'text-[var(--tinta)]'
      } ${className}`}
    >
      {children}
    </h2>
  );
}

function PruebaBajoBoton({ claro = false }: { claro?: boolean }) {
  return (
    <p className={`mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] ${claro ? 'text-slate-300' : 'text-[var(--suave)]'}`}>
      <Estrellas /> <strong className={claro ? 'text-white' : 'text-[var(--tinta)]'}>5.0</strong> · 47 reseñas en Tepic y 31 en
      Puerto Vallarta · Cédula de especialidad 7013561
    </p>
  );
}

/* ---------- contenido ---------- */

const SINTOMAS = [
  'Comes verduras con pollo y aun así no sabes qué más comer.',
  'Ya te dio el cólico más de una vez.',
  'El dolor se te va a la espalda.',
  'Te sientes inflamado debajo de la costilla.',
  'Has terminado vomitando por el dolor.',
];

const FALLAS = [
  { t: 'Esperar y aguantar', d: 'El cólico regresa, y cada vez puede ser peor.' },
  {
    t: 'Los remedios',
    d: (
      <>
        Mucha gente pregunta si con un tratamiento naturista se evita la operación.{' '}
        <Confirmar>Te pueden calmar un rato; las piedras no se van.</Confirmar>
      </>
    ),
  },
  { t: 'La cirugía abierta', d: 'Una herida grande y semanas sin poder trabajar ni cargar.' },
  { t: 'Que nadie te siga después', d: 'Te operan, te dan de alta y, si algo duele, ya no sabes a quién preguntarle.' },
];

const SOLUCION = [
  { t: 'Te valora él mismo', d: 'Revisa tus estudios y te dice si tu vesícula se tiene que operar.' },
  {
    t: 'Opera por laparoscopía',
    d: (
      <>
        Por heridas pequeñas, sin abrir. <Confirmar>La recuperación suele ser más rápida que en la cirugía abierta.</Confirmar>
      </>
    ),
  },
  { t: 'Te sigue él mismo después', d: 'El cirujano que te operó es el que te ve en tus consultas de seguimiento.' },
  { t: 'En tu ciudad', d: 'Consulta en Tepic y en Puerto Vallarta.' },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: '¿Se pueden quitar las piedras sin operación?',
    a: (
      <Confirmar>
        La dieta y los remedios pueden calmar el dolor un tiempo, pero no quitan las piedras. En tu valoración el Dr. Parra revisa
        tu caso y te dice qué te conviene.
      </Confirmar>
    ),
  },
  {
    q: 'Tengo una piedra pero no me duele, ¿me tengo que operar?',
    a: <Confirmar>Depende de tu caso: del tamaño, de tus síntomas y de tus estudios. Eso se decide en consulta, no por internet.</Confirmar>,
  },
  { q: '¿Cuánto cuesta la cirugía?', a: <Confirmar>Depende de tu caso. En tu valoración te damos el presupuesto completo, sin sorpresas.</Confirmar> },
  { q: '¿Dónde me operan?', a: <Confirmar>[Pendiente: en Tepic o en el Hospital CMQ Riviera Nayarit, en Bucerías.]</Confirmar> },
  {
    q: '¿Cuándo puedo volver a trabajar?',
    a: (
      <Confirmar>
        Por laparoscopía la recuperación suele ser más rápida que con cirugía abierta. El Dr. Parra te dice los días exactos según el
        trabajo que haces.
      </Confirmar>
    ),
  },
  { q: '¿Voy a poder comer de todo después?', a: <Confirmar>En tus consultas de seguimiento el Dr. Parra te dice cómo ir regresando a tu comida normal.</Confirmar> },
  { q: '¿Y si después me sigue doliendo?', a: 'Le escribes a quien te operó. El seguimiento lo hace el mismo Dr. Parra.' },
];

export default function CirugiaDeVesiculaPage() {
  return (
    <>
      <Cabecera telefono={TEL} mensaje={MENSAJE} />

      <main className="text-[17px] leading-[1.65] md:text-lg">
        {/* ============ PRIMERA PANTALLA ============ */}
        <section className="relative overflow-hidden bg-[var(--hueso)] pb-14 pt-24 md:pb-24 md:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(11,124,142,0.18),transparent_65%)]"
          />
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-[1.05fr_1fr] md:gap-x-14 lg:px-8">
            <div className="md:col-start-1 md:row-start-1 md:self-end">
              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--linea)] bg-white px-4 py-2 text-[14px] font-semibold text-[var(--tinta)]">
                Cirujano general en Tepic y Puerto Vallarta
                <span className="hidden text-slate-300 sm:inline" aria-hidden="true">|</span>
                <Estrellas /> 5.0 con 78 reseñas en Google
              </p>
              <h1 className="mt-6 text-balance font-[family-name:var(--font-titulo)] text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--tinta)] md:text-[3.6rem]">
                Piedras en la vesícula: <span className="text-[var(--acento)]">vuelve a comer sin miedo al cólico</span>, con cirugía por
                laparoscopía
              </h1>
              <p className="mt-5 max-w-xl text-lg text-[var(--suave)] md:text-xl">
                Si ya te dijeron que tienes piedras, cada comida es una apuesta. Te contamos por qué cuidarte no basta y qué sí te devuelve
                la tranquilidad.
              </p>
            </div>

            <div className="relative row-start-2 md:col-start-2 md:row-span-2 md:row-start-1">
              <div className="overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(14,36,51,0.55)]">
                <Image
                  src="/images/cirugia-laparoscopica.jpg"
                  alt="El Dr. Jorge Parra y su equipo operando por laparoscopía"
                  width={964}
                  height={725}
                  priority
                  sizes="(min-width: 768px) 520px, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_50px_-20px_rgba(14,36,51,0.5)] md:-left-8 md:bottom-8">
                <span className="font-[family-name:var(--font-titulo)] text-3xl font-extrabold text-[var(--tinta)]">5.0</span>
                <span className="text-sm leading-tight text-[var(--suave)]">
                  <Estrellas className="text-base" />
                  <br />
                  78 reseñas en Google
                </span>
              </div>
            </div>

            <div className="mt-4 md:col-start-1 md:row-start-2 md:mt-8 md:self-start">
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="vesicula_hero" className="w-full sm:w-auto" />
              <PruebaBajoBoton />
            </div>
          </div>

          <div className="relative mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
            <ul className="grid gap-3 text-[15px] text-[var(--tinta)] sm:grid-cols-3">
              {['Cirugía por laparoscopía, sin abrir', 'Fellow en cirugía laparoscópica en Barcelona', 'Consulta en Tepic y Puerto Vallarta'].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 font-semibold">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[var(--acento)] text-sm text-white" aria-hidden="true">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ PROBLEMA + AUTOEVALUACIÓN ============ */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
            <Aparecer>
              <Ceja>Lo que nos cuentan</Ceja>
              <H2>¿Ya no sabes qué comer?</H2>
              <div className="mt-8 space-y-5 font-[family-name:var(--font-titulo)] text-2xl font-semibold leading-snug text-[var(--tinta)] md:text-[1.7rem]">
                <p>“Comes verduras con pollo y aun así no sabes qué más comer.”</p>
                <p className="md:pl-8">“Ya te dio el cólico dos veces y no sabes cuándo viene el siguiente.”</p>
                <p className="md:pl-16">“El dolor se te va a la espalda y una noche terminas vomitando.”</p>
              </div>
              <p className="mt-8 text-[var(--suave)]">
                Y cada vez que alguien te invita a comer, piensas lo mismo: <strong className="text-[var(--tinta)]">¿y si me pega aquí?</strong>
              </p>
            </Aparecer>
            <Aparecer retraso={120}>
              <Autoevaluacion sintomas={SINTOMAS} telefono={TEL} mensaje={MENSAJE} textoBoton={BOTON} source="vesicula_autoevaluacion" />
            </Aparecer>
          </div>
        </section>

        {/* ============ LA SOLUCIÓN ============ */}
        <section className="bg-[var(--tinta)] py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-end lg:px-8">
            <Aparecer>
              <Ceja claro>La verdad sobre la dieta</Ceja>
              <H2 claro>La dieta te calma, pero no quita las piedras</H2>
            </Aparecer>
            <Aparecer retraso={120} className="space-y-4 text-lg text-slate-200">
              <p>
                Cuidarte ayuda a que duela menos. <Confirmar>Pero las piedras siguen ahí.</Confirmar>
              </p>
              <p>Por eso tantas personas viven años «a dieta» esperando el siguiente cólico.</p>
              <p className="border-l-4 border-[#7FD3E0] pl-4 text-xl font-semibold text-white">
                <Confirmar>Cuando ya te dijeron que tienes piedras y te duelen, lo que las quita es la cirugía de vesícula.</Confirmar>
              </p>
            </Aparecer>
          </div>
        </section>

        {/* ============ MECANISMO HÉROE ============ */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Aparecer className="max-w-3xl">
              <Ceja>Por qué esta vez sí</Ceja>
              <H2>Un solo cirujano, de la consulta al alta</H2>
            </Aparecer>

            <Aparecer retraso={80} className="mt-10">
              <ol className="grid gap-4 md:grid-cols-3">
                {[
                  ['Valoración', 'Te revisa él mismo y te dice si tu vesícula se tiene que operar.'],
                  ['Cirugía por laparoscopía', 'Por heridas pequeñas, sin abrir.'],
                  ['Seguimiento', 'Te ve el mismo cirujano que te operó.'],
                ].map(([t, d], i) => (
                  <li key={t} className="relative overflow-hidden rounded-2xl bg-[var(--hueso)] p-6">
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 -top-6 font-[family-name:var(--font-titulo)] text-[7rem] font-extrabold leading-none text-[var(--acento)]/10"
                    >
                      {i + 1}
                    </span>
                    <p className="relative font-[family-name:var(--font-titulo)] text-xl font-bold text-[var(--tinta)]">{t}</p>
                    <p className="relative mt-2 text-[var(--suave)]">{d}</p>
                  </li>
                ))}
              </ol>
            </Aparecer>

            <Aparecer retraso={140} className="mt-14">
              <Comparador antes={FALLAS} despues={SOLUCION} etiquetaAntes="Lo que suele fallar" etiquetaDespues="Cómo lo resuelve el Dr. Parra" />
            </Aparecer>
          </div>
        </section>

        {/* ============ CREDENCIALES ============ */}
        <section className="bg-[var(--hueso)] py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-[minmax(0,380px)_1fr] md:items-center lg:px-8">
            <Aparecer className="relative mx-auto w-full max-w-[340px] md:max-w-none">
              <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-white to-[var(--acento-suave)]">
                <Image
                  src="/images/dr-jorge-parra.png"
                  alt="Dr. Jorge Arturo Parra Monroy, cirujano general"
                  width={900}
                  height={900}
                  sizes="(min-width: 768px) 380px, 340px"
                  className="h-auto w-full"
                />
              </div>
            </Aparecer>
            <Aparecer retraso={100}>
              <Ceja>Quién te va a operar</Ceja>
              <H2>Dr. Jorge Arturo Parra Monroy</H2>
              <p className="mt-2 text-lg text-[var(--suave)]">Cirujano general</p>
              <ol className="mt-8 space-y-0 border-l-2 border-[var(--linea)]">
                {[
                  ['Universidad de Guadalajara', 'Egresado.'],
                  ['Hospital Civil de Tepic', 'Especialidad en Cirugía General.'],
                  ['Hospital Sant Pau, Barcelona', 'Fellow de Cirugía Laparoscópica, avalado por la Universidad Autónoma de Barcelona.'],
                  [
                    'Asociaciones',
                    'Miembro de la Asociación Mexicana de Cirugía General, con certificación vigente como cirujano general, y de la Asociación Mexicana de Cirugía Endoscópica.',
                  ],
                ].map(([t, d]) => (
                  <li key={t} className="relative pb-6 pl-6 last:pb-0">
                    <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-white bg-[var(--acento)]" />
                    <p className="font-bold text-[var(--tinta)]">{t}</p>
                    <p className="text-[var(--suave)]">{d}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="rounded-xl border border-[var(--linea)] bg-white px-4 py-2 text-[15px]">
                  Cédula profesional <strong className="text-[var(--tinta)]">9929191</strong>
                </span>
                <span className="rounded-xl border border-[var(--linea)] bg-white px-4 py-2 text-[15px]">
                  Cédula de especialidad <strong className="text-[var(--tinta)]">7013561</strong>
                </span>
                <a href={SEP} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold text-[var(--acento)] underline underline-offset-4">
                  Verifícalas en la SEP →
                </a>
              </div>
            </Aparecer>
          </div>
        </section>

        {/* ============ BENEFICIOS ============ */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Aparecer className="max-w-3xl">
              <Ceja>Después de la cirugía</Ceja>
              <H2>Lo que cambia cuando ya no tienes la vesícula enferma</H2>
            </Aparecer>
            <div className="mt-10 grid gap-4 md:grid-cols-6">
              {[
                { t: 'Vuelves a comer tranquilo', d: 'Te sientas a comer sin estar pensando en el cólico.', c: 'md:col-span-4 bg-[var(--tinta)] text-white' },
                { t: 'Sin la duda', d: 'Dejas de esperar cuándo viene el siguiente dolor.', c: 'md:col-span-2 bg-[var(--acento-suave)]' },
                {
                  t: 'De regreso a tu rutina',
                  d: (
                    <>
                      Regresas a tu trabajo y a lo tuyo. <Confirmar>Los días exactos te los da según lo que haces.</Confirmar>
                    </>
                  ),
                  c: 'md:col-span-3 bg-[var(--hueso)]',
                },
                { t: 'Sin sorpresas', d: 'Sabes desde la consulta qué va a pasar, dónde y quién te opera.', c: 'md:col-span-3 bg-[var(--hueso)]' },
              ].map((b, i) => (
                <Aparecer key={b.t} retraso={i * 80} className={`rounded-2xl p-6 md:p-8 ${b.c}`}>
                  <p className="font-[family-name:var(--font-titulo)] text-2xl font-bold">{b.t}</p>
                  <p className={`mt-2 ${b.c.includes('text-white') ? 'text-slate-200' : 'text-[var(--suave)]'}`}>{b.d}</p>
                </Aparecer>
              ))}
            </div>
          </div>
        </section>

        {/* ============ PRUEBA ============ */}
        <section className="bg-[var(--hueso)] py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Aparecer className="max-w-3xl">
              <Ceja>Lo que dicen sus pacientes</Ceja>
              <H2>78 personas ya le dieron 5 estrellas en Google</H2>
            </Aparecer>
            <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1fr_1.2fr]">
              {[
                { n: '47', lugar: 'Tepic', dir: 'Paseo de la Loma 407', url: MAPS_TEPIC },
                { n: '31', lugar: 'Puerto Vallarta', dir: 'Hospital CMQ Premiere', url: MAPS_PV },
              ].map((r, i) => (
                <Aparecer key={r.lugar} retraso={i * 80} className="rounded-2xl bg-white p-6 md:p-8">
                  <p className="font-[family-name:var(--font-titulo)] text-6xl font-extrabold tracking-tight text-[var(--tinta)]">5.0</p>
                  <Estrellas className="mt-2 text-xl" />
                  <p className="mt-3 font-bold text-[var(--tinta)]">
                    {r.n} reseñas · {r.lugar}
                  </p>
                  <p className="text-[var(--suave)]">{r.dir}</p>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-[var(--acento)] underline underline-offset-4">
                    Ver reseñas en Google →
                  </a>
                </Aparecer>
              ))}
              <Aparecer retraso={160} className="flex flex-col justify-center rounded-2xl bg-[var(--tinta)] p-6 text-white md:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#7FD3E0]">Lo que más repiten</p>
                <p className="mt-3 font-[family-name:var(--font-titulo)] text-2xl font-semibold leading-snug">
                  “Explica muy bien en consulta.”
                </p>
                <p className="mt-2 font-[family-name:var(--font-titulo)] text-2xl font-semibold leading-snug">
                  “Seguimiento de principio a fin.”
                </p>
                <p className="mt-4 text-sm text-slate-400">Resumen de reseñas de Google Maps, revisado el 1 de diciembre de 2026.</p>
              </Aparecer>
            </div>
          </div>
        </section>

        {/* ============ OFERTA ============ */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl bg-[var(--tinta)] text-white">
              <Image
                src="/images/cirugia-laparoscopica.jpg"
                alt=""
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover opacity-20"
              />
              <div className="relative grid gap-10 p-6 md:grid-cols-[1.1fr_1fr] md:p-12">
                <Aparecer>
                  <Ceja claro>Tu valoración</Ceja>
                  <H2 claro>En tu valoración sales sabiendo qué hacer con tu vesícula</H2>
                  <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="vesicula_oferta" variante="claro" className="mt-8 w-full sm:w-auto" />
                  <PruebaBajoBoton claro />
                </Aparecer>
                <Aparecer retraso={120}>
                  <ol className="space-y-4">
                    {[
                      <Confirmar key="a">Revisa tus estudios. Si todavía no tienes ultrasonido, te dice cuál hacerte.</Confirmar>,
                      <span key="b">Te explica si tu vesícula se tiene que operar y por qué.</span>,
                      <Confirmar key="c">Si sí, te dice cómo sería la cirugía, dónde y cuánto cuesta todo.</Confirmar>,
                    ].map((it, i) => (
                      <li key={i} className="flex gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white font-[family-name:var(--font-titulo)] font-extrabold text-[var(--tinta)]">
                          {i + 1}
                        </span>
                        <span className="pt-1 text-slate-100">{it}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      { c: 'Tepic', d: 'Paseo de la Loma 407, Centro', u: MAPS_TEPIC },
                      { c: 'Puerto Vallarta', d: 'Hospital CMQ Premiere', u: MAPS_PV },
                    ].map((l) => (
                      <a
                        key={l.c}
                        href={l.u}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-2xl border border-white/20 p-4 transition-colors hover:bg-white/10"
                      >
                        <p className="font-bold text-white">{l.c}</p>
                        <p className="text-[15px] text-slate-300">{l.d}</p>
                        <p className="mt-2 text-sm font-semibold text-[#7FD3E0]">
                          Cómo llegar <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </p>
                      </a>
                    ))}
                  </div>
                </Aparecer>
              </div>
            </div>
          </div>
        </section>

        {/* ============ QUITAR RIESGO (sin garantía) ============ */}
        <section className="pb-20 md:pb-28">
          <Aparecer className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--acento-suave)] text-2xl text-[var(--acento)]" aria-hidden="true">
              ✓
            </span>
            <H2 className="mt-5">Si no te tienes que operar, te lo decimos</H2>
            <p className="mt-5 text-lg text-[var(--suave)]">
              <Confirmar>No todas las piedras se operan. Si en tu caso no hace falta, el Dr. Parra te lo dice y te explica cómo cuidarte.</Confirmar>
            </p>
            <p className="mt-3 text-lg text-[var(--suave)]">Lo que sí no conviene es seguir esperando el siguiente cólico sin saber qué tienes.</p>
          </Aparecer>
        </section>

        {/* ============ SIGUIENTE PASO ============ */}
        <section className="bg-[var(--hueso)] py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Aparecer className="max-w-3xl">
              <Ceja>Cómo agendar</Ceja>
              <H2>Así agendas, en menos de un minuto</H2>
            </Aparecer>
            <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
              <span aria-hidden="true" className="absolute left-[22px] top-2 h-[calc(100%-1rem)] w-0.5 bg-[var(--linea)] md:left-0 md:top-[22px] md:h-0.5 md:w-full" />
              {[
                'Tocas el botón y se abre WhatsApp con tu mensaje ya escrito.',
                <span key="2">
                  Te contesta el equipo del Dr. Parra y te da fecha en Tepic o en Puerto Vallarta.{' '}
                  <Confirmar>[Pendiente: quién contesta y en qué horario.]</Confirmar>
                </span>,
                'Llegas a tu consulta con tus estudios, si los tienes.',
                'Sales sabiendo si te tienes que operar, cómo y cuándo.',
              ].map((paso, i) => (
                <Aparecer key={i} retraso={i * 90} className="relative flex gap-5 md:block">
                  <span className="relative z-10 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[var(--acento)] font-[family-name:var(--font-titulo)] text-lg font-extrabold text-white ring-8 ring-[var(--hueso)]">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-[var(--texto)] md:mt-5 md:pt-0">{paso}</p>
                </Aparecer>
              ))}
            </ol>
            <div className="mt-12">
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="vesicula_pasos" className="w-full sm:w-auto" />
            </div>
          </div>
        </section>

        {/* ============ PREGUNTAS FRECUENTES ============ */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1fr_1.6fr] lg:px-8">
            <Aparecer>
              <Ceja>Dudas</Ceja>
              <H2>Preguntas frecuentes</H2>
              <p className="mt-4 text-[var(--suave)]">¿Tienes otra? Escríbele al Dr. Parra por WhatsApp.</p>
            </Aparecer>
            <div className="divide-y divide-[var(--linea)] border-y border-[var(--linea)]">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-[family-name:var(--font-titulo)] text-xl font-bold text-[var(--tinta)] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[var(--linea)] text-xl text-[var(--acento)] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pr-12 pt-3 text-[var(--suave)]">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ P. D. ============ */}
        <section className="pb-24 md:pb-32">
          <Aparecer className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[var(--linea)] p-6 md:p-10">
              <p className="text-lg text-[var(--texto)]">
                <strong className="font-[family-name:var(--font-titulo)] text-[var(--tinta)]">P. D.</strong> Si ya te dijeron que tienes piedras en la
                vesícula, cuidarte te calma pero no las quita. En una valoración con el Dr. Parra sales sabiendo si te tienes que operar, cómo
                sería por laparoscopía y quién te va a dar seguimiento. Lo que pierdes si esperas es seguir comiendo con miedo al siguiente
                cólico.
              </p>
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="vesicula_pd" className="mt-8 w-full sm:w-auto" />
              <PruebaBajoBoton />
            </div>
          </Aparecer>
        </section>
      </main>

      {/* ============ BARRA FIJA EN CELULAR ============ */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[var(--linea)] bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={`tel:+${TEL}`}
          className="flex min-h-[52px] flex-1 items-center justify-center rounded-2xl border-2 border-[var(--tinta)] font-bold text-[var(--tinta)]"
        >
          Llamar
        </a>
        <BotonWA telefono={TEL} mensaje={MENSAJE} texto="WhatsApp" source="vesicula_barra" className="min-h-[52px] flex-[2] px-3" />
      </div>
    </>
  );
}
