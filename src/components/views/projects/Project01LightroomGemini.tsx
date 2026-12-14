import React, { useState } from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project01Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const STAGE_01_IMG = assetUrl('assets/aistudio/1_f0b8e55c.jpeg');
const STAGE_02_IMG = assetUrl('assets/aistudio/2_417a540d.jpeg');
const STAGE_03_IMG = assetUrl('assets/aistudio/3_b3cc0b63.jpeg');
const STUDIO_IMG = assetUrl('assets/aistudio/1_C_3dc58dd5.jpeg');
const KITCHEN_IMG = assetUrl('assets/aistudio/1_B_420c5bc9.jpeg');

export const Project01LightroomGemini: React.FC<Project01Props> = ({ onOpenMedia }) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* Encabezado de la ventana */}
      <header className="pb-gutter-lg border-b border-light-tertiary/30 flex flex-col gap-gutter-sm">
        <span className="font-mono text-mono-xs uppercase text-light-tertiary">
          SUR / Proyectos / Flujo en Lightroom y Gemini
        </span>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-sm">
          <h1 className="font-display text-headline-lg text-light-on-surface text-balance">
            Flujo en Lightroom y Gemini
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Edición y composición fotográfica · Proyecto 01
          </p>
        </div>
      </header>

      {/* 1. Brief del proyecto */}
      <section aria-labelledby="brief-heading" className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
        <div className="md:col-span-4 flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">01 · CONTEXTO</span>
          <h2 id="brief-heading" className="font-headline text-headline-md text-light-on-surface">
            Brief del proyecto
          </h2>
        </div>
        <div className="md:col-span-8 rounded-md border border-light-tertiary/25 bg-light-surface-container-lowest p-gutter-lg">
          <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
            El objetivo fue desarrollar una presentación visual de un producto a partir de una fotografía propia. Se comenzó con una toma del mortero de cocina sobre fondo blanco, buscando obtener una imagen limpia que permitiera trabajar posteriormente sobre su apariencia y presentación.
          </p>
        </div>
      </section>

      {/* 2. Proceso de trabajo (3 etapas visuales conectadas) */}
      <section aria-labelledby="proceso-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="proceso-heading" className="font-headline text-headline-md text-light-on-surface">
            Proceso de trabajo
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">03 ETAPAS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {/* Etapa 1: FOTOGRAFÍA */}
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full group">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'image',
                  aspect: '3:4',
                  title: '01 · Fotografía original sobre fondo blanco',
                  subtitle: 'PROCESO · ETAPA 01',
                  description: 'Toma inicial del mortero sobre fondo blanco.',
                  imageUrl: STAGE_01_IMG,
                  caption: 'Etapa 01 · Fotografía — Toma inicial del mortero sobre fondo blanco.',
                })
              }
              aria-label="Ampliar Etapa 01 Fotografía"
              className="w-full aspect-[4/3] bg-light-surface-bright border-b border-light-outline-variant relative overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
            >
              <span className="absolute top-2.5 left-3 z-10 font-mono text-mono-xs text-light-tertiary bg-light-surface/90 px-1.5 py-0.5 rounded-sm border border-light-outline-variant/60 tabular-nums">
                01
              </span>
              <img
                src={STAGE_01_IMG}
                alt="Etapa 01: Toma inicial del mortero sobre fondo blanco"
                className="w-full h-full object-cover object-[50%_72%] group-hover:scale-[1.02] transition-transform duration-surface-enter"
              />
              <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-mono-sm uppercase text-light-tertiary">FOTOGRAFÍA</h3>
                <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">arrow_forward</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Toma inicial del mortero sobre fondo blanco.
              </p>
            </div>
          </article>

          {/* Etapa 2: LIGHTROOM */}
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full group">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'image',
                  aspect: '3:4',
                  title: '02 · Edición en Adobe Lightroom',
                  subtitle: 'PROCESO · ETAPA 02',
                  description: 'Edición de la fotografía mediante ajustes de iluminación, color, contraste y recorte.',
                  imageUrl: STAGE_02_IMG,
                  caption: 'Etapa 02 · Lightroom — Ajustes de iluminación, color, contraste y recorte.',
                })
              }
              aria-label="Ampliar Etapa 02 Lightroom"
              className="w-full aspect-[4/3] bg-light-surface-container border-b border-light-outline-variant relative overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
            >
              <span className="absolute top-2.5 left-3 z-10 font-mono text-mono-xs text-light-tertiary bg-light-surface/90 px-1.5 py-0.5 rounded-sm border border-light-outline-variant/60 tabular-nums">
                02
              </span>
              <img
                src={STAGE_02_IMG}
                alt="Etapa 02: Fotografía editada en Lightroom"
                className="w-full h-full object-cover object-[50%_72%] group-hover:scale-[1.02] transition-transform duration-surface-enter"
              />
              <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-mono-sm uppercase text-light-tertiary">LIGHTROOM</h3>
                <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">arrow_forward</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Edición de la fotografía mediante ajustes de iluminación, color, contraste y recorte.
              </p>
            </div>
          </article>

          {/* Etapa 3: GEMINI */}
          <article className="rounded-md border border-light-tertiary/40 bg-light-surface-container-lowest overflow-hidden flex flex-col h-full group">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'image',
                  aspect: '16:9',
                  title: '03 · Composición y marca en Gemini',
                  subtitle: 'PROCESO · ETAPA 03',
                  description: 'Incorporación de marca de agua personal y generación de escenarios para presentación.',
                  imageUrl: STAGE_03_IMG,
                  caption: 'Etapa 03 · Gemini — Integración de marca y generación de escenario.',
                })
              }
              aria-label="Ampliar Etapa 03 Gemini"
              className="w-full aspect-[4/3] bg-light-tertiary/10 border-b border-light-tertiary/20 relative overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
            >
              <span className="absolute top-2.5 left-3 z-10 font-mono text-mono-xs text-light-tertiary bg-light-surface/90 px-1.5 py-0.5 rounded-sm border border-light-outline-variant/60 tabular-nums">
                03
              </span>
              <img
                src={STAGE_03_IMG}
                alt="Etapa 03: Integración de marca y escenario en Gemini"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
              />
              <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-mono-sm uppercase text-light-tertiary">GEMINI</h3>
                <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">check_circle</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Incorporación de mi marca de agua personal, utilizada como logo del producto, y generación de dos escenarios diferentes para su presentación.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Resultados finales (sección visual protagonista) */}
      <section aria-labelledby="resultados-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-tertiary/30 pb-gutter-sm">
          <h2 id="resultados-heading" className="font-headline text-headline-md text-light-on-surface">
            Resultados finales
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">02 ESCENARIOS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {/* Resultado 1: Fondo de estudio */}
          <figure className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'image',
                  aspect: '16:9',
                  title: 'Presentación con fondo de estudio.',
                  subtitle: 'PROYECTO 01 · ESCENARIO 01',
                  description: 'Composición fotográfica con integración de marca de agua en escenario de estudio.',
                  imageUrl: STUDIO_IMG,
                  caption: 'Presentación con fondo de estudio — Edición Lightroom + composición en Gemini.',
                })
              }
              className="aspect-[16/10] bg-light-surface-container overflow-hidden border-b border-light-outline-variant relative text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
              aria-label="Ampliar Presentación con fondo de estudio"
            >
              {imgErrors.studio ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-lg text-light-tertiary/50">photo_camera</span>
                  <span className="font-mono text-mono-xs uppercase">Fondo de estudio · 01</span>
                </div>
              ) : (
                <img
                  src={STUDIO_IMG}
                  alt="Presentación con fondo de estudio"
                  onError={() => setImgErrors((prev) => ({ ...prev, studio: true }))}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                />
              )}
              <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <figcaption className="p-gutter-md flex items-center justify-between gap-gutter-sm bg-light-surface-container-lowest">
              <span className="font-headline text-title-md text-light-on-surface">Presentación con fondo de estudio.</span>
              <span className="font-mono text-mono-xs text-light-tertiary bg-light-tertiary/10 px-gutter-sm py-gutter-xs rounded-sm tabular-nums">01</span>
            </figcaption>
          </figure>

          {/* Resultado 2: Fondo de cocina */}
          <figure className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'image',
                  aspect: '16:9',
                  title: 'Presentación con fondo de cocina.',
                  subtitle: 'PROYECTO 01 · ESCENARIO 02',
                  description: 'Composición fotográfica con integración de marca de agua en escenario de cocina.',
                  imageUrl: KITCHEN_IMG,
                  caption: 'Presentación con fondo de cocina — Edición Lightroom + composición en Gemini.',
                })
              }
              className="aspect-[16/10] bg-light-surface-container overflow-hidden border-b border-light-outline-variant relative text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
              aria-label="Ampliar Presentación con fondo de cocina"
            >
              {imgErrors.kitchen ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-lg text-light-tertiary/50">photo_camera</span>
                  <span className="font-mono text-mono-xs uppercase">Fondo de cocina · 02</span>
                </div>
              ) : (
                <img
                  src={KITCHEN_IMG}
                  alt="Presentación con fondo de cocina"
                  onError={() => setImgErrors((prev) => ({ ...prev, kitchen: true }))}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                />
              )}
              <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <figcaption className="p-gutter-md flex items-center justify-between gap-gutter-sm bg-light-surface-container-lowest">
              <span className="font-headline text-title-md text-light-on-surface">Presentación con fondo de cocina.</span>
              <span className="font-mono text-mono-xs text-light-tertiary bg-light-tertiary/10 px-gutter-sm py-gutter-xs rounded-sm tabular-nums">02</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Herramientas utilizadas */}
      <section aria-labelledby="herramientas-heading" className="flex flex-col gap-gutter-md pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="herramientas-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">02 HERRAMIENTAS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md">
            <div className="w-10 h-10 rounded bg-light-tertiary text-light-on-tertiary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">tune</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Adobe Lightroom</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Edición y ajustes fotográficos.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md">
            <div className="w-10 h-10 rounded bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Gemini</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Incorporación de identidad visual y generación de fondos.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
