import React from 'react';
import { WindowRoute } from '../../types/sur';

interface DockBarProps {
  variant: 'desktop' | 'window';
  activeRoute: WindowRoute;
  minimizedCount: number;
  onNavigate: (route: WindowRoute) => void;
  onOpenGalleryFilter: () => void;
  onOpenTerminal: () => void;
  onOpenConnections: () => void;
  onOpenPreferences: () => void;
  onOpenTrash: () => void;
}

export const DockBar: React.FC<DockBarProps> = ({
  variant,
  activeRoute,
  minimizedCount,
  onNavigate,
  onOpenGalleryFilter,
  onOpenTerminal,
  onOpenConnections,
  onOpenPreferences,
  onOpenTrash,
}) => {
  const isProjectsGroup =
    activeRoute === 'proyectos' || activeRoute.startsWith('project-');
  const isEstudio = activeRoute === 'estudio';
  const isAiLab = activeRoute === 'ai-lab';

  if (variant === 'desktop') {
    return (
      <div className="relative z-20 pb-gutter-lg flex justify-center shrink-0">
        <nav
          aria-label="Dock de aplicaciones"
          className="bg-dock-surface rounded-lg px-gutter-md py-gutter-sm flex items-center gap-gutter-sm shadow-xl border border-light-on-surface/25 max-w-[calc(100vw-24px)] overflow-x-auto"
        >
          {/* 1: Carpetas / Proyectos */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Proyectos"
              title="Proyectos"
              onClick={() => onNavigate('proyectos')}
              className="w-11 h-11 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full bg-light-surface-bright" />
          </div>

          {/* 2: Notas / Estudio */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Notas de estudio"
              title="Estudio"
              onClick={() => onNavigate('estudio')}
              className="w-11 h-11 rounded bg-ochre text-light-on-primary flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <line x1="8" y1="9" x2="16" y2="9" />
                <line x1="8" y1="12.5" x2="16" y2="12.5" />
                <line x1="8" y1="16" x2="13" y2="16" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full opacity-0" />
          </div>

          {/* 3: Galería / Recursos */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Galería de recursos"
              title="Foto & Video"
              onClick={onOpenGalleryFilter}
              className="w-11 h-11 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="8.5" cy="9.5" r="1.3" />
                <path d="M21 16l-5-5-4 4-2-2-7 6" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full bg-light-surface-bright" />
          </div>

          {/* 4: Terminal */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Terminal"
              title="Índice rápido"
              onClick={onOpenTerminal}
              className="w-11 h-11 rounded bg-light-inverse-surface text-light-inverse-on-surface flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M7.5 10l3 2.5-3 2.5" />
                <line x1="12.5" y1="15" x2="16.5" y2="15" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full opacity-0" />
          </div>

          <span className="h-7 w-px bg-light-outline/40 mx-0.5 shrink-0" aria-hidden="true" />

          {/* 5: IA Lab */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="IA Lab"
              title="AI Lab"
              onClick={() => onNavigate('ai-lab')}
              className="w-11 h-11 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="7" y1="5" x2="7" y2="19" />
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="17" y1="5" x2="17" y2="19" />
                <line x1="4.5" y1="8.5" x2="9.5" y2="8.5" />
                <line x1="9.5" y1="12" x2="14.5" y2="12" />
                <line x1="14.5" y1="8.5" x2="19.5" y2="8.5" />
                <line x1="4.5" y1="15.5" x2="9.5" y2="15.5" />
                <line x1="14.5" y1="15.5" x2="19.5" y2="15.5" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full bg-light-surface-bright" />
          </div>

          {/* 6: Red / Conexiones (S-Diamond Mark) */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Conexiones"
              title="Mapa del sistema"
              onClick={onOpenConnections}
              className="w-11 h-11 rounded bg-light-tertiary text-light-on-tertiary flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 3.2L20.8 12L12 20.8L3.2 12L12 3.2ZM10.2 8.8C9.2 8.8 8.4 9.6 8.4 10.6C8.4 11.4 8.9 12.1 9.7 12.3L13.1 13.3C13.6 13.4 13.9 13.8 13.9 14.3C13.9 14.9 13.4 15.3 12.8 15.3H9.6V16.8H12.8C14.3 16.8 15.6 15.6 15.6 14.2C15.6 13.3 15.1 12.6 14.2 12.3L10.8 11.3C10.3 11.2 10 10.8 10 10.4C10 9.9 10.4 9.5 11 9.5H14.2V8H11C10.7 8 10.4 8.3 10.2 8.8Z" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full opacity-0" />
          </div>

          {/* 7: Preferencias */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Preferencias"
              title="Preferencias del escritorio"
              onClick={onOpenPreferences}
              className="w-11 h-11 rounded bg-light-on-surface-variant text-light-surface-bright flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
                <line x1="9" y1="5" x2="9" y2="9" />
                <line x1="15" y1="10" x2="15" y2="14" />
                <line x1="10" y1="15" x2="10" y2="19" />
              </svg>
            </button>
            <span className="w-1 h-1 rounded-full opacity-0" />
          </div>

          <span className="h-7 w-px bg-light-outline/40 mx-0.5 shrink-0" aria-hidden="true" />

          {/* 8: Papelera / Minimizados */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Papelera"
              title={
                minimizedCount > 0
                  ? `Ventanas minimizadas (${minimizedCount})`
                  : 'Papelera'
              }
              onClick={onOpenTrash}
              className="relative w-11 h-11 rounded bg-light-on-surface-variant text-light-surface-bright flex items-center justify-center hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
                <line x1="10" y1="11" x2="10" y2="16" />
                <line x1="14" y1="11" x2="14" y2="16" />
              </svg>
              {minimizedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-light-tertiary text-light-on-tertiary font-mono text-[9px] flex items-center justify-center">
                  {minimizedCount}
                </span>
              )}
            </button>
            <span className="w-1 h-1 rounded-full opacity-0" />
          </div>
        </nav>
      </div>
    );
  }

  return (
    <footer className="pb-gutter-sm flex justify-center relative z-20 shrink-0" aria-label="Dock del sistema">
      <div className="bg-dock-surface rounded-md px-gutter-sm py-gutter-xs flex items-center gap-gutter-sm shadow-lg border border-light-on-surface/20 max-w-[calc(100vw-24px)] overflow-x-auto">
        <div className="flex flex-col items-center gap-0.5 shrink-0">
          <button
            type="button"
            aria-label="Proyectos"
            title="Proyectos"
            onClick={() => onNavigate('proyectos')}
            className="w-8 h-8 rounded-sm bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              folder
            </span>
          </button>
          {isProjectsGroup && <span className="w-1 h-1 rounded-full bg-light-surface-bright" />}
        </div>

        <div className="flex flex-col items-center gap-0.5 shrink-0">
          <button
            type="button"
            aria-label="Estudio"
            title="Estudio"
            onClick={() => onNavigate('estudio')}
            className="w-8 h-8 rounded-sm bg-ochre text-light-on-primary flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              edit_note
            </span>
          </button>
          {isEstudio && <span className="w-1 h-1 rounded-full bg-light-surface-bright" />}
        </div>

        <button
          type="button"
          aria-label="Galería de recursos"
          title="Foto & Video"
          onClick={onOpenGalleryFilter}
          className="w-8 h-8 rounded-sm bg-light-secondary text-light-on-secondary flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            photo_library
          </span>
        </button>

        <button
          type="button"
          aria-label="Terminal"
          title="Índice rápido"
          onClick={onOpenTerminal}
          className="w-8 h-8 rounded-sm bg-light-inverse-surface text-light-inverse-on-surface flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            terminal
          </span>
        </button>

        <span className="h-5 w-px bg-light-outline/40 shrink-0" aria-hidden="true" />

        <div className="flex flex-col items-center gap-0.5 shrink-0">
          <button
            type="button"
            aria-label="AI Lab"
            title="AI Lab"
            onClick={() => onNavigate('ai-lab')}
            className="w-8 h-8 rounded-sm bg-light-secondary text-light-on-secondary flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              tune
            </span>
          </button>
          {isAiLab && <span className="w-1 h-1 rounded-full bg-light-surface-bright" />}
        </div>

        <button
          type="button"
          aria-label="Conexiones"
          title="Mapa del sistema"
          onClick={onOpenConnections}
          className="w-8 h-8 rounded-sm bg-light-tertiary text-light-on-tertiary flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            hub
          </span>
        </button>

        <button
          type="button"
          aria-label="Preferencias"
          title="Preferencias del escritorio"
          onClick={onOpenPreferences}
          className="w-8 h-8 rounded-sm bg-light-on-surface-variant text-light-surface-bright flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            sliders
          </span>
        </button>

        <span className="h-5 w-px bg-light-outline/40 shrink-0" aria-hidden="true" />

        <button
          type="button"
          aria-label="Papelera"
          title="Papelera y ventanas minimizadas"
          onClick={onOpenTrash}
          className="relative w-8 h-8 rounded-sm bg-light-on-surface-variant text-light-surface-bright flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            delete
          </span>
          {minimizedCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-light-tertiary text-light-on-tertiary font-mono text-[8px] flex items-center justify-center">
              {minimizedCount}
            </span>
          )}
        </button>
      </div>
    </footer>
  );
};
