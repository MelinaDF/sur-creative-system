import React, { useEffect, useRef, useState } from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project09Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const BAR_HEIGHTS = ['h-3', 'h-5', 'h-7', 'h-4', 'h-6', 'h-8', 'h-4', 'h-5', 'h-3'];

export const Project09NotebookFlow: React.FC<Project09Props> = ({ onOpenMedia }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeBarIndex, setActiveBarIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlayingAudio) {
      timerRef.current = window.setInterval(() => {
        setActiveBarIndex((prev) => (prev + 1) % BAR_HEIGHTS.length);
      }, 280);
    } else if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlayingAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlayingAudio(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlayingAudio(true);
        })
        .catch(() => {
          setIsPlayingAudio(false);
        });
    }
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 1. Presentación */}
      <header className="pb-gutter-lg border-b border-ochre/40 flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs max-w-prose">
          <span className="font-mono text-mono-xs uppercase text-ochre-ink">
            SUR / Proyectos / Notebook y Flow
          </span>
          <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
            NOTEBOOK Y FLOW
          </h1>
          <p className="font-title text-title-md text-ochre-ink">
            Exploración audiovisual · Arte en papel por capas
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-gutter-xs">
            Desarrollo de una pieza audiovisual experimental a partir de la técnica Layered Paper Craft, explorando la construcción progresiva de una figura mediante capas de papel superpuestas.
          </p>
        </div>

        <div className="paper-stack flex items-center gap-gutter-md rounded-md border border-ochre/45 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start lg:self-end shrink-0" aria-hidden="true">
          <svg className="w-12 h-12" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="10,44 16,18 28,8 34,14 46,24 41,31 30,31 26,44" fill="#EAE2CD" transform="translate(4, 3)" />
            <polygon points="10,44 16,18 28,8 34,14 46,24 41,31 30,31 26,44" fill="#D5C5A3" transform="translate(2, 1.5)" />
            <polygon points="10,44 16,18 28,8 34,14 46,24 41,31 30,31 26,44" fill="#9E8259" stroke="#6E5838" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="20" y1="20" x2="31" y2="28" stroke="#FFF9ED" strokeWidth="1.2" strokeOpacity="0.75" />
            <line x1="28" y1="8" x2="23" y2="20" stroke="#FFF9ED" strokeWidth="1.2" strokeOpacity="0.75" />
          </svg>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-ochre-ink">LAYERED PAPER CRAFT</span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">FIGURA CENTRAL · CABALLO</span>
          </div>
        </div>
      </header>

      {/* 2. Concepto y planificación + 3. Desarrollo audiovisual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* Storyboard vertical completo */}
        <section aria-labelledby="planificacion-heading" className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-ochre-ink">CONCEPTO Y PLANIFICACIÓN</span>
            <h2 id="planificacion-heading" className="font-headline text-headline-lg text-light-on-surface">
              De la idea a la composición
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              La propuesta toma al caballo como figura central y desarrolla una secuencia visual que representa su construcción mediante diferentes capas, texturas y formas.
            </p>
          </div>

          <figure className="paper-stack flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs uppercase text-ochre-ink">STORYBOARD ORIGINAL</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums shrink-0">FORMATO VERTICAL</span>
            </div>
            <div className="flex-1 bg-light-surface-bright border-b border-light-outline-variant p-gutter-lg flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '9:16',
                    imageUrl: assetUrl('assets/aistudio/9B_d8cd976e.png'),
                    title: 'Storyboard original · Layered Paper Craft',
                    subtitle: 'NOTEBOOKLM · FORMATO VERTICAL',
                    description: 'Composición vertical completa con la secuencia de capas y formas de la figura central del caballo.',
                    caption: 'NotebookLM · Storyboard 9:16',
                  })
                }
                className="group w-full max-w-[290px] aspect-[9/16] rounded border border-ochre/45 bg-light-surface-container-lowest relative overflow-hidden hover:border-ochre transition-colors block shadow-sm"
                aria-label="Ampliar storyboard original"
              >
                <img
                  src={assetUrl('assets/aistudio/9B_d8cd976e.png')}
                  alt="Storyboard original · Layered Paper Craft"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm pointer-events-none">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                </span>
              </button>
            </div>
            <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest">
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                Composición vertical completa con la secuencia de capas y formas.
              </p>
            </figcaption>
          </figure>
        </section>

        {/* Video final 9:16 */}
        <section aria-labelledby="audiovisual-heading" className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-ochre-ink">DESARROLLO AUDIOVISUAL</span>
            <h2 id="audiovisual-heading" className="font-headline text-headline-lg text-light-on-surface">
              Construcción en movimiento
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Animación del proceso de construcción de la figura, mediante una secuencia acelerada que combina precisión visual, movimiento y recursos ASMR.
            </p>
          </div>

          <figure className="paper-stack-deep flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs uppercase text-ochre-ink">PIEZA AUDIOVISUAL FINAL</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums shrink-0">VIDEO VERTICAL · 9:16</span>
            </div>
            <div className="flex-1 bg-light-inverse-surface border-b border-light-outline-variant p-gutter-lg flex items-center justify-center relative">
              <span className="w-4 h-4 border-t border-l border-light-inverse-on-surface/35 absolute top-4 left-4 pointer-events-none" aria-hidden="true" />
              <span className="w-4 h-4 border-t border-r border-light-inverse-on-surface/35 absolute top-4 right-4 pointer-events-none" aria-hidden="true" />
              <span className="w-4 h-4 border-b border-l border-light-inverse-on-surface/35 absolute bottom-4 left-4 pointer-events-none" aria-hidden="true" />
              <span className="w-4 h-4 border-b border-r border-light-inverse-on-surface/35 absolute bottom-4 right-4 pointer-events-none" aria-hidden="true" />

              <video
                src={assetUrl('assets/aistudio/9A_2518bdef.mp4')}
                controls
                playsInline
                preload="metadata"
                className="w-full max-w-[300px] aspect-[9/16] rounded border border-light-inverse-on-surface/25 bg-black object-contain shadow-lg"
                aria-label="Construcción en movimiento · Paper Craft"
              />
            </div>
            <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface text-pretty">
                Montaje secuencial en papel por capas.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'video',
                    aspect: '9:16',
                    videoUrl: assetUrl('assets/aistudio/9A_2518bdef.mp4'),
                    title: 'Construcción en movimiento · Paper Craft',
                    subtitle: 'GOOGLE FLOW · 9:16 ASMR PAPER CRAFT',
                    description: 'Animación del proceso de construcción progresiva de la figura mediante capas superpuestas de papel y recursos ASMR.',
                    caption: 'Formato vertical 9:16 · Google Flow',
                  })
                }
                className="inline-flex items-center gap-1 font-mono text-mono-xs text-ochre-ink hover:underline shrink-0"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_full</span>
                Ampliar
              </button>
            </figcaption>
          </figure>
        </section>
      </div>

      <hr className="border-light-outline-variant" />

      {/* 4. Diseño sonoro */}
      <section aria-labelledby="sonoro-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-ochre-ink">DISEÑO SONORO</span>
            <h2 id="sonoro-heading" className="font-headline text-headline-lg text-light-on-surface">
              Identidad sonora
            </h2>
          </div>
          <span className="font-mono text-mono-xs uppercase text-ochre-ink shrink-0">CHACARERA LENTA</span>
        </div>

        <div className="paper-stack rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <audio
            ref={audioRef}
            src={assetUrl('assets/aistudio/9C_235bc0b9.mpeg')}
            preload="metadata"
            onPlay={() => setIsPlayingAudio(true)}
            onPause={() => setIsPlayingAudio(false)}
            onEnded={() => setIsPlayingAudio(false)}
            className="hidden"
          />
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isPlayingAudio ? 'Pausar composición musical' : 'Reproducir composición musical'}
              className="w-11 h-11 rounded-full bg-ochre text-light-on-surface flex items-center justify-center shrink-0 hover:bg-light-surface-container-high border border-ochre/40 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-on-surface"
            >
              <span className="material-symbols-outlined text-headline-md" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                {isPlayingAudio ? 'pause' : 'play_arrow'}
              </span>
            </button>
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <span className="font-mono text-mono-xs uppercase text-ochre-ink">
                MUSICALIZACIÓN ORIGINAL {isPlayingAudio ? '· REPRODUCIENDO' : ''}
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Composición instrumental de inspiración folklórica, con ritmo de chacarera lenta, desarrollada para acompañar la narrativa visual.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded border border-ochre/35 bg-light-surface-bright shrink-0" aria-hidden="true">
            {BAR_HEIGHTS.map((heightClass, idx) => (
              <span
                key={idx}
                className={`w-1 rounded-full transition-all duration-150 ${
                  isPlayingAudio && idx === activeBarIndex
                    ? 'h-8 bg-light-tertiary'
                    : `${heightClass} bg-ochre`
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Herramientas utilizadas */}
      <section aria-labelledby="herramientas-heading" className="flex flex-col gap-gutter-sm pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
          <h2 id="herramientas-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums">03 HERRAMIENTAS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm flex items-center gap-gutter-md h-full">
            <div className="w-9 h-9 rounded bg-ochre text-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu_book</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline text-title-md text-light-on-surface">NotebookLM</h3>
              <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Exploración conceptual y desarrollo del storyboard.
              </span>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm flex items-center gap-gutter-md h-full">
            <div className="w-9 h-9 rounded bg-ochre text-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">movie</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline text-title-md text-light-on-surface">Google Flow</h3>
              <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Generación audiovisual.
              </span>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm flex items-center gap-gutter-md h-full">
            <div className="w-9 h-9 rounded bg-ochre text-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">music_note</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline text-title-md text-light-on-surface">Google Flow Music</h3>
              <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Composición musical.
              </span>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
