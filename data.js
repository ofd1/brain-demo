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
    perguntas: ['e10', 'e6', 'e9', 'e4'],
  },
  lic: {
    nome: 'Licitação', icon: 'doc', pessoa: 'Helena',
    fontes: ['outlook', 'sharepoint', 'servidor', 'erp'],
    hoje: [
      { id: 'l-ce', fonte: 'servidor', titulo: 'CRF do FGTS vence 15/12', meta: 'antes da sessão do Edital 0152, em 18/12', urg: true, ans: 'l1' },
      { id: 'l-es', fonte: 'outlook',  titulo: 'Órgão respondeu o esclarecimento', meta: 'Edital 0147 · prazo de proposta mantido', ans: 'l2' },
      { id: 'l-re', fonte: 'teams',    titulo: 'Decisão de participar · Edital 0152', meta: 'hoje, 14h · resumo pronto', ans: 'l3' },
    ],
    perguntas: ['l8', 'l6', 'l7', 'l4'],
  },
  cc: {
    nome: 'Custo e controle', icon: 'gauge', pessoa: 'Patrícia',
    fontes: ['erp', 'excel', 'outlook', 'project'],
    hoje: [
      { id: 'c-cb', fonte: 'outlook', titulo: 'Fornecedor de CBUQ reajustou 8%', meta: 'afeta 3 contratos · o que fazer?', urg: true, ans: 'c6' },
      { id: 'c-me', fonte: 'erp',     titulo: 'Medição 06 · Contrato 052', meta: 'conferir até 12/12', ans: 'c3' },
      { id: 'c-fe', fonte: 'teams',   titulo: 'Fechamento do mês', meta: 'hoje, 16h · tabela pronta', ans: 'c3' },
    ],
    perguntas: ['c7', 'c5', 'c6', 'c1'],
  },
  fin: {
    nome: 'Financeiro', icon: 'coin', pessoa: 'Carlos',
    fontes: ['erp', 'excel', 'outlook', 'sharepoint'],
    hoje: [
      { id: 'f-nf', fonte: 'outlook', titulo: 'NF 4471 devolvida pela prefeitura', meta: 'Contrato 033 · falta o nº do empenho', urg: true, ans: 'f3' },
      { id: 'f-cx', fonte: 'teams',   titulo: 'Comitê de caixa', meta: 'amanhã, 9h · previsão pronta', ans: 'f1' },
      { id: 'f-me', fonte: 'erp',     titulo: '3 medições aprovadas sem nota', meta: 'R$ 1,9 mi parados', ans: 'f2' },
    ],
    perguntas: ['f7', 'f5', 'f6', 'f1'],
  },
};

/* Respostas roteirizadas.
   trail: fontes consultadas; txt: texto da IA (digitado primeiro); depois o elemento:
   agenda | inbox | chart | fatos | lista | draft; opcoes: a IA pergunta de volta [rótulo, resposta] */
const RESPOSTAS = {
  /* ---------- Engenharia ---------- */
  e1: {
    tarefa: 't1',
    q: 'Prepare a resposta ao Ofício 018',
    trail: ['outlook', 'servidor', 'teams', 'project'],
    txt: 'O órgão pede a justificativa do atraso da Frente 3, e o prazo vence <b class="hl">quinta, 10/12</b>. Juntei o que sustenta a resposta: a área só foi liberada em 18/04 e o diário de obra registra seis dias de chuva. O rascunho está pronto abaixo.',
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
    txt: 'A reunião do Contrato 052 é hoje às 10h. Cruzei o cronograma, os e-mails do fiscal e as compras, e <b>três pontos pedem decisão</b>. Montei a pauta nesta ordem:',
    lista: [
      ['alert', 'Frente 1 com 9 dias de atraso', 'drenagem refeita após vistoria de 01/12'],
      ['mail', 'Fiscal pediu a Medição 06 até 12/12', 'e-mail de 04/12, sem resposta'],
      ['cart', 'Tubo PEAD 600 mm', 'entrega prevista 15/12, obra precisa dia 14'],
    ],
    acao: 'Enviar pauta aos participantes',
  },
  e3: {
    q: 'O que precisa ser comprado nos próximos 15 dias?',
    trail: ['project', 'excel', 'erp'],
    txt: 'Olhei o cronograma de cada frente contra o estoque e os pedidos em aberto. <b>Quatro itens</b> precisam de pedido até 23/12. O aço da Frente 2 é o mais urgente: faltam 3 dias.',
    chart: { tipo: 'prazo', itens: [
      ['Aço CA-50 · C041 Fr. 2', 3, true], ['Tubo PEAD 600 · C052', 6, false],
      ['CBUQ · C033', 9, false], ['Meio-fio · C058', 15, false],
    ] },
    acao: 'Gerar pedidos de compra (rascunho)',
  },
  e4: {
    q: 'Quais frentes do Contrato 041 estão atrasadas, e por quê?',
    trail: ['project', 'servidor', 'outlook'],
    txt: 'No Contrato 041, <b>duas frentes</b> estão abaixo do previsto. A Frente 3 é a crítica: 48% feitos contra 70% previstos, por causa da liberação tardia da área e da chuva de abril.',
    chart: { tipo: 'avanco', itens: [['Frente 1', 82, 80], ['Frente 2', 64, 61], ['Frente 3', 70, 48], ['Frente 4', 35, 33]] },
    acao: 'Abrir resposta ao Ofício 018', next: 'e1',
  },
  e5: {
    q: 'Quais contratos vencem nos próximos 90 dias?',
    trail: ['erp', 'sharepoint', 'outlook'],
    txt: 'Dois contratos vencem até março. O <b>C027</b> preocupa: vence em 19/01 e o pedido de aditivo ainda não foi feito.',
    lista: [
      ['alert', 'C027 · Ponte do Jamari', 'vence 19/01 · aditivo não solicitado'],
      ['check', 'C045 · Vila Verde', 'vence 02/03 · aditivo em análise no órgão'],
    ],
    acao: 'Rascunhar pedido de aditivo do C027',
  },
  e6: {
    q: 'Como está minha agenda da semana?',
    trail: ['teams', 'outlook', 'project'],
    txt: 'Sua semana tem <b>8 compromissos</b>. O dia mais cheio é quinta, quando a vistoria do órgão no C041 cai no mesmo dia do prazo do Ofício 018. Sugiro fechar a resposta na quarta à tarde, que está livre.',
    agenda: 'eng',
    acao: 'Reservar quarta à tarde',
  },
  e9: {
    q: 'O fiscal cobrou a Medição 06. O que eu faço?',
    trail: ['outlook', 'erp'],
    txt: 'Vi o e-mail do fiscal de 04/12 pedindo a Medição 06 do Contrato 052 até 12/12. Como você quer seguir?',
    opcoes: [['Responder ao fiscal com o prazo', 'e7'], ['Ver onde a medição está parada', 'e8']],
  },
  e7: {
    tarefa: 't2',
    q: 'Responder ao fiscal com o prazo',
    trail: ['outlook', 'erp'],
    txt: 'Preparei a resposta confirmando a entrega até 12/12. Citei que a conferência do custo e controle já está em andamento.',
    draft: 'Prezado fiscal, confirmamos o envio da Medição 06 do Contrato 052 até 12/12. A conferência interna dos quantitativos está em andamento. Permanecemos à disposição.',
    acao: 'Revisar e enviar',
  },
  e8: {
    q: 'Ver onde a medição está parada',
    trail: ['erp', 'excel', 'outlook'],
    txt: 'A Medição 06 está <b>parada na conferência do custo e controle</b> desde sexta. Falta o boletim de quantitativos da Frente 1.',
    lista: [
      ['check', 'Levantamento em campo', 'concluído em 01/12'],
      ['check', 'Boletim enviado ao custo e controle', '03/12'],
      ['alert', 'Conferência', 'falta o quantitativo da Frente 1'],
      ['mail', 'Envio ao fiscal', 'previsto para 12/12'],
    ],
    acao: 'Cobrar o boletim da Frente 1',
  },

  /* ---------- Licitação ---------- */
  l1: {
    q: 'Quais certidões vencem antes da sessão do Edital 0152?',
    trail: ['servidor', 'sharepoint', 'outlook'],
    txt: 'Conferi as certidões no servidor contra a data da sessão. <b>Só o CRF do FGTS</b> vence antes, em 15/12, três dias antes da sessão do Edital 0152.',
    chart: { tipo: 'certidoes', itens: [
      ['CRF FGTS', '15/12', 'vence'], ['CND Federal', '22/02', 'ok'], ['CNDT', '30/03', 'ok'],
      ['Falência', '10/01', 'ok'], ['CND Estadual', '05/01', 'ok'],
    ] },
    acao: 'Pedir renovação ao administrativo',
  },
  l2: {
    q: 'O que o órgão respondeu sobre o Edital 0147?',
    trail: ['outlook', 'sharepoint'],
    txt: 'O órgão respondeu o esclarecimento em 07/12. Aceitou atestado em consórcio, proporcional à participação, e <b>manteve a proposta para 15/12</b>.',
    fatos: [
      ['outlook', 'Resposta do órgão · 07/12', 'Aceita atestado em consórcio, proporcional à participação.'],
      ['sharepoint', 'Checklist do edital', 'Item 9.3 atualizado; nada mais muda.'],
    ],
    acao: 'Atualizar checklist da proposta',
  },
  l3: {
    q: 'Resuma o Edital 0152 para a decisão de hoje',
    trail: ['sharepoint', 'servidor', 'erp'],
    txt: 'O Edital 0152 é de pavimentação, <b>R$ 38,4 mi</b>, com sessão em 18/12. A Conata atende <b>11 das 12 exigências</b>. A que falta é a usina de asfalto a até 50 km da obra.',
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
    txt: 'Separei <b>três obras</b> da Conata parecidas com o Edital 0152, com o BDI de cada uma, para servir de base ao orçamento.',
    lista: [
      ['check', 'C058 · Anel Leste', 'pavimentação 31 mil m² · BDI 24,1%'],
      ['check', 'C033 · Vale do Jatobá', 'pavimentação e drenagem · BDI 23,6%'],
      ['check', 'C027 · Ponte do Jamari', 'acesso e drenagem · BDI 25,0%'],
    ],
    acao: 'Montar base de orçamento',
  },
  l6: {
    q: 'Quais e-mails importantes chegaram esta semana?',
    trail: ['outlook', 'sharepoint'],
    txt: 'Chegaram <b>14 e-mails</b> de órgãos e parceiros esta semana. Separei os 6 que importam. <b>Três pedem resposta</b>, e os rascunhos já estão prontos.',
    inbox: 'lic',
    acao: 'Abrir os 3 rascunhos',
  },
  l7: {
    q: 'Vale a pena entrar no Edital 0152?',
    trail: ['sharepoint', 'erp'],
    txt: 'A Conata atende 11 das 12 exigências. A que falta é a <b>usina de asfalto a até 50 km</b>. Como você quer seguir?',
    opcoes: [['Procurar parceiro com usina', 'l5'], ['Ver o resumo completo do edital', 'l3']],
  },
  l5: {
    q: 'Procurar parceiro com usina',
    trail: ['erp', 'sharepoint', 'outlook'],
    txt: 'Encontrei <b>dois fornecedores</b> com usina a menos de 50 km que já trabalharam com a Conata. O primeiro atendeu o C058 sem nenhum atraso.',
    lista: [
      ['check', 'Asfaltos Vale Norte', '32 km da obra · atendeu o C058 em 2025'],
      ['check', 'Usina Serra Mix', '47 km da obra · atendeu o C033 em 2024'],
    ],
    acao: 'Pedir carta de compromisso',
  },

  /* ---------- Custo e controle ---------- */
  c1: {
    q: 'Como está o orçado contra o realizado de cada obra?',
    trail: ['erp', 'excel', 'project'],
    txt: 'Comparei o orçado com o realizado das cinco obras. O <b>Contrato 052</b> está 11% acima, puxado pelo retrabalho da drenagem e pelo CBUQ. As outras estão dentro.',
    chart: { tipo: 'orcado', itens: [['C041', 14.2, 13.6], ['C052', 9.8, 10.9], ['C033', 7.1, 6.8], ['C045', 5.4, 5.5], ['C058', 12.6, 12.1]] },
    fatos: [
      ['erp', 'Notas de novembro', 'Retrabalho da drenagem: R$ 640 mil.'],
      ['excel', 'Controle C052', 'CBUQ pago 12,6% acima do orçado.'],
    ],
    acao: 'Enviar análise à diretoria',
  },
  c2: {
    q: 'Calcular o impacto nas obras',
    trail: ['outlook', 'erp', 'excel'],
    txt: 'Apliquei os 8% sobre o CBUQ que ainda falta comprar em cada obra. O reajuste custa <b>R$ 412 mil</b> até o fim, e o C052 leva quase metade.',
    chart: { tipo: 'barras', unidade: 'mil', itens: [['C033', 96], ['C052', 188], ['C058', 128]] },
    acao: 'Rascunhar resposta ao fornecedor', next: 'c4',
  },
  c3: {
    q: 'Monte a tabela de resultado do mês',
    trail: ['erp', 'excel', 'project'],
    txt: 'Novembro fechou com <b>margem de 14,8%</b>, perto da meta de 15%. O C052 é o único bem abaixo.',
    chart: { tipo: 'margem', itens: [['C041', 16.2], ['C052', 9.1], ['C033', 17.4], ['C045', 15.0], ['C058', 15.9]], meta: 15 },
    acao: 'Exportar tabela para Excel',
  },
  c4: {
    tarefa: 't4',
    q: 'Negociar com o fornecedor',
    trail: ['sharepoint', 'outlook', 'erp'],
    txt: 'O contrato com o fornecedor só prevê reajuste pelo índice anual, e o último foi em agosto. Rascunhei uma resposta pedindo a <b>manutenção do preço até agosto de 2027</b>.',
    fatos: [['sharepoint', 'Contrato de fornecimento · cl. 7', 'Reajuste anual pelo índice da obra.']],
    draft: 'Prezados, recebemos o comunicado de reajuste de 8% no CBUQ. Conforme a cláusula 7 do contrato de fornecimento, o reajuste é anual e o último foi aplicado em agosto. Solicitamos a manutenção dos preços vigentes até agosto de 2027.',
    acao: 'Revisar e enviar',
  },
  c5: {
    q: 'Como está minha agenda da semana?',
    trail: ['teams', 'outlook', 'erp'],
    txt: 'Sua semana tem <b>6 compromissos</b>. Quinta concentra duas medições e a reunião de resultado com a diretoria, então já adiantei as tabelas para quarta.',
    agenda: 'cc',
    acao: 'Enviar tabelas à diretoria na quarta',
  },
  c6: {
    q: 'O CBUQ subiu 8%. O que eu faço?',
    trail: ['outlook', 'sharepoint'],
    txt: 'Vi o e-mail do fornecedor de hoje, às 8h. Antes de seguir, me diz onde você quer chegar:',
    opcoes: [['Calcular o impacto nas obras', 'c2'], ['Negociar com o fornecedor', 'c4']],
  },

  /* ---------- Financeiro ---------- */
  f1: {
    q: 'O que temos a pagar e a receber esta semana?',
    trail: ['erp', 'excel'],
    txt: 'A semana fecha com saldo de <b>+R$ 2,3 mi</b>. Quinta é o dia apertado: saem R$ 2,9 mi e entram só R$ 0,4 mi.',
    chart: { tipo: 'caixa', itens: [['seg', 3.1, 1.2], ['ter', 0.8, 2.6], ['qua', 2.4, 1.1], ['qui', 0.4, 2.9], ['sex', 4.2, 0.8]] },
    acao: 'Levar ao comitê de caixa',
  },
  f2: {
    q: 'Quais medições estão aprovadas e sem nota?',
    trail: ['erp', 'outlook', 'sharepoint'],
    txt: 'Há <b>R$ 1,9 mi</b> em três medições aprovadas que ainda não viraram nota. A mais antiga, do C045, está parada desde 27/11.',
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
    txt: 'A prefeitura devolveu a NF 4471 porque faltou o <b>número do empenho</b>. Achei o empenho na cláusula 4.2 do contrato e deixei o e-mail pronto.',
    fatos: [
      ['outlook', 'E-mail da prefeitura · 07/12', 'Nota recusada: empenho ausente.'],
      ['sharepoint', 'Contrato 033 · cl. 4.2', 'Empenho 2026NE001287.'],
    ],
    draft: 'Prezados, segue a NF 4471 reemitida com o empenho 2026NE001287, conforme cláusula 4.2 do contrato. Permanecemos à disposição.',
    acao: 'Revisar e enviar',
  },
  f4: {
    q: 'Ver o que dá para adiar',
    trail: ['erp', 'sharepoint'],
    txt: 'Dos pagamentos de quinta, <b>dois podem ir para a semana seguinte</b> sem multa pelo contrato. Isso alivia R$ 1,1 mi no dia.',
    lista: [
      ['check', 'Locação de equipamentos · C041', 'R$ 640 mil · contrato permite até 15 dias'],
      ['check', 'Fornecedor de brita · C058', 'R$ 460 mil · vencimento negociável'],
      ['alert', 'Folha de terceirizados', 'R$ 1,2 mi · não pode mudar'],
    ],
    acao: 'Levar proposta ao comitê de caixa',
  },
  f5: {
    q: 'Quais e-mails importantes chegaram esta semana?',
    trail: ['outlook', 'erp'],
    txt: 'Chegaram <b>11 e-mails</b> financeiros esta semana. <b>Dois pedem ação</b>: a nota devolvida pela prefeitura e a cobrança da locadora.',
    inbox: 'fin',
    acao: 'Abrir os 2 rascunhos',
  },
  f6: {
    q: 'Quinta o caixa fica negativo. O que eu faço?',
    trail: ['erp', 'excel'],
    txt: 'Quinta saem R$ 2,9 mi e entram R$ 0,4 mi. Posso seguir por dois caminhos:',
    opcoes: [['Cobrar as medições sem nota', 'f2'], ['Ver o que dá para adiar', 'f4']],
  },
  /* ---------- pedidos da Conata (slide "Quatro áreas") ---------- */
  e10: {
    pedido: true,
    q: 'Quais são os prazos dos contratos esta semana?',
    trail: ['erp', 'project', 'outlook'],
    txt: 'Esta semana há <b>quatro prazos</b> nos contratos: duas devolutivas ao órgão, uma compra de material e um contrato perto do fim da vigência. O mais apertado é o <b class="hl">Ofício 018, quinta</b>.',
    lista: [
      ['mail', 'C041 · devolutiva do Ofício 018', 'até quinta, 10/12 · rascunho pronto'],
      ['cart', 'C041 · compra do aço da Frente 2', 'pedir até 11/12'],
      ['mail', 'C052 · devolutiva da Medição 06', 'até 12/12'],
      ['alert', 'C027 · vigência do contrato', 'vence 19/01 · aditivo não pedido'],
    ],
    acao: 'Receber isto toda segunda',
  },
  l8: {
    pedido: true,
    q: 'O que o edital exige, e o que a Conata já tem?',
    trail: ['sharepoint', 'servidor', 'erp'],
    txt: 'Li as 212 páginas do Edital 0152 e separei as <b>12 exigências</b>, cada uma com a página. A Conata já tem <b>11</b>. Falta só a usina de asfalto a até 50 km.',
    chart: { tipo: 'checklist', itens: [
      ['Atestado de pavimentação ≥ 20 mil m² · p. 34', 'temos: C033 e C058', true],
      ['Engenheiro com CAT de drenagem · p. 36', 'temos: 3 profissionais', true],
      ['Capital social ≥ 10% do valor · p. 41', 'temos: balanço 2025', true],
      ['Usina de asfalto a até 50 km · p. 58', 'falta', false],
    ] },
    acao: 'Ver as 12 exigências',
  },
  c7: {
    pedido: true,
    q: 'Algum custo passou do limite?',
    trail: ['erp', 'excel'],
    txt: 'Sim, <b>três custos</b> passaram do limite de 5% sobre o orçado, todos no Contrato 052 ou no 041. O CBUQ do 052 é o maior.',
    chart: { tipo: 'limite', limite: 5, itens: [['CBUQ · C052', 12.6], ['Drenagem · C052', 9.4], ['Locação · C041', 6.8], ['Aço · C033', 2.1]] },
    acao: 'Avisar sempre que passar de 5%',
  },
  f7: {
    pedido: true,
    q: 'Como está o Contrato 041: medições e notas?',
    trail: ['erp', 'sharepoint', 'outlook'],
    txt: 'O Contrato 041 tem <b>62% medido</b>. Das oito medições, sete já viraram nota. A Medição 08, de R$ 610 mil, foi aprovada em 01/12 e <b>ainda não tem nota</b>.',
    chart: { tipo: 'tiles', itens: [['Valor do contrato', 'R$ 48,2 mi'], ['Medido', 'R$ 29,9 mi', '62%'], ['Notas emitidas', 'R$ 29,3 mi', '7 de 8'], ['A faturar', 'R$ 610 mil', 'Medição 08', true]] },
    acao: 'Pedir a nota da Medição 08',
  },
};

/* Agendas da semana (07 a 11/12). tipo: reuniao | local | prazo | sug */
const SEMANA = ['seg 07', 'ter 08', 'qua 09', 'qui 10', 'sex 11'];
const HOJE_IDX = 1;
const AGENDAS = {
  eng: [
    [0, '08:00', 'Comitê de obras', 'reuniao'], [0, '14:00', 'Visita · C033', 'local'],
    [1, '10:00', 'Reunião de obra · C052', 'reuniao'], [1, '15:30', 'Alinhamento de compras', 'reuniao'],
    [2, '09:00', 'Vistoria Frente 3 · C041', 'local'], [2, '14:00', 'Resposta ao Ofício 018', 'sug'],
    [3, '08:30', 'Vistoria do órgão · C041', 'local'], [3, '17:00', 'Prazo · Ofício 018', 'prazo'],
    [4, '09:00', 'Medição · C041', 'reuniao'],
  ],
  cc: [
    [0, '09:00', 'Reunião de custos', 'reuniao'],
    [1, '16:00', 'Fechamento do mês', 'reuniao'],
    [2, '10:00', 'Tabelas do fechamento', 'sug'],
    [3, '09:00', 'Medição 06 · C052', 'prazo'], [3, '11:00', 'Medição 11 · C045', 'reuniao'], [3, '15:00', 'Resultado · diretoria', 'reuniao'],
    [4, '10:00', 'Fornecedor de CBUQ', 'reuniao'],
  ],
};
/* Caixas de entrada. tipo: resp (pede resposta) | info */
const INBOX = {
  lic: [
    ['Departamento de Estradas', 'Convocação · Edital 0139', 'Convocamos a empresa a apresentar os documentos até 11/12.', 'ter 09:03', 'resp', 'responder até 11/12'],
    ['Asfaltos Vale Norte', 'Proposta de fornecimento · CBUQ', 'Segue a proposta para a região do Edital 0152.', 'ter 13:22', 'resp', 'rascunho pronto'],
    ['Comissão de Licitação', 'Esclarecimento · Edital 0147', 'Será aceito atestado em consórcio, proporcional à participação.', 'seg 16:12', 'info', 'resumo lido'],
    ['Secretaria de Obras', 'Impugnação respondida · Edital 0152', 'A impugnação foi indeferida e as condições ficam mantidas.', 'ter 11:40', 'info', 'resumo lido'],
    ['Caixa · repasses', 'Pendência documental · C058', 'Solicitamos o envio da ART atualizada do responsável técnico.', 'seg 08:47', 'resp', 'responder até 14/12'],
    ['Cartório', 'Certidão de falência emitida', 'Segue a certidão solicitada, válida até 10/01.', 'seg 10:05', 'info', 'salva no servidor'],
  ],
  fin: [
    ['Secretaria de Fazenda', 'NF 4471 devolvida', 'Nota recusada: ausência do número do empenho.', 'seg 17:02', 'resp', 'rascunho pronto'],
    ['Locadora de máquinas', 'Cobrança · fatura 8812', 'Identificamos fatura em aberto com vencimento em 05/12.', 'ter 09:15', 'resp', 'responder hoje'],
    ['Fiscal do C045', 'Medição 11 aprovada', 'Informamos a aprovação da Medição 11 do contrato.', 'seg 14:20', 'info', 'nota a emitir'],
    ['Contabilidade', 'Fechamento de novembro', 'Segue o balancete preliminar para conferência.', 'ter 12:30', 'info', 'resumo lido'],
    ['Banco', 'Extrato consolidado de novembro', 'Extrato disponível para conciliação.', 'seg 07:00', 'info', 'conciliado'],
  ],
};

/* Regras (rotinas criadas pelos gerentes; ficam no Painel) */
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
  { fonte: 'outlook',  area: 'cc',  txt: 'CBUQ reajustado em 8% pelo fornecedor', quando: 'hoje, 8h', ans: 'c6' },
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
  areas: {
    eng: { share: .41, pessoas: 5, teto: 2000 },
    lic: { share: .22, pessoas: 3, teto: 1200 },
    cc:  { share: .21, pessoas: 3, teto: 1000 },
    fin: { share: .16, pessoas: 3, teto: 800 },
  },
  tetoMin: 300, tetoMax: 3000, tetoPasso: 100,
};

/* Brain: documentos fictícios por fonte e contrato */
const BRAIN = { docs: 18440 };

/* Tarefas: e-mails que pedem resposta, com sugestão da IA e fluxo de aprovação.
   fluxo: [nome, papel]; passo: quantos já aprovaram; status: pend | done | desc */
const TAREFAS = [
  { id: 't1', area: 'eng', de: 'Órgão contratante', titulo: 'Ofício 018 · atraso da Frente 3', quando: '07/12', prazo: 'responder até 10/12', urg: true,
    trecho: 'Solicitamos justificativa formal para o atraso da Frente 3 e a apresentação de novo prazo.',
    fontes: ['outlook', 'servidor', 'teams', 'project'], draft: RESPOSTAS.e1.draft,
    fluxo: [['Rafael', 'engenheiro'], ['Marina', 'gerente do contrato']] },
  { id: 't3', area: 'lic', de: 'Departamento de Estradas', titulo: 'Convocação · Edital 0139', quando: '08/12', prazo: 'responder até 11/12', urg: true,
    trecho: 'Convocamos a empresa a apresentar os documentos de habilitação até 11/12.',
    fontes: ['outlook', 'servidor', 'sharepoint'],
    draft: 'Prezados, encaminhamos em anexo os documentos de habilitação solicitados na convocação do Edital 0139: certidões atualizadas, atestados de capacidade técnica e balanço de 2025. Permanecemos à disposição.',
    fluxo: [['Helena', 'licitação'], ['Diretoria', 'aprovação final']] },
  { id: 't5', area: 'fin', de: 'Locadora de máquinas', titulo: 'Cobrança · fatura 8812', quando: '08/12', prazo: 'responder hoje', urg: true,
    trecho: 'Identificamos a fatura 8812 em aberto, com vencimento em 05/12.',
    fontes: ['outlook', 'erp'],
    draft: 'Prezados, a fatura 8812 foi programada para pagamento em 10/12, junto com a medição aprovada do Contrato 041. Pedimos desconsiderar a cobrança até essa data.',
    fluxo: [['Carlos', 'financeiro']] },
  { id: 't2', area: 'eng', de: 'Fiscal do Contrato 052', titulo: 'Medição 06 · Contrato 052', quando: '04/12', prazo: 'responder até 12/12',
    trecho: 'Solicito o envio da Medição 06 até 12/12.',
    fontes: ['outlook', 'erp'], draft: RESPOSTAS.e7.draft,
    fluxo: [['Rafael', 'engenheiro']] },
  { id: 't4', area: 'cc', de: 'Fornecedor de CBUQ', titulo: 'Reajuste de 8% no CBUQ', quando: '08/12', prazo: 'sem prazo',
    trecho: 'Comunicamos reajuste de 8% nos preços de CBUQ a partir de 01/01/2027.',
    fontes: ['outlook', 'sharepoint', 'erp'], draft: RESPOSTAS.c4.draft,
    fluxo: [['Patrícia', 'custo e controle'], ['Diretoria', 'aprovação final']] },
  { id: 't6', area: 'fin', de: 'Secretaria de Fazenda', titulo: 'NF 4471 reemitida', quando: '07/12', status: 'done', enviado: 'hoje, 09:12',
    trecho: 'Nota recusada: ausência do número do empenho.', fontes: ['outlook', 'erp', 'sharepoint'], draft: RESPOSTAS.f3.draft,
    fluxo: [['Carlos', 'financeiro']] },
  { id: 't7', area: 'eng', de: 'Equipe do Contrato 052', titulo: 'Pauta da reunião de obra', quando: '08/12', status: 'done', enviado: 'hoje, 08:05',
    trecho: 'Reunião de obra hoje, 10h.', fontes: ['teams', 'project', 'outlook'],
    draft: 'Pauta: 1) Frente 1 com 9 dias de atraso; 2) Medição 06 pedida pelo fiscal até 12/12; 3) entrega do tubo PEAD 600 mm.',
    fluxo: [['Rafael', 'engenheiro']] },
];
