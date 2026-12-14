import React from 'react';
import { MediaModalState } from '../../types/sur';
import { assetUrl } from '../../utils/assetUrl';

interface EstudioViewProps {
  onOpenMedia: (media: MediaModalState) => void;
}

export const EstudioView: React.FC<EstudioViewProps> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Left Editorial Column: Sobre Mí & Áreas de Interés */}
      <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
        {/* Header Block */}
        <header className="pb-gutter-lg border-b border-ochre/35 flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-5 h-0.5 bg-ochre inline-block" aria-hidden="true" />
            <span className="font-mono text-mono-xs uppercase text-ochre-dark">
              SUR / ESTUDIO
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface tracking-tight text-balance">
            SOBRE MÍ
          </h1>
        </header>

        {/* Editorial Bio Copy */}
        <div className="flex flex-col gap-gutter-md max-w-prose">
          <p className="font-title text-title-md text-light-on-surface text-pretty">
            Soy diseñadora gráfica en formación y fotógrafa. Me interesa explorar la comunicación visual desde diferentes lenguajes, combinando creatividad, sensibilidad estética y herramientas digitales.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Mi trabajo parte de la observación, la experimentación y la búsqueda de soluciones visuales que comuniquen ideas con identidad y propósito.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Me interesa aprender, explorar nuevas tecnologías y descubrir cómo pueden ampliar las posibilidades del diseño sin reemplazar la mirada creativa.
          </p>
        </div>

        {/* Áreas de Interés */}
        <section
          aria-labelledby="intereses-heading"
          className="pt-gutter-md border-t border-ochre/35 flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2 id="intereses-heading" className="font-mono text-mono-xs uppercase text-ochre-dark">
              ÁREAS DE INTERÉS
            </h2>
            <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
              04
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            <article className="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <span className="w-8 h-8 rounded-sm bg-light-surface-container border border-ochre/35 text-ochre-dark inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  brush
                </span>
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Diseño gráfico e identidad visual.
              </p>
            </article>

            <article className="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <span className="w-8 h-8 rounded-sm bg-light-surface-container border border-ochre/35 text-ochre-dark inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Fotografía y dirección de arte.
              </p>
            </article>

            <article className="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <span className="w-8 h-8 rounded-sm bg-light-surface-container border border-ochre/35 text-ochre-dark inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  devices
                </span>
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Comunicación digital.
              </p>
            </article>

            <article className="h-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <span className="w-8 h-8 rounded-sm bg-light-surface-container border border-ochre/35 text-ochre-dark inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  tune
                </span>
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Diseño y experimentación con inteligencia artificial.
              </p>
            </article>
          </div>
        </section>
      </div>

      {/* Right Editorial Column: Portrait Photo Frame */}
      <aside className="lg:col-span-5 flex flex-col gap-gutter-md">
        <figure className="rounded-md border border-ochre/45 bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-md shadow-sm">
          <button
            type="button"
            onClick={() =>
              onOpenMedia({
                title: 'Fotografía personal · Melina Del Fedele',
                subtitle: 'ESTUDIO / RETRATO · FORMATO 4:5',
                aspect: '4:5',
                type: 'image',
                imageUrl: assetUrl('assets/aistudio/IMG_4786_95f62dcb.PNG'),
                description:
                  'Espacio de estudio creativo y fotografía personal de Melina Del Fedele.',
                caption: 'SUR — CREATIVE SYSTEM · ESTUDIO',
              })
            }
            className="w-full aspect-[4/5] rounded-sm bg-light-surface-container border border-ochre/45 relative overflow-hidden group block"
            aria-label="Ampliar fotografía personal"
          >
            <img
              src={assetUrl('assets/aistudio/IMG_4786_95f62dcb.PNG')}
              alt="Fotografía personal · Melina Del Fedele"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
            </span>
          </button>

          <figcaption className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
              SUR — CREATIVE SYSTEM
            </span>
            <span className="font-mono text-mono-xs text-ochre-dark">ESTUDIO</span>
          </figcaption>
        </figure>
      </aside>
    </div>
  );
};
