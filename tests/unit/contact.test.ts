import { describe, expect, it } from 'vitest';
import { contactChannels, emailLink, primaryContact, whatsappLink } from '@/lib/contact';

describe('links de contato', () => {
  it('monta o link do WhatsApp só com dígitos e mensagem codificada', () => {
    expect(whatsappLink('+55 (69) 99999-0000', 'Olá! Projeto "Rebanho"')).toBe(
      'https://wa.me/5569999990000?text=Ol%C3%A1!%20Projeto%20%22Rebanho%22',
    );
    expect(whatsappLink('5569999990000')).toBe('https://wa.me/5569999990000');
  });

  it('monta mailto com assunto e corpo', () => {
    expect(emailLink('a@b.com', 'Novo projeto', 'Olá')).toBe(
      'mailto:a@b.com?subject=Novo%20projeto&body=Ol%C3%A1',
    );
  });

  it('prefere WhatsApp, depois e-mail, depois GitHub', () => {
    const github = 'https://github.com/x';
    expect(primaryContact('m', 's', { whatsapp: '55', email: 'a@b.com', github }).channel).toBe(
      'whatsapp',
    );
    expect(primaryContact('m', 's', { whatsapp: '', email: 'a@b.com', github }).channel).toBe(
      'email',
    );
    expect(primaryContact('m', 's', { whatsapp: '', email: '', github })).toEqual({
      channel: 'github',
      href: github,
    });
  });

  it('lista só os canais preenchidos, na ordem de preferência', () => {
    const config = { whatsapp: '', email: 'a@b.com', github: 'https://github.com/x', linkedin: '' };
    expect(contactChannels('Olá', config)).toEqual([
      { channel: 'email', href: 'mailto:a@b.com' },
      { channel: 'github', href: 'https://github.com/x' },
    ]);
  });
});
