import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(resolve(import.meta.dirname, '../..', path), 'utf8');

describe('configuração de segurança do servidor', () => {
  const htaccess = read('public/.htaccess');
  const csp = htaccess.match(/Content-Security-Policy "([^"]+)"/)?.[1] ?? '';

  it('define uma CSP sem unsafe-inline nem unsafe-eval', () => {
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toMatch(/'unsafe-(inline|eval)'/);
  });

  it("libera só WebAssembly ('wasm-unsafe-eval') para o robô 3D, sem eval de JavaScript", () => {
    expect(csp).toContain("script-src 'self' 'wasm-unsafe-eval'");
    expect(csp).toContain("worker-src 'self' blob:");
  });

  it('bloqueia a pasta .git e resolve endereços sem extensão', () => {
    expect(htaccess).toMatch(/\\\.git/);
    expect(htaccess).toContain('RewriteCond %{REQUEST_FILENAME}.html -f');
    expect(htaccess).toContain('ErrorDocument 404 /404.html');
  });

  it('o HTML não tem scripts embutidos, que a CSP bloquearia', () => {
    const scripts = read('index.html').match(/<script\b[^>]*>/g) ?? [];
    expect(scripts.length).toBeGreaterThan(0);
    for (const tag of scripts) expect(tag).toMatch(/\ssrc=/);
  });
});

describe('cadeia de publicação', () => {
  it('fixa cada automação do GitHub numa versão exata (hash do commit)', () => {
    const workflow = read('.github/workflows/deploy.yml');
    const uses = [...workflow.matchAll(/uses:\s*(\S+)/g)].map((match) => match[1]);
    expect(uses.length).toBeGreaterThan(0);
    uses.forEach((ref) => expect(ref).toMatch(/@[0-9a-f]{40}$/));
  });

  it('tem Dependabot para pacotes e automações', () => {
    const config = read('.github/dependabot.yml');
    expect(config).toContain('package-ecosystem: npm');
    expect(config).toContain('package-ecosystem: github-actions');
  });
});

describe('security.txt', () => {
  const text = read('public/.well-known/security.txt');

  it('informa um contato e ainda está válido', () => {
    expect(text).toMatch(/^Contact: mailto:\S+@\S+$/m);
    const expires = text.match(/^Expires: (\S+)$/m)?.[1];
    expect(expires).toBeDefined();
    expect(new Date(expires!).getTime()).toBeGreaterThan(Date.now());
  });
});
