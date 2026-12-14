import React from 'react';
import { WindowRoute } from '../../types/sur';

interface DesktopViewProps {
  onNavigate: (route: WindowRoute) => void;
  showCoordinates: boolean;
  dock: React.ReactNode;
}

export const DesktopView: React.FC<DesktopViewProps> = ({
  onNavigate,
  showCoordinates,
  dock,
}) => {
  return (
    <div className="flex-1 min-h-0 flex relative">
      {/* Left Main Desktop Canvas */}
      <main className="flex-1 relative overflow-hidden flex flex-col justify-between bg-light-background">
        {/* Pampean Landscape & Cartographic Wallpaper */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 1240 864"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="1240" height="864" fill="#EBE3CE" />
            <circle cx="885" cy="490" r="88" fill="#D5C5A3" />
            <path
              d="M0 605 C220 572, 490 500, 760 472 C980 448, 1130 420, 1240 400 L1240 864 L0 864 Z"
              fill="#778858"
            />
            <path
              d="M0 660 C250 632, 460 555, 710 520 C950 486, 1110 478, 1240 468 L1240 864 L0 864 Z"
              fill="#3C4631"
            />
            <path
              d="M0 725 C190 678, 410 622, 650 586 C900 548, 1100 535, 1240 520 L1240 864 L0 864 Z"
              fill="#234750"
            />
            <path
              d="M0 770 C175 734, 340 688, 515 642 C310 712, 150 778, 0 812 Z"
              fill="#A64B38"
            />
            <path
              d="M0 830 C270 765, 540 662, 845 616 C1030 588, 1150 576, 1240 564 L1240 864 L0 864 Z"
              fill="#778858"
            />
            <path
              d="M510 864 C680 792, 825 732, 960 692 C815 762, 700 816, 615 864 Z"
              fill="#D5C5A3"
            />
            <path
              d="M0 640 C165 626, 310 605, 425 586"
              stroke="#D5C5A3"
              strokeWidth="1.2"
              opacity="0.72"
            />
            <path
              d="M0 652 C155 640, 290 618, 400 600"
              stroke="#D5C5A3"
              strokeWidth="1"
              opacity="0.58"
            />
            <path
              d="M0 664 C145 654, 270 632, 375 615"
              stroke="#D5C5A3"
              strokeWidth="1"
              opacity="0.45"
            />
            <path
              d="M840 668 C990 648, 1120 618, 1240 598"
              stroke="#D5C5A3"
              strokeWidth="1.2"
              opacity="0.65"
            />
            <path
              d="M860 682 C1005 662, 1130 634, 1240 614"
              stroke="#D5C5A3"
              strokeWidth="1"
              opacity="0.52"
            />
            <path
              d="M880 696 C1020 676, 1140 650, 1240 630"
              stroke="#D5C5A3"
              strokeWidth="1"
              opacity="0.40"
            />

            {showCoordinates && (
              <g transform="translate(56, 808)">
                <line x1="0" y1="0" x2="152" y2="0" stroke="#EBE3CE" strokeWidth="1.4" />
                <line x1="0" y1="-6" x2="0" y2="0" stroke="#EBE3CE" strokeWidth="1.4" />
                <line x1="76" y1="-5" x2="76" y2="0" stroke="#EBE3CE" strokeWidth="1.4" />
                <line x1="152" y1="-6" x2="152" y2="0" stroke="#EBE3CE" strokeWidth="1.4" />
                <text
                  x="0"
                  y="16"
                  fill="#EBE3CE"
                  fontFamily="'Red Hat Mono', monospace"
                  fontSize="11"
                  letterSpacing="1"
                >
                  0
                </text>
                <text
                  x="72"
                  y="16"
                  fill="#EBE3CE"
                  fontFamily="'Red Hat Mono', monospace"
                  fontSize="11"
                  letterSpacing="1"
                >
                  5
                </text>
                <text
                  x="128"
                  y="16"
                  fill="#EBE3CE"
                  fontFamily="'Red Hat Mono', monospace"
                  fontSize="11"
                  letterSpacing="1"
                >
                  10 KM
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Top Content Layer: Editorial Title Block + Compass Rose */}
        <div className="relative z-10 flex items-start justify-between px-4 sm:px-gutter-xl pt-gutter-xl">
          <div className="flex flex-col pt-gutter-sm sm:pl-gutter-md">
            <div className="flex items-center gap-gutter-sm mb-gutter-lg">
              <span className="w-5 h-0.5 bg-light-tertiary inline-block" aria-hidden="true" />
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface">
                ATLAS DE ESCRITORIO &nbsp;/&nbsp; 01
              </span>
            </div>

            <h1 className="sur-hero-mark text-light-on-surface select-none">SUR</h1>
            <p className="sur-subtitle text-light-on-surface mt-gutter-md">Sistema Creativo</p>

            <div className="w-64 border-b border-light-outline-variant my-gutter-lg" />

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface">
                01 &nbsp;/&nbsp; LLANURA PAMPEANA
              </span>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant tabular-nums">
                36°37&apos; S &nbsp;&nbsp; 64°17&apos; O
              </span>
            </div>

            {/* Mobile Quick Access Folders (visible only below md) */}
            <div className="flex md:hidden items-center gap-gutter-md mt-gutter-lg">
              <button
                type="button"
                onClick={() => onNavigate('proyectos')}
                className="px-gutter-md py-gutter-sm rounded bg-light-surface/90 border border-light-outline-variant flex items-center gap-gutter-sm text-body-sm font-label text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md text-light-primary">
                  work
                </span>
                Proyectos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('estudio')}
                className="px-gutter-md py-gutter-sm rounded bg-light-surface/90 border border-light-outline-variant flex items-center gap-gutter-sm text-body-sm font-label text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md text-ochre">
                  description
                </span>
                Estudio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ai-lab')}
                className="px-gutter-md py-gutter-sm rounded bg-light-surface/90 border border-light-outline-variant flex items-center gap-gutter-sm text-body-sm font-label text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md text-light-secondary">
                  tune
                </span>
                AI Lab
              </button>
            </div>
          </div>

          {/* Upper-Right Cartographic Compass Rose */}
          {showCoordinates && (
            <div className="hidden sm:block pt-gutter-xl pr-gutter-lg lg:pr-section" aria-hidden="true">
              <svg
                className="w-24 h-28"
                viewBox="0 0 96 112"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="48" cy="48" r="32" stroke="#75786C" strokeWidth="0.9" />
                <circle cx="48" cy="48" r="22" stroke="#75786C" strokeWidth="0.7" opacity="0.75" />
                <line x1="48" y1="8" x2="48" y2="88" stroke="#75786C" strokeWidth="0.9" />
                <line x1="8" y1="48" x2="88" y2="48" stroke="#75786C" strokeWidth="0.9" />
                <polygon points="48,26 53,48 48,48" fill="#A64B38" />
                <polygon points="48,26 43,48 48,48" fill="#343022" />
                <polygon points="48,70 53,48 48,48" fill="#75786C" />
                <polygon points="48,70 43,48 48,48" fill="#A64B38" />
                <text
                  x="44"
                  y="106"
                  fill="#A64B38"
                  fontFamily="'Red Hat Mono', monospace"
                  fontSize="12"
                  fontWeight="600"
                >
                  S
                </text>
              </svg>
            </div>
          )}
        </div>

        {/* Bottom-Center Floating Dock */}
        {dock}
      </main>

      {/* Right Desktop Workspace Sidebar */}
      <aside className="hidden md:flex w-64 lg:w-72 shrink-0 bg-light-surface border-l border-light-outline-variant p-gutter-lg flex-col justify-between z-10">
        <div className="flex flex-col gap-gutter-xl">
          {/* Workspace Header */}
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface">
              ESPACIO DE TRABAJO
            </span>
            <span className="font-mono text-mono-sm text-light-tertiary tabular-nums">01</span>
          </div>

          {/* Folders Section */}
          <div className="flex flex-col gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase tracking-widest text-light-on-surface-variant">
                CARPETAS
              </span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
                02
              </span>
            </div>

            <div className="grid grid-cols-2 gap-y-gutter-lg gap-x-gutter-md">
              {/* Folder 1: Proyectos */}
              <button
                type="button"
                onClick={() => onNavigate('proyectos')}
                className="group flex flex-col items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded p-1"
              >
                <div className="relative w-16 h-12 flex items-center justify-center group-hover:-translate-y-0.5 transition-transform duration-state-change">
                  <svg
                    className="absolute inset-0 w-16 h-12"
                    viewBox="0 0 64 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6C4 3.79086 5.79086 2 8 2H22L27 7H56C58.2091 7 60 8.79086 60 11V14H4V6Z"
                      fill="#4F6234"
                    />
                    <rect x="4" y="10" width="56" height="34" rx="4" fill="#677B4B" />
                  </svg>
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-primary-container relative z-10 mt-1.5"
                    aria-hidden="true"
                  >
                    work
                  </span>
                </div>
                <span className="font-body text-body-md text-light-on-surface">Proyectos</span>
              </button>

              {/* Folder 2: Estudio */}
              <button
                type="button"
                onClick={() => onNavigate('estudio')}
                className="group flex flex-col items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ochre rounded p-1"
              >
                <div className="relative w-16 h-12 flex items-center justify-center group-hover:-translate-y-0.5 transition-transform duration-state-change">
                  <svg
                    className="absolute inset-0 w-16 h-12"
                    viewBox="0 0 64 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6C4 3.79086 5.79086 2 8 2H22L27 7H56C58.2091 7 60 8.79086 60 11V14H4V6Z"
                      fill="#7D6542"
                    />
                    <rect x="4" y="10" width="56" height="34" rx="4" fill="#9E8259" />
                  </svg>
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-primary relative z-10 mt-1.5"
                    aria-hidden="true"
                  >
                    description
                  </span>
                </div>
                <span className="font-body text-body-md text-light-on-surface">Estudio</span>
              </button>
            </div>
          </div>

          {/* AI Tools Section */}
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase tracking-widest text-light-on-surface-variant">
                HERRAMIENTAS IA
              </span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
                01
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('ai-lab')}
              className="group flex flex-col items-center gap-gutter-sm pt-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary rounded p-1"
            >
              <div className="w-14 h-14 rounded-md bg-light-secondary text-light-on-secondary flex items-center justify-center shadow-sm group-hover:-translate-y-0.5 transition-transform duration-state-change">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  tune
                </span>
              </div>
              <span className="font-body text-body-md text-light-on-surface">AI Lab</span>
            </button>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
          <span className="inline-flex items-center gap-gutter-sm font-mono text-mono-xs uppercase tracking-widest text-light-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-light-primary inline-block" />
            ESTUDIO EN LÍNEA
          </span>
          <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
            v.01
          </span>
        </div>
      </aside>
    </div>
  );
};
