import React from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project11Props {
  onOpenMedia: (media: MediaModalState) => void;
}

export const Project11ReparacionSkills: React.FC<Project11Props> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 1. Presentación del proyecto */}
      <header className="pb-gutter-lg border-b border-light-primary/35 flex flex-col gap-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-primary">
              SUR / Proyectos / Reparación de Skills
            </span>
            <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
              REPARACIÓN DE SKILLS
            </h1>
            <p className="font-title text-title-md text-light-primary">
              Diseño gráfico asistido por IA · Cartelería cultural
            </p>
          </div>

          <div className="flex items-center gap-gutter-md rounded-md border border-light-primary/30 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start lg:self-end shrink-0" aria-hidden="true">
            <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="8" width="22" height="28" rx="1.5" stroke="#4F6234" strokeWidth="1.3" />
              <rect x="18" y="12" width="22" height="28" rx="1.5" fill="#F4E9D2" stroke="#6F1832" strokeWidth="1.3" />
              <circle cx="29" cy="24" r="4" fill="#E66A2C" />
              <line x1="23" y1="33" x2="35" y2="33" stroke="#171717" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col">
              <span className="font-mono text-mono-xs text-light-primary">GEM PERSONALIZADA · SKILL</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">INTERVENCIÓN DE DISEÑO</span>
            </div>
          </div>
        </div>

        {/* Brief & Objetivo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-primary">BRIEF</span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Diseño de un cartel promocional para una noche de música en vivo del Centro Cultural La Esquina, utilizando una Gem personalizada como herramienta de asistencia en el proceso de diseño.
            </p>
          </article>
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-bordo">OBJETIVO</span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Explorar el uso de instrucciones especializadas para orientar la generación gráfica, evaluar sus resultados y realizar correcciones a partir de criterios de diseño.
            </p>
          </article>
        </div>
      </header>

      {/* 2. Dirección de arte */}
      <section aria-labelledby="direccion-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-xs uppercase text-light-primary">DIRECCIÓN DE ARTE</span>
            <h2 id="direccion-heading" className="font-headline text-headline-lg text-light-on-surface">
              Una estética de afiche musical
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Se eligió la serigrafía vintage por su vínculo con la gráfica musical impresa y su carácter cultural y artesanal.
            </p>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-primary shrink-0">SERIGRAFÍA VINTAGE</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-primary">PALETA</span>
            <div className="flex items-center gap-gutter-xs" aria-hidden="true">
              <span className="w-5 h-5 rounded-sm swatch-crema border border-light-outline-variant" />
              <span className="w-5 h-5 rounded-sm swatch-bordo" />
              <span className="w-5 h-5 rounded-sm swatch-negro" />
              <span className="w-5 h-5 rounded-sm swatch-naranja" />
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Crema, bordó, negro y naranja.
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-bordo">ELEMENTO PROTAGONISTA</span>
            <span className="material-symbols-outlined text-headline-md text-bordo" aria-hidden="true">mic</span>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Micrófono antiguo.
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-primary">LENGUAJE VISUAL</span>
            <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">texture</span>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Tipografía retro, texturas de tinta y recursos gráficos de impresión.
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-primary">JERARQUÍA</span>
            <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">format_size</span>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Titular principal y datos del evento en un segundo nivel.
            </p>
          </article>
        </div>
      </section>

      <hr className="border-light-outline-variant" />

      {/* 3. Comparación de resultados */}
      <section aria-labelledby="comparacion-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-primary">COMPARACIÓN DE RESULTADOS</span>
            <h2 id="comparacion-heading" className="font-headline text-headline-lg text-light-on-surface">
              De la generación a la corrección
            </h2>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-primary tabular-nums shrink-0">
            V.01 → V.02 · PROPORCIÓN VERTICAL
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {/* VERSIÓN 01 */}
          <figure className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs uppercase text-light-on-surface">VERSIÓN 01 — PROPUESTA INICIAL</span>
              <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-high border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-variant tabular-nums shrink-0">
                01 / 02
              </span>
            </div>
            <div className="bg-light-surface-bright border-b border-light-outline-variant p-gutter-lg flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '3:4',
                    imageUrl: assetUrl('assets/aistudio/10_6c49d242.jpeg'),
                    title: 'Versión 01 — Propuesta inicial',
                    subtitle: 'REPARACIÓN DE SKILLS · 01 / 02',
                    description: 'Primera generación de la pieza gráfica. Se detectó una estética demasiado digital y una falta de textura artesanal.',
                    caption: 'Versión 01 · Proporción vertical 3:4',
                  })
                }
                className="group w-full aspect-[3/4] rounded border border-light-outline-variant bg-light-surface-container-lowest relative overflow-hidden hover:border-light-primary transition-colors block shadow-sm"
                aria-label="Ampliar Versión 01"
              >
                <img
                  src={assetUrl('assets/aistudio/10_6c49d242.jpeg')}
                  alt="Versión 01 — Propuesta inicial"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
            </div>
            <figcaption className="px-gutter-md py-gutter-md bg-light-surface-container-lowest flex-1">
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Primera generación de la pieza gráfica. Se detectó una estética demasiado digital y una falta de textura artesanal.
              </p>
            </figcaption>
          </figure>

          {/* VERSIÓN 02 */}
          <figure className="rounded-md border border-light-primary/45 bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs uppercase text-light-primary">VERSIÓN 02 — PROPUESTA CORREGIDA</span>
              <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-primary/15 border border-light-primary/35 font-mono text-mono-xs text-light-primary tabular-nums shrink-0">
                02 / 02
              </span>
            </div>
            <div className="bg-light-surface-bright border-b border-light-outline-variant p-gutter-lg flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '3:4',
                    imageUrl: assetUrl('assets/aistudio/11_d55e5a71.jpeg'),
                    title: 'Versión 02 — Propuesta corregida',
                    subtitle: 'REPARACIÓN DE SKILLS · 02 / 02',
                    description:
                      'Se reforzaron las texturas impresas, el marco desgastado y las ondas gráficas alrededor del micrófono, conservando el contenido, la paleta y la composición general.',
                    caption: 'Versión 02 · Proporción vertical 3:4',
                  })
                }
                className="group w-full aspect-[3/4] rounded border border-light-primary/40 bg-light-surface-container-lowest relative overflow-hidden hover:border-light-primary transition-colors block shadow-sm"
                aria-label="Ampliar Versión 02"
              >
                <img
                  src={assetUrl('assets/aistudio/11_d55e5a71.jpeg')}
                  alt="Versión 02 — Propuesta corregida"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
            </div>
            <figcaption className="px-gutter-md py-gutter-md bg-light-surface-container-lowest flex-1">
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Se reforzaron las texturas impresas, el marco desgastado y las ondas gráficas alrededor del micrófono, conservando el contenido, la paleta y la composición general.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Instrucción de corrección */}
      <section aria-labelledby="instruccion-heading" className="flex flex-col gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs uppercase text-light-primary">INSTRUCCIÓN DE CORRECCIÓN</span>
          <h2 id="instruccion-heading" className="font-headline text-headline-lg text-light-on-surface">
            La intervención del diseñador
          </h2>
        </div>

        <blockquote className="rounded-md border border-light-inverse-surface bg-light-inverse-surface text-light-inverse-on-surface p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-light-inverse-primary" aria-hidden="true">edit_note</span>
            <span className="font-mono text-mono-xs uppercase text-light-inverse-primary">INSTRUCCIÓN APLICADA A LA SEGUNDA GENERACIÓN</span>
          </div>
          <p className="font-headline text-headline-md text-light-inverse-on-surface text-pretty">
            “Transformar la estética general para que parezca una auténtica serigrafía vintage, reforzando las texturas de tinta, el grano del papel, la tipografía retro y el protagonismo del micrófono”
          </p>
        </blockquote>
      </section>

      {/* 5. Reflexión final */}
      <section aria-labelledby="reflexion-heading" className="rounded-md border border-light-primary/35 bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-xs mb-gutter-sm">
        <span className="font-mono text-mono-xs uppercase text-light-primary">REFLEXIÓN FINAL</span>
        <h2 id="reflexion-heading" className="font-headline text-headline-md text-light-on-surface">
          Aprendizajes del proceso
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-4xl pt-gutter-xs">
          La experiencia permitió comprender que una Skill puede orientar el proceso creativo, pero requiere decisiones y supervisión del diseñador. La revisión de la primera propuesta permitió identificar aspectos mejorables y formular una instrucción específica. La segunda versión ganó carácter artesanal y coherencia con la dirección de arte planteada. Antes de su presentación final, se revisaría la distribución superior y la legibilidad de los datos a tamaño real.
        </p>
      </section>
    </div>
  );
};
