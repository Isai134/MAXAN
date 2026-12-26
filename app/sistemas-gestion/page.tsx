import { Courses } from '@/components/Courses';
import { CheckCircle2 } from 'lucide-react';
import { ButtonLink } from '@/components/ButtonLink';
import { CTA } from '@/components/CTA';
import { MotionReveal } from '@/components/MotionReveal';
import { PageHeader } from '@/components/PageHeader';
import { SectionWrapper } from '@/components/SectionWrapper';
import { managementSystemStandards } from '@/data/service-portfolio';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Sistemas de gestión',
  'Servicios de certificación para sistemas de gestión basados en normas ISO.',
  '/sistemas-gestion',
);

const cycle = [
  ['Solicitud y revisión', 'MAXAN revisa la solicitud y define el alcance de la certificación.'],
  [
    'Plan de auditoría',
    'El número de sistemas, los riesgos del sector, el personal y las sedes determinan la duración y el programa.',
  ],
  [
    'Auditoría inicial',
    'La etapa 2 debe realizarse en los 90 días siguientes al cierre de la etapa 1.',
  ],
  ['Decisión', 'La decisión favorable inicia el ciclo de certificación.'],
  [
    'Vigilancia',
    'El primer seguimiento se realiza dentro de los 12 meses posteriores a la decisión. Después hay al menos una vigilancia anual, salvo en el año de renovación.',
  ],
  [
    'Renovación',
    'En el tercer año, antes de que venza el certificado, se realiza la auditoría de renovación.',
  ],
];

export default function ManagementSystemsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title="Sistemas de gestión para organizaciones que quieren avanzar con método."
        description="Explora las seis normas ISO, consulta los cursos de cada una y conoce las etapas de la auditoría de certificación."
        breadcrumbs={[{ label: 'Sistemas de gestión' }]}
      />
      <SectionWrapper>
        <div className="grid gap-10 lg:grid-cols-[.64fr_1.36fr]">
          <MotionReveal className="lg:sticky lg:top-32 lg:h-fit">
            <p className="eyebrow">Normas internacionales</p>
            <p className="font-serif text-[clamp(7rem,16vw,14rem)] leading-[.72] tracking-[-.1em] text-maxan-500">
              ISO
            </p>
            <p className="mt-10 max-w-sm text-lg leading-8 text-secondary">
              Cada proceso se define con base en las necesidades de la organización, el alcance
              solicitado y los requisitos aplicables de la norma.
            </p>
            <a
              href="#proceso-iso"
              className="mt-6 inline-block border-b-2 border-maxan-600 pb-1 text-sm font-semibold text-maxan-800"
            >
              Ver el proceso de certificación
            </a>
          </MotionReveal>
          <div className="border-t border-ink/15">
            {managementSystemStandards.map((standard, index) => (
              <MotionReveal key={standard.code} delay={index * 0.05}>
                <article className="grid gap-4 border-b border-ink/15 py-8 sm:grid-cols-[145px_1fr] sm:items-start sm:py-10">
                  <p className="font-mono text-xl tracking-tight text-maxan-700">
                    {standard.code}
                    <span className="mt-1 block text-sm text-secondary">
                      Ed. {standard.editions}
                    </span>
                  </p>
                  <div>
                    <h2 className="font-serif text-2xl font-normal tracking-[-0.015em]">
                      {standard.title}
                    </h2>
                    <p className="mt-3 max-w-xl leading-7 text-secondary">{standard.description}</p>
                    <Courses items={standard.courses} />
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>
      <div className="bg-surface">
        <SectionWrapper id="proceso-iso" className="scroll-mt-24">
          <p className="eyebrow">Sistemas de gestión</p>
          <h2 className="section-title">Ciclo de certificación ISO</h2>
          <ol className="mt-12 grid gap-y-10 md:grid-cols-3">
            {cycle.map(([title, body], i) => (
              <li
                key={title}
                className="relative border-l border-maxan-600 pl-6 pr-6 md:border-l-0 md:border-t md:pl-0 md:pt-6"
              >
                <span className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-maxan-700 md:left-0 md:-top-1.5" />
                <span className="font-mono text-sm text-maxan-700">0{i + 1}</span>
                <h3 className="mt-2 font-serif text-2xl">{title}</h3>
                <p className="mt-3 leading-7 text-secondary">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-ink/20 pt-5 text-sm leading-6 text-secondary">
            <strong>Auditorías especiales.</strong> Pueden solicitarse por cambios de alcance,
            notificación a corto plazo, restauración, transición o transferencia del certificado.
          </p>
        </SectionWrapper>
      </div>
      <div>
        <SectionWrapper>
          <div className="grid gap-10 border-y border-ink/15 py-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow">Antes de iniciar</p>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.015em]">
                Confirmemos el alcance adecuado.
              </h2>
              <p className="mt-4 max-w-3xl leading-7 text-secondary">
                El equipo de MAXAN te orientará sobre la norma, el alcance de servicio y los
                requisitos aplicables a tu organización.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-maxan-800">
              <CheckCircle2 className="h-5 w-5 shrink-0" /> Atención personalizada
            </div>
          </div>
          <div className="mt-8">
            <ButtonLink href="/solicitud-servicio">Solicitar información</ButtonLink>
          </div>
        </SectionWrapper>
      </div>
      <CTA title="¿Buscas certificar un sistema de gestión?" />
    </>
  );
}
