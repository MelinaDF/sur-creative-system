import React from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project10Props {
  onOpenMedia: (media: MediaModalState) => void;
}

export const Project10PromptsGauntlet: React.FC<Project10Props> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 1. Presentación del caso */}
      <header className="pb-gutter-lg border-b border-light-secondary/40 flex flex-col gap-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">
              SUR / Proyectos / Prompts Gauntlet
            </span>
            <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
              PROMPTS GAUNTLET
            </h1>
            <p className="font-title text-title-md text-light-secondary">
              Metodología de diseño · Cartelería cultural
            </p>
          </div>

          <div className="flex items-center gap-gutter-md rounded-md border border-light-secondary/35 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start lg:self-end shrink-0" aria-hidden="true">
            <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="18" stroke="#466366" strokeWidth="1" strokeDasharray="2 3" />
              <circle cx="24" cy="24" r="11" stroke="#6F1832" strokeWidth="1.2" />
              <line x1="24" y1="2" x2="24" y2="10" stroke="#466366" strokeWidth="1.2" />
              <line x1="24" y1="38" x2="24" y2="46" stroke="#466366" strokeWidth="1.2" />
              <line x1="2" y1="24" x2="10" y2="24" stroke="#466366" strokeWidth="1.2" />
              <line x1="38" y1="24" x2="46" y2="24" stroke="#466366" strokeWidth="1.2" />
              <rect x="20.5" y="15" width="7" height="11" rx="3.5" fill="#E66A2C" stroke="#171717" strokeWidth="1.2" />
              <path d="M17 24 C17 28, 20 30, 24 30 C28 30, 31 28, 31 24" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="24" y1="30" x2="24" y2="34" stroke="#171717" strokeWidth="1.2" />
            </svg>
            <div className="flex flex-col">
              <span className="font-mono text-mono-xs text-light-secondary">CENTRO CULTURAL LA ESQUINA</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">NOCHE DE MÚSICA EN VIVO</span>
            </div>
          </div>
        </div>

        {/* Brief & Objetivo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">BRIEF</span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Desarrollo de un cartel promocional para una noche de música en vivo del Centro Cultural La Esquina, dirigido a jóvenes y adultos interesados en propuestas culturales.
            </p>
          </article>
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-bordo">OBJETIVO</span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Aplicar la metodología Gauntlet Prompt para transformar una instrucción general en un proceso de diseño estructurado, con criterios verificables y revisión adversarial.
            </p>
          </article>
        </div>
      </header>

      {/* 2. Concepto y dirección de arte */}
      <section aria-labelledby="concepto-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">CONCEPTO Y DIRECCIÓN DE ARTE</span>
            <h2 id="concepto-heading" className="font-headline text-headline-lg text-light-on-surface">
              La música del barrio en primer plano
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Una propuesta gráfica que presenta la música en vivo como punto de encuentro, mediante una estética de afiche vintage inspirada en la impresión serigráfica.
            </p>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-secondary shrink-0">SERIGRAFÍA · AFICHE VINTAGE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Paleta cromática */}
          <div className="lg:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-md">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">PALETA CROMÁTICA DEL CARTEL</span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {[
                { name: 'Crema', hex: '#F4E9D2', swatch: 'swatch-crema' },
                { name: 'Bordó', hex: '#6F1832', swatch: 'swatch-bordo' },
                { name: 'Naranja', hex: '#E66A2C', swatch: 'swatch-naranja' },
                { name: 'Negro', hex: '#171717', swatch: 'swatch-negro' },
              ].map((color) => (
                <div key={color.name} className="rounded border border-light-outline-variant overflow-hidden flex flex-col">
                  <div className={`h-12 ${color.swatch} border-b border-light-outline-variant`} />
                  <div className="px-gutter-sm py-gutter-xs bg-light-surface-container-lowest flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface">{color.name}</span>
                    <span className="font-mono text-mono-xs text-light-on-surface-variant">{color.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recursos visuales y tipográficos */}
          <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-md">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">RECURSOS VISUALES Y TIPOGRÁFICOS</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="rounded bg-light-surface-bright border border-light-outline-variant p-gutter-sm flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-bordo shrink-0" aria-hidden="true">mic</span>
                <p className="font-body text-body-sm text-light-on-surface text-pretty">
                  Micrófono antiguo como elemento protagonista.
                </p>
              </div>
              <div className="rounded bg-light-surface-bright border border-light-outline-variant p-gutter-sm flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-light-secondary shrink-0" aria-hidden="true">title</span>
                <p className="font-body text-body-sm text-light-on-surface text-pretty">
                  Tipografía sans serif pesada y expresiva para titulares.
                </p>
              </div>
              <div className="rounded bg-light-surface-bright border border-light-outline-variant p-gutter-sm flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-light-secondary shrink-0" aria-hidden="true">notes</span>
                <p className="font-body text-body-sm text-light-on-surface text-pretty">
                  Tipografía sans serif clara para información secundaria.
                </p>
              </div>
              <div className="rounded bg-light-surface-bright border border-light-outline-variant p-gutter-sm flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-bordo shrink-0" aria-hidden="true">flare</span>
                <p className="font-body text-body-sm text-light-on-surface text-pretty">
                  Formas radiales, contornos marcados y texturas sutiles de impresión.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-light-outline-variant" />

      {/* 3. Metodología Gauntlet Prompt — Las cuatro cajas del método */}
      <section aria-labelledby="metodo-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">METODOLOGÍA GAUNTLET PROMPT</span>
            <h2 id="metodo-heading" className="font-headline text-headline-lg text-light-on-surface">
              Las cuatro cajas del método
            </h2>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums shrink-0">04 ETAPAS CONECTADAS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-secondary/45 bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm relative">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums">01 — TAREA</span>
              <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty flex-1">
              Definición del rol, el encargo, el público y los requisitos de la pieza.
            </p>
          </article>

          <article className="rounded-md border border-light-secondary/45 bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm relative">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums">02 — MÉTODO</span>
              <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty flex-1">
              Planificación, generación, evaluación adversarial y corrección iterativa.
            </p>
          </article>

          <article className="rounded-md border border-light-secondary/45 bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm relative">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-bordo tabular-nums">03 — LISTÓN</span>
              <span className="material-symbols-outlined text-body-md text-bordo" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty flex-1">
              Criterios verificables de aprobación: textos, jerarquía, legibilidad, protagonismo, paleta y composición.
            </p>
          </article>

          <article className="rounded-md border border-light-secondary bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm relative">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums">04 — ENTREGABLE</span>
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">check_circle</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty flex-1">
              Desarrollo de la propuesta final y documentación del proceso.
            </p>
          </article>
        </div>
      </section>

      <hr className="border-light-outline-variant" />

      {/* 4. Auditoría adversarial + 5. Resultado final */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <section aria-labelledby="auditoria-heading" className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">AUDITORÍA ADVERSARIAL</span>
            <h2 id="auditoria-heading" className="font-headline text-headline-lg text-light-on-surface">
              Tres rondas de evaluación
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              Registro documental de las objeciones y correcciones del proceso editorial, sin capturas visuales intermedias.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md flex-1 justify-between">
            <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums">RONDA 01</span>
                <span className="px-gutter-sm py-gutter-xs rounded-sm badge-rechazada font-mono text-mono-xs uppercase">RECHAZADA</span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                <strong className="font-semibold">Objeción:</strong> competencia entre titular y bajada, información temporal poco agrupada y textura vintage insuficiente.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                <strong className="font-semibold text-light-on-surface">Corrección:</strong> reorganización de la jerarquía, agrupación de datos y refuerzo del lenguaje gráfico artesanal.
              </p>
            </article>

            <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums">RONDA 02</span>
                <span className="px-gutter-sm py-gutter-xs rounded-sm badge-observaciones font-mono text-mono-xs uppercase">
                  RECHAZADA CON OBSERVACIONES
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                <strong className="font-semibold">Objeción:</strong> riesgo de pérdida de legibilidad por los efectos gráficos y necesidad de reforzar el acceso gratuito.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                <strong className="font-semibold text-light-on-surface">Corrección:</strong> limitación de texturas a los fondos, mayor contraste y recuperación del protagonismo del micrófono.
              </p>
            </article>

            <article className="rounded-md border border-light-primary/45 bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums">RONDA 03</span>
                <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-primary/15 border border-light-primary/35 text-light-primary font-mono text-mono-xs uppercase">
                  APROBADA
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                <strong className="font-semibold">Resultado:</strong> cumplimiento de los criterios de texto, jerarquía, contraste, paleta y equilibrio compositivo.
              </p>
            </article>
          </div>
        </section>

        <section aria-labelledby="resultado-heading" className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">RESULTADO FINAL</span>
            <h2 id="resultado-heading" className="font-headline text-headline-lg text-light-on-surface">
              Propuesta gráfica final
            </h2>
          </div>

          <figure className="flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs uppercase text-light-secondary">CARTEL PROMOCIONAL · LA ESQUINA</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums shrink-0">PROPORCIÓN 3:4</span>
            </div>
            <div className="flex-1 bg-light-surface-bright border-b border-light-outline-variant p-gutter-lg flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '3:4',
                    imageUrl: assetUrl('assets/aistudio/10_1da3c4a8.jpeg'),
                    title: 'Cartel promocional · Centro Cultural La Esquina',
                    subtitle: 'PROMPTS GAUNTLET · PROPORCIÓN 3:4',
                    description: 'Pieza gráfica aprobada en Ronda 03 tras auditoría adversarial, con paleta Crema, Bordó, Naranja y Negro.',
                    caption: 'Afiche final aprobado · Proporción 3:4',
                  })
                }
                className="group w-full max-w-[380px] aspect-[3/4] rounded border border-light-secondary/35 bg-light-surface-container-lowest relative overflow-hidden hover:border-light-secondary transition-colors block shadow-sm"
                aria-label="Ampliar propuesta gráfica final"
              >
                <img
                  src={assetUrl('assets/aistudio/10_1da3c4a8.jpeg')}
                  alt="Cartel promocional Noche de Música en Vivo · Centro Cultural La Esquina"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
            </div>
            <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                Pieza gráfica aprobada en formato vertical completo.
              </p>
              <span className="font-mono text-mono-xs text-light-secondary shrink-0">AFICHE FINAL</span>
            </figcaption>
          </figure>
        </section>
      </div>

      {/* 6. Conclusión */}
      <section aria-labelledby="conclusion-heading" className="rounded-md border border-light-secondary/40 bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-xs">
        <span id="conclusion-heading" className="font-mono text-mono-xs uppercase text-light-secondary">CONCLUSIÓN</span>
        <p className="font-body text-body-md text-light-on-surface text-pretty max-w-4xl">
          La metodología Gauntlet permitió transformar una instrucción general en un proceso de diseño con objetivos y criterios verificables. La incorporación de una instancia de auditoría adversarial favoreció la detección de problemas y la mejora de la propuesta antes de su aprobación. El método amplía el alcance de un prompt tradicional al incorporar planificación, evaluación y corrección, manteniendo la intervención humana como instancia final de validación.
        </p>
      </section>
    </div>
  );
};
