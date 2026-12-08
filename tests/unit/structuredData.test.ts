import { projects } from '@/data/projects';
import { jsonLdTag, organizationSchema, projectSchema, websiteSchema } from '@/lib/structuredData';

describe('dados estruturados (Schema.org)', () => {
  it('descreve a empresa com contato e serviços', () => {
    const org = organizationSchema('Descrição', ['Sites profissionais']);
    expect(org).toMatchObject({
      '@type': 'ProfessionalService',
      name: 'JL Inovações Tecnológicas',
      url: 'https://jlinovatec.com.br/',
      email: 'contato@jlinovatec.com.br',
    });
    expect(JSON.stringify(org)).toContain('Sites profissionais');
  });

  it('liga cada projeto à empresa', () => {
    const project = projects[0]!;
    const schema = projectSchema(project, 'pt-BR');
    expect(schema.url).toBe(`https://jlinovatec.com.br/projetos/${project.slug}`);
    expect(schema.creator).toEqual({ '@id': 'https://jlinovatec.com.br/#empresa' });
  });

  it('gera JSON válido e sem fechar a tag script', () => {
    const tag = jsonLdTag([websiteSchema(), { '@type': 'Thing', name: '</script><b>' }]);
    const json = tag
      .replace(/^<script type="application\/ld\+json">/, '')
      .replace(/<\/script>$/, '');
    expect(json).not.toContain('</script>');
    expect(JSON.parse(json)['@graph']).toHaveLength(2);
  });
});
