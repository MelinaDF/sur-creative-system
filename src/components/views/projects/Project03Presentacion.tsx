import React from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project03Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const FINAL_VIDEO = assetUrl('assets/aistudio/Presentaci_n_profesional_bbd72c4b.mp4');

const FRAMES: { num: string; imageUrl: string }[] = [
  { num: '01', imageUrl: assetUrl('assets/aistudio/1_03cdc8c1.png') },
  { num: '02', imageUrl: assetUrl('assets/aistudio/2_3d7156d7.png') },
  { num: '03', imageUrl: assetUrl('assets/aistudio/3_d605340c.png') },
  { num: '04', imageUrl: assetUrl('assets/aistudio/4_c0185538.png') },
  { num: '05', imageUrl: assetUrl('assets/aistudio/5_f17e8f10.png') },
  { num: '06', imageUrl: assetUrl('assets/aistudio/6_8c54d3c2.png') },
  { num: '07', imageUrl: assetUrl('assets/aistudio/7_bb2ab4d0.png') },
  { num: '08', imageUrl: assetUrl('assets/aistudio/8_85007ff7.png') },
];

export const Project03Presentacion: React.FC<Project03Props> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 2. Encabezado con marcas sutiles de línea de tiempo */}
      <header className="pb-gutter-lg border-b border-light-secondary/35 flex flex-col gap-gutter-sm relative">
        <div className="flex items-center justify-between">
          <span className="font-mono text-mono-xs uppercase text-light-secondary">
            SUR / Proyectos / Presentación profesional y otros
          </span>
          {/* Subtle audiovisual timeline ticks */}
          <div className="hidden sm:flex items-center gap-1.5 text-light-secondary/60" aria-hidden="true">
            <span className="w-px h-2 bg-light-secondary" />
            <span className="w-px h-1 bg-light-outline-variant" />
            <span className="w-px h-1 bg-light-outline-variant" />
            <span className="w-px h-2 bg-light-secondary" />
            <span className="w-px h-1 bg-light-outline-variant" />
            <span className="w-px h-1 bg-light-outline-variant" />
            <span className="w-px h-2 bg-light-secondary" />
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-sm">
          <h1 className="font-display text-headline-lg text-light-on-surface text-balance">
            Presentación profesional
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Investigación, storyboard y producción audiovisual · Proyecto 03
          </p>
        </div>
      </header>

      {/* 3. Planteo inicial & 4. Objetivo del proyecto */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        <section aria-labelledby="planteo-heading" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
            <h2 id="planteo-heading" className="font-headline text-title-md text-light-on-surface">
              Planteo inicial
            </h2>
            <span className="font-mono text-mono-xs text-light-secondary tabular-nums">01</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            La incorporación de la inteligencia artificial está transformando nuestras formas de trabajar, aprender y comunicarnos. El desafío consiste en comprender estos cambios y explorar cómo adaptarnos a nuevas herramientas y procesos.
          </p>
        </section>

        <section aria-labelledby="objetivo-heading" className="rounded-md border border-light-secondary/35 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <div className="flex items-center justify-between border-b border-light-secondary/20 pb-gutter-xs">
            <h2 id="objetivo-heading" className="font-headline text-title-md text-light-on-surface">
              Objetivo del proyecto
            </h2>
            <span className="font-mono text-mono-xs text-light-secondary tabular-nums">02</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            Desarrollar una pieza audiovisual divulgativa sobre el proceso de adaptación a la inteligencia artificial, a partir de la investigación, la organización narrativa y la planificación visual del contenido.
          </p>
        </section>
      </div>

      {/* 5. Proceso de trabajo (3 bloques conectados en línea de tiempo) */}
      <section aria-labelledby="proceso-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="proceso-heading" className="font-headline text-headline-md text-light-on-surface">
            Proceso de trabajo
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-secondary">SECUENCIA · 03 ETAPAS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-secondary">01. INVESTIGACIÓN Y CONTENIDO</span>
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Se utilizó NotebookLM para desarrollar un artículo divulgativo de aproximadamente 800 palabras, dirigido a una audiencia amplia y con un enfoque editorial inspirado en revistas de divulgación científica.
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-secondary">02. PLANIFICACIÓN VISUAL</span>
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              A partir del contenido, se solicitó una tabla de fotogramas clave que permitió estructurar el storyboard y definir visualmente la narrativa del video.
            </p>
          </article>

          <article className="rounded-md border border-light-secondary/40 bg-light-surface-bright p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between border-b border-light-secondary/20 pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-secondary">03. GUION GRÁFICO</span>
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">movie_edit</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Se desarrolló un guion gráfico como guía para trasladar la propuesta visual a una herramienta de generación audiovisual.
            </p>
          </article>
        </div>
      </section>

      {/* 6. Storyboard protagonista: Secuencia visual / Storyboard (8 fotogramas) */}
      <section aria-labelledby="storyboard-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-secondary/40 pb-gutter-sm">
          <h2 id="storyboard-heading" className="font-headline text-headline-md text-light-on-surface">
            Secuencia visual / Storyboard
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums">08 FOTOGRAMAS</span>
        </div>

        <div className="rounded-md border border-light-secondary/35 bg-light-surface-container p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
              <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">CONTINUIDAD NARRATIVA</span>
            </div>
            <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">01 — 08</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            {FRAMES.map((frame) => (
              <button
                key={frame.num}
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: frame.imageUrl ? 'image' : 'video',
                    aspect: '16:9',
                    title: `Fotograma ${frame.num} · Storyboard`,
                    subtitle: 'PROYECTO 03 · CONTINUIDAD NARRATIVA',
                    description: 'Fotograma clave perteneciente a la tabla de planificación visual desarrollada en NotebookLM para la pieza divulgativa.',
                    imageUrl: frame.imageUrl,
                    caption: `Fotograma ${frame.num} de 08 — Proporción 16:9`,
                  })
                }
                className="group rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col text-left hover:border-light-secondary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
              >
                <div className="w-full aspect-video bg-light-surface-bright border-b border-dashed border-light-secondary/35 flex flex-col items-center justify-center relative overflow-hidden">
                  {frame.imageUrl ? (
                    <>
                      <img
                        src={frame.imageUrl}
                        alt={`Fotograma ${frame.num} del storyboard de Presentación profesional`}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                      />
                      <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-title-md">zoom_in</span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 border-t border-l border-light-secondary/50 absolute top-2 left-2" aria-hidden="true" />
                      <span className="w-2 h-2 border-b border-r border-light-secondary/50 absolute bottom-2 right-2" aria-hidden="true" />
                      <span className="material-symbols-outlined text-title-md text-light-secondary/60" aria-hidden="true">crop_16_9</span>
                    </>
                  )}
                </div>
                <div className="w-full px-gutter-sm py-gutter-xs flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-light-secondary tabular-nums">{frame.num}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">FOTOGRAMA</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Resultado audiovisual: Pieza final */}
      <section aria-labelledby="pieza-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-secondary/40 pb-gutter-sm">
          <h2 id="pieza-heading" className="font-headline text-headline-md text-light-on-surface">
            Pieza final
          </h2>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'video',
                  aspect: '16:9',
                  title: 'Pieza final — Presentación profesional',
                  subtitle: 'PROYECTO 03 · RESULTADO AUDIOVISUAL',
                  description: 'Pieza audiovisual divulgativa sobre el proceso de adaptación a la inteligencia artificial generada con Dee Vid AI.',
                  videoUrl: FINAL_VIDEO,
                  caption: 'Formato 16:9 · NotebookLM + Dee Vid AI',
                })
              }
              className="inline-flex items-center gap-1.5 font-mono text-mono-xs uppercase text-light-secondary hover:opacity-80 transition-opacity"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">open_in_full</span>
              <span>Ampliar</span>
            </button>
            <span className="font-mono text-mono-xs uppercase text-light-secondary">RESULTADO AUDIOVISUAL</span>
          </div>
        </div>

        <div className="relative w-full rounded-md border border-light-secondary/50 bg-light-inverse-surface overflow-hidden flex flex-col shadow-md">
          <video
            src={FINAL_VIDEO}
            controls
            playsInline
            preload="metadata"
            aria-label="Pieza final — Presentación profesional"
            className="w-full aspect-video bg-black object-contain block"
          />
          <div className="px-gutter-md py-gutter-sm border-t border-light-outline/30 flex items-center justify-between gap-gutter-md bg-light-inverse-surface">
            <span className="font-headline text-title-md text-light-inverse-on-surface">
              Pieza final · Presentación profesional
            </span>
            <span className="font-mono text-mono-xs text-light-inverse-on-surface/75 tabular-nums">
              16:9 · NOTEBOOKLM + DEE VID AI
            </span>
          </div>
        </div>
      </section>

      {/* 8. Herramientas utilizadas */}
      <section aria-labelledby="herramienta-heading" className="flex flex-col gap-gutter-md pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="herramienta-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">02 HERRAMIENTAS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-secondary/35 bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md h-full">
            <div className="w-10 h-10 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu_book</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">NotebookLM</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Investigación, desarrollo del artículo, organización del contenido y planificación visual.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-secondary/35 bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md h-full">
            <div className="w-10 h-10 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">movie</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Dee Vid AI</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Generación del video a partir de los fotogramas del storyboard.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
