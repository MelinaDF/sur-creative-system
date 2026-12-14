import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS_META } from '../../data/projects';
import { useOnlineStatus } from '../../hooks/usePWAInstall';
import { WindowRoute } from '../../types/sur';
import { PWAInstallButton } from './PWAControls';

interface HeaderBarProps {
  variant: 'desktop' | 'window';
  activeRoute: WindowRoute;
  isMaximized: boolean;
  onNavigate: (route: WindowRoute) => void;
  onFocusSearch: () => void;
  onToggleMaximize: () => void;
  onMinimizeWindow: () => void;
  onCloseWindow: () => void;
}

type MenuKey = 'archivo' | 'edicion' | 'ventana' | null;

export const HeaderBar: React.FC<HeaderBarProps> = ({
  variant,
  activeRoute,
  isMaximized,
  onNavigate,
  onFocusSearch,
  onToggleMaximize,
  onMinimizeWindow,
  onCloseWindow,
}) => {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isDesktop = variant === 'desktop';

  return (
    <header
      className={`${
        isDesktop ? 'h-9 px-gutter-lg z-20' : 'h-8 px-gutter-md z-30'
      } w-full bg-light-surface border-b border-light-outline-variant flex items-center justify-between relative shrink-0 select-none`}
    >
      <div className="flex items-center gap-gutter-md" ref={navRef}>
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onNavigate('escritorio');
          }}
          className="flex items-center gap-gutter-sm hover:opacity-80 transition-opacity"
          title="Ir al Escritorio SUR"
        >
          <svg
            className={`${isDesktop ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-light-on-surface`}
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="2" y="2" width={isDesktop ? '3.5' : '4'} height={isDesktop ? '3.5' : '4'} rx="0.5" />
            <rect
              x={isDesktop ? '10.5' : '10'}
              y="2"
              width={isDesktop ? '3.5' : '4'}
              height={isDesktop ? '3.5' : '4'}
              rx="0.5"
              fill="#98412F"
            />
            <rect
              x={isDesktop ? '6.25' : '6'}
              y={isDesktop ? '6.25' : '6'}
              width={isDesktop ? '3.5' : '4'}
              height={isDesktop ? '3.5' : '4'}
              rx="0.5"
              opacity={isDesktop ? '0.55' : '0.65'}
            />
            <rect x="2" y={isDesktop ? '10.5' : '10'} width={isDesktop ? '3.5' : '4'} height={isDesktop ? '3.5' : '4'} rx="0.5" />
            <rect
              x={isDesktop ? '10.5' : '10'}
              y={isDesktop ? '10.5' : '10'}
              width={isDesktop ? '3.5' : '4'}
              height={isDesktop ? '3.5' : '4'}
              rx="0.5"
            />
          </svg>
          <span className="font-headline text-label-lg text-light-on-surface tracking-tight">
            SUR
          </span>
        </button>

        {isDesktop ? (
          <span className="h-3.5 w-px bg-light-outline-variant" aria-hidden="true" />
        ) : (
          <span className="text-light-outline-variant" aria-hidden="true">
            |
          </span>
        )}

        <nav
          className={`flex items-center ${isDesktop ? 'gap-gutter-lg' : 'gap-gutter-md'} relative`}
          aria-label="Menú del sistema"
        >
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              onNavigate('escritorio');
            }}
            className={`${
              isDesktop ? 'text-label-lg' : 'text-label-sm'
            } font-label text-light-on-surface hover:opacity-75 transition-opacity`}
          >
            Escritorio
          </button>

          {/* Archivo Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'archivo' ? null : 'archivo')}
              className={`${
                isDesktop ? 'text-body-md' : 'text-body-sm'
              } font-body transition-colors duration-state-change ${
                openMenu === 'archivo'
                  ? 'text-light-on-surface font-medium'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Archivo
            </button>
            {openMenu === 'archivo' && (
              <div className="absolute left-0 top-full mt-2 w-52 rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-lg py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('proyectos');
                  }}
                  className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container flex items-center justify-between"
                >
                  <span>Abrir Proyectos</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">11</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('estudio');
                  }}
                  className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container flex items-center justify-between"
                >
                  <span>Abrir Estudio</span>
                  <span className="font-mono text-mono-xs text-ochre-dark">BIO</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('ai-lab');
                  }}
                  className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container flex items-center justify-between"
                >
                  <span>Abrir AI Lab</span>
                  <span className="font-mono text-mono-xs text-light-secondary">17</span>
                </button>
                <div className="my-1 border-t border-light-outline-variant" />
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('escritorio');
                  }}
                  className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface"
                >
                  Volver al Escritorio
                </button>
                <PWAInstallButton variant="menu" onActionDone={() => setOpenMenu(null)} />
              </div>
            )}
          </div>

          {/* Edición Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'edicion' ? null : 'edicion')}
              className={`${
                isDesktop ? 'text-body-md' : 'text-body-sm'
              } font-body transition-colors duration-state-change ${
                openMenu === 'edicion'
                  ? 'text-light-on-surface font-medium'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Edición
            </button>
            {openMenu === 'edicion' && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-lg py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onFocusSearch();
                  }}
                  className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-title-md text-light-primary">
                    search
                  </span>
                  <span>Buscar en Proyectos</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('ai-lab');
                  }}
                  className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-title-md text-light-secondary">
                    tune
                  </span>
                  <span>Explorar herramientas IA</span>
                </button>
              </div>
            )}
          </div>

          {/* Ventana Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'ventana' ? null : 'ventana')}
              className={`${
                isDesktop ? 'text-body-md' : 'text-body-sm'
              } font-body transition-colors duration-state-change ${
                openMenu === 'ventana'
                  ? 'text-light-on-surface font-medium'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Ventana
            </button>
            {openMenu === 'ventana' && (
              <div className="absolute left-0 top-full mt-2 w-64 max-h-80 overflow-y-auto sur-scroll rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-lg py-1 z-50">
                {activeRoute !== 'escritorio' && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onMinimizeWindow();
                      }}
                      className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container"
                    >
                      Minimizar ventana
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onToggleMaximize();
                      }}
                      className="w-full px-3 py-1.5 text-left text-body-sm text-light-on-surface hover:bg-light-surface-container"
                    >
                      {isMaximized ? 'Restaurar tamaño' : 'Maximizar ventana'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onCloseWindow();
                      }}
                      className="w-full px-3 py-1.5 text-left text-body-sm text-light-tertiary hover:bg-light-surface-container"
                    >
                      Cerrar ventana
                    </button>
                    <div className="my-1 border-t border-light-outline-variant" />
                  </>
                )}
                <div className="px-3 py-1 font-mono text-mono-xs uppercase text-light-on-surface-variant">
                  IR A PROYECTO
                </div>
                {PROJECTS_META.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate(p.id);
                    }}
                    className={`w-full px-3 py-1.5 text-left text-body-sm hover:bg-light-surface-container flex items-center gap-2 ${
                      activeRoute === p.id
                        ? 'text-light-primary font-semibold bg-light-surface-container-low'
                        : 'text-light-on-surface'
                    }`}
                  >
                    <span className="font-mono text-mono-xs text-light-on-surface-variant w-4">
                      {p.number}
                    </span>
                    <span className="truncate">{p.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-gutter-md">
        <PWAInstallButton variant="header" />
        <div className="hidden sm:flex items-center gap-gutter-sm text-light-on-surface-variant">
          <span
            className={`material-symbols-outlined text-title-md ${
              isOnline ? '' : 'text-light-tertiary'
            }`}
            title={isOnline ? 'Conectado' : 'Sin conexión a internet · Modo local activo'}
            aria-label={isOnline ? 'En línea' : 'Sin conexión'}
          >
            {isOnline ? 'wifi' : 'wifi_off'}
          </span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            battery_5_bar
          </span>
        </div>
        {isDesktop ? (
          <span className="hidden sm:inline-block h-3.5 w-px bg-light-outline-variant" aria-hidden="true" />
        ) : (
          <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">
            |
          </span>
        )}
        <span
          className={`hidden md:inline font-body ${
            isDesktop ? 'text-body-md' : 'text-body-sm'
          } text-light-on-surface tabular-nums`}
        >
          Lun 14 Dic · 18:30
        </span>
        {isDesktop ? (
          <span className="hidden md:inline-block h-3.5 w-px bg-light-outline-variant" aria-hidden="true" />
        ) : (
          <span className="hidden md:inline text-light-outline-variant" aria-hidden="true">
            |
          </span>
        )}
        <div className="flex items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-title-md text-light-on-surface-variant"
            aria-hidden="true"
          >
            person
          </span>
          <span
            className={`font-body ${isDesktop ? 'text-body-md' : 'text-body-sm'} text-light-on-surface`}
          >
            Melina Del Fedele
          </span>
        </div>
      </div>
    </header>
  );
};
