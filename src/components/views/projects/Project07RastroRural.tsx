import React from 'react';
import { useOnlineStatus } from '../../../hooks/usePWAInstall';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project07Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const SKETCH_IMG = assetUrl('assets/aistudio/0_e1d585f5.jpeg');

const STITCH_SCREENS = [
  {
    num: '01',
    url: assetUrl('assets/aistudio/1_9fc591f2.png'),
    alt: 'Pantalla 01 del prototipo Stitch: acceso para productor RENSPA o veterinario y modo offline',
    title: 'Pantalla 01 · Acceso y Modo Offline',
    description: 'Pantalla de inicio de sesión con acceso por RENSPA o matrícula veterinaria, escaneo de caravana y soporte offline.',
  },
  {
    num: '02',
    url: assetUrl('assets/aistudio/2_8c5e822e.png'),
    alt: 'Pantalla 02 del prototipo Stitch: Agenda de Campo y libreta sanitaria SENASA',
    title: 'Pantalla 02 · Agenda de Campo',
    description: 'Calendario ganadero semanal con controles próximos, vacunaciones, tactos y sincronización con SENASA.',
  },
  {
    num: '03',
    url: assetUrl('assets/aistudio/3_2c20d738.png'),
    alt: 'Pantalla 03 del prototipo Stitch: directorio de animales por especie y caravana',
    title: 'Pantalla 03 · Directorio de Animales',
    description: 'Listado de rodeo general con búsqueda por caravana o chip, filtros por especie y estado sanitario.',
  },
];

const CODE_CAPTURE_IMG = assetUrl('assets/aistudio/4_a809f475.PNG');
const PROTOTYPE_VIDEO = assetUrl('assets/aistudio/5_4855aac9.mp4');
const PROTOTYPE_URL =
  'https://aistudio.google.com/apps/e169ce89-1332-4258-959e-268b4eaca6c4?showAssistant=true&showPreview=true&fullscreenApplet=true';

export const Project07RastroRural: React.FC<Project07Props> = ({ onOpenMedia }) => {
  const isOnline = useOnlineStatus();
  const openPrototypeModal = () => {
    onOpenMedia({
      type: 'image',
      aspect: '16:9',
      imageUrl: CODE_CAPTURE_IMG,
      title: 'Rastro Rural — Prototipo funcional',
      subtitle: 'GOOGLE AI STUDIO · REACT + TYPESCRIPT',
      description:
        'Aplicación digital destinada a productores rurales y veterinarios de Argentina para gestión de fichas individuales, lotes, controles sanitarios y sincronización sin conexión.',
      caption: 'Captura de la aplicación funcional desarrollada en Google AI Studio',
    });
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 2. Encabezado + Frase destacada del concepto de marca */}
      <header className="pb-gutter-lg border-b rr-border-forest-soft flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase rr-text-forest">
              SUR / Proyectos / Creación e innovación
            </span>
            <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
              RASTRO RURAL
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Gestión y seguimiento de animales de campo · Proyecto 07
            </p>
          </div>

          <div className="flex items-center gap-gutter-md rounded-md border rr-border-forest-soft bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start md:self-end" aria-hidden="true">
            <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="18" stroke="#315B48" strokeWidth="1.3" strokeDasharray="3 2.5" />
              <path d="M12 31 C18 27, 29 27, 36 31" stroke="#9A7658" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="19" cy="19" r="3" fill="#315B48" />
              <circle cx="29" cy="19" r="3" fill="#8DB8C6" />
              <path d="M19 19 L24 24 L29 19" stroke="#315B48" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="24" cy="24" r="2.2" fill="#9A7658" />
            </svg>
            <div className="flex flex-col">
              <span className="font-mono text-mono-xs rr-text-forest">PRODUCTO DIGITAL</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">TRAZABILIDAD DE CAMPO</span>
            </div>
          </div>
        </div>

        {/* Frase destacada del concepto de marca */}
        <div className="rounded-md rr-bg-forest text-light-on-primary px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <p className="font-headline text-headline-md text-light-on-primary text-pretty">
            “Cada animal tiene una historia. Rastro Rural te ayuda a llevar su seguimiento.”
          </p>
          <span className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm rr-bg-sky text-light-on-surface font-mono text-mono-xs shrink-0">
            CONCEPTO
          </span>
        </div>
      </header>

      {/* 3. Problemática & 4. Objetivo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        <section aria-labelledby="problematica-heading" className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <span className="font-mono text-mono-xs uppercase rr-text-forest">01 · PROBLEMÁTICA</span>
          <h2 id="problematica-heading" className="font-headline text-headline-md text-light-on-surface">
            Problemática
          </h2>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            En los establecimientos rurales, la información sobre los animales suele encontrarse distribuida entre libretas, planillas y distintos registros. Esto puede dificultar el seguimiento de su identificación, estado sanitario, tratamientos y antecedentes.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Se identifica la necesidad de una herramienta digital que centralice estos datos y facilite el trabajo conjunto entre productores rurales y veterinarios.
          </p>
        </section>

        <section aria-labelledby="objetivo-heading" className="lg:col-span-5 rounded-md border rr-border-forest-soft rr-bg-natural p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase rr-text-forest">02 · OBJETIVO</span>
            <h2 id="objetivo-heading" className="font-headline text-headline-md text-light-on-surface">
              Objetivo
            </h2>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Desarrollar una aplicación que permita gestionar y realizar el seguimiento de caballos, vacas y ovejas, organizando la información mediante fichas individuales y grupos o lotes.
            </p>
          </div>

          <div className="pt-gutter-sm border-t rr-border-earth flex flex-wrap items-center gap-gutter-xs">
            <span className="px-gutter-sm py-gutter-xs rounded-sm rr-bg-sky text-light-on-surface font-mono text-mono-xs">CABALLOS</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm rr-bg-sky text-light-on-surface font-mono text-mono-xs">VACAS</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm rr-bg-sky text-light-on-surface font-mono text-mono-xs">OVEJAS</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant font-mono text-mono-xs">
              FICHAS &amp; LOTES
            </span>
          </div>
        </section>
      </div>

      {/* 5. Concepto e identidad visual & 6. Propuesta de solución */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        <section aria-labelledby="identidad-heading" className="lg:col-span-6 rounded-md border rr-border-earth bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase rr-text-forest">03 · CONCEPTO E IDENTIDAD VISUAL</span>
            <h2 id="identidad-heading" className="font-headline text-headline-md text-light-on-surface">
              Concepto e identidad visual
            </h2>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Rastro Rural propone un espacio digital donde cada animal y cada grupo puedan tener un registro organizado de su información y evolución sanitaria. La identidad visual se inspira en el entorno rural, combinando elementos de la naturaleza con recursos gráficos propios de la tecnología y la organización de datos.
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              La metáfora conceptual es la de un registro que deja huella: cada control, observación o tratamiento forma parte de la historia del animal y permite mantener un seguimiento a lo largo del tiempo.
            </p>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm flex-wrap">
            <span className="font-mono text-mono-xs text-light-on-surface-variant">PALETA DE MARCA</span>
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-xs text-light-on-surface-variant">
                <span className="w-3 h-3 rounded-sm rr-swatch-forest border border-light-outline-variant" />
                Bosque
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-xs text-light-on-surface-variant">
                <span className="w-3 h-3 rounded-sm rr-swatch-sky border border-light-outline-variant" />
                Celeste
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-xs text-light-on-surface-variant">
                <span className="w-3 h-3 rounded-sm rr-swatch-earth border border-light-outline-variant" />
                Tierra
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-xs text-light-on-surface-variant">
                <span className="w-3 h-3 rounded-sm rr-swatch-natural border border-light-outline-variant" />
                Natural
              </span>
            </div>
          </div>
        </section>

        <section aria-labelledby="solucion-heading" className="lg:col-span-6 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs uppercase rr-text-forest">04 · PROPUESTA DE SOLUCIÓN</span>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm rr-bg-sky text-light-on-surface font-mono text-mono-xs">
                MODO SIN CONEXIÓN
              </span>
            </div>
            <h2 id="solucion-heading" className="font-headline text-headline-md text-light-on-surface">
              Propuesta de solución
            </h2>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Rastro Rural propone una plataforma digital destinada a productores rurales y veterinarios de Argentina. Permite centralizar registros, consultar antecedentes sanitarios, organizar controles y tratamientos y compartir información entre los responsables del cuidado animal.
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              La aplicación contempla el trabajo en zonas rurales con conectividad limitada mediante un modo sin conexión y posterior sincronización de datos.
            </p>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
            <span className="font-mono text-mono-xs text-light-on-surface-variant">PRODUCTORES Y VETERINARIOS · ARGENTINA</span>
            <span className="material-symbols-outlined text-title-md rr-text-forest" aria-hidden="true">sync</span>
          </div>
        </section>
      </div>

      {/* 7. Proceso de diseño y desarrollo */}
      <section aria-labelledby="proceso-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm border-b rr-border-forest-soft pb-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase rr-text-forest">EVOLUCIÓN DEL PRODUCTO</span>
            <h2 id="proceso-heading" className="font-headline text-headline-lg text-light-on-surface">
              Proceso de diseño y desarrollo
            </h2>
          </div>
          <div className="flex items-center gap-gutter-xs flex-wrap">
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-xs rr-text-forest">01 BOCETO</span>
            <span className="material-symbols-outlined text-body-sm rr-text-forest" aria-hidden="true">arrow_forward</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-xs rr-text-forest">02 STITCH</span>
            <span className="material-symbols-outlined text-body-sm rr-text-forest" aria-hidden="true">arrow_forward</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm rr-bg-forest text-light-on-primary font-mono text-mono-xs">03 CÓDIGO REAL</span>
          </div>
        </div>

        {/* 01. BOCETADO Y ESTRUCTURA */}
        <article className="rounded-md border rr-border-earth bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <span className="font-mono text-mono-xs uppercase rr-text-forest">01. BOCETADO Y ESTRUCTURA</span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                A partir de un boceto realizado a mano alzada, se definió la estructura inicial y la organización de las pantallas.
              </p>
            </div>
            <span className="font-mono text-mono-xs uppercase rr-text-earth shrink-0">BOCETO ORIGINAL</span>
          </div>

          <figure data-genially-slot="rastro-boceto-original" className="rounded-md border border-light-outline-variant bg-white overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() =>
                onOpenMedia({
                  type: 'image',
                  aspect: '16:9',
                  imageUrl: SKETCH_IMG,
                  title: 'Fotografía del boceto original',
                  subtitle: 'RASTRO RURAL · MANO ALZADA',
                  description: 'Boceto inicial realizado a mano alzada definiendo arquitectura de información, fichas y lotes de animales.',
                  caption: 'Boceto original en papel — Rastro Rural',
                })
              }
              className="w-full aspect-[16/10] bg-white border-b rr-border-earth relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              aria-label="Ver fotografía del boceto original"
            >
              <img
                src={SKETCH_IMG}
                alt="Boceto original a mano alzada de pantallas de Rastro Rural"
                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-surface-enter"
              />
              <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
              <span className="font-mono text-mono-xs rr-text-forest">FOTOGRAFÍA DEL BOCETO ORIGINAL</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">MANO ALZADA</span>
            </figcaption>
          </figure>
        </article>

        {/* 02. PROTOTIPADO EN STITCH */}
        <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <span className="font-mono text-mono-xs uppercase rr-text-forest">02. PROTOTIPADO EN STITCH</span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Se desarrolló el prototipo de la aplicación, definiendo su arquitectura de información, navegación, componentes visuales y funcionalidades principales.
              </p>
            </div>
            <span className="font-mono text-mono-xs uppercase rr-text-forest shrink-0">GALERÍA DE PANTALLAS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {STITCH_SCREENS.map((screen) => (
              <figure
                key={screen.num}
                data-genially-slot={`rastro-stitch-${screen.num}`}
                className="rounded border border-light-outline-variant rr-bg-natural-soft overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: '9:16',
                      imageUrl: screen.url,
                      title: screen.title,
                      subtitle: 'RASTRO RURAL · GOOGLE STITCH',
                      description: screen.description,
                      caption: `${screen.title} — Prototipo completo en Google Stitch`,
                    })
                  }
                  className="w-full aspect-[4/5] border-b rr-border-forest-soft relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                  aria-label={`Ver pantalla ${screen.num} del prototipo Stitch`}
                >
                  <img
                    src={screen.url}
                    alt={screen.alt}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs rr-text-forest tabular-nums">PANTALLA {screen.num}</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">PROTOTIPO STITCH</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* 03. TRANSFORMACIÓN A CÓDIGO REAL */}
        <article className="rounded-md border rr-border-forest rr-bg-natural p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b rr-border-forest-soft pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-xs uppercase rr-text-forest">03. TRANSFORMACIÓN A CÓDIGO REAL</span>
                <span className="px-gutter-sm py-gutter-xs rounded-sm rr-bg-sky text-light-on-surface font-mono text-mono-xs">REACT + TYPESCRIPT</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                El prototipo se trasladó a Google AI Studio, utilizando Gemini para convertir la propuesta visual en una aplicación funcional basada en React y TypeScript.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0 self-start md:self-center">
              <a
                href={PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-genially-url="true"
                title="Enlace externo · Requiere conexión a internet"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded rr-bg-forest text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>
                <span>Explorar prototipo funcional</span>
              </a>
              <span className="inline-flex items-center gap-1 font-mono text-mono-xs text-light-on-surface-variant">
                <span className="material-symbols-outlined text-[13px]!" aria-hidden="true">
                  {isOnline ? 'language' : 'wifi_off'}
                </span>
                <span>
                  {isOnline
                    ? 'Enlace externo · Requiere conexión a internet'
                    : 'Enlace externo · Requiere conexión (sin internet)'}
                </span>
              </span>
            </div>
          </div>

          <figure data-genially-slot="rastro-codigo-captura" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={openPrototypeModal}
              className="w-full block border-b rr-border-forest-soft relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              aria-label="Ver captura del desarrollo en Google AI Studio"
            >
              <img
                src={CODE_CAPTURE_IMG}
                alt="Captura de la aplicación Rastro Rural desarrollada en Google AI Studio"
                className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-surface-enter"
              />
              <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-title-md">zoom_in</span>
              </span>
            </button>
            <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
              <span className="font-mono text-mono-xs rr-text-forest">CAPTURA DEL DESARROLLO</span>
              <span className="font-mono text-mono-xs text-light-on-surface-variant">GOOGLE AI STUDIO · GEMINI</span>
            </figcaption>
          </figure>

          <div className="pt-gutter-sm border-t rr-border-forest-soft flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs uppercase rr-text-forest">PROTOTIPO FUNCIONAL</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Exploración del prototipo funcional
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Recorrido por las principales pantallas y funcionalidades de Rastro Rural.
                </p>
              </div>
              <span className="font-mono text-mono-xs uppercase rr-text-forest shrink-0">VIDEO DEMO</span>
            </div>

            <div
              data-genially-slot="rastro-prototipo-video"
              className="relative w-full rounded-md border rr-border-forest bg-light-inverse-surface overflow-hidden flex flex-col shadow-md"
            >
              <video
                src={PROTOTYPE_VIDEO}
                controls
                playsInline
                preload="metadata"
                aria-label="Exploración del prototipo funcional de Rastro Rural"
                className="w-full aspect-video bg-black object-contain block"
              />
              <div className="px-gutter-md py-gutter-sm border-t rr-border-forest-soft flex items-center justify-between gap-gutter-md bg-light-inverse-surface">
                <span className="font-headline text-title-md text-light-inverse-on-surface">
                  Exploración del prototipo funcional
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'video',
                      aspect: '16:9',
                      videoUrl: PROTOTYPE_VIDEO,
                      title: 'Exploración del prototipo funcional',
                      subtitle: 'RASTRO RURAL · VIDEO DEMO',
                      description: 'Recorrido por las principales pantallas, fichas individuales, lotes y sincronización de Rastro Rural.',
                      caption: 'Video demo — Rastro Rural · Formato 16:9',
                    })
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-mono-xs uppercase text-light-inverse-primary hover:opacity-80 transition-opacity shrink-0"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">open_in_full</span>
                  <span>Ampliar</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 9. Resultado final: Rastro Rural / Aplicación digital */}
      <section aria-labelledby="resultado-final-heading" className="rounded-md border rr-border-forest bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b rr-border-forest-soft pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs uppercase rr-text-forest">RESULTADO FINAL · DE BOCETO A PRODUCTO FUNCIONAL</span>
            <h2 id="resultado-final-heading" className="font-headline text-headline-lg text-light-on-surface">
              Rastro Rural / Aplicación digital
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0 self-start md:self-end">
            <a
              href={PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-genially-url="true"
              title="Enlace externo · Requiere conexión a internet"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded border rr-border-forest bg-light-surface-container-lowest rr-text-forest font-label text-label-sm hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md rr-text-forest" aria-hidden="true">launch</span>
              <span>Explorar prototipo funcional</span>
            </a>
            <span className="inline-flex items-center gap-1 font-mono text-mono-xs text-light-on-surface-variant">
              <span className="material-symbols-outlined text-[13px]!" aria-hidden="true">
                {isOnline ? 'language' : 'wifi_off'}
              </span>
              <span>
                {isOnline
                  ? 'Enlace externo · Requiere conexión a internet'
                  : 'Enlace externo · Requiere conexión (sin internet)'}
              </span>
            </span>
          </div>
        </div>

        <figure data-genially-slot="rastro-app-final" className="rounded-md border border-light-outline-variant rr-bg-natural-soft overflow-hidden flex flex-col">
          <div className="h-8 bg-light-surface-container-high border-b border-light-outline-variant px-gutter-md flex items-center justify-between">
            <div className="flex items-center gap-gutter-xs" aria-hidden="true">
              <span className="w-2 h-2 rounded-full rr-swatch-forest" />
              <span className="w-2 h-2 rounded-full rr-swatch-sky" />
              <span className="w-2 h-2 rounded-full rr-swatch-earth" />
            </div>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">RASTRO RURAL · APLICACIÓN DIGITAL</span>
            <span className="font-mono text-mono-xs rr-text-forest">LIVE</span>
          </div>
          <button
            type="button"
            onClick={openPrototypeModal}
            className="w-full block border-b rr-border-forest-soft relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            aria-label="Ver captura representativa de la aplicación terminada"
          >
            <img
              src={CODE_CAPTURE_IMG}
              alt="Vista general de la aplicación Rastro Rural terminada"
              className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-surface-enter"
            />
            <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-title-md">zoom_in</span>
            </span>
          </button>
          <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
            <span className="font-mono text-mono-xs rr-text-forest">CAPTURA REPRESENTATIVA DE LA APLICACIÓN TERMINADA</span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">GOOGLE AI STUDIO</span>
          </figcaption>
        </figure>
      </section>

      {/* 8. Herramientas utilizadas */}
      <section aria-labelledby="herramientas-heading" className="flex flex-col gap-gutter-sm pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
          <h2 id="herramientas-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">04 HERRAMIENTAS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-9 h-9 rounded rr-bg-forest text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">design_services</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Google Stitch</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Diseño de interfaz y prototipado.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-9 h-9 rounded rr-bg-forest text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">terminal</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Google AI Studio</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Transformación a código real.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-9 h-9 rounded rr-bg-sky text-light-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Gemini</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Asistencia en el desarrollo de componentes funcionales.
              </p>
            </div>
          </article>

          <article className="rounded-md border rr-border-earth bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-9 h-9 rounded rr-bg-forest text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">code_blocks</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">React y TypeScript</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Tecnologías utilizadas para la implementación.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
