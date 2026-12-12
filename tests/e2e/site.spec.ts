import { expect, test } from '@playwright/test';
import { site } from '../../src/config/site';

test.use({ locale: 'pt-BR', colorScheme: 'light' });

test.describe('idioma', () => {
  test('troca para EN e ES sem recarregar e mantém a escolha', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Software que resolve');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');

    const loads: string[] = [];
    page.on('load', () => loads.push(page.url()));

    await page.getByRole('button', { name: 'English' }).first().click();
    await expect(page.locator('h1')).toContainText('Software that solves');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('button', { name: 'Español' }).first().click();
    await expect(page.locator('h1')).toContainText('Software que resuelve');
    expect(loads).toHaveLength(0);

    await page.reload();
    await expect(page.locator('h1')).toContainText('Software que resuelve');
  });

  test.describe('detecção pelo navegador', () => {
    test.use({ locale: 'en-US' });
    test('usa o idioma do navegador na primeira visita', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('h1')).toContainText('Software that solves');
    });
  });
});

test.describe('tema', () => {
  test('alterna claro/escuro e persiste após recarregar', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    await page.getByRole('button', { name: 'Ativar modo escuro' }).click();
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/);
    await page.getByRole('button', { name: 'Ativar modo claro' }).click();
    await expect(html).not.toHaveClass(/dark/);
  });

  test.describe('preferência do sistema', () => {
    test.use({ colorScheme: 'dark' });
    test('segue o modo escuro do sistema quando não há escolha salva', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).toHaveClass(/dark/);
    });
  });
});

test.describe('vitrine de projetos', () => {
  test('filtra por categoria e por busca', async ({ page }) => {
    await page.goto('/');
    const cards = page.getByTestId('project-card');
    await expect(cards).toHaveCount(4);

    const filters = page.getByRole('group', { name: 'Filtrar por categoria' });
    await filters.getByRole('button', { name: 'Sites' }).click();
    await expect(cards).toHaveCount(3);
    await expect(page.getByTestId('results-count')).toHaveText('3 projetos');

    await filters.getByRole('button', { name: 'Todos' }).click();
    await page.getByRole('searchbox', { name: 'Buscar projetos' }).fill('wordpress');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toHaveAttribute('data-slug', 'fernandes-sa');

    await page.getByRole('searchbox', { name: 'Buscar projetos' }).fill('médica');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toHaveAttribute('data-slug', 'luana-vian');
  });

  test('card mostra a faixa na frente e vira para mostrar a tela', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-slug="recopa"]');
    await expect(card.getByText('Site para PetShop e Hospital Veterinário')).toBeVisible();
    const flip = card.getByRole('button', { name: 'Ver por dentro' });
    await flip.click();
    await expect(flip).toHaveAttribute('aria-pressed', 'true');
    await expect(card.locator('.flip-scene')).toHaveAttribute('data-flipped', 'true');
  });

  test('abre o estudo de caso e permite recarregar a página', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Rebanho', exact: true }).click();
    await expect(page).toHaveURL(/\/projetos\/rebanho$/);
    await expect(page.locator('h1')).toHaveText('Rebanho');
    await expect(page).toHaveTitle(/Rebanho/);
    await expect(page.getByText('Código-fonte privado')).toBeHidden();
    await page.getByText('Detalhes técnicos').click();
    await expect(page.getByText('Código-fonte privado')).toBeVisible();

    await page.reload();
    await expect(page.locator('h1')).toHaveText('Rebanho');

    await page.getByRole('link', { name: 'Todos os projetos' }).click();
    await expect(page).toHaveURL(/\/#projetos$/);
  });

  test('botão "Quero um projeto parecido" abre canal externo com a mensagem do projeto', async ({
    page,
  }) => {
    await page.goto('/projetos/recopa');
    const cta = page.getByRole('link', { name: /Quero um projeto parecido/ }).first();
    const channel = await cta.getAttribute('data-channel');
    if (channel === 'email') {
      await expect(cta).toHaveAttribute('href', /^mailto:[^?]+\?subject=.*Recopa.*&body=/);
      await expect(cta).not.toHaveAttribute('target', '_blank');
    } else {
      await expect(cta).toHaveAttribute('target', '_blank');
      await expect(cta).toHaveAttribute('rel', 'noopener noreferrer');
      if (channel === 'whatsapp') {
        await expect(cta).toHaveAttribute('href', /wa\.me\/\d+\?text=.*Recopa/);
      }
    }
  });

  test('recarrega sozinho quando o site foi atualizado com a aba aberta', async ({ page }) => {
    await page.goto('/');
    let blocked = false;
    // Simula o arquivo da versão anterior já removido do servidor: falha só na primeira vez.
    await page.route(/\/assets\/CaseStudy-.*\.js$/, (route) => {
      if (blocked) return route.continue();
      blocked = true;
      return route.fulfill({ status: 404, body: '' });
    });
    await page.getByRole('link', { name: 'Rebanho', exact: true }).click();
    await expect(page).toHaveURL(/\/projetos\/rebanho$/);
    await expect(page.locator('h1')).toHaveText('Rebanho');
    expect(blocked).toBe(true);
  });

  test('slug inexistente mostra página de não encontrado', async ({ page }) => {
    await page.goto('/projetos/nao-existe');
    await expect(page.locator('h1')).toHaveText('Projeto não encontrado');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });
});

test.describe('segurança, privacidade e SEO', () => {
  test('todo link externo abre em nova aba com noopener noreferrer', async ({ page }) => {
    let total = 0;
    for (const path of ['/', '/projetos/fernandes-sa', '/privacidade']) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const external = page.locator('a[href^="http"]');
      const count = await external.count();
      total += count;
      for (let i = 0; i < count; i++) {
        await expect(external.nth(i)).toHaveAttribute('target', '_blank');
        await expect(external.nth(i)).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
    expect(total).toBeGreaterThan(0);
  });

  test('não faz requisições a terceiros nem grava cookies', async ({ page, context }) => {
    const external: string[] = [];
    page.on('request', (request) => {
      if (!request.url().startsWith('http://localhost')) external.push(request.url());
    });
    for (const path of ['/', '/projetos/recopa', '/privacidade', '/termos', '/cookies']) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
    }
    expect(external).toEqual([]);
    expect(await context.cookies()).toEqual([]);
  });

  for (const [name, path] of [
    ['Política de Privacidade', '/privacidade'],
    ['Termos de Uso', '/termos'],
    ['Política de Cookies', '/cookies'],
  ] as const) {
    test(`${name} abre pelo rodapé e funciona ao recarregar`, async ({ page }) => {
      await page.goto('/');
      await page.getByRole('contentinfo').getByRole('link', { name }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator('h1')).toHaveText(name);
      await expect(page).toHaveTitle(`${name} · ${site.name}`);
      await page.reload();
      await expect(page.locator('h1')).toHaveText(name);
      await expect(page.getByText(site.email).first()).toBeVisible();
    });
  }

  test('documentos legais trocam de idioma e ligam entre si', async ({ page }) => {
    await page.goto('/cookies');
    await expect(
      page.getByRole('cell', { name: 'Lembrar se você escolheu o modo claro ou escuro' }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Política de Privacidade' }).first().click();
    await expect(page).toHaveURL(/\/privacidade$/);
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page.locator('h1')).toHaveText('Privacy Policy');
    await expect(
      page.getByText('The Portuguese version is the official one', { exact: false }),
    ).toBeVisible();
  });

  test('páginas pré-renderizadas têm meta tags próprias', async ({ request }) => {
    const html = await (await request.get('/projetos/recopa.html')).text();
    expect(html).toContain(`<title>Recopa · ${site.name}</title>`);
    expect(html).toMatch(
      /<meta property="og:image" content="https:\/\/[^"]+recopa\/index-desktop\.webp"/,
    );
    expect(html).toContain('twitter:card');
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('/projetos/rebanho</loc>');
    for (const path of ['/privacidade', '/termos', '/cookies'])
      expect(sitemap).toContain(`${path}</loc>`);
    const cookies = await (await request.get('/cookies.html')).text();
    expect(cookies).toContain(`<title>Política de Cookies · ${site.name}</title>`);
    expect(cookies.match(/<meta name="description"/g)).toHaveLength(1);
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap:');
  });
});

test.describe('aviso de privacidade', () => {
  test('aparece na primeira visita, leva à política e some depois de "Entendi"', async ({
    page,
    context,
  }) => {
    await page.goto('/');
    const notice = page.getByRole('region', { name: 'Aviso de privacidade' });
    await expect(notice).toBeVisible();
    await expect(notice).toContainText('não usa cookies');
    await expect(notice.getByRole('link', { name: 'Política de Cookies' })).toHaveAttribute(
      'href',
      '/cookies',
    );

    await notice.getByRole('button', { name: 'Entendi' }).click();
    await expect(notice).toBeHidden();
    await page.reload();
    await expect(page.getByRole('region', { name: 'Aviso de privacidade' })).toHaveCount(0);
    expect(await context.cookies()).toEqual([]);
  });
});
