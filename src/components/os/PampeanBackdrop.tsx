import React from 'react';
import { WindowRoute } from '../../types/sur';

interface PampeanBackdropProps {
  onNavigate?: (route: WindowRoute) => void;
  showCoordinates?: boolean;
}

export const PampeanBackdrop: React.FC<PampeanBackdropProps> = ({
  onNavigate,
  showCoordinates = true,
}) => {
  return (
    <>
      {/* Reference Pampean Landscape & Cartographic Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1280 720"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1280" height="720" fill="#EBE3CE" />
          <circle cx="728" cy="396" r="76" fill="#D5C5A3" />
          <path
            d="M0 510 C220 480, 480 420, 740 395 C960 375, 1140 350, 1280 330 L1280 720 L0 720 Z"
            fill="#778858"
          />
          <path
            d="M0 555 C240 530, 440 465, 680 435 C920 405, 1100 400, 1280 390 L1280 720 L0 720 Z"
            fill="#3C4631"
          />
          <path
            d="M0 610 C180 570, 390 520, 620 490 C880 455, 1100 445, 1280 430 L1280 720 L0 720 Z"
            fill="#234750"
          />
          <path
            d="M0 645 C160 615, 320 575, 480 535 C290 595, 140 650, 0 680 Z"
            fill="#A64B38"
          />
          <path
            d="M0 695 C260 640, 520 550, 820 510 C1020 485, 1170 475, 1280 465 L1280 720 L0 720 Z"
            fill="#778858"
          />
          <path
            d="M460 720 C620 660, 760 610, 890 575 C750 635, 640 680, 560 720 Z"
            fill="#D5C5A3"
          />
          <path
            d="M0 538 C160 526, 300 508, 410 492"
            stroke="#D5C5A3"
            strokeWidth="1"
            opacity="0.65"
          />
          <path
            d="M0 548 C150 538, 280 520, 385 505"
            stroke="#D5C5A3"
            strokeWidth="1"
            opacity="0.5"
          />
          <path
            d="M720 562 C880 546, 1060 515, 1280 495"
            stroke="#D5C5A3"
            strokeWidth="1"
            opacity="0.55"
          />
          <path
            d="M740 574 C900 558, 1080 528, 1280 510"
            stroke="#D5C5A3"
            strokeWidth="1"
            opacity="0.45"
          />
          {showCoordinates && (
            <>
              <g transform="translate(50, 668)" stroke="#EBE3CE" strokeWidth="1.2">
                <line x1="0" y1="0" x2="136" y2="0" />
                <line x1="0" y1="-5" x2="0" y2="0" />
                <line x1="68" y1="-4" x2="68" y2="0" />
                <line x1="136" y1="-5" x2="136" y2="0" />
              </g>
              <g transform="translate(860, 150)" opacity="0.55">
                <circle cx="0" cy="0" r="28" stroke="#635E4E" strokeWidth="0.9" />
                <circle cx="0" cy="0" r="20" stroke="#635E4E" strokeWidth="0.7" />
                <line x1="0" y1="-34" x2="0" y2="34" stroke="#635E4E" strokeWidth="0.9" />
                <line x1="-34" y1="0" x2="34" y2="0" stroke="#635E4E" strokeWidth="0.9" />
                <polygon points="0,-16 4,0 0,16 -4,0" fill="#A64B38" />
              </g>
            </>
          )}
        </svg>
      </div>

      {/* Subtle Reference Right Desktop Sidebar (Partially Visible Behind Window) */}
      <aside
        className="hidden lg:flex absolute top-8 right-0 bottom-0 w-72 bg-light-surface/95 border-l border-light-outline-variant p-gutter-lg flex-col justify-between z-0 select-none"
        aria-label="Espacio de trabajo lateral"
      >
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
              ESPACIO DE TRABAJO
            </span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">
              01
            </span>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
                CARPETAS
              </span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">
                02
              </span>
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate?.('proyectos')}
                className="flex flex-col items-center gap-gutter-xs hover:opacity-80 transition-opacity"
              >
                <div className="w-14 h-11 rounded bg-light-primary-container flex items-center justify-center text-light-on-primary">
                  <span className="material-symbols-outlined text-title-md">
                    work
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface">
                  Proyectos
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('estudio')}
                className="flex flex-col items-center gap-gutter-xs hover:opacity-80 transition-opacity"
              >
                <div className="w-14 h-11 rounded bg-ochre flex items-center justify-center text-light-on-primary">
                  <span className="material-symbols-outlined text-title-md">
                    description
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface">
                  Estudio
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
          <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-xs text-light-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-light-primary" />
            ESTUDIO EN LÍNEA
          </span>
          <span className="font-mono text-mono-xs text-light-on-surface-variant">
            v.01
          </span>
        </div>
      </aside>
    </>
  );
};
