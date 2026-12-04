import { Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ProjectImage } from '@/data/projects/types';
import type { Locale } from '@/i18n/locales';
import { cn } from '@/lib/cn';
import { asset } from '@/lib/seo';

interface GalleryProps {
  images: ProjectImage[];
  locale: Locale;
}

export function Gallery({ images, locale }: GalleryProps) {
  const { t } = useTranslation('projects');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<ProjectImage | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  const desktop = images.filter((image) => image.variant !== 'mobile');
  const mobile = images.filter((image) => image.variant === 'mobile');

  const thumb = (image: ProjectImage, className: string) => (
    <li key={image.src} className={className}>
      <button
        type="button"
        onClick={() => setActive(image)}
        className="group border-line bg-surface-2 relative block size-full overflow-hidden rounded-xl border"
      >
        <img
          src={asset(image.src)}
          alt={image.alt[locale]}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <span className="bg-bg/80 text-fg absolute right-3 bottom-3 grid size-8 place-items-center rounded-full opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 size={14} aria-hidden />
        </span>
        <span className="sr-only">{t('case.openImage')}</span>
      </button>
    </li>
  );

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {desktop.map((image) => thumb(image, 'aspect-[16/10]'))}
      </ul>
      {mobile.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {mobile.map((image) => thumb(image, 'aspect-[9/19]'))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(event) => event.target === event.currentTarget && setActive(null)}
        className="m-auto max-h-[92dvh] max-w-[min(92vw,1200px)] overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {active && (
          <figure className="relative">
            <img
              src={asset(active.src)}
              alt={active.alt[locale]}
              className={cn(
                'max-h-[85dvh] w-auto rounded-xl object-contain shadow-2xl',
                active.variant === 'mobile' && 'mx-auto',
              )}
            />
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {active.alt[locale]}
            </figcaption>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label={t('case.closeImage')}
              className="absolute -top-3 -right-3 grid size-9 place-items-center rounded-full bg-white text-black shadow-lg"
            >
              <X size={16} aria-hidden />
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
