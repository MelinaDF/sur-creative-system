import React from 'react';
import { WindowRoute } from '../../types/sur';

interface WindowChromeConfig {
  ariaLabel: string;
  badgeIcon: string;
  badgeClass: string;
  titlePrefix: string;
  titleSuffix: string;
  rightBadgeText?: string;
  rightBadgeClass?: string;
  backAriaLabel: string;
}

const CHROME_CONFIG: Record<Exclude<WindowRoute, 'escritorio'>, WindowChromeConfig> = {
  proyectos: {
    ariaLabel: 'Explorador de archivos Proyectos',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-primary-container text-light-on-primary-container',
    titlePrefix: 'Proyectos',
    titleSuffix: '/ SUR / ESPACIO DE TRABAJO',
    backAriaLabel: 'Atrás',
  },
  estudio: {
    ariaLabel: 'Carpeta Estudio',
    badgeIcon: 'description',
    badgeClass: 'bg-ochre-dark text-light-on-primary',
    titlePrefix: 'ESTUDIO',
    titleSuffix: '/ SUR — Sistema Creativo',
    rightBadgeText: 'CARPETA · ESTUDIO',
    rightBadgeClass: 'border-ochre/50 text-ochre-dark',
    backAriaLabel: 'Volver al Escritorio',
  },
  'ai-lab': {
    ariaLabel: 'Carpeta AI Lab',
    badgeIcon: 'tune',
    badgeClass: 'bg-light-secondary text-light-on-secondary',
    titlePrefix: 'AI LAB',
    titleSuffix: '/ SUR — Creative System',
    rightBadgeText: 'APLICACIONES · 17',
    rightBadgeClass: 'border-light-secondary/40 text-light-secondary tabular-nums',
    backAriaLabel: 'Volver al Escritorio',
  },
  'project-01': {
    ariaLabel: 'Proyecto 01: Flujo en Lightroom y Gemini',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-tertiary text-light-on-tertiary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 01 · Flujo en Lightroom y Gemini',
    rightBadgeText: 'PROYECTO 01',
    rightBadgeClass: 'border-light-tertiary/30 text-light-tertiary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-02': {
    ariaLabel: 'Proyecto 02: Flujo en Pomelli',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-ochre text-light-on-primary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 02 · Flujo en Pomelli (Papas Tatón)',
    rightBadgeText: 'PROYECTO 02',
    rightBadgeClass: 'border-ochre/50 text-ochre-ink',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-03': {
    ariaLabel: 'Proyecto 03: Presentación profesional',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-secondary text-light-on-secondary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 03 · Presentación profesional',
    rightBadgeText: 'PROYECTO 03',
    rightBadgeClass: 'border-light-secondary/35 text-light-secondary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-04': {
    ariaLabel: 'Proyecto 04: Agentes de diseño (TOSTA)',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-tertiary text-light-on-tertiary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 04 · Agentes de diseño (TOSTA)',
    rightBadgeText: 'PROYECTO 04',
    rightBadgeClass: 'border-light-tertiary/35 text-light-tertiary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-05': {
    ariaLabel: 'Proyecto 05: Pomelli + Stitch (Lilí Estancia)',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-primary text-light-on-primary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 05 · Pomelli + Stitch (Lilí Estancia)',
    rightBadgeText: 'PROYECTO 05',
    rightBadgeClass: 'border-light-primary/35 text-light-primary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-06': {
    ariaLabel: 'Proyecto 06: Presentaciones e infografías',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-secondary text-light-on-secondary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 06 · Presentaciones e infografías',
    rightBadgeText: 'PROYECTO 06',
    rightBadgeClass: 'border-light-secondary/35 text-light-secondary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-07': {
    ariaLabel: 'Proyecto 07: Creación e innovación (Rastro Rural)',
    badgeIcon: 'folder_open',
    badgeClass: 'rr-bg-forest text-light-on-primary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 07 · Creación e innovación (Rastro Rural)',
    rightBadgeText: 'PROYECTO 07',
    rightBadgeClass: 'rr-border-forest-soft rr-text-forest',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-08': {
    ariaLabel: 'Proyecto 08: Video Meta (Vértice)',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-tertiary text-light-on-tertiary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 08 · Video Meta (Vértice)',
    rightBadgeText: 'PROYECTO 08',
    rightBadgeClass: 'border-light-tertiary/35 text-light-tertiary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-09': {
    ariaLabel: 'Proyecto 09: NotebookLM + Flow (ASMR)',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-ochre text-light-on-primary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 09 · NotebookLM + Flow (ASMR)',
    rightBadgeText: 'PROYECTO 09',
    rightBadgeClass: 'border-ochre/45 text-ochre-dark',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-10': {
    ariaLabel: 'Proyecto 10: Prompts Gauntlet (La Esquina)',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-secondary text-light-on-secondary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 10 · Prompts Gauntlet (La Esquina)',
    rightBadgeText: 'PROYECTO 10',
    rightBadgeClass: 'border-light-secondary/35 text-light-secondary',
    backAriaLabel: 'Volver a Proyectos',
  },
  'project-11': {
    ariaLabel: 'Proyecto 11: Reparación de Skills (La Esquina)',
    badgeIcon: 'folder_open',
    badgeClass: 'bg-light-primary text-light-on-primary',
    titlePrefix: 'PROYECTOS',
    titleSuffix: '/ 11 · Reparación de Skills (La Esquina)',
    rightBadgeText: 'PROYECTO 11',
    rightBadgeClass: 'border-light-primary/35 text-light-primary',
    backAriaLabel: 'Volver a Proyectos',
  },
};

interface WindowFrameProps {
  route: Exclude<WindowRoute, 'escritorio'>;
  canGoBack: boolean;
  canGoForward: boolean;
  isMaximized: boolean;
  onBack: () => void;
  onForward: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  headerRightExtra?: React.ReactNode;
  customBodyWrapper?: boolean;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  route,
  canGoBack,
  canGoForward,
  isMaximized,
  onBack,
  onForward,
  onClose,
  onMinimize,
  onToggleMaximize,
  headerRightExtra,
  customBodyWrapper = false,
  children,
}) => {
  const cfg = CHROME_CONFIG[route];

  return (
    <main
      className={`flex-1 min-h-0 relative z-20 flex items-center justify-center ${
        isMaximized ? 'px-2 sm:px-gutter-sm py-gutter-xs' : 'px-3 sm:px-gutter-xl py-gutter-md'
      }`}
    >
      <section
        aria-label={cfg.ariaLabel}
        className={`w-full bg-light-surface rounded-md border border-light-outline-variant shadow-[0_24px_60px_-12px_rgba(31,28,15,0.22)] overflow-hidden flex flex-col transition-all duration-surface-enter ${
          isMaximized ? 'max-w-none h-full max-h-none' : 'max-w-[1140px] h-full max-h-[740px]'
        }`}
      >
        {/* Window Top Bar with Controls */}
        <div className="h-11 bg-light-surface-container-high border-b border-light-outline-variant px-3 sm:px-gutter-md flex items-center justify-between gap-gutter-md shrink-0">
          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
            {/* Window Controls */}
            <div className="flex items-center gap-gutter-sm shrink-0" role="group" aria-label="Controles de ventana">
              <button
                type="button"
                aria-label="Cerrar ventana"
                title="Cerrar ventana"
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-light-tertiary hover:opacity-80 transition-opacity duration-state-change"
              />
              <button
                type="button"
                aria-label="Minimizar ventana"
                title="Minimizar ventana"
                onClick={onMinimize}
                className="w-3 h-3 rounded-full bg-ochre hover:opacity-80 transition-opacity duration-state-change"
              />
              <button
                type="button"
                aria-label="Maximizar ventana"
                title={isMaximized ? 'Restaurar' : 'Maximizar'}
                onClick={onToggleMaximize}
                className="w-3 h-3 rounded-full bg-light-primary hover:opacity-80 transition-opacity duration-state-change"
              />
            </div>

            <span className="h-4 w-px bg-light-outline-variant shrink-0" aria-hidden="true" />

            {/* Navigation Arrows */}
            <div className="flex items-center gap-gutter-xs shrink-0">
              <button
                type="button"
                aria-label={cfg.backAriaLabel}
                title={cfg.backAriaLabel}
                onClick={onBack}
                disabled={!canGoBack && route === 'proyectos'}
                className={`inline-flex items-center justify-center ${
                  route === 'proyectos' ? 'w-7 h-7' : 'w-8 h-8'
                } rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant transition-colors duration-state-change ${
                  !canGoBack && route === 'proyectos'
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-light-surface-container-highest hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                aria-label="Adelante"
                title="Adelante"
                onClick={onForward}
                disabled={!canGoForward}
                className={`inline-flex items-center justify-center ${
                  route === 'proyectos' ? 'w-7 h-7' : 'w-8 h-8'
                } rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant transition-colors duration-state-change ${
                  !canGoForward
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-light-surface-container-highest hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            {/* Window Folder Badge & Title */}
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span
                className={`w-6 h-5 rounded-sm ${cfg.badgeClass} inline-flex items-center justify-center shrink-0`}
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  {cfg.badgeIcon}
                </span>
              </span>
              {route === 'proyectos' ? (
                <>
                  <h1 className="font-headline text-title-md text-light-on-surface shrink-0">
                    {cfg.titlePrefix}
                  </h1>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant hidden sm:inline truncate">
                    {cfg.titleSuffix}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-mono text-mono-xs uppercase text-light-on-surface shrink-0">
                    {cfg.titlePrefix}
                  </span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant hidden sm:inline truncate">
                    {cfg.titleSuffix}
                  </span>
                </>
              )}
            </div>
          </div>

          {headerRightExtra ? (
            headerRightExtra
          ) : cfg.rightBadgeText ? (
            <span
              className={`hidden sm:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border font-mono text-mono-xs shrink-0 ${cfg.rightBadgeClass}`}
            >
              {cfg.rightBadgeText}
            </span>
          ) : null}
        </div>

        {/* Scrollable Window Interior */}
        {customBodyWrapper ? (
          children
        ) : (
          <div className="flex-1 min-h-0 overflow-y-auto sur-scroll bg-light-surface-container-low px-4 sm:px-gutter-xl py-gutter-xl">
            {children}
          </div>
        )}
      </section>
    </main>
  );
};
