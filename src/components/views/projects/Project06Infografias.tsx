import React from 'react';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project06Props {
  onOpenMedia: (media: MediaModalState) => void;
}

export const Project06Infografias: React.FC<Project06Props> = ({ onOpenMedia }) => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 2. Encabezado editorial con diagrama nodal minimalista */}
      <header className="pb-gutter-lg border-b border-light-secondary/35 flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs uppercase text-light-secondary">
            SUR / Proyectos / Presentaciones e infografías
          </span>
          <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
            Presentaciones e infografías
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Diseño de información y exploración visual con inteligencia artificial · Proyecto 06
          </p>
        </div>

        <div className="flex items-center gap-gutter-md rounded-md border border-light-secondary/30 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start md:self-end" aria-hidden="true">
          <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="24" x2="24" y2="12" stroke="#466366" strokeWidth="1.3" />
            <line x1="24" y1="12" x2="36" y2="24" stroke="#466366" strokeWidth="1.3" />
            <line x1="12" y1="24" x2="24" y2="36" stroke="#466366" strokeWidth="1.3" />
            <line x1="24" y1="36" x2="36" y2="24" stroke="#466366" strokeWidth="1.3" />
            <line x1="12" y1="24" x2="36" y2="24" stroke="#466366" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="24" cy="12" r="3" fill="#466366" />
            <circle cx="12" cy="24" r="3" fill="#FBF3DE" stroke="#466366" strokeWidth="1.4" />
            <circle cx="36" cy="24" r="3" fill="#FBF3DE" stroke="#466366" strokeWidth="1.4" />
            <circle cx="24" cy="36" r="3" fill="#466366" />
          </svg>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-light-secondary">DISEÑO DE INFORMACIÓN</span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">11 PIEZAS · 2 ACTIVIDADES</span>
          </div>
        </div>
      </header>

      {/* 3. PRIMERA ACTIVIDAD — 01 / Exploración isométrica (2 espacios en paralelo) */}
      <section aria-labelledby="actividad-1-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">ACTIVIDAD 01 · COMPARATIVA DIRECTA</span>
            <h2 id="actividad-1-heading" className="font-headline text-headline-lg text-light-on-surface">
              01 / Exploración isométrica
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Desarrollo de una infografía isométrica a partir de una misma consigna, utilizando dos herramientas de inteligencia artificial para explorar sus posibilidades de representación visual.
            </p>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums shrink-0">02 PRODUCCIONES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {[
            {
              slot: 'infografia-act1-gemini',
              tool: 'GEMINI',
              num: '01 / 02',
              url: assetUrl('assets/aistudio/Gemini_ff63de94.jpg'),
              alt: 'Infografía isométrica técnica de cafetera espresso generada con Gemini',
              description: 'Infografía técnica isométrica de cafetera espresso con despiece, flujo hidráulico y cotas generada con Gemini.',
            },
            {
              slot: 'infografia-act1-google-flow',
              tool: 'GOOGLE FLOW',
              num: '02 / 02',
              url: assetUrl('assets/aistudio/Google_Flow_1b980b9c.jpg'),
              alt: 'Infografía isométrica técnica de máquina de espresso profesional generada con Google Flow',
              description: 'Infografía técnica isométrica de máquina de espresso profesional con análisis técnico y despiece generada con Google Flow.',
            },
          ].map((item) => (
            <figure
              key={item.slot}
              data-genially-slot={item.slot}
              className="rounded-md border border-light-secondary/35 bg-light-surface-container-lowest overflow-hidden flex flex-col"
            >
              <div className="px-gutter-md py-gutter-sm bg-light-surface-bright border-b border-light-outline-variant flex items-center justify-between">
                <span className="font-mono text-mono-xs uppercase text-light-secondary">{item.tool}</span>
                <span className="font-mono text-mono-xs text-light-on-surface-variant tabular-nums">{item.num}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    aspect: '16:9',
                    imageUrl: item.url,
                    title: `Infografía isométrica · ${item.tool}`,
                    subtitle: 'ACTIVIDAD 01 · COMPARATIVA DIRECTA',
                    description: item.description,
                    caption: `${item.num} · ${item.tool} — Exploración isométrica`,
                  })
                }
                className="w-full aspect-[16/9] bg-white border-b border-light-secondary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                aria-label={`Ver infografía isométrica ${item.tool}`}
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-surface-enter"
                />
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-title-md">zoom_in</span>
                </span>
              </button>
              <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                <span className="font-mono text-mono-xs text-light-on-surface-variant">INFOGRAFÍA ISOMÉTRICA</span>
                <span className="font-mono text-mono-xs text-light-secondary">{item.tool}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 4. SEPARACIÓN ENTRE ACTIVIDADES */}
      <hr className="border-0 border-t border-light-outline-variant/80 w-full" />

      {/* 5. SEGUNDA ACTIVIDAD — 02 / Sistemas de representación */}
      <section aria-labelledby="actividad-2-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-xs uppercase text-light-secondary">ACTIVIDAD 02 · TIPOLOGÍAS DE INFOGRAFÍA</span>
            <h2 id="actividad-2-heading" className="font-headline text-headline-lg text-light-on-surface">
              02 / Sistemas de representación
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Exploración de diferentes estructuras de organización y comunicación de información, desarrollando las mismas tipologías mediante distintas herramientas de inteligencia artificial para observar sus posibilidades de representación.
            </p>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-secondary tabular-nums shrink-0">04 TIPOLOGÍAS</span>
        </div>

        {/* A. COMPARATIVA */}
        <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-mono-xs text-light-secondary">A.</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">COMPARATIVA</h3>
            </div>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">CHATGPT · GEMINI</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {[
              {
                slot: 'infografia-comparativa-chatgpt',
                tool: 'CHATGPT',
                url: assetUrl('assets/aistudio/01_Infograf_a_comparativa_Chat_gpt_f614f787.png'),
                alt: 'Infografía comparativa Braco Alemán vs Spaniel Bretón generada con ChatGPT',
                description: 'Infografía comparativa "Corazón Leal: Braco Alemán vs Spaniel Bretón" desarrollada en ChatGPT.',
              },
              {
                slot: 'infografia-comparativa-gemini',
                tool: 'GEMINI',
                url: assetUrl('assets/aistudio/02_Infograf_a_comparativa_Gemini_bbcd54c9.png'),
                alt: 'Infografía comparativa de perros de muestra generada con Gemini',
                description: 'Infografía comparativa "Corazón Leal: Braco Alemán vs Spaniel Bretón" desarrollada en Gemini.',
              },
            ].map((item) => (
              <figure
                key={item.slot}
                data-genially-slot={item.slot}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: '9:16',
                      imageUrl: item.url,
                      title: `Infografía comparativa · ${item.tool}`,
                      subtitle: 'ACTIVIDAD 02 · TIPOLOGÍA A',
                      description: item.description,
                      caption: `Comparativa · ${item.tool}`,
                    })
                  }
                  className="w-full aspect-[3/4] bg-white border-b border-light-secondary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  aria-label={`Ver infografía comparativa ${item.tool}`}
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-secondary">{item.tool}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">COMPARATIVA</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* B. EDUCACIONAL */}
        <article className="rounded-md border border-light-secondary/30 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b border-light-secondary/25 pb-gutter-sm">
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-mono-xs text-light-secondary">B.</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">EDUCACIONAL</h3>
            </div>
            <span className="font-mono text-mono-xs text-light-secondary">CHATGPT · GEMINI</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {[
              {
                slot: 'infografia-educacional-chatgpt',
                tool: 'CHATGPT',
                url: assetUrl('assets/aistudio/03_Infograf_a_educacional_Chat_gpt_6dab4b8f.png'),
                alt: 'Infografía educacional sobre Tango generada con ChatGPT',
                description: 'Infografía educacional "Tango: Pasión, cultura y movimiento" desarrollada en ChatGPT.',
              },
              {
                slot: 'infografia-educacional-gemini',
                tool: 'GEMINI',
                url: assetUrl('assets/aistudio/04_Infograf_a_educacional_Gemini_93741f1d.png'),
                alt: 'Infografía educacional sobre Tango generada con Gemini',
                description: 'Infografía educacional "Tango: Anatomía, movimientos clave y cultura" desarrollada en Gemini.',
              },
            ].map((item) => (
              <figure
                key={item.slot}
                data-genially-slot={item.slot}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: '9:16',
                      imageUrl: item.url,
                      title: `Infografía educacional · ${item.tool}`,
                      subtitle: 'ACTIVIDAD 02 · TIPOLOGÍA B',
                      description: item.description,
                      caption: `Educacional · ${item.tool}`,
                    })
                  }
                  className="w-full aspect-[3/4] bg-white border-b border-light-secondary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  aria-label={`Ver infografía educacional ${item.tool}`}
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-secondary">{item.tool}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">EDUCACIONAL</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* C. ISOMÉTRICA */}
        <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-mono-xs text-light-secondary">C.</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">ISOMÉTRICA</h3>
            </div>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">CHATGPT · GEMINI</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {[
              {
                slot: 'infografia-isometrica-chatgpt',
                tool: 'CHATGPT',
                url: assetUrl('assets/aistudio/05_Infograf_a_isom_trica_Chat_gpt_86e717e2.png'),
                alt: 'Infografía isométrica de máquina cosechadora generada con ChatGPT',
                description: 'Representación técnica isométrica de máquina cosechadora desarrollada en ChatGPT.',
              },
              {
                slot: 'infografia-isometrica-gemini',
                tool: 'GEMINI',
                url: assetUrl('assets/aistudio/06_Infograf_a_isom_trica_Gemini_ba8fc8c2.png'),
                alt: 'Infografía isométrica de anatomía técnica de cosechadora generada con Gemini',
                description: 'Representación técnica isométrica de cosechadora de alto rendimiento desarrollada en Gemini.',
              },
            ].map((item) => (
              <figure
                key={item.slot}
                data-genially-slot={item.slot}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: '16:9',
                      imageUrl: item.url,
                      title: `Infografía isométrica · ${item.tool}`,
                      subtitle: 'ACTIVIDAD 02 · TIPOLOGÍA C',
                      description: item.description,
                      caption: `Isométrica · ${item.tool}`,
                    })
                  }
                  className="w-full aspect-[16/9] bg-white border-b border-light-secondary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  aria-label={`Ver infografía isométrica ${item.tool}`}
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-secondary">{item.tool}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">ISOMÉTRICA</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* D. MAPA MENTAL */}
        <article className="rounded-md border border-light-secondary/40 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm border-b border-light-secondary/25 pb-gutter-sm">
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-mono-xs text-light-secondary">D.</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">MAPA MENTAL</h3>
            </div>

            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border border-light-secondary/30 font-mono text-mono-xs text-light-secondary">NOTEBOOKLM</span>
              <span className="material-symbols-outlined text-body-sm text-light-secondary" aria-hidden="true">arrow_forward</span>
              <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border border-light-secondary/30 font-mono text-mono-xs text-light-secondary">CHATGPT</span>
              <span className="material-symbols-outlined text-body-sm text-light-secondary" aria-hidden="true">arrow_forward</span>
              <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-secondary text-light-on-secondary font-mono text-mono-xs">GEMINI</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {[
              {
                slot: 'infografia-mapa-notebooklm',
                stage: 'ETAPA 01',
                tool: 'NOTEBOOKLM',
                icon: 'arrow_forward',
                border: 'border-light-outline-variant',
                headerBg: 'bg-light-surface-container-low border-light-outline-variant',
                url: assetUrl('assets/aistudio/07_Mapa_mental_NotebookLM_06224552.png'),
                alt: 'Mapa mental estructurado sobre Mafalda generado en NotebookLM',
                description: 'Mapa mental inicial estructurado en NotebookLM sobre Mafalda, el humor y el proceso creativo de Quino.',
                thumbClass: 'object-contain group-hover:scale-[1.02]',
              },
              {
                slot: 'infografia-mapa-chatgpt',
                stage: 'ETAPA 02',
                tool: 'CHATGPT',
                icon: 'arrow_forward',
                border: 'border-light-outline-variant',
                headerBg: 'bg-light-surface-container-low border-light-outline-variant',
                url: assetUrl('assets/aistudio/08_Mapa_mental_2_Chat_gpt_5269a920.JPG'),
                alt: 'Mapa mental ilustrado sobre Mafalda generado en ChatGPT',
                description: 'Interpretación gráfica ilustrada del mapa mental de Mafalda desarrollada en ChatGPT.',
                thumbClass: 'object-cover object-center scale-[1.28] group-hover:scale-[1.32]',
              },
              {
                slot: 'infografia-mapa-gemini',
                stage: 'ETAPA 03',
                tool: 'GEMINI',
                icon: 'check',
                border: 'border-light-secondary/45',
                headerBg: 'bg-light-secondary/10 border-light-secondary/20',
                url: assetUrl('assets/aistudio/09_Mapa_mental_2_Gemini_9de8e45e.JPG'),
                alt: 'Mapa mental ilustrado sobre Mafalda y el proceso creativo de Quino generado en Gemini',
                description: 'Versión ilustrada y detallada del mapa mental de Mafalda y Quino desarrollada en Gemini.',
                thumbClass: 'object-cover object-center scale-[1.28] group-hover:scale-[1.32]',
              },
            ].map((item) => (
              <figure
                key={item.slot}
                data-genially-slot={item.slot}
                className={`rounded border ${item.border} bg-light-surface-container-lowest overflow-hidden flex flex-col`}
              >
                <div className={`px-gutter-md py-gutter-xs ${item.headerBg} border-b flex items-center justify-between`}>
                  <span className="font-mono text-mono-xs text-light-secondary tabular-nums">{item.stage}</span>
                  <span className="material-symbols-outlined text-body-sm text-light-secondary" aria-hidden="true">{item.icon}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: '16:9',
                      imageUrl: item.url,
                      title: `Mapa mental · ${item.tool}`,
                      subtitle: `ACTIVIDAD 02 · ${item.stage}`,
                      description: item.description,
                      caption: `${item.stage} · ${item.tool} — Mapa mental`,
                    })
                  }
                  className="w-full aspect-[4/3] bg-white border-b border-light-secondary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary"
                  aria-label={`Ver mapa mental ${item.tool}`}
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    className={`w-full h-full ${item.thumbClass} transition-transform duration-surface-enter`}
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-secondary">{item.tool}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">MAPA MENTAL</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>
      </section>

      {/* 7. Herramientas utilizadas */}
      <section aria-labelledby="herramientas-heading" className="flex flex-col gap-gutter-sm pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
          <h2 id="herramientas-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">04 HERRAMIENTAS</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {[
            { name: 'ChatGPT', icon: 'chat' },
            { name: 'Google Flow', icon: 'account_tree' },
            { name: 'Gemini', icon: 'auto_awesome' },
            { name: 'NotebookLM', icon: 'menu_book' },
          ].map((tool) => (
            <article key={tool.name} className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm flex items-center gap-gutter-sm h-full">
              <div className="w-8 h-8 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">{tool.icon}</span>
              </div>
              <h3 className="font-headline text-title-md text-light-on-surface">{tool.name}</h3>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
