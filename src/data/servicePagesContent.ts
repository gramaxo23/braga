import type { RouteId } from './routes.ts';

export interface ServicePageData {
  routeId: Exclude<RouteId, 'home' | 'precos-orcamento-topografia-braga' | 'sobre-nos' | 'privacidade'>;
  kicker: string;
  lead: string;
  defaultQuoteService: string;
  highlightsTitle: string;
  highlights: string[];
  deliverables: string[];
  bragaContextTitle: string;
  bragaContextParagraphs: string[];
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  relatedLinks: { label: string; href: string }[];
}

export const SERVICE_PAGES: Record<ServicePageData['routeId'], ServicePageData> = {
  'levantamento-topografico-braga': {
    routeId: 'levantamento-topografico-braga',
    kicker: 'Topografia para Arquitetura e Licenciamento · Braga',
    lead: 'Executamos levantamentos topográficos planialtimétricos em Braga georreferenciados no sistema oficial ETRS89 / PT-TM06, preparados para dar entrada na Câmara Municipal de Braga e servir de base direta ao projeto de arquitetura.',
    defaultQuoteService: 'Levantamento Topográfico de Terreno / Lote',
    highlightsTitle: 'O que medimos e representamos no levantamento',
    highlights: [
      'Limites físicos da propriedade: muros, vedações, taludes, marcos e confrontações',
      'Altimetria rigorosa com pontos cotados e curvas de nível a equidistância adequada',
      'Arruamento confinante, passeios, lancis, postes, bocas de incêndio e caixas de saneamento/águas visíveis',
      'Edificações existentes no lote e construções confinantes (cotas de soleira e alturas de empena)',
      'Árvores relevantes, linhas de água, serventias, poços e servidões aparentes',
    ],
    deliverables: [
      'Ficheiro editável AutoCAD (.DWG e .DXF) em 2D e 3D com camadas organizadas',
      'Plantas topográficas em PDF à escala com legenda, quadro de áreas e coordenadas ETRS89',
      'Termo de Responsabilidade assinado e Declaração de habilitação técnica',
      'Cálculo de áreas de terreno, implantação existente e perfis do terreno quando aplicável',
    ],
    bragaContextTitle: 'Requisitos práticos na Câmara Municipal de Braga',
    bragaContextParagraphs: [
      'Nos processos de licenciamento e comunicação prévia submetidos na Câmara Municipal de Braga, as peças desenhadas do projeto devem assentar numa base topográfica rigorosa referenciada ao sistema oficial ETRS89 / PT-TM06.',
      'Nas zonas de encosta de Braga — como Gualtar, Nogueira, Fraião, Tenões, Sobreposta ou Espinho — a correta representação altimétrica e das cotas do arruamento evita retificações posteriores na apreciação do projeto, no cálculo de muros de suporte e na definição da cota de soleira.',
    ],
    steps: [
      {
        title: 'Análise prévia da parcela',
        text: 'Envie o pino de localização no WhatsApp ou a caderneta predial para confirmarmos limites aproximados e orçamento no próprio dia.',
      },
      {
        title: 'Recolha de campo em ETRS89',
        text: 'Levantamento com GNSS RTK de dupla frequência ligado à rede oficial e Estação Total junto a muros, árvores e edifícios.',
      },
      {
        title: 'Desenho CAD e entrega ao projetista',
        text: 'Processamento em gabinete, desenho DWG 2D/3D, emissão de PDFs à escala e Termo de Responsabilidade.',
      },
    ],
    faqs: [
      {
        question: 'O ficheiro DWG já vem pronto para o arquiteto trabalhar?',
        answer:
          'Sim. Entregamos o levantamento em AutoCAD (.DWG) em coordenadas reais ETRS89 / PT-TM06, com layers limpos para altimetria, curvas de nível, planimetria, edificações e infraestruturas.',
      },
      {
        question: 'Incluem o Termo de Responsabilidade exigido no licenciamento?',
        answer:
          'Sim, todos os levantamentos destinados a processos camarários ou pedidos de informação prévia incluem o Termo de Responsabilidade e respetiva declaração técnica.',
      },
      {
        question: 'Qual é o prazo habitual de entrega em Braga?',
        answer:
          'Agendamos a visita ao terreno normalmente em 24 a 48 horas úteis e entregamos as plantas finais poucos dias depois do trabalho de campo.',
      },
      {
        question: 'Também calculam volumes de escavação para terrenos em declive?',
        answer:
          'Sim. Com o levantamento 3D do terreno natural realizamos perfis longitudinais/transversais e comparação de superfícies (MDT) para apurar m³ de corte e aterro.',
      },
    ],
    relatedLinks: [
      { label: 'Implantação de Obra em Braga', href: '/implantacao-de-obra-braga' },
      { label: 'BUPi e Retificação de Áreas', href: '/bupi-retificacao-areas-braga' },
      { label: 'Fatores de Orçamento e Preços', href: '/precos-orcamento-topografia-braga' },
    ],
  },
  'bupi-retificacao-areas-braga': {
    routeId: 'bupi-retificacao-areas-braga',
    kicker: 'Cadastro Predial, Finanças e BUPi · Braga',
    lead: 'Medimos a área real da sua propriedade em Braga e preparamos toda a documentação topográfica georreferenciada para retificação de áreas nas Finanças, na Conservatória do Registo Predial e no Balcão Único do Prédio (BUPi).',
    defaultQuoteService: 'Retificação de Áreas (Finanças / Conservatória / BUPi)',
    highlightsTitle: 'Quando é necessário retificar a área do terreno',
    highlights: [
      'A Caderneta Predial ou o Registo Predial indicam uma área muito inferior ou superior à realidade medida entre muros',
      'Vai comprar, vender ou hipotecar um imóvel e o banco ou notário exige acerto prévio da área documental',
      'Precisa de submeter ou corrigir a Representação Gráfica Georreferenciada (RGG) no BUPi',
      'Pretende harmonizar a descrição das Finanças com a da Conservatória antes de licenciar ou construir',
    ],
    deliverables: [
      'Levantamento topográfico rigoroso do perímetro e confrontações reais no terreno',
      'Ficheiros georreferenciados compatíveis com BUPi / RGG (Shapefile / GML / DWG em ETRS89)',
      'Planta topográfica em PDF com quadro comparativo (área registada vs. área real levantada)',
      'Termo de Responsabilidade técnico para instrução de processo nas Finanças e Conservatória',
    ],
    bragaContextTitle: 'Realidade das matrizes rústicas e mistas em Braga',
    bragaContextParagraphs: [
      'Em freguesias de Braga com forte tradição agrícola e de minifúndio — como Palmeira, Adaúfe, Merelim, Mire de Tibães, Celeirós, Tadim, Priscos ou Espinho — grande parte das inscrições matriciais antigas tem áreas declaradas por estimativa há décadas.',
      'A medição direta no local, preferencialmente acompanhada pelo proprietário para identificar marcos de pedra, valos e muros antigos, permite apurar a área exata e entregar ao solicitador, advogado ou balcão BUPi peças técnicas claras e sem margem para dúvidas.',
    ],
    steps: [
      {
        title: 'Conferência documental prévia',
        text: 'Analisamos a localização e, caso já possua, a Caderneta Predial ou certidão permanente para enquadrar a divergência.',
      },
      {
        title: 'Medição dos limites reais no terreno',
        text: 'Levantamento de precisão de todos os vértices, muros, vedações e marcos da propriedade.',
      },
      {
        title: 'Emissão das peças para Finanças / BUPi',
        text: 'Entrega da planta georreferenciada, ficheiros digitais RGG e Termo de Responsabilidade.',
      },
    ],
    faqs: [
      {
        question: 'Posso estar presente no terreno para mostrar os marcos ao topógrafo?',
        answer:
          'Sim, e em propriedades rústicas ou sem vedação completa é altamente recomendável para garantir que levantamos exatamente os limites reconhecidos.',
      },
      {
        question: 'Entregam os ficheiros necessários para submeter no BUPi?',
        answer:
          'Sim. Fornecemos o polígono georreferenciado em ETRS89 / PT-TM06 nos formatos aceites pela plataforma BUPi e pelas entidades registais.',
      },
      {
        question: 'E se a diferença de área ultrapassar os limites de tolerância simples?',
        answer:
          'O levantamento topográfico e o Termo de Responsabilidade são precisamente a peça técnica base exigida pelo solicitador, notário ou conservatória para os procedimentos de retificação de área.',
      },
      {
        question: 'Trabalham diretamente com solicitadores e advogados em Braga?',
        answer:
          'Sim, coordenamos frequentemente o formato e o conteúdo das plantas diretamente com o solicitador ou advogado responsável pela escritura.',
      },
    ],
    relatedLinks: [
      { label: 'Partilhas e Demarcação de Estremas', href: '/partilhas-demarcacao-estremas-braga' },
      { label: 'Levantamento Topográfico para Câmara', href: '/levantamento-topografico-braga' },
      { label: 'Fatores de Orçamento e Preços', href: '/precos-orcamento-topografia-braga' },
    ],
  },
  'implantacao-de-obra-braga': {
    routeId: 'implantacao-de-obra-braga',
    kicker: 'Apoio Técnico a Estaleiro e Construção · Braga',
    lead: 'Passamos o projeto licenciado do papel para o terreno em Braga com precisão milimétrica à Estação Total. Marcamos cantos da construção, eixos de pilares, sapatas, muros de vedação e cotas de soleira, assegurando também as telas finais de obra.',
    defaultQuoteService: 'Implantação e Marcação de Obra',
    highlightsTitle: 'Trabalhos de topografia em obra',
    highlights: [
      'Implantação inicial dos vértices da moradia, edifício ou pavilhão conforme afastamentos licenciados',
      'Piquetagem de eixos estruturais, valas de fundação e sapatas antes da betonagem',
      'Transferência e materialização da cota de soleira (referência de nível em estaleiro)',
      'Marcação de alinhamentos de muros de vedação, acessos e infraestruturas exteriores',
      'Levantamento de telas finais e cadastro de redes para encerramento da obra',
    ],
    deliverables: [
      'Materialização física no terreno com estacas, pregos topográficos e referências de cota',
      'Verificação de conformidade dos afastamentos às estremas e ao eixo da via',
      'Auto ou planta de implantação com registo das referências deixadas em obra',
      'Telas finais em DWG e PDF georreferenciadas para pedido de autorização de utilização',
    ],
    bragaContextTitle: 'Evitar erros de implantação e embargos em obra',
    bragaContextParagraphs: [
      'Um erro de alguns centímetros no alinhamento de um muro ou na cota de soleira de uma moradia pode comprometer os afastamentos regulamentares face ao projeto aprovado na Câmara Municipal de Braga e atrasar o fecho da obra.',
      'Trabalhamos lado a lado com empreiteiros, diretores de obra e donos de obra em Braga — desde a abertura de caboucos até ao levantamento final das infraestruturas executadas.',
    ],
    steps: [
      {
        title: 'Receção dos projetos em DWG',
        text: 'Recebemos os ficheiros de arquitetura e estabilidade e verificamos o enquadramento sobre o levantamento original.',
      },
      {
        title: 'Marcação à Estação Total',
        text: 'Ida ao estaleiro para marcar cantos, eixos, sapatas e cota de soleira em coordenação com o encarregado da obra.',
      },
      {
        title: 'Acompanhamento e telas finais',
        text: 'Verificações pontuais em fase de estrutura/muros e levantamento final no término da construção.',
      },
    ],
    faqs: [
      {
        title: 'O que precisam de receber antes da marcação em obra?' } as never,
    ] as never,
    relatedLinks: [
      { label: 'Levantamento Topográfico em Braga', href: '/levantamento-topografico-braga' },
      { label: 'Fatores de Orçamento e Preços', href: '/precos-orcamento-topografia-braga' },
      { label: 'Sobre o Gabinete em Braga', href: '/sobre-nos' },
    ],
  },
  'partilhas-demarcacao-estremas-braga': {
    routeId: 'partilhas-demarcacao-estremas-braga',
    kicker: 'Divisão de Propriedades e Marcos · Braga',
    lead: 'Apoiamos famílias, proprietários e advogados em Braga na medição exata de propriedades para partilhas de herança, projetos de destaque de parcela, reposição de estremas e colocação física de marcos no terreno.',
    defaultQuoteService: 'Demarcação de Estremas / Partilha de Herança',
    highlightsTitle: 'Soluções para divisão e definição de limites',
    highlights: [
      'Medição completa do prédio rústico ou urbano antes da partilha para apurar a área total verdadeira',
      'Desenho técnico de divisão em lotes com áreas iguais ou proporcionais ao acordado pelos herdeiros',
      'Plantas de destaque de parcela (área a destacar e área sobrante) para instrução camarária',
      'Reposição de limites e cravação de estacas ou marcos nos novos vértices de estrema',
      'Peritagens técnicas com sobreposição de plantas antigas e ortofotomapas históricos',
    ],
    deliverables: [
      'Planta geral cotada e propostas de fracionamento com quadro de áreas exatas por quinhão',
      'Peças técnicas para escritura de partilha, divisão de coisa comum ou pedido de destaque',
      'Piquetagem e marcação física no local com acompanhamento dos interessados',
      'Relatório técnico e planta sobreposta em casos de dúvida ou litígio entre confinantes',
    ],
    bragaContextTitle: 'Partilhas familiares e destaques no concelho de Braga',
    bragaContextParagraphs: [
      'Em muitas propriedades familiares em Braga, o terreno nunca foi medido com rigor e os herdeiros precisam de saber exatamente quanto mede antes de acordar a divisão ou destacar um lote para construir.',
      'Trabalhamos com total imparcialidade técnica: medimos primeiro o todo, apresentamos alternativas de divisão em planta respeitando acessos e frentes de estrada e, após acordo, vamos ao terreno marcar os limites no chão.',
    ],
    steps: [
      {
        title: 'Levantamento integral do prédio',
        text: 'Medimos toda a propriedade e confrontações existentes para obter a área real e os acessos.',
      },
      {
        title: 'Estudo e planta de divisão',
        text: 'Elaboramos a planta com os lotes pretendidos e ajustamos as áreas e frentes até validação da família ou técnico.',
      },
      {
        title: 'Piquetagem e marcos no terreno',
        text: 'Regressamos ao local para marcar exatamente os novos vértices com estacas ou marcos.',
      },
    ],
    faqs: [
      {
        question: 'Podem dividir o terreno exatamente em partes iguais em m²?',
        answer:
          'Sim. Calculamos geometricamente as linhas divisórias para que cada parcela resulte com a área exata combinada, mantendo acessos e confrontações claras.',
      },
      {
        question: 'Também preparam plantas para destaque de parcela?',
        answer:
          'Sim, elaboramos o levantamento e as plantas com a delimitação da parcela a destacar e da parcela sobrante conforme exigido pela câmara e pelo notário.',
      },
      {
        question: 'E se houver desacordo com um vizinho sobre onde passa a estrema?',
        answer:
          'Realizamos peritagem técnica cruzando o levantamento atual com plantas antigas, registos prediais e fotografia aérea histórica para fundamentar o limite.',
      },
      {
        question: 'Colocam os marcos no chão no final?',
        answer:
          'Sim, após a aprovação do desenho de divisão, fazemos a marcação rigorosa de cada vértice no terreno.',
      },
    ],
    relatedLinks: [
      { label: 'BUPi e Retificação de Áreas', href: '/bupi-retificacao-areas-braga' },
      { label: 'Levantamento Topográfico em Braga', href: '/levantamento-topografico-braga' },
      { label: 'Fatores de Orçamento e Preços', href: '/precos-orcamento-topografia-braga' },
    ],
  },
  'levantamento-arquitetonico-braga': {
    routeId: 'levantamento-arquitetonico-braga',
    kicker: 'Levantamento do Existente · Braga',
    lead: 'Executamos levantamentos geométricos rigorosos de moradias antigas, prédios urbanos, lojas e armazéns em Braga — interiores, fachadas, coberturas e pátios — entregando plantas, cortes e alçados fiéis em AutoCAD.',
    defaultQuoteService: 'Levantamento Arquitetónico (Fachadas / Interiores)',
    highlightsTitle: 'O que incluímos no levantamento de edifícios',
    highlights: [
      'Plantas de todos os pisos com espessuras reais de paredes, pilares, escadas e desníveis',
      'Medição rigorosa de vãos de portas e janelas, pés-direitos, vigas e cumeeiras',
      'Desenho fiel de fachadas e empenas (alçados principais, posteriores e laterais)',
      'Cortes transversais e longitudinais para estudo estrutural e de reabilitação',
      'Integração opcional com o levantamento topográfico do logradouro e rua envolvente',
    ],
    deliverables: [
      'Ficheiros AutoCAD (.DWG) organizados por piso, corte e alçado à escala real (1:1)',
      'Desenhos em PDF preparados para entrega ao gabinete de arquitetura ou projetista',
      'Levantamento acoplado às coordenadas oficiais ETRS89 quando integrado com o lote',
    ],
    bragaContextTitle: 'Apoio a projetos de reabilitação e legalização em Braga',
    bragaContextParagraphs: [
      'Na reabilitação de imóveis antigos no centro de Braga (Sé, Cividade, São Vicente, São Victor, Maximinos) ou de habitações tradicionais nas freguesias, raramente existem desenhos antigos fiáveis — e paredes antigas raramente estão a esquadria.',
      'Medir o existente com Estação Total e distanciometria laser evita erros de medição manual em obra e permite ao arquiteto projetar sobre a geometria verdadeira do edifício desde o primeiro dia.',
    ],
    steps: [
      {
        title: 'Visita prévia ou análise de áreas',
        text: 'Indicando a morada, número de pisos e finalidade (remodelação, ampliação ou legalização), damos orçamento fechado no próprio dia.',
      },
      {
        title: 'Medição rigorosa interior e exterior',
        text: 'Levantamento de todos os compartimentos, fachadas, cotas de soleira, beirados e logradouro.',
      },
      {
        title: 'Desenho de plantas, cortes e alçados',
        text: 'Entrega de ficheiros DWG limpos e PDFs prontos para a equipa de projeto.',
      },
    ],
    faqs: [
      {
        question: 'Conseguem ligar o levantamento interior da casa ao levantamento topográfico do terreno?',
        answer:
          'Sim. Fazemos frequentemente o conjunto completo (lote + edifício existente), tudo no mesmo ficheiro DWG e ligado às coordenadas oficiais ETRS89.',
      },
      {
        question: 'Medem fachadas sem precisar de montar andaimes?',
        answer:
          'Sim. Com Estação Total sem prisma (leitura direta a laser), medimos alturas de cornijas, vãos superiores, varandas e telhados a partir da rua ou do logradouro.',
      },
      {
        question: 'Serve para processos de legalização de alterações na Câmara de Braga?',
        answer:
          'Sim, entrega-se a base métrica exata do que está construído para que o arquiteto instrua o processo de legalização.',
      },
      {
        question: 'Quanto tempo demora a medição no local?',
        answer:
          'Dependendo da dimensão e número de divisões, uma moradia corrente fica normalmente medida em meio dia a um dia de campo.',
      },
    ],
    relatedLinks: [
      { label: 'Levantamento Topográfico em Braga', href: '/levantamento-topografico-braga' },
      { label: 'Implantação de Obra em Braga', href: '/implantacao-de-obra-braga' },
      { label: 'Fatores de Orçamento e Preços', href: '/precos-orcamento-topografia-braga' },
    ],
  },
};

// Fix the FAQ item in implantacao-de-obra-braga cleanly
SERVICE_PAGES['implantacao-de-obra-braga'].faqs = [
  {
    question: 'O que precisam de receber antes da marcação em obra?',
    answer:
      'Precisamos dos desenhos finais aprovados em formato DWG (arquitetura e, quando aplicável, planta de fundações/pilares) e que o terreno esteja limpo e acessível para circulação.',
  },
  {
    question: 'Também marcam a cota de soleira para referência do empreiteiro?',
    answer:
      'Sim. Deixamos referências de nível devidamente materializadas em pontos fixos da obra (muros, marcos ou estacas) para controlar escavações e betonagens.',
  },
  {
    question: 'Fazem apenas uma ida ou acompanham várias fases da construção?',
    answer:
      'Adaptamo-nos à obra: desde uma única implantação inicial de eixos e cantos até visitas faseadas para sapatas, muros de vedação e telas finais.',
  },
  {
    question: 'O que são as telas finais de obra?',
    answer:
      'É o levantamento do que foi efetivamente construído (edifício, muros, acessos e infraestruturas exteriores) para confirmar conformidade com o licenciamento na entrega da obra.',
  },
];
