import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { WhatsAppButton } from '../../../../components/common/WhatsAppButton';
import { SITE_CONFIG } from '../../../../content/config';

/*
 * Página de servicio: cirugía de vesícula.
 * Recibe el grupo «Vesícula» de la campaña de búsqueda de Tepic.
 * Copy aprobado por Funnel Go el 1-dic-2026 (borrador sin pitch):
 * clientes/dr-jorge-parra/landing/vesicula/04-copy.md
 *
 * MOSTRAR_PENDIENTES marca en amarillo las frases que el Dr. Parra tiene que
 * confirmar. Se pone en false (y se borran las que no confirme) antes de publicar.
 */
const MOSTRAR_PENDIENTES = true;

const MENSAJE = 'Hola, Dr. Parra. Vi su anuncio y quiero una valoración por problemas de vesícula.';
const BOTON = 'Quiero mi valoración de vesícula';
const TELEFONO = `+${SITE_CONFIG.phone}`;

export const metadata: Metadata = {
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

function Confirmar({ children }: { children: React.ReactNode }) {
  if (!MOSTRAR_PENDIENTES) return <>{children}</>;
  return (
    <span className="bg-amber-100 text-slate-900 decoration-amber-500 underline decoration-dotted underline-offset-4">
      {children}
      <sup className="ml-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">confirmar</sup>
    </span>
  );
}

function Check() {
  return (
    <svg className="mt-1 h-5 w-5 flex-none text-[#2FA4B7]" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M229.66 77.66l-128 128a8 8 0 0 1-11.32 0l-56-56a8 8 0 0 1 11.32-11.32L96 188.69 218.34 66.34a8 8 0 0 1 11.32 11.32Z" />
    </svg>
  );
}

function Cruz() {
  return (
    <svg className="mt-1 h-5 w-5 flex-none text-slate-400" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z" />
    </svg>
  );
}

function Estrellas() {
  return (
    <span className="text-amber-500" aria-label="5 de 5 estrellas">
      ★★★★★
    </span>
  );
}

const FALLAS = [
  { t: 'Esperar y aguantar.', d: 'El cólico regresa, y cada vez puede ser peor.' },
  {
    t: 'Los remedios.',
    d: (
      <>
        Mucha gente pregunta si con un tratamiento naturista se evita la operación.{' '}
        <Confirmar>Te pueden calmar un rato; las piedras no se van.</Confirmar>
      </>
    ),
  },
  { t: 'La cirugía abierta.', d: 'Una herida grande y semanas sin poder trabajar ni cargar.' },
  { t: 'Que nadie te siga después.', d: 'Te operan, te dan de alta y, si algo duele, ya no sabes a quién preguntarle.' },
];

const SOLUCION = [
  { t: 'Te valora él mismo.', d: 'Revisa tus estudios y te dice si tu vesícula se tiene que operar.' },
  {
    t: 'Opera por laparoscopía.',
    d: (
      <>
        Por heridas pequeñas, sin abrir.{' '}
        <Confirmar>La recuperación suele ser más rápida que en la cirugía abierta.</Confirmar>
      </>
    ),
  },
  { t: 'Te sigue él mismo después.', d: 'El cirujano que te operó es el que te ve en tus consultas de seguimiento.' },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: '¿Se pueden quitar las piedras sin operación?',
    a: (
      <Confirmar>
        La dieta y los remedios pueden calmar el dolor un tiempo, pero no quitan las piedras. En tu valoración el Dr. Parra
        revisa tu caso y te dice qué te conviene.
      </Confirmar>
    ),
  },
  {
    q: 'Tengo una piedra pero no me duele, ¿me tengo que operar?',
    a: (
      <Confirmar>
        Depende de tu caso: del tamaño, de tus síntomas y de tus estudios. Eso se decide en consulta, no por internet.
      </Confirmar>
    ),
  },
  {
    q: '¿Cuánto cuesta la cirugía?',
    a: <Confirmar>Depende de tu caso. En tu valoración te damos el presupuesto completo, sin sorpresas.</Confirmar>,
  },
  {
    q: '¿Dónde me operan?',
    a: <Confirmar>[Pendiente: en Tepic o en el Hospital CMQ Riviera Nayarit, en Bucerías.]</Confirmar>,
  },
  {
    q: '¿Cuándo puedo volver a trabajar?',
    a: (
      <Confirmar>
        Por laparoscopía la recuperación suele ser más rápida que con cirugía abierta. El Dr. Parra te dice los días exactos
        según el trabajo que haces.
      </Confirmar>
    ),
  },
  {
    q: '¿Voy a poder comer de todo después?',
    a: <Confirmar>En tus consultas de seguimiento el Dr. Parra te dice cómo ir regresando a tu comida normal.</Confirmar>,
  },
  {
    q: '¿Y si después me sigue doliendo?',
    a: 'Le escribes a quien te operó. El seguimiento lo hace el mismo Dr. Parra.',
  },
];

function BotonWhatsApp({ source, className = '' }: { source: string; className?: string }) {
  return (
    <WhatsAppButton
      phone={SITE_CONFIG.phone}
      message={MENSAJE}
      label={BOTON}
      source={source}
      className={`min-h-[52px] text-lg ${className}`}
    />
  );
}

function PruebaBajoBoton({ claro = false }: { claro?: boolean }) {
  return (
    <p className={`mt-4 text-[15px] ${claro ? 'text-slate-200' : 'text-slate-600'}`}>
      <Estrellas /> 5.0 · 47 reseñas en Tepic y 31 en Puerto Vallarta · Cédula de especialidad en Cirugía General 7013561
    </p>
  );
}

export default function CirugiaDeVesiculaPage() {
  return (
    <div className="bg-white text-slate-900 text-[17px] leading-relaxed md:text-lg">
      {/* PRIMERA PANTALLA */}
      <section className="bg-[#0F3C5C] pt-28 pb-14 text-white md:pt-36 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-x-10 md:gap-y-0 lg:px-8">
          <div className="md:col-start-1 md:row-start-1 md:self-end">
            <p className="mb-5 inline-flex flex-wrap items-center gap-x-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100">
              Cirujano general en Tepic y Puerto Vallarta <span aria-hidden="true">·</span>
              <span>
                <Estrellas /> 5.0 con 78 reseñas en Google
              </span>
            </p>
            <h1 className="text-[2rem] font-black leading-[1.1] tracking-tight md:text-5xl">
              Piedras en la vesícula: vuelve a comer sin miedo al cólico, con cirugía por laparoscopía
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-200 md:text-xl">
              Si ya te dijeron que tienes piedras, cada comida es una apuesta. Te contamos por qué cuidarte no basta y qué sí
              te devuelve la tranquilidad.
            </p>
          </div>
          <div className="md:col-start-1 md:row-start-2 md:mt-8 md:self-start">
            <BotonWhatsApp source="vesicula_hero" />
            <PruebaBajoBoton claro />
          </div>
          <div className="row-start-2 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 md:col-start-2 md:row-span-2 md:row-start-1">
            <Image
              src="/images/cirugia-laparoscopica.jpg"
              alt="El Dr. Jorge Parra y su equipo operando por laparoscopía"
              width={964}
              height={725}
              priority
              sizes="(min-width: 768px) 520px, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">¿Ya no sabes qué comer?</h2>
          <div className="mt-8 space-y-4 border-l-4 border-[#2FA4B7] pl-6 text-xl text-slate-800 md:text-2xl">
            <p>Comes verduras con pollo y aun así no sabes qué más comer.</p>
            <p>Ya te dio el cólico dos veces y no sabes cuándo viene el siguiente.</p>
            <p>
              El dolor se te va a la espalda, te sientes inflamado debajo de la costilla y una noche terminas vomitando.
            </p>
          </div>
          <p className="mt-8 text-slate-700">
            Y cada vez que alguien te invita a comer, piensas lo mismo: <strong>¿y si me pega aquí?</strong>
          </p>
        </div>
      </section>

      {/* LA SOLUCIÓN */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">La dieta te calma, pero no quita las piedras</h2>
          <div className="mt-6 space-y-4 text-slate-800">
            <p>
              Cuidarte ayuda a que duela menos. <Confirmar>Pero las piedras siguen ahí.</Confirmar>
            </p>
            <p>Por eso tantas personas viven años «a dieta» esperando el siguiente cólico.</p>
            <p className="text-lg font-semibold text-[#0F3C5C] md:text-xl">
              <Confirmar>
                Cuando ya te dijeron que tienes piedras y te duelen, lo que las quita es la cirugía de vesícula.
              </Confirmar>
            </p>
          </div>
        </div>
      </section>

      {/* MECANISMO HÉROE */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl text-3xl font-black text-[#0F3C5C] md:text-4xl">
            Por qué esta vez sí: un solo cirujano, de la consulta al alta
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 p-6 md:p-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Lo que suele fallar</p>
              <ul className="mt-5 space-y-5">
                {FALLAS.map((f) => (
                  <li key={f.t} className="flex gap-3 text-slate-800">
                    <Cruz />
                    <span>
                      <strong>{f.t}</strong> {f.d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-[#0F3C5C] p-6 text-white md:p-8">
              <p className="text-sm font-bold uppercase tracking-widest text-[#7fd3e0]">Cómo lo resuelve el Dr. Parra</p>
              <ul className="mt-5 space-y-5">
                {SOLUCION.map((s) => (
                  <li key={s.t} className="flex gap-3">
                    <Check />
                    <span>
                      <strong>{s.t}</strong> <span className="text-slate-100">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENCIALES */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[320px_1fr] lg:px-8">
          <div className="mx-auto w-64 overflow-hidden rounded-3xl bg-white shadow-xl md:w-full">
            <Image
              src="/images/dr-jorge-parra.png"
              alt="Dr. Jorge Arturo Parra Monroy, cirujano general"
              width={900}
              height={900}
              sizes="(min-width: 768px) 320px, 256px"
              className="h-auto w-full"
            />
          </div>
          <div>
            <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">Quién te va a operar</h2>
            <p className="mt-4 text-xl font-bold">Dr. Jorge Arturo Parra Monroy, cirujano general</p>
            <ul className="mt-5 space-y-3 text-slate-800">
              <li className="flex gap-3"><Check /> Egresado de la Universidad de Guadalajara.</li>
              <li className="flex gap-3"><Check /> Especialidad en Cirugía General en el Hospital Civil de Tepic.</li>
              <li className="flex gap-3">
                <Check /> Fellow de Cirugía Laparoscópica en el Hospital Sant Pau de Barcelona, avalado por la Universidad
                Autónoma de Barcelona.
              </li>
              <li className="flex gap-3">
                <Check /> Miembro de la Asociación Mexicana de Cirugía General, con certificación vigente como cirujano
                general, y de la Asociación Mexicana de Cirugía Endoscópica.
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-slate-300 bg-white px-4 py-2">
                Cédula profesional <strong>9929191</strong>
              </span>
              <span className="rounded-full border border-slate-300 bg-white px-4 py-2">
                Cédula de especialidad <strong>7013561</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">
            Lo que cambia cuando ya no tienes la vesícula enferma
          </h2>
          <ul className="mt-8 space-y-4 text-lg text-slate-800">
            <li className="flex gap-3"><Check /> Vuelves a sentarte a comer sin estar pensando en el cólico.</li>
            <li className="flex gap-3"><Check /> Dejas de vivir con la duda de cuándo viene el siguiente dolor.</li>
            <li className="flex gap-3">
              <Check />
              <span>
                Regresas a tu trabajo y a tu rutina. <Confirmar>Los días exactos te los da según lo que haces.</Confirmar>
              </span>
            </li>
            <li className="flex gap-3"><Check /> Sabes desde la consulta qué va a pasar, dónde y quién te opera.</li>
          </ul>
        </div>
      </section>

      {/* PRUEBA */}
      <section className="bg-[#0F3C5C] py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl text-3xl font-black md:text-4xl">78 personas ya le dieron 5 estrellas en Google</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-8">
              <p className="text-6xl font-black">5.0</p>
              <p className="mt-2 text-lg"><Estrellas /> 47 reseñas</p>
              <p className="mt-1 text-slate-300">Consultorio en Tepic · Paseo de la Loma 407</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-8">
              <p className="text-6xl font-black">5.0</p>
              <p className="mt-2 text-lg"><Estrellas /> 31 reseñas</p>
              <p className="mt-1 text-slate-300">Puerto Vallarta · Hospital CMQ Premiere</p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-lg text-slate-100">
            Lo que más repiten: que <strong>explica muy bien en consulta</strong> y que da{' '}
            <strong>seguimiento de principio a fin</strong>.
          </p>
          <p className="mt-2 text-sm text-slate-400">Calificaciones de Google Maps, revisadas el 1 de diciembre de 2026.</p>
        </div>
      </section>

      {/* OFERTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">
            En tu valoración sales sabiendo qué hacer con tu vesícula
          </h2>
          <p className="mt-6 text-slate-800">En una consulta con el Dr. Parra:</p>
          <ol className="mt-4 space-y-4">
            {[
              <Confirmar key="1">Revisa tus estudios. Si todavía no tienes ultrasonido, te dice cuál hacerte.</Confirmar>,
              <span key="2">Te explica si tu vesícula se tiene que operar y por qué.</span>,
              <Confirmar key="3">Si sí, te dice cómo sería la cirugía, dónde y cuánto cuesta todo.</Confirmar>,
            ].map((item, i) => (
              <li key={i} className="flex gap-4 text-slate-800">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#2FA4B7] font-black text-white">
                  {i + 1}
                </span>
                <span className="pt-1">{item}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <p className="font-bold text-[#0F3C5C]">Tepic</p>
              <p className="text-slate-700">Paseo de la Loma 407, Centro</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <p className="font-bold text-[#0F3C5C]">Puerto Vallarta</p>
              <p className="text-slate-700">Hospital CMQ Premiere, Av. Francisco Villa 1749</p>
            </div>
          </div>
          <div className="mt-10">
            <BotonWhatsApp source="vesicula_oferta" />
            <PruebaBajoBoton />
          </div>
        </div>
      </section>

      {/* QUITAR RIESGO (sin garantía) */}
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl border-2 border-[#2FA4B7] bg-white p-8 md:p-10">
            <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">Si no te tienes que operar, te lo decimos</h2>
            <p className="mt-5 text-slate-800">
              <Confirmar>
                No todas las piedras se operan. Si en tu caso no hace falta, el Dr. Parra te lo dice y te explica cómo
                cuidarte.
              </Confirmar>
            </p>
            <p className="mt-4 text-slate-800">
              Lo que sí no conviene es seguir esperando el siguiente cólico sin saber qué tienes.
            </p>
          </div>
        </div>
      </section>

      {/* SIGUIENTE PASO */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">Así agendas, en menos de un minuto</h2>
          <ol className="relative mt-10 space-y-8 border-l-2 border-slate-200 pl-8">
            {[
              'Tocas el botón y se abre WhatsApp con tu mensaje ya escrito.',
              <span key="2">
                Te contesta el equipo del Dr. Parra y te da fecha en Tepic o en Puerto Vallarta.{' '}
                <Confirmar>[Pendiente: quién contesta y en qué horario.]</Confirmar>
              </span>,
              'Llegas a tu consulta con tus estudios, si los tienes.',
              'Sales sabiendo si te tienes que operar, cómo y cuándo.',
            ].map((paso, i) => (
              <li key={i} className="relative text-slate-800">
                <span className="absolute -left-[3.05rem] flex h-9 w-9 items-center justify-center rounded-full bg-[#0F3C5C] font-black text-white">
                  {i + 1}
                </span>
                {paso}
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <BotonWhatsApp source="vesicula_pasos" />
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-black text-[#0F3C5C] md:text-4xl">Preguntas frecuentes</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0F3C5C]">
                  {f.q}
                  <span className="text-[#2FA4B7] transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="mt-3 text-slate-700">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* P. D. */}
      <section className="py-16 pb-32 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-lg text-slate-800">
            <strong>P. D.</strong> Si ya te dijeron que tienes piedras en la vesícula, cuidarte te calma pero no las quita. En
            una valoración con el Dr. Parra sales sabiendo si te tienes que operar, cómo sería por laparoscopía y quién te va
            a dar seguimiento. Lo que pierdes si esperas es seguir comiendo con miedo al siguiente cólico.
          </p>
          <div className="mt-8">
            <BotonWhatsApp source="vesicula_pd" />
            <PruebaBajoBoton />
          </div>
        </div>
      </section>

      {/* BARRA FIJA EN CELULAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <a
          href={`tel:${TELEFONO}`}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-full border-2 border-[#0F3C5C] font-bold text-[#0F3C5C]"
        >
          Llamar
        </a>
        <WhatsAppButton
          phone={SITE_CONFIG.phone}
          message={MENSAJE}
          label="WhatsApp"
          source="vesicula_barra"
          className="min-h-[48px] flex-[2]"
        />
      </div>
    </div>
  );
}
