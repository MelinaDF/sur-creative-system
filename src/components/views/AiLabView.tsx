import React, { useState } from 'react';
import { AI_LAB_TOOLS } from '../../data/aiLabTools';
import { AiLabToolSpec, WindowRoute } from '../../types/sur';

interface AiLabViewProps {
  onNavigate: (route: WindowRoute) => void;
}

const renderToolIcon = (id: string): React.ReactNode => {
  switch (id) {
    case 'gemini':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="ailab-gemini-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#6B79E5" />
              <stop offset="100%" stopColor="#9B72CB" />
            </linearGradient>
          </defs>
          <path d="M18 3C18 11.284 11.284 18 3 18C11.284 18 18 24.716 18 33C18 24.716 24.716 18 33 18C24.716 18 18 11.284 18 3Z" fill="url(#ailab-gemini-grad)" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="#10A37F" />
          <path d="M23.6 15.2a4.3 4.3 0 0 0-.37-3.54 4.4 4.4 0 0 0-4.73-2.1 4.35 4.35 0 0 0-3.27-1.46 4.4 4.4 0 0 0-4.2 3.04 4.35 4.35 0 0 0-2.9 2.1 4.4 4.4 0 0 0 .54 5.16 4.3 4.3 0 0 0 .37 3.54 4.4 4.4 0 0 0 4.73 2.1 4.35 4.35 0 0 0 3.27 1.46 4.4 4.4 0 0 0 4.2-3.04 4.35 4.35 0 0 0 2.9-2.1 4.4 4.4 0 0 0-.54-5.16Z" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="18,14.6 20.9,16.3 20.9,19.7 18,21.4 15.1,19.7 15.1,16.3" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
        </svg>
      );
    case 'notebooklm':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M6 25C6 16.716 11.373 10 18 10C24.627 10 30 16.716 30 25" stroke="#1F1C0F" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 25C10 19.201 13.582 14.5 18 14.5C22.418 14.5 26 19.201 26 25" stroke="#1F1C0F" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 25C14 21.686 15.791 19 18 19C20.209 19 22 21.686 22 25" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'google-stitch':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="7" width="10" height="10" rx="2.5" fill="#4285F4" />
          <rect x="20" y="7" width="10" height="10" rx="2.5" fill="#34A853" />
          <rect x="6" y="19" width="10" height="10" rx="2.5" fill="#FBBC05" />
          <rect x="20" y="19" width="10" height="10" rx="2.5" fill="#EA4335" />
          <path d="M16 12H20M11 17V19M25 17V19M16 24H20" stroke="#1F1C0F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'google-ai-studio':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="5" y="7" width="26" height="22" rx="4" fill="#E8F0FE" stroke="#1A73E8" strokeWidth="1.8" />
          <path d="M18 11.5C18 15.09 15.09 18 11.5 18C15.09 18 18 20.91 18 24.5C18 20.91 20.91 18 24.5 18C20.91 18 18 15.09 18 11.5Z" fill="#1A73E8" />
        </svg>
      );
    case 'google-flow':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="ailab-flow-grad" x1="5" y1="9" x2="31" y2="27" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#34A853" />
              <stop offset="100%" stopColor="#FBBC05" />
            </linearGradient>
          </defs>
          <path d="M6 15C10 9 15 9 18 15C21 21 26 21 30 15" stroke="url(#ailab-flow-grad)" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M6 22C10 16 15 16 18 22C21 28 26 28 30 22" stroke="#1A73E8" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'meta-ai':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="ailab-meta-grad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C2FF" />
              <stop offset="50%" stopColor="#0082FB" />
              <stop offset="100%" stopColor="#7B4DFF" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="11.5" stroke="url(#ailab-meta-grad)" strokeWidth="4.2" />
        </svg>
      );
    case 'pomelli':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="7" fill="#E04F33" />
          <path d="M14 25V11H19.5C21.985 11 23.5 12.45 23.5 14.7C23.5 16.95 21.985 18.4 19.5 18.4H14" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22.5" cy="23.5" r="2" fill="#FBF3DE" />
        </svg>
      );
    case 'lovart':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="7" fill="#1F1C0F" />
          <path d="M18 24.5C18 24.5 11.5 20.1 11.5 15.4C11.5 13.4 13.1 11.8 15 11.8C16.3 11.8 17.4 12.5 18 13.6C18.6 12.5 19.7 11.8 21 11.8C22.9 11.8 24.5 13.4 24.5 15.4C24.5 20.1 18 24.5 18 24.5Z" fill="#FF6B57" />
        </svg>
      );
    case 'dee-vid-ai':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="7" width="24" height="22" rx="6" fill="#5B46F6" />
          <polygon points="15,13 24,18 15,23" fill="#FFFFFF" />
        </svg>
      );
    case 'google-flow-music':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="#E6F4EA" stroke="#1E8E3E" strokeWidth="1.8" />
          <path d="M16 22V13L23 11.5V20" stroke="#1E8E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14" cy="22.5" r="2.2" fill="#1E8E3E" />
          <circle cx="21" cy="20.5" r="2.2" fill="#1E8E3E" />
        </svg>
      );
    case 'gem-personalizada':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <polygon points="12,9 24,9 30,16 18,29 6,16" fill="#C5E6E9" stroke="#466366" strokeWidth="1.8" strokeLinejoin="round" />
          <polyline points="6,16 30,16" stroke="#466366" strokeWidth="1.4" />
          <polyline points="12,9 15,16 18,29 21,16 24,9" stroke="#466366" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'lightroom':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
          <text x="9.5" y="23.5" fill="#31A8FF" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="14.5" fontWeight="800" letterSpacing="-0.5">Lr</text>
        </svg>
      );
    case 'figma':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14.5 18a3.5 3.5 0 1 1 3.5-3.5v3.5h-3.5Z" fill="#A259FF" />
          <path d="M14.5 25a3.5 3.5 0 1 1 3.5-3.5V25h-3.5Z" fill="#0ACF83" />
          <path d="M18 11h3.5a3.5 3.5 0 1 1 0 7H18v-7Z" fill="#FF7262" />
          <path d="M11 11a3.5 3.5 0 0 1 3.5-3.5H18v7h-3.5A3.5 3.5 0 0 1 11 11Z" fill="#F24E1E" />
          <circle cx="21.5" cy="21.5" r="3.5" fill="#1ABCFE" />
        </svg>
      );
    case 'genially':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="7" fill="#4B39EF" />
          <path d="M23.5 17.5H18.5V20.5H21.2C20.7 22.1 19.3 23 17.6 23C15.1 23 13.3 21.1 13.3 18.5C13.3 15.9 15.1 14 17.6 14C19.1 14 20.3 14.6 21 15.6L23.2 13.6C21.9 12 19.9 11 17.5 11C13.4 11 10.2 14.3 10.2 18.5C10.2 22.7 13.4 26 17.5 26C21.8 26 24.5 22.9 24.5 18.6C24.5 18.2 24.4 17.8 23.5 17.5Z" fill="#FFFFFF" />
          <circle cx="24" cy="11.5" r="2" fill="#FF3B6B" />
        </svg>
      );
    case 'react':
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#20232A" />
          <circle cx="18" cy="18" r="2.2" fill="#61DAFB" />
          <ellipse cx="18" cy="18" rx="10.5" ry="4.2" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="18" cy="18" rx="10.5" ry="4.2" transform="rotate(60 18 18)" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="18" cy="18" rx="10.5" ry="4.2" transform="rotate(120 18 18)" stroke="#61DAFB" strokeWidth="1.3" />
        </svg>
      );
    case 'typescript':
    default:
      return (
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="5" fill="#3178C6" />
          <text x="14.5" y="27.5" fill="#FFFFFF" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="13" fontWeight="800" letterSpacing="-0.4">TS</text>
        </svg>
      );
  }
};

export const AiLabView: React.FC<AiLabViewProps> = ({ onNavigate }) => {
  const [selectedTool, setSelectedTool] = useState<AiLabToolSpec | null>(null);

  const iaTools = AI_LAB_TOOLS.filter((t) => t.section === 'ia');
  const otherTools = AI_LAB_TOOLS.filter((t) => t.section === 'otras');

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* Compact Header */}
      <header className="pb-gutter-md border-b border-light-secondary/35 flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-5 h-0.5 bg-light-secondary inline-block" aria-hidden="true" />
            <span className="font-mono text-mono-xs uppercase text-light-secondary">
              SUR / AI LAB
            </span>
          </div>
          <h1 className="font-display text-headline-lg text-light-on-surface tracking-tight">
            AI LAB
          </h1>
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Seleccioná una aplicación para explorar su ficha técnica.
        </p>
      </header>

      {/* Selected App Technical Sheet (Interactive Ficha Técnica) */}
      {selectedTool && (
        <article
          aria-label={`Ficha técnica de ${selectedTool.name}`}
          className="rounded-md border border-light-secondary bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md shadow-sm"
        >
          <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <span className="w-12 h-12 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center shrink-0">
                {renderToolIcon(selectedTool.id)}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-mono-xs uppercase text-light-secondary">
                  FICHA TÉCNICA · {selectedTool.section === 'ia' ? 'INTELIGENCIA ARTIFICIAL' : 'HERRAMIENTA DEL PROCESO'}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {selectedTool.name}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTool(null)}
              aria-label="Cerrar ficha técnica"
              className="w-7 h-7 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-title-md">close</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-7 flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
                FUNCIÓN EN EL SISTEMA
              </span>
              <p className="font-title text-title-md text-light-on-surface">
                {selectedTool.role}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {selectedTool.description}
              </p>
            </div>
            <div className="md:col-span-5 flex flex-col gap-gutter-xs border-t md:border-t-0 md:border-l border-light-outline-variant pt-gutter-sm md:pt-0 md:pl-gutter-md">
              <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">
                APLICADA EN PROYECTOS
              </span>
              <div className="flex flex-wrap gap-gutter-xs mt-1">
                {selectedTool.usedInProjects.map((proj) => (
                  <button
                    key={proj.route}
                    type="button"
                    onClick={() => onNavigate(proj.route)}
                    className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-sm border border-light-secondary/35 bg-light-surface-container-low text-light-secondary font-mono text-mono-xs hover:bg-light-secondary hover:text-light-on-secondary transition-colors"
                  >
                    <span>{proj.label}</span>
                    <span className="material-symbols-outlined text-body-sm">arrow_outward</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </article>
      )}

      {/* 1. INTELIGENCIA ARTIFICIAL (12 aplicaciones) */}
      <section aria-labelledby="ia-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 id="ia-heading" className="font-mono text-mono-xs uppercase text-light-secondary">
            INTELIGENCIA ARTIFICIAL
          </h2>
          <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
            12
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-gutter-md gap-y-gutter-lg">
          {iaTools.map((tool) => {
            const isSelected = selectedTool?.id === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedTool(isSelected ? null : tool)}
                className={`group flex flex-col items-center gap-gutter-sm p-gutter-sm rounded-md transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                  isSelected
                    ? 'bg-light-surface-container ring-1 ring-light-secondary'
                    : 'hover:bg-light-surface-container'
                }`}
              >
                <span className="w-16 h-16 rounded-md bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-secondary group-hover:-translate-y-0.5 transition-all duration-state-change shadow-sm flex items-center justify-center">
                  {renderToolIcon(tool.id)}
                </span>
                <span className="font-body text-body-sm text-light-on-surface text-center leading-tight">
                  {tool.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. OTRAS HERRAMIENTAS DEL PROCESO (5 aplicaciones) */}
      <section
        aria-labelledby="otras-heading"
        className="pt-gutter-lg border-t border-light-secondary/35 flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2 id="otras-heading" className="font-mono text-mono-xs uppercase text-light-secondary">
            OTRAS HERRAMIENTAS DEL PROCESO
          </h2>
          <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">
            05
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-gutter-md gap-y-gutter-lg">
          {otherTools.map((tool) => {
            const isSelected = selectedTool?.id === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedTool(isSelected ? null : tool)}
                className={`group flex flex-col items-center gap-gutter-sm p-gutter-sm rounded-md transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                  isSelected
                    ? 'bg-light-surface-container ring-1 ring-light-secondary'
                    : 'hover:bg-light-surface-container'
                }`}
              >
                <span className="w-16 h-16 rounded-md bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-secondary group-hover:-translate-y-0.5 transition-all duration-state-change shadow-sm flex items-center justify-center">
                  {renderToolIcon(tool.id)}
                </span>
                <span className="font-body text-body-sm text-light-on-surface text-center leading-tight">
                  {tool.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
