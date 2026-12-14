import React, { useState } from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project02Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const CAMPAIGN_VIDEO = assetUrl('assets/aistudio/2H_25a5c374.mp4');

const PHOTOS = [
  {
    id: '01',
    label: '01 / 05',
    alt: 'Fotografía 01 de la sesión de Papas Tatón',
    url: assetUrl('assets/aistudio/2A_9f7c7bbe.png'),
    aspect: '9:16' as const,
  },
  {
    id: '02',
    label: '02 / 05',
    alt: 'Fotografía 02 de la sesión de Papas Tatón',
    url: assetUrl('assets/aistudio/2B_3a4c9d04.png'),
    aspect: '9:16' as const,
  },
  {
    id: '03',
    label: '03 / 05',
    alt: 'Fotografía 03 de la sesión de Papas Tatón',
    url: assetUrl('assets/aistudio/2C_46fa87b0.png'),
    aspect: '9:16' as const,
  },
  {
    id: '04',
    label: '04 / 05',
    alt: 'Fotografía 04 de la sesión de Papas Tatón',
    url: assetUrl('assets/aistudio/2D_a7fdb7ba.png'),
    aspect: '9:16' as const,
  },
  {
    id: '05',
    label: '05 / 05',
    alt: 'Fotografía 05 de la sesión de Papas Tatón',
    url: assetUrl('assets/aistudio/2G_5f74ae01.png'),
    aspect: '9:16' as const,
  },
];

export const Project02Pomelli: React.FC<Project02Props> = ({ onOpenMedia }) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const openPhoto = (photo: (typeof PHOTOS)[number]) => {
    onOpenMedia({
      type: 'image',
      aspect: photo.aspect,
      title: photo.alt,
      subtitle: `PAPAS TATÓN · ${photo.label}`,
      description: 'Sesión fotográfica generada en Pomelli a partir de la identidad de marca de Papas Tatón.',
      imageUrl: photo.url,
      caption: `${photo.alt} — Sesión generada con referencias del packaging original.`,
    });
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* Encabezado editorial */}
      <header className="pb-gutter-lg border-b border-ochre/40 flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
            SUR / Proyectos / Flujo en Pomelli
          </span>
          <h1 className="font-display text-headline-lg text-light-on-surface text-balance">
            Flujo en Pomelli
          </h1>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Dirección de arte y generación de contenido · Proyecto 02
        </p>
      </header>

      {/* 1. Brief del proyecto + 2. Proceso de trabajo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Brief del proyecto */}
        <section aria-labelledby="brief-heading" className="lg:col-span-5 rounded-md border border-ochre/35 bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <h2 id="brief-heading" className="font-headline text-headline-md text-light-on-surface">
              Brief del proyecto
            </h2>
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">PAPAS TATÓN</span>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              A partir de un proyecto previo de diseño de packaging para Papas Tatón, se buscó desarrollar una sesión fotográfica que respetara y potenciara la identidad visual de la marca.
            </p>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Para ello, se cargaron en Pomelli los recursos gráficos desarrollados anteriormente —colores, texturas, elementos visuales y fotografías del packaging impreso— para que la herramienta los utilizara como referencia al generar nuevas imágenes.
            </p>
          </div>
        </section>

        {/* Proceso de trabajo (3 etapas verticales conectadas) */}
        <section aria-labelledby="proceso-heading" className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
            <h2 id="proceso-heading" className="font-headline text-headline-md text-light-on-surface">
              Proceso de trabajo
            </h2>
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">03 ETAPAS</span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {/* Etapa 1 */}
            <article className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md">
              <span className="w-8 h-8 rounded-sm bg-ochre/15 border border-ochre/35 text-light-on-surface font-mono text-mono-sm flex items-center justify-center shrink-0 tabular-nums">
                01
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant">IDENTIDAD EXISTENTE</h3>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  Recopilación del material gráfico y visual de Papas Tatón.
                </p>
              </div>
            </article>

            {/* Etapa 2 */}
            <article className="rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md">
              <span className="w-8 h-8 rounded-sm bg-ochre/25 border border-ochre/45 text-light-on-surface font-mono text-mono-sm flex items-center justify-center shrink-0 tabular-nums">
                02
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant">CARGA DE REFERENCIAS</h3>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  Incorporación de colores, texturas, recursos de marca y fotografía del packaging impreso.
                </p>
              </div>
            </article>

            {/* Etapa 3 */}
            <article className="rounded border border-ochre/50 bg-light-surface-bright p-gutter-md flex items-start gap-gutter-md">
              <span className="w-8 h-8 rounded-sm bg-ochre text-light-on-surface font-mono text-mono-sm flex items-center justify-center shrink-0 tabular-nums">
                03
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-mono text-mono-sm uppercase text-light-on-surface-variant">GENERACIÓN CON POMELLI</h3>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  Creación de una sesión fotográfica basada en la identidad visual original.
                </p>
              </div>
            </article>
          </div>
        </section>
      </div>

      {/* 3. Sesión fotográfica (Galería editorial asimétrica con 5 fotografías) */}
      <section aria-labelledby="sesion-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-ochre/40 pb-gutter-sm">
          <h2 id="sesion-heading" className="font-headline text-headline-md text-light-on-surface">
            Sesión fotográfica
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums">05 FOTOGRAFÍAS</span>
        </div>

        {/* Composición editorial asimétrica */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
          {/* Foto 01: Protagonista vertical izquierda */}
          <figure className="md:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
            <button
              type="button"
              onClick={() => openPhoto(PHOTOS[0])}
              className="w-full flex-1 min-h-[380px] bg-light-surface-container overflow-hidden relative text-left"
              aria-label={`Ampliar ${PHOTOS[0].alt}`}
            >
              {imgErrors['01'] ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-lg text-ochre">photo_camera</span>
                  <span className="font-mono text-mono-xs">01 / 05</span>
                </div>
              ) : (
                <img
                  src={PHOTOS[0].url}
                  alt={PHOTOS[0].alt}
                  onError={() => setImgErrors((prev) => ({ ...prev, '01': true }))}
                  className="w-full h-full object-cover object-bottom group-hover:scale-[1.02] transition-transform duration-surface-enter"
                />
              )}
            </button>
            <figcaption className="px-gutter-md py-gutter-sm border-t border-light-outline-variant flex items-center justify-between bg-light-surface-container-lowest">
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">01 / 05</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">PAPAS TATÓN</span>
            </figcaption>
          </figure>

          {/* Columna derecha asimétrica con 4 fotografías en distintas escalas */}
          <div className="md:col-span-7 flex flex-col gap-gutter-md">
            {/* Fila superior: 7 + 5 */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-stretch">
              <figure className="sm:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
                <button
                  type="button"
                  onClick={() => openPhoto(PHOTOS[1])}
                  className="aspect-[4/5] bg-light-surface-container overflow-hidden relative text-left w-full"
                  aria-label={`Ampliar ${PHOTOS[1].alt}`}
                >
                  {imgErrors['02'] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                      <span className="material-symbols-outlined text-headline-lg text-ochre">photo_camera</span>
                      <span className="font-mono text-mono-xs">02 / 05</span>
                    </div>
                  ) : (
                    <img
                      src={PHOTOS[1].url}
                      alt={PHOTOS[1].alt}
                      onError={() => setImgErrors((prev) => ({ ...prev, '02': true }))}
                      className="w-full h-full object-cover object-[50%_85%] group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                  )}
                </button>
                <figcaption className="px-gutter-md py-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">02 / 05</span>
                </figcaption>
              </figure>

              <figure className="sm:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
                <button
                  type="button"
                  onClick={() => openPhoto(PHOTOS[2])}
                  className="aspect-[3/4] sm:h-full bg-light-surface-container overflow-hidden relative text-left w-full"
                  aria-label={`Ampliar ${PHOTOS[2].alt}`}
                >
                  {imgErrors['03'] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                      <span className="material-symbols-outlined text-headline-lg text-ochre">photo_camera</span>
                      <span className="font-mono text-mono-xs">03 / 05</span>
                    </div>
                  ) : (
                    <img
                      src={PHOTOS[2].url}
                      alt={PHOTOS[2].alt}
                      onError={() => setImgErrors((prev) => ({ ...prev, '03': true }))}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                  )}
                </button>
                <figcaption className="px-gutter-md py-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">03 / 05</span>
                </figcaption>
              </figure>
            </div>

            {/* Fila inferior invertida: 5 + 7 */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-stretch">
              <figure className="sm:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
                <button
                  type="button"
                  onClick={() => openPhoto(PHOTOS[3])}
                  className="aspect-[3/4] sm:h-full bg-light-surface-container overflow-hidden relative text-left w-full"
                  aria-label={`Ampliar ${PHOTOS[3].alt}`}
                >
                  {imgErrors['04'] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                      <span className="material-symbols-outlined text-headline-lg text-ochre">photo_camera</span>
                      <span className="font-mono text-mono-xs">04 / 05</span>
                    </div>
                  ) : (
                    <img
                      src={PHOTOS[3].url}
                      alt={PHOTOS[3].alt}
                      onError={() => setImgErrors((prev) => ({ ...prev, '04': true }))}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                  )}
                </button>
                <figcaption className="px-gutter-md py-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">04 / 05</span>
                </figcaption>
              </figure>

              <figure className="sm:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group">
                <button
                  type="button"
                  onClick={() => openPhoto(PHOTOS[4])}
                  className="aspect-[4/5] bg-light-surface-container overflow-hidden relative text-left w-full"
                  aria-label={`Ampliar ${PHOTOS[4].alt}`}
                >
                  {imgErrors['05'] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-gutter-md text-light-on-surface-variant gap-gutter-xs">
                      <span className="material-symbols-outlined text-headline-lg text-ochre">photo_camera</span>
                      <span className="font-mono text-mono-xs">05 / 05</span>
                    </div>
                  ) : (
                    <img
                      src={PHOTOS[4].url}
                      alt={PHOTOS[4].alt}
                      onError={() => setImgErrors((prev) => ({ ...prev, '05': true }))}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                  )}
                </button>
                <figcaption className="px-gutter-md py-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">05 / 05</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Producción audiovisual */}
      <section aria-labelledby="audiovisual-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-ochre/40 pb-gutter-sm">
          <h2 id="audiovisual-heading" className="font-headline text-headline-md text-light-on-surface">
            Producción audiovisual
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">VIDEO · 9:16</span>
        </div>

        <div
          data-genially-slot="video-campana"
          className="relative w-full rounded-md border border-ochre/45 bg-light-inverse-surface overflow-hidden flex flex-col md:flex-row items-center justify-center gap-gutter-xl p-gutter-lg sm:p-gutter-xl"
        >
          <div className="absolute inset-4 border border-ochre/25 rounded pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 shrink-0 rounded-md overflow-hidden border border-ochre/40 bg-black shadow-2xl">
            <video
              src={CAMPAIGN_VIDEO}
              controls
              playsInline
              preload="metadata"
              aria-label="Video de campaña Papas Tatón"
              className="w-full max-w-[260px] sm:max-w-[290px] aspect-[9/16] object-contain bg-black block"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center md:items-start gap-gutter-md text-center md:text-left max-w-sm">
            <span className="font-mono text-mono-xs uppercase text-ochre tracking-widest">
              PAPAS TATÓN · CAMPAÑA AUDIOVISUAL
            </span>
            <h3 className="font-headline text-headline-lg text-light-inverse-on-surface">
              Video de campaña
            </h3>
            <p className="font-body text-body-md text-light-inverse-on-surface/80 text-pretty">
              Pieza audiovisual vertical desarrollada a partir de la identidad gráfica y la sesión fotográfica de Papas Tatón.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'video',
                  aspect: '9:16',
                  title: 'Video de campaña — Papas Tatón',
                  subtitle: 'PAPAS TATÓN · VIDEO 9:16',
                  description: 'Pieza audiovisual de campaña desarrollada en Pomelli a partir de la identidad y sesión fotográfica de Papas Tatón.',
                  videoUrl: CAMPAIGN_VIDEO,
                  caption: 'Video de campaña (2H) · Formato vertical 9:16',
                })
              }
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded border border-ochre/60 bg-ochre text-light-on-surface font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-surface-bright"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                open_in_full
              </span>
              <span>Ver en pantalla amplia</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Herramienta utilizada */}
      <section aria-labelledby="herramienta-heading" className="flex flex-col gap-gutter-md pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="herramienta-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramienta utilizada
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">01 HERRAMIENTA</span>
        </div>

        <article className="rounded-md border border-ochre/35 bg-light-surface-container-lowest p-gutter-lg flex items-start gap-gutter-md">
          <div className="w-11 h-11 rounded bg-ochre text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-md text-light-on-surface">Pomelli</h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Generación de contenido visual y desarrollo de una sesión fotográfica a partir de referencias de marca.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
};
