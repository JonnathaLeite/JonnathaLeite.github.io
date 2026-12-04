import { Moon, Sun } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/cn';

/** Bonequinho de palitos; braços e pernas balançam enquanto ele anda. */
function Walker() {
  const limb = 'walker-limb';
  return (
    <svg
      viewBox="0 0 12 20"
      width="11"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="6" cy="3" r="2.2" fill="currentColor" stroke="none" />
      <line x1="6" y1="5.5" x2="6" y2="12" />
      <line
        x1="6"
        y1="7.5"
        x2="6"
        y2="11.5"
        className={limb}
        style={{ transformOrigin: '6px 7.5px' }}
      />
      <line
        x1="6"
        y1="7.5"
        x2="6"
        y2="11.5"
        className={cn(limb, 'walker-limb-alt')}
        style={{ transformOrigin: '6px 7.5px' }}
      />
      <line
        x1="6"
        y1="12"
        x2="6"
        y2="18.5"
        className={limb}
        style={{ transformOrigin: '6px 12px' }}
      />
      <line
        x1="6"
        y1="12"
        x2="6"
        y2="18.5"
        className={cn(limb, 'walker-limb-alt')}
        style={{ transformOrigin: '6px 12px' }}
      />
    </svg>
  );
}

export function ThemeToggle() {
  const { t } = useTranslation();
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  const label = dark ? t('theme.toLight') : t('theme.toDark');

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-theme-state={theme}
      className={cn(
        'border-line relative h-9 w-[76px] shrink-0 cursor-pointer overflow-hidden rounded-full border transition-colors duration-500',
        'hover:border-fg/25 focus-visible:outline-offset-2',
        dark ? 'bg-[#0d0f1c]' : 'bg-[#e8eefc]',
      )}
    >
      {/* Estrelas no modo escuro */}
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          dark ? 'opacity-100' : 'opacity-0',
        )}
      >
        <span className="absolute top-2 left-[46px] size-[2px] rounded-full bg-white/70" />
        <span className="absolute top-[22px] left-[60px] size-[1.5px] rounded-full bg-white/50" />
        <span className="absolute top-[9px] left-[66px] size-[1.5px] rounded-full bg-white/60" />
      </span>

      {/* Botão redondo com sol ou lua */}
      <span
        aria-hidden
        className={cn(
          'absolute top-[3px] left-[3px] grid size-7 place-items-center rounded-full shadow-md transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          dark
            ? 'translate-x-0 bg-[#1a1d33] text-[#8fb4ff] shadow-[0_0_12px_rgba(120,150,255,0.45)]'
            : 'translate-x-[40px] bg-white text-amber-500 shadow-[0_0_12px_rgba(251,191,36,0.55)]',
        )}
      >
        {dark ? <Moon size={14} fill="currentColor" /> : <Sun size={15} />}
      </span>

      {/* Lado livre do trilho, onde o bonequinho anda */}
      <span
        aria-hidden
        className={cn(
          'absolute top-[7px] transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          dark ? 'left-[36px] text-white/85' : 'left-[7px] text-[#1f2340]',
        )}
      >
        <span key={theme} className="walker-hop block">
          <span className="walker-path block" style={{ '--walk-range': '21px' } as CSSProperties}>
            <Walker />
          </span>
        </span>
      </span>
    </button>
  );
}
