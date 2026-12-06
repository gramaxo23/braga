/**
 * Braga-dedicated surveying content, GBP-aligned NAP details, and validation helpers.
 */

export const BUSINESS_NAME = 'Topógrafo Braga';
export const BUSINESS_DOMAIN = 'topografobraga.pt';
export const PHONE_NUMBER_RAW = '927154155';
export const PHONE_NUMBER_INTL = '351927154155';
export const PHONE_NUMBER_DISPLAY = '927 154 155';
export const EMAIL_ADDRESS = 'gramaxo23@gmail.com';
export const STREET_ADDRESS = 'R. do Raio';
export const POSTAL_CODE = '4700-920';
export const CITY_NAME = 'Braga';
export const FULL_ADDRESS = 'R. do Raio, 4700-920 Braga';
export const PLUS_CODE = 'GHXH+QC Braga';
export const OPENING_HOURS_LABEL = 'Aberto 24 horas · Todos os dias';
export const GBP_URL = 'https://share.google/VBClb7DUn8koaDrFo';

export const QUICK_QUOTE_SERVICES = [
  'Levantamento Topográfico de Terreno / Lote',
  'Implantação e Marcação de Obra',
  'Levantamento Arquitetónico (Fachadas / Interiores)',
  'Retificação de Áreas (Finanças / Conservatória / BUPi)',
  'Demarcação de Estremas / Partilha de Herança',
  'Loteamento, Urbanização ou Infraestruturas',
  'Cálculo de Volumes e Terraplenagens',
  'Peritagem Técnica / Apoio a Advogados e Solicitadores',
  'Outro Trabalho de Topografia',
] as const;

export function buildTelLink(): string {
  return `tel:+${PHONE_NUMBER_INTL}`;
}

export function buildWhatsAppLink(): string {
  return `https://wa.me/${PHONE_NUMBER_INTL}`;
}

export function isValidPortuguesePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.startsWith('351') && digits.length === 12 ? digits.slice(3) : digits;
  return /^(2\d{8}|9[1236]\d{7})$/.test(normalized);
}

export interface BragaServiceItem {
  id: string;
  href: string;
  category: 'obra_projeto' | 'terrenos';
  title: string;
  whenNeeded: string;
  description: string;
  detailsLine: string;
  iconKey: 'mapPin' | 'ruler' | 'building' | 'fileCheck' | 'split' | 'network' | 'layers' | 'scale';
}

export const BRAGA_SERVICES: BragaServiceItem[] = [
  {
    id: 'levantamentos',
    href: '/levantamento-topografico-braga',
    category: 'obra_projeto',
    title: 'Levantamento topográfico para projeto e Câmara Municipal de Braga',
    whenNeeded: 'Para projetos de moradias, ampliações, pavilhões ou PIP',
    description:
      'Medimos o terreno no local ligado à rede geodésica oficial ETRS89 / PT-TM06: curvas de nível, cotas altimétricas, muros, acessos, árvores, caixas de infraestruturas e confrontações com edifícios vizinhos.',
    detailsLine: 'Entrega em DWG 2D/3D para o arquiteto, PDF assinado e Termo de Responsabilidade.',
    iconKey: 'mapPin',
  },
  {
    id: 'implantacao',
    href: '/implantacao-de-obra-braga',
    category: 'obra_projeto',
    title: 'Implantação de obra, fundações e cotas de soleira',
    whenNeeded: 'Quando o projeto está licenciado e a obra vai arrancar no terreno',
    description:
      'Passamos as medidas exatas do projeto aprovado para o terreno com Estação Total: marcação dos cantos da construção, eixos de pilares, sapatas, muros de vedação e cota de soleira nos afastamentos legais.',
    detailsLine: 'Piquetagem rigorosa em estaleiro e telas finais no fecho da obra.',
    iconKey: 'ruler',
  },
  {
    id: 'arquitetonico',
    href: '/levantamento-arquitetonico-braga',
    category: 'obra_projeto',
    title: 'Levantamento arquitetónico de fachadas e interiores',
    whenNeeded: 'Para reabilitação de casas antigas, remodelações ou legalizações',
    description:
      'Medição rigorosa de edifícios existentes no centro histórico e freguesias de Braga — espessuras de paredes, vãos, pés-direitos, coberturas, escadas e alçados — entregando plantas fiéis do existente.',
    detailsLine: 'Plantas por piso, cortes e fachadas em AutoCAD (DWG) e PDF.',
    iconKey: 'building',
  },
  {
    id: 'volumes',
    href: '/levantamento-topografico-braga',
    category: 'obra_projeto',
    title: 'Cálculo de volumes de terras e perfis em declive',
    whenNeeded: 'Em lotes inclinados ou obras com escavação e aterro',
    description:
      'Muito útil nas encostas de Braga (Gualtar, Nogueira, Fraião, Sobreposta). Medimos antes e depois da movimentação de terras para apurar com rigor os m³ escavados ou aterrados e apoiar muros de suporte.',
    detailsLine: 'Comparação de superfícies (MDT), perfis e mapa de cubagem em m³.',
    iconKey: 'layers',
  },
  {
    id: 'loteamentos',
    href: '/implantacao-de-obra-braga',
    category: 'obra_projeto',
    title: 'Loteamentos, telas finais e cadastro de infraestruturas',
    whenNeeded: 'Para urbanizações, parques industriais e autorização de utilização',
    description:
      'Levantamento de redes de abastecimento de água, saneamento, pluviais e arruamentos executados em obra, bem como preparação de telas finais georreferenciadas para entrega camarária.',
    detailsLine: 'Cadastro de redes e peças finais segundo normas municipais.',
    iconKey: 'network',
  },
  {
    id: 'retificacao',
    href: '/bupi-retificacao-areas-braga',
    category: 'terrenos',
    title: 'Retificação de áreas nas Finanças, Conservatória e BUPi',
    whenNeeded: 'Quando a área da Caderneta Predial diverge da área real do terreno',
    description:
      'Nos terrenos rústicos e mistos de Braga é frequente a matriz antiga ter áreas por estimativa. Medimos os limites reais entre muros ou marcos e preparamos as peças técnicas para corrigir os documentos e o BUPi.',
    detailsLine: 'Planta georreferenciada ETRS89, quadro de áreas e Termo de Responsabilidade.',
    iconKey: 'fileCheck',
  },
  {
    id: 'partilhas',
    href: '/partilhas-demarcacao-estremas-braga',
    category: 'terrenos',
    title: 'Partilhas de herança, destaques e colocação de marcos',
    whenNeeded: 'Para dividir propriedades entre herdeiros ou repor estremas',
    description:
      'Medimos a totalidade do prédio, desenhamos a proposta de divisão ou destaque de parcela com as áreas acordadas e voltamos ao local para cravar estacas ou colocar marcos nos novos limites.',
    detailsLine: 'Plantas de divisão/destaque + piquetagem física no terreno.',
    iconKey: 'split',
  },
  {
    id: 'peritagens',
    href: '/partilhas-demarcacao-estremas-braga',
    category: 'terrenos',
    title: 'Peritagens de estrema, servidões e apoio a advogados',
    whenNeeded: 'Quando existem dúvidas sobre limites, muros ou caminhos',
    description:
      'Sobreposição técnica do levantamento atual com plantas antigas, cartografia e descrições prediais para esclarecer limites entre confinantes, seja em acordo amigável ou processo judicial.',
    detailsLine: 'Planta comparativa fundamentada e relatório técnico.',
    iconKey: 'scale',
  },
];

export const BRAGA_DELIVERABLES = [
  { label: 'Sistema de Coordenadas', value: 'ETRS89 / PT-TM06 (Rede Oficial DGT)' },
  { label: 'Formatos Entregues', value: 'AutoCAD (.DWG / .DXF) 2D/3D + Plantas PDF Assinadas' },
  { label: 'Documentação Legal', value: 'Termo de Responsabilidade e Declaração Profissional' },
  { label: 'Equipamento de Campo', value: 'GNSS RTK Dupla Frequência + Estação Total Robótica' },
  { label: 'Validade Técnica', value: 'Câmara Municipal de Braga, Finanças, Registo e BUPi' },
] as const;

export const BRAGA_PARISH_ZONES = [
  {
    zone: 'Centro Urbano e Coroa Residencial',
    description:
      'Levantamentos de moradias, lotes urbanos e medição de fachadas e interiores para reabilitação.',
    parishes: [
      'São Vicente',
      'São Victor',
      'Maximinos',
      'Sé e Cividade',
      'Real',
      'Lamaçães',
      'Nogueira',
      'Fraião',
    ],
  },
  {
    zone: 'Encostas Nascente e Zonas em Declive',
    description:
      'Perfis altimétricos, curvas de nível, cálculo de terras e implantação rigorosa em terrenos inclinados.',
    parishes: [
      'Gualtar',
      'Tenões',
      'Este (São Pedro e São Mamede)',
      'Sobreposta',
      'Espinho',
      'Pedralva',
      'Nogueiró',
    ],
  },
  {
    zone: 'Vale do Cávado, Zonas Industriais e Rurais',
    description:
      'Acerto de áreas para Finanças e BUPi, partilhas de heranças, destaques e apoio a pavilhões industriais.',
    parishes: [
      'Palmeira',
      'Adaúfe',
      'Merelim (São Pedro e São Paio)',
      'Celeirós',
      'Ferreiros',
      'Tadim',
      'Mire de Tibães',
      'Priscos',
    ],
  },
] as const;

export const BRAGA_WORKFLOW_STEPS = [
  {
    number: '1',
    title: 'Envie a localização ou explique o objetivo',
    description:
      'Por chamada, WhatsApp ou e-mail, diga-nos o que precisa (projeto, BUPi, partilha ou obra). Se enviar o pino da localização ou a caderneta predial, analisamos logo a parcela por imagem aérea.',
  },
  {
    number: '2',
    title: 'Orçamento fechado no próprio dia',
    description:
      'Avaliamos a dimensão do terreno, a densidade de vegetação ou edificações e a finalidade técnica, apresentando um valor fechado e prazo claro antes de avançar.',
  },
  {
    number: '3',
    title: 'Medição ou marcação no terreno em Braga',
    description:
      'Deslocamo-nos ao local (habitualmente em 24h a 48h úteis) com GPS GNSS RTK e Estação Total para recolher todos os pontos necessários ou implantar a obra.',
  },
  {
    number: '4',
    title: 'Entrega em DWG, PDF e Termo assinado',
    description:
      'Recebe os ficheiros CAD editáveis para o arquiteto ou projetista, as plantas cotadas em PDF à escala e o Termo de Responsabilidade pronto a submeter.',
  },
] as const;

export const BRAGA_PRICING_FACTORS = [
  {
    title: 'Dimensão e tipo de prédio',
    description:
      'Um lote urbano de 500 m² com muros definidos tem uma medição distinta de uma quinta rústica de 15.000 m² com vários terraços e anexos.',
  },
  {
    title: 'Vegetação, declive e visibilidade',
    description:
      'Terrenos limpos medem-se rapidamente por GNSS RTK; parcelas com árvores densas ou silvas exigem mais estações de Estação Total para garantir precisão ao centímetro.',
  },
  {
    title: 'Finalidade e peças técnicas exigidas',
    description:
      'Uma conferência simples de área ou BUPi tem requisitos diferentes de um levantamento planialtimétrico completo para licenciamento camarário ou implantação de pilares.',
  },
  {
    title: 'Número de deslocações à obra',
    description:
      'Levantamentos ficam normalmente concluídos numa visita ao local; implantações por fases (valas/sapatas, muros, soleira, telas finais) são orçamentadas conforme as idas previstas.',
  },
] as const;

export const BRAGA_FAQS = [
  {
    question: 'A área na Caderneta Predial é diferente da área real do terreno em Braga. Como se resolve?',
    answer:
      'É uma situação muito frequente em registos antigos feitos por estimativa. Vamos ao terreno medir a área verdadeira entre muros ou marcos e emitimos a planta georreferenciada em ETRS89 com Termo de Responsabilidade para corrigir os metros quadrados nas Finanças, na Conservatória e no BUPi.',
  },
  {
    question: 'O arquiteto pediu um levantamento topográfico para a Câmara Municipal de Braga. O que está incluído?',
    answer:
      'Inclui todo o levantamento planialtimétrico ligado às coordenadas oficiais ETRS89 / PT-TM06 (curvas de nível, cotas, muros, árvores, construções vizinhas, arruamento e infraestruturas visíveis), os ficheiros DWG 2D/3D para o arquiteto e o Termo de Responsabilidade assinado.',
  },
  {
    question: 'O que preciso de enviar para obter orçamento?',
    answer:
      'Basta indicar a freguesia ou localização do terreno (pode enviar o pino do Google Maps no WhatsApp ou a caderneta predial) e o objetivo do trabalho. Analisamos a parcela por imagem aérea e apresentamos o orçamento fechado no próprio dia.',
  },
  {
    question: 'Queremos dividir um terreno de família entre herdeiros. Também marcam os novos limites no local?',
    answer:
      'Sim. Medimos primeiro a propriedade completa para apurar a área total exata, desenhamos a proposta de divisão conforme combinado pela família e regressamos ao terreno para cravar estacas ou marcos nos novos limites.',
  },
  {
    question: 'Quanto tempo demoram a ir ao terreno e a entregar as plantas?',
    answer:
      'Habitualmente agendamos a ida ao terreno em Braga num prazo de 24 a 48 horas úteis. Nos levantamentos correntes de terrenos ou moradias, os ficheiros finais ficam prontos poucos dias após a medição.',
  },
  {
    question: 'O terreno tem silvas, mato ou árvores. Conseguem medir na mesma?',
    answer:
      'Na grande maioria dos casos sim, combinando GPS GNSS RTK com Estação Total ótica a laser, que mede por baixo da copa das árvores. Se houver zonas completamente fechadas onde seja necessário abrir um pequeno trilho nas estremas, avisamos antes.',
  },
  {
    question: 'Fazem a marcação das sapatas e muros para o empreiteiro abrir a obra?',
    answer:
      'Sim. A partir dos projetos aprovados de arquitetura e estabilidade, marcamos à Estação Total os cantos da construção, eixos de pilares, valas de sapatas, muros de vedação e a cota de soleira nos afastamentos licenciados.',
  },
  {
    question: 'Posso acompanhar a medição no dia em que forem ao terreno?',
    answer:
      'Com certeza. Especialmente em quintas, terrenos rústicos ou partilhas com marcos antigos de pedra, é muito útil o proprietário estar presente para indicar as confrontações conhecidas.',
  },
] as const;
