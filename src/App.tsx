import { useCallback, useEffect, useRef, useState } from 'react';
import { DockBar } from './components/os/DockBar';
import { HeaderBar } from './components/os/HeaderBar';
import { PampeanBackdrop } from './components/os/PampeanBackdrop';
import { OfflineIndicator } from './components/os/PWAControls';
import {
  ConnectionsModal,
  MediaModal,
  PreferencesModal,
  QuickTerminalModal,
  TrashModal,
} from './components/os/SystemOverlays';
import { WindowFrame } from './components/os/WindowFrame';
import { AiLabView } from './components/views/AiLabView';
import { DesktopView } from './components/views/DesktopView';
import { EstudioView } from './components/views/EstudioView';
import { ProjectsExplorerView } from './components/views/ProjectsExplorerView';
import { Project01LightroomGemini } from './components/views/projects/Project01LightroomGemini';
import { Project02Pomelli } from './components/views/projects/Project02Pomelli';
import { Project03Presentacion } from './components/views/projects/Project03Presentacion';
import { Project04Tosta } from './components/views/projects/Project04Tosta';
import { Project05LiliEstancia } from './components/views/projects/Project05LiliEstancia';
import { Project06Infografias } from './components/views/projects/Project06Infografias';
import { Project07RastroRural } from './components/views/projects/Project07RastroRural';
import { Project08VideoMeta } from './components/views/projects/Project08VideoMeta';
import { Project09NotebookFlow } from './components/views/projects/Project09NotebookFlow';
import { Project10PromptsGauntlet } from './components/views/projects/Project10PromptsGauntlet';
import { Project11ReparacionSkills } from './components/views/projects/Project11ReparacionSkills';
import { MediaModalState, ProjectCategory, WindowRoute } from './types/sur';

export default function App() {
  const [navState, setNavState] = useState<{ history: WindowRoute[]; index: number }>({
    history: ['escritorio'],
    index: 0,
  });
  const [minimizedRoutes, setMinimizedRoutes] = useState<WindowRoute[]>([]);
  const [isMaximized, setIsMaximized] = useState(false);
  const [showCoordinates, setShowCoordinates] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [activeMedia, setActiveMedia] = useState<MediaModalState | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [connectionsOpen, setConnectionsOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [trashOpen, setTrashOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeRoute = navState.history[navState.index];
  const canGoForward = navState.index < navState.history.length - 1;
  const canGoBack = navState.index > 0 || activeRoute !== 'proyectos';

  const navigate = useCallback((nextRoute: WindowRoute) => {
    setMinimizedRoutes((prev) => prev.filter((r) => r !== nextRoute));
    setNavState((prev) => {
      const current = prev.history[prev.index];
      if (current === nextRoute) return prev;
      const sliced = prev.history.slice(0, prev.index + 1);
      const updated = [...sliced, nextRoute];
      return { history: updated, index: updated.length - 1 };
    });
  }, []);

  const handleBack = useCallback(() => {
    if (navState.index > 0) {
      setNavState((prev) => ({
        ...prev,
        index: Math.max(0, prev.index - 1),
      }));
      return;
    }
    if (activeRoute.startsWith('project-')) {
      navigate('proyectos');
    } else if (activeRoute !== 'escritorio') {
      navigate('escritorio');
    }
  }, [activeRoute, navState.index, navigate]);

  const handleForward = useCallback(() => {
    setNavState((prev) => ({
      ...prev,
      index: Math.min(prev.history.length - 1, prev.index + 1),
    }));
  }, []);

  const handleMinimizeWindow = useCallback(() => {
    if (activeRoute === 'escritorio') return;
    setMinimizedRoutes((prev) => (prev.includes(activeRoute) ? prev : [...prev, activeRoute]));
    navigate('escritorio');
  }, [activeRoute, navigate]);

  const handleCloseWindow = useCallback(() => {
    if (activeRoute === 'escritorio') return;
    navigate('escritorio');
  }, [activeRoute, navigate]);

  const handleOpenGalleryFilter = useCallback(() => {
    setActiveCategory('fotovideo');
    setSearchQuery('');
    navigate('proyectos');
  }, [navigate]);

  const handleFocusSearch = useCallback(() => {
    navigate('proyectos');
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);
  }, [navigate]);

  const handleResetWorkspace = useCallback(() => {
    setShowCoordinates(true);
    setIsMaximized(false);
    setMinimizedRoutes([]);
    setSearchQuery('');
    setActiveCategory('all');
    setViewMode('grid');
    setNavState({ history: ['escritorio'], index: 0 });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeMedia) {
        setActiveMedia(null);
      } else if (terminalOpen) {
        setTerminalOpen(false);
      } else if (connectionsOpen) {
        setConnectionsOpen(false);
      } else if (preferencesOpen) {
        setPreferencesOpen(false);
      } else if (trashOpen) {
        setTrashOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMedia, connectionsOpen, preferencesOpen, terminalOpen, trashOpen]);

  const dockProps = {
    activeRoute,
    minimizedCount: minimizedRoutes.length,
    onNavigate: navigate,
    onOpenGalleryFilter: handleOpenGalleryFilter,
    onOpenTerminal: () => setTerminalOpen(true),
    onOpenConnections: () => setConnectionsOpen(true),
    onOpenPreferences: () => setPreferencesOpen(true),
    onOpenTrash: () => setTrashOpen(true),
  };

  const renderWindowContent = (route: Exclude<WindowRoute, 'escritorio'>) => {
    switch (route) {
      case 'proyectos':
        return (
          <ProjectsExplorerView
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            viewMode={viewMode}
            onNavigate={navigate}
          />
        );
      case 'estudio':
        return <EstudioView onOpenMedia={setActiveMedia} />;
      case 'ai-lab':
        return <AiLabView onNavigate={navigate} />;
      case 'project-01':
        return <Project01LightroomGemini onOpenMedia={setActiveMedia} />;
      case 'project-02':
        return <Project02Pomelli onOpenMedia={setActiveMedia} />;
      case 'project-03':
        return <Project03Presentacion onOpenMedia={setActiveMedia} />;
      case 'project-04':
        return <Project04Tosta onOpenMedia={setActiveMedia} />;
      case 'project-05':
        return <Project05LiliEstancia onOpenMedia={setActiveMedia} />;
      case 'project-06':
        return <Project06Infografias onOpenMedia={setActiveMedia} />;
      case 'project-07':
        return <Project07RastroRural onOpenMedia={setActiveMedia} />;
      case 'project-08':
        return <Project08VideoMeta onOpenMedia={setActiveMedia} />;
      case 'project-09':
        return <Project09NotebookFlow onOpenMedia={setActiveMedia} />;
      case 'project-10':
        return <Project10PromptsGauntlet onOpenMedia={setActiveMedia} />;
      case 'project-11':
        return <Project11ReparacionSkills onOpenMedia={setActiveMedia} />;
    }
  };

  const projectsHeaderControls = (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-sm border border-light-outline-variant bg-light-surface-container-lowest focus-within:border-light-primary transition-colors duration-state-change"
      >
        <span
          className="material-symbols-outlined text-title-md text-light-on-surface-variant"
          aria-hidden="true"
        >
          search
        </span>
        <input
          ref={searchInputRef}
          id="project-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Buscar proyectos"
          placeholder="Buscar proyecto..."
          className="bg-transparent border-0 p-0 text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none w-24 sm:w-36"
        />
      </form>

      <div className="inline-flex items-center rounded-sm border border-light-outline-variant bg-light-surface-container-low p-0.5">
        <button
          type="button"
          onClick={() => setViewMode('grid')}
          aria-label="Vista en cuadrícula"
          aria-pressed={viewMode === 'grid'}
          className={`inline-flex items-center justify-center w-6 h-6 rounded-sm transition-colors ${
            viewMode === 'grid'
              ? 'bg-light-surface-container-highest text-light-on-surface'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            grid_view
          </span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode('list')}
          aria-label="Vista en lista"
          aria-pressed={viewMode === 'list'}
          className={`inline-flex items-center justify-center w-6 h-6 rounded-sm transition-colors ${
            viewMode === 'list'
              ? 'bg-light-surface-container-highest text-light-on-surface'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            view_list
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col relative bg-light-background text-light-on-background">
      <HeaderBar
        variant={activeRoute === 'escritorio' ? 'desktop' : 'window'}
        activeRoute={activeRoute}
        isMaximized={isMaximized}
        onNavigate={navigate}
        onFocusSearch={handleFocusSearch}
        onToggleMaximize={() => setIsMaximized((m) => !m)}
        onMinimizeWindow={handleMinimizeWindow}
        onCloseWindow={handleCloseWindow}
      />

      {activeRoute === 'escritorio' ? (
        <DesktopView
          onNavigate={navigate}
          showCoordinates={showCoordinates}
          dock={<DockBar variant="desktop" {...dockProps} />}
        />
      ) : (
        <>
          <PampeanBackdrop onNavigate={navigate} showCoordinates={showCoordinates} />
          <WindowFrame
            route={activeRoute}
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            isMaximized={isMaximized}
            onBack={handleBack}
            onForward={handleForward}
            onClose={handleCloseWindow}
            onMinimize={handleMinimizeWindow}
            onToggleMaximize={() => setIsMaximized((m) => !m)}
            headerRightExtra={activeRoute === 'proyectos' ? projectsHeaderControls : undefined}
            customBodyWrapper={activeRoute === 'proyectos'}
          >
            {renderWindowContent(activeRoute)}
          </WindowFrame>
          <DockBar variant="window" {...dockProps} />
        </>
      )}

      <MediaModal media={activeMedia} onClose={() => setActiveMedia(null)} />
      <QuickTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigate={navigate}
      />
      <ConnectionsModal
        isOpen={connectionsOpen}
        onClose={() => setConnectionsOpen(false)}
        onNavigate={navigate}
      />
      <PreferencesModal
        isOpen={preferencesOpen}
        showCoordinates={showCoordinates}
        isMaximized={isMaximized}
        onToggleCoordinates={() => setShowCoordinates((c) => !c)}
        onToggleMaximize={() => setIsMaximized((m) => !m)}
        onResetWorkspace={handleResetWorkspace}
        onClose={() => setPreferencesOpen(false)}
      />
      <TrashModal
        isOpen={trashOpen}
        minimizedRoutes={minimizedRoutes}
        onRestoreRoute={navigate}
        onClearMinimized={() => setMinimizedRoutes([])}
        onClose={() => setTrashOpen(false)}
      />
      <OfflineIndicator />
    </div>
  );
}
