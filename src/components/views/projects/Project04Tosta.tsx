import React from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project04Props {
  onOpenMedia: (media: MediaModalState) => void;
}

interface TostaSlot {
  id: string;
  label: string;
  title: string;
  span: string;
  mediaType: 'image' | 'video';
  aspect: '16:9' | '9:16';
  mediaUrl: string;
  description: string;
}

const BRAND_ANIMATION_VIDEO = assetUrl('assets/aistudio/4E_9b936406.mp4');

const TOSTA_SLOTS: TostaSlot[] = [
  {
    id: 'tosta-foto-01',
    label: '01 / 04',
    title: 'Identidad gráfica y emblema TOSTA',
    span: 'md:col-span-7',
    mediaType: 'image',
    aspect: '16:9',
    mediaUrl: assetUrl('assets/aistudio/4A_808275cf.png'),
    description: 'Sistema gráfico principal, tipografía, sellos de origen e ilustraciones botánicas de TOSTA.',
  },
  {
    id: 'tosta-foto-02',
    label: '02 / 04',
    title: 'Granos de origen único',
    span: 'md:col-span-5',
    mediaType: 'image',
    aspect: '16:9',
    mediaUrl: assetUrl('assets/aistudio/4B_260c30e1.png'),
    description: 'Fotografía de detalle de granos tostados y textura artesanal de empaque Single Origin.',
  },
  {
    id: 'tosta-foto-03',
    label: '03 / 04',
    title: 'Línea de packaging y mesa',
    span: 'md:col-span-5',
    mediaType: 'image',
    aspect: '16:9',
    mediaUrl: assetUrl('assets/aistudio/4C_4d0301f2.png'),
    description: 'Presentación de bolsa kraft, lata metálica y taza de cerámica con el universo visual de TOSTA.',
  },
  {
    id: 'tosta-foto-04',
    label: '04 / 04',
    title: 'Secuencia visual en movimiento',
    span: 'md:col-span-7',
    mediaType: 'video',
    aspect: '9:16',
    mediaUrl: assetUrl('assets/aistudio/4D_41065f83.mp4'),
    description: 'Composición vertical animada que integra molienda, extracción, empaque y marca TOSTA.',
  },
];

export const Project04Tosta: React.FC<Project04Props> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 2. Encabezado editorial con emblema geométrico de TOSTA */}
      <header className="pb-gutter-lg border-b border-light-tertiary/35 flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">
            SUR / Proyectos / Agentes de diseño
          </span>
          <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
            TOSTA
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Desarrollo de ADN de marca y contenido visual · Proyecto 04
          </p>
        </div>

        {/* Emblema minimalista de café y dirección de arte */}
        <div className="flex items-center gap-gutter-md rounded-md border border-light-tertiary/30 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start md:self-end" aria-hidden="true">
          <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 31 A16 16 0 0 1 40 31" stroke="#98412F" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="6" y1="35" x2="42" y2="35" stroke="#1F1C0F" strokeWidth="1.5" strokeLinecap="round" />
            <ellipse cx="24" cy="27" rx="5.5" ry="8" transform="rotate(20 24 27)" fill="#98412F" />
            <path d="M22.5 20.5 C24 24.5, 24 29.5, 25.5 33.5" stroke="#FFF9ED" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-light-tertiary">ADN DE MARCA</span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">CAFÉ DE ESPECIALIDAD</span>
          </div>
        </div>
      </header>

      {/* 3. Planteo inicial & 4. Objetivo del proyecto (Banda editorial asimétrica) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        <section aria-labelledby="planteo-heading" className="lg:col-span-6 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">01 · PLANTEO INICIAL</span>
          <h2 id="planteo-heading" className="font-headline text-headline-md text-light-on-surface">
            Planteo inicial
          </h2>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            Explorar las posibilidades de Pomelli como herramienta de creación y desarrollo de identidad de marca, a partir de la construcción de un ADN visual capaz de definir y mantener una estética coherente en diferentes piezas de comunicación.
          </p>
        </section>

        <section aria-labelledby="objetivo-heading" className="lg:col-span-6 rounded-md border border-light-tertiary/35 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">02 · OBJETIVO DEL PROYECTO</span>
          <h2 id="objetivo-heading" className="font-headline text-headline-md text-light-on-surface">
            Objetivo del proyecto
          </h2>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            Desarrollar la identidad visual de TOSTA, una marca de café, y utilizar sus recursos gráficos como punto de partida para generar contenido visual y audiovisual consistente con su universo de marca.
          </p>
        </section>
      </div>

      {/* 5. Proceso de trabajo (3 bloques visuales conectados) */}
      <section aria-labelledby="proceso-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="proceso-heading" className="font-headline text-headline-md text-light-on-surface">
            Proceso de trabajo
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary">03 ETAPAS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-tertiary">01. CONSTRUCCIÓN DEL ADN DE MARCA</span>
              <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Se definió el universo visual de TOSTA, estableciendo su estética, paleta cromática, texturas, tipografías y recursos gráficos.
            </p>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-tertiary">02. DESARROLLO DE PIEZAS VISUALES</span>
              <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">arrow_forward</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              A partir de la identidad creada, se generaron imágenes que representan el universo de la marca y sus códigos visuales.
            </p>
          </article>

          <article className="rounded-md border border-light-tertiary/40 bg-light-surface-bright p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between border-b border-light-tertiary/20 pb-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-tertiary">03. ANIMACIÓN Y CONTENIDO AUDIOVISUAL</span>
              <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">animation</span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface text-pretty">
              Se utilizaron las imágenes generadas como punto de partida para producir una pieza audiovisual mediante la función de animación integrada en Pomelli.
            </p>
          </article>
        </div>
      </section>

      {/* 6. Desarrollo visual: Universo visual de TOSTA (4 espacios editoriales asimétricos) */}
      <section aria-labelledby="universo-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-tertiary/35 pb-gutter-sm">
          <h2 id="universo-heading" className="font-headline text-headline-md text-light-on-surface">
            Universo visual de TOSTA
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-tertiary tabular-nums">04 PIEZAS</span>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {/* Fila superior: 7 + 5 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
            {TOSTA_SLOTS.slice(0, 2).map((slot) => (
              <figure
                key={slot.id}
                data-genially-slot={slot.id}
                className={`${slot.span} rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: slot.aspect,
                      title: `${slot.title} · ${slot.label}`,
                      subtitle: 'ADN TOSTA · CAFÉ DE ESPECIALIDAD',
                      description: slot.description,
                      imageUrl: slot.mediaUrl,
                      caption: `Pieza ${slot.label} — Universo visual de TOSTA`,
                    })
                  }
                  className="h-[240px] sm:h-[260px] bg-light-surface-container overflow-hidden border-b border-light-outline-variant relative w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
                  aria-label={`Ampliar pieza ${slot.label}: ${slot.title}`}
                >
                  <img
                    src={slot.mediaUrl}
                    alt={slot.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-tertiary tabular-nums">{slot.label}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">ADN TOSTA</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Fila inferior invertida: 5 + 7 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
            {TOSTA_SLOTS.slice(2, 4).map((slot) => (
              <figure
                key={slot.id}
                data-genially-slot={slot.id}
                className={`${slot.span} rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col group`}
              >
                {slot.mediaType === 'image' ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        type: 'image',
                        aspect: slot.aspect,
                        title: `${slot.title} · ${slot.label}`,
                        subtitle: 'ADN TOSTA · CAFÉ DE ESPECIALIDAD',
                        description: slot.description,
                        imageUrl: slot.mediaUrl,
                        caption: `Pieza ${slot.label} — Universo visual de TOSTA`,
                      })
                    }
                    className="h-[260px] sm:h-[300px] bg-light-surface-container overflow-hidden border-b border-light-outline-variant relative w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
                    aria-label={`Ampliar pieza ${slot.label}: ${slot.title}`}
                  >
                    <img
                      src={slot.mediaUrl}
                      alt={slot.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-title-md">zoom_in</span>
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        type: 'video',
                        aspect: slot.aspect,
                        title: `${slot.title} · ${slot.label}`,
                        subtitle: 'ADN TOSTA · CAFÉ DE ESPECIALIDAD',
                        description: slot.description,
                        videoUrl: slot.mediaUrl,
                        caption: `Pieza ${slot.label} — Formato vertical 9:16`,
                      })
                    }
                    className="h-[260px] sm:h-[300px] bg-light-inverse-surface border-b border-light-outline-variant relative w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
                    aria-label={`Ampliar pieza ${slot.label}: ${slot.title}`}
                  >
                    <video
                      src={slot.mediaUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label={slot.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-title-md">zoom_in</span>
                    </span>
                  </button>
                )}
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-tertiary tabular-nums">{slot.label}</span>
                  {slot.mediaType === 'video' ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenMedia({
                          type: 'video',
                          aspect: slot.aspect,
                          title: `${slot.title} · ${slot.label}`,
                          subtitle: 'ADN TOSTA · CAFÉ DE ESPECIALIDAD',
                          description: slot.description,
                          videoUrl: slot.mediaUrl,
                          caption: `Pieza ${slot.label} — Formato vertical 9:16`,
                        })
                      }
                      className="inline-flex items-center gap-1 font-mono text-mono-xs uppercase text-light-tertiary hover:opacity-80 transition-opacity"
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_full</span>
                      <span>Ampliar</span>
                    </button>
                  ) : (
                    <span className="font-mono text-mono-xs text-light-on-surface-variant">ADN TOSTA</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Resultado audiovisual: Animación de marca */}
      <section aria-labelledby="animacion-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between border-b border-light-tertiary/35 pb-gutter-sm">
          <h2 id="animacion-heading" className="font-headline text-headline-md text-light-on-surface">
            Animación de marca
          </h2>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'video',
                  aspect: '16:9',
                  title: 'Animación de marca · TOSTA',
                  subtitle: 'PROYECTO 04 · VIDEO',
                  description: 'Pieza audiovisual animada a partir del ADN visual de TOSTA mediante la función integrada en Pomelli.',
                  videoUrl: BRAND_ANIMATION_VIDEO,
                  caption: 'Animación de marca TOSTA (4E) · Formato horizontal 16:9',
                })
              }
              className="inline-flex items-center gap-1.5 font-mono text-mono-xs uppercase text-light-tertiary hover:opacity-80 transition-opacity"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">open_in_full</span>
              <span>Ampliar</span>
            </button>
            <span className="font-mono text-mono-xs uppercase text-light-tertiary">05 · VIDEO</span>
          </div>
        </div>

        <div
          data-genially-slot="tosta-video"
          className="relative w-full rounded-md border border-light-tertiary/45 bg-light-inverse-surface overflow-hidden flex flex-col shadow-md"
        >
          <video
            src={BRAND_ANIMATION_VIDEO}
            controls
            playsInline
            preload="metadata"
            aria-label="Animación de marca TOSTA"
            className="w-full aspect-video bg-black object-contain block"
          />
          <div className="px-gutter-md py-gutter-sm border-t border-light-tertiary/25 flex items-center justify-between gap-gutter-md bg-light-inverse-surface">
            <span className="font-headline text-title-md text-light-inverse-on-surface">
              Animación de marca · TOSTA
            </span>
            <span className="font-mono text-mono-xs text-light-inverse-on-surface/75 tabular-nums">
              16:9 · POMELLI
            </span>
          </div>
        </div>
      </section>

      {/* 8. Herramienta utilizada */}
      <section aria-labelledby="herramienta-heading" className="flex flex-col gap-gutter-md pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="herramienta-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramienta utilizada
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">01 HERRAMIENTA</span>
        </div>

        <article className="rounded-md border border-light-tertiary/35 bg-light-surface-container-lowest p-gutter-lg flex items-start gap-gutter-md">
          <div className="w-11 h-11 rounded bg-light-tertiary text-light-on-tertiary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">palette</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-md text-light-on-surface">Pomelli</h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Construcción del ADN de marca, generación de imágenes y animación de contenido audiovisual.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
};
