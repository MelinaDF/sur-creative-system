import React, { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'menu' | 'preferences';
  onActionDone?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  onActionDone,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'preferences') {
      return (
        <div className="p-gutter-sm rounded border border-light-primary/30 bg-light-surface-bright flex items-center justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-light-on-surface">
              Aplicación instalada
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              SUR se ejecuta en modo independiente con recursos locales en caché.
            </p>
          </div>
          <span className="font-mono text-mono-xs uppercase text-light-primary shrink-0">
            PWA ACTIVA
          </span>
        </div>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      onActionDone?.();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  if (!isInstallable && !isIOS) {
    if (variant === 'preferences') {
      return (
        <div className="p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-light-on-surface">
              Uso sin conexión (PWA)
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Podés instalar desde el menú del navegador (&ldquo;Instalar app&rdquo; o &ldquo;Agregar a pantalla principal&rdquo;).
            </p>
          </div>
          <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">
            offline_pin
          </span>
        </div>
      );
    }
    return null;
  }

  if (variant === 'menu') {
    return (
      <>
        <div className="my-1 border-t border-light-outline-variant" />
        <button
          type="button"
          onClick={handleClick}
          className="w-full px-3 py-1.5 text-left text-body-sm text-light-primary hover:bg-light-surface-container flex items-center justify-between"
        >
          <span>Instalar aplicación</span>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            download
          </span>
        </button>
        {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
      </>
    );
  }

  if (variant === 'preferences') {
    return (
      <>
        <div className="p-gutter-sm rounded border border-light-primary/35 bg-light-surface-container-lowest flex items-center justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-light-on-surface">
              Instalar aplicación en el dispositivo
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Disponible para uso en pantalla completa y sin conexión.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClick}
            className="px-gutter-sm py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors shrink-0 inline-flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              download
            </span>
            <span>Instalar</span>
          </button>
        </div>
        {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
      </>
    );
  }

  // Discrete top-bar control preserving exact header height and editorial palette
  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title={isIOS ? 'Cómo instalar SUR en iPad / iPhone' : 'Instalar SUR para uso sin conexión'}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container-highest text-light-on-surface font-mono text-mono-xs transition-colors"
      >
        <span className="material-symbols-outlined text-[14px]! text-light-primary" aria-hidden="true">
          download
        </span>
        <span className="hidden sm:inline">Instalar</span>
      </button>
      {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
    </>
  );
};

const IOSInstallModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div
    className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
    aria-label="Instalar SUR en iOS"
  >
    <div
      className="w-full max-w-sm rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg shadow-xl flex flex-col gap-gutter-md"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
        <span className="font-mono text-mono-xs uppercase text-light-primary">
          INSTALACIÓN EN SAFARI
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar guía"
          className="text-light-on-surface-variant hover:text-light-on-surface"
        >
          <span className="material-symbols-outlined text-title-md">close</span>
        </button>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-headline text-headline-md text-light-on-surface">
          Agregar SUR a la pantalla de inicio
        </h3>
        <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
          1. Tocá el botón <strong>Compartir</strong> en la barra de Safari.<br />
          2. Deslizá y seleccioná <strong>Agregar a inicio</strong>.
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="w-full py-2 rounded-sm border border-light-outline-variant bg-light-surface-container hover:bg-light-surface-container-highest font-label text-label-sm text-light-on-surface transition-colors"
      >
        Entendido
      </button>
    </div>
  </div>
);

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-3 left-3 z-40 pointer-events-none hidden sm:flex items-center gap-2 rounded-sm border border-light-outline/40 bg-light-inverse-surface/95 px-2.5 py-1 text-light-inverse-on-surface shadow-md"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-light-inverse-primary" />
      <span className="font-mono text-mono-xs tracking-wide">
        SIN CONEXIÓN · ARCHIVOS LOCALES ACTIVOS
      </span>
    </div>
  );
};
