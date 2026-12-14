import React from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project08Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const SCENES = [
  {
    code: 'ESCENA 01 · ENTORNO URBANO',
    num: '01 / 04',
    url: assetUrl('assets/aistudio/8A_95425810.jpg'),
    desc: 'Imagen publicitaria del producto en un entorno urbano.',
  },
  {
    code: 'ESCENA 02 · INTERVENCIÓN GRÁFICA',
    num: '02 / 04',
    url: assetUrl('assets/aistudio/8B_c1c3a299.jpg'),
    desc: 'Producto en un escenario urbano con intervención gráfica y estética contemporánea.',
  },
  {
    code: 'ESCENA 03 · ESTUDIO GEOMÉTRICO',
    num: '03 / 04',
    url: assetUrl('assets/aistudio/8D_34d4f93c.jpg'),
    desc: 'Fotografía de estudio con iluminación dramática y composición geométrica.',
  },
  {
    code: 'ESCENA 04 · ATARDECER URBANO',
    num: '04 / 04',
    url: assetUrl('assets/aistudio/8F_1d788106.jpg'),
    desc: 'Producto en un entorno urbano con iluminación cálida de atardecer.',
  },
];

const MODELS = [
  {
    title: 'MODELO 01 · EN MOVIMIENTO',
    num: '01 / 02',
    url: assetUrl('assets/aistudio/8C_551d0850.jpg'),
    desc: 'Composición de modelo en movimiento, con protagonismo de las zapatillas.',
  },
  {
    title: 'MODELO 02 · ARQUITECTURA URBANA',
    num: '02 / 02',
    url: assetUrl('assets/aistudio/8E_5ece7d59.jpg'),
    desc: 'Composición de modelo en un entorno arquitectónico urbano.',
  },
];

export const Project08VideoMeta: React.FC<Project08Props> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 1. Presentación del proyecto */}
      <header className="pb-gutter-lg border-b border-light-tertiary/35 flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs max-w-prose">
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">
            SUR / Proyectos / Video Meta
          </span>
          <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
            VIDEO META
          </h1>
          <p className="font-title text-title-md text-light-tertiary">
            Campaña visual · Lanzamiento de producto
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-gutter-xs">
            Desarrollo de una campaña publicitaria para el lanzamiento de unas zapatillas de diseño, explorando la generación de imágenes comerciales y contenido audiovisual mediante inteligencia artificial.
          </p>
        </div>

        <div className="flex items-center gap-gutter-md rounded-md border border-light-tertiary/30 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start lg:self-end shrink-0" aria-hidden="true">
          <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 14 V8 H14" stroke="#98412F" strokeWidth="1.4" strokeLinecap="square" />
            <path d="M34 8 H40 V14" stroke="#98412F" strokeWidth="1.4" strokeLinecap="square" />
            <path d="M8 34 V40 H14" stroke="#98412F" strokeWidth="1.4" strokeLinecap="square" />
            <path d="M34 40 H40 V34" stroke="#98412F" strokeWidth="1.4" strokeLinecap="square" />
            <path d="M15 17 L24 32 L33 17" stroke="#98412F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="27" y1="26" x2="36" y2="26" stroke="#98412F" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="24" cy="14" r="1.5" fill="#98412F" />
          </svg>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-light-tertiary">CAMPAÑA DE MODA URBANA</span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">07 PIEZAS · 01 VIDEO</span>
          </div>
        </div>
      </header>

      {/* 2. Desarrollo visual del producto — Exploración de escenarios */}
      <section aria-labelledby="escenarios-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-tertiary">DESARROLLO VISUAL DEL PRODUCTO</span>
            <h2 id="escenarios-heading" className="font-headline text-headline-lg text-light-on-surface">
              Exploración de escenarios
            </h2>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary tabular-nums shrink-0">04 ESCENAS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {SCENES.map((scene) => (
            <figure key={scene.num} className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
              <div className="px-gutter-sm py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs uppercase text-light-tertiary">{scene.code}</span>
                <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums shrink-0">{scene.num}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '4:5',
                    imageUrl: scene.url,
                    title: scene.code,
                    subtitle: `VIDEO META · ${scene.num}`,
                    description: scene.desc,
                    caption: 'Meta AI — Muse Image · Exploración de escenarios',
                  })
                }
                className="group aspect-[4/5] w-full bg-light-surface-bright border-b border-light-outline-variant relative overflow-hidden block"
                aria-label={`Ampliar ${scene.code}`}
              >
                <img
                  src={scene.url}
                  alt={scene.code}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
              <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest flex-1">
                <p className="font-body text-body-sm text-light-on-surface text-pretty">{scene.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <hr className="border-light-outline-variant" />

      {/* 3. Producto en contexto — Aplicación y modelado */}
      <section aria-labelledby="modelado-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-tertiary">PRODUCTO EN CONTEXTO</span>
            <h2 id="modelado-heading" className="font-headline text-headline-lg text-light-on-surface">
              Aplicación y modelado
            </h2>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary tabular-nums shrink-0">02 MODELOS VIRTUALES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {MODELS.map((m) => (
            <figure key={m.num} className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
              <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between">
                <span className="font-mono text-mono-xs uppercase text-light-tertiary">{m.title}</span>
                <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">{m.num}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '4:5',
                    imageUrl: m.url,
                    title: m.title,
                    subtitle: `VIDEO META · ${m.num}`,
                    description: m.desc,
                    caption: 'Meta AI — Muse Image · Proporción 4:5',
                  })
                }
                className="group aspect-[4/5] w-full bg-light-surface-bright border-b border-light-outline-variant relative overflow-hidden block"
                aria-label={`Ampliar ${m.title}`}
              >
                <img
                  src={m.url}
                  alt={m.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
              <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest">
                <p className="font-body text-body-sm text-light-on-surface text-pretty">{m.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <hr className="border-light-outline-variant" />

      {/* 4. Desarrollo audiovisual — De la imagen al movimiento */}
      <section aria-labelledby="audiovisual-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-xs uppercase text-light-tertiary">DESARROLLO AUDIOVISUAL</span>
            <h2 id="audiovisual-heading" className="font-headline text-headline-lg text-light-on-surface">
              De la imagen al movimiento
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Secuencia audiovisual desarrollada a partir de las imágenes generadas, trasladando el universo visual de la campaña al formato video.
            </p>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary tabular-nums shrink-0">STORYBOARD + VIDEO 9:16</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Storyboard vertical */}
          <figure className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase text-light-tertiary">STORYBOARD VERTICAL</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">4 ESCENAS</span>
            </div>
            <div className="flex-1 bg-light-surface-bright border-b border-light-outline-variant p-gutter-lg flex items-center justify-center relative">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '4:5',
                    imageUrl: assetUrl('assets/aistudio/8H_c041324b.jpg'),
                    title: 'Storyboard vertical · 4 escenas',
                    subtitle: 'VIDEO META · DESARROLLO AUDIOVISUAL',
                    description: 'Secuencia de 4 escenas integradas para campaña de lanzamiento.',
                    caption: 'Storyboard de 4 escenas · Meta AI',
                  })
                }
                className="group w-full max-w-[340px] aspect-[4/5] rounded border border-light-tertiary/30 bg-light-surface-container-lowest relative overflow-hidden hover:border-light-tertiary transition-colors block shadow-sm"
                aria-label="Ampliar Storyboard vertical"
              >
                <img
                  src={assetUrl('assets/aistudio/8H_c041324b.jpg')}
                  alt="Storyboard vertical · 4 escenas"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
            </div>
            <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest">
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                Secuencia de 4 escenas integradas en formato vertical.
              </p>
            </figcaption>
          </figure>

          {/* Video publicitario */}
          <figure className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase text-light-tertiary">VIDEO PUBLICITARIO</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">FORMATO VERTICAL · 4:5</span>
            </div>

            <div className="flex-1 bg-light-inverse-surface border-b border-light-outline-variant p-gutter-lg flex items-center justify-center relative">
              <span className="w-4 h-4 border-t border-l border-light-inverse-on-surface/35 absolute top-4 left-4 pointer-events-none" aria-hidden="true" />
              <span className="w-4 h-4 border-t border-r border-light-inverse-on-surface/35 absolute top-4 right-4 pointer-events-none" aria-hidden="true" />
              <span className="w-4 h-4 border-b border-l border-light-inverse-on-surface/35 absolute bottom-4 left-4 pointer-events-none" aria-hidden="true" />
              <span className="w-4 h-4 border-b border-r border-light-inverse-on-surface/35 absolute bottom-4 right-4 pointer-events-none" aria-hidden="true" />

              <video
                src={assetUrl('assets/aistudio/8I_3770d2c2.mp4')}
                controls
                playsInline
                preload="metadata"
                className="w-full max-w-[340px] aspect-[4/5] rounded border border-light-inverse-on-surface/25 bg-black object-contain shadow-lg"
                aria-label="Video publicitario Vértice"
              />
            </div>

            <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                Pieza audiovisual de lanzamiento en formato vertical.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'video',
                    aspect: '4:5',
                    videoUrl: assetUrl('assets/aistudio/8I_3770d2c2.mp4'),
                    title: 'Video publicitario · Vértice',
                    subtitle: 'CAMPAÑA FINAL · FORMATO VERTICAL',
                    description: 'Pieza audiovisual de lanzamiento en formato vertical desarrollada con Meta AI — Muse Image.',
                    caption: 'Video publicitario · Campaña final Vértice',
                  })
                }
                className="inline-flex items-center gap-1 font-mono text-mono-xs text-light-tertiary hover:underline shrink-0"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_full</span>
                Ampliar
              </button>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. Herramientas */}
      <section aria-labelledby="herramientas-heading" className="flex flex-col gap-gutter-sm pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
          <h2 id="herramientas-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums">01 HERRAMIENTA</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm flex items-center gap-gutter-md h-full">
            <div className="w-9 h-9 rounded bg-light-tertiary text-light-on-tertiary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">movie</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline text-title-md text-light-on-surface">Meta AI — Muse Image</h3>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Generación de imágenes comerciales y contenido audiovisual
              </span>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
