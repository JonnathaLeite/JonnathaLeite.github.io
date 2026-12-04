import { describe, expect, it } from 'vitest';
import { toLocale } from '@/i18n';
import { resources } from '@/i18n/resources';

function keys(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value))
    return [
      `${prefix}[${value.length}]`,
      ...value.flatMap((item, i) => keys(item, `${prefix}[${i}]`)),
    ];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      keys(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

describe('traduções', () => {
  const base = resources['pt-BR'];

  it.each(['en', 'es'] as const)('%s tem exatamente as mesmas chaves que pt-BR', (locale) => {
    for (const namespace of Object.keys(base) as Array<keyof typeof base>) {
      expect(keys(resources[locale][namespace]).sort(), namespace).toEqual(
        keys(base[namespace]).sort(),
      );
    }
  });

  it('não tem textos vazios', () => {
    for (const locale of Object.keys(resources) as Array<keyof typeof resources>) {
      const walk = (value: unknown) => {
        if (typeof value === 'string') expect(value.trim()).not.toBe('');
        else if (value && typeof value === 'object') Object.values(value).forEach(walk);
      };
      walk(resources[locale]);
    }
  });

  it('converte idiomas do navegador para os suportados', () => {
    expect(toLocale('pt')).toBe('pt-BR');
    expect(toLocale('pt-PT')).toBe('pt-BR');
    expect(toLocale('en-US')).toBe('en');
    expect(toLocale('es-AR')).toBe('es');
    expect(toLocale('fr-FR')).toBe('pt-BR');
    expect(toLocale(undefined)).toBe('pt-BR');
  });
});
