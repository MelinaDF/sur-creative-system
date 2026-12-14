import React from 'react';
import { PROJECTS_META } from '../../data/projects';
import { ProjectCategory, WindowRoute } from '../../types/sur';
import { ProjectFolderArt } from './ProjectFolderArt';

interface ProjectsExplorerViewProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: ProjectCategory;
  onCategoryChange: (cat: ProjectCategory) => void;
  viewMode: 'grid' | 'list';
  onNavigate: (route: WindowRoute) => void;
}

const CATEGORIES: { id: ProjectCategory; label: string; count: string }[] = [
  { id: 'all', label: 'Todos', count: '11' },
  { id: 'fotovideo', label: 'Foto & Video', count: '05' },
  { id: 'web', label: 'Web & Sistemas', count: '02' },
  { id: 'grafico', label: 'Identidad & Gráfico', count: '03' },
  { id: 'infografia', label: 'Infografías & IA', count: '01' },
];

export const ProjectsExplorerView: React.FC<ProjectsExplorerViewProps> = ({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  viewMode,
  onNavigate,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS_META.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      p.searchKeywords.includes(normalizedQuery) ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.subtitle.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const countLabel = `${String(filteredProjects.length).padStart(2, '0')} ${
    filteredProjects.length === 1 ? 'CARPETA' : 'CARPETAS'
  }`;

  return (
    <div className="flex flex-1 min-h-0 flex-col md:flex-row">
      {/* Navigation Sidebar */}
      <aside className="hidden md:flex w-56 shrink-0 bg-light-surface-container border-r border-light-outline-variant p-gutter-md flex-col justify-between gap-gutter-lg overflow-y-auto sur-scroll">
        <div className="flex flex-col gap-gutter-lg">
          {/* Locations */}
          <nav aria-label="Ubicaciones" className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant px-gutter-sm mb-gutter-xs">
              UBICACIONES
            </span>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
              className="flex items-center justify-between px-gutter-sm py-gutter-xs rounded bg-light-primary/15 text-light-primary border border-light-primary/30 text-left"
            >
              <span className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  folder
                </span>
                <span className="font-label text-label-sm">Proyectos</span>
              </span>
              <span className="font-mono text-mono-xs tabular-nums">11</span>
            </button>
            <button
              type="button"
              onClick={() => onCategoryChange('fotovideo')}
              className="flex items-center justify-between px-gutter-sm py-gutter-xs rounded text-light-on-surface-variant hover:bg-light-surface-container-highest hover:text-light-on-surface transition-colors duration-state-change text-left"
            >
              <span className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                  layers
                </span>
                <span className="font-body text-body-sm">Recursos</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('estudio')}
              className="flex items-center justify-between px-gutter-sm py-gutter-xs rounded text-light-on-surface-variant hover:bg-light-surface-container-highest hover:text-light-on-surface transition-colors duration-state-change text-left"
            >
              <span className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-ochre" aria-hidden="true">
                  description
                </span>
                <span className="font-body text-body-sm">Estudio</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ai-lab')}
              className="flex items-center justify-between px-gutter-sm py-gutter-xs rounded text-light-on-surface-variant hover:bg-light-surface-container-highest hover:text-light-on-surface transition-colors duration-state-change text-left"
            >
              <span className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                  neurology
                </span>
                <span className="font-body text-body-sm">IA Lab</span>
              </span>
            </button>
          </nav>

          {/* Categories Filter */}
          <div className="flex flex-col gap-gutter-xs" role="group" aria-label="Filtrar por categoría">
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant px-gutter-sm mb-gutter-xs">
              CATEGORÍAS
            </span>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`flex items-center justify-between px-gutter-sm py-gutter-xs rounded text-left transition-colors duration-state-change ${
                    isActive
                      ? 'bg-light-surface-container-highest text-light-on-surface font-semibold'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-highest hover:text-light-on-surface'
                  }`}
                >
                  <span className={isActive ? 'font-label text-label-sm' : 'font-body text-body-sm'}>
                    {cat.label}
                  </span>
                  <span className="font-mono text-mono-xs tabular-nums">{cat.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cartographic Footer Metadata */}
        <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-0.5">
          <span className="font-mono text-mono-xs text-light-on-surface-variant">
            01 / LLANURA PAMPEANA
          </span>
          <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
            36°37&apos; S · 64°17&apos; O
          </span>
        </div>
      </aside>

      {/* Mobile Compact Category Bar */}
      <div className="md:hidden bg-light-surface-container border-b border-light-outline-variant px-3 py-2 flex items-center gap-2 overflow-x-auto shrink-0">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onCategoryChange(cat.id)}
            className={`px-2.5 py-1 rounded text-body-sm whitespace-nowrap transition-colors ${
              activeCategory === cat.id
                ? 'bg-light-surface-container-highest text-light-on-surface font-semibold border border-light-outline-variant'
                : 'text-light-on-surface-variant'
            }`}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Main Area: Scrollable Visual Project Cards */}
      <div className="flex-1 min-h-0 bg-light-surface-container-low p-4 sm:p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto sur-scroll">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm shrink-0 gap-2 flex-wrap">
          <div className="flex items-baseline gap-gutter-md flex-wrap">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Archivo de Proyectos
            </h2>
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
              DISEÑO &amp; INTELIGENCIA ARTIFICIAL · 2024—2026
            </span>
          </div>
          <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
            {countLabel}
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-md border border-dashed border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-sm my-auto">
            <span className="material-symbols-outlined text-display-lg text-light-outline">
              folder_off
            </span>
            <p className="font-headline text-title-md text-light-on-surface">
              No se encontraron carpetas para &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('all');
              }}
              className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container text-label-sm text-light-on-surface hover:bg-light-surface-container-highest"
            >
              Mostrar todos los proyectos
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch pb-gutter-sm">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(project.id)}
                className="project-card group text-left rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full hover:border-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <div className="relative overflow-hidden border-b border-light-outline-variant bg-light-surface-container-high w-full">
                  <ProjectFolderArt projectId={project.id} title={project.title} />
                </div>
                <div className="p-gutter-sm px-gutter-md flex flex-col gap-gutter-xs flex-1">
                  <div className="flex items-baseline gap-gutter-sm">
                    <span className="font-mono text-mono-xs text-light-primary tabular-nums">
                      {project.number}
                    </span>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      {project.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {project.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-sm pb-gutter-sm">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(project.id)}
                className="group w-full text-left rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-sm px-gutter-md hover:border-light-primary transition-colors flex items-center justify-between gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span
                    className="w-10 h-8 rounded-sm flex items-center justify-center shrink-0 text-light-surface-bright font-mono text-mono-xs"
                    style={{ backgroundColor: project.folderBodyColor }}
                  >
                    {project.number}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <h3 className="font-headline text-title-md text-light-on-surface truncate">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-title-md text-light-on-surface-variant group-hover:text-light-primary shrink-0">
                  arrow_forward
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
