import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '../../../../content/config';
import { Aparecer, BotonWA, Cabecera, Comparador, TarjetasMolestia, type OpcionMolestia } from '../../../../components/servicios/interactivos';
import { FloatingWhatsAppButton } from '../../../../components/common/FloatingWhatsAppButton';
import { Enfasis, MomentosDolor, Pensamiento } from '../../../../components/servicios/dolor';

/*
 * Página de servicio: cirugía de hernia (inguinal, umbilical, abdominal).
 * Recibe el grupo «Hernia» de la campaña de búsqueda de Tepic.
 * Texto aprobado por Funnel Go el 1-dic-2026 (borrador sin pitch):
 * clientes/dr-jorge-parra/landing/hernia/04-copy.md
 *
 * MOSTRAR_PENDIENTES marca en amarillo lo que el Dr. Parra tiene que confirmar.
 * Antes de publicar: false, y se borra lo que no confirme.
 */
const MOSTRAR_PENDIENTES = true;

/* Hernia sale después (falta que el Dr. Parra confirme lo amarillo). Mientras sea false, en el sitio
 * da 404 y no se indexa; la copia de revisión la enciende al desplegar (preparar.py). */
const PUBLICADA = false;

const TEL = SITE_CONFIG.phone;
const MENSAJE = 'Hola, Dr. Parra. Vi su anuncio y quiero una valoración por una hernia.';
const BOTON = 'Quiero que revisen mi hernia';
const MAPS_TEPIC = 'https://www.google.com/maps/search/?api=1&query=Dr.%20Jorge%20Arturo%20Parra%20Monroy&query_place_id=ChIJPTIDFRU3J4QRbdAR2rjcJig';
const MAPS_PV = 'https://www.google.com/maps/search/?api=1&query=Dr.%20Jorge%20Parra&query_place_id=ChIJQ6wBdlBFIYQRHAUGBB9j4cQ';
const SEP = 'https://www.cedulaprofesional.sep.gob.mx/';
const CONSEJO = 'https://www.cmcgac.org.mx/cgi-bin/DirectorioMedicos';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'Cirugía de Hernia en Tepic y Puerto Vallarta | Dr. Jorge Parra',
  description:
    'Hernia inguinal, umbilical o abdominal: valoración y cirugía con el Dr. Jorge Arturo Parra Monroy, cirujano general. Consulta en Tepic y Puerto Vallarta.',
  alternates: { canonical: '/cirugia-de-hernia' },
  robots: PUBLICADA ? undefined : { index: false, follow: false },
  openGraph: {
    title: 'Cirugía de hernia | Dr. Jorge Parra',
    description: 'Vuelve a cargar sin miedo a la bolita. Consulta en Tepic y Puerto Vallarta.',
    url: `${SITE_CONFIG.url}/cirugia-de-hernia`,
    images: ['/images/cirugia-laparoscopica.jpg'],
    locale: 'es_MX',
    type: 'website',
  },
};

/* ---------- piezas pequeñas ---------- */

function Confirmar({ children }: { children: React.ReactNode }) {
  if (!MOSTRAR_PENDIENTES) return <>{children}</>;
  return (
    <span data-confirmar className="rounded bg-amber-100 px-0.5 text-slate-900 underline decoration-amber-500 decoration-dotted underline-offset-4 [box-decoration-break:clone]">
      {children}
      <sup className="ml-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">confirmar</sup>
    </span>
  );
}

function Estrellas({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 align-[-0.12em] text-amber-400 ${className}`} aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[1em] w-[1em]" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

function Check({ claro = false }: { claro?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full ${claro ? 'bg-white/15 text-[#7FD3E0]' : 'bg-[var(--acento-suave)] text-[var(--acento)]'}`}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.5">
        <path d="M5 12l5 5L19 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Ceja({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <p className={`text-[13px] font-extrabold uppercase tracking-[0.16em] ${claro ? 'text-[#7FD3E0]' : 'text-[var(--acento)]'}`}>{children}</p>
  );
}

function H2({ children, claro = false, className = '' }: { children: React.ReactNode; claro?: boolean; className?: string }) {
  return (
    <h2
      className={`mt-3 text-balance text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.02em] md:text-[2.6rem] ${
        claro ? 'text-white' : 'text-[var(--tinta)]'
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/** Prueba debajo de cada botón: dos renglones que nunca se parten raro. */
function PruebaBajoBoton({ claro = false }: { claro?: boolean }) {
  return (
    <div className={`mt-4 space-y-1 text-[15px] leading-snug ${claro ? 'text-slate-300' : 'text-[var(--suave)]'}`}>
      <p className="whitespace-nowrap">
        <Estrellas /> <strong className={claro ? 'text-white' : 'text-[var(--tinta)]'}>5.0</strong> con 78 reseñas en Google
      </p>
      <p>Certificado por el Consejo Mexicano de Cirugía General</p>
    </div>
  );
}

const SECCION = 'py-16 md:py-24';
const ANCHO = 'mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8';

/* ---------- contenido ---------- */

const OPCIONES: OpcionMolestia[] = [
  {
    id: 'ingle',
    etiqueta: 'Tengo una bolita en la ingle',
    texto: (
      <>
        <Confirmar>Suele ser una hernia inguinal.</Confirmar> En tu valoración te dice qué tipo es, si se opera y cuándo conviene.
      </>
    ),
    mensaje: `${MENSAJE} Tengo una bolita en la ingle.`,
  },
  {
    id: 'ombligo',
    etiqueta: 'Tengo una bolita en el ombligo',
    texto: (
      <>
        <Confirmar>Suele ser una hernia umbilical.</Confirmar> En tu valoración te dice qué tipo es, si se opera y cuándo conviene.
      </>
    ),
    mensaje: `${MENSAJE} Tengo una bolita en el ombligo.`,
  },
  {
    id: 'cargar',
    etiqueta: 'Me duele al cargar o hacer fuerza',
    texto: <Confirmar>Te dice qué cuidar mientras tanto y cuándo conviene operarte para volver a cargar sin miedo.</Confirmar>,
    mensaje: `${MENSAJE} Me duele al cargar o hacer fuerza.`,
  },
  {
    id: 'diagnostico',
    etiqueta: 'Ya me dijeron que es hernia',
    texto: (
      <>
        Lleva tus estudios si los tienes. Sales sabiendo cómo sería la cirugía, dónde <Confirmar>y cuánto cuesta.</Confirmar>
      </>
    ),
    mensaje: `${MENSAJE} Ya me dijeron que es hernia.`,
  },
];

const FALLAS = [
  {
    t: 'Esperar y aguantar',
    d: (
      <>
        La hernia no se va. <Confirmar>Con el tiempo puede crecer.</Confirmar>
      </>
    ),
  },
  { t: 'La faja', d: <Confirmar>Te sostiene mientras la traes puesta; no cierra la hernia.</Confirmar> },
  { t: 'La cirugía abierta', d: <Confirmar>Una herida más grande y más tiempo sin poder cargar.</Confirmar> },
  { t: 'Que nadie te siga después', d: 'Si sientes una punzada o un bulto, ya no sabes a quién preguntarle.' },
];

const SOLUCION = [
  { t: 'Te valora él mismo', d: 'Revisa tu hernia y te dice qué tipo es, si se opera y cuándo conviene.' },
  {
    t: 'Opera por laparoscopía',
    d: (
      <>
        <Confirmar>Por heridas de menos de 1.5 cm. La recuperación suele ser más rápida que en la cirugía abierta.</Confirmar>
      </>
    ),
  },
  { t: 'Te sigue él mismo después', d: 'El cirujano que te operó es el que te ve en tus consultas de seguimiento.' },
  { t: 'En tu ciudad', d: 'Consulta en Tepic y en Puerto Vallarta.' },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Si la acomodo o uso faja, ¿se quita?',
    a: <Confirmar>No. Te ayuda a aguantar, pero la hernia sigue ahí. En tu valoración el Dr. Parra te dice qué te conviene.</Confirmar>,
  },
  {
    q: 'No me duele, ¿me tengo que operar?',
    a: (
      <Confirmar>
        Depende del tipo y del tamaño de tu hernia, y de lo que haces todos los días. Eso se decide en consulta, no por internet.
      </Confirmar>
    ),
  },
  {
    q: '¿Cuándo tengo que ir a urgencias?',
    a: <Confirmar>Si la bolita se pone dura, te duele mucho y ya no se mete, no esperes a la consulta: ve a urgencias.</Confirmar>,
  },
  { q: '¿Me ponen malla?', a: <Confirmar>[Pendiente: si usa malla y en qué casos.]</Confirmar> },
  { q: '¿Es con anestesia general?', a: <Confirmar>[Pendiente: qué anestesia usa.]</Confirmar> },
  { q: '¿Me voy a mi casa el mismo día?', a: <Confirmar>[Pendiente: si sales el mismo día o te quedas una noche.]</Confirmar> },
  {
    q: '¿Cuándo puedo volver a trabajar y a cargar?',
    a: (
      <Confirmar>
        Por laparoscopía la recuperación suele ser más rápida que con cirugía abierta. El Dr. Parra te dice los días exactos según el
        trabajo que haces y lo que cargas.
      </Confirmar>
    ),
  },
  { q: '¿Cuánto cuesta la cirugía?', a: <Confirmar>Depende de tu caso. En tu valoración te damos el presupuesto completo, sin sorpresas.</Confirmar> },
  { q: '¿Dónde me operan?', a: <Confirmar>[Pendiente: en Tepic o en el Hospital CMQ Riviera Nayarit, en Bucerías.]</Confirmar> },
  { q: '¿Y si después siento molestias o un bulto?', a: 'Le escribes a quien te operó. El seguimiento lo hace el mismo Dr. Parra.' },
];

export default function CirugiaDeHerniaPage() {
  if (!PUBLICADA) notFound();
  return (
    <>
      <Cabecera />

      <main className="overflow-x-clip text-[17px] leading-[1.7] md:text-[18px]">
        {/* ============ PRIMERA PANTALLA ============ */}
        <section className="relative bg-[var(--hueso)] pb-14 pt-24 md:pb-20 md:pt-32">
          <div className={`${ANCHO} grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-x-12`}>
            {/* texto */}
            <div className="md:col-start-1 md:row-start-1 md:self-end">
              <p className="text-[15px] leading-snug">
                <span className="block whitespace-nowrap font-bold text-[var(--tinta)]">
                  <Estrellas /> 5.0 con 78 reseñas en Google
                </span>
                <span className="mt-1 block text-[var(--suave)]">Cirujano general certificado en Tepic y Puerto Vallarta</span>
              </p>
              <h1 className="mt-5 text-balance text-[2.15rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-[var(--tinta)] md:text-[3.1rem]">
                Hernia inguinal o umbilical: <span className="text-[var(--acento)]">vuelve a cargar sin miedo a la bolita</span>, con cirugía
                por laparoscopía
              </h1>
              <p className="mt-5 max-w-xl text-[18px] text-[var(--suave)] md:text-[20px]">
                Si cada vez que te agachas o levantas algo piensas en la hernia, no es solo cosa tuya. Te contamos por qué acomodarla no la
                arregla y qué sí.
              </p>
            </div>

            {/* foto */}
            <div className="relative row-start-2 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
              <div className="overflow-hidden rounded-2xl shadow-[0_30px_70px_-35px_rgba(14,36,51,0.6)]">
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
              <p className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-2 text-[13px] font-semibold leading-tight text-[var(--tinta)] shadow-lg md:bottom-4 md:left-4">
                Fellow en Cirugía Laparoscópica
                <span className="block font-normal text-[var(--suave)]">Hospital Sant Pau, Barcelona</span>
              </p>
            </div>

            {/* botón */}
            <div className="md:col-start-1 md:row-start-2 md:self-start">
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="hernia_hero" className="w-full sm:w-auto" />
              <PruebaBajoBoton />
            </div>
          </div>

          <ul className={`${ANCHO} mt-10 grid gap-3 sm:grid-cols-3`}>
            {[
              <Confirmar key="a">Por laparoscopía: heridas de menos de 1.5 cm</Confirmar>,
              'El mismo cirujano te valora, opera y da seguimiento',
              'Consulta en Tepic y Puerto Vallarta',
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 text-[15px] font-semibold leading-snug text-[var(--tinta)]">
                <Check /> {t}
              </li>
            ))}
          </ul>
        </section>

        {/* ============ PROBLEMA + TARJETAS POR MOLESTIA ============ */}
        <section className={SECCION}>
          <div className={`${ANCHO} grid gap-8 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-14 md:gap-y-10`}>
            <Aparecer className="md:col-start-1 md:row-start-1">
              <Ceja>Lo que te pasa</Ceja>
              <H2>¿La bolita ya te está frenando?</H2>
            </Aparecer>
            <MomentosDolor
              className="md:col-start-2 md:row-span-2 md:row-start-1"
              momentos={[
                  {
                    etiqueta: 'Al agacharte',
                    texto: (
                      <>
                        <Enfasis>Te da un tirón</Enfasis> cuando te estiras o te agachas.
                      </>
                    ),
                  },
                  {
                    etiqueta: 'Al cargar',
                    texto: (
                      <>
                        Levantas algo pesado y <Enfasis>sientes la punzada</Enfasis> en la ingle o en el ombligo.
                      </>
                    ),
                  },
                  {
                    etiqueta: 'Todos los días',
                    texto: (
                      <>
                        La acomodas con la mano, se mete… y al rato <Enfasis>vuelve a salir.</Enfasis>
                      </>
                    ),
                  },
                ]}
            />
            <Pensamiento className="md:col-start-1 md:row-start-2 md:self-start" antes="Y en el trabajo, cada vez que tienes que cargar, piensas lo mismo:" frase="¿Y si se me sale más?" />
          </div>
          <div className={`${ANCHO} mt-12 md:mt-14`}>
            <Aparecer>
              <p className="text-[20px] font-extrabold leading-snug text-[var(--tinta)] md:text-[22px]">¿Cuál es tu caso? Escríbele directo sobre eso.</p>
            </Aparecer>
            <TarjetasMolestia opciones={OPCIONES} telefono={TEL} source="hernia_tarjeta" className="mt-6" />
          </div>
        </section>

        {/* ============ LA SOLUCIÓN ============ */}
        <section className={`bg-[var(--tinta)] text-white ${SECCION}`}>
          <div className={`${ANCHO} grid gap-8 md:grid-cols-2 md:items-center md:gap-14`}>
            <Aparecer>
              <Ceja claro>La verdad sobre la faja</Ceja>
              <H2 claro>Acomodarla no la arregla</H2>
            </Aparecer>
            <Aparecer retraso={120} className="space-y-4 text-slate-200">
              <p>
                La faja y meterla con la mano te ayudan a aguantar. <Confirmar>Pero la hernia sigue ahí.</Confirmar>
              </p>
              <p>Por eso tanta gente pasa años acomodándola y cuidándose al cargar, esperando a que se quite.</p>
              <p className="border-l-4 border-[#7FD3E0] pl-4 text-[19px] font-semibold leading-snug text-white">
                <Confirmar>Una hernia no se cierra sola: lo que la arregla es la cirugía.</Confirmar>
              </p>
            </Aparecer>
          </div>
        </section>

        {/* ============ MECANISMO HÉROE ============ */}
        <section className={SECCION}>
          <div className={ANCHO}>
            <Aparecer className="max-w-3xl">
              <Ceja>Por qué esta vez sí</Ceja>
              <H2>Un solo cirujano, de la consulta al alta</H2>
            </Aparecer>

            <Aparecer retraso={80} className="mt-8">
              <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
                {[
                  ['Valoración', 'Revisa tu hernia'],
                  ['Cirugía', 'Por laparoscopía'],
                  ['Seguimiento', 'Con el mismo cirujano'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex flex-1 items-center gap-3 md:flex-col md:items-start md:gap-2">
                    <div className="flex items-center gap-3 md:w-full">
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[var(--acento)] text-[15px] font-extrabold text-white">
                        {i + 1}
                      </span>
                      {i < 2 && <span aria-hidden="true" className="hidden h-0.5 flex-1 bg-[var(--linea)] md:block" />}
                    </div>
                    <p className="leading-tight md:pr-6">
                      <strong className="block text-[var(--tinta)]">{t}</strong>
                      <span className="text-[15px] text-[var(--suave)]">{d}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </Aparecer>

            <Aparecer retraso={140} className="mt-12">
              <Comparador antes={FALLAS} despues={SOLUCION} etiquetaAntes="Lo que suele fallar" etiquetaDespues="Cómo lo resuelve el Dr. Parra" />
            </Aparecer>
          </div>
        </section>

        {/* ============ CREDENCIALES ============ */}
        <section className={`bg-[var(--hueso)] ${SECCION}`}>
          <div className={`${ANCHO} grid gap-10 md:grid-cols-[minmax(0,360px)_1fr] md:items-center md:gap-14`}>
            <Aparecer className="mx-auto w-full max-w-[300px] md:max-w-none">
              <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-white to-[var(--acento-suave)]">
                <Image
                  src="/images/dr-jorge-parra-retrato.webp"
                  alt="Dr. Jorge Arturo Parra Monroy, cirujano general"
                  width={720}
                  height={1080}
                  sizes="(min-width: 768px) 360px, 300px"
                  className="h-auto w-full"
                />
              </div>
            </Aparecer>
            <Aparecer retraso={100}>
              <Ceja>Quién te va a operar</Ceja>
              <H2>Dr. Jorge Arturo Parra Monroy</H2>
              <p className="mt-1 text-[var(--suave)]">Cirujano general</p>
              <ol className="mt-7 border-l-2 border-[var(--linea)]">
                {[
                  ['Universidad de Guadalajara', 'Egresado.'],
                  ['Hospital Civil de Tepic', 'Especialidad en Cirugía General.'],
                  ['Hospital Sant Pau, Barcelona', 'Fellow de Cirugía Laparoscópica, avalado por la Universidad Autónoma de Barcelona.'],
                  ['Consejo Mexicano de Cirugía General', 'Certificado como cirujano general y en cirugía bariátrica, vigente hasta 2031.'],
                  ['Asociaciones', 'Asociación Mexicana de Cirugía General y Asociación Mexicana de Cirugía Endoscópica.'],
                ].map(([t, d]) => (
                  <li key={t} className="relative pb-5 pl-6 last:pb-0">
                    <span aria-hidden="true" className="absolute -left-[7px] top-[0.55em] h-3 w-3 rounded-full border-2 border-[var(--hueso)] bg-[var(--acento)]" />
                    <p className="font-bold leading-snug text-[var(--tinta)]">{t}</p>
                    <p className="text-[16px] leading-snug text-[var(--suave)]">{d}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span className="rounded-xl border border-[var(--linea)] bg-white px-3.5 py-2 text-[15px]">
                  Cédula profesional <strong className="text-[var(--tinta)]">9929191</strong>
                </span>
                <span className="rounded-xl border border-[var(--linea)] bg-white px-3.5 py-2 text-[15px]">
                  Cédula de especialidad <strong className="text-[var(--tinta)]">7013561</strong>
                </span>
                <a href={SEP} target="_blank" rel="noopener noreferrer" className="px-1 text-[15px] font-bold text-[var(--acento)] underline underline-offset-4">
                  Verifícalas en la SEP →
                </a>
                <a href={CONSEJO} target="_blank" rel="noopener noreferrer" className="px-1 text-[15px] font-bold text-[var(--acento)] underline underline-offset-4">
                  Verifica su certificación en el Consejo →
                </a>
              </div>
            </Aparecer>
          </div>
        </section>

        {/* ============ BENEFICIOS ============ */}
        <section className={SECCION}>
          <div className={ANCHO}>
            <Aparecer className="max-w-3xl">
              <Ceja>Después de la cirugía</Ceja>
              <H2>Lo que cambia cuando ya no tienes la hernia</H2>
            </Aparecer>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { t: 'Vuelves a cargar tranquilo', d: 'Cargas y te agachas sin estar pensando en la bolita.' },
                { t: 'Sin acomodarla', d: <Confirmar>Dejas de meterla con la mano y de andar con faja.</Confirmar> },
                {
                  t: 'De regreso a tu trabajo',
                  d: (
                    <>
                      Regresas a lo tuyo. <Confirmar>Los días para volver a cargar te los da según lo que haces.</Confirmar>
                    </>
                  ),
                },
                { t: 'Sin sorpresas', d: 'Sabes desde la consulta qué va a pasar, dónde y quién te opera.' },
              ].map((b, i) => (
                <li key={b.t}>
                  <Aparecer retraso={i * 70} className="flex h-full gap-4 rounded-2xl border border-[var(--linea)] p-5 md:p-7">
                    <Check />
                    <div>
                      <p className="text-[19px] font-extrabold leading-snug text-[var(--tinta)]">{b.t}</p>
                      <p className="mt-1 text-[var(--suave)]">{b.d}</p>
                    </div>
                  </Aparecer>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ PRUEBA ============ */}
        <section className={`bg-[var(--hueso)] ${SECCION}`}>
          <div className={ANCHO}>
            <Aparecer className="max-w-3xl">
              <Ceja>Lo que dicen sus pacientes</Ceja>
              <H2>78 personas ya le dieron 5 estrellas en Google</H2>
            </Aparecer>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { n: '47', lugar: 'Tepic', dir: 'Paseo de la Loma 407', url: MAPS_TEPIC },
                { n: '31', lugar: 'Puerto Vallarta', dir: 'Hospital CMQ Premiere', url: MAPS_PV },
              ].map((r, i) => (
                <Aparecer key={r.lugar} retraso={i * 80} className="flex flex-col rounded-2xl bg-white p-6 md:p-7">
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-extrabold tracking-tight text-[var(--tinta)]">5.0</span>
                    <Estrellas className="text-lg" />
                  </div>
                  <p className="mt-3 font-bold text-[var(--tinta)]">
                    {r.n} reseñas · {r.lugar}
                  </p>
                  <p className="text-[16px] text-[var(--suave)]">{r.dir}</p>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-auto pt-4 text-[15px] font-bold text-[var(--acento)] underline underline-offset-4">
                    Ver reseñas en Google →
                  </a>
                </Aparecer>
              ))}
              <Aparecer retraso={160} className="rounded-2xl bg-[var(--tinta)] p-6 text-white md:p-7">
                <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#7FD3E0]">Lo que más repiten</p>
                <p className="mt-4 text-[21px] font-bold leading-snug">“Explica muy bien en consulta.”</p>
                <p className="mt-3 text-[21px] font-bold leading-snug">“Seguimiento de principio a fin.”</p>
                <p className="mt-4 text-[13px] text-slate-400">Resumen de reseñas de Google Maps, 1 de diciembre de 2026.</p>
              </Aparecer>
            </div>
          </div>
        </section>

        {/* ============ OFERTA ============ */}
        <section className={SECCION}>
          <div className={ANCHO}>
            <div className="grid overflow-hidden rounded-2xl bg-[var(--tinta)] text-white md:grid-cols-[1.15fr_1fr]">
              <Aparecer className="p-6 md:p-12">
                <Ceja claro>Tu valoración</Ceja>
                <H2 claro>En tu valoración sales sabiendo qué hacer con tu hernia</H2>
                <ol className="mt-7 space-y-4">
                  {[
                    <span key="a">
                      Revisa tu hernia y te dice qué tipo es. <Confirmar>Si ya tienes un ultrasonido, llévalo.</Confirmar>
                    </span>,
                    <span key="b">Te explica si se tiene que operar y cuándo conviene hacerlo.</span>,
                    <Confirmar key="c">Si sí, te dice cómo sería la cirugía, dónde y cuánto cuesta todo.</Confirmar>,
                  ].map((it, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white text-[15px] font-extrabold text-[var(--tinta)]">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 text-slate-100">{it}</span>
                    </li>
                  ))}
                </ol>
                <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="hernia_oferta" variante="claro" className="mt-8 w-full sm:w-auto" />
                <PruebaBajoBoton claro />
              </Aparecer>
              <div className="flex flex-col justify-center gap-3 bg-white/[0.06] p-6 md:p-10">
                <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#7FD3E0]">Dónde da consulta</p>
                {[
                  { c: 'Tepic', d: 'Paseo de la Loma 407, Centro', u: MAPS_TEPIC },
                  { c: 'Puerto Vallarta', d: 'Hospital CMQ Premiere, Av. Francisco Villa 1749', u: MAPS_PV },
                ].map((l) => (
                  <a
                    key={l.c}
                    href={l.u}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 rounded-2xl border border-white/15 p-5 transition-colors hover:bg-white/10"
                  >
                    <span>
                      <span className="block text-[18px] font-bold text-white">{l.c}</span>
                      <span className="block text-[15px] leading-snug text-slate-300">{l.d}</span>
                    </span>
                    <span className="flex-none text-[14px] font-bold text-[#7FD3E0]">
                      Cómo llegar <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ QUITAR RIESGO (sin garantía) ============ */}
        <section className="pb-16 md:pb-24">
          <Aparecer className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-2xl border-2 border-[var(--acento)] p-6 md:p-10">
              <H2 className="mt-0">Si tu hernia no se tiene que operar todavía, te lo decimos</H2>
              <p className="mt-4 text-[var(--suave)]">
                <Confirmar>
                  No todas las hernias se operan de inmediato. Si en tu caso se puede esperar, el Dr. Parra te lo dice y te explica qué cuidar.
                </Confirmar>
              </p>
              <p className="mt-3 text-[var(--suave)]">Lo que no conviene es seguir acomodándola sin saber qué tienes.</p>
            </div>
          </Aparecer>
        </section>

        {/* ============ SIGUIENTE PASO ============ */}
        <section className={`bg-[var(--hueso)] ${SECCION}`}>
          <div className={ANCHO}>
            <Aparecer className="max-w-3xl">
              <Ceja>Cómo agendar</Ceja>
              <H2>Así agendas, en menos de un minuto</H2>
            </Aparecer>
            <ol className="mt-10 grid gap-4 md:grid-cols-4">
              {[
                'Tocas el botón y se abre WhatsApp con tu mensaje ya escrito.',
                <span key="2">
                  Te contesta el mismo Dr. Parra, por mensaje o llamada al 311 105 0399, y te da fecha en Tepic o en Puerto Vallarta.
                </span>,
                'Llegas a tu consulta con tus estudios, si los tienes.',
                'Sales sabiendo si te tienes que operar, cómo y cuándo.',
              ].map((paso, i) => (
                <li key={i}>
                  <Aparecer retraso={i * 80} className="flex h-full gap-4 rounded-2xl bg-white p-5 md:block md:p-6">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[var(--acento)] text-[15px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-2 text-[16px] leading-snug text-[var(--texto)] md:mt-4 md:pt-0">{paso}</p>
                  </Aparecer>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="hernia_pasos" className="w-full sm:w-auto" />
            </div>
          </div>
        </section>

        {/* ============ PREGUNTAS FRECUENTES ============ */}
        <section className={SECCION}>
          <div className={`${ANCHO} grid gap-8 md:grid-cols-[1fr_1.7fr] md:gap-14`}>
            <Aparecer>
              <Ceja>Dudas</Ceja>
              <H2>Preguntas frecuentes</H2>
              <p className="mt-3 text-[var(--suave)]">¿Tienes otra? Escríbele al Dr. Parra por WhatsApp.</p>
            </Aparecer>
            <div className="divide-y divide-[var(--linea)] border-y border-[var(--linea)]">
              {FAQ.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-[17px] font-bold leading-snug text-[var(--tinta)] md:text-[18px] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[var(--hueso)] text-lg text-[var(--acento)] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pb-5 pr-10 text-[16px] text-[var(--suave)]">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ P. D. ============ */}
        <section className="pb-20 md:pb-28">
          <Aparecer className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-2xl bg-[var(--hueso)] p-6 md:p-10">
              <p className="text-[var(--texto)]">
                <strong className="text-[var(--tinta)]">P. D.</strong> Si tienes una hernia, acomodarla y cuidarte al cargar te ayuda a aguantar,
                pero no la quita. En una valoración con el Dr. Parra sales sabiendo qué tipo es, si se tiene que operar y cómo sería por
                laparoscopía. Lo que pierdes si esperas es seguir pensando en la bolita cada vez que cargas algo.
              </p>
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="hernia_pd" className="mt-7 w-full sm:w-auto" />
              <PruebaBajoBoton />
            </div>
          </Aparecer>
        </section>
      </main>

      {/* ============ BOTÓN FLOTANTE (escritorio; se esconde si hay otro a la vista) ============ */}
      <FloatingWhatsAppButton phone={TEL} message={MENSAJE} label="¿Dudas? Escríbele al Dr. Parra" source="hernia_flotante" soloEscritorio />

      {/* ============ BARRA FIJA EN CELULAR ============ */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[var(--linea)] bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={`tel:+${TEL}`}
          className="flex min-h-[52px] flex-1 items-center justify-center rounded-2xl border-2 border-[var(--tinta)] font-bold text-[var(--tinta)]"
        >
          Llamar
        </a>
        <BotonWA telefono={TEL} mensaje={MENSAJE} texto="WhatsApp" source="hernia_barra" sinFlecha className="min-h-[52px] flex-[2] px-3" />
      </div>
    </>
  );
}
