import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONFIG } from '../../../../content/config';
import { Aparecer, BotonWA, Cabecera, Comparador, TarjetasMolestia, type OpcionMolestia } from '../../../../components/servicios/interactivos';
import { FloatingWhatsAppButton } from '../../../../components/common/FloatingWhatsAppButton';
import { Enfasis, MomentosDolor, Pensamiento } from '../../../../components/servicios/dolor';

/*
 * Página de servicio: consulta de aparato digestivo + reflujo y hernia hiatal.
 * Recibe los grupos «Aparato digestivo» y «Hernia hiatal» de la campaña de búsqueda de Tepic.
 * REGLA: nunca decir «gastroenterólogo»; se dice «cirujano especialista en aparato digestivo».
 * Texto aprobado por Funnel Go el 2-dic-2026 (borrador sin pitch):
 * clientes/dr-jorge-parra/landing/aparato-digestivo/04-copy.md
 *
 * MOSTRAR_PENDIENTES marca en amarillo lo que el Dr. Parra tiene que confirmar.
 * Antes de publicar: false, y se borra lo que no confirme.
 */
const MOSTRAR_PENDIENTES = true;

const TEL = SITE_CONFIG.phone;
const MENSAJE = 'Hola, Dr. Parra. Vi su anuncio y quiero agendar una consulta por un problema digestivo.';
const BOTON = 'Quiero encontrar la causa';
const MAPS_TEPIC = 'https://www.google.com/maps/search/?api=1&query=Dr.%20Jorge%20Arturo%20Parra%20Monroy&query_place_id=ChIJPTIDFRU3J4QRbdAR2rjcJig';
const MAPS_PV = 'https://www.google.com/maps/search/?api=1&query=Dr.%20Jorge%20Parra&query_place_id=ChIJQ6wBdlBFIYQRHAUGBB9j4cQ';
const SEP = 'https://www.cedulaprofesional.sep.gob.mx/';
const CONSEJO = 'https://www.cmcgac.org.mx/cgi-bin/DirectorioMedicos';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'Especialista en Aparato Digestivo en Tepic y Puerto Vallarta | Dr. Jorge Parra',
  description:
    'Reflujo, hernia hiatal, ardor o dolor de estómago que no se quita: consulta con el Dr. Jorge Arturo Parra Monroy, cirujano especialista en aparato digestivo. Tepic y Puerto Vallarta.',
  alternates: { canonical: '/especialista-aparato-digestivo' },
  openGraph: {
    title: 'Cirujano especialista en aparato digestivo | Dr. Jorge Parra',
    description: 'Si la pastilla ya no te sirve, encuentra la causa. Consulta en Tepic y Puerto Vallarta.',
    url: `${SITE_CONFIG.url}/especialista-aparato-digestivo`,
    images: ['/images/dr-jorge-parra.png'],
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
    id: 'reflujo',
    etiqueta: 'Reflujo o ardor que no se quita',
    texto: <Confirmar>Si la pastilla ya no te hace, hay que revisar si hay una hernia hiatal detrás.</Confirmar>,
    mensaje: `${MENSAJE} Tengo reflujo o ardor que no se quita.`,
  },
  {
    id: 'dolor',
    etiqueta: 'Dolor en la boca del estómago',
    texto: <Confirmar>Puede venir del estómago o de la vesícula: por eso se revisa con estudios antes de decidir.</Confirmar>,
    mensaje: `${MENSAJE} Me duele la boca del estómago.`,
  },
  {
    id: 'pesadez',
    etiqueta: 'Pesadez o me lleno con poca comida',
    texto: 'Te escucha, revisa tus estudios y te dice qué lo causa y qué hacer.',
    mensaje: `${MENSAJE} Siento pesadez y me lleno con poca comida.`,
  },
  {
    id: 'hiatal',
    etiqueta: 'Ya me dijeron que tengo hernia hiatal',
    texto: <Confirmar>Te dice si se controla con tratamiento o si conviene la cirugía antirreflujo.</Confirmar>,
    mensaje: `${MENSAJE} Ya me dijeron que tengo hernia hiatal.`,
  },
];

const FALLAS = [
  { t: 'Cambiar de pastilla una y otra vez', d: 'Calma un tiempo y el malestar regresa.' },
  { t: 'Tratar el síntoma sin buscar la causa', d: 'El ardor baja, pero lo que lo provoca sigue ahí.' },
  { t: 'Ir de médico en médico', d: 'Uno te revisa, otro te manda estudios y otro más te opera.' },
  { t: 'Quedarte con la duda', d: 'Sin saber si es algo que se arregla o algo grave.' },
];

const SOLUCION = [
  {
    t: 'Busca la causa',
    d: (
      <>
        Te escucha y revisa tus estudios. <Confirmar>Si hace falta, te pide un ultrasonido.</Confirmar>
      </>
    ),
  },
  { t: 'Si se opera, te opera él', d: <Confirmar>Vesícula o hernia hiatal, por laparoscopía.</Confirmar> },
  { t: 'Si no se opera, te lo dice', d: <Confirmar>Y te explica qué hacer.</Confirmar> },
  { t: 'Te sigue él mismo', d: 'El médico que te valoró es el que te ve en tus consultas de seguimiento.' },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Yo no me quiero operar, ¿por qué ir con un cirujano?',
    a: 'Ir con un cirujano no quiere decir que te vayan a operar. El Dr. Parra busca la causa de tu malestar; la cirugía es solo si de verdad hace falta. Y si hace falta, ya estás con quien te puede operar.',
  },
  {
    q: '¿Hace endoscopia o colonoscopia?',
    a: (
      <>
        No. <Confirmar>Si en tu caso hace falta una, te dice dónde hacértela.</Confirmar>
      </>
    ),
  },
  {
    q: '¿El dolor de estómago puede ser la vesícula?',
    a: (
      <>
        <Confirmar>Puede ser. Por eso en tu consulta se revisa con estudios, y si es la vesícula, te dice si se opera.</Confirmar>{' '}
        <a href="/cirugia-de-vesicula" className="font-bold text-[var(--acento)] underline underline-offset-4">
          Más sobre la cirugía de vesícula
        </a>
      </>
    ),
  },
  {
    q: '¿La hernia hiatal se cura o es de por vida?',
    a: (
      <Confirmar>
        Depende de tu caso. Hay hernias que se controlan con tratamiento y otras que se corrigen con cirugía. Eso se decide en consulta.
      </Confirmar>
    ),
  },
  {
    q: '¿Me voy a quedar con la pastilla toda la vida?',
    a: <Confirmar>Depende de qué cause tu reflujo. En tu consulta el Dr. Parra te dice si hay forma de dejarla.</Confirmar>,
  },
  {
    q: '¿Cuándo tengo que ir a urgencias?',
    a: (
      <Confirmar>
        Si vomitas sangre, tus evacuaciones salen negras o el dolor es muy fuerte y no se quita, no esperes a la consulta: ve a urgencias.
      </Confirmar>
    ),
  },
  { q: '¿Cuánto cuesta la consulta?', a: <Confirmar>[Pendiente: precio de la consulta.]</Confirmar> },
  {
    q: '¿Dónde me atienden?',
    a: (
      <>
        Consulta en Tepic (Paseo de la Loma 407) y en Puerto Vallarta (Hospital CMQ Premiere). Si te tienes que operar:{' '}
        <Confirmar>[Pendiente: en Tepic o en el Hospital CMQ Riviera Nayarit, en Bucerías.]</Confirmar>
      </>
    ),
  },
];

export default function EspecialistaAparatoDigestivoPage() {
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
                <span className="mt-1 block text-[var(--suave)]">Cirujano especialista en aparato digestivo en Tepic y Puerto Vallarta</span>
              </p>
              <h1 className="mt-5 text-balance text-[1.85rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[var(--tinta)] md:text-[2.8rem]">
                Reflujo, ardor o dolor de estómago que la pastilla ya no quita:{' '}
                <span className="text-[var(--acento)]">encuentra la causa</span> con un cirujano especialista en aparato digestivo
              </h1>
              <p className="mt-5 max-w-xl text-[18px] text-[var(--suave)] md:text-[20px]">
                Si llevas meses con omeprazol, dieta y tratamientos y sigues igual, no es que no te cuides. Te contamos por qué la pastilla calma
                pero no siempre resuelve, y qué sí.
              </p>
            </div>

            {/* foto */}
            <div className="relative row-start-2 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
              <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-white to-[var(--acento-suave)] shadow-[0_30px_70px_-35px_rgba(14,36,51,0.6)]">
                <Image
                  src="/images/dr-jorge-parra.png"
                  alt="Dr. Jorge Arturo Parra Monroy, cirujano especialista en aparato digestivo"
                  width={900}
                  height={900}
                  priority
                  sizes="(min-width: 768px) 520px, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover object-[50%_18%]"
                />
              </div>
              <p className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-2 text-[13px] font-semibold leading-tight text-[var(--tinta)] shadow-lg md:bottom-4 md:left-4">
                Fellow en Cirugía Laparoscópica
                <span className="block font-normal text-[var(--suave)]">Hospital Sant Pau, Barcelona</span>
              </p>
            </div>

            {/* botón */}
            <div className="md:col-start-1 md:row-start-2 md:self-start">
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="digestivo_hero" className="w-full sm:w-auto" />
              <PruebaBajoBoton />
            </div>
          </div>

          <ul className={`${ANCHO} mt-10 grid gap-3 sm:grid-cols-3`}>
            {['Busca la causa antes de hablar de cirugía', 'Si se opera, te opera el mismo médico', 'Consulta en Tepic y Puerto Vallarta'].map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 text-[15px] font-semibold leading-snug text-[var(--tinta)]">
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
              <H2>¿Ya probaste de todo y sigues igual?</H2>
            </Aparecer>
            <MomentosDolor
              className="md:col-start-2 md:row-span-2 md:row-start-1"
              momentos={[
                  {
                    etiqueta: 'El diagnóstico',
                    texto: (
                      <>
                        Te dijeron que es gastritis, tomas el tratamiento y <Enfasis>no ves resultados.</Enfasis>
                      </>
                    ),
                  },
                  {
                    etiqueta: 'La pastilla',
                    texto: (
                      <>
                        La pastilla te hacía efecto… <Enfasis>y ya no.</Enfasis>
                      </>
                    ),
                  },
                  {
                    etiqueta: 'La dieta',
                    texto: (
                      <>
                        Cambiaste tu dieta y <Enfasis>sigues con pesadez,</Enfasis> náuseas o te llenas con poca comida.
                      </>
                    ),
                  },
                ]}
            />
            <Pensamiento className="md:col-start-1 md:row-start-2 md:self-start" antes="Y te queda la duda que nadie te contesta:" frase="¿Tendré otra cosa?" />
          </div>
          <div className={`${ANCHO} mt-12 md:mt-14`}>
            <Aparecer>
              <p className="text-[20px] font-extrabold leading-snug text-[var(--tinta)] md:text-[22px]">¿Cuál es tu caso? Escríbele directo sobre eso.</p>
            </Aparecer>
            <TarjetasMolestia opciones={OPCIONES} telefono={TEL} source="digestivo_tarjeta" className="mt-6" />
          </div>
        </section>

        {/* ============ LA SOLUCIÓN ============ */}
        <section className={`bg-[var(--tinta)] text-white ${SECCION}`}>
          <div className={`${ANCHO} grid gap-8 md:grid-cols-2 md:items-center md:gap-14`}>
            <Aparecer>
              <Ceja claro>La verdad sobre la pastilla</Ceja>
              <H2 claro>La pastilla calma, pero no siempre quita la causa</H2>
            </Aparecer>
            <Aparecer retraso={120} className="space-y-4 text-slate-200">
              <p>
                El omeprazol y la dieta bajan el ardor.{' '}
                <Confirmar>Pero si lo que lo causa es una hernia hiatal o tu vesícula, la molestia regresa.</Confirmar>
              </p>
              <p>Por eso hay quien pasa años cambiando de pastilla.</p>
              <p className="border-l-4 border-[#7FD3E0] pl-4 text-[19px] font-semibold leading-snug text-white">
                Lo primero es saber qué lo está causando.
              </p>
            </Aparecer>
          </div>
        </section>

        {/* ============ REFLUJO Y HERNIA HIATAL (grupo 4) ============ */}
        <section id="reflujo" className={`scroll-mt-20 bg-[var(--hueso)] ${SECCION}`}>
          <div className={`${ANCHO} grid gap-10 md:grid-cols-2 md:items-start md:gap-14`}>
            <Aparecer>
              <Ceja>Reflujo y hernia hiatal</Ceja>
              <H2>¿El reflujo no te deja dormir?</H2>
              <ul className="mt-7 space-y-4 text-[19px] font-semibold leading-snug text-[var(--tinta)] md:text-[21px]">
                {[
                  'Despiertas en la madrugada con ardor o como ahogándote.',
                  'Sientes algo atorado o un nudo en la garganta.',
                  'Amaneces con flema, tos o la garganta irritada.',
                  'A veces te cuesta pasar la comida.',
                ].map((t) => (
                  <li key={t} className="border-l-4 border-[var(--acento)] pl-4">
                    {t}
                  </li>
                ))}
              </ul>
            </Aparecer>
            <Aparecer retraso={120} className="rounded-2xl bg-white p-6 shadow-[0_20px_60px_-30px_rgba(14,36,51,0.35)] md:p-8">
              <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[var(--acento)]">Lo que suele haber detrás</p>
              <p className="mt-4 text-[var(--texto)]">
                Muchas veces es una <strong className="text-[var(--tinta)]">hernia hiatal</strong>:{' '}
                <Confirmar>parte del estómago se sube por arriba del diafragma y el ácido regresa.</Confirmar>
              </p>
              <p className="mt-4 text-[var(--texto)]">
                <Confirmar>Cuando la pastilla ya no alcanza, la hernia hiatal se puede corregir con cirugía antirreflujo por laparoscopía.</Confirmar>
              </p>
              <p className="mt-4 text-[var(--texto)]">
                Si ya te dijeron que tienes hernia hiatal, en tu consulta el Dr. Parra te dice si se opera o no, y por qué.
              </p>
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto="Saber si es hernia hiatal" source="digestivo_reflujo" className="mt-6 w-full" />
            </Aparecer>
          </div>
        </section>

        {/* ============ MECANISMO HÉROE ============ */}
        <section className={SECCION}>
          <div className={ANCHO}>
            <Aparecer className="max-w-3xl">
              <Ceja>Por qué esta vez sí</Ceja>
              <H2>Un solo médico, de la causa a la solución</H2>
            </Aparecer>

            <Aparecer retraso={80} className="mt-8">
              <ol className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
                {[
                  ['Consulta', 'Busca la causa'],
                  ['Tratamiento', 'Cirugía solo si hace falta'],
                  ['Seguimiento', 'Con el mismo médico'],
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
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/images/cirugia-laparoscopica.jpg"
                  alt="El Dr. Jorge Parra y su equipo operando por laparoscopía"
                  width={964}
                  height={725}
                  sizes="(min-width: 768px) 360px, 300px"
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
              </div>
            </Aparecer>
            <Aparecer retraso={100}>
              <Ceja>Quién te va a atender</Ceja>
              <H2>Dr. Jorge Arturo Parra Monroy</H2>
              <p className="mt-1 text-[var(--suave)]">Cirujano especialista en aparato digestivo</p>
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
              <Ceja>Cuando sabes qué tienes</Ceja>
              <H2>Lo que cambia cuando sabes qué tienes</H2>
            </Aparecer>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { t: 'Comes tranquilo', d: 'Sin que te arda ni te pese.' },
                { t: 'Duermes de corrido', d: <Confirmar>Sin despertar con ardor.</Confirmar> },
                { t: 'Sin la duda', d: 'Dejas de vivir pensando si es algo grave.' },
                { t: 'Menos pastilla', d: <Confirmar>Si se opera, dejas de depender de la pastilla.</Confirmar> },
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
                <Ceja claro>Tu consulta</Ceja>
                <H2 claro>En tu consulta sales sabiendo qué causa tu malestar</H2>
                <ol className="mt-7 space-y-4">
                  {[
                    <span key="a">
                      Te escucha y revisa tus estudios. <Confirmar>Si hace falta, te pide un ultrasonido.</Confirmar>
                    </span>,
                    <span key="b">Te explica qué causa tu malestar y qué hacer.</span>,
                    <Confirmar key="c">Si es algo que se opera (vesícula, hernia hiatal), te dice cómo sería, dónde y cuánto cuesta todo.</Confirmar>,
                  ].map((it, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white text-[15px] font-extrabold text-[var(--tinta)]">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 text-slate-100">{it}</span>
                    </li>
                  ))}
                </ol>
                <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="digestivo_oferta" variante="claro" className="mt-8 w-full sm:w-auto" />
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
              <H2 className="mt-0">Si no necesitas cirugía, te lo decimos</H2>
              <p className="mt-4 text-[var(--suave)]">
                Ir con un cirujano no quiere decir que te vayan a operar.{' '}
                <Confirmar>Si tu caso no se opera, el Dr. Parra te lo dice y te explica qué hacer.</Confirmar>
              </p>
              <p className="mt-3 text-[var(--suave)]">Lo que no conviene es seguir cambiando de pastilla sin saber qué tienes.</p>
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
                  Te contesta el equipo del Dr. Parra y te da fecha en Tepic o en Puerto Vallarta.{' '}
                  <Confirmar>[Pendiente: quién contesta y en qué horario.]</Confirmar>
                </span>,
                'Llegas a tu consulta con tus estudios y la lista de lo que has tomado, si la tienes.',
                'Sales sabiendo qué tienes y qué hacer.',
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
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="digestivo_pasos" className="w-full sm:w-auto" />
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
                <strong className="text-[var(--tinta)]">P. D.</strong> Si llevas tiempo con reflujo, ardor o dolor de estómago y la pastilla ya no
                te hace, el problema no es que no te cuides: es que nadie ha buscado la causa. En una consulta con el Dr. Parra sales sabiendo qué
                tienes y qué hacer. Y si se opera, te opera el mismo médico que te valoró.
              </p>
              <BotonWA telefono={TEL} mensaje={MENSAJE} texto={BOTON} source="digestivo_pd" className="mt-7 w-full sm:w-auto" />
              <PruebaBajoBoton />
            </div>
          </Aparecer>
        </section>
      </main>

      {/* ============ BOTÓN FLOTANTE (escritorio; se esconde si hay otro a la vista) ============ */}
      <FloatingWhatsAppButton phone={TEL} message={MENSAJE} label="¿Dudas? Escríbele al Dr. Parra" source="digestivo_flotante" soloEscritorio />

      {/* ============ BARRA FIJA EN CELULAR ============ */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[var(--linea)] bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={`tel:+${TEL}`}
          className="flex min-h-[52px] flex-1 items-center justify-center rounded-2xl border-2 border-[var(--tinta)] font-bold text-[var(--tinta)]"
        >
          Llamar
        </a>
        <BotonWA telefono={TEL} mensaje={MENSAJE} texto="WhatsApp" source="digestivo_barra" sinFlecha className="min-h-[52px] flex-[2] px-3" />
      </div>
    </>
  );
}
