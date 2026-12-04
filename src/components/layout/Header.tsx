import { AnimatePresence, m } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { buttonClasses } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { NAV_ITEMS } from './navigation';
import { ThemeToggle } from './ThemeToggle';
import { EASE_SMOOTH } from '@/lib/easing';

export function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  // O menu fica associado à navegação em que foi aberto e fecha sozinho ao mudar de rota.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === location.key;
  const setOpen = (value: boolean) => setOpenAt(value ? location.key : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpenAt(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        open
          ? 'border-line bg-bg'
          : scrolled
            ? 'border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent',
      )}
    >
      <a
        href="#conteudo"
        className="focus:bg-fg focus:text-bg sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm"
      >
        {t('header.skip')}
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label={t('nav.label')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  to={{ pathname: '/', hash: `#${item.hash}` }}
                  className="text-muted hover:bg-surface-2 hover:text-fg rounded-full px-3.5 py-2 text-sm transition-colors"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <button
            type="button"
            className={buttonClasses('secondary', 'icon', 'md:hidden')}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t('header.closeMenu') : t('header.openMenu')}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="border-line overflow-hidden border-t md:hidden"
          >
            <Container className="py-4">
              <nav aria-label={t('nav.label')}>
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.key}>
                      <Link
                        to={{ pathname: '/', hash: `#${item.hash}` }}
                        className="block rounded-lg px-2 py-3 text-lg font-medium tracking-tight"
                      >
                        {t(`nav.${item.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <LanguageSwitcher className="mt-4 w-fit sm:hidden" />
            </Container>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
