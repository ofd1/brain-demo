/* Conteúdo fictício da demo. Nenhum dado real da Conata. */
const HOJE = { dia: 'terça, 08/12', iso: '08/12/2026' };

/* Fontes de dados: k = chave usada em todo o app */
const FONTES = {
  outlook:    { nome: 'Outlook',    logo: 'assets/outlook.svg' },
  teams:      { nome: 'Reuniões',   logo: 'assets/teams.svg' },
  excel:      { nome: 'Planilhas',  logo: 'assets/excel.svg' },
  sharepoint: { nome: 'SharePoint', logo: 'assets/sharepoint.svg' },
  project:    { nome: 'Project',    logo: 'assets/project.svg' },
  servidor:   { nome: 'Servidor',   icon: 'server' },
  erp:        { nome: 'ERP',        icon: 'db' },
};

const CONTRATOS = {
  C041: { nome: 'Av. das Acácias', cidade: 'Belo Horizonte' },
  C052: { nome: 'Rio Candeias',    cidade: 'Porto Velho' },
  C033: { nome: 'Vale do Jatobá',  cidade: 'Belo Horizonte' },
  C045: { nome: 'Vila Verde',      cidade: 'Porto Velho' },
  C027: { nome: 'Ponte do Jamari', cidade: 'Candeias do Jamari' },
  C058: { nome: 'Anel Leste',      cidade: 'Belo Horizonte' },
};

const AREAS = {
  eng: {
    nome: 'Engenharia', icon: 'helmet', pessoa: 'Rafael',
    fontes: ['outlook', 'teams', 'servidor', 'project', 'sharepoint'],
    hoje: [
      { id: 'e-of', fonte: 'outlook', titulo: 'Ofício 018 · justificar atraso da Frente 3', meta: 'Contrato 041 · responder até quinta, 10/12', urg: true, ans: 'e1' },
      { id: 'e-re', fonte: 'teams',   titulo: 'Reunião de obra · Contrato 052', meta: 'hoje, 10h · pauta pronta', ans: 'e2' },
      { id: 'e-co', fonte: 'project', titulo: 'Aço CA-50 da Frente 2', meta: 'pedir até 11/12 para não parar a frente', ans: 'e3' },
    ],
    perguntas: ['e4', 'e3', 'e5'],
  },
  lic: {
    nome: 'Licitação', icon: 'doc', pessoa: 'Helena',
    fontes: ['outlook', 'sharepoint', 'servidor', 'erp'],
    hoje: [
      { id: 'l-ce', fonte: 'servidor', titulo: 'CRF do FGTS vence 15/12', meta: 'antes da sessão do Edital 0152, em 18/12', urg: true, ans: 'l1' },
      { id: 'l-es', fonte: 'outlook',  titulo: 'Órgão respondeu o esclarecimento', meta: 'Edital 0147 · prazo de proposta mantido', ans: 'l2' },
      { id: 'l-re', fonte: 'teams',    titulo: 'Decisão de participar · Edital 0152', meta: 'hoje, 14h · resumo pronto', ans: 'l3' },
    ],
    perguntas: ['l3', 'l1', 'l4'],
  },
  cc: {
    nome: 'Custo e controle', icon: 'gauge', pessoa: 'Patrícia',
    fontes: ['erp', 'excel', 'outlook', 'project'],
    hoje: [
      { id: 'c-cb', fonte: 'outlook', titulo: 'Fornecedor de CBUQ reajustou 8%', meta: 'afeta 3 contratos · impacto calculado', urg: true, ans: 'c2' },
      { id: 'c-me', fonte: 'erp',     titulo: 'Medição 06 · Contrato 052', meta: 'conferir até 12/12', ans: 'c3' },
      { id: 'c-fe', fonte: 'teams',   titulo: 'Fechamento do mês', meta: 'hoje, 16h · tabela pronta', ans: 'c3' },
    ],
    perguntas: ['c1', 'c2', 'c3'],
  },
  fin: {
    nome: 'Financeiro', icon: 'coin', pessoa: 'Carlos',
    fontes: ['erp', 'excel', 'outlook', 'sharepoint'],
    hoje: [
      { id: 'f-nf', fonte: 'outlook', titulo: 'NF 4471 devolvida pela prefeitura', meta: 'Contrato 033 · falta o nº do empenho', urg: true, ans: 'f3' },
      { id: 'f-cx', fonte: 'teams',   titulo: 'Comitê de caixa', meta: 'amanhã, 9h · previsão pronta', ans: 'f1' },
      { id: 'f-me', fonte: 'erp',     titulo: '3 medições aprovadas sem nota', meta: 'R$ 1,9 mi parados', ans: 'f2' },
    ],
    perguntas: ['f1', 'f2', 'f3'],
  },
};

/* Respostas roteirizadas.
   trail: fontes consultadas em ordem; head: manchete; fatos: [fonte, rótulo, texto];
   chart: {tipo, ...}; draft: rascunho; acao: rótulo do botão principal */
const RESPOSTAS = {
  e1: {
    q: 'Prepare a resposta ao Ofício 018',
    trail: ['outlook', 'servidor', 'teams', 'project'],
    head: 'O órgão pede a justificativa do atraso da Frente 3. <b class="hl">Vence quinta, 10/12.</b>',
    fatos: [
      ['outlook', 'Ofício 018 · 07/12', 'Pede justificativa e novo prazo da Frente 3.'],
      ['servidor', 'Diário de obra · abril', 'Seis dias parados por chuva.'],
      ['teams', 'Ata de 22/04', 'Área da Frente 3 liberada só em 18/04.'],
      ['project', 'Cronograma C041', 'Frente 3 com 21 dias de folga consumidos.'],
    ],
    draft: 'Em atenção ao Ofício 018, informamos que a área da Frente 3 foi liberada pelo órgão em 18/04, conforme ata de 22/04, e que houve seis dias de paralisação por chuva registrados no diário de obra. Propomos o novo término da frente para 26/02/2027, mantido o prazo final do contrato.',
    acao: 'Revisar e enviar',
  },
  e2: {
    q: 'Monte a pauta da reunião do Contrato 052',
    trail: ['teams', 'project', 'outlook', 'erp'],
    head: 'Pauta da reunião de hoje, 10h. <b>Três pontos pedem decisão.</b>',
    lista: [
      ['alert', 'Frente 1 com 9 dias de atraso', 'drenagem refeita após vistoria de 01/12'],
      ['mail',  'Fiscal pediu a Medição 06 até 12/12', 'e-mail de 04/12, sem resposta'],
      ['cart',  'Tubo PEAD 600 mm', 'entrega prevista 15/12, obra precisa dia 14'],
    ],
    acao: 'Enviar pauta aos participantes',
  },
  e3: {
    q: 'O que precisa ser comprado nos próximos 15 dias?',
    trail: ['project', 'excel', 'erp'],
    head: '<b>4 itens</b> precisam de pedido até 23/12 para nenhuma frente parar.',
    chart: { tipo: 'prazo', itens: [
      ['Aço CA-50 · C041 Fr. 2', 3, true], ['Tubo PEAD 600 · C052', 6, false],
      ['CBUQ · C033', 9, false], ['Meio-fio · C058', 15, false],
    ] },
    acao: 'Gerar pedidos de compra (rascunho)',
  },
  e4: {
    q: 'Quais frentes do Contrato 041 estão atrasadas, e por quê?',
    trail: ['project', 'servidor', 'outlook'],
    head: '<b>Duas frentes</b> abaixo do previsto. A Frente 3 é a crítica.',
    chart: { tipo: 'avanco', itens: [['Frente 1', 82, 80], ['Frente 2', 64, 61], ['Frente 3', 70, 48], ['Frente 4', 35, 33]] },
    fatos: [
      ['servidor', 'Diário de obra', 'Frente 3: liberação tardia da área e chuva.'],
      ['outlook', 'Ofício 018', 'O órgão já cobrou a justificativa.'],
    ],
    acao: 'Abrir resposta ao Ofício 018', next: 'e1',
  },
  e5: {
    q: 'Quais contratos vencem nos próximos 90 dias?',
    trail: ['erp', 'sharepoint', 'outlook'],
    head: '<b>2 contratos</b> vencem até março. Um ainda sem aditivo pedido.',
    lista: [
      ['alert', 'C027 · Ponte do Jamari', 'vence 19/01 · aditivo não solicitado'],
      ['check', 'C045 · Vila Verde', 'vence 02/03 · aditivo em análise no órgão'],
    ],
    acao: 'Rascunhar pedido de aditivo do C027',
  },
  l1: {
    q: 'Quais certidões vencem antes da sessão do Edital 0152?',
    trail: ['servidor', 'sharepoint', 'outlook'],
    head: '<b>Uma certidão</b> vence antes da sessão de 18/12.',
    chart: { tipo: 'certidoes', itens: [
      ['CRF FGTS', '15/12', 'vence'], ['CND Federal', '22/02', 'ok'], ['CNDT', '30/03', 'ok'],
      ['Falência', '10/01', 'ok'], ['CND Estadual', '05/01', 'ok'],
    ] },
    acao: 'Pedir renovação ao administrativo',
  },
  l2: {
    q: 'O que o órgão respondeu sobre o Edital 0147?',
    trail: ['outlook', 'sharepoint'],
    head: 'Esclarecimento respondido. <b>A proposta continua para 15/12.</b>',
    fatos: [
      ['outlook', 'Resposta do órgão · 07/12', 'Aceita atestado em consórcio, proporcional à participação.'],
      ['sharepoint', 'Checklist do edital', 'Item 9.3 atualizado; nada mais muda.'],
    ],
    acao: 'Atualizar checklist da proposta',
  },
  l3: {
    q: 'Resuma o Edital 0152 para a decisão de hoje',
    trail: ['sharepoint', 'servidor', 'erp'],
    head: 'Edital 0152: pavimentação, <b>R$ 38,4 mi</b>, sessão 18/12. A Conata atende <b>11 de 12</b> exigências.',
    chart: { tipo: 'checklist', itens: [
      ['Atestado pavimentação ≥ 20 mil m²', 'C033 e C058', true],
      ['Capital social ≥ 10%', 'ERP · balanço 2025', true],
      ['Engenheiro com CAT de drenagem', 'acervo de 3 profissionais', true],
      ['Usina de asfalto a até 50 km', 'nenhuma própria na região', false],
    ] },
    acao: 'Ver as 12 exigências com página',
  },
  l4: {
    q: 'Quais obras nossas parecem com o Edital 0152?',
    trail: ['sharepoint', 'erp', 'servidor'],
    head: '<b>Três obras</b> parecidas para basear o orçamento.',
    lista: [
      ['check', 'C058 · Anel Leste', 'pavimentação 31 mil m² · BDI 24,1%'],
      ['check', 'C033 · Vale do Jatobá', 'pavimentação e drenagem · BDI 23,6%'],
      ['check', 'C027 · Ponte do Jamari', 'acesso e drenagem · BDI 25,0%'],
    ],
    acao: 'Montar base de orçamento',
  },
  c1: {
    q: 'Qual obra passou do orçado?',
    trail: ['erp', 'excel', 'project'],
    head: '<b>Contrato 052</b> está 11% acima do orçado. O resto está dentro.',
    chart: { tipo: 'orcado', itens: [['C041', 14.2, 13.6], ['C052', 9.8, 10.9], ['C033', 7.1, 6.8], ['C045', 5.4, 5.5], ['C058', 12.6, 12.1]] },
    fatos: [
      ['erp', 'Notas de novembro', 'Retrabalho da drenagem: R$ 640 mil.'],
      ['excel', 'Controle C052', 'CBUQ pago 12,6% acima do orçado.'],
    ],
    acao: 'Enviar análise à diretoria',
  },
  c2: {
    q: 'Qual o impacto do reajuste de 8% no CBUQ?',
    trail: ['outlook', 'erp', 'excel'],
    head: 'O reajuste custa <b>R$ 412 mil</b> até o fim das obras, em 3 contratos.',
    chart: { tipo: 'barras', unidade: 'mil', itens: [['C033', 96], ['C052', 188], ['C058', 128]] },
    acao: 'Rascunhar resposta ao fornecedor',
  },
  c3: {
    q: 'Monte a tabela de resultado do mês',
    trail: ['erp', 'excel', 'project'],
    head: 'Resultado de novembro: <b>margem de 14,8%</b>, meta de 15%.',
    chart: { tipo: 'margem', itens: [['C041', 16.2], ['C052', 9.1], ['C033', 17.4], ['C045', 15.0], ['C058', 15.9]], meta: 15 },
    acao: 'Exportar tabela para Excel',
  },
  f1: {
    q: 'Quanto entra e sai esta semana?',
    trail: ['erp', 'excel'],
    head: 'Semana com saldo de <b>+R$ 2,3 mi</b>. Quinta é o dia mais apertado.',
    chart: { tipo: 'caixa', itens: [['seg', 3.1, 1.2], ['ter', 0.8, 2.6], ['qua', 2.4, 1.1], ['qui', 0.4, 2.9], ['sex', 4.2, 0.8]] },
    acao: 'Levar ao comitê de caixa',
  },
  f2: {
    q: 'Quais medições estão aprovadas e sem nota?',
    trail: ['erp', 'outlook', 'sharepoint'],
    head: '<b>R$ 1,9 mi</b> em 3 medições aprovadas sem nota emitida.',
    lista: [
      ['coin', 'C045 · Medição 11', 'R$ 920 mil · aprovada em 27/11'],
      ['coin', 'C041 · Medição 08', 'R$ 610 mil · aprovada em 01/12'],
      ['coin', 'C058 · Medição 05', 'R$ 370 mil · aprovada em 03/12'],
    ],
    acao: 'Pedir emissão das notas',
  },
  f3: {
    q: 'Por que a NF 4471 voltou?',
    trail: ['outlook', 'erp', 'sharepoint'],
    head: 'Faltou o <b>número do empenho</b>. Ele está no contrato.',
    fatos: [
      ['outlook', 'E-mail da prefeitura · 07/12', 'Nota recusada: empenho ausente.'],
      ['sharepoint', 'Contrato 033 · cl. 4.2', 'Empenho 2026NE001287.'],
    ],
    draft: 'Prezados, segue a NF 4471 reemitida com o empenho 2026NE001287, conforme cláusula 4.2 do contrato. Permanecemos à disposição.',
    acao: 'Revisar e enviar',
  },
};

/* Skills (rotinas criadas pelos gerentes) */
const SKILLS = [
  { nome: 'Resposta a ofício', area: 'eng', origem: 'outlook', gat: 'Chega ofício do órgão', saida: 'rascunho com histórico', on: true },
  { nome: 'Pauta da reunião de obra', area: 'eng', origem: 'teams', gat: 'Reunião marcada', saida: 'pauta 1h antes', on: true },
  { nome: 'Certidões da licitação', area: 'lic', origem: 'clock', gat: 'Toda segunda, 8h', saida: 'o que vence em 30 dias', on: true },
  { nome: 'Reajuste de fornecedor', area: 'cc', origem: 'outlook', gat: 'E-mail com reajuste', saida: 'impacto por contrato', on: true },
  { nome: 'Caixa da semana', area: 'fin', origem: 'clock', gat: 'Toda sexta, 17h', saida: 'previsão da semana', on: false },
];
const NOVA_SKILL_EX = 'Toda segunda às 7h, me mande as medições aprovadas e sem nota';
const NOVA_SKILL_RES = { nome: 'Medições sem nota', area: 'fin', origem: 'clock', gat: 'Toda segunda, 7h', saida: 'lista no e-mail do Carlos', on: true };

const ALERTAS = [
  { fonte: 'servidor', area: 'lic', txt: 'CRF do FGTS vence antes da sessão do Edital 0152', quando: 'hoje, 7h', ans: 'l1' },
  { fonte: 'outlook',  area: 'cc',  txt: 'CBUQ reajustado em 8% pelo fornecedor', quando: 'hoje, 8h', ans: 'c2' },
  { fonte: 'project',  area: 'eng', txt: 'Aço da Frente 2 precisa de pedido até 11/12', quando: 'ontem', ans: 'e3' },
];

/* Painel */
const PAINEL = {
  horas: 212, horasSemanas: [31, 38, 44, 47, 52],
  prazos: { avisados: 47, total: 48 },
  pessoas: 14,
  usoArea: [['eng', 41], ['lic', 22], ['cc', 21], ['fin', 16]],
  custoBase: 2900, // R$/mês no modelo Equilibrado
  diaMes: 8, diasMes: 31,
  modelos: {
    eco: { nome: 'Econômico', sub: 'rápido e barato', mult: 0.35 },
    equ: { nome: 'Equilibrado', sub: 'recomendado', mult: 1 },
    max: { nome: 'Máximo', sub: 'análises longas', mult: 2.2 },
  },
  tetoMin: 1500, tetoMax: 6500, tetoPasso: 500, tetoInicial: 5000,
};

/* Brain: documentos fictícios por fonte e contrato */
const BRAIN = { docs: 18440 };
