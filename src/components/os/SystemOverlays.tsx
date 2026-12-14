import React from 'react';
import { PROJECTS_META } from '../../data/projects';
import { AI_LAB_TOOLS } from '../../data/aiLabTools';
import { MediaModalState, WindowRoute } from '../../types/sur';
import { PWAInstallButton } from './PWAControls';

interface MediaModalProps {
  media: MediaModalState | null;
  onClose: () => void;
}

export const MediaModal: React.FC<MediaModalProps> = ({ media, onClose }) => {
  if (!media) return null;

  const aspectClass =
    media.aspect === '9:16'
      ? 'aspect-[9/16] max-h-[65vh] mx-auto w-auto'
      : media.aspect === '3:4'
      ? 'aspect-[3/4] max-h-[65vh] mx-auto w-auto'
      : media.aspect === '4:5'
      ? 'aspect-[4/5] max-h-[65vh] mx-auto w-auto'
      : media.aspect === '1:1'
      ? 'aspect-square max-h-[65vh] mx-auto w-auto'
      : 'aspect-[16/9] w-full';

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
    >
      <div
        className="w-full max-w-3xl bg-light-surface rounded-md border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-10 bg-light-surface-container-high border-b border-light-outline-variant px-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-light-tertiary shrink-0" />
            <span className="font-mono text-mono-xs uppercase text-light-on-surface truncate">
              {media.subtitle}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="w-7 h-7 rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-highest flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto sur-scroll bg-light-surface-container-low flex flex-col gap-gutter-md">
          {media.type === 'image' && media.imageUrl ? (
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center p-2">
              <img
                src={media.imageUrl}
                alt={media.title}
                className="max-h-[68vh] w-auto object-contain rounded-sm"
              />
            </div>
          ) : media.type === 'video' && media.videoUrl ? (
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-inverse-surface flex items-center justify-center p-3">
              <video
                src={media.videoUrl}
                controls
                autoPlay
                playsInline
                className={`${aspectClass} max-h-[68vh] rounded-sm bg-black object-contain`}
              />
            </div>
          ) : (
            <div
              className={`${aspectClass} rounded-md border border-light-outline-variant bg-light-inverse-surface text-light-inverse-on-surface p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-md relative overflow-hidden`}
            >
              <div className="w-14 h-14 rounded-full bg-light-surface-bright text-light-on-surface flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-headline-lg">
                  {media.type === 'external'
                    ? 'devices'
                    : media.type === 'audio'
                    ? 'graphic_eq'
                    : 'movie'}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs max-w-md">
                <span className="font-mono text-mono-xs uppercase tracking-widest text-light-inverse-primary">
                  {media.type === 'external'
                    ? 'ENTORNO INTERACTIVO'
                    : `FORMATO ${media.aspect} · ESPACIO GENIALLY`}
                </span>
                <h3 className="font-headline text-headline-md text-light-inverse-on-surface">
                  {media.title}
                </h3>
                <p className="font-body text-body-sm text-light-inverse-on-surface/85">
                  {media.description}
                </p>
              </div>
            </div>
          )}

          {media.caption && (
            <p className="font-mono text-mono-xs text-light-on-surface-variant text-center">
              {media.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

interface QuickTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: WindowRoute) => void;
}

export const QuickTerminalModal: React.FC<QuickTerminalModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Índice rápido del sistema"
    >
      <div
        className="w-full max-w-xl bg-light-inverse-surface text-light-inverse-on-surface rounded-md border border-light-outline shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-10 border-b border-light-outline/30 px-gutter-md flex items-center justify-between">
          <span className="font-mono text-mono-xs uppercase tracking-widest text-light-inverse-primary">
            SUR // TERMINAL DE ACCESO RÁPIDO
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar terminal"
            className="text-light-inverse-on-surface/75 hover:text-light-inverse-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>
        <div className="p-gutter-md overflow-y-auto sur-scroll flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
            {(
              [
                { route: 'escritorio', label: 'Escritorio' },
                { route: 'proyectos', label: 'Proyectos (11)' },
                { route: 'estudio', label: 'Estudio' },
                { route: 'ai-lab', label: 'AI Lab (17)' },
              ] as { route: WindowRoute; label: string }[]
            ).map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
                className="px-gutter-sm py-gutter-sm rounded border border-light-outline/40 bg-dock-surface hover:border-light-inverse-primary font-mono text-mono-xs text-left transition-colors"
              >
                $ cd /{item.label}
              </button>
            ))}
          </div>
          <div className="border-t border-light-outline/25 pt-gutter-sm flex flex-col gap-1">
            <span className="font-mono text-mono-xs uppercase text-light-inverse-primary mb-1">
              ARCHIVO DE PROYECTOS (01—11)
            </span>
            {PROJECTS_META.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onNavigate(p.id);
                  onClose();
                }}
                className="w-full px-gutter-sm py-1.5 rounded hover:bg-dock-surface flex items-center justify-between text-left transition-colors"
              >
                <span className="font-mono text-body-sm">
                  <span className="text-light-inverse-primary mr-2">{p.number}</span>
                  {p.title}
                </span>
                <span className="font-mono text-mono-xs text-light-inverse-on-surface/65 hidden sm:inline truncate max-w-[220px]">
                  {p.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ConnectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: WindowRoute) => void;
}

export const ConnectionsModal: React.FC<ConnectionsModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mapa de conexiones SUR"
    >
      <div
        className="w-full max-w-2xl bg-light-surface rounded-md border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-10 bg-light-surface-container-high border-b border-light-outline-variant px-gutter-md flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-5 h-5 rounded-sm bg-light-tertiary text-light-on-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-body-sm">hub</span>
            </span>
            <span className="font-mono text-mono-xs uppercase text-light-on-surface">
              CONEXIONES · ECOSISTEMA SUR
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar conexiones"
            className="text-light-on-surface-variant hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto sur-scroll bg-light-surface-container-low flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <button
              type="button"
              onClick={() => {
                onNavigate('proyectos');
                onClose();
              }}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md text-left hover:border-light-primary transition-colors"
            >
              <span className="font-mono text-mono-xs text-light-primary">01 / ARCHIVO</span>
              <h3 className="font-headline text-title-md text-light-on-surface mt-1">
                11 Proyectos
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Casos de diseño gráfico, foto/video, infografías y desarrollo web.
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('ai-lab');
                onClose();
              }}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md text-left hover:border-light-secondary transition-colors"
            >
              <span className="font-mono text-mono-xs text-light-secondary">02 / STACK IA</span>
              <h3 className="font-headline text-title-md text-light-on-surface mt-1">
                {AI_LAB_TOOLS.length} Herramientas
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                12 aplicaciones de IA y 5 herramientas de diseño y código.
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('estudio');
                onClose();
              }}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md text-left hover:border-ochre transition-colors"
            >
              <span className="font-mono text-mono-xs text-ochre-dark">03 / PERFIL</span>
              <h3 className="font-headline text-title-md text-light-on-surface mt-1">
                Estudio
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Melina Del Fedele · Diseño gráfico, fotografía e IA aplicada.
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PreferencesModalProps {
  isOpen: boolean;
  showCoordinates: boolean;
  isMaximized: boolean;
  onToggleCoordinates: () => void;
  onToggleMaximize: () => void;
  onResetWorkspace: () => void;
  onClose: () => void;
}

export const PreferencesModal: React.FC<PreferencesModalProps> = ({
  isOpen,
  showCoordinates,
  isMaximized,
  onToggleCoordinates,
  onToggleMaximize,
  onResetWorkspace,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Preferencias del sistema"
    >
      <div
        className="w-full max-w-md bg-light-surface rounded-md border border-light-outline-variant shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-10 bg-light-surface-container-high border-b border-light-outline-variant px-gutter-md flex items-center justify-between">
          <span className="font-mono text-mono-xs uppercase text-light-on-surface">
            PREFERENCIAS DEL ESCRITORIO
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar preferencias"
            className="text-light-on-surface-variant hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="p-gutter-lg bg-light-surface-container-low flex flex-col gap-gutter-md">
          <label className="flex items-center justify-between cursor-pointer p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest">
            <div>
              <p className="font-label text-label-sm text-light-on-surface">
                Marcas cartográficas y escala
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Muestra rosa de los vientos y barra de 10 KM en el fondo.
              </p>
            </div>
            <input
              type="checkbox"
              checked={showCoordinates}
              onChange={onToggleCoordinates}
              className="rounded border-light-outline text-light-primary focus:ring-light-primary"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest">
            <div>
              <p className="font-label text-label-sm text-light-on-surface">
                Ventanas expandidas
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Ocupa todo el ancho disponible del escritorio.
              </p>
            </div>
            <input
              type="checkbox"
              checked={isMaximized}
              onChange={onToggleMaximize}
              className="rounded border-light-outline text-light-primary focus:ring-light-primary"
            />
          </label>

          <PWAInstallButton variant="preferences" />

          <button
            type="button"
            onClick={() => {
              onResetWorkspace();
              onClose();
            }}
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-highest transition-colors"
          >
            Restablecer escritorio inicial
          </button>
        </div>
      </div>
    </div>
  );
};

interface TrashModalProps {
  isOpen: boolean;
  minimizedRoutes: WindowRoute[];
  onRestoreRoute: (route: WindowRoute) => void;
  onClearMinimized: () => void;
  onClose: () => void;
}

export const TrashModal: React.FC<TrashModalProps> = ({
  isOpen,
  minimizedRoutes,
  onRestoreRoute,
  onClearMinimized,
  onClose,
}) => {
  if (!isOpen) return null;

  const getRouteLabel = (route: WindowRoute) => {
    if (route === 'proyectos') return 'Proyectos';
    if (route === 'estudio') return 'Estudio';
    if (route === 'ai-lab') return 'AI Lab';
    const found = PROJECTS_META.find((p) => p.id === route);
    return found ? `${found.number} · ${found.title}` : route;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Papelera y ventanas minimizadas"
    >
      <div
        className="w-full max-w-md bg-light-surface rounded-md border border-light-outline-variant shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-10 bg-light-surface-container-high border-b border-light-outline-variant px-gutter-md flex items-center justify-between">
          <span className="font-mono text-mono-xs uppercase text-light-on-surface">
            PAPELERA Y VENTANAS MINIMIZADAS
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar papelera"
            className="text-light-on-surface-variant hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </div>

        <div className="p-gutter-lg bg-light-surface-container-low flex flex-col gap-gutter-md">
          {minimizedRoutes.length === 0 ? (
            <div className="py-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-display-lg text-light-outline">
                delete_outline
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                No hay ventanas minimizadas ni elementos en la papelera.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-gutter-xs">
                {minimizedRoutes.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      onRestoreRoute(r);
                      onClose();
                    }}
                    className="w-full px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary text-left flex items-center justify-between"
                  >
                    <span className="font-label text-label-sm text-light-on-surface">
                      {getRouteLabel(r)}
                    </span>
                    <span className="font-mono text-mono-xs text-light-primary">
                      RESTAURAR
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onClearMinimized}
                className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-tertiary font-mono text-mono-xs uppercase hover:bg-light-surface-container-highest"
              >
                Vaciar lista minimizada
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
