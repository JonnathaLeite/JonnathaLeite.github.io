import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, domMax } from 'motion/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { projects } from '@/data/projects';
import i18n from '@/i18n';
import { Projects } from '@/sections/home/Projects';

function wrap(children: ReactNode) {
  return render(
    <LazyMotion features={domMax}>
      <MemoryRouter>{children}</MemoryRouter>
    </LazyMotion>,
  );
}

beforeEach(async () => {
  await i18n.changeLanguage('pt-BR');
  document.documentElement.classList.remove('dark');
});

describe('seção de projetos', () => {
  it('mostra todos os projetos e filtra por categoria', async () => {
    const user = userEvent.setup();
    wrap(<Projects />);
    expect(screen.getAllByTestId('project-card')).toHaveLength(projects.length);

    const filters = screen.getByRole('group', { name: 'Filtrar por categoria' });
    await user.click(within(filters).getByRole('button', { name: /Programas para computador/ }));
    await waitFor(
      () =>
        expect(screen.getAllByTestId('project-card').map((card) => card.dataset.slug)).toEqual([
          'rebanho',
        ]),
      { timeout: 3000 },
    );
    expect(
      within(filters).getByRole('button', { name: /Programas para computador/ }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('busca e exibe estado vazio com opção de limpar', async () => {
    const user = userEvent.setup();
    wrap(<Projects />);
    const search = screen.getByRole('searchbox', { name: 'Buscar projetos' });
    await user.type(search, 'nada-disso');
    expect(
      await screen.findByText('Nenhum projeto encontrado para essa busca.'),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ver todos os projetos' }));
    expect(await screen.findAllByTestId('project-card')).toHaveLength(projects.length);
  });

  it('liga cada card ao estudo de caso', () => {
    wrap(<Projects />);
    const link = screen.getByRole('link', { name: 'Rebanho' });
    expect(link).toHaveAttribute('href', '/projetos/rebanho');
  });
});

describe('preferências', () => {
  it('troca o idioma sem recarregar e atualiza o atributo lang', async () => {
    const user = userEvent.setup();
    wrap(<LanguageSwitcher />);
    await user.click(screen.getByRole('button', { name: 'English' }));
    expect(i18n.resolvedLanguage).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('lang')).toBe('en');
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('alterna o tema e persiste a escolha', async () => {
    const user = userEvent.setup();
    wrap(<ThemeToggle />);
    await user.click(screen.getByRole('button', { name: 'Ativar modo escuro' }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
    await user.click(screen.getByRole('button', { name: 'Ativar modo claro' }));
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
