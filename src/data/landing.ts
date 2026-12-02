// Conteúdo da home institucional. Edite aqui para mudar textos, soluções e demos.

// TODO: preencher com o contato real antes de publicar
export const CONTATO = {
  email: "contato@nawell.tech",
  whatsapp: "https://wa.me/55XXXXXXXXXXX",
};

export const AREAS: Record<string, string> = {
  fis: "Fiscal e tributário",
  ia: "Agentes de IA",
  fin: "Mercado financeiro",
  seg: "Seguros",
  aut: "Automações e integrações",
  plat: "Plataforma e cloud",
  pme: "Comércio e PMEs",
  prod: "Produtos e serviços",
};

export type Status = "Em produção" | "Pronto para adaptar" | "Novo";
const P: Status = "Em produção";
const B: Status = "Pronto para adaptar";
const N: Status = "Novo";

// Para mostrar um vídeo real de uma solução, coloque o link em VIDEOS com o título exato.
// Aceita YouTube, Vimeo, Loom ou um arquivo .mp4 (por exemplo em /public/videos/agente.mp4).
export const VIDEOS: Record<string, string> = {
  // "Agente de vendas de licenças": "https://www.youtube.com/watch?v=XXXXXXXX",
};

export const SOLUCOES: { area: string; titulo: string; descricao: string; status: Status }[] = [
  ["fis", "Plataforma de inteligência tributária", "Análise fiscal e trabalhista unificada: EFD, ECF, eSocial e IBS/CBS.", P],
  ["fis", "Serviços de SPED fiscais", "Geração, validação e entrega de EFD ICMS/IPI, Contribuições e demais obrigações.", P],
  ["fis", "Validador de SPED/EFD", "Aponta o registro inconsistente antes da entrega e evita rejeição.", B],
  ["fis", "Extrator de NFS-e", "Lê notas de várias prefeituras e devolve os campos estruturados.", P],
  ["fis", "Invoice to Pay", "Da nota ao pagamento: confere pedido e contrato e libera só o que bate.", B],
  ["fis", "Prontidão para a Reforma", "Diagnóstico de cadastros, NCM e notas para IBS/CBS, com simulação de impacto.", N],
  ["fis", "Copiloto da Reforma Tributária", "Agente que simula IBS/CBS e responde sobre a sua apuração.", N],
  ["fis", "Recuperação de créditos", "Varre SPEDs dos últimos 5 anos atrás de créditos de PIS/Cofins e ICMS não aproveitados.", N],
  ["fis", "Auditoria de eSocial", "Cruza folha, eSocial e EFD-Reinf e aponta divergências antes da fiscalização.", N],
  ["ia", "Agente de vendas de licenças", "Chama a base no WhatsApp, oferece trial, acompanha, cota e entrega o pedido ao comercial.", P],
  ["ia", "Agente especialista corporativo", "Responde sobre normas, produtos e processos internos citando a fonte.", B],
  ["ia", "Agente de dados", "Perguntas em português sobre a sua base, com número e origem.", N],
  ["ia", "Agente SDR", "Qualifica leads e prepara a abordagem antes do vendedor entrar.", B],
  ["ia", "Agente fiscal", "Consulta apuração, SPED e notas direto na plataforma tributária.", N],
  ["ia", "Agente de renovação de software", "Avisa vencimentos, oferece upgrade e cota renovação pelo WhatsApp.", N],
  ["ia", "Agente de cobrança amigável", "Negocia pelo WhatsApp, gera boleto ou Pix e registra no ERP.", N],
  ["ia", "Agente de RH e DP", "Responde colaboradores sobre férias, holerite e benefícios.", N],
  ["ia", "Hub de agentes com governança", "Agentes de atendimento, finanças e TI com registro de cada decisão.", N],
  ["fin", "Central de Inteligência FIDC", "Base única de fundos com painel e série histórica por métrica.", P],
  ["fin", "Coletor do Banco Central", "Selic, CDI, câmbio e IPCA gravados todo dia, com alerta de mudança.", P],
  ["fin", "Monitor FNet", "Aviso quando sai fato relevante, informe ou regulamento de fundo acompanhado.", B],
  ["fin", "Conciliação custódia × carteira", "Cruzamento diário com o custodiante e lista do que não bateu.", B],
  ["fin", "Relatório automático ao cotista", "PL, rentabilidade, inadimplência e subordinação gerados direto da base.", N],
  ["fin", "Alerta de covenants", "Aviso antes de romper limite de subordinação ou concentração.", N],
  ["fin", "Analista de fundos virtual", "Agente que responde sobre a carteira e os fundos acompanhados.", N],
  ["seg", "Conciliação de apólices", "Processa arquivos de cada seguradora e mostra o que falhou e por quê.", P],
  ["seg", "Conciliação de comissões", "Acha o que a seguradora deixou de pagar à corretora.", N],
  ["seg", "Arquitetura de dados para seguradoras", "Desenho-alvo de integração e dados como consultoria de entrada.", P],
  ["seg", "Agente de venda de seguros", "Oferece renovação e produtos para a carteira pelo WhatsApp.", N],
  ["plat", "Centro de Excelência Power Platform", "Governança, inventário de apps e economia de licenças.", P],
  ["plat", "Migração de Databricks entre clouds", "AWS para Azure ou o inverso, com documentação completa.", P],
  ["plat", "Upgrade e sustentação de middleware", "IBM MQ com roteiro testado e suporte contínuo.", P],
  ["plat", "Monitoramento e backup gerenciado", "Alerta de disco, backup testado e relatório mensal.", N],
  ["plat", "FinOps de licenças Microsoft", "Mapeia licenças sem uso e recomenda o plano certo para cada pessoa.", N],
  ["aut", "Integração entre sistemas", "ERP, CRM, SharePoint e Dataverse conversando sem planilha no meio.", P],
  ["aut", "Captura de documentos por e-mail", "Lê anexos que chegam por e-mail, classifica e lança no sistema certo.", N],
  ["aut", "Onboarding de clientes", "Coleta documentos, valida cadastro e cria o cliente nos sistemas.", N],
  ["pme", "Sistema para comércio local", "Vendas, estoque e clientes para lojas e serviços.", B],
  ["pme", "Módulos de automação para PMEs", "Atendimento por WhatsApp, agenda, cobrança e pós-venda avulsos.", B],
  ["prod", "Sovereign Vault", "Custódia, atestação e verificação independente de documentos, com API.", B],
  ["prod", "Auditoria de design e UX", "Revisão priorizada de design, acessibilidade e engenharia.", P],
  ["prod", "Treinamento Data & IA", "Workshop para times entenderem dados e IA antes de investir.", P],
].map(([area, titulo, descricao, status]) => ({ area, titulo, descricao, status: status as Status }));

export type Linha = { tipo: "eu" | "bot" | "sys" | "ok" | "erro" | "info"; texto: string };

export const DEMOS: {
  rotulo: string; app: string; tela: "chat" | "painel"; area: string; titulo: string; descricao: string; resultado: string; linhas: Linha[];
}[] = [
  {
    rotulo: "Agente de vendas no WhatsApp", app: "WhatsApp Business · Agente Nawell", tela: "chat",
    area: "Agentes de IA · Em produção", titulo: "Do trial ao pedido, sem ninguém do comercial no meio",
    descricao: "O agente chama clientes da base, libera o trial da licença Microsoft, acompanha o uso, pergunta a opinião e envia a cotação. O pedido chega ao comercial já precificado.",
    resultado: "a base inteira trabalhada sem aumentar o time.",
    linhas: [
      { tipo: "bot", texto: "Oi, Carla! Vi que vocês usam o Microsoft 365. Quer testar o Copilot por 30 dias, sem custo?" },
      { tipo: "eu", texto: "Quero sim!" },
      { tipo: "bot", texto: "Pronto, trial liberado para 5 usuários. Volto em uma semana para ver como está indo." },
      { tipo: "sys", texto: "— 7 dias depois —" },
      { tipo: "bot", texto: "Como está sendo o uso? De 0 a 10, quanto ajudou o time?" },
      { tipo: "eu", texto: "9. O financeiro adorou." },
      { tipo: "bot", texto: "Ótimo! Já te mando a cotação das 5 licenças anuais. Posso gerar o pedido?" },
      { tipo: "eu", texto: "Pode gerar." },
      { tipo: "sys", texto: "Pedido enviado ao comercial · precificado · aguardando assinatura" },
    ],
  },
  {
    rotulo: "Validação de SPED", app: "Plataforma de inteligência tributária", tela: "painel",
    area: "Fiscal e tributário · Em produção", titulo: "SPED conferido antes de ir para a Receita",
    descricao: "A plataforma lê a EFD, cruza com as notas e aponta exatamente qual registro vai causar rejeição ou autuação.",
    resultado: "entrega sem retrabalho e sem multa por inconsistência.",
    linhas: [
      { tipo: "sys", texto: "EFD ICMS/IPI · competência 10/2026 · 48.312 registros" },
      { tipo: "ok", texto: "Bloco 0 · cadastros de participantes e itens" },
      { tipo: "ok", texto: "Bloco C · notas de entrada e saída conferidas com XML" },
      { tipo: "erro", texto: "C170 linha 18.402 · CST 060 com ICMS destacado: crédito indevido de R$ 1.284,50" },
      { tipo: "ok", texto: "Bloco E · apuração de ICMS fechada" },
      { tipo: "erro", texto: "E111 · ajuste sem código válido para SP" },
      { tipo: "ok", texto: "Simulação IBS/CBS 2026 · alíquota-teste aplicada" },
      { tipo: "sys", texto: "2 pendências · relatório enviado ao fiscal" },
    ],
  },
  {
    rotulo: "Extração de NFS-e", app: "Caixa de entrada · Robô de notas", tela: "painel",
    area: "Automações e integrações · Em produção", titulo: "A nota chega por e-mail e já sai lançada",
    descricao: "O robô lê o PDF ou XML da NFS-e de qualquer prefeitura, extrai os campos, confere com o pedido e lança no ERP.",
    resultado: "contas a pagar sem digitação.",
    linhas: [
      { tipo: "sys", texto: "Novo e-mail · NFS-e anexada" },
      { tipo: "info", texto: "Prefeitura identificada: São Paulo" },
      { tipo: "info", texto: "CNPJ prestador · 12.345.678/0001-90" },
      { tipo: "info", texto: "Valor do serviço · R$ 18.500,00 · ISS retido R$ 925,00" },
      { tipo: "ok", texto: "Pedido de compra 4471 encontrado · valores conferem" },
      { tipo: "ok", texto: "Lançado no ERP · vencimento 15/12/2026" },
      { tipo: "sys", texto: "Tempo total: 9 segundos" },
    ],
  },
  {
    rotulo: "Monitor de fundos (FIDC)", app: "Central de Inteligência FIDC", tela: "painel",
    area: "Mercado financeiro · Em produção", titulo: "Os fundos vigiados o dia inteiro",
    descricao: "Dados do Banco Central, do FNet e do custodiante chegam sozinhos à base. Quando algo sai do esperado, o gestor é avisado.",
    resultado: "nenhum fato relevante ou limite passa despercebido.",
    linhas: [
      { tipo: "sys", texto: "06:00 · coleta diária iniciada" },
      { tipo: "ok", texto: "Banco Central · CDI e Selic atualizados" },
      { tipo: "ok", texto: "Custodiante · posição de 32 fundos carregada" },
      { tipo: "ok", texto: "Conciliação custódia × carteira · 32 de 32 conferem" },
      { tipo: "erro", texto: "FNet · fato relevante publicado: FIDC Exemplo II" },
      { tipo: "erro", texto: "Subordinação FIDC Exemplo IV em 21,3% · limite 20%" },
      { tipo: "sys", texto: "Alerta enviado ao gestor no Teams e por e-mail" },
    ],
  },
];

export const ETAPAS = [
  { titulo: "Diagnóstico", prazo: "1 a 2 semanas", texto: "Mapeamos processo, sistemas e onde está o ganho." },
  { titulo: "Piloto", prazo: "2 a 6 semanas", texto: "Solução rodando com dados reais e resultado medido." },
  { titulo: "Escala", prazo: "Contínuo", texto: "Outras áreas, governança e manual de uso." },
  { titulo: "Sustentação", prazo: "Mensal", texto: "Monitoramos, ajustamos e evoluímos juntos." },
];

// Qual demonstração completa abre ao clicar em cada solução (índice em DEMOS).
export const DEMO_POR_SOLUCAO: Record<string, number> = {
  "Agente de vendas de licenças": 0,
  "Agente de renovação de software": 0,
  "Serviços de SPED fiscais": 1,
  "Validador de SPED/EFD": 1,
  "Plataforma de inteligência tributária": 1,
  "Extrator de NFS-e": 2,
  "Invoice to Pay": 2,
  "Captura de documentos por e-mail": 2,
  "Central de Inteligência FIDC": 3,
  "Monitor FNet": 3,
  "Alerta de covenants": 3,
  "Conciliação custódia × carteira": 3,
};

// Simulação genérica por área, usada quando a solução não tem demo própria nem vídeo.
export const SIMULACAO_POR_AREA: Record<string, { app: string; tela: "chat" | "painel"; linhas: Linha[] }> = {
  fis: { app: "Plataforma de inteligência tributária", tela: "painel", linhas: [
    { tipo: "sys", texto: "Arquivos recebidos · EFD, XMLs e cadastros" },
    { tipo: "ok", texto: "Leitura e validação dos layouts oficiais" },
    { tipo: "ok", texto: "Cruzamento entre notas, apuração e cadastros" },
    { tipo: "erro", texto: "3 pontos de atenção encontrados" },
    { tipo: "ok", texto: "Impacto calculado no regime atual e em IBS/CBS" },
    { tipo: "sys", texto: "Relatório pronto para o time fiscal" } ] },
  ia: { app: "WhatsApp Business · Agente Nawell", tela: "chat", linhas: [
    { tipo: "eu", texto: "Oi, preciso de ajuda com uma dúvida." },
    { tipo: "bot", texto: "Claro! Já consultei seus dados aqui. Pode me contar?" },
    { tipo: "eu", texto: "Qual a situação do meu pedido e o próximo passo?" },
    { tipo: "bot", texto: "Seu pedido está aprovado. O próximo passo é a assinatura; te envio o link agora." },
    { tipo: "sys", texto: "Atendimento registrado no CRM · encaminhado ao responsável" } ] },
  fin: { app: "Central de Inteligência FIDC", tela: "painel", linhas: [
    { tipo: "sys", texto: "Coleta automática iniciada" },
    { tipo: "ok", texto: "Fontes oficiais e custodiante atualizados" },
    { tipo: "ok", texto: "Indicadores dos fundos recalculados" },
    { tipo: "erro", texto: "1 indicador fora do limite configurado" },
    { tipo: "sys", texto: "Alerta e relatório enviados ao gestor" } ] },
  seg: { app: "Conciliação de seguros", tela: "painel", linhas: [
    { tipo: "sys", texto: "Arquivos de 6 seguradoras recebidos" },
    { tipo: "ok", texto: "Apólices e parcelas lidas e padronizadas" },
    { tipo: "ok", texto: "Conferência com o sistema da corretora" },
    { tipo: "erro", texto: "14 itens divergentes · motivo identificado em cada um" },
    { tipo: "sys", texto: "Painel atualizado e pendências abertas" } ] },
  aut: { app: "Orquestrador de integrações", tela: "painel", linhas: [
    { tipo: "sys", texto: "Novo evento recebido" },
    { tipo: "info", texto: "Dados extraídos e classificados" },
    { tipo: "ok", texto: "Regras de negócio aplicadas" },
    { tipo: "ok", texto: "Registro criado no ERP e no CRM" },
    { tipo: "sys", texto: "Fluxo concluído sem intervenção manual" } ] },
  plat: { app: "Painel de plataforma e cloud", tela: "painel", linhas: [
    { tipo: "sys", texto: "Inventário do ambiente iniciado" },
    { tipo: "ok", texto: "Recursos, apps e licenças mapeados" },
    { tipo: "erro", texto: "Itens sem uso e riscos identificados" },
    { tipo: "ok", texto: "Plano de ação e governança gerados" },
    { tipo: "sys", texto: "Monitoramento contínuo ativado" } ] },
  pme: { app: "Sistema do comércio", tela: "chat", linhas: [
    { tipo: "eu", texto: "Vocês têm horário amanhã à tarde?" },
    { tipo: "bot", texto: "Temos às 14h e às 16h. Qual prefere?" },
    { tipo: "eu", texto: "16h." },
    { tipo: "bot", texto: "Agendado! Te mando um lembrete amanhã de manhã." },
    { tipo: "sys", texto: "Agenda, cliente e cobrança atualizados" } ] },
  prod: { app: "Entrega Nawell", tela: "painel", linhas: [
    { tipo: "sys", texto: "Diagnóstico iniciado" },
    { tipo: "ok", texto: "Levantamento e análise concluídos" },
    { tipo: "ok", texto: "Recomendações priorizadas" },
    { tipo: "sys", texto: "Relatório e próximos passos entregues" } ] },
};
