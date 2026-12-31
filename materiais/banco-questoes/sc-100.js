export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 E5.\nO Diretor de Conformidade planeja aprimorar o gerenciamento de privacidade no ambiente de trabalho.\nVocê precisa recomendar uma solução para aprimorar o gerenciamento de privacidade. A solução deve atender aos seguintes requisitos:\n• Identificar dados pessoais não utilizados e capacitar os usuários a tomar decisões inteligentes sobre o tratamento de dados.\n• Fornecer notificações e orientações aos usuários quando alguém enviar dados pessoais no Microsoft Teams.\n• Fornecer aos usuários recomendações para mitigar riscos de privacidade.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Conformidade de comunicação no gerenciamento de riscos internos",
      "Microsoft Viva Insights",
      "Gerenciamento de Riscos de Privacidade no Microsoft Priva",
      "Descoberta Eletrônica Avançada (eDiscovery Premium)"
    ],
    "resposta": 2,
    "explicacao": "O Gerenciamento de Riscos de Privacidade no Microsoft Priva permite configurar políticas para identificar dados pessoais não utilizados, detectar superexposição de dados e enviar notificações em tempo real com orientações de mitigação diretamente no Microsoft Teams. O Viva Insights foca em hábitos de produtividade, a conformidade de comunicação monitora violações de código de conduta e a Descoberta Eletrônica Avançada é voltada para investigações jurídicas.",
    "link": "https://learn.microsoft.com/pt-br/privacy/priva/risk-management",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado.\nAlertas de atividade suspeita de autenticação estão aparecendo no painel de proteções de carga de trabalho.\nVocê precisa recomendar uma solução para avaliar e corrigir os alertas usando automação de fluxo de trabalho. A solução deve minimizar o esforço de desenvolvimento.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Webhooks do Azure Monitor",
      "Hubs de Eventos do Azure (Azure Event Hubs)",
      "Aplicativos do Azure Functions",
      "Aplicativos Lógicos do Azure (Azure Logic Apps)"
    ],
    "resposta": 3,
    "explicacao": "O recurso de automação de fluxo de trabalho do Microsoft Defender for Cloud integra-se nativamente aos Aplicativos Lógicos do Azure (Azure Logic Apps) para disparar fluxos automatizados em resposta a alertas de segurança, recomendações e alterações de conformidade com mínimo esforço de código. O Azure Functions exigiria maior esforço de desenvolvimento personalizado.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/workflow-automation",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 03
  {
    "tipo": "multipla",
    "texto": "Sua empresa está movendo uma solução de big data para o Azure.\nA empresa planeja usar as seguintes cargas de trabalho de armazenamento:\n• Contêineres de blobs do Armazenamento do Azure\n• Azure Data Lake Storage Gen2\n• Compartilhamentos de arquivos do Armazenamento do Azure\n• Armazenamento em Disco do Azure (Azure Disk Storage)\nQuais duas cargas de trabalho de armazenamento oferecem suporte à autenticação usando o Microsoft Entra ID? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Compartilhamentos de arquivos do Armazenamento do Azure",
      "Armazenamento em Disco do Azure (Azure Disk Storage)",
      "Contêineres de blobs do Armazenamento do Azure",
      "Azure Data Lake Storage Gen2"
    ],
    "respostas": [2, 3],
    "explicacao": "Tanto os contêineres de blobs do Armazenamento do Azure quanto o Azure Data Lake Storage Gen2 oferecem suporte nativo à autorização de solicitações via OAuth 2.0 com o Microsoft Entra ID e Azure RBAC. O Armazenamento em Disco não usa autenticação do Microsoft Entra para acesso a dados no disco, e os compartilhamentos de arquivos tradicionalmente exigem integração com serviços de domínio para autenticação baseada em identidade via SMB.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/blobs/authorize-access-azure-active-directory",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 04
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa está migrando dados para o Azure. Os dados contêm Informações de Identificação Pessoal (PII).\nA empresa planeja usar a Proteção de Informações da Microsoft (Microsoft Information Protection) para os dados PII armazenados no Azure.\nVocê precisa recomendar uma solução para descobrir dados PII em risco nos recursos do Azure.\nO que você deve incluir na recomendação? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para conectar as fontes de dados do Azure à Proteção de Informações da Microsoft:",
        "opcoes": [
          "Microsoft Purview",
          "Prevenção contra perda de dados de ponto de extremidade (Endpoint DLP)",
          "Microsoft Defender for Cloud Apps",
          "Proteção de Informações da Microsoft (Microsoft Information Protection)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Para fazer a triagem de alertas de segurança relacionados a recursos que contêm dados PII:",
        "opcoes": [
          "Azure Monitor",
          "Prevenção contra perda de dados de ponto de extremidade (Endpoint DLP)",
          "Microsoft Defender for Cloud",
          "Microsoft Defender for Cloud Apps"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Microsoft Purview conecta-se às fontes de dados do Azure para realizar descoberta automatizada, classificação e aplicação de rótulos de confidencialidade da Proteção de Informações da Microsoft. A integração do Microsoft Purview com o Microsoft Defender for Cloud permite priorizar e fazer a triagem de alertas de segurança em recursos que armazenam dados confidenciais como PII.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/concept-data-sensitivity-overview",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 05
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Microsoft 365 E5 e uma assinatura do Azure.\nVocê está projetando uma implantação da Microsoft.\nVocê precisa recomendar uma solução para a equipe de operações de segurança. A solução deve incluir exibições personalizadas e um painel para analisar eventos de segurança.\nO que você deve recomendar usar no Microsoft Sentinel?",
    "opcoes": [
      "notebooks",
      "guias estratégicos (playbooks)",
      "pastas de trabalho (workbooks)",
      "inteligência contra ameaças (threat intelligence)"
    ],
    "resposta": 2,
    "explicacao": "As pastas de trabalho (workbooks) do Microsoft Sentinel oferecem painéis interativos, tabelas e gráficos personalizáveis para visualizar e analisar eventos e logs de segurança. Notebooks são usados para investigação avançada com código, playbooks servem para automação de resposta (SOAR) e inteligência contra ameaças fornece indicadores de comprometimento.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/monitor-your-data",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 06
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 e usa o Microsoft Defender for Identity.\nVocê foi informado sobre incidentes relacionados a identidades comprometidas.\nVocê precisa recomendar uma solução para expor diversas contas como iscas para que invasores tentem explorá-las. Quando os invasores tentarem explorar essas contas, um alerta deverá ser disparado.\nQual recurso do Defender for Identity você deve incluir na recomendação?",
    "opcoes": [
      "rótulos de confidencialidade (sensitivity labels)",
      "marcas de usuário personalizadas (custom user tags)",
      "sensores autônomos (standalone sensors)",
      "marcas de entidade honeytoken (honeytoken entity tags)"
    ],
    "resposta": 3,
    "explicacao": "As marcas de entidade honeytoken no Microsoft Defender for Identity designam contas ou dispositivos chamariz (armadilhas) que não têm uso legítimo; qualquer tentativa de autenticação ou interação associada a essas entidades dispara automaticamente um alerta de segurança. Marcas personalizadas servem apenas para filtragem e categorização em investigações.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/entity-tags",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 07
  {
    "tipo": "unica",
    "texto": "Sua empresa está movendo todas as cargas de trabalho locais para o Azure e o Microsoft 365.\nVocê precisa projetar uma estratégia de orquestração, automação e resposta de segurança (SOAR) no Microsoft Sentinel que atenda aos seguintes requisitos:\n• Minimizar a intervenção manual dos analistas de operações de segurança\n• Oferecer suporte à triagem de alertas em canais do Microsoft Teams\nO que você deve incluir na estratégia?",
    "opcoes": [
      "KQL",
      "guias estratégicos (playbooks)",
      "conectores de dados (data connectors)",
      "pastas de trabalho (workbooks)"
    ],
    "resposta": 1,
    "explicacao": "Os guias estratégicos (playbooks) do Microsoft Sentinel são baseados nos Aplicativos Lógicos do Azure e implementam capacidades de SOAR, permitindo automatizar ações de resposta e enviar notificações ou cartões interativos para triagem de alertas em canais do Microsoft Teams. KQL é a linguagem de consulta, conectores ingerem logs e workbooks fornecem visualização.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/automate-responses-with-playbooks",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 08
  {
    "tipo": "multipla",
    "texto": "Você possui uma assinatura do Azure que contém máquinas virtuais, contas de armazenamento e bancos de dados SQL do Azure.\nTodos os recursos passam por backup várias vezes ao dia usando o Backup do Azure (Azure Backup).\nVocê está desenvolvendo uma estratégia de proteção contra ataques de ransomware.\nVocê precisa recomendar quais controles devem ser habilitados para garantir que o Backup do Azure possa ser usado para restaurar os recursos em caso de um ataque de ransomware bem-sucedido.\nQuais dois controles você deve incluir na recomendação? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Habilitar a exclusão reversível (soft delete) para backups.",
      "Exigir PINs para operações críticas.",
      "Criptografar backups usando chaves gerenciadas pelo cliente (CMKs).",
      "Executar backups offline para o Azure Data Box.",
      "Usar notificações do Azure Monitor quando as configurações de backup forem alteradas."
    ],
    "respostas": [0, 1],
    "explicacao": "A exclusão reversível (soft delete) mantém os dados de backup recuperáveis por um período adicional mesmo após exclusão maliciosa, garantindo a restauração após um ataque de ransomware. Exigir PINs para operações críticas adiciona uma camada de autenticação contra ações destrutivas como desabilitar backups ou excluir pontos de recuperação. Notificações apenas alertam após o fato, e CMKs protegem confidencialidade, não impedem exclusão.",
    "link": "https://learn.microsoft.com/pt-br/azure/backup/security-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 09
  {
    "tipo": "comboboxs",
    "texto": "Você está criando recomendações de segurança para um aplicativo Web do Serviço de Aplicativo do Azure chamado App1. O App1 possui as seguintes especificações:\n• Os usuários solicitarão acesso ao App1 pelo portal Meus Aplicativos (My Apps). Um gerente de recursos humanos aprovará as solicitações.\n• Os usuários se autenticarão usando contas de usuário do Microsoft Entra ID.\nVocê precisa recomendar uma arquitetura de segurança de acesso para o App1.\nO que você deve incluir na recomendação? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para habilitar a autenticação do Microsoft Entra ID para o App1, use:",
        "opcoes": [
          "Aplicativo do Microsoft Entra",
          "Proxy de Aplicativo do Microsoft Entra",
          "Gateway de Aplicativo do Azure (Azure Application Gateway)",
          "Uma identidade gerenciada no Microsoft Entra ID",
          "Microsoft Defender for App Service"
        ],
        "resposta": 0
      },
      {
        "requisito": "Para implementar solicitações de acesso ao App1, use:",
        "opcoes": [
          "Um pacote de acesso no Identity Governance",
          "Uma política de acesso no Microsoft Defender for Cloud Apps",
          "Uma revisão de acesso no Identity Governance",
          "Controle de Aplicativos de Acesso Condicional do Microsoft Entra",
          "Uma política de aplicativo OAuth no Microsoft Defender for Cloud Apps"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Registrar o App1 como um aplicativo do Microsoft Entra permite integrar a autenticação de usuários diretamente ao Microsoft Entra ID (e publicá-lo no portal Meus Aplicativos). Os pacotes de acesso (access packages) do gerenciamento de direitos no Microsoft Entra ID Governance permitem que usuários solicitem acesso de autoatendimento com fluxo de aprovação por gerentes designados.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/entitlement-management-access-package-create",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 10
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa usa o Microsoft Defender for Cloud e o Microsoft Sentinel.\nA empresa está projetando um aplicativo com a seguinte arquitetura: Clientes -> HTTPS -> Gateway de Aplicativo do Azure com Firewall de Aplicativo Web (WAF) -> HTTPS -> Firewall do Azure Premium -> HTTPS -> Máquinas Virtuais do Azure.\nVocê está projetando uma solução de registro em log e auditoria para a arquitetura proposta. A solução deve atender aos seguintes requisitos:\n• Integrar logs do Firewall de Aplicativo Web (WAF) do Azure ao Microsoft Sentinel.\n• Usar o Microsoft Defender for Cloud para revisar alertas das máquinas virtuais.\nO que você deve incluir na solução? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para o WAF:",
        "opcoes": [
          "A extensão de Diagnóstico do Azure",
          "Observador de Rede do Azure (Azure Network Watcher)",
          "Conectores de dados (Data connectors)",
          "Automação de fluxo de trabalho (Workflow automation)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para as máquinas virtuais:",
        "opcoes": [
          "A extensão de Diagnóstico do Azure",
          "Análise de Armazenamento do Azure",
          "Conectores de dados (Data connectors)",
          "O agente do Log Analytics",
          "Automação de fluxo de trabalho (Workflow automation)"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Para ingerir logs do WAF do Azure no Microsoft Sentinel, utiliza-se o conector de dados (Data connector) apropriado do Microsoft Sentinel após habilitar as configurações de diagnóstico. Para coletar telemetria de segurança das máquinas virtuais e revisá-la no Microsoft Defender for Cloud dentre as opções fornecidas, utiliza-se o agente do Log Analytics (no modelo legado abordado pelo cenário; atualmente substituído pelo Azure Monitor Agent).",
    "link": "https://learn.microsoft.com/pt-br/azure/web-application-firewall/waf-sentinel",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 11
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma solução de gerenciamento de eventos e informações de segurança (SIEM) de terceiros que usa o Splunk, além do Microsoft Sentinel.\nVocê planeja integrar o Microsoft Sentinel ao Splunk.\nVocê precisa recomendar uma solução para enviar eventos de segurança do Microsoft Sentinel para o Splunk.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "um conector de dados do Microsoft Sentinel",
      "Hubs de Eventos do Azure (Azure Event Hubs)",
      "uma pasta de trabalho (workbook) do Microsoft Sentinel",
      "Azure Data Factory"
    ],
    "resposta": 1,
    "explicacao": "Os Hubs de Eventos do Azure (Azure Event Hubs) atuam como plataforma de streaming de eventos para exportar continuamente logs e eventos de segurança do workspace do Log Analytics/Microsoft Sentinel para SIEMs externos como o Splunk. Conectores de dados do Sentinel são usados para ingestão de dados para dentro do Sentinel, e não para exportação contínua em streaming.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/logs-data-export",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 12
  {
    "tipo": "multipla",
    "texto": "Um cliente segue o modelo de Confiança Zero (Zero Trust) e verifica explicitamente cada tentativa de acesso aos seus aplicativos corporativos.\nO cliente descobre que vários pontos de extremidade estão infectados com malware e suspende as tentativas de acesso originadas desses dispositivos.\nO malware é removido dos pontos de extremidade.\nQuais duas condições devem ser atendidas antes que os usuários desses pontos de extremidade possam acessar os aplicativos corporativos novamente? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Os tokens de acesso do cliente são atualizados.",
      "O Microsoft Intune relata os pontos de extremidade como compatíveis.",
      "Uma nova política de Acesso Condicional do Microsoft Entra é imposta.",
      "O Microsoft Defender para Ponto de Extremidade relata os pontos de extremidade como compatíveis."
    ],
    "respostas": [1, 3],
    "explicacao": "Em uma arquitetura Zero Trust integrada, o Microsoft Defender para Ponto de Extremidade avalia o nível de risco do dispositivo após a remoção do malware e atualiza seu estado de integridade, enquanto o Microsoft Intune consome esse sinal junto às políticas de conformidade para marcar novamente o dispositivo como compatível, liberando o acesso nas políticas de Acesso Condicional já existentes.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/advanced-threat-protection",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 13
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Microsoft 365 e uma assinatura do Azure. O Microsoft Defender XDR (Microsoft 365 Defender) e o Microsoft Defender for Cloud estão habilitados.\nA assinatura do Azure contém um workspace do Microsoft Sentinel com conectores de dados configurados para Microsoft 365, Microsoft 365 Defender, Defender for Cloud e Azure.\nVocê planeja implantar máquinas virtuais do Azure que executarão o Windows Server.\nVocê precisa habilitar recursos de detecção e resposta estendidas (EDR) e de orquestração, automação e resposta de segurança (SOAR) para o Microsoft Sentinel.\nComo você deve recomendar a habilitação de cada recurso? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "EDR:",
        "opcoes": [
          "Adicionar um conector de dados do Microsoft Sentinel para o Microsoft Entra ID.",
          "Adicionar um conector de dados do Microsoft Sentinel para o Microsoft Defender for Cloud Apps.",
          "Integrar os servidores ao Azure Arc.",
          "Integrar os servidores ao Microsoft Defender for Cloud."
        ],
        "resposta": 3
      },
      {
        "requisito": "SOAR:",
        "opcoes": [
          "Configurar regras de análise do Microsoft Sentinel.",
          "Configurar guias estratégicos (playbooks) do Microsoft Sentinel.",
          "Configurar padrões de conformidade regulatória no Microsoft Defender for Cloud.",
          "Configurar a automação de fluxo de trabalho no Microsoft Defender for Cloud."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Integrar as máquinas virtuais do Azure ao Microsoft Defender for Cloud (com o plano Defender for Servers) habilita a integração nativa de EDR via Microsoft Defender para Ponto de Extremidade, cujos alertas fluem para o Sentinel. Para habilitar SOAR no Microsoft Sentinel, configuram-se guias estratégicos (playbooks) que automatizam respostas e ações de remediação a incidentes.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/automation",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você possui um cliente que tem uma assinatura do Microsoft 365 e utiliza a edição Gratuita (Free) do Microsoft Entra ID.\nO cliente planeja obter uma assinatura do Azure e provisionar vários recursos do Azure.\nVocê precisa avaliar o ambiente de segurança do cliente.\nO que exigirá uma atualização da edição Gratuita (Free) do Microsoft Entra ID para a edição Premium?",
    "opcoes": [
      "Microsoft Entra Privileged Identity Management (PIM)",
      "autorização baseada em função (RBAC)",
      "autorização baseada em recurso",
      "Autenticação Multifator do Microsoft Entra (MFA)"
    ],
    "resposta": 0,
    "explicacao": "O Microsoft Entra Privileged Identity Management (PIM) exige licenciamento Microsoft Entra ID P2 (edição Premium). O Azure RBAC está incluído em todas as assinaturas do Azure, e a MFA básica pode ser habilitada gratuitamente por meio dos padrões de segurança (Security Defaults) na edição Free.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/privileged-identity-management/pim-configure",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 15
  {
    "tipo": "unica",
    "texto": "Você está projetando os padrões de segurança para um novo ambiente do Azure.\nVocê precisa projetar uma estratégia de identidade privilegiada baseada no modelo de Confiança Zero (Zero Trust).\nQual estrutura você deve seguir para criar o design?",
    "opcoes": [
      "Ciclo de Vida de Desenvolvimento de Segurança da Microsoft (SDL)",
      "Ambiente Administrativo de Segurança Aprimorada (ESAE)",
      "Plano de Modernização Rápida (RaMP)",
      "Garantia de Segurança Operacional da Microsoft (OSA)"
    ],
    "resposta": 2,
    "explicacao": "O Plano de Modernização Rápida (RaMP) fornece a orientação atual da Microsoft baseada em iniciativas de Zero Trust para modernizar o acesso privilegiado, substituindo a arquitetura legada ESAE (red forest). SDL e OSA concentram-se respectivamente no desenvolvimento seguro de software e na segurança operacional de serviços em nuvem.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/zero-trust-ramp-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 16
  {
    "tipo": "multipla",
    "texto": "Um cliente possui uma infraestrutura de nuvem híbrida que contém uma assinatura do Microsoft 365 E5 e uma assinatura do Azure.\nTodos os servidores locais na rede de perímetro são impedidos de se conectar diretamente à Internet.\nO cliente se recuperou recentemente de um ataque de ransomware e planeja implantar o Microsoft Sentinel.\nVocê precisa recomendar soluções para atender aos seguintes requisitos:\n• Garantir que a equipe de operações de segurança possa acessar os logs de segurança e os logs de operação.\n• Garantir que a equipe de operações de TI possa acessar apenas os logs de operações, incluindo os logs de eventos dos servidores na rede de perímetro.\nQuais duas soluções você deve incluir na recomendação? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "um coletor personalizado que usa o agente do Log Analytics",
      "o agente do Azure Monitor (Azure Monitor Agent)",
      "controle de acesso baseado em função (RBAC) baseado em recursos",
      "políticas de Acesso Condicional do Microsoft Entra"
    ],
    "respostas": [1, 2],
    "explicacao": "O agente do Azure Monitor (AMA) usa Regras de Coleta de Dados (DCRs) para filtrar e rotear seletivamente logs de eventos e segurança de servidores híbridos (inclusive via proxy/gateway em redes de perímetro). O RBAC em contexto de recurso (resource-context RBAC) permite que a equipe de TI visualize apenas logs operacionais relacionados aos recursos que gerencia, enquanto a equipe de operações de segurança mantém acesso completo no workspace do Microsoft Sentinel.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/manage-access",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 17
  {
    "tipo": "unica",
    "texto": "Sua empresa está desenvolvendo um aplicativo sem servidor (serverless) no Azure com a seguinte arquitetura: Outros serviços e clientes -> API de Paciente no Gerenciamento de API (API Management) -> Azure Functions (API de Paciente e API de Auditoria) integradas ao Azure Key Vault e à API do Mongo no Azure Cosmos DB.\nVocê precisa recomendar uma solução para isolar os componentes de computação em uma rede virtual do Azure.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "aplicativos empresariais do Microsoft Entra ID",
      "um Ambiente do Serviço de Aplicativo do Azure (ASE)",
      "pontos de extremidade de serviço do Azure (Azure service endpoints)",
      "um Proxy de Aplicativo do Microsoft Entra"
    ],
    "resposta": 1,
    "explicacao": "O Ambiente do Serviço de Aplicativo do Azure (ASE) fornece um ambiente totalmente isolado e dedicado dentro da rede virtual do cliente para hospedar aplicativos do Serviço de Aplicativo e Azure Functions com alto isolamento de rede. Pontos de extremidade de serviço protegem o acesso a serviços PaaS de saída, e o Proxy de Aplicativo publica aplicativos locais.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/environment/overview",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 18
  {
    "tipo": "comboboxs",
    "texto": "Você está planejando os níveis de segurança para uma estratégia de acesso seguro.\nVocê precisa identificar quais funções de trabalho devem ser configuradas em quais níveis de segurança. A solução deve atender às práticas recomendadas de segurança das Arquiteturas de Referência de Segurança Cibernética da Microsoft (MCRA).\nQual nível de segurança você deve configurar para cada função de trabalho? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Desenvolvedor:",
        "opcoes": [
          "Segurança corporativa (Enterprise security)",
          "Segurança privilegiada (Privileged security)",
          "Segurança especializada (Specialized security)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Usuário padrão:",
        "opcoes": [
          "Segurança corporativa (Enterprise security)",
          "Segurança privilegiada (Privileged security)",
          "Segurança especializada (Specialized security)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Administrador de TI:",
        "opcoes": [
          "Segurança corporativa (Enterprise security)",
          "Segurança privilegiada (Privileged security)",
          "Segurança especializada (Specialized security)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "De acordo com a estratégia de acesso privilegiado da MCRA, a segurança corporativa (Enterprise) aplica-se a usuários padrão e cenários de produtividade; a segurança especializada (Specialized) protege funções com impacto comercial elevado, como desenvolvedores de sistemas críticos; e a segurança privilegiada (Privileged) destina-se a administradores de TI com controle sobre sistemas corporativos e identidades.",
    "link": "https://learn.microsoft.com/pt-br/security/privileged-access-workstations/privileged-access-security-levels",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 19
  {
    "tipo": "multipla",
    "texto": "Sua empresa planeja aplicar o Plano de Modernização Rápida (RaMP) de Confiança Zero (Zero Trust) ao seu ambiente de TI.\nVocê precisa recomendar as três principais áreas de modernização a serem priorizadas como parte do plano.\nQuais três áreas você deve recomendar com base no RaMP? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "dados, conformidade e governança",
      "infraestrutura e desenvolvimento",
      "acesso do usuário e produtividade",
      "tecnologia operacional (OT) e IoT",
      "operações de segurança modernas"
    ],
    "respostas": [0, 2, 4],
    "explicacao": "O Plano de Modernização Rápida (RaMP) organiza sua lista de verificação de implantação Zero Trust em três áreas prioritárias principais: Acesso do usuário e produtividade, Dados, conformidade e governança, e Operações de segurança modernas. Infraestrutura/desenvolvimento e OT/IoT são tratadas em iniciativas complementares, fora das três áreas centrais do RaMP.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/zero-trust-ramp-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Para um ambiente de nuvem da Microsoft, você está projetando uma arquitetura de segurança baseada nas Arquiteturas de Referência de Segurança Cibernética da Microsoft (MCRA).\nVocê precisa proteger contra as seguintes ameaças externas de uma cadeia de ataque:\n• Um invasor tenta exfiltrar dados para sites externos.\n• Um invasor tenta movimentação lateral em computadores ingressados no domínio.\nO que você deve incluir na recomendação para cada ameaça? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Um invasor tenta exfiltrar dados para sites externos:",
        "opcoes": [
          "Microsoft Defender for Cloud Apps",
          "Microsoft Defender for Identity",
          "Microsoft Defender para Office 365"
        ],
        "resposta": 0
      },
      {
        "requisito": "Um invasor tenta movimentação lateral em computadores ingressados no domínio:",
        "opcoes": [
          "Microsoft Defender for Cloud Apps",
          "Microsoft Defender for Identity",
          "Microsoft Defender para Office 365"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Microsoft Defender for Cloud Apps (CASB) monitora e bloqueia transferências anômalas e exfiltração de dados para aplicativos em nuvem e sites externos. O Microsoft Defender for Identity analisa sinais do Active Directory local para detectar técnicas de movimentação lateral, como Pass-the-Ticket e Pass-the-Hash, entre computadores ingressados no domínio.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/what-is",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 21
  {
    "tipo": "unica",
    "texto": "Para uma implantação do Azure, você está projetando uma arquitetura de segurança baseada no Microsoft Cloud Security Benchmark (MCSB).\nVocê precisa recomendar uma prática recomendada para implementar contas de serviço para o Gerenciamento de API do Azure (Azure API Management).\nO que você deve incluir na recomendação?",
    "opcoes": [
      "registros de aplicativo no Microsoft Entra ID",
      "identidades gerenciadas no Azure (managed identities)",
      "entidades de serviço do Azure com nomes de usuário e senhas",
      "registros de dispositivo no Microsoft Entra ID",
      "entidades de serviço do Azure com credenciais de certificado"
    ],
    "resposta": 1,
    "explicacao": "O Microsoft Cloud Security Benchmark recomenda o uso de identidades gerenciadas no Azure para autenticação serviço a serviço sempre que suportado, pois o Azure gerencia automaticamente o ciclo de vida e a rotação das credenciais sem exigir armazenamento de segredos ou certificados no código ou configuração.",
    "link": "https://learn.microsoft.com/pt-br/security/benchmark/azure/security-controls-v3-identity-management",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID sincronizado com um domínio do Active Directory Domain Services (AD DS). Os computadores clientes executam o Windows e possuem ingresso híbrido no Microsoft Entra.\nVocê está projetando uma estratégia para proteger pontos de extremidade contra ransomware seguindo as Práticas Recomendadas de Segurança da Microsoft.\nVocê planeja remover todas as contas de domínio dos grupos Administradores nos computadores Windows.\nVocê precisa recomendar uma solução que forneça aos usuários acesso administrativo aos computadores Windows apenas quando necessário, minimizando a movimentação lateral de ataques de ransomware caso uma conta de administrador em um computador seja comprometida.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Solução de Senha de Administrador Local (LAPS)",
      "Microsoft Entra ID Protection",
      "Microsoft Entra Privileged Identity Management (PIM)",
      "Estações de Trabalho de Acesso Privilegiado (PAWs)"
    ],
    "resposta": 0,
    "explicacao": "O Windows LAPS gerencia e rotaciona automaticamente senhas exclusivas e complexas para a conta de administrador local em cada dispositivo Windows, impedindo que um invasor utilize a mesma senha local comprometida para se mover lateralmente para outros computadores. PIM gerencia funções na nuvem e PAWs protegem as estações usadas por administradores.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/identity/laps/laps-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 23
  {
    "tipo": "dragdrop",
    "texto": "Para um ambiente de nuvem da Microsoft, você precisa recomendar uma arquitetura de segurança que siga os princípios de Confiança Zero (Zero Trust) das Arquiteturas de Referência de Segurança Cibernética da Microsoft (MCRA).\nQuais metodologias de segurança você deve incluir na recomendação? Associe as metodologias apropriadas aos princípios corretos. Cada metodologia pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Continuidade de negócios" },
      { "label": "Classificação de dados" },
      { "label": "Acesso just-in-time (JIT)" },
      { "label": "Segmentação de acesso" }
    ],
    "grupos": [
      "Assumir violação (Assume breach)",
      "Verificar explicitamente (Verify explicitly)",
      "Usar acesso de privilégio mínimo (Use least privilege access)"
    ],
    "respostas": {
      "Assumir violação (Assume breach)": ["Segmentação de acesso"],
      "Verificar explicitamente (Verify explicitly)": ["Classificação de dados"],
      "Usar acesso de privilégio mínimo (Use least privilege access)": ["Acesso just-in-time (JIT)"]
    },
    "explicacao": "No modelo Zero Trust da Microsoft, \"Assumir violação\" minimiza o raio de impacto por meio da segmentação de acesso; \"Verificar explicitamente\" autentica e autoriza com base em todos os pontos de dados disponíveis, incluindo a classificação de dados; e \"Usar acesso de privilégio mínimo\" limita as permissões do usuário com acesso Just-in-Time (JIT) e Just-Enough-Access (JEA).",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/zero-trust-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 24
  {
    "tipo": "multipla",
    "texto": "Você possui dispositivos legados de tecnologia operacional (OT) e dispositivos IoT.\nVocê precisa recomendar práticas recomendadas para aplicar os princípios de Confiança Zero (Zero Trust) aos dispositivos OT e IoT com base nas Arquiteturas de Referência de Segurança Cibernética da Microsoft (MCRA). A solução deve minimizar o risco de interromper as operações comerciais.\nQuais duas metodologias de segurança você deve incluir na recomendação? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "verificação ativa (active scanning)",
      "monitoramento de ameaças (threat monitoring)",
      "aplicação de patches de software",
      "monitoramento passivo de tráfego (passive traffic monitoring)"
    ],
    "respostas": [1, 3],
    "explicacao": "Dispositivos OT e IoT legados frequentemente são sensíveis a tráfego adicional ou reinicializações, tornando a verificação ativa e a aplicação imediata de patches arriscadas para a continuidade operacional. O monitoramento passivo de tráfego e o monitoramento contínuo de ameaças (como no Microsoft Defender para IoT) oferecem visibilidade e detecção sem interferir nos processos industriais.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-iot/organizations/ot-monitoring/ot-network-monitoring",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 25
  {
    "tipo": "multipla",
    "texto": "Você possui uma rede local e uma assinatura do Microsoft 365.\nVocê está projetando uma estratégia de segurança de Confiança Zero (Zero Trust).\nQuais dois controles de segurança você deve incluir como parte da solução Zero Trust? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Sempre permitir conexões originadas da rede local.",
      "Desabilitar a entrada sem senha (passwordless) para contas confidenciais.",
      "Bloquear tentativas de entrada de locais desconhecidos.",
      "Bloquear tentativas de entrada de dispositivos não compatíveis."
    ],
    "respostas": [2, 3],
    "explicacao": "Os princípios de Confiança Zero exigem verificar explicitamente identidade, dispositivo e localização a cada solicitação, bloqueando entradas de locais desconhecidos ou de dispositivos não compatíveis. Confiar implicitamente na rede local viola o princípio Zero Trust, e a autenticação sem senha (passwordless) deve ser incentivada, não desabilitada.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/deploy/identity",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você está projetando um plano de resposta a ransomware que segue as Práticas Recomendadas de Segurança da Microsoft.\nVocê precisa recomendar uma solução para minimizar o risco de um ataque de ransomware criptografar arquivos locais do usuário.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Windows Defender Device Guard",
      "Microsoft Defender para Ponto de Extremidade",
      "Arquivos do Azure (Azure Files)",
      "Criptografia de Unidade de Disco BitLocker",
      "pastas protegidas (protected folders / Acesso a pastas controladas)"
    ],
    "resposta": 4,
    "explicacao": "O recurso de pastas protegidas (Acesso a pastas controladas no Microsoft Defender) bloqueia alterações não autorizadas por aplicativos não confiáveis em diretórios críticos de documentos do usuário, mitigando diretamente a criptografia de arquivos locais por ransomware. O BitLocker protege contra roubo físico do disco, mas não impede processos executados na sessão do usuário de criptografar arquivos.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/enable-controlled-folders",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 27
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID sincronizado com um domínio do Active Directory Domain Services (AD DS).\nVocê está projetando uma solução do Azure DevOps para implantar aplicativos em uma assinatura do Azure usando pipelines de integração contínua e implantação contínua (CI/CD).\nVocê precisa recomendar quais tipos de identidade usar para as credenciais de implantação da conexão de serviço. A solução deve seguir as práticas recomendadas de DevSecOps do Microsoft Cloud Adoption Framework for Azure.\nO que você deve recomendar?",
    "opcoes": [
      "uma identidade gerenciada no Azure",
      "uma conta de usuário do Microsoft Entra ID com atribuições de função no Microsoft Entra Privileged Identity Management (PIM)",
      "uma conta de serviço gerenciada de grupo (gMSA)",
      "uma conta de usuário do Microsoft Entra ID com senha armazenada no Azure Key Vault"
    ],
    "resposta": 0,
    "explicacao": "Usar uma identidade gerenciada (ou federação de identidade de carga de trabalho) para a conexão de serviço de pipelines CI/CD elimina a necessidade de armazenar, gerenciar e rotacionar senhas ou segredos de cliente, seguindo as práticas recomendadas de DevSecOps do Cloud Adoption Framework.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/secure/devsecops-controls",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 28
  {
    "tipo": "unica",
    "texto": "Você possui um cluster do Serviço de Kubernetes do Azure (AKS) que hospeda nós Linux.\nVocê precisa recomendar uma solução para garantir que os nós de trabalho implantados tenham as atualizações de kernel mais recentes. A solução deve minimizar o esforço administrativo.\nO que você deve recomendar?",
    "opcoes": [
      "Os nós devem ser reiniciados após a aplicação das atualizações.",
      "As atualizações devem primeiro ser aplicadas à imagem usada para provisionar os nós.",
      "A versão do cluster do AKS deve ser atualizada."
    ],
    "resposta": 1,
    "explicacao": "No AKS, a prática recomendada com menor esforço administrativo para aplicar atualizações de kernel e segurança do sistema operacional é utilizar atualizações de imagem de nó (node image upgrade), na qual a Microsoft publica novas imagens semanalmente e o AKS substitui os nós de forma controlada (cordon e drain) sem exigir atualização manual de versão do cluster nem manutenção manual dentro de cada nó.",
    "link": "https://learn.microsoft.com/pt-br/azure/aks/node-image-upgrade",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você possui os seguintes servidores locais que executam o Windows Server:\n• Dois controladores de domínio em um domínio do Active Directory Domain Services (AD DS)\n• Dois servidores de aplicativos chamados Server1 e Server2 que executam aplicativos Web ASP.NET\n• Um servidor VPN chamado Server3 que autentica usando RADIUS e AD DS\nOs usuários finais usam uma VPN para acessar os aplicativos Web pela Internet.\nVocê precisa reprojetar uma solução de acesso do usuário para aumentar a segurança das conexões aos aplicativos Web. A solução deve minimizar a superfície de ataque e seguir os princípios de Confiança Zero (Zero Trust) das Arquiteturas de Referência de Segurança Cibernética da Microsoft (MCRA).\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Publicar os aplicativos Web usando o Proxy de Aplicativo do Microsoft Entra.",
      "Configurar a VPN para usar a autenticação do Microsoft Entra ID.",
      "Configurar conectores e regras no Microsoft Defender for Cloud Apps.",
      "Configurar a proteção na Web no Microsoft Defender para Ponto de Extremidade."
    ],
    "resposta": 0,
    "explicacao": "Publicar os aplicativos Web internos por meio do Proxy de Aplicativo do Microsoft Entra elimina a necessidade de expor portas de entrada ou depender de acesso amplo via VPN corporativa, reduzindo a superfície de ataque e permitindo impor pré-autenticação, MFA e políticas de Acesso Condicional do Microsoft Entra por aplicativo.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/app-proxy/what-is-application-proxy",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 30
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Microsoft 365 E5 que usa o Microsoft Purview, o SharePoint Online e o OneDrive for Business.\nVocê precisa recomendar uma solução de proteção contra ransomware que atenda aos seguintes requisitos:\n• Mitigar ataques que criam cópias de arquivos, criptografam as cópias e excluem os arquivos originais\n• Mitigar ataques que criptografam arquivos no local (in-place)\n• Minimizar o esforço administrativo\nO que você deve incluir na recomendação? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para mitigar ataques que criam cópias de arquivos, criptografam as cópias e excluem os arquivos originais, use:",
        "opcoes": [
          "Políticas de prevenção contra perda de dados (DLP)",
          "A Lixeira (Recycle Bin)",
          "Controle de versão (Versioning)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para mitigar ataques que criptografam arquivos no local (in-place), use:",
        "opcoes": [
          "Políticas de prevenção contra perda de dados (DLP)",
          "A Lixeira (Recycle Bin)",
          "Controle de versão (Versioning)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No SharePoint Online e no OneDrive for Business, quando um ransomware copia, criptografa e exclui os arquivos originais, a Lixeira permite recuperar rapidamente os originais excluídos. Quando o ransomware criptografa os arquivos diretamente no local (sobrescrevendo o conteúdo), o Controle de versão (Versioning) permite restaurar versões anteriores intactas.",
    "link": "https://learn.microsoft.com/pt-br/compliance/assurance/assurance-malware-and-ransomware-protection",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 31
  {
    "tipo": "unica",
    "texto": "Você está projetando uma estratégia de operações de segurança baseada na estrutura de Confiança Zero (Zero Trust).\nVocê precisa minimizar a carga operacional sobre os analistas de Nível 1 (Tier 1) do Centro de Operações de Segurança (SOC) da Microsoft.\nO que você deve fazer?",
    "opcoes": [
      "Habilitar políticas de conformidade internas no Azure Policy.",
      "Habilitar a autorreparação (self-healing) no Microsoft Defender XDR (Microsoft 365 Defender).",
      "Automatizar a classificação de dados.",
      "Criar consultas de investigação (hunting queries) no Microsoft Defender XDR (Microsoft 365 Defender)."
    ],
    "resposta": 1,
    "explicacao": "Os recursos de investigação e resposta automatizadas (autorreparação / self-healing) no Microsoft Defender XDR investigam alertas automaticamente e executam ações de remediação em dispositivos, identidades e caixas de correio, reduzindo drasticamente o volume de tarefas repetitivas dos analistas de SOC de Nível 1.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/m365d-autoir",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 32
  {
    "tipo": "dragdrop",
    "texto": "Você está projetando uma estratégia de operações de segurança baseada na estrutura de Confiança Zero (Zero Trust).\nVocê precisa aumentar a eficiência operacional do Centro de Operações de Segurança (SOC).\nCom base na estrutura Zero Trust, quais três objetivos de implantação você deve priorizar em sequência? Mova os objetivos apropriados para a área de resposta e organize-os na ordem correta.",
    "itens": [
      { "label": "Estabelecer prontidão para recuperação de ransomware." },
      { "label": "Habilitar controles adicionais de proteção e detecção." },
      { "label": "Estabelecer visibilidade." },
      { "label": "Implementar recuperação de desastres." },
      { "label": "Habilitar automação." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Estabelecer visibilidade."],
      "2": ["Habilitar automação."],
      "3": ["Habilitar controles adicionais de proteção e detecção."]
    },
    "explicacao": "Na modernização das operações de segurança com Zero Trust, primeiro estabelece-se visibilidade unificada (coletando telemetria em SIEM e XDR); em seguida, habilita-se a automação (SOAR/playbooks e resposta automatizada) para escalar a capacidade do SOC; e, por fim, habilitam-se controles adicionais de proteção e detecção para aprofundar a defesa.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/zero-trust-ramp-overview",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 33
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém vários aplicativos gerenciados por pipelines de integração contínua e implantação contínua (CI/CD) no Azure DevOps.\nVocê precisa recomendar controles de DevSecOps para os estágios Confirmar o código (Commit the code) e Compilar e testar (Build and test) do processo de CI/CD com base no Microsoft Cloud Adoption Framework for Azure.\nQual método de teste você deve recomendar para cada estágio? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Confirmar o código (Commit the code):",
        "opcoes": [
          "Teste dinâmico de segurança de aplicativo (DAST)",
          "Teste de penetração (Penetration testing)",
          "Teste de fumaça (Smoke testing)",
          "Teste estático de segurança de aplicativo (SAST)"
        ],
        "resposta": 3
      },
      {
        "requisito": "Compilar e testar (Build and test):",
        "opcoes": [
          "Teste dinâmico de segurança de aplicativo (DAST)",
          "Teste de penetração (Penetration testing)",
          "Teste de fumaça (Smoke testing)",
          "Teste estático de segurança de aplicativo (SAST)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No estágio de confirmação do código (Commit the code), aplica-se o SAST para analisar estaticamente o código-fonte em busca de vulnerabilidades sem executá-lo. No estágio de compilação e teste (Build and test), aplica-se o DAST contra o aplicativo em execução em um ambiente de teste para detectar falhas em tempo de execução.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/secure/devsecops-controls",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra que contém 10 dispositivos Windows 11 e dois grupos chamados Group1 e Group2.\nOs dispositivos Windows 11 são ingressados no locatário do Microsoft Entra e gerenciados pelo Microsoft Intune.\nVocê está projetando uma estratégia de acesso privilegiado baseada no Plano de Modernização Rápida (RaMP) com as seguintes configurações:\n• Cada usuário do Group1 receberá um dispositivo Windows 11 configurado como dispositivo de acesso privilegiado.\n• A função Administrador de Segurança será mapeada para o nível de segurança de acesso privilegiado.\n• Os usuários do Group1 receberão a função Administrador de Segurança.\n• Os usuários do Group2 gerenciarão os dispositivos de acesso privilegiado.\nVocê precisa configurar o grupo Administradores local de cada dispositivo de acesso privilegiado seguindo o princípio de privilégio mínimo.\nO que você deve incluir na solução?",
    "opcoes": [
      "Adicionar apenas o Group2 ao grupo Administradores local.",
      "Configurar a Solução de Senha de Administrador Local do Windows (Windows LAPS) no modo de emulação legado do Microsoft LAPS.",
      "Adicionar o Group2 ao grupo Administradores local e adicionar o usuário atribuído à função Administrador de Segurança ao grupo Administradores local do dispositivo de acesso privilegiado atribuído a ele."
    ],
    "resposta": 2,
    "explicacao": "Conforme o gabarito de referência deste cenário, incluir o Group2 (responsável pelo gerenciamento dos dispositivos) juntamente com o usuário específico da função Administrador de Segurança apenas no seu dispositivo atribuído restringe a administração local aos papéis designados por dispositivo, sem conceder acesso transversal aos demais dispositivos. O Windows LAPS em modo legado não gerencia associações de grupo no Microsoft Entra.",
    "link": "https://learn.microsoft.com/pt-br/security/privileged-access-workstations/privileged-access-devices",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 35
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Litware, Inc.\nA Litware, Inc. é uma empresa de serviços financeiros nos EUA com subsidiárias adquiridas na França. O ambiente inclui múltiplos locatários do Microsoft Entra, diversas florestas do AD DS e centenas de assinaturas do Azure pertencentes às subsidiárias, além de servidores locais.\nRequisitos de negócios e híbridos:\n• Minimizar infraestrutura local adicional e custos operacionais de sobrecarga administrativa.\n• Habilitar o gerenciamento de recursos locais a partir do Azure (incluindo Azure Policy para conformidade, controle de alterações, inventário de ativos e gerenciamento de patches).\n• Fornecer gerenciamento centralizado de assinaturas entre locatários sem a sobrecarga de manter contas de convidado.\nVocê precisa recomendar uma solução de segurança multilocatário e híbrida que atenda aos requisitos de negócios e híbridos.\nO que você deve recomendar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para centralizar o gerenciamento de assinaturas:",
        "opcoes": [
          "Microsoft Entra B2B",
          "Microsoft Entra External ID",
          "Azure Lighthouse"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para habilitar o gerenciamento de recursos locais:",
        "opcoes": [
          "Azure Arc",
          "Azure Stack Edge",
          "Azure Stack Hub"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O Azure Lighthouse permite o gerenciamento delegado e centralizado de assinaturas entre múltiplos locatários do Microsoft Entra sem a necessidade de gerenciar contas de usuário convidado (B2B). O Azure Arc estende o plano de controle do Azure (incluindo Azure Policy, inventário, controle de alterações e patches) para servidores locais sem exigir hardware adicional como Azure Stack Hub ou Edge.",
    "link": "https://learn.microsoft.com/pt-br/azure/lighthouse/overview",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure.\nVocê planeja implantar zonas de destino em escala empresarial (enterprise-scale landing zones) com base no Microsoft Cloud Adoption Framework for Azure.\nA implantação incluirá uma única zona de destino de plataforma para todos os serviços compartilhados e três zonas de destino de aplicativo que hospedarão, cada uma, um aplicativo diferente do Azure.\nVocê precisa recomendar qual recurso implantar em cada zona de destino para atender às práticas recomendadas do Cloud Adoption Framework para zonas de destino em escala empresarial.\nO que você deve recomendar?",
    "opcoes": [
      "um Firewall do Azure (Azure Firewall)",
      "um gateway de rede virtual do Azure",
      "uma zona DNS Privada do Azure",
      "um Azure Key Vault"
    ],
    "resposta": 3,
    "explicacao": "Nas zonas de destino em escala empresarial do Cloud Adoption Framework, recursos de rede compartilhados (como Firewall do Azure, gateway de rede virtual e zonas DNS Privadas) são centralizados na zona de destino de conectividade/plataforma, enquanto cada zona de destino de aplicativo deve ter seu próprio Azure Key Vault dedicado para isolar segredos, chaves e certificados por aplicativo e ambiente.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/ready/landing-zone/design-area/security",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 37
  {
    "tipo": "comboboxs",
    "texto": "Você tem 1.000 servidores locais executando o Windows Server 2022 e 500 servidores locais executando Linux.\nVocê possui uma assinatura do Azure que contém os seguintes recursos:\n• Um workspace do Log Analytics\n• Um plano de Gerenciamento da Postura de Segurança na Nuvem (CSPM) do Microsoft Defender\nVocê precisa implantar o Gerenciamento de Atualizações (Update Management) para os servidores.\nO que você deve configurar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Recurso do Azure:",
        "opcoes": [
          "Um workspace do Microsoft Sentinel",
          "Uma conta da Automação do Azure (Azure Automation account)",
          "Microsoft Defender for Servers Plan 2"
        ],
        "resposta": 1
      },
      {
        "requisito": "Agente nos servidores:",
        "opcoes": [
          "O agente do Azure Connected Machine",
          "O agente do Azure Monitor (Azure Monitor Agent)",
          "O agente do Log Analytics"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No modelo clássico do recurso Update Management da Automação do Azure, é necessário vincular uma conta da Automação do Azure ao workspace do Log Analytics e instalar o agente do Log Analytics nos servidores Windows e Linux locais para relatar o status de conformidade e orquestrar a instalação de atualizações.",
    "link": "https://learn.microsoft.com/pt-br/azure/automation/update-management/overview",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 38
  {
    "tipo": "comboboxs",
    "texto": "Você possui um domínio do Active Directory Domain Services (AD DS) que contém uma infraestrutura de área de trabalho virtual (VDI) usando imagens não persistentes e modelos de máquina virtual clonados ingressados no domínio.\nVocê também possui uma assinatura do Azure com um ambiente de Área de Trabalho Virtual do Azure (Azure Virtual Desktop) contendo pools de hosts baseados em uma imagem dourada (golden image) personalizada, ingressados em um único domínio do Microsoft Entra Domain Services.\nVocê precisa recomendar uma solução para implantar o Microsoft Defender para Ponto de Extremidade nos hosts que atenda aos seguintes requisitos:\n• Garantir que os hosts sejam integrados ao Defender para Ponto de Extremidade durante a primeira sequência de inicialização.\n• Garantir que o portal do Microsoft Defender contenha uma única entrada para cada host VDI implantado.\n• Minimizar o esforço administrativo.\nO que você deve recomendar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para a VDI:",
        "opcoes": [
          "Adicionar o script de integração do Defender para Ponto de Extremidade ao modelo de máquina virtual.",
          "Implantar o Defender para Ponto de Extremidade usando um Objeto de Política de Grupo (GPO) personalizado.",
          "Integrar o modelo de máquina virtual ao Defender para Ponto de Extremidade."
        ],
        "resposta": 0
      },
      {
        "requisito": "Para a Área de Trabalho Virtual do Azure:",
        "opcoes": [
          "Adicionar o script de integração do Defender para Ponto de Extremidade à imagem dourada (golden image).",
          "Implantar o Defender para Ponto de Extremidade usando um Objeto de Política de Grupo (GPO) personalizado.",
          "Integrar a imagem dourada (golden image) ao Defender para Ponto de Extremidade."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Em ambientes de VDI não persistente e Área de Trabalho Virtual do Azure (AVD), você não deve integrar diretamente a imagem base (o que geraria IDs duplicados de dispositivo), mas sim incorporar o script de integração específico de VDI ao modelo/imagem dourada para que cada host execute a integração automaticamente na primeira inicialização e mantenha um registro único no portal.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/configure-endpoints-vdi",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você possui 10 assinaturas do Azure que contêm 100 atribuições de função de controle de acesso baseado em função (RBAC).\nVocê planeja consolidar as atribuições de função.\nVocê precisa recomendar uma solução para identificar quais atribuições de função NÃO foram usadas nos últimos 90 dias. A solução deve minimizar o esforço administrativo.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Microsoft Defender for Cloud",
      "Revisões de acesso do Microsoft Entra (Microsoft Entra access reviews)",
      "Microsoft Entra Privileged Identity Management (PIM)",
      "Microsoft Entra Permissions Management"
    ],
    "resposta": 1,
    "explicacao": "As revisões de acesso do Microsoft Entra permitem auditar periodicamente atribuições de funções de recursos do Azure e do Microsoft Entra ID com auxílio de recomendações baseadas em atividade de entrada/uso (como inatividade nos últimos dias), facilitando a remoção ou consolidação de acessos ociosos com baixo esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/access-reviews-overview",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra sincronizado com um domínio do Active Directory Domain Services (AD DS).\nVocê possui um datacenter local com 100 servidores executando Windows Server protegidos por backup com o Microsoft Azure Backup Server (MABS).\nVocê está projetando uma solução de recuperação contra ataques de ransomware seguindo as Práticas Recomendadas de Segurança da Microsoft.\nVocê precisa garantir que uma conta de administrador local comprometida não possa ser usada para interromper backups agendados.\nO que você deve fazer?",
    "opcoes": [
      "No Backup do Azure, configurar a autorização multiusuário (multi-user authorization) usando o Resource Guard.",
      "No Microsoft Entra Privileged Identity Management (PIM), criar uma atribuição de função para a função Colaborador de Backup.",
      "Na Instalação do Backup do Azure, registrar o MABS em um cofre dos Serviços de Recuperação.",
      "Em um cofre dos Serviços de Recuperação, gerar um PIN de segurança para operações críticas."
    ],
    "resposta": 0,
    "explicacao": "A autorização multiusuário (MUA) com o Resource Guard adiciona uma camada crítica de proteção que impede que uma única conta administrativa comprometida execute operações destrutivas (como interromper proteções ou desabilitar recursos de segurança de backup), exigindo aprovação e permissões em um recurso Resource Guard separado.",
    "link": "https://learn.microsoft.com/pt-br/azure/backup/multi-user-authorization",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 41
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém vários blobs do Armazenamento do Azure e compartilhamentos dos Arquivos do Azure (Azure Files).\nVocê precisa recomendar uma solução de segurança para autorizar o acesso aos blobs e compartilhamentos que atenda aos seguintes requisitos:\n• Oferecer suporte ao acesso aos compartilhamentos usando o protocolo SMB.\n• Limitar o acesso aos blobs a períodos específicos de tempo.\n• Incluir suporte à autenticação quando possível.\nO que você deve recomendar para cada recurso? Para responder, selecione as opções na área de resposta.",
    "pares": [
      {
        "requisito": "Blobs:",
        "opcoes": [
          "Assinaturas de acesso compartilhado (SAS) de conta",
          "Microsoft Entra Domain Services",
          "Assinaturas de acesso compartilhado (SAS) de serviço",
          "Assinaturas de acesso compartilhado (SAS) de delegação de usuário"
        ],
        "resposta": 2
      },
      {
        "requisito": "Compartilhamentos (Shares):",
        "opcoes": [
          "Assinaturas de acesso compartilhado (SAS) de conta",
          "Microsoft Entra Domain Services",
          "Assinaturas de acesso compartilhado (SAS) de serviço",
          "Assinaturas de acesso compartilhado (SAS) de delegação de usuário"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "As assinaturas de acesso compartilhado (SAS) de serviço fornecem tokens granulares e com tempo limitado para acesso a contêineres ou blobs específicos sem expor diretamente a chave da conta aos clientes. Para compartilhamentos de arquivos acessados via protocolo SMB com autenticação baseada em identidade, utiliza-se o Microsoft Entra Domain Services para autenticação Kerberos.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/storage-sas-overview",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 42
  {
    "tipo": "dragdrop",
    "texto": "Você precisa projetar uma solução para acelerar uma implementação de segurança de Confiança Zero (Zero Trust) baseada no Plano de Modernização Rápida (RaMP).\nQuais três iniciativas você deve incluir na solução e em que ordem deve implementá-las?",
    "itens": [
      { "label": "Descobrir e proteger dispositivos IoT." },
      { "label": "Implementar integração de DevOps." },
      { "label": "Validar explicitamente a confiança para todas as solicitações de acesso." },
      { "label": "Classificar e proteger dados." },
      { "label": "Aplicar disposições de prontidão para recuperação de ransomware." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Validar explicitamente a confiança para todas as solicitações de acesso."],
      "2": ["Aplicar disposições de prontidão para recuperação de ransomware."],
      "3": ["Classificar e proteger dados."]
    },
    "explicacao": "Na sequência recomendada de iniciativas do Plano de Modernização Rápida (RaMP), inicia-se validando explicitamente a confiança em todas as solicitações de acesso (identidades, dispositivos, aplicativos e redes), passa-se à prontidão para recuperação contra ransomware e, na sequência de proteção de informações, realiza-se a classificação e proteção dos dados.",
    "link": "https://learn.microsoft.com/pt-br/security/zero-trust/zero-trust-ramp-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 43
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure contendo um banco de dados SQL do Azure chamado DB1 que armazena dados de clientes.\nVocê também tem uma assinatura do Microsoft 365 que usa SharePoint Online, OneDrive e Teams. Os usuários frequentemente criam documentos do Microsoft Office contendo dados do DB1.\nVocê precisa recomendar uma solução do Microsoft Purview que atenda aos seguintes requisitos:\n• Identificar documentos do Office que contenham endereços e números de telefone de clientes originados do DB1.\n• Gerar um alerta caso um usuário baixe um número acima da média de arquivos que contenham dados do DB1.\n• Minimizar o número de falsos positivos.\nO que você deve incluir na solução para cada requisito? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Identificar documentos:",
        "opcoes": [
          "Um tipo de informação confidencial (SIT) personalizado baseado em correspondência exata de dados (EDM)",
          "Impressão digital de documentos (Document fingerprinting)",
          "Um tipo de informação confidencial (SIT) de entidade nomeada",
          "Classificadores treináveis (Trainable classifiers)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Gerar alertas:",
        "opcoes": [
          "Política de Dados do Microsoft Purview",
          "Barreiras de Informações do Microsoft Purview (IBs)",
          "Proteção de Informações do Microsoft Purview",
          "Gerenciamento de riscos internos do Microsoft Purview (Insider Risk Management)"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Conforme o gabarito de referência deste item, a impressão digital de documentos cria assinaturas a partir de modelos de arquivos confidenciais para identificá-los nos repositórios do Microsoft 365, enquanto o Gerenciamento de riscos internos do Microsoft Purview correlaciona sinais de comportamento do usuário (como downloads em massa acima da linha de base) para gerar alertas de possível exfiltração de dados.",
    "link": "https://learn.microsoft.com/pt-br/purview/insider-risk-management",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma organização do Azure DevOps usada para gerenciar o desenvolvimento e a implantação de aplicativos internos em várias assinaturas do Azure.\nVocê precisa implementar uma estratégia de DevSecOps com base nos princípios do Microsoft Cloud Adoption Framework for Azure que atenda aos seguintes requisitos:\n• Todos os pull requests devem ser impostos.\n• Todas as implantações em produção devem ser aprovadas.\nO que você deve incluir na solução para cada requisito? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Todos os pull requests devem ser impostos:",
        "opcoes": [
          "Ambientes (Environments)",
          "Branches protegidos (Protected branches)",
          "Bloqueios de recursos (Resource locks)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Todas as implantações em produção devem ser aprovadas:",
        "opcoes": [
          "Ambientes (Environments)",
          "Bloqueios de recursos (Resource locks)",
          "Gatilhos (Triggers)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Branches protegidos com políticas de branch no Azure DevOps impedem commits diretos na ramificação principal e exigem revisão obrigatória via pull requests. Ambientes (Environments) permitem configurar aprovações e verificações manuais ou automatizadas antes que um pipeline implante código em produção.",
    "link": "https://learn.microsoft.com/pt-br/azure/devops/pipelines/process/approvals",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 45
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa usa o Microsoft Defender for Cloud e o Microsoft Sentinel.\nA empresa está projetando um aplicativo com a seguinte arquitetura: Clientes -> HTTPS -> Gateway de Aplicativo do Azure com Firewall de Aplicativo Web (WAF) -> HTTPS -> Firewall do Azure Premium -> HTTPS -> Máquinas Virtuais do Azure.\nVocê está projetando uma solução de registro em log e auditoria para a arquitetura proposta que atenda aos seguintes requisitos:\n• Integrar logs do Firewall de Aplicativo Web (WAF) do Azure ao Microsoft Sentinel.\n• Usar o Microsoft Defender for Cloud para revisar alertas das máquinas virtuais.\nO que você deve incluir na solução? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para o WAF:",
        "opcoes": [
          "A extensão de Diagnóstico do Azure",
          "Observador de Rede do Azure (Azure Network Watcher)",
          "Conectores de dados (Data connectors)",
          "Automação de fluxo de trabalho (Workflow automation)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para as máquinas virtuais:",
        "opcoes": [
          "A extensão de Diagnóstico do Azure",
          "Análise de Armazenamento do Azure",
          "Conectores de dados (Data connectors)",
          "Defender for Servers",
          "Automação de fluxo de trabalho (Workflow automation)"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Os conectores de dados (Data connectors) do Microsoft Sentinel permitem ingerir e correlacionar os logs de diagnóstico do WAF do Azure. Para obter detecção de ameaças, proteção de carga de trabalho e revisão de alertas de máquinas virtuais no Microsoft Defender for Cloud, habilita-se o plano Defender for Servers.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/plan-defender-for-servers",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 46
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra chamado contoso.com com 30 assinaturas do Azure vinculadas. O locatário contém os grupos de gerenciamento a seguir:\n• Mgmt1: Contém 15 assinaturas\n• Mgmt2: Contém 15 assinaturas\nVocê precisa projetar uma solução de governança para gerenciar o acesso a todas as contas de Armazenamento do Azure nas assinaturas. A solução deve atender aos seguintes requisitos:\n• Usar controle de acesso baseado em função (RBAC) personalizado para fornecer acesso granular a operações de plano de controle e plano de dados.\n• Minimizar o esforço administrativo.\nEm qual escopo você deve atribuir as funções e qual é o número mínimo de atribuições por função? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Escopo:",
        "opcoes": [
          "/",
          "/providers/microsoft.management/managementGroups/<Entra Tenant GUID>",
          "/providers/microsoft.management/managementGroups/Mgmt1 E /providers/microsoft.management/managementGroups/Mgmt2"
        ],
        "resposta": 2
      },
      {
        "requisito": "Número mínimo de atribuições:",
        "opcoes": [
          "1",
          "2",
          "30"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para delegar o acesso às 30 assinaturas distribuídas em Mgmt1 e Mgmt2 sem atribuir diretamente no grupo de gerenciamento raiz do locatário nem repetir a atribuição em cada uma das 30 assinaturas individualmente, atribui-se a função nos dois grupos de gerenciamento (Mgmt1 e Mgmt2), totalizando o mínimo de 2 atribuições por função.",
    "link": "https://learn.microsoft.com/pt-br/azure/role-based-access-control/scope-overview",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 47
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém um cluster do Serviço de Kubernetes do Azure (AKS) chamado AKS1. O AKS1 hospeda um pool de nós Windows chamado Pool1 e um pool de nós Linux chamado Pool2.\nVocê está projetando uma estratégia de atualização de pool para o AKS1.\nVocê precisa recomendar com que frequência substituir as imagens do sistema operacional implantadas nos nós para atender aos seguintes requisitos:\n• Minimizar o tempo necessário para aplicar atualizações do sistema operacional assim que elas forem lançadas.\n• Minimizar o esforço administrativo.\nO que você deve recomendar para cada pool? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Pool1 (Windows):",
        "opcoes": [
          "Semanalmente",
          "Mensalmente",
          "Trimestralmente"
        ],
        "resposta": 1
      },
      {
        "requisito": "Pool2 (Linux):",
        "opcoes": [
          "Semanalmente",
          "Mensalmente",
          "Trimestralmente"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No AKS, a cadência oficial de publicação de novas imagens de nó (node images) pela Microsoft alinha-se ao ciclo mensal de patches do Windows Server para pools Windows (Pool1 = Mensalmente) e à frequência semanal para nós Linux (Pool2 = Semanalmente), minimizando a janela de exposição com o menor esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/azure/aks/node-image-upgrade",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 48
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém vários aplicativos implantados por meio de pipelines de integração contínua e entrega contínua (CI/CD) no Azure DevOps.\nVocê precisa integrar o teste estático de segurança de aplicativo (SAST) e o teste de fumaça de segurança (security smoke testing) aos pipelines com base nos princípios do Microsoft Cloud Adoption Framework for Azure.\nEm qual estágio do processo de CI/CD cada tipo de teste deve ser integrado? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "SAST:",
        "opcoes": [
          "Compilar e testar (Build and test)",
          "Confirmar o código (Commit the code)",
          "Ir para produção (Go to production)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Teste de fumaça de segurança (Security smoke testing):",
        "opcoes": [
          "Compilar e testar (Build and test)",
          "Confirmar o código (Commit the code)",
          "Ir para produção (Go to production)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "De acordo com a orientação de DevSecOps do Cloud Adoption Framework, o SAST é integrado logo no estágio de confirmação do código (Commit the code) para detectar falhas no código-fonte o quanto antes (shift-left), enquanto o teste de fumaça de segurança é executado no estágio de compilar e testar (Build and test) para validar rapidamente os controles básicos de segurança na compilação.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/secure/devsecops-controls",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 49
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém aplicativos do Serviço de Aplicativo do Azure com as seguintes características:\n• Os aplicativos são implantados usando pipelines de CI/CD no Azure DevOps.\n• Os aplicativos são implantados primeiro em um ambiente de teste e depois em produção.\n• O código-fonte é armazenado no Azure Repos.\nVocê planeja implementar controles de DevSecOps com base no Microsoft Cloud Adoption Framework for Azure para atender aos seguintes requisitos:\n• Todo o código-fonte deve ser testado quanto a vulnerabilidades de segurança no Azure Repos antes de implantar os aplicativos.\n• Depois que os aplicativos forem implantados no ambiente de teste, eles devem ser testados quanto a vulnerabilidades de segurança.\nQual método de teste você deve recomendar para cada estágio? Para responder, selecione as opções na área de resposta.",
    "pares": [
      {
        "requisito": "Pré-implantação:",
        "opcoes": [
          "Teste dinâmico de segurança de aplicativo (DAST)",
          "Teste de penetração (Penetration testing)",
          "Teste de fumaça de segurança (Security smoke testing)",
          "Teste estático de segurança de aplicativo (SAST)"
        ],
        "resposta": 3
      },
      {
        "requisito": "Pós-implantação no ambiente de teste:",
        "opcoes": [
          "Teste dinâmico de segurança de aplicativo (DAST)",
          "Teste de aceitação de segurança",
          "Teste de fumaça de segurança (Security smoke testing)",
          "Teste estático de segurança de aplicativo (SAST)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O SAST realiza análise de caixa branca no código-fonte armazenado no Azure Repos antes da implantação, identificando falhas como injeção de SQL e segredos embutidos. Após a implantação no ambiente de teste, o DAST realiza análise de caixa preta contra o aplicativo em execução para detectar vulnerabilidades de tempo de execução e configuração.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/secure/devsecops-controls",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 50
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma organização do Azure DevOps usada para gerenciar o desenvolvimento e a implantação de aplicativos internos em várias assinaturas do Azure.\nVocê está desenvolvendo uma estratégia de DevSecOps.\nVocê precisa aplicar controles de DevSecOps para o estágio de código seguro (secure code) e o estágio de operações seguras (secure operations) com base nos princípios do Microsoft Cloud Adoption Framework for Azure.\nO que você deve aplicar em cada estágio? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Código seguro (Secure code):",
        "opcoes": [
          "Controles de acesso a aplicativos (App Access Controls)",
          "Um pipeline seguro (A secure pipeline)",
          "Gerenciamento da cadeia de suprimentos/dependências (Supply chain/dependency management)",
          "Modelagem de ameaças (Threat modeling)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Operações seguras (Secure operations):",
        "opcoes": [
          "Controles de acesso a aplicativos (App Access Controls)",
          "Um pipeline seguro (A secure pipeline)",
          "Gerenciamento da cadeia de suprimentos/dependências (Supply chain/dependency management)",
          "Modelagem de ameaças (Threat modeling)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No modelo DevSecOps do Cloud Adoption Framework, o estágio de código seguro inclui o gerenciamento da cadeia de suprimentos e dependências de pacotes/bibliotecas de terceiros, enquanto o estágio de operações seguras concentra-se em controles de execução e produção, como Controles de acesso a aplicativos (autenticação, autorização e privilégio mínimo).",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/secure/devsecops-controls",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 51
  {
    "tipo": "dragdrop",
    "texto": "Você possui um ambiente do Azure que contém várias cargas de trabalho implantadas em várias assinaturas.\nVocê precisa recomendar uma solução para avaliar e melhorar a postura de segurança das cargas de trabalho que atenda aos seguintes requisitos:\n• Usar o Microsoft Cloud Adoption Framework for Azure para avaliar a conformidade com políticas de governança na nuvem.\n• Usar o Azure Well-Architected Framework para proteger cargas de trabalho individuais.\nAssocie as recomendações apropriadas aos requisitos corretos. Cada recomendação pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Azure Advisor" },
      { "label": "Microsoft Cloud Security Benchmark (MCSB)" },
      { "label": "Microsoft Defender for Cloud" },
      { "label": "Microsoft Defender Vulnerability Management" },
      { "label": "Microsoft Intune" },
      { "label": "Microsoft Sentinel" }
    ],
    "grupos": [
      "Usar o Microsoft Cloud Adoption Framework for Azure para avaliar a conformidade com políticas de governança na nuvem:",
      "Usar o Azure Well-Architected Framework para proteger cargas de trabalho individuais:"
    ],
    "respostas": {
      "Usar o Microsoft Cloud Adoption Framework for Azure para avaliar a conformidade com políticas de governança na nuvem:": ["Microsoft Cloud Security Benchmark (MCSB)"],
      "Usar o Azure Well-Architected Framework para proteger cargas de trabalho individuais:": ["Microsoft Defender for Cloud"]
    },
    "explicacao": "O Microsoft Cloud Security Benchmark (MCSB) fornece a linha de base prescritiva de governança e conformidade de segurança alinhada ao Cloud Adoption Framework em escala corporativa. O Microsoft Defender for Cloud avalia continuamente a postura e recomenda controles específicos para proteger cargas de trabalho individuais segundo o pilar de segurança do Well-Architected Framework.",
    "link": "https://learn.microsoft.com/pt-br/security/benchmark/azure/overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 52
  {
    "tipo": "multipla",
    "texto": "Você está projetando uma estratégia de mitigação contra ransomware.\nVocê realiza uma avaliação de risco de ransomware e identifica os ativos críticos para os negócios.\nVocê precisa recomendar uma solução para mitigar ameaças de ransomware seguindo as práticas recomendadas de segurança da Microsoft.\nQuais duas ações você deve incluir na recomendação? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Habilitar o registro em log de firewall para auditoria, sem restringir o tráfego de entrada ou saída.",
      "Usar ciclos estendidos de aplicação de patches para reduzir o risco de interrupções de serviço relacionadas a atualizações.",
      "Implementar backups imutáveis e offline com acesso restrito e testar procedimentos de restauração regularmente.",
      "Implantar o Privileged Identity Management (PIM) com acesso just-in-time (JIT) e fluxos de trabalho de aprovação."
    ],
    "respostas": [2, 3],
    "explicacao": "Backups imutáveis/offline com testes periódicos de restauração garantem a recuperação confiável dos dados mesmo após um ataque, enquanto o PIM com acesso JIT e aprovações elimina privilégios permanentes e impede o escalonamento lateral pelo ransomware. Apenas registrar logs sem bloquear tráfego e atrasar patches aumentam a exposição ao ataque.",
    "link": "https://learn.microsoft.com/pt-br/security/ransomware/protect-against-ransomware",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 53
  {
    "tipo": "comboboxs",
    "texto": "Você está projetando novos aplicativos do Azure com base nas práticas recomendadas de segurança do Microsoft Cloud Adoption Framework for Azure. Cada aplicativo será implantado em um ambiente dedicado e seguro contendo instâncias isoladas dos seguintes recursos principais de segurança:\n• Azure Key Vault\n• Redes virtuais\n• Uma assinatura do Azure\n• Atribuições do Azure Policy\n• Grupos de segurança de rede (NSGs)\n• Atribuições de controle de acesso baseado em função (RBAC)\nVocê precisa recomendar qual tipo de ambiente e qual módulo usar para implantar os aplicativos utilizando infraestrutura como código (IaC).\nO que você deve recomendar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tipo de ambiente:",
        "opcoes": [
          "Zona de destino (Landing zone)",
          "Grupo de gerenciamento (Management group)",
          "Nuvem privada (Private cloud)",
          "Grupo de recursos (Resource group)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Módulo:",
        "opcoes": [
          "Azure Resource Manager (ARM) ou Bicep",
          "Azure Resource Manager (ARM) ou Terraform",
          "Bicep ou Terraform"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No Microsoft Cloud Adoption Framework, um ambiente governado e isolado contendo assinatura dedicada, rede virtual, NSGs, Key Vault, RBAC e políticas para hospedar aplicativos é uma Zona de destino (Landing zone) de aplicativo. Conforme o gabarito de referência, a implantação declarativa como código (IaC) utiliza modelos do Azure Resource Manager (ARM) ou Bicep.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/ready/landing-zone/",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 54
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implementar um ambiente do Azure com base nos princípios de arquitetura de zona de destino em escala empresarial do Microsoft Cloud Adoption Framework. O ambiente hospedará três aplicativos com as seguintes características:\n• Cada aplicativo terá um ambiente de desenvolvimento, um ambiente de teste e um ambiente de produção.\n• Cada ambiente será gerenciado por uma equipe separada.\n• Cada aplicativo armazenará seus segredos no Azure Key Vault.\nVocê precisa recomendar quantas assinaturas do Azure e quantos cofres de chaves (key vaults) implantar nas zonas de destino de aplicativo.\nO que você deve recomendar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Assinaturas:",
        "opcoes": [
          "1",
          "3",
          "9",
          "10"
        ],
        "resposta": 2
      },
      {
        "requisito": "Cofres de chaves (Key vaults):",
        "opcoes": [
          "1",
          "3",
          "9",
          "10"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Seguindo o princípio de democratização de assinaturas do Cloud Adoption Framework e o isolamento por aplicativo e estágio (3 aplicativos × 3 ambientes gerenciados por equipes distintas = 9), recomenda-se implantar 9 assinaturas dedicadas de zona de destino de aplicativo e 9 instâncias separadas do Azure Key Vault (uma por aplicativo e ambiente) para limitar o raio de impacto e gerenciar o acesso com segurança.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/best-practices",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 55
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Microsoft 365 que contém um grupo chamado Group1 e 1.000 dispositivos Windows ingressados em um locatário do Microsoft Entra e gerenciados pelo Microsoft Intune. Todos os usuários entram nos dispositivos usando contas de usuário padrão.\nVocê planeja implantar um novo aplicativo chamado App1 para os membros do Group1, que precisarão de direitos administrativos para instalar novas versões do App1.\nVocê precisa garantir que os membros do Group1 possam instalar novas versões do App1 seguindo os princípios de Confiança Zero (Zero Trust).\nO que você deve implementar?",
    "opcoes": [
      "Microsoft Entra Privileged Identity Management (PIM)",
      "Gerenciamento de Privilégios de Ponto de Extremidade (EPM) do Microsoft Intune",
      "Solução de Senha de Administrador Local da Microsoft (Microsoft LAPS)",
      "Gerenciamento de direitos do Microsoft Entra (Microsoft Entra entitlement management)"
    ],
    "resposta": 1,
    "explicacao": "O Gerenciamento de Privilégios de Ponto de Extremidade (EPM) do Microsoft Intune permite que usuários padrão elevem privilégios pontualmente (just-in-time e com escopo restrito) apenas para tarefas ou arquivos específicos aprovados, como a instalação de novas versões do App1, sem conceder direitos permanentes de administrador local. PIM gerencia funções de nuvem e LAPS gerencia senhas de conta local.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/epm-overview",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 56
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Azure que usa o Microsoft Defender for Cloud.\nA empresa assina um contrato com o governo dos Estados Unidos.\nVocê precisa revisar a assinatura atual quanto à conformidade com o padrão NIST 800-53.\nO que você deve fazer primeiro?",
    "opcoes": [
      "No Azure Policy, atribuir uma definição de política interna com escopo na assinatura.",
      "No Microsoft Defender for Cloud Apps, criar uma política de acesso para aplicativos em nuvem.",
      "No Microsoft Defender for Cloud, ativar um padrão de segurança (security standard).",
      "No Microsoft Defender for Cloud, revisar as recomendações da pontuação segura (secure score)."
    ],
    "resposta": 2,
    "explicacao": "No Microsoft Defender for Cloud, o primeiro passo para avaliar a conformidade da assinatura contra um padrão regulatório específico como o NIST SP 800-53 é ativar esse padrão de segurança no painel de conformidade regulatória da assinatura. Uma única definição de política no Azure Policy não cobre todos os controles do NIST, e a pontuação segura avalia apenas o benchmark padrão da Microsoft.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/update-regulatory-compliance-packages",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém máquinas virtuais, contas de armazenamento e bancos de dados SQL do Azure.\nTodos os recursos passam por backup várias vezes ao dia usando o Backup do Azure.\nVocê está desenvolvendo uma estratégia de proteção contra ataques de ransomware.\nVocê precisa recomendar qual controle deve ser habilitado para garantir que o Backup do Azure possa ser usado para restaurar os recursos em caso de um ataque de ransomware bem-sucedido.\nQual controle você deve incluir na recomendação?",
    "opcoes": [
      "Executar backups offline para o Azure Data Box.",
      "Usar notificações do Azure Monitor quando as configurações de backup forem alteradas.",
      "Criptografar backups usando chaves gerenciadas pelo cliente (CMKs).",
      "Exigir PINs para operações críticas."
    ],
    "resposta": 3,
    "explicacao": "Exigir PINs para operações críticas no Backup do Azure adiciona uma camada de proteção contra ações destrutivas, como interromper backups ou excluir dados de recuperação, ajudando a preservar os backups disponíveis para restauração após um ataque de ransomware. Notificações apenas alertam após alterações, e CMKs protegem a confidencialidade dos dados em repouso.",
    "link": "https://learn.microsoft.com/pt-br/azure/backup/security-overview",
    "dominio": "Projetar soluções alinhadas às práticas recomendadas e prioridades de segurança",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 58
  {
    "tipo": "unica",
    "texto": "Você está avaliando um ambiente do Azure quanto à conformidade.\nVocê precisa projetar uma implementação do Azure Policy que possa ser usada para avaliar a conformidade sem alterar nenhum recurso.\nQual efeito você deve usar no Azure Policy?",
    "opcoes": [
      "Deny",
      "Modify",
      "Append",
      "Disabled"
    ],
    "resposta": 3,
    "explicacao": "Entre os efeitos listados, Deny bloqueia implantações fora de conformidade, Modify altera propriedades durante a criação/atualização e Append adiciona campos aos recursos. Conforme o gabarito de referência deste item, Disabled (ou o modo de imposição enforcementMode configurado como Disabled na atribuição) evita alterações ou bloqueios nos recursos.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/effects",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 59
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado.\nVocê está avaliando o relatório do Azure Security Benchmark V3, que lista os controles de conformidade: Segurança de Rede (NS), Gerenciamento de Identidade (IM), Acesso Privilegiado (PA), Proteção de Dados (DP), Gerenciamento de Ativos (AM), Registro em Log e Detecção de Ameaças (LT), Resposta a Incidentes (IR), Gerenciamento de Postura e Vulnerabilidades (PV), Segurança de Ponto de Extremidade (ES), Backup e Recuperação (BR) e Segurança de DevOps (DS).\nVocê precisa verificar se o Microsoft Defender for Servers está instalado em todas as máquinas virtuais que executam o Windows.\nQual controle de conformidade você deve avaliar?",
    "opcoes": [
      "Gerenciamento de Ativos (Asset Management)",
      "Gerenciamento de Postura e Vulnerabilidades (Posture and Vulnerability Management)",
      "Proteção de Dados (Data Protection)",
      "Segurança de Ponto de Extremidade (Endpoint Security)",
      "Resposta a Incidentes (Incident Response)"
    ],
    "resposta": 3,
    "explicacao": "O controle Segurança de Ponto de Extremidade (Endpoint Security — ES) no Azure Security Benchmark/MCSB abrange o uso de detecção e resposta de ponto de extremidade (EDR) e proteção antimalware nas máquinas virtuais, incluindo a verificação de habilitação do Microsoft Defender for Servers com integração ao Defender para Ponto de Extremidade.",
    "link": "https://learn.microsoft.com/pt-br/security/benchmark/azure/security-controls-v3-endpoint-security",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 60
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Microsoft 365 E5 e uma assinatura do Azure.\nVocê precisa avaliar o ambiente existente para aumentar a postura geral de segurança dos seguintes componentes:\n• Dispositivos Windows 11 gerenciados pelo Microsoft Intune\n• Contas de Armazenamento do Azure\n• Máquinas virtuais do Azure\nO que você deve usar para avaliar os componentes? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Dispositivos Windows 11:",
        "opcoes": [
          "Centro de conformidade do Microsoft 365",
          "Microsoft Defender XDR (Microsoft 365 Defender)",
          "Microsoft Defender for Cloud",
          "Microsoft Sentinel"
        ],
        "resposta": 1
      },
      {
        "requisito": "Máquinas virtuais do Azure:",
        "opcoes": [
          "Centro de conformidade do Microsoft 365",
          "Microsoft Defender XDR (Microsoft 365 Defender)",
          "Microsoft Defender for Cloud",
          "Microsoft Sentinel"
        ],
        "resposta": 2
      },
      {
        "requisito": "Contas de Armazenamento do Azure:",
        "opcoes": [
          "Centro de conformidade do Microsoft 365",
          "Microsoft Defender XDR (Microsoft 365 Defender)",
          "Microsoft Defender for Cloud",
          "Microsoft Sentinel"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Microsoft Defender XDR (que engloba o Microsoft Defender para Ponto de Extremidade) avalia a postura de segurança e vulnerabilidades de dispositivos clientes Windows 11 gerenciados pelo Intune. O Microsoft Defender for Cloud fornece gerenciamento de postura de segurança na nuvem (CSPM) e proteção de carga de trabalho para recursos do Azure, incluindo máquinas virtuais e contas de armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-cloud-introduction",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 61
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Azure com segurança aprimorada habilitada para o Microsoft Defender for Cloud.\nA empresa assina um contrato com o governo dos Estados Unidos.\nVocê precisa revisar a assinatura atual quanto à conformidade com o padrão NIST 800-53.\nO que você deve fazer primeiro?",
    "opcoes": [
      "No Azure Policy, atribuir uma iniciativa interna com escopo na assinatura.",
      "No Microsoft Sentinel, configurar o conector de dados do Microsoft Defender for Cloud.",
      "No Defender for Cloud, revisar o relatório de auditoria da linha de base de segurança do Azure.",
      "No Microsoft Defender for Cloud Apps, criar uma política de acesso para aplicativos em nuvem."
    ],
    "resposta": 0,
    "explicacao": "O Azure Policy disponibiliza uma definição de iniciativa interna de conformidade regulatória mapeada diretamente aos controles do NIST SP 800-53 Rev. 5; atribuir essa iniciativa no escopo da assinatura permite avaliar imediatamente a conformidade dos recursos e exibir os resultados no painel de conformidade regulatória do Defender for Cloud.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/samples/nist-sp-800-53-r5",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 62
  {
    "tipo": "multipla",
    "texto": "Você possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado e uma implementação na Amazon Web Services (AWS).\nVocê planeja estender a estratégia de segurança do Azure para a implementação da AWS. A solução NÃO usará o Azure Arc.\nQuais três serviços você pode usar para fornecer segurança aos recursos da AWS? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Microsoft Defender for Containers",
      "Microsoft Defender for Servers",
      "Acesso Condicional do Microsoft Entra",
      "Microsoft Entra Privileged Identity Management (PIM)",
      "Azure Policy"
    ],
    "respostas": [0, 2, 3],
    "explicacao": "Sem o uso do Azure Arc, o Microsoft Defender for Containers oferece proteção nativa multinuvem para clusters Amazon EKS via conector AWS, enquanto o Acesso Condicional e o PIM do Microsoft Entra protegem o acesso federado e privilegiado de identidades aos ambientes da AWS. O Azure Policy (para recursos fora do Azure) e a extensão de agente do Defender for Servers em instâncias EC2 dependem do Azure Arc.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/quickstart-onboard-aws",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 63
  {
    "tipo": "multipla",
    "texto": "Sua empresa tem uma rede local em Seattle e uma assinatura do Azure. A rede local contém um servidor de Área de Trabalho Remota (Remote Desktop).\nA empresa contrata uma empresa terceirizada de desenvolvimento na França para desenvolver e implantar recursos nas máquinas virtuais hospedadas na assinatura do Azure. Atualmente, os desenvolvedores conectam-se via RDP ao servidor local em Seattle (protegido por firewall que libera apenas IPs específicos da França) e, a partir dele, acessam as VMs no Azure.\nVocê precisa recomendar uma solução de segurança moderna baseada no modelo de Confiança Zero (Zero Trust) que minimize a latência para os desenvolvedores.\nQuais três ações você deve recomendar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Configurar grupos de segurança de rede (NSGs) para permitir acesso apenas de agrupamentos lógicos específicos de intervalos de endereços IP.",
      "Implantar um servidor de Área de Trabalho Remota em uma região do Azure localizada na França.",
      "Migrar do servidor de Área de Trabalho Remota para a Área de Trabalho Virtual do Azure (Azure Virtual Desktop).",
      "Implementar o Firewall do Azure (Azure Firewall) para restringir o acesso de saída do pool de hosts.",
      "Configurar o Acesso Condicional do Microsoft Entra com autenticação multifator (MFA) e locais nomeados."
    ],
    "respostas": [2, 3, 4],
    "explicacao": "Migrar para a Área de Trabalho Virtual do Azure (Azure Virtual Desktop) elimina portas RDP expostas e aproxima os hosts dos desenvolvedores na França (reduzindo latência); o Acesso Condicional do Microsoft Entra com MFA e locais nomeados impõe verificação explícita Zero Trust; e o Firewall do Azure controla e restringe o tráfego de saída do pool de hosts.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/protect-azure-virtual-desktop",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 64
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa possui um ambiente multinuvem contendo uma assinatura do Microsoft 365, uma assinatura do Azure e uma implementação da Amazon Web Services (AWS).\nVocê precisa recomendar uma solução de gerenciamento da postura de segurança para os seguintes componentes:\n• Dispositivos Azure IoT Edge\n• Instâncias AWS EC2\nQuais serviços você deve incluir na recomendação? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Para os dispositivos IoT Edge:",
        "opcoes": [
          "Azure Arc",
          "Microsoft Defender for Cloud",
          "Microsoft Defender for Cloud Apps",
          "Microsoft Defender para Ponto de Extremidade",
          "Microsoft Defender para IoT"
        ],
        "resposta": 4
      },
      {
        "requisito": "Para as instâncias AWS EC2:",
        "opcoes": [
          "Somente Azure Arc",
          "Microsoft Defender for Cloud e Azure Arc",
          "Somente Microsoft Defender for Cloud Apps",
          "Somente Microsoft Defender for Cloud",
          "Microsoft Defender para Ponto de Extremidade e Azure Arc",
          "Somente Microsoft Defender para Ponto de Extremidade"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Microsoft Defender para IoT oferece um módulo de segurança dedicado para monitorar a postura, vulnerabilidades e alertas em dispositivos Azure IoT Edge. Para instâncias AWS EC2, a combinação do Microsoft Defender for Cloud com o Azure Arc integra os servidores ao CSPM multinuvem, avalia conformidade e provisiona os agentes de segurança necessários.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/quickstart-onboard-aws",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 65
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma infraestrutura de nuvem híbrida.\nA empresa planeja contratar vários funcionários temporários em um curto período, que precisarão acessar aplicativos e dados na rede local da empresa.\nA política de segurança da empresa proíbe o uso de dispositivos pessoais para acessar dados e aplicativos corporativos diretamente.\nVocê precisa recomendar uma solução para fornecer aos funcionários temporários acesso aos recursos da empresa. A solução deve ser escalável sob demanda.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Implantar a Área de Trabalho Virtual do Azure (Azure Virtual Desktop), o Acesso Condicional do Microsoft Entra e o Microsoft Defender for Cloud Apps.",
      "Reprojetar a infraestrutura de VPN adotando uma configuração de túnel dividido (split tunnel).",
      "Implantar o Microsoft Intune (Endpoint Manager) e o Acesso Condicional do Microsoft Entra.",
      "Migrar os aplicativos locais para aplicativos baseados em nuvem."
    ],
    "resposta": 0,
    "explicacao": "A Área de Trabalho Virtual do Azure (AVD) permite fornecer áreas de trabalho virtuais gerenciadas que escalam sob demanda sem armazenar dados corporativos nos dispositivos pessoais dos contratados, conectando-se à rede local via VPN ou ExpressRoute. O Acesso Condicional do Microsoft Entra e o Defender for Cloud Apps adicionam controles de identidade e sessão em tempo real.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-desktop/security-guide",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 66
  {
    "tipo": "multipla",
    "texto": "Sua empresa está se preparando para a adoção da nuvem.\nVocê está projetando a segurança para zonas de destino do Azure (Azure landing zones).\nQuais dois controles preventivos você pode implementar para aumentar a pontuação segura (secure score)? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Firewall de Aplicativo Web do Azure (Azure WAF)",
      "Microsoft Entra Privileged Identity Management (PIM)",
      "Microsoft Sentinel",
      "Firewall do Azure (Azure Firewall)",
      "Alertas do Microsoft Defender for Cloud"
    ],
    "respostas": [0, 3],
    "explicacao": "O Firewall de Aplicativo Web do Azure (WAF) e o Firewall do Azure atuam como controles preventivos de rede na zona de destino, bloqueando ataques a aplicativos Web e filtrando tráfego de rede não autorizado para elevar a postura de segurança. O Microsoft Sentinel e os alertas do Defender for Cloud são controles de detecção e resposta, não preventivos.",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/ready/landing-zone/design-area/security",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 67
  {
    "tipo": "multipla",
    "texto": "Você está projetando a segurança para uma zona de destino do Azure.\nSua empresa identifica os seguintes requisitos de conformidade e privacidade:\n• Criptografar dados de titulares de cartão usando chaves de criptografia gerenciadas pela empresa.\n• Criptografar arquivos de sinistros de seguro usando chaves de criptografia hospedadas localmente (on-premises).\nQuais duas configurações atendem aos requisitos de conformidade e privacidade? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Armazenar os dados de titulares de cartão em um Banco de Dados SQL do Azure criptografado usando chaves gerenciadas pela Microsoft.",
      "Armazenar os dados de sinistros de seguro no Armazenamento de Blobs do Azure criptografado usando chaves fornecidas pelo cliente (customer-provided keys).",
      "Armazenar os dados de titulares de cartão em um Banco de Dados SQL do Azure criptografado usando chaves armazenadas no HSM Gerenciado do Azure Key Vault.",
      "Armazenar os dados de sinistros de seguro nos Arquivos do Azure criptografados usando o HSM Gerenciado do Azure Key Vault."
    ],
    "respostas": [1, 2],
    "explicacao": "Para dados de titulares de cartão com chaves gerenciadas pela empresa (BYOK/CMK), a criptografia TDE do Banco de Dados SQL do Azure com chaves no HSM Gerenciado do Azure Key Vault atende ao controle de ciclo de vida das chaves. Para manter as chaves hospedadas exclusivamente no ambiente local (on-premises), o Armazenamento de Blobs do Azure com chaves fornecidas pelo cliente (CPK) permite enviar a chave em cada solicitação sem armazená-la no Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/blobs/encryption-customer-provided-keys",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 68
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado.\nVocê precisa impor os padrões ISO 27001:2013 para a assinatura. A solução deve garantir que os recursos fora de conformidade sejam corrigidos automaticamente.\nO que você deve usar?",
    "opcoes": [
      "Azure Policy",
      "Azure Blueprints",
      "o painel de conformidade regulatória no Microsoft Defender for Cloud",
      "controle de acesso baseado em função do Azure (Azure RBAC)"
    ],
    "resposta": 0,
    "explicacao": "O Azure Policy permite atribuir iniciativas regulatórias como a ISO 27001 e utilizar efeitos como Deny, Modify e DeployIfNotExists com tarefas de correção (remediation tasks) para impor configurações e corrigir automaticamente recursos fora de conformidade. O painel de conformidade regulatória apenas exibe o status, e o RBAC controla permissões de acesso.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/samples/iso-27001",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 69
  {
    "tipo": "dragdrop",
    "texto": "Você possui uma assinatura do Microsoft 365.\nVocê precisa recomendar uma solução de segurança para monitorar as seguintes atividades:\n• Contas de usuário potencialmente comprometidas\n• Usuários executando downloads em massa de arquivos do Microsoft SharePoint Online\nAssocie os componentes apropriados às atividades corretas. Cada componente pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Uma política de prevenção contra perda de dados (DLP)" },
      { "label": "Acesso Condicional do Microsoft Entra" },
      { "label": "Microsoft Entra ID Protection" },
      { "label": "Microsoft Defender for Cloud" },
      { "label": "Microsoft Defender for Cloud Apps" }
    ],
    "grupos": [
      "Contas de usuário potencialmente comprometidas:",
      "Usuários executando downloads em massa de arquivos do SharePoint Online:"
    ],
    "respostas": {
      "Contas de usuário potencialmente comprometidas:": ["Microsoft Entra ID Protection"],
      "Usuários executando downloads em massa de arquivos do SharePoint Online:": ["Microsoft Defender for Cloud Apps"]
    },
    "explicacao": "O Microsoft Entra ID Protection detecta riscos de usuário e de entrada (como credenciais vazadas e viagens impossíveis) para identificar contas potencialmente comprometidas. O Microsoft Defender for Cloud Apps inclui políticas internas de detecção de anomalias e atividades para alertar sobre downloads em massa no SharePoint Online.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-protection/overview-identity-protection",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 70
  {
    "tipo": "unica",
    "texto": "Sua empresa conclui a adoção do Azure e está implementando o Microsoft Defender for Cloud.\nVocê recebe as seguintes recomendações no Defender for Cloud:\n• O acesso a contas de armazenamento com configurações de firewall e rede virtual deve ser restrito.\n• As contas de armazenamento devem restringir o acesso à rede usando regras de rede virtual.\n• A conta de armazenamento deve usar uma conexão de link privado.\n• O acesso público à conta de armazenamento deve ser proibido.\nVocê precisa recomendar um serviço para mitigar os riscos identificados relacionados a essas recomendações.\nO que você deve recomendar?",
    "opcoes": [
      "Azure Policy",
      "Observador de Rede do Azure (Azure Network Watcher)",
      "Análise de Armazenamento do Azure",
      "Microsoft Sentinel"
    ],
    "resposta": 0,
    "explicacao": "O Azure Policy é o mecanismo subjacente que permite impor governança e prevenir configurações incorretas em contas de armazenamento (como proibir acesso público ou exigir regras de firewall e links privados) em toda a assinatura ou grupo de gerenciamento. Network Watcher, Análise de Armazenamento e Sentinel destinam-se a monitoramento e diagnóstico, não à imposição preventiva de configuração.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/security-policy-concept",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 71
  {
    "tipo": "unica",
    "texto": "Você recebe um alerta de segurança de alta gravidade no Microsoft Defender for Cloud informando que o kit de ferramentas de exploração MicroBurst (módulo Get-AZStorageKeysREST) foi usado para extrair chaves das suas contas de armazenamento, detectado pela análise dos logs de atividades do Azure e das operações de gerenciamento de recursos.\nApós remediar a ameaça, qual definição de política você deve atribuir para impedir que essa ameaça ocorra novamente?",
    "opcoes": [
      "O acesso público à conta de armazenamento deve ser proibido",
      "O HSM Gerenciado do Azure Key Vault deve ter a proteção contra limpeza habilitada",
      "As contas de armazenamento devem impedir o acesso por chave compartilhada",
      "As chaves da conta de armazenamento não devem estar expiradas"
    ],
    "resposta": 2,
    "explicacao": "Atribuir a definição de política \"As contas de armazenamento devem impedir o acesso por chave compartilhada\" (Storage accounts should prevent shared key access) desabilita a autorização baseada em chaves de acesso da conta e impõe o uso de credenciais do Microsoft Entra ID com Azure RBAC, neutralizando o impacto de ferramentas que extraem chaves compartilhadas.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/shared-key-authorization-prevent",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 72
  {
    "tipo": "multipla",
    "texto": "Você possui 50 assinaturas do Azure.\nVocê precisa monitorar os recursos nas assinaturas quanto à conformidade com os padrões ISO 27001:2013. A solução deve minimizar o esforço necessário para modificar a lista de definições de política monitoradas para as assinaturas.\nQuais são duas maneiras de atingir o objetivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Atribuir uma iniciativa a um grupo de gerenciamento.",
      "Atribuir uma política a cada assinatura.",
      "Atribuir uma política a um grupo de gerenciamento.",
      "Atribuir uma iniciativa a cada assinatura.",
      "Atribuir um blueprint a cada assinatura.",
      "Atribuir um blueprint a um grupo de gerenciamento."
    ],
    "respostas": [0, 5],
    "explicacao": "Agrupar as múltiplas definições de política do padrão ISO 27001:2013 em uma iniciativa do Azure Policy (ou em um Azure Blueprint) e aplicá-la no escopo de um grupo de gerenciamento que englobe as 50 assinaturas propaga a governança por herança e centraliza a manutenção da lista de políticas em um único ponto. Atribuir itens individualmente em cada assinatura ou usar apenas uma política isolada não atende aos requisitos.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/management-groups/overview",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 73
  {
    "tipo": "comboboxs",
    "texto": "Você abre as recomendações do Microsoft Defender for Cloud para a Subscription1 e observa os controles de pontuação segura, incluindo \"Restringir acesso não autorizado à rede\" (1 de 11 recursos não íntegros) e \"Habilitar proteção de ponto de extremidade\" (2 de 3 recursos não íntegros).\nUse os menus suspensos para selecionar a opção de resposta que completa corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Para aumentar a pontuação do controle Restringir acesso não autorizado à rede, implemente:",
        "opcoes": [
          "políticas de Acesso Condicional do Microsoft Entra",
          "Firewall de Aplicativo Web do Azure (WAF)",
          "grupos de segurança de rede (NSGs)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para aumentar a pontuação do controle Habilitar proteção de ponto de extremidade, implemente:",
        "opcoes": [
          "Microsoft Defender for Resource Manager",
          "Microsoft Defender for Servers",
          "pontos de extremidade privados (private endpoints)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No Microsoft Defender for Cloud, a implementação de grupos de segurança de rede (NSGs) em sub-redes e interfaces de rede resolve recomendações do controle \"Restringir acesso não autorizado à rede\". O controle \"Habilitar proteção de ponto de extremidade\" exige uma solução de proteção/EDR ativa nas VMs, fornecida pelo Microsoft Defender for Servers.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/secure-score-security-controls",
    "dominio": "Projetar operações de segurança, identidade e recursos de conformidade",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 74
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos declarados.\nVocê possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado e está avaliando o relatório do Azure Security Benchmark V3.\nNos controles \"Proteger portas de gerenciamento\" (Secure management ports), você descobre que tem 0 de 8 pontos potenciais.\nVocê precisa recomendar configurações para aumentar a pontuação dos controles \"Proteger portas de gerenciamento\".\nSolução: Você recomenda habilitar a extensão VMAccess em todas as máquinas virtuais.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. A extensão VMAccess é utilizada para redefinir senhas ou configurações de acesso remoto (RDP/SSH) em máquinas virtuais, não para restringir a exposição de portas de gerenciamento. Para aumentar a pontuação do controle \"Proteger portas de gerenciamento\", recomenda-se habilitar o acesso just-in-time (JIT) à VM, fechar portas de gerenciamento ou restringi-las com NSGs.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/secure-score-security-controls",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 75
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos declarados.\nVocê possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado e está avaliando o relatório do Azure Security Benchmark V3.\nNos controles \"Proteger portas de gerenciamento\" (Secure management ports), você descobre que tem 0 de 8 pontos potenciais.\nVocê precisa recomendar configurações para aumentar a pontuação dos controles \"Proteger portas de gerenciamento\".\nSolução: Você recomenda habilitar a proteção adaptável de rede (adaptive network hardening).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. A proteção adaptável de rede (adaptive network hardening) recomenda refinamentos de regras de NSG com base em padrões de tráfego e pertence ao controle de restrição de acesso não autorizado à rede, não ao controle específico \"Proteger portas de gerenciamento\" (que exige fechamento de portas ou acesso just-in-time à VM).",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/secure-score-security-controls",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 76
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos declarados.\nVocê possui uma assinatura do Azure com o Microsoft Defender for Cloud habilitado e está avaliando o relatório do Azure Security Benchmark V3.\nNos controles \"Proteger portas de gerenciamento\" (Secure management ports), você descobre que tem 0 de 8 pontos potenciais.\nVocê precisa recomendar configurações para aumentar a pontuação dos controles \"Proteger portas de gerenciamento\".\nSolução: Você recomenda habilitar o acesso just-in-time (JIT) à VM em todas as máquinas virtuais.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Sim, atende ao objetivo. O controle \"Proteger portas de gerenciamento\" no Microsoft Defender for Cloud avalia diretamente se as portas de gerenciamento (como RDP e SSH) estão fechadas ou protegidas por controle de acesso de rede just-in-time (JIT), reduzindo a exposição a ataques de força bruta e elevando a pontuação segura.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/just-in-time-access-overview",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 77
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos declarados.\nSua rede local contém um aplicativo Web de comércio eletrônico desenvolvido em Angular e Node.js que usa um banco de dados MongoDB.\nVocê planeja migrar o aplicativo Web para o Azure com a seguinte arquitetura proposta como zona de destino: Navegador do Cliente -> Aplicativo Web do Serviço de Aplicativo do Azure -> Azure Cosmos DB e Pesquisa Cognitiva do Azure (Azure AI Search).\nVocê precisa fornecer recomendações para proteger a conexão entre o aplicativo Web e o banco de dados seguindo o modelo de Confiança Zero (Zero Trust).\nSolução: Você recomenda criar pontos de extremidade privados (private endpoints) para o aplicativo Web e a camada de banco de dados.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Sim, atende ao objetivo. Criar pontos de extremidade privados (via Azure Private Link) para o aplicativo Web e para o Azure Cosmos DB garante que o tráfego entre a camada de aplicativo e o banco de dados trafegue exclusivamente pela rede privada da rede virtual sobre o backbone da Microsoft, eliminando a exposição pública e alinhando-se ao modelo Zero Trust.",
    "link": "https://learn.microsoft.com/pt-br/azure/private-link/private-endpoint-overview",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 78
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos declarados.\nSua rede local contém um aplicativo Web de comércio eletrônico desenvolvido em Angular e Node.js que usa um banco de dados MongoDB.\nVocê planeja migrar o aplicativo Web para o Azure com a seguinte arquitetura proposta como zona de destino: Navegador do Cliente -> Aplicativo Web do Serviço de Aplicativo do Azure -> Azure Cosmos DB e Pesquisa Cognitiva do Azure (Azure AI Search).\nVocê precisa fornecer recomendações para proteger a conexão entre o aplicativo Web e o banco de dados seguindo o modelo de Confiança Zero (Zero Trust).\nSolução: Você recomenda implementar o Azure Key Vault para armazenar credenciais.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. Embora o Azure Key Vault seja uma boa prática para proteger segredos e chaves, ele não protege nem isola o canal de conexão de rede entre o aplicativo Web e o banco de dados contra exposição em pontos de extremidade públicos. Para proteger a conexão em si, são necessários pontos de extremidade privados (Private Endpoints).",
    "link": "https://learn.microsoft.com/pt-br/azure/private-link/private-endpoint-overview",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 79
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos declarados.\nSua rede local contém um aplicativo Web de comércio eletrônico desenvolvido em Angular e Node.js que usa um banco de dados MongoDB.\nVocê planeja migrar o aplicativo Web para o Azure com a seguinte arquitetura proposta como zona de destino: Navegador do Cliente -> Aplicativo Web do Serviço de Aplicativo do Azure -> Azure Cosmos DB e Pesquisa Cognitiva do Azure (Azure AI Search).\nVocê precisa fornecer recomendações para proteger a conexão entre o aplicativo Web e o banco de dados seguindo o modelo de Confiança Zero (Zero Trust).\nSolução: Você recomenda implementar o Gateway de Aplicativo do Azure (Azure Application Gateway) com o Firewall de Aplicativo Web do Azure (WAF).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. O Gateway de Aplicativo do Azure com WAF protege o tráfego HTTP/HTTPS de entrada entre os navegadores dos clientes e o aplicativo Web, mas não protege nem isola a conexão interna entre o aplicativo Web e a camada de banco de dados (Azure Cosmos DB). Para isso, devem ser usados pontos de extremidade privados.",
    "link": "https://learn.microsoft.com/pt-br/azure/private-link/private-endpoint-overview",
    "dominio": "Projetar soluções de segurança para aplicativos e dados",
    "simulado": "sc100-2026-bloco01"
  },

  // Questao 80
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Microsoft 365 e uma assinatura do Azure. O Microsoft Defender XDR (Microsoft 365 Defender) e o Microsoft Defender for Cloud estão habilitados.\nA assinatura do Azure contém 50 máquinas virtuais, e cada uma executa aplicativos diferentes no Windows Server 2019.\nVocê precisa recomendar uma solução para garantir que apenas aplicativos autorizados possam ser executados nas máquinas virtuais. Se um aplicativo não autorizado tentar ser executado ou instalado, ele deverá ser bloqueado automaticamente até que um administrador o autorize.\nQual controle de segurança você deve recomendar?",
    "opcoes": [
      "controles adaptáveis de aplicativos (adaptive application controls) no Microsoft Defender for Cloud",
      "políticas de proteção de aplicativo no Microsoft Intune (Endpoint Manager)",
      "políticas de detecção de anomalias de descoberta de aplicativos no Microsoft Defender for Cloud Apps",
      "controles de conformidade do Azure Security Benchmark no Microsoft Defender for Cloud"
    ],
    "resposta": 0,
    "explicacao": "Os controles adaptáveis de aplicativos no Microsoft Defender for Cloud utilizam aprendizado de máquina para criar listas de permissões (allowlists) de softwares confiáveis em grupos de VMs Windows/Linux e permitem aplicar regras para bloquear ou alertar sobre a execução de aplicativos não autorizados. As políticas de proteção de aplicativo do Intune destinam-se a aplicativos móveis/clientes gerenciados.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/adaptive-application-controls",
    "dominio": "Projetar soluções de segurança para infraestrutura",
    "simulado": "sc100-2026-bloco01"
  }
];