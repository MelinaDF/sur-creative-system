import React from 'react';
import { useOnlineStatus } from '../../../hooks/usePWAInstall';
import { MediaModalState } from '../../../types/sur';
import { assetUrl } from '../../../utils/assetUrl';

interface Project05Props {
  onOpenMedia: (media: MediaModalState) => void;
}

const LIGHTROOM_PHOTOS = [
  {
    num: '01',
    url: assetUrl('assets/aistudio/01_2fc8593f.jpeg'),
    alt: 'Fotografía original de mate en el campo con animales de granja',
    title: 'Fotografía original editada (01 / 02)',
    description: 'Toma original en exteriores de Lilí Estancia previo al ajuste cromático y de exposición en Adobe Lightroom.',
  },
  {
    num: '02',
    url: assetUrl('assets/aistudio/02_ab7da3df.jpeg'),
    alt: 'Fotografía editada en Lightroom de mate en el campo con animales de granja',
    title: 'Fotografía original editada (02 / 02)',
    description: 'Versión revelada en Adobe Lightroom realzando tonos naturales, textura y luminosidad del campo.',
  },
];

const POMELLI_PHOTOS = [
  {
    num: '01',
    url: assetUrl('assets/aistudio/WhatsApp_Image_2026-12-13_at_00.58.00__1__36b418ec.jpeg'),
    aspect: '9:16' as const,
    objectPosClass: 'object-[50%_65%]',
    alt: 'Mate sostenido sobre mesa de madera rústica con casco de estancia de fondo',
    title: 'Sesión Pomelli · 01 / 03',
    description: 'Escena de mate frente a la casona de campo preservando la estética natural de Lilí Estancia.',
  },
  {
    num: '02',
    url: assetUrl('assets/aistudio/WhatsApp_Image_2026-12-13_at_00.58.00_8e9368ba.jpeg'),
    aspect: '9:16' as const,
    objectPosClass: 'object-[50%_55%]',
    alt: 'Mate sobre madera cálida con hojas de eucalipto, naranjas secas y panal de miel',
    title: 'Sesión Pomelli · 02 / 03',
    description: 'Composición de producto con mate, eucalipto y elementos botánicos bajo dirección de arte en Pomelli.',
  },
  {
    num: '03',
    url: assetUrl('assets/aistudio/WhatsApp_Image_2026-12-13_at_00.58.01_b2bc96f6.jpeg'),
    aspect: '3:4' as const,
    objectPosClass: 'object-bottom',
    alt: 'Mate sostenido en exteriores al atardecer con patos, gallinas y perro en el campo',
    title: 'Sesión Pomelli · 03 / 03',
    description: 'Escena al aire libre con luz cálida de atardecer, mate y animales de granja de Lilí Estancia.',
  },
];

const LOVART_PHOTOS = [
  {
    num: '01',
    span: 'md:col-span-7',
    bg: 'bg-light-surface-bright',
    url: assetUrl('assets/aistudio/03_d6ee073b.jpeg'),
    alt: 'Mujer cuidando flores Santa Rita en la galería de Lilí Estancia',
    title: 'Serie Lovart · 01 / 05',
    description: 'Escena de marca "Lilí y sus santa ritas" frente a la galería de la estancia.',
  },
  {
    num: '02',
    span: 'md:col-span-5',
    bg: 'bg-light-surface-container',
    url: assetUrl('assets/aistudio/04_8719f891.jpeg'),
    alt: 'Familia y amigos compartiendo mate bajo la galería de arcos de la estancia',
    title: 'Serie Lovart · 02 / 05',
    description: 'Encuentro compartiendo mates bajo los arcos del casco tradicional.',
  },
  {
    num: '03',
    span: '',
    bg: 'bg-light-surface-container',
    url: assetUrl('assets/aistudio/05_ed09b5ef.jpeg'),
    alt: 'Patos en la laguna, gallinas y perro descansando bajo un árbol al atardecer',
    title: 'Serie Lovart · 03 / 05',
    description: 'Fauna de campo, laguna y arboleda al caer la tarde en la estancia.',
  },
  {
    num: '04',
    span: '',
    bg: 'bg-light-surface-bright',
    url: assetUrl('assets/aistudio/06_c6b82b88.jpeg'),
    alt: 'Camino de tierra rodeado de campos y álamos rumbo al casco de Lilí Estancia',
    title: 'Serie Lovart · 04 / 05',
    description: 'Camino de acceso rural hacia la casona principal entre pastizales y cielo rosado.',
  },
  {
    num: '05',
    span: '',
    bg: 'bg-light-surface-container',
    url: assetUrl('assets/aistudio/07_0e848bd3.jpeg'),
    alt: 'Placa visual Santa Rita Desde 1890 con flores magenta y fachada de fondo',
    title: 'Serie Lovart · 05 / 05',
    description: 'Pieza gráfica editorial "Santa Rita — Un legado que florece generación tras generación".',
  },
];

const WEB_CAPTURE_IMG = assetUrl('assets/aistudio/5A_1221f15d.jpeg');
const WEB_TOUR_VIDEO = assetUrl('assets/aistudio/Recorrido_visual_df9c0b9a.mp4');
const LILI_WEBSITE_URL = 'https://labs.google.com/u/0/pomelli/website/b9QDAlX1BEOejmSsHIwkdZ';

export const Project05LiliEstancia: React.FC<Project05Props> = ({ onOpenMedia }) => {
  const isOnline = useOnlineStatus();
  const openSitePreview = () => {
    onOpenMedia({
      type: 'image',
      aspect: '16:9',
      imageUrl: WEB_CAPTURE_IMG,
      title: 'Lilí Estancia — Sitio Web',
      subtitle: 'LILIESTANCIA.COM · GOOGLE STITCH',
      description:
        'Sitio web desarrollado en Google Stitch trasladando el isologotipo, la flor Santa Rita, los tonos naturales y la fotografía rural a una experiencia digital completa.',
      caption: 'Captura del sitio web — Lilí Estancia (Google Stitch)',
    });
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
      {/* 2. Encabezado editorial con emblema botánico Santa Rita & paisaje rural */}
      <header className="pb-gutter-lg border-b border-light-primary/35 flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs uppercase text-light-primary">
            SUR / Proyectos / Pomelli y Stitch
          </span>
          <h1 className="font-display text-display-lg text-light-on-surface tracking-tight">
            Lilí Estancia
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Identidad visual, dirección de arte y diseño web · Proyecto 05
          </p>
        </div>

        {/* Detalle gráfico sutil: flor Santa Rita (3 brácteas geométricas) + horizonte rural */}
        <div className="flex items-center gap-gutter-md rounded-md border border-light-primary/30 bg-light-surface-container-lowest px-gutter-md py-gutter-sm self-start md:self-end" aria-hidden="true">
          <svg className="w-11 h-11" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 36 C16 32, 32 32, 42 36" stroke="#4F6234" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M24 34 V21" stroke="#4F6234" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M24 22 C19 16, 15 11, 20 8 C23 6, 25 11, 24 22 Z" stroke="#4F6234" strokeWidth="1.4" strokeLinejoin="round" fill="#FBF3DE" />
            <path d="M24 22 C17 21, 11 19, 12 14 C13 10, 18 14, 24 22 Z" stroke="#677B4B" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M24 22 C31 21, 37 19, 36 14 C35 10, 30 14, 24 22 Z" stroke="#677B4B" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="24" cy="19" r="1.5" fill="#98412F" />
          </svg>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-light-primary">TURISMO RURAL</span>
            <span className="font-mono text-mono-xs text-light-on-surface-variant">SANTA RITA &amp; CAMPO</span>
          </div>
        </div>
      </header>

      {/* 3. Problemática, 4. Contexto, 5. Objetivo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md items-stretch">
        <section aria-labelledby="problematica-heading" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <span className="font-mono text-mono-xs uppercase text-light-primary">01 · PROBLEMÁTICA</span>
          <h2 id="problematica-heading" className="font-headline text-headline-md text-light-on-surface">
            Problemática
          </h2>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            Lilí Estancia necesita desarrollar una identidad visual que represente fielmente sus valores y le permita diferenciarse dentro de un mercado con una oferta creciente de espacios recreativos rurales.
          </p>
        </section>

        <section aria-labelledby="contexto-heading" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <span className="font-mono text-mono-xs uppercase text-light-primary">02 · CONTEXTO</span>
          <h2 id="contexto-heading" className="font-headline text-headline-md text-light-on-surface">
            Contexto
          </h2>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            El proyecto se desarrolla en un contexto donde el turismo de cercanía y las experiencias al aire libre adquieren mayor relevancia. La propuesta está dirigida a familias, parejas y grupos de amigos que buscan disfrutar de un día de campo, en contacto con la naturaleza, los animales y la gastronomía casera.
          </p>
        </section>

        <section aria-labelledby="objetivo-heading" className="rounded-md border border-light-primary/35 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-sm h-full">
          <span className="font-mono text-mono-xs uppercase text-light-primary">03 · OBJETIVO</span>
          <h2 id="objetivo-heading" className="font-headline text-headline-md text-light-on-surface">
            Objetivo
          </h2>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            Desarrollar una identidad visual sólida, coherente y memorable que permita posicionar a Lilí Estancia como una propuesta auténtica dentro del turismo rural.
          </p>
        </section>
      </div>

      {/* 6. Concepto de marca & 7. Propuesta de solución */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        <section aria-labelledby="concepto-heading" className="lg:col-span-5 rounded-md border border-light-primary/35 bg-light-surface-container p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-primary">04 · CONCEPTO DE MARCA</span>
            <h2 id="concepto-heading" className="font-headline text-headline-md text-light-on-surface">
              Concepto de marca
            </h2>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              La identidad reúne tres pilares fundamentales: la historia de Lilí como inspiración del proyecto, la flor Santa Rita como símbolo identitario y la experiencia de compartir el campo con familiares y amigos.
            </p>
          </div>
          <div className="pt-gutter-sm border-t border-light-primary/25 grid grid-cols-3 gap-gutter-xs">
            <span className="font-mono text-mono-xs text-light-primary">HISTORIA DE LILÍ</span>
            <span className="font-mono text-mono-xs text-light-primary">FLOR SANTA RITA</span>
            <span className="font-mono text-mono-xs text-light-primary">CAMPO COMPARTIDO</span>
          </div>
        </section>

        <section aria-labelledby="solucion-heading" className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-xs uppercase text-light-primary">05 · PROPUESTA DE SOLUCIÓN</span>
            <h2 id="solucion-heading" className="font-headline text-headline-md text-light-on-surface">
              Propuesta de solución
            </h2>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              Desarrollar un sistema de identidad visual integral compuesto por un isologotipo inspirado en la firma de Lilí y la flor Santa Rita, acompañado por una paleta cromática de tonos naturales, una tipografía elegante y un estilo fotográfico basado en paisajes, animales y momentos cotidianos del campo.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-variant">ISOLOGOTIPO</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-variant">TONOS NATURALES</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-variant">TIPOGRAFÍA ELEGANTE</span>
            <span className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-variant">FOTOGRAFÍA RURAL</span>
          </div>
        </section>
      </div>

      {/* 8. Proceso de trabajo (4 etapas diferenciadas) */}
      <section aria-labelledby="proceso-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex items-baseline justify-between border-b border-light-primary/35 pb-gutter-sm">
          <h2 id="proceso-heading" className="font-headline text-headline-lg text-light-on-surface">
            Proceso de trabajo
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-primary">04 ETAPAS</span>
        </div>

        {/* ETAPA 01: EDICIÓN FOTOGRÁFICA — LIGHTROOM */}
        <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-primary">01. EDICIÓN FOTOGRÁFICA — LIGHTROOM</span>
              <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                Se editaron dos fotografías para establecer una base visual coherente con la identidad y el estilo de comunicación de Lilí Estancia.
              </p>
            </div>
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums shrink-0">02 FOTOGRAFÍAS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {LIGHTROOM_PHOTOS.map((photo) => (
              <figure
                key={photo.num}
                data-genially-slot={`lili-lightroom-${photo.num}`}
                className="rounded border border-light-outline-variant bg-light-surface-bright overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: '3:4',
                      imageUrl: photo.url,
                      title: photo.title,
                      subtitle: 'LILÍ ESTANCIA · LIGHTROOM',
                      description: photo.description,
                      caption: `${photo.title} — Edición fotográfica en Adobe Lightroom`,
                    })
                  }
                  className="w-full aspect-[4/3] border-b border-light-primary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                  aria-label={`Ver fotografía editada ${photo.num}`}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-bottom group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-primary tabular-nums">{photo.num} / 02</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">FOTOGRAFÍA ORIGINAL EDITADA</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* ETAPA 02: DIRECCIÓN DE ARTE — POMELLI */}
        <article className="rounded-md border border-light-primary/30 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm border-b border-light-primary/25 pb-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-primary">02. DIRECCIÓN DE ARTE — POMELLI</span>
              <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                Se utilizó la identidad visual y el estilo fotográfico definido como referencia para generar una sesión de fotografías que mantuviera la coherencia estética de la marca.
              </p>
            </div>
            <span className="font-mono text-mono-xs uppercase text-light-primary tabular-nums shrink-0">03 IMÁGENES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {POMELLI_PHOTOS.map((photo) => (
              <figure
                key={photo.num}
                data-genially-slot={`lili-pomelli-${photo.num}`}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'image',
                      aspect: photo.aspect,
                      imageUrl: photo.url,
                      title: photo.title,
                      subtitle: 'LILÍ ESTANCIA · DIRECCIÓN DE ARTE',
                      description: photo.description,
                      caption: `${photo.title} — Dirección de arte en Pomelli`,
                    })
                  }
                  className="w-full aspect-square bg-light-surface-container border-b border-light-primary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                  aria-label={`Ver sesión Pomelli ${photo.num}`}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className={`w-full h-full object-cover ${photo.objectPosClass} group-hover:scale-[1.02] transition-transform duration-surface-enter`}
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-title-md">zoom_in</span>
                  </span>
                </button>
                <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                  <span className="font-mono text-mono-xs text-light-primary tabular-nums">{photo.num} / 03</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-variant">SESIÓN POMELLI</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* ETAPA 03: PRODUCCIÓN VISUAL — LOVART */}
        <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-primary">03. PRODUCCIÓN VISUAL — LOVART</span>
              <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                Se desarrolló una serie de imágenes destinadas a construir una pieza audiovisual, manteniendo el universo visual y conceptual de Lilí Estancia.
              </p>
            </div>
            <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant tabular-nums shrink-0">05 IMÁGENES</span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {/* Fila superior: 7 + 5 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
              {LOVART_PHOTOS.slice(0, 2).map((item) => (
                <figure
                  key={item.num}
                  data-genially-slot={`lili-lovart-${item.num}`}
                  className={`${item.span} rounded border border-light-outline-variant ${item.bg} overflow-hidden flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        type: 'image',
                        aspect: '16:9',
                        imageUrl: item.url,
                        title: item.title,
                        subtitle: 'LILÍ ESTANCIA · PRODUCCIÓN VISUAL',
                        description: item.description,
                        caption: `${item.title} — Producción visual en Lovart`,
                      })
                    }
                    className="h-[220px] md:h-[250px] border-b border-light-primary/35 relative overflow-hidden w-full group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                    aria-label={`Ver serie Lovart ${item.num}`}
                  >
                    <img
                      src={item.url}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-title-md">zoom_in</span>
                    </span>
                  </button>
                  <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                    <span className="font-mono text-mono-xs text-light-primary tabular-nums">{item.num} / 05</span>
                    <span className="font-mono text-mono-xs text-light-on-surface-variant">SERIE LOVART</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Fila inferior: 4 + 4 + 4 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              {LOVART_PHOTOS.slice(2).map((item) => (
                <figure
                  key={item.num}
                  data-genially-slot={`lili-lovart-${item.num}`}
                  className={`rounded border border-light-outline-variant ${item.bg} overflow-hidden flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        type: 'image',
                        aspect: '16:9',
                        imageUrl: item.url,
                        title: item.title,
                        subtitle: 'LILÍ ESTANCIA · PRODUCCIÓN VISUAL',
                        description: item.description,
                        caption: `${item.title} — Producción visual en Lovart`,
                      })
                    }
                    className="w-full aspect-[16/9] border-b border-light-primary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                    aria-label={`Ver serie Lovart ${item.num}`}
                  >
                    <img
                      src={item.url}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-surface-enter"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-title-md">zoom_in</span>
                    </span>
                  </button>
                  <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                    <span className="font-mono text-mono-xs text-light-primary tabular-nums">{item.num} / 05</span>
                    <span className="font-mono text-mono-xs text-light-on-surface-variant">SERIE LOVART</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </article>

        {/* ETAPA 04: DISEÑO WEB — STITCH & 9. Resultado final: Experiencia digital */}
        <section aria-labelledby="experiencia-digital-heading" className="rounded-md border border-light-primary/45 bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-primary/30 pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs uppercase text-light-primary">04. DISEÑO WEB — STITCH · RESULTADO FINAL</span>
              <h2 id="experiencia-digital-heading" className="font-headline text-headline-lg text-light-on-surface">
                Experiencia digital
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                Se desarrolló el sitio web de Lilí Estancia, trasladando la identidad visual a una experiencia digital que comunica la propuesta, sus valores y la experiencia de visitar el establecimiento.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0 self-start md:self-end">
              <a
                href={LILI_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-genially-url="true"
                title="Enlace externo · Requiere conexión a internet"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>
                <span>Explorar sitio web</span>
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

          <div className="flex flex-col gap-gutter-md">
            {/* Espacio 1: Vista previa del sitio web */}
            <figure data-genially-slot="lili-web-captura" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
              <div className="h-8 bg-light-surface-container-high border-b border-light-outline-variant px-gutter-md flex items-center justify-between">
                <div className="flex items-center gap-gutter-xs" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-light-outline-variant" />
                  <span className="w-2 h-2 rounded-full bg-light-outline-variant" />
                  <span className="w-2 h-2 rounded-full bg-light-outline-variant" />
                </div>
                <span className="font-mono text-mono-xs text-light-on-surface-variant">LILIESTANCIA.COM</span>
                <span className="font-mono text-mono-xs text-light-primary">WEB</span>
              </div>
              <button
                type="button"
                onClick={openSitePreview}
                className="w-full block bg-light-surface-container-low border-b border-light-primary/35 relative overflow-hidden group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                aria-label="Abrir vista previa de captura del sitio web"
              >
                <img
                  src={WEB_CAPTURE_IMG}
                  alt="Captura de pantalla del sitio web de Lilí Estancia"
                  className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-surface-enter"
                />
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-title-md">zoom_in</span>
                </span>
              </button>
              <figcaption className="px-gutter-md py-gutter-sm flex items-center justify-between bg-light-surface-container-lowest">
                <span className="font-mono text-mono-xs text-light-primary">CAPTURA DEL SITIO WEB</span>
                <span className="font-mono text-mono-xs text-light-on-surface-variant">VISTA PREVIA</span>
              </figcaption>
            </figure>

            {/* Espacio 2: Video horizontal de recorrido por la página */}
            <div
              data-genially-slot="lili-web-video"
              className="relative w-full rounded-md border border-light-primary/45 bg-light-inverse-surface overflow-hidden flex flex-col shadow-md"
            >
              <video
                src={WEB_TOUR_VIDEO}
                controls
                playsInline
                preload="metadata"
                aria-label="Recorrido por el sitio web de Lilí Estancia"
                className="w-full aspect-video bg-black object-contain block"
              />
              <div className="px-gutter-md py-gutter-sm border-t border-light-primary/25 flex items-center justify-between gap-gutter-md bg-light-inverse-surface">
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-light-inverse-on-surface">
                    Recorrido por el sitio web
                  </span>
                  <span className="font-mono text-mono-xs text-light-inverse-primary">
                    VIDEO DE NAVEGACIÓN · LILÍ ESTANCIA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      type: 'video',
                      aspect: '16:9',
                      videoUrl: WEB_TOUR_VIDEO,
                      title: 'Recorrido por el sitio web',
                      subtitle: 'VIDEO DE NAVEGACIÓN · LILÍ ESTANCIA',
                      description: 'Video de navegación mostrando las secciones e identidad visual del sitio web de Lilí Estancia.',
                      caption: 'Recorrido por el sitio web — Lilí Estancia · Formato horizontal 16:9',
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
        </section>
      </section>

      {/* 10. Herramientas utilizadas (4 herramientas) */}
      <section aria-labelledby="herramientas-heading" className="flex flex-col gap-gutter-md pb-gutter-sm">
        <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
          <h2 id="herramientas-heading" className="font-headline text-headline-md text-light-on-surface">
            Herramientas utilizadas
          </h2>
          <span className="font-mono text-mono-xs uppercase text-light-on-surface-variant">04 HERRAMIENTAS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">tune</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Adobe Lightroom</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Edición fotográfica.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">palette</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Pomelli</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Generación de contenido visual y dirección de arte.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Lovart</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Generación de imágenes para producción audiovisual.
              </p>
            </div>
          </article>

          <article className="rounded-md border border-light-primary/35 bg-light-surface-bright p-gutter-md flex flex-col gap-gutter-sm h-full">
            <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">web</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-light-on-surface">Google Stitch</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Diseño y desarrollo de la interfaz web.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
