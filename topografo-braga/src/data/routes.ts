export const SITE_CANONICAL_DOMAIN = 'https://topografobraga.pt';

export type RouteId =
  | 'home'
  | 'levantamento-topografico-braga'
  | 'bupi-retificacao-areas-braga'
  | 'implantacao-de-obra-braga'
  | 'partilhas-demarcacao-estremas-braga'
  | 'levantamento-arquitetonico-braga'
  | 'precos-orcamento-topografia-braga'
  | 'sobre-nos'
  | 'privacidade';

export interface RouteConfig {
  id: RouteId;
  path: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
}

export const ROUTES: RouteConfig[] = [
  {
    id: 'home',
    path: '/',
    breadcrumbLabel: 'Início',
    seoTitle: 'Topógrafo Braga — Levantamentos Topográficos e Medição',
    seoDescription:
      'Gabinete de topografia em Braga (R. do Raio, 4700-920 Braga). Levantamentos topográficos ETRS89 para Câmara Municipal, retificação de áreas, BUPi, partilhas e obra. Ligue 927 154 155.',
    h1: 'Topógrafo em Braga — Levantamentos Topográficos e Medição de Terrenos',
  },
  {
    id: 'levantamento-topografico-braga',
    path: '/levantamento-topografico-braga',
    breadcrumbLabel: 'Levantamento Topográfico',
    seoTitle: 'Levantamento Topográfico em Braga — ETRS89 para Câmara',
    seoDescription:
      'Levantamentos topográficos planialtimétricos em Braga em ETRS89 / PT-TM06 para projetos de arquitetura e Câmara Municipal. Ficheiros DWG, PDF e Termo. Ligue 927 154 155.',
    h1: 'Levantamento Topográfico em Braga para Projeto e Câmara Municipal',
  },
  {
    id: 'bupi-retificacao-areas-braga',
    path: '/bupi-retificacao-areas-braga',
    breadcrumbLabel: 'BUPi e Retificação de Áreas',
    seoTitle: 'BUPi e Retificação de Áreas em Braga — Finanças e Registo',
    seoDescription:
      'Acerto de áreas divergentes na Caderneta Predial, Conservatória e BUPi (RGG) em Braga. Levantamento georreferenciado ETRS89 com Termo de Responsabilidade. Ligue 927 154 155.',
    h1: 'BUPi e Retificação de Áreas Prediais em Braga',
  },
  {
    id: 'implantacao-de-obra-braga',
    path: '/implantacao-de-obra-braga',
    breadcrumbLabel: 'Implantação de Obra',
    seoTitle: 'Implantação e Marcação de Obra em Braga — Estação Total',
    seoDescription:
      'Implantação de moradias, pavilhões, sapatas, eixos de pilares, muros e cotas de soleira em Braga. Piquetagem à Estação Total e telas finais. Ligue 927 154 155.',
    h1: 'Implantação e Marcação de Obra em Braga',
  },
  {
    id: 'partilhas-demarcacao-estremas-braga',
    path: '/partilhas-demarcacao-estremas-braga',
    breadcrumbLabel: 'Partilhas e Estremas',
    seoTitle: 'Partilhas de Terrenos e Demarcação de Estremas em Braga',
    seoDescription:
      'Divisão de terrenos de herança, destaques de parcelas, colocação de marcos e peritagens de estrema em Braga. Plantas cotadas e piquetagem no terreno. Ligue 927 154 155.',
    h1: 'Partilhas de Herança, Destaques e Demarcação de Estremas em Braga',
  },
  {
    id: 'levantamento-arquitetonico-braga',
    path: '/levantamento-arquitetonico-braga',
    breadcrumbLabel: 'Levantamento Arquitetónico',
    seoTitle: 'Levantamento Arquitetónico em Braga — Fachadas e Plantas',
    seoDescription:
      'Medição rigorosa de casas antigas, prédios, fachadas, cortes e interiores em Braga para projetos de reabilitação e legalização em AutoCAD DWG. Ligue 927 154 155.',
    h1: 'Levantamento Arquitetónico de Edifícios em Braga',
  },
  {
    id: 'precos-orcamento-topografia-braga',
    path: '/precos-orcamento-topografia-braga',
    breadcrumbLabel: 'Preços e Orçamento',
    seoTitle: 'Preços de Topografia em Braga — Como Pedir Orçamento',
    seoDescription:
      'Saiba o que influencia o orçamento de um levantamento topográfico, BUPi ou implantação de obra em Braga e receba valor fechado no próprio dia. Ligue 927 154 155.',
    h1: 'Preços e Fatores de Orçamento de Topografia em Braga',
  },
  {
    id: 'sobre-nos',
    path: '/sobre-nos',
    breadcrumbLabel: 'Sobre Nós',
    seoTitle: 'Sobre Nós — Topógrafo Braga (R. do Raio, 4700-920)',
    seoDescription:
      'Conheça o gabinete Topógrafo Braga (R. do Raio, 4700-920 Braga), equipamento GNSS RTK e Estação Total Robótica e cobertura em todas as freguesias. Ligue 927 154 155.',
    h1: 'Sobre o Gabinete Topógrafo Braga',
  },
  {
    id: 'privacidade',
    path: '/privacidade',
    breadcrumbLabel: 'Política de Privacidade',
    seoTitle: 'Política de Privacidade e RGPD — Topógrafo Braga',
    seoDescription:
      'Informação sobre o tratamento de dados pessoais recolhidos através do formulário de contacto, e-mail e telefone em topografobraga.pt.',
    h1: 'Política de Privacidade e Proteção de Dados',
  },
];

export function normalizePathname(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function getRouteConfig(rawPath: string): RouteConfig | null {
  const path = normalizePathname(rawPath);
  return ROUTES.find((r) => r.path === path) || null;
}

export function getCanonicalUrl(path: string): string {
  const clean = normalizePathname(path);
  return clean === '/' ? `${SITE_CANONICAL_DOMAIN}/` : `${SITE_CANONICAL_DOMAIN}${clean}`;
}
