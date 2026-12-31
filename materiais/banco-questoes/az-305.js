export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém um aplicativo personalizado chamado Application1. O Application1 foi desenvolvido por uma empresa externa chamada Fabrikam, Ltd. Os desenvolvedores da Fabrikam receberam permissões de controle de acesso baseado em função (RBAC) para os componentes do Application1. Todos os usuários possuem licença do plano Microsoft 365 E5.\nVocê precisa recomendar uma solução para verificar se os desenvolvedores da Fabrikam ainda precisam de permissões para o Application1. A solução deve atender aos seguintes requisitos:\n• Enviar ao gerente dos desenvolvedores uma mensagem de e-mail mensal que liste as permissões de acesso ao Application1.\n• Se o gerente não verificar uma permissão de acesso, revogar essa permissão automaticamente.\n• Minimizar o esforço de desenvolvimento.\nO que você deve recomendar?",
    "opcoes": [
      "No Microsoft Entra ID, criar uma revisão de acesso (access review) do Application1.",
      "Criar um runbook da Automação do Azure que execute o cmdlet Get-AzRoleAssignment.",
      "No Microsoft Entra Privileged Identity Management (PIM), criar uma atribuição de função personalizada para os recursos do Application1.",
      "Criar um runbook da Automação do Azure que execute o cmdlet Get-AzureADUserAppRoleAssignment."
    ],
    "resposta": 0,
    "explicacao": "As revisões de acesso (Access Reviews) do Microsoft Entra ID são um recurso nativo de governança que permite configurar revisões recorrentes (como mensais) para acesso a aplicativos, atribuir o gerente como revisor, enviar notificações automáticas por e-mail e aplicar resultados automaticamente revogando permissões negadas ou sem resposta, sem exigir código personalizado. Os runbooks da Automação do Azure demandam alto esforço de desenvolvimento e manutenção, enquanto o PIM é voltado à elevação Just-In-Time de funções privilegiadas, e não à certificação recorrente de acesso comum a aplicativos.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/create-access-review",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure. A assinatura tem um contêiner de blobs que contém vários blobs.\nDez usuários do departamento financeiro da sua empresa planejam acessar os blobs durante o mês de abril.\nVocê precisa recomendar uma solução para habilitar o acesso aos blobs somente durante o mês de abril.\nQual solução de segurança você deve incluir na recomendação?",
    "opcoes": [
      "Assinaturas de acesso compartilhado (SAS)",
      "Políticas de Acesso Condicional",
      "Certificados",
      "Chaves de acesso"
    ],
    "resposta": 0,
    "explicacao": "As assinaturas de acesso compartilhado (SAS) permitem delegar acesso granular e limitado por tempo (definindo hora de início e expiração, como de 1º a 30 de abril) a contêineres ou blobs sem expor as chaves da conta de armazenamento. Políticas de Acesso Condicional não controlam diretamente janelas de expiração no plano de dados de blobs; certificados são usados para autenticação ou criptografia; e chaves de acesso concedem controle total à conta sem restrição de período ou escopo.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/storage-sas-overview",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 03
  {
    "tipo": "multipla",
    "texto": "Você possui um locatário do Microsoft Entra ID sincronizado com um domínio do Active Directory local.\nVocê tem um aplicativo Web interno chamado WebApp1 hospedado localmente. O WebApp1 usa a Autenticação Integrada do Windows.\nAlguns usuários trabalham remotamente e NÃO possuem acesso VPN à rede local.\nVocê precisa fornecer aos usuários remotos acesso com logon único (SSO) ao WebApp1.\nQuais dois recursos você deve incluir na solução? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Proxy de Aplicativo do Microsoft Entra",
      "Microsoft Entra Privileged Identity Management (PIM)",
      "Políticas de Acesso Condicional",
      "Azure Arc",
      "Aplicativos empresariais do Microsoft Entra",
      "Azure Application Gateway"
    ],
    "respostas": [0, 4],
    "explicacao": "O Proxy de Aplicativo do Microsoft Entra publica aplicativos Web locais com segurança para usuários remotos sem exigir VPN, utilizando um conector local de saída e oferecendo suporte à Delegação Restrita de Kerberos (KCD) para SSO com Autenticação Integrada do Windows. Os aplicativos empresariais do Microsoft Entra fornecem o plano de gerenciamento onde o WebApp1 é registrado, vinculado ao proxy e configurado para SSO e atribuição de usuários. PIM, Acesso Condicional, Azure Arc e Application Gateway não oferecem esse conjunto nativo de publicação e SSO com KCD.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/app-proxy/application-proxy-configure-single-sign-on-with-kcd",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você possui um locatário do Microsoft Entra ID chamado contoso.com que contém um grupo de segurança chamado Group1. O Group1 está configurado para associação atribuída. O Group1 tem 50 membros, incluindo 20 usuários convidados.\nVocê precisa recomendar uma solução para avaliar a associação do Group1. A solução deve atender aos seguintes requisitos:\n• A avaliação deve ser repetida automaticamente a cada três meses.\n• Cada membro deve poder informar se ainda precisa estar no Group1.\n• Usuários que informarem que não precisam estar no Group1 devem ser removidos automaticamente.\n• Usuários que não responderem se precisam estar no Group1 devem ser removidos automaticamente.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Implementar o Microsoft Entra ID Protection.",
      "Alterar o tipo de associação do Group1 para Usuário Dinâmico.",
      "Criar uma revisão de acesso (access review).",
      "Implementar o Microsoft Entra Privileged Identity Management (PIM)."
    ],
    "resposta": 2,
    "explicacao": "Uma revisão de acesso no Microsoft Entra ID atende diretamente a todos os requisitos: permite agendar recorrência trimestral, habilitar autorrevisão (para que cada membro confirme sua necessidade de acesso) e remover automaticamente usuários que negarem o acesso ou não responderem no prazo. O ID Protection trata de riscos de entrada/usuário; grupos dinâmicos dependem de atributos e não de confirmação periódica; e o PIM é focado em funções privilegiadas.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/create-access-review",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 05
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implantar o Azure Databricks para dar suporte a um aplicativo de aprendizado de máquina. Os engenheiros de dados montarão uma conta do Azure Data Lake Storage no sistema de arquivos do Databricks. As permissões de pastas são concedidas diretamente aos engenheiros de dados.\nVocê precisa recomendar um design para a implantação planejada do Databricks que atenda aos seguintes requisitos:\n• Garantir que os engenheiros de dados possam acessar somente as pastas para as quais possuem permissões.\n• Minimizar o esforço de desenvolvimento.\n• Minimizar custos.\nO que você deve incluir na recomendação? Selecione as opções apropriadas para cada item.",
    "pares": [
      {
        "requisito": "SKU do Databricks:",
        "opcoes": [
          "Premium",
          "Standard"
        ],
        "resposta": 0
      },
      {
        "requisito": "Configuração do cluster:",
        "opcoes": [
          "Passagem de credenciais (Credential passthrough)",
          "Identidades gerenciadas",
          "MLflow",
          "Um runtime que contém Photon",
          "Escopo de segredo (Secret scope)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O SKU Premium do Azure Databricks é obrigatório para habilitar controles de acesso baseados em função e a passagem de credenciais (Credential passthrough). A passagem de credenciais permite que os engenheiros de dados se autentiquem automaticamente no Azure Data Lake Storage com suas próprias identidades do Microsoft Entra ID, respeitando as permissões de pasta atribuídas a cada usuário sem precisar configurar entidades de serviço ou chaves manuais.",
    "link": "https://learn.microsoft.com/pt-br/azure/databricks/data-governance/credential-passthrough/adls-passthrough",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 06
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implantar um aplicativo Web do Azure chamado App1 que usará autenticação do Microsoft Entra ID.\nO App1 será acessado pela Internet pelos usuários da sua empresa. Todos os usuários possuem computadores com Windows 10 ingressados no Microsoft Entra ID.\nVocê precisa recomendar uma solução para garantir que os usuários possam se conectar ao App1 sem serem solicitados a autenticar e possam acessar o App1 somente a partir de computadores pertencentes à empresa.\nO que você deve recomendar para cada requisito?",
    "pares": [
      {
        "requisito": "Os usuários podem se conectar ao App1 sem solicitação de autenticação:",
        "opcoes": [
          "Um registro de aplicativo do Microsoft Entra ID",
          "Uma identidade gerenciada do Microsoft Entra ID",
          "Proxy de Aplicativo do Microsoft Entra"
        ],
        "resposta": 0
      },
      {
        "requisito": "Os usuários podem acessar o App1 somente a partir de computadores pertencentes à empresa:",
        "opcoes": [
          "Uma política de Acesso Condicional",
          "Uma unidade administrativa do Microsoft Entra ID",
          "Azure Application Gateway",
          "Azure Blueprints",
          "Azure Policy"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Um registro de aplicativo do Microsoft Entra ID integra o App1 ao locatário para habilitar o logon único (SSO), permitindo que usuários em dispositivos Windows 10 ingressados no Microsoft Entra ID acessem o aplicativo sem novos prompts de credenciais. Uma política de Acesso Condicional avalia o estado do dispositivo e restringe o acesso apenas a dispositivos em conformidade ou ingressados corporativamente.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 07
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão na série contém uma solução exclusiva que pode atender às metas declaradas.\nSua empresa implanta várias máquinas virtuais localmente e no Azure. O ExpressRoute está implantado e configurado para conectividade entre o ambiente local e o Azure.\nVárias máquinas virtuais apresentam problemas de conectividade de rede.\nVocê precisa analisar o tráfego de rede para identificar se os pacotes estão sendo permitidos ou negados para as máquinas virtuais.\nSolução: Usar a Análise de Tráfego (Traffic Analytics) no Observador de Rede do Azure (Azure Network Watcher) para analisar o tráfego de rede.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "A Análise de Tráfego (Traffic Analytics) processa logs de fluxo de forma agregada e com latência para fornecer visibilidade de padrões, tendências e segurança, mas não realiza verificação determinística imediata por pacote para diagnosticar qual regra específica de grupo de segurança de rede (NSG) está permitindo ou negando tráfego para uma VM. Para essa necessidade diagnóstica direta, o recurso correto é a Verificação de Fluxo de IP (IP Flow Verify) do Azure Network Watcher.",
    "link": "https://learn.microsoft.com/pt-br/azure/network-watcher/ip-flow-verify-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão na série contém uma solução exclusiva que pode atender às metas declaradas.\nSua empresa implanta várias máquinas virtuais localmente e no Azure. O ExpressRoute está implantado e configurado para conectividade entre o ambiente local e o Azure.\nVárias máquinas virtuais apresentam problemas de conectividade de rede.\nVocê precisa analisar o tráfego de rede para identificar se os pacotes estão sendo permitidos ou negados para as máquinas virtuais.\nSolução: Usar o Assistente do Azure (Azure Advisor) para analisar o tráfego de rede.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "O Azure Advisor é um mecanismo de recomendações de práticas recomendadas (custo, segurança, confiabilidade, excelência operacional e desempenho). Ele não inspeciona tráfego de rede nem avalia se pacotes específicos são permitidos ou bloqueados por regras de NSG. A ferramenta apropriada é a Verificação de Fluxo de IP (IP Flow Verify) no Azure Network Watcher.",
    "link": "https://learn.microsoft.com/pt-br/azure/advisor/advisor-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 09
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão na série contém uma solução exclusiva que pode atender às metas declaradas.\nSua empresa implanta várias máquinas virtuais localmente e no Azure. O ExpressRoute está implantado e configurado para conectividade entre o ambiente local e o Azure.\nVárias máquinas virtuais apresentam problemas de conectividade de rede.\nVocê precisa analisar o tráfego de rede para identificar se os pacotes estão sendo permitidos ou negados para as máquinas virtuais.\nSolução: Usar o Observador de Rede do Azure (Azure Network Watcher) para executar a Verificação de Fluxo de IP (IP flow verify) a fim de analisar o tráfego de rede.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "A Verificação de Fluxo de IP (IP Flow Verify) do Azure Network Watcher testa um pacote específico (IP de origem/destino, porta, protocolo e direção) contra as regras efetivas de grupos de segurança de rede (NSGs) aplicadas à interface de rede ou sub-rede da máquina virtual, informando imediatamente se o tráfego é permitido ou negado e qual regra causou a decisão.",
    "link": "https://learn.microsoft.com/pt-br/azure/network-watcher/ip-flow-verify-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 10
  {
    "tipo": "dragdrop",
    "texto": "Você possui uma assinatura do Azure que contém máquinas virtuais do Azure executando Windows Server 2016 e Linux.\nVocê precisa usar o Azure Monitor para criar uma estratégia de alertas para eventos relacionados à segurança.\nQuais tabelas do Azure Monitor Logs você deve consultar? Associe cada tabela ao tipo de log correto. Cada tabela pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "AzureActivity" },
      { "label": "AzureDiagnostics" },
      { "label": "Event" },
      { "label": "Syslog" }
    ],
    "grupos": [
      "Eventos dos logs de eventos do Windows:",
      "Eventos do log do sistema Linux:"
    ],
    "respostas": {
      "Eventos dos logs de eventos do Windows:": ["Event"],
      "Eventos do log do sistema Linux:": ["Syslog"]
    },
    "explicacao": "Os eventos coletados dos logs de eventos padrão do Windows (Aplicativo, Sistema e afins) pelo agente do Azure Monitor são armazenados na tabela Event. Já as mensagens de log do sistema operacional Linux coletadas pelo daemon syslog são ingeridas na tabela Syslog. AzureActivity armazena logs do plano de controle da assinatura e AzureDiagnostics armazena logs de diagnóstico de recursos PaaS.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/agents/data-collection-rule-azure-monitor-agent",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 11
  {
    "tipo": "multipla",
    "texto": "Você está projetando um grande ambiente do Azure que conterá muitas assinaturas.\nVocê planeja usar o Azure Policy como parte de uma solução de governança.\nA quais três escopos você pode atribuir definições do Azure Policy? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Unidades administrativas do Microsoft Entra ID",
      "Locatários do Microsoft Entra ID",
      "Assinaturas",
      "Recursos de computação",
      "Grupos de recursos",
      "Grupos de gerenciamento"
    ],
    "respostas": [2, 4, 5],
    "explicacao": "As definições do Azure Policy podem ser atribuídas nos escopos hierárquicos do Azure Resource Manager: grupos de gerenciamento (management groups), assinaturas (subscriptions) e grupos de recursos (resource groups), além de recursos individuais quando aplicável, embora a hierarquia padrão de escopo de governança seja formada por esses três contêineres. Unidades administrativas e locatários do Microsoft Entra ID não são escopos de atribuição do Azure Policy (no nível do locatário, atribui-se ao Grupo de Gerenciamento Raiz), e recursos de computação isolados não são o escopo administrativo de governança esperado nesta questão.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/assignment-structure",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 12
  {
    "tipo": "dragdrop",
    "texto": "Sua rede local contém um servidor chamado Server1 que executa um aplicativo ASP.NET chamado App1.\nVocê possui uma implantação híbrida do Microsoft Entra ID.\nVocê precisa recomendar uma solução para garantir que os usuários entrem usando sua conta do Microsoft Entra ID e a Autenticação Multifator (MFA) quando se conectarem ao App1 pela Internet.\nQuais três recursos devem ser implantados e configurados em sequência? Ordene os recursos corretamente (de 1 a 3).",
    "itens": [
      { "label": "um Azure Load Balancer público" },
      { "label": "uma identidade gerenciada" },
      { "label": "um Azure Load Balancer interno" },
      { "label": "uma política de Acesso Condicional" },
      { "label": "um plano do Serviço de Aplicativo do Azure" },
      { "label": "Proxy de Aplicativo do Microsoft Entra" },
      { "label": "um aplicativo empresarial do Microsoft Entra" }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Proxy de Aplicativo do Microsoft Entra"],
      "2": ["um aplicativo empresarial do Microsoft Entra"],
      "3": ["uma política de Acesso Condicional"]
    },
    "explicacao": "Primeiro, habilita-se o Proxy de Aplicativo do Microsoft Entra e instala-se o conector local para estabelecer conectividade segura de saída com a nuvem. Em seguida, publica-se o App1 como um aplicativo empresarial do Microsoft Entra, associando as URLs interna e externa e habilitando a pré-autenticação no Microsoft Entra ID. Por fim, cria-se uma política de Acesso Condicional direcionada a esse aplicativo empresarial para exigir Autenticação Multifator (MFA).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/app-proxy/application-proxy-add-on-premises-application",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você precisa recomendar uma solução para gerar um relatório mensal de todas as novas implantações de recursos do Azure Resource Manager (ARM) em sua assinatura do Azure.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Log de Atividades do Azure (Azure Activity Log)",
      "Azure Advisor",
      "Azure Analysis Services",
      "Grupos de ações do Azure Monitor"
    ],
    "resposta": 0,
    "explicacao": "O Log de Atividades do Azure registra todas as operações do plano de controle executadas via Azure Resource Manager na assinatura, incluindo criação, atualização e exclusão de recursos e implantações (como Microsoft.Resources/deployments/write). O Azure Advisor fornece recomendações de otimização; o Azure Analysis Services é um mecanismo de modelagem semântica de BI; e grupos de ações apenas disparam notificações ou ações de alerta.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/essentials/activity-log",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 14
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão na série contém uma solução exclusiva que pode atender às metas declaradas.\nSua empresa implanta várias máquinas virtuais localmente e no Azure. O ExpressRoute está implantado e configurado para conectividade entre o ambiente local e o Azure.\nVárias máquinas virtuais apresentam problemas de conectividade de rede.\nVocê precisa analisar o tráfego de rede para identificar se os pacotes estão sendo permitidos ou negados para as máquinas virtuais.\nSolução: Instalar e configurar o agente do Azure Monitor e o Agente de Dependência (Dependency Agent) em todas as máquinas virtuais e usar o VM insights no Azure Monitor para analisar o tráfego de rede.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "O VM insights com o Dependency Agent monitora desempenho de sistema operacional e mapeia dependências de processos e conexões TCP/UDP estabelecidas, mas não avalia regras de grupos de segurança de rede (NSGs) nem informa se pacotes específicos estão sendo permitidos ou negados no plano de controle da rede. Para isso, deve-se usar a Verificação de Fluxo de IP (IP Flow Verify) no Azure Network Watcher.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/vm/vminsights-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 15
  {
    "tipo": "dragdrop",
    "texto": "Você precisa projetar uma arquitetura para capturar a criação de usuários e a atribuição de funções a partir do log de auditoria do Microsoft Entra ID. Os dados capturados devem ser armazenados no Azure Cosmos DB.\nQuais serviços do Azure devem ser incluídos no pipeline entre o log de auditoria do Microsoft Entra ID e o Azure Cosmos DB? Ordene os dois serviços na sequência do fluxo (Etapa 1: ingestão após o log de auditoria; Etapa 2: processamento e gravação no Cosmos DB).",
    "itens": [
      { "label": "Azure Event Grid" },
      { "label": "Azure Event Hubs" },
      { "label": "Azure Functions" },
      { "label": "Azure Monitor Logs" },
      { "label": "Azure Notification Hubs" }
    ],
    "grupos": ["1", "2"],
    "respostas": {
      "1": ["Azure Event Hubs"],
      "2": ["Azure Functions"]
    },
    "explicacao": "Os logs de auditoria do Microsoft Entra ID podem ser transmitidos nativamente por meio de Configurações de Diagnóstico para o Azure Event Hubs (Etapa 1), que absorve fluxos de eventos em alta taxa de transferência. Em seguida, o Azure Functions (Etapa 2), acionado por gatilho do Event Hubs, processa os eventos JSON e grava os dados diretamente no Azure Cosmos DB.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/monitoring-health/howto-stream-logs-to-event-hub",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Sua empresa, Contoso, Ltd., implementa vários Aplicativos Lógicos do Azure (Azure Logic Apps) com gatilhos HTTP que fornecem acesso a um serviço Web local.\nA Contoso estabelece uma parceria com a Fabrikam, Inc. A Fabrikam não possui um locatário do Microsoft Entra ID e usa um provedor de identidade OAuth 2.0 de terceiros para autenticar seus usuários.\nOs desenvolvedores da Fabrikam planejam usar um subconjunto dos aplicativos lógicos para criar integrações com o serviço Web local da Contoso.\nVocê precisa projetar uma solução para conceder acesso aos aplicativos lógicos que atenda aos seguintes requisitos:\n• As solicitações dos desenvolvedores da Fabrikam devem ser limitadas a taxas menores que as dos usuários da Contoso.\n• Os desenvolvedores devem usar seu provedor OAuth 2.0 existente.\n• A solução NÃO deve exigir alterações nos aplicativos lógicos.\n• A solução NÃO deve usar contas de convidado do Microsoft Entra ID.\nO que você deve incluir na solução?",
    "opcoes": [
      "Azure Front Door",
      "Proxy de Aplicativo do Microsoft Entra",
      "Colaboração B2B do Microsoft Entra",
      "Gerenciamento de API do Azure (Azure API Management)"
    ],
    "resposta": 3,
    "explicacao": "O Gerenciamento de API do Azure (APIM) permite importar aplicativos lógicos HTTP como backends sem modificá-los, aplicar políticas de limitação de taxa (rate-limit / rate-limit-by-key) diferenciadas por assinatura ou chave e validar tokens JWT emitidos por provedores OAuth 2.0 externos sem criar contas de convidado. Azure Front Door não oferece validação JWT completa e políticas granulares de cota de API; o Proxy de Aplicativo e a colaboração B2B exigem contas no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/api-management/api-management-key-concepts",
    "dominio": "Criar soluções de infraestrutura",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 17
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém 300 máquinas virtuais executando o Windows Server 2019.\nVocê precisa monitorar centralmente todos os eventos de aviso (warning) nos logs do Sistema das máquinas virtuais.\nO que você deve incluir na solução? Selecione as opções apropriadas.",
    "pares": [
      {
        "requisito": "Recurso a criar no Azure:",
        "opcoes": [
          "Um Hub de Eventos",
          "Um workspace do Log Analytics",
          "Um serviço de pesquisa",
          "Uma conta de armazenamento"
        ],
        "resposta": 1
      },
      {
        "requisito": "Configuração a realizar nas máquinas virtuais:",
        "opcoes": [
          "Criar assinaturas de eventos",
          "Configurar entrega contínua",
          "Instalar o agente do Azure Monitor",
          "Modificar a associação do grupo Leitores de Log de Eventos"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Um workspace do Log Analytics atua como o repositório central do Azure Monitor para armazenar, indexar e consultar logs coletados das máquinas virtuais. Para coletar eventos do log do Sistema do Windows em cada VM e enviá-los ao workspace por meio de Regras de Coleta de Dados (DCRs), é necessário instalar o agente do Azure Monitor (AMA).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/agents/azure-monitor-agent-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 18
  {
    "tipo": "comboboxs",
    "texto": "Você possui vários aplicativos Web do Serviço de Aplicativo do Azure (Azure App Service) que usam o Azure Key Vault para armazenar chaves de criptografia de dados.\nVários departamentos fizeram as seguintes solicitações:\n• Segurança: revisar a associação de funções administrativas exigindo justificativa para manutenção; receber alertas sobre alterações em atribuições de administradores; visualizar histórico de ativações de administradores e alterações feitas nos recursos.\n• Desenvolvimento: habilitar os aplicativos para acessar o Key Vault e recuperar chaves para uso no código.\n• Garantia de Qualidade (QA): receber acesso administrativo temporário para criar e configurar aplicativos Web adicionais no ambiente de teste.\nQual serviço você deve recomendar para a solicitação de cada departamento?",
    "pares": [
      {
        "requisito": "Segurança:",
        "opcoes": [
          "Microsoft Entra Privileged Identity Management (PIM)",
          "Identidade Gerenciada do Azure",
          "Microsoft Entra Connect",
          "Microsoft Entra ID Protection"
        ],
        "resposta": 0
      },
      {
        "requisito": "Desenvolvimento:",
        "opcoes": [
          "Microsoft Entra Privileged Identity Management (PIM)",
          "Identidade Gerenciada do Azure",
          "Microsoft Entra Connect",
          "Microsoft Entra ID Protection"
        ],
        "resposta": 1
      },
      {
        "requisito": "Garantia de Qualidade (QA):",
        "opcoes": [
          "Microsoft Entra Privileged Identity Management (PIM)",
          "Identidade Gerenciada do Azure",
          "Microsoft Entra Connect",
          "Microsoft Entra ID Protection"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para Segurança e Garantia de Qualidade (QA), o Microsoft Entra Privileged Identity Management (PIM) oferece revisões de acesso de funções privilegiadas, alertas de alterações, logs de auditoria de ativações e elevação temporária Just-In-Time (JIT). Para Desenvolvimento, a Identidade Gerenciada do Azure permite que os aplicativos Web se autentiquem no Azure Key Vault sem armazenar credenciais ou segredos no código.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/privileged-identity-management/pim-configure",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 19
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa possui duas divisões:\n• East: assinaturas Sub1 e Sub2 no locatário do Microsoft Entra ID East.contoso.com\n• West: assinaturas Sub3 e Sub4 no locatário do Microsoft Entra ID West.contoso.com\nVocê planeja implantar um aplicativo personalizado em cada assinatura contendo um grupo de recursos, um aplicativo Web do Azure, atribuições de função personalizadas e uma conta do Azure Cosmos DB.\nVocê precisa usar o Azure Blueprints para implantar o aplicativo em cada assinatura.\nQual é o número mínimo de objetos necessários para implantar o aplicativo?",
    "pares": [
      {
        "requisito": "Grupos de gerenciamento:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 1
      },
      {
        "requisito": "Definições de Blueprint:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 1
      },
      {
        "requisito": "Atribuições de Blueprint:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 1
      }
    ],
    "explicacao": "Como grupos de gerenciamento e definições do Azure Blueprints não abrangem múltiplos locatários do Microsoft Entra ID, é necessário pelo menos 1 grupo de gerenciamento e 1 definição de Blueprint em cada locatário (East.contoso.com e West.contoso.com), totalizando 2 grupos de gerenciamento e 2 definições. Seguindo a modelagem de herança por grupo de gerenciamento considerada na questão, aplicam-se 2 atribuições (uma por locatário).",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/blueprints/overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Você precisa projetar uma política do Azure Policy que implemente as seguintes funcionalidades:\n• Para novos recursos, atribuir marcas (tags) e valores que correspondam às marcas e valores do grupo de recursos no qual os recursos são implantados.\n• Para recursos existentes, identificar se as marcas e valores correspondem às do grupo de recursos que os contém.\n• Para quaisquer recursos fora de conformidade, disparar tarefas de correção geradas automaticamente para criar marcas e valores ausentes.\nA solução deve seguir o princípio de privilégio mínimo.\nO que você deve incluir no design?",
    "pares": [
      {
        "requisito": "Efeito do Azure Policy a ser usado:",
        "opcoes": [
          "Append",
          "EnforceOPAConstraint",
          "EnforceRegoPolicy",
          "Modify"
        ],
        "resposta": 3
      },
      {
        "requisito": "Objeto do Microsoft Entra ID e função RBAC a serem usados para as tarefas de correção:",
        "opcoes": [
          "Uma identidade gerenciada com a função Colaborador",
          "Uma identidade gerenciada com a função Administrador de Acesso do Usuário",
          "Uma entidade de serviço com a função Colaborador",
          "Uma entidade de serviço com a função Administrador de Acesso do Usuário"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O efeito Modify do Azure Policy adiciona, atualiza ou remove marcas (tags) em recursos durante a criação ou atualização e oferece suporte nativo a tarefas de correção para recursos existentes. Para executar essas tarefas seguindo o privilégio mínimo e sem gerenciar segredos manualmente, utiliza-se uma identidade gerenciada com a função Colaborador (Contributor), pois a função Administrador de Acesso do Usuário gerencia apenas atribuições de RBAC e não altera propriedades/marcas de recursos.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/effect-modify",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 21
  {
    "tipo": "simnao",
    "texto": "Você possui uma assinatura do Azure que contém os seguintes recursos na região East US:\n• storage1 (Conta de Armazenamento de uso geral v1)\n• storage2 (Conta de Armazenamento de uso geral v2)\n• Workspace1 (Workspace do Azure Log Analytics)\n• Workspace2 (Workspace do Azure Log Analytics)\n• Hub1 (Hub de Eventos do Azure)\nVocê cria um banco de dados SQL do Azure chamado DB1 na região East US e adiciona a ele uma configuração de diagnóstico chamada Settings1 que arquiva SQLInsights em storage1 e envia SQLInsights para Workspace1.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Você pode adicionar uma nova configuração de diagnóstico que arquive os logs SQLInsights em storage2.",
      "Você pode adicionar uma nova configuração de diagnóstico que envie os logs SQLInsights para Workspace2.",
      "Você pode adicionar uma nova configuração de diagnóstico que envie os logs SQLInsights para Hub1."
    ],
    "respostas": [true, true, true],
    "explicacao": "O Azure Monitor permite criar até 5 configurações de diagnóstico independentes por recurso. Cada configuração de diagnóstico pode rotear as mesmas categorias de log (como SQLInsights) para destinos diferentes, incluindo outra conta de armazenamento (storage2), outro workspace do Log Analytics (Workspace2) ou um Hub de Eventos (Hub1). Portanto, todas as três afirmações são verdadeiras.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/essentials/diagnostic-settings",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você planeja implantar um banco de dados SQL do Azure que armazenará Informações de Identificação Pessoal (PII).\nVocê precisa garantir que somente usuários privilegiados possam visualizar os dados de PII.\nO que você deve incluir na solução?",
    "opcoes": [
      "Mascaramento dinâmico de dados (Dynamic Data Masking)",
      "Controle de acesso baseado em função (RBAC)",
      "Descoberta e Classificação de Dados (Data Discovery & Classification)",
      "TDE (Transparent Data Encryption)"
    ],
    "resposta": 0,
    "explicacao": "O mascaramento dinâmico de dados (Dynamic Data Masking) oculta dados confidenciais nos resultados das consultas para usuários sem privilégios, enquanto usuários privilegiados com a permissão UNMASK visualizam os dados originais. O Azure RBAC não mascara colunas em consultas; a Descoberta e Classificação apenas identifica e rotula colunas sensíveis; e a TDE criptografa os arquivos em repouso de forma transparente a qualquer usuário autenticado com permissão de leitura.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/dynamic-data-masking-overview",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Você planeja implantar um aplicativo que usará uma conta de Armazenamento do Azure.\nVocê precisa implantar a conta de armazenamento atendendo aos seguintes requisitos:\n• Armazenar dados para vários usuários.\n• Criptografar os dados de cada usuário usando uma chave separada.\n• Criptografar todos os dados na conta de armazenamento usando chaves gerenciadas pelo cliente (CMK).\nO que você deve implantar?",
    "opcoes": [
      "Arquivos em uma conta de armazenamento de compartilhamento de arquivos premium",
      "Blobs em uma conta de armazenamento de uso geral v2 (GPv2)",
      "Blobs em uma conta do Azure Data Lake Storage Gen2",
      "Arquivos em uma conta de armazenamento de uso geral v2 (GPv2)"
    ],
    "resposta": 1,
    "explicacao": "Blobs em uma conta de armazenamento de uso geral v2 (GPv2) dão suporte tanto à criptografia no nível da conta com chaves gerenciadas pelo cliente (CMK) quanto a escopos de criptografia (encryption scopes), permitindo criptografar contêineres ou blobs de cada usuário com chaves distintas no Azure Key Vault. Os Arquivos do Azure não oferecem suporte a escopos de criptografia por usuário, e o ADLS Gen2 é voltado a cargas analíticas com namespace hierárquico, desnecessário para este cenário geral.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/blobs/encryption-scope-overview",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 24
  {
    "tipo": "comboboxs",
    "texto": "Você possui um aplicativo Web do Serviço de Aplicativo do Azure (Azure App Service) que usa uma identidade gerenciada atribuída pelo sistema.\nVocê precisa recomendar uma solução para armazenar as configurações do aplicativo Web como segredos em um Azure Key Vault. A solução deve atender aos seguintes requisitos:\n• Minimizar alterações no código do aplicativo.\n• Usar o princípio de privilégio mínimo.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Método de integração do Key Vault:",
        "opcoes": [
          "Referências do Key Vault nas Configurações de aplicativo",
          "Referências do Key Vault no Appsettings.json",
          "Referências do Key Vault no Web.config",
          "SDK do Key Vault"
        ],
        "resposta": 0
      },
      {
        "requisito": "Permissões do Key Vault para a identidade gerenciada:",
        "opcoes": [
          "Chaves: Obter (Get)",
          "Chaves: Listar e Obter (List and Get)",
          "Segredos: Obter (Get)",
          "Segredos: Listar e Obter (List and Get)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "As referências do Key Vault nas Configurações de aplicativo (Application settings) do App Service resolvem os segredos automaticamente na plataforma e os expõem como variáveis de ambiente, evitando alterações no código do aplicativo. Seguindo o princípio de privilégio mínimo, a identidade gerenciada precisa apenas da permissão Segredos: Obter (Get) para ler os valores referenciados, sem necessidade de listar segredos ou acessar chaves criptográficas.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/app-service-key-vault-references",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você planeja implantar um aplicativo chamado App1 que será executado em cinco máquinas virtuais do Azure. Máquinas virtuais adicionais serão implantadas posteriormente para executar o App1.\nVocê precisa recomendar uma solução para atender aos seguintes requisitos para as máquinas virtuais do App1:\n• Garantir que as VMs possam se autenticar no Microsoft Entra ID para acessar um Azure Key Vault, instâncias do Azure Logic Apps e um Banco de Dados SQL do Azure.\n• Evitar atribuir novas funções e permissões aos serviços do Azure quando novas VMs forem implantadas.\n• Evitar armazenar segredos e certificados nas máquinas virtuais.\n• Minimizar o esforço administrativo de gerenciamento de identidades.\nQual tipo de identidade você deve incluir na recomendação?",
    "opcoes": [
      "Uma identidade gerenciada atribuída pelo sistema",
      "Uma entidade de serviço configurada para usar um certificado",
      "Uma entidade de serviço configurada para usar um segredo do cliente",
      "Uma identidade gerenciada atribuída pelo usuário"
    ],
    "resposta": 3,
    "explicacao": "Uma identidade gerenciada atribuída pelo usuário é criada como um recurso independente do Azure, recebe as permissões uma única vez e pode ser anexada a várias máquinas virtuais existentes e futuras sem necessidade de novas atribuições de função e sem armazenar segredos ou certificados nas VMs. Uma identidade atribuída pelo sistema é 1:1 com cada VM (exigindo reatribuição de permissões a cada nova VM), e entidades de serviço requerem gerenciamento de certificados ou segredos.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/managed-identities-azure-resources/overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você possui os seguintes recursos:\n• AS1: uma instância do Azure Synapse Analytics\n• CDB1: uma conta do Azure Cosmos DB (API SQL)\nO CDB1 hospeda um contêiner que armazena dados operacionais atualizados continuamente.\nVocê está projetando uma solução que usará o AS1 para analisar os dados operacionais diariamente.\nVocê precisa recomendar uma solução para analisar os dados sem afetar o desempenho do repositório de dados operacionais.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Feed de alterações do Azure Cosmos DB",
      "Azure Data Factory com conectores do Azure Cosmos DB e do Azure Synapse Analytics",
      "Azure Synapse Link para Azure Cosmos DB",
      "Azure Synapse Analytics com carregamento de dados via PolyBase"
    ],
    "resposta": 2,
    "explicacao": "O Azure Synapse Link para Azure Cosmos DB fornece processamento híbrido transacional e analítico (HTAP) nativo da nuvem, sincronizando automaticamente os dados transacionais para um repositório analítico colunar isolado sem consumir Unidades de Solicitação (RUs) da carga de trabalho operacional. As demais opções requerem leitura direta do repositório transacional ou pipelines ETL que consomem RUs e adicionam latência e custo operacional.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/synapse-link",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 27
  {
    "tipo": "comboboxs",
    "texto": "Você implanta várias instâncias do Banco de Dados SQL do Azure e configura a definição de diagnóstico Diagnostic1 com os seguintes parâmetros:\n• Categoria de log SQLInsights marcada com retenção configurada para 90 dias.\n• Categoria de log AutomaticTuning marcada com retenção configurada para 30 dias.\n• Destinos marcados: Enviar para o Log Analytics (workspace sk200814 em eastus) e Arquivar em uma conta de armazenamento (contoso20 em East US).\nCom base nessa configuração, selecione a opção que completa corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "A quantidade de tempo que os dados de SQLInsights serão armazenados no armazenamento de blobs é:",
        "opcoes": [
          "30 dias",
          "90 dias",
          "730 dias",
          "indefinido"
        ],
        "resposta": 1
      },
      {
        "requisito": "A quantidade máxima de tempo que os dados de SQLInsights podem ser armazenados no Azure Log Analytics é:",
        "opcoes": [
          "30 dias",
          "90 dias",
          "730 dias",
          "indefinido"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Na configuração de diagnóstico apresentada, o valor de retenção em dias definido ao lado da categoria SQLInsights (90 dias) aplica-se ao arquivamento na conta de armazenamento de blobs. No Azure Log Analytics, o período máximo de retenção interativa padrão de dados em um workspace é de 730 dias (2 anos).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/data-retention-configure",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Você possui um aplicativo usado por 6.000 usuários para validar solicitações de férias. O aplicativo gerencia seu próprio repositório de credenciais.\nOs usuários devem inserir um nome de usuário e uma senha para acessar o aplicativo. O aplicativo NÃO oferece suporte a provedores de identidade.\nVocê planeja atualizar o aplicativo para usar autenticação de logon único (SSO) por meio de um registro de aplicativo do Microsoft Entra ID.\nQual método de SSO você deve usar?",
    "opcoes": [
      "Baseado em cabeçalho (header-based)",
      "SAML",
      "Baseado em senha (password-based)",
      "OpenID Connect"
    ],
    "resposta": 2,
    "explicacao": "O SSO baseado em senha (password-based SSO) é projetado para aplicativos que mantêm seu próprio repositório de credenciais e não suportam protocolos de federação como SAML ou OpenID Connect. O Microsoft Entra ID armazena com segurança as credenciais do usuário e as preenche automaticamente no formulário de login sem exigir alterações no código do aplicativo.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/enterprise-apps/configure-password-based-single-sign-on",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 29
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém uma rede virtual chamada VNET1 e 10 máquinas virtuais conectadas à VNET1.\nVocê precisa projetar uma solução para gerenciar as máquinas virtuais pela Internet que atenda aos seguintes requisitos:\n• As conexões de entrada para as máquinas virtuais devem ser autenticadas usando a Autenticação Multifator do Azure (MFA) antes que a conectividade de rede seja permitida.\n• As conexões de entrada devem usar TLS e se conectar à porta TCP 443.\n• A solução deve dar suporte a RDP e SSH.\nO que você deve incluir na solução?",
    "pares": [
      {
        "requisito": "Para fornecer acesso às máquinas virtuais na VNET1, use:",
        "opcoes": [
          "Azure Bastion",
          "Acesso JIT (Just-In-Time) à VM",
          "Azure Web Application Firewall (WAF) no Azure Front Door"
        ],
        "resposta": 0
      },
      {
        "requisito": "Para impor o Azure MFA, use:",
        "opcoes": [
          "Um pacote de acesso do Microsoft Entra ID Governance",
          "Uma política de Acesso Condicional com a atribuição Aplicativos de nuvem definida como Azure Windows VM Sign-In",
          "Uma política de Acesso Condicional com a atribuição Aplicativos de nuvem definida como Microsoft Azure Management"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Azure Bastion fornece acesso RDP e SSH seguro às máquinas virtuais diretamente sobre TLS na porta TCP 443 sem expor IPs públicos nem as portas 3389/22 na Internet. Para exigir MFA no logon de entrada das máquinas virtuais integradas ao Microsoft Entra ID, aplica-se uma política de Acesso Condicional direcionada ao aplicativo de nuvem Azure Windows VM Sign-In.",
    "link": "https://learn.microsoft.com/pt-br/azure/bastion/bastion-overview",
    "dominio": "Criar soluções de infraestrutura",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você está projetando uma solução de governança do Azure.\nTodos os recursos do Azure devem ser facilmente identificáveis com base nas seguintes informações operacionais: ambiente, proprietário, departamento e centro de custo.\nVocê precisa garantir que possa usar essas informações operacionais ao gerar relatórios para os recursos do Azure.\nO que você deve incluir na solução?",
    "opcoes": [
      "Um Azure Data Catalog que use a API REST do Azure como fonte de dados",
      "Um grupo de gerenciamento do Azure que use grupos pai para criar uma hierarquia",
      "Uma política do Azure Policy que imponha regras de marcação (tagging)",
      "Unidades administrativas do Microsoft Entra ID"
    ],
    "resposta": 2,
    "explicacao": "As marcas (tags) permitem anexar metadados em pares chave-valor (ambiente, proprietário, departamento, centro de custo) aos recursos do Azure para relatórios e alocação de custos. Uma política do Azure Policy garante a imposição consistente dessas marcas em toda a implantação. Grupos de gerenciamento atuam no nível de assinatura, não por recurso individual; Data Catalog e unidades administrativas não gerenciam metadados de recursos ARM.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/management/tag-policies",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 31
  {
    "tipo": "unica",
    "texto": "Uma empresa chamada Contoso, Ltd. possui um locatário do Microsoft Entra ID integrado ao Microsoft 365 e a uma assinatura do Azure, além de uma infraestrutura local com AD DS e Microsoft Entra Connect.\nA Contoso tem parceria com a Fabrikam, Inc., que possui sua própria floresta do Active Directory, locatário do Microsoft 365 e infraestrutura local semelhante.\nUma equipe de 10 desenvolvedores da Fabrikam trabalhará em uma solução do Azure hospedada na assinatura da Contoso e precisa ser adicionada à função Colaborador em um grupo de recursos da assinatura da Contoso.\nVocê precisa recomendar uma solução que garanta que a Contoso possa atribuir a função aos 10 desenvolvedores e que eles usem suas credenciais existentes para acessar os recursos.\nO que você deve recomendar?",
    "opcoes": [
      "No locatário do Microsoft Entra ID da Contoso, criar contas de usuário somente na nuvem para os desenvolvedores da Fabrikam.",
      "Configurar uma relação de confiança de floresta entre as florestas locais do Active Directory da Contoso e da Fabrikam.",
      "Configurar uma relação organizacional entre os locatários do Microsoft 365 da Fabrikam e da Contoso.",
      "No locatário do Microsoft Entra ID da Contoso, criar contas de convidado para os desenvolvedores da Fabrikam."
    ],
    "resposta": 3,
    "explicacao": "Criar contas de convidado via colaboração B2B do Microsoft Entra ID permite atribuir a função Azure RBAC de Colaborador diretamente no grupo de recursos da Contoso, mantendo os desenvolvedores autenticados com suas credenciais corporativas existentes da Fabrikam. Contas somente na nuvem criam credenciais separadas; confianças de floresta são complexas e não provisionam identidades no Microsoft Entra ID; e relações organizacionais do Microsoft 365 não servem para atribuição de Azure RBAC.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/what-is-b2b",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Sua empresa possui duas divisões:\n• East: assinatura Sub1 no locatário do Microsoft Entra ID contoso.com\n• West: assinatura Sub2 no locatário do Microsoft Entra ID fabrikam.com\nA Sub1 contém um aplicativo Web do Serviço de Aplicativo do Azure chamado App1, que usa o Microsoft Entra ID para autenticação de locatário único (single-tenant). Usuários de contoso.com podem se autenticar no App1.\nVocê precisa recomendar uma solução para permitir que usuários do locatário fabrikam.com se autentiquem no App1.\nO que você deve recomendar?",
    "opcoes": [
      "Configurar o serviço de provisionamento do Microsoft Entra ID.",
      "Habilitar a autenticação de passagem do Microsoft Entra ID e atualizar o ponto de extremidade de entrada.",
      "Usar o gerenciamento de direitos (entitlement management) do Microsoft Entra ID para governar usuários externos.",
      "Configurar o ingresso no Microsoft Entra ID (Microsoft Entra join)."
    ],
    "resposta": 2,
    "explicacao": "Como o App1 é um aplicativo de locatário único em contoso.com, usuários de fabrikam.com precisam ser provisionados como convidados B2B no locatário contoso.com para se autenticarem. O gerenciamento de direitos (entitlement management) do Microsoft Entra ID permite criar pacotes de acesso para organizações conectadas, automatizando solicitação, aprovação e provisionamento de usuários externos como convidados com acesso ao App1. As demais opções não resolvem a autenticação entre locatários em um aplicativo single-tenant.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/entitlement-management-external-users",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 33
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa possui 20 APIs Web desenvolvidas internamente e está desenvolvendo 10 aplicativos Web que consumirão essas APIs. Os aplicativos Web e as APIs estão registrados no locatário do Microsoft Entra ID da empresa, e as APIs Web são publicadas usando o Gerenciamento de API do Azure (Azure API Management).\nVocê precisa recomendar uma solução para bloquear solicitações não autorizadas originadas dos aplicativos Web antes que alcancem as APIs Web. A solução deve:\n• Usar declarações (claims) geradas pelo Microsoft Entra ID.\n• Minimizar o esforço de configuração e gerenciamento.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Conceder permissões para permitir que os aplicativos Web acessem as APIs Web usando:",
        "opcoes": [
          "Microsoft Entra ID",
          "Gerenciamento de API do Azure",
          "As APIs Web"
        ],
        "resposta": 0
      },
      {
        "requisito": "Configurar uma política de validação de JSON Web Token (JWT) usando:",
        "opcoes": [
          "Microsoft Entra ID",
          "Gerenciamento de API do Azure",
          "As APIs Web"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "As permissões de acesso entre os aplicativos cliente e as APIs registradas são concedidas centralmente no Microsoft Entra ID para emissão de tokens JWT com as declarações corretas. A validação dos tokens JWT deve ser centralizada na camada de gateway por meio da política validate-jwt no Gerenciamento de API do Azure (APIM), bloqueando requisições não autorizadas na borda e evitando duplicação de código nas 20 APIs Web.",
    "link": "https://learn.microsoft.com/pt-br/azure/api-management/validate-jwt-policy",
    "dominio": "Criar soluções de infraestrutura",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você precisa recomendar uma solução para gerar um relatório mensal de todas as novas implantações de recursos do Azure Resource Manager (ARM) em sua assinatura do Azure.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Azure Log Analytics",
      "Azure Arc",
      "Azure Analysis Services",
      "Application Insights"
    ],
    "resposta": 0,
    "explicacao": "Ao encaminhar o Log de Atividades da assinatura para um workspace do Azure Log Analytics, todas as operações administrativas do ARM (incluindo novas implantações) ficam indexadas na tabela AzureActivity, permitindo consultas KQL, pastas de trabalho e relatórios mensais automatizados. Azure Arc gerencia recursos híbridos; Analysis Services é um mecanismo de BI; e Application Insights monitora telemetria de tempo de execução de aplicativos.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/essentials/activity-log",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Sua empresa possui duas divisões:\n• East: assinatura Sub1 no locatário do Microsoft Entra ID contoso.com\n• West: assinatura Sub2 no locatário do Microsoft Entra ID fabrikam.com\nA Sub1 contém um aplicativo Web do Serviço de Aplicativo do Azure chamado App1, que usa o Microsoft Entra ID para autenticação de locatário único. Usuários de contoso.com podem se autenticar no App1.\nVocê precisa recomendar uma solução para permitir que usuários do locatário fabrikam.com se autentiquem no App1.\nO que você deve recomendar?",
    "opcoes": [
      "Configurar o serviço de provisionamento do Microsoft Entra ID.",
      "Configurar atribuições para os usuários de fabrikam.com usando o Microsoft Entra Privileged Identity Management (PIM).",
      "Usar o gerenciamento de direitos (entitlement management) do Microsoft Entra ID para governar usuários externos.",
      "Configurar o Microsoft Entra ID Protection."
    ],
    "resposta": 2,
    "explicacao": "O gerenciamento de direitos (entitlement management) do Microsoft Entra ID permite governar o acesso de usuários externos de fabrikam.com por meio de pacotes de acesso, provisionando-os automaticamente como convidados B2B no locatário contoso.com para que possam se autenticar no aplicativo single-tenant App1. O serviço de provisionamento sincroniza identidades com aplicativos SaaS/RH; o PIM gerencia funções privilegiadas; e o ID Protection detecta riscos de entrada e conta.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/entitlement-management-external-users",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você está desenvolvendo um aplicativo que lerá logs de atividades de uma assinatura do Azure usando o Azure Functions.\nVocê precisa recomendar uma solução de autenticação para o Azure Functions que minimize o esforço administrativo.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Um aplicativo empresarial no Microsoft Entra ID",
      "Identidades gerenciadas atribuídas pelo sistema",
      "Assinaturas de acesso compartilhado (SAS)",
      "Registro de aplicativo no Microsoft Entra ID"
    ],
    "resposta": 1,
    "explicacao": "Identidades gerenciadas atribuídas pelo sistema são criadas e gerenciadas automaticamente junto ao ciclo de vida do aplicativo do Azure Functions, eliminando o armazenamento e a rotação manual de segredos ou certificados, além de permitirem atribuição direta de funções RBAC (como Leitor de Monitoramento) na assinatura. Registros de aplicativo e aplicativos empresariais exigem manutenção de credenciais, e tokens SAS aplicam-se apenas a serviços de armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/overview-managed-identity",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 37
  {
    "tipo": "comboboxs",
    "texto": "Você possui cinco assinaturas do Azure. Cada assinatura está vinculada a um locatário separado do Microsoft Entra ID e contém máquinas virtuais executando Windows Server 2022.\nVocê planeja coletar eventos de segurança do Windows das máquinas virtuais e enviá-los para um único workspace do Log Analytics.\nVocê precisa recomendar uma solução que atenda aos seguintes requisitos:\n• Coletar logs de eventos de várias assinaturas.\n• Dar suporte ao uso de regras de coleta de dados (DCRs) para definir quais eventos coletar.\nO que você deve recomendar para cada requisito?",
    "pares": [
      {
        "requisito": "Para coletar os logs de eventos:",
        "opcoes": [
          "Azure Event Grid",
          "Azure Lighthouse",
          "Microsoft Purview"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para dar suporte às DCRs:",
        "opcoes": [
          "O agente do Log Analytics",
          "O agente do Azure Monitor",
          "O agente do Azure Connected Machine"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Azure Lighthouse habilita o gerenciamento delegado entre locatários do Microsoft Entra ID, permitindo coletar e centralizar logs de assinaturas de diferentes locatários em um único workspace do Log Analytics. O agente do Azure Monitor (AMA) é o agente moderno que oferece suporte nativo a Regras de Coleta de Dados (DCRs) para filtrar quais eventos de segurança do Windows são coletados, ao contrário do agente legado do Log Analytics.",
    "link": "https://learn.microsoft.com/pt-br/azure/lighthouse/overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 38
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém 100 máquinas virtuais executando o Windows Server 2022 com o agente do Azure Monitor instalado.\nVocê precisa recomendar uma solução que atenda aos seguintes requisitos:\n• Encaminhar logs no formato JSON das máquinas virtuais para um workspace do Log Analytics.\n• Transformar os logs e armazenar os dados em uma tabela no workspace do Log Analytics.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Para encaminhar os logs:",
        "opcoes": [
          "Uma conta de armazenamento vinculada ao workspace do Log Analytics",
          "Um ponto de extremidade de coleta de dados (DCE) do Azure Monitor",
          "Um ponto de extremidade de serviço"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para transformar os logs e armazenar os dados:",
        "opcoes": [
          "Uma consulta KQL",
          "Uma consulta WQL",
          "Uma consulta XPath"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para ingerir logs personalizados em formato JSON enviados pelo agente do Azure Monitor (AMA), é necessário um ponto de extremidade de coleta de dados (DCE) do Azure Monitor associado à regra de coleta de dados (DCR). A transformação em tempo de ingestão antes do armazenamento na tabela do Log Analytics é definida por meio de uma consulta KQL (Kusto Query Language) dentro da DCR.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/tutorial-logs-ingestion-portal",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você precisa recomendar uma solução para gerar um relatório mensal de todas as novas implantações de recursos do Azure Resource Manager (ARM) em sua assinatura do Azure.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Log de Atividades do Azure (Azure Activity Log)",
      "Azure Arc",
      "Azure Analysis Services",
      "Métricas do Azure Monitor"
    ],
    "resposta": 0,
    "explicacao": "O Log de Atividades do Azure é a fonte oficial de eventos do plano de controle no nível da assinatura, registrando todas as operações de implantação do ARM (quem executou, quando e qual foi o status). Azure Arc gerencia ambientes híbridos/multicloud; Azure Analysis Services é voltado a modelos analíticos de BI; e métricas do Azure Monitor registram valores numéricos de desempenho, não eventos de auditoria de implantação.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/essentials/activity-log",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 40
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém um Azure Key Vault chamado KV1 e uma máquina virtual chamada VM1 executando Windows Server 2022: Azure Edition.\nVocê planeja implantar um aplicativo ASP.NET Core chamado App1 na VM1.\nVocê precisa configurar o App1 para usar uma identidade gerenciada atribuída pelo sistema a fim de recuperar segredos do KV1, minimizando o esforço de desenvolvimento.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "Configurar o App1 para usar o OAuth 2.0:",
        "opcoes": [
          "Fluxos de concessão de código de autorização",
          "Fluxos de concessão de credenciais do cliente",
          "Fluxos de concessão implícita"
        ],
        "resposta": 1
      },
      {
        "requisito": "Configurar o App1 para usar uma chamada à API REST a fim de recuperar um token de autenticação do:",
        "opcoes": [
          "Ponto de extremidade do Serviço de Metadados de Instância do Azure (IMDS)",
          "Ponto de extremidade de token de acesso OAuth 2.0 do Microsoft Entra ID",
          "Ponto de extremidade de token de acesso OAuth 2.0 da Plataforma de Identidade da Microsoft"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para autenticação aplicativo-para-serviço sem usuário interativo, utiliza-se o fluxo de concessão de credenciais do cliente (Client credentials grant flow) do OAuth 2.0. Em uma máquina virtual do Azure com identidade gerenciada, o aplicativo obtém o token de acesso fazendo uma solicitação REST local ao ponto de extremidade do Serviço de Metadados de Instância do Azure (IMDS, em http://169.254.169.254), sem precisar armazenar segredos na VM.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/managed-identities-azure-resources/how-to-use-vm-token",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "Sua empresa possui duas divisões:\n• East: assinatura Sub1 no locatário do Microsoft Entra ID contoso.com\n• West: assinatura Sub2 no locatário do Microsoft Entra ID fabrikam.com\nA Sub1 contém um aplicativo Web do Serviço de Aplicativo do Azure chamado App1, que usa o Microsoft Entra ID para autenticação de locatário único. Usuários de contoso.com podem se autenticar no App1.\nVocê precisa recomendar uma solução para permitir que usuários do locatário fabrikam.com se autentiquem no App1.\nO que você deve recomendar?",
    "opcoes": [
      "Configurar o ingresso no Microsoft Entra ID (Microsoft Entra join).",
      "Configurar o Microsoft Entra ID Protection.",
      "Configurar uma política de Acesso Condicional.",
      "Configurar os Tipos de conta com suporte no registro de aplicativo e atualizar o ponto de extremidade de entrada."
    ],
    "resposta": 3,
    "explicacao": "Para permitir que usuários de outro locatário do Microsoft Entra ID (fabrikam.com) façam login diretamente sem precisar convidá-los individualmente como convidados, é necessário alterar os Tipos de conta com suporte no registro de aplicativo para multilocatário (Contas em qualquer diretório organizacional) e atualizar o ponto de extremidade de entrada do aplicativo para o endpoint multilocatário (/organizations ou /common). Ingresso no Microsoft Entra, ID Protection e Acesso Condicional não alteram o escopo de locatário do aplicativo.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity-platform/howto-convert-app-to-be-multi-tenant",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 42
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure e planeja implantar cinco contas de armazenamento que armazenarão blobs de blocos e cinco contas de armazenamento que hospedarão compartilhamentos de arquivos acessados pelo protocolo SMB.\nVocê precisa recomendar uma solução de autorização de acesso para as contas de armazenamento que atenda aos seguintes requisitos:\n• Maximizar a segurança.\n• Impedir o uso de chaves compartilhadas.\n• Sempre que possível, oferecer suporte a acesso por tempo limitado.\nO que você deve incluir na solução?",
    "pares": [
      {
        "requisito": "Para os blobs:",
        "opcoes": [
          "Apenas uma assinatura de acesso compartilhado (SAS) de delegação de usuário",
          "Uma assinatura de acesso compartilhado (SAS) e uma política de acesso armazenada",
          "Uma assinatura de acesso compartilhado (SAS) de delegação de usuário e uma política de acesso armazenada"
        ],
        "resposta": 0
      },
      {
        "requisito": "Para os compartilhamentos de arquivos:",
        "opcoes": [
          "Credenciais do Microsoft Entra ID",
          "Apenas uma assinatura de acesso compartilhado (SAS) de delegação de usuário",
          "Uma assinatura de acesso compartilhado (SAS) de delegação de usuário e uma política de acesso armazenada"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para blobs, a assinatura de acesso compartilhado (SAS) de delegação de usuário oferece acesso por tempo limitado assinado com credenciais do Microsoft Entra ID em vez de chaves da conta, e não suporta políticas de acesso armazenadas. Para compartilhamentos de arquivos SMB, SAS de delegação de usuário não é suportada; portanto, o método mais seguro que elimina o uso de chaves compartilhadas é a autenticação baseada em identidade com credenciais do Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 43
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure chamada Sub1 vinculada a um locatário do Microsoft Entra ID chamado contoso.com.\nVocê planeja implementar dois aplicativos ASP.NET Core chamados App1 e App2 que serão implantados em 100 máquinas virtuais na Sub1. Os usuários entrarão no App1 e no App2 usando suas credenciais de contoso.com.\nO App1 requer permissões de leitura para acessar o calendário do usuário conectado. O App2 requer permissões de gravação para acessar o calendário do usuário conectado.\nVocê precisa recomendar uma solução de autenticação e autorização para os aplicativos que use o princípio de privilégio mínimo e minimize o esforço administrativo.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Autenticação:",
        "opcoes": [
          "Registro de aplicativo no Microsoft Entra ID",
          "Uma identidade gerenciada atribuída pelo sistema",
          "Uma identidade gerenciada atribuída pelo usuário"
        ],
        "resposta": 0
      },
      {
        "requisito": "Autorização:",
        "opcoes": [
          "Permissões de aplicativo",
          "Controle de acesso baseado em função do Azure (Azure RBAC)",
          "Permissões delegadas"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Cada aplicativo (App1 e App2) precisa de um registro de aplicativo no Microsoft Entra ID para autenticar usuários conectados e receber escopos independentes, já que identidades gerenciadas autenticam recursos do Azure e não usuários interativos. Para agir em nome do usuário conectado acessando apenas o calendário desse usuário com o privilégio mínimo necessário (leitura para App1 e gravação para App2), utilizam-se permissões delegadas.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity-platform/permissions-consent-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém várias contas de armazenamento e atribui definições do Azure Policy a essas contas.\nVocê precisa recomendar uma solução para atender aos seguintes requisitos:\n• Disparar verificações sob demanda de conformidade do Azure Policy.\n• Gerar alertas de não conformidade do Azure Monitor consultando logs coletados pelo Log Analytics.\nO que você deve recomendar para cada requisito?",
    "pares": [
      {
        "requisito": "Para disparar as verificações de conformidade, use:",
        "opcoes": [
          "Um modelo do Azure",
          "A CLI do Azure (Command-Line Interface)",
          "O portal do Azure"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para gerar os alertas de não conformidade, defina as configurações de diagnóstico para:",
        "opcoes": [
          "Logs de atividades do Azure",
          "Workspace do Log Analytics",
          "Contas de armazenamento"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Verificações de conformidade sob demanda do Azure Policy são iniciadas programaticamente via CLI do Azure (az policy state trigger-scan), PowerShell ou API REST, e não por modelos ARM ou diretamente pelo portal. Como os eventos de conformidade de política são registrados na categoria Policy do Log de Atividades da assinatura, é necessário definir configurações de diagnóstico nos Logs de atividades do Azure para enviá-los ao Log Analytics e criar alertas do Azure Monitor.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/how-to/get-compliance-data",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 45
  {
    "tipo": "multipla",
    "texto": "Você possui 12 assinaturas do Azure e três projetos. Cada projeto usa recursos distribuídos em várias assinaturas.\nVocê precisa usar o Microsoft Cost Management para monitorar custos por projeto, minimizando o esforço administrativo.\nQuais dois componentes você deve incluir na solução? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Orçamentos (budgets)",
      "Marcas de recurso (resource tags)",
      "Funções personalizadas de controle de acesso baseado em função (RBAC)",
      "Grupos de gerenciamento",
      "Azure Boards"
    ],
    "respostas": [0, 1],
    "explicacao": "Marcas de recurso (tags) permitem agrupar logicamente recursos pertencentes ao mesmo projeto mesmo quando distribuídos entre várias assinaturas. Os orçamentos (budgets) no Microsoft Cost Management podem ser filtrados por essas marcas para monitorar gastos por projeto e emitir alertas automáticos. Grupos de gerenciamento organizam assinaturas inteiras (não recursos compartilhados entre projetos na mesma assinatura), RBAC controla permissões e o Azure Boards é uma ferramenta de gerenciamento de trabalho do Azure DevOps.",
    "link": "https://learn.microsoft.com/pt-br/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 46
  {
    "tipo": "simnao",
    "texto": "Você possui um locatário do Microsoft Entra ID com os grupos de gerenciamento MG1, MG2 e Tenant Root Group, contendo as seguintes assinaturas e grupos de recursos:\n• Sub1 (em MG1) contém RG1\n• Sub2 (em MG2) contém RG2\n• Sub3 (em Tenant Root Group) contém RG3\nOs grupos de segurança estão organizados assim: Group1 é membro de Group3; Group2 é membro de Group3; Group3 não é membro de nenhum grupo.\nOs usuários estão organizados assim: User1 é membro de Group1; User2 é membro de Group2; User3 é membro de Group1 e Group2.\nVocê realiza as seguintes atribuições:\n• Atribui a User3 a função Colaborador em Sub1.\n• Atribui a Group1 a função Colaborador de Máquina Virtual em MG1.\n• Atribui a Group3 a função Colaborador no Tenant Root Group.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode criar uma nova máquina virtual em RG1.",
      "User2 pode conceder permissões ao Group2.",
      "User3 pode criar uma conta de armazenamento em RG2."
    ],
    "respostas": [true, false, true],
    "explicacao": "Afirmação 1 (Sim): User1 é membro de Group1, que tem a função Colaborador de Máquina Virtual em MG1 (herdada por Sub1 e RG1), além de herdar Colaborador do Tenant Root Group via Group3. Afirmação 2 (Não): User2 herda apenas a função Colaborador (via Group2 -> Group3), que não permite gerenciar acesso ou atribuir funções (apenas Proprietário ou Administrador de Acesso do Usuário podem fazer isso). Afirmação 3 (Sim): User3 herda a função Colaborador no Tenant Root Group (via Group1/Group2 -> Group3), a qual é herdada por MG2, Sub2 e RG2, permitindo criar contas de armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/role-based-access-control/built-in-roles",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 47
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém:\n• App1: aplicativo do Serviço de Aplicativo do Azure.\n• Workspace1: workspace do Log Analytics configurado no tipo de preço pagamento conforme o uso (pay-as-you-go).\n• App1Logs: tabela do Log Analytics hospedada no Workspace1 configurada no plano de dados Logs de Análise (Analytics Logs).\nOs arquivos de log do App1 são gravados em App1Logs com uma média de 120 GB ingeridos por dia. Há um alerta do Azure Monitor acionado quando os logs do App1 contêm mensagens de erro.\nVocê precisa minimizar os custos do Log Analytics associados ao App1 garantindo que todos os logs sejam ingeridos em App1Logs e minimizando o impacto no alerta do Azure Monitor.\nQual recurso você deve modificar e qual modificação deve realizar?",
    "pares": [
      {
        "requisito": "Recurso:",
        "opcoes": [
          "App1",
          "App1Logs",
          "Workspace1"
        ],
        "resposta": 2
      },
      {
        "requisito": "Modificação:",
        "opcoes": [
          "Alterar para um tipo de preço de compromisso (commitment pricing tier).",
          "Alterar para o plano de dados de Logs Básicos (Basic Logs).",
          "Definir um limite diário (daily cap)."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Os tipos de preço de compromisso (commitment tiers) são configurados no nível do workspace (Workspace1) e começam a partir de 100 GB/dia, oferecendo descontos significativos para um volume médio de 120 GB/dia sem perda de dados nem impacto nos alertas. Alterar a tabela para Logs Básicos inviabilizaria os alertas padrão do Azure Monitor, e definir um limite diário interromperia a ingestão de logs ao atingir a cota.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/cost-logs",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 48
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém um aplicativo em camadas chamado App1 distribuído em vários contêineres hospedados nas Instâncias de Contêiner do Azure (Azure Container Instances).\nVocê precisa implantar uma solução de monitoramento do Azure Monitor para o App1 que atenda aos seguintes requisitos:\n• Dar suporte ao monitoramento de transações sintéticas para monitorar o tráfego entre os componentes do App1.\n• Minimizar o esforço de desenvolvimento.\nO que você deve incluir na solução?",
    "opcoes": [
      "Network insights",
      "Application Insights",
      "Container insights",
      "Log Analytics Workspace insights"
    ],
    "resposta": 1,
    "explicacao": "O Application Insights fornece monitoramento de transações sintéticas nativo por meio de Testes de Disponibilidade (Availability Tests), além de rastreamento distribuído e Mapa de Aplicativos para acompanhar chamadas entre camadas com mínimo esforço de desenvolvimento. Network insights foca conectividade de rede, Container insights monitora métricas de infraestrutura de contêineres e Log Analytics Workspace insights monitora a integridade do próprio workspace.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/app/availability",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 49
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém 1.000 recursos.\nVocê precisa gerar relatórios de conformidade para a assinatura e garantir que os recursos possam ser agrupados por departamento.\nO que você deve usar para organizar os recursos?",
    "opcoes": [
      "Grupos de aplicativos e cotas",
      "Azure Policy e marcas (tags)",
      "Unidades administrativas e Azure Lighthouse",
      "Grupos de recursos e atribuições de função"
    ],
    "resposta": 1,
    "explicacao": "O Azure Policy avalia continuamente a conformidade dos recursos e gera relatórios detalhados, enquanto as marcas (tags) permitem categorizar e agrupar recursos por departamento independentemente do grupo de recursos em que estejam. Grupos de recursos permitem apenas uma associação rígida por recurso, e as demais opções não oferecem governança de conformidade nem agrupamento flexível de recursos ARM.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 50
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém 50 bancos de dados SQL do Azure.\nVocê cria um modelo do Azure Resource Manager (ARM) chamado Template1 que habilita a TDE (Transparent Data Encryption).\nVocê precisa criar uma definição do Azure Policy chamada Policy1 que usará o Template1 para habilitar a TDE em quaisquer bancos de dados SQL do Azure fora de conformidade.\nComo você deve configurar a Policy1?",
    "pares": [
      {
        "requisito": "Definir efeitos disponíveis como:",
        "opcoes": [
          "DeployIfNotExists",
          "EnforceRegoPolicy",
          "Modify"
        ],
        "resposta": 0
      },
      {
        "requisito": "Incluir na definição:",
        "opcoes": [
          "A identidade necessária para executar a tarefa de correção",
          "Os escopos das atribuições de política",
          "As funções de controle de acesso baseado em função (RBAC) necessárias para executar a tarefa de correção"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O efeito DeployIfNotExists executa a implantação de um modelo ARM (Template1) quando um recurso avaliado não possui o recurso relacionado ou a configuração exigida. Dentro da definição de política, é obrigatório especificar o bloco roleDefinitionIds com as funções RBAC necessárias para a tarefa de correção; já a identidade gerenciada e o escopo são definidos no momento da atribuição da política.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/effect-deploy-if-not-exists",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém 10 aplicativos Web integrados ao Microsoft Entra ID e acessados por usuários de diferentes equipes de projeto. Os usuários mudam frequentemente de projeto.\nVocê precisa recomendar uma solução de gerenciamento de acesso para os aplicativos Web que atenda aos seguintes requisitos:\n• Os usuários devem ter acesso somente ao aplicativo do projeto ao qual estão atribuídos atualmente.\n• Os gerentes de projeto devem verificar quais usuários têm acesso ao aplicativo de seu projeto e remover aqueles que não fazem mais parte dele.\n• Uma vez a cada 30 dias, os gerentes de projeto devem ser solicitados automaticamente a verificar quais usuários estão atribuídos aos seus projetos.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Microsoft Entra ID Protection",
      "Microsoft Defender for Identity",
      "Gerenciamento de Permissões do Microsoft Entra (Permissions Management)",
      "Microsoft Entra ID Governance"
    ],
    "resposta": 3,
    "explicacao": "O Microsoft Entra ID Governance reúne o Gerenciamento de Direitos (pacotes de acesso para controlar o ciclo de vida das atribuições por projeto) e as Revisões de Acesso recorrentes (a cada 30 dias para que gerentes de projeto validem e revoguem acessos). ID Protection foca detecção de riscos de entrada; Defender for Identity monitora ameaças no Active Directory local; e Permissions Management (CIEM) gerencia permissões de infraestrutura multicloud.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/identity-governance-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 52
  {
    "tipo": "dragdrop",
    "texto": "Você possui um locatário do Microsoft Entra ID que contém uma unidade administrativa chamada MarketingAU com 100 usuários.\nVocê cria dois usuários chamados User1 e User2 e precisa garantir que eles possam executar as seguintes ações na MarketingAU (seguindo o privilégio mínimo):\n• User1 deve poder criar contas de usuário.\n• User2 deve poder redefinir senhas de usuários.\nQual função você deve atribuir a cada usuário? Cada função pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Administrador de Assistência Técnica para MarketingAU" },
      { "label": "Administrador de Assistência Técnica para o locatário" },
      { "label": "Administrador de Usuários para MarketingAU" },
      { "label": "Administrador de Usuários para o locatário" }
    ],
    "grupos": [
      "User1:",
      "User2:"
    ],
    "respostas": {
      "User1:": ["Administrador de Usuários para MarketingAU"],
      "User2:": ["Administrador de Assistência Técnica para MarketingAU"]
    },
    "explicacao": "Atribuir a função Administrador de Usuários (User Administrator) com escopo restrito à unidade administrativa MarketingAU permite que User1 crie e gerencie contas de usuário somente dentro dessa unidade. Atribuir Administrador de Assistência Técnica (Helpdesk Administrator) com escopo restrito a MarketingAU concede a User2 a permissão mínima necessária para redefinir senhas de usuários não administradores apenas dentro da unidade.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/role-based-access-control/admin-units-assign-roles",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 53
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Fabrikam, Inc.:\nA Fabrikam é uma empresa de engenharia com escritório principal em Londres e filiais em Amsterdã, Berlim e Roma. A rede possui duas florestas do Active Directory sem relação de confiança: corp.fabrikam.com (produção, identidades corporativas) e rd.fabrikam.com (exclusiva de P&D, restrita apenas a recursos locais).\nA empresa planeja migrar a maior parte das cargas de trabalho de produção para o Azure e estabelecer um modelo de identidade híbrida para o Microsoft 365, mantendo P&D inteiramente local.\nRequisitos relevantes de autenticação e segurança:\n• Os usuários devem sempre se autenticar usando seu UPN de corp.fabrikam.com.\n• Informações da empresa (políticas, modelos e dados) devem ser inacessíveis para qualquer pessoa fora da empresa.\n• Administradores devem se autenticar no portal do Azure usando suas credenciais de corp.fabrikam.com.\n• Todo acesso administrativo ao portal do Azure deve ser protegido com autenticação multifator (MFA).\nPara atender aos requisitos de autenticação da Fabrikam, o que você deve incluir na solução?",
    "pares": [
      {
        "requisito": "Número mínimo de locatários do Microsoft Entra ID:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 0
      },
      {
        "requisito": "Número mínimo de políticas de Acesso Condicional a criar:",
        "opcoes": ["0", "1", "2", "3", "4"],
        "resposta": 2
      }
    ],
    "explicacao": "Apenas 1 locatário do Microsoft Entra ID é necessário, pois somente a floresta corp.fabrikam.com será sincronizada com a nuvem (rd.fabrikam.com permanece estritamente local). Para atender de forma independente aos controles distintos de segurança (como bloquear acesso externo não confiável a dados corporativos e exigir MFA para acesso administrativo ao portal do Azure), são criadas no mínimo 2 políticas de Acesso Condicional.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/plan-conditional-access",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 54
  {
    "tipo": "comboboxs",
    "texto": "Você está projetando um aplicativo que será hospedado em máquinas virtuais do Azure executando Ubuntu. O aplicativo usará um serviço de e-mail de terceiros para enviar mensagens aos usuários, exigindo autenticação por meio de uma chave de API.\nVocê precisa recomendar uma solução do Azure Key Vault para armazenar e acessar a chave de API minimizando o esforço administrativo.\nO que você deve recomendar para armazenar e acessar a chave?",
    "pares": [
      {
        "requisito": "Armazenamento:",
        "opcoes": [
          "Certificado",
          "Chave",
          "Segredo"
        ],
        "resposta": 2
      },
      {
        "requisito": "Acesso:",
        "opcoes": [
          "Um token de API",
          "Uma identidade gerenciada (MSI)",
          "Uma entidade de serviço"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Segredos (Secrets) do Azure Key Vault são projetados para armazenar cadeias de caracteres confidenciais arbitrárias, como chaves de API, senhas e cadeias de conexão (enquanto Chaves armazenam chaves criptográficas RSA/EC e Certificados armazenam certificados X.509). O uso de uma identidade gerenciada (anteriormente MSI) nas VMs Ubuntu permite que o aplicativo obtenha o segredo diretamente sem gerenciar ou rotacionar credenciais de entidade de serviço.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/secrets/about-secrets",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 55
  {
    "tipo": "dragdrop",
    "texto": "Você possui dois registros de aplicativo chamados App1 e App2 no Microsoft Entra ID. O App1 oferece suporte ao controle de acesso baseado em função (RBAC) e inclui uma função chamada Writer.\nVocê precisa garantir que, quando o App2 se autenticar para acessar o App1, os tokens emitidos pelo Microsoft Entra ID incluam a declaração de função (role claim) Writer.\nQual folha (blade) você deve usar para modificar cada registro de aplicativo? Cada folha pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Permissões de API" },
      { "label": "Funções de aplicativo" },
      { "label": "Configuração de token" }
    ],
    "grupos": [
      "App1:",
      "App2:"
    ],
    "respostas": {
      "App1:": ["Funções de aplicativo"],
      "App2:": ["Permissões de API"]
    },
    "explicacao": "No registro do aplicativo de recurso (App1), define-se a função personalizada Writer (com tipo de membro permitido definido como Aplicativos) na folha Funções de aplicativo (App roles). No registro do aplicativo cliente (App2), utiliza-se a folha Permissões de API (API permissions) para adicionar essa permissão de aplicativo exposta pelo App1 e conceder consentimento de administrador para que a declaração de função seja emitida nos tokens.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity-platform/howto-add-app-roles-in-apps",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 56
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure e planeja implantar uma solução de monitoramento que incluirá:\n• Azure Monitor Network Insights\n• Application Insights\n• Microsoft Sentinel\n• VM insights\nA solução de monitoramento será gerenciada por uma única equipe.\nQual é o número mínimo de workspaces do Azure Monitor (Log Analytics) necessários?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4"
    ],
    "resposta": 0,
    "explicacao": "Um único workspace do Log Analytics pode atender simultaneamente ao Azure Monitor Network Insights, ao Application Insights (baseado em workspace), ao Microsoft Sentinel e ao VM insights. Consolidar os dados em 1 workspace para uma única equipe simplifica o gerenciamento de RBAC, possibilita correlação cruzada de logs em consultas KQL e otimiza custos por meio de camadas de compromisso unificadas.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/workspace-design",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 57
  {
    "tipo": "simnao",
    "texto": "Você possui a seguinte hierarquia do Azure:\n• Grupos de gerenciamento: MG1 (pai: Tenant Root Group) e MG2 (pai: Tenant Root Group).\n• Assinaturas: Sub1 (Tenant Root Group), Sub2 (MG1), Sub3 (MG2) e Sub4 (MG1).\n• Máquinas virtuais e grupos de recursos: VM1 em RG1 (Sub1, East US); VM2 em RG2 (Sub2, RG em West US, VM2 em East US); VM3 em RG3 (Sub3, East US).\n• Políticas do Azure: PA1 (sem atribuição inicial), PA2 (atribuída a Sub1) e PA3 (atribuída ao Tenant Root Group).\nVocê executa as seguintes ações:\n• Atribui PA1 ao MG1.\n• Modifica PA2 e configura o seletor de recursos para incluir somente Microsoft.Compute/virtualMachines na região East US.\n• Modifica PA3 e adiciona uma exclusão para Sub1.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "PA1 avaliará somente os recursos em Sub2.",
      "PA2 avaliará todas as máquinas virtuais implantadas na região East US.",
      "PA3 avaliará VM3."
    ],
    "respostas": [false, false, true],
    "explicacao": "Afirmação 1 (Não): PA1 foi atribuída ao MG1, que contém tanto Sub2 quanto Sub4; logo, avaliará recursos de ambas as assinaturas. Afirmação 2 (Não): Um seletor de recursos restringe o escopo dentro da atribuição existente, mas não o expande para fora dela; como PA2 está atribuída apenas a Sub1, ela avaliará somente as VMs em East US dentro de Sub1 (VM1), e não VM2 (Sub2) nem VM3 (Sub3). Afirmação 3 (Sim): PA3 está atribuída ao Tenant Root Group com exclusão apenas para Sub1; como VM3 está em Sub3 (dentro de MG2), ela será avaliada por PA3.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/assignment-structure",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 58
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém 100 máquinas virtuais executando o Windows Server.\nVocê precisa recomendar uma solução que forneça monitoramento e uma trilha de auditoria das seguintes modificações, minimizando o esforço administrativo:\n• Alterações no registro do Windows nas máquinas virtuais.\n• Alterações nas configurações de DNS das máquinas virtuais.\nO que você deve recomendar para cada tipo de alteração?",
    "pares": [
      {
        "requisito": "Alterações no registro do Windows:",
        "opcoes": [
          "Rastreamento de Alterações da Automação do Azure (Azure Automation Change Tracking)",
          "Análise de Alterações do Azure Monitor (Azure Monitor Change Analysis)",
          "Azure Monitor para VM Insights"
        ],
        "resposta": 0
      },
      {
        "requisito": "Alterações nas configurações de DNS:",
        "opcoes": [
          "Rastreamento de Alterações da Automação do Azure (Azure Automation Change Tracking)",
          "Análise de Alterações do Azure Monitor (Azure Monitor Change Analysis)",
          "Azure Monitor para VM Insights"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Rastreamento de Alterações da Automação do Azure (Change Tracking and Inventory) monitora modificações internas ao sistema operacional convidado, incluindo chaves do registro do Windows, arquivos, software e serviços. Já as configurações de DNS de uma VM no Azure são propriedades do plano de controle (na interface de rede ou rede virtual), rastreadas automaticamente sem esforço extra pela Análise de Alterações do Azure Monitor (Change Analysis).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/change/change-analysis",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Você planeja desenvolver, implantar e manter 100 aplicativos Web baseados em React que NÃO exigirão renderização no lado do servidor.\nVocê precisa recomendar uma solução de hospedagem para os aplicativos que atenda aos seguintes requisitos:\n• Implantar automaticamente novas versões dos aplicativos quando alterações no código-fonte forem confirmadas no Azure Repos.\n• Preparar automaticamente uma versão de visualização (preview) de um aplicativo quando uma pull request for processada.\n• Dar suporte ao Gerenciamento de API do Azure usando a rota /api.\n• Minimizar custos.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Sites estáticos do Armazenamento de Blobs do Azure",
      "Aplicativos Web do Serviço de Aplicativo do Azure (Azure App Service)",
      "Uma função do Azure (Azure Functions)",
      "Aplicativos Web Estáticos do Azure (Azure Static Web Apps)"
    ],
    "resposta": 3,
    "explicacao": "O Azure Static Web Apps foi projetado especificamente para aplicativos front-end modernos (como React sem SSR), oferecendo integração nativa de CI/CD com Azure Repos, criação automática de ambientes de pré-visualização para pull requests, roteamento nativo de APIs em /api (incluindo integração com API Management e Azure Functions) e uma camada gratuita ou de custo muito reduzido em comparação com App Service Plans dedicados ou pipelines manuais sobre Blob Storage.",
    "link": "https://learn.microsoft.com/pt-br/azure/static-web-apps/overview",
    "dominio": "Criar soluções de infraestrutura",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 60
  {
    "tipo": "comboboxs",
    "texto": "Você possui um locatário do Microsoft Entra chamado contoso.com que contém vários aplicativos empresariais. Sua empresa tem um parceiro de negócios com um locatário do Microsoft Entra chamado fabrikam.com.\nVocê precisa recomendar uma solução de governança de identidade para conceder aos usuários de fabrikam.com acesso aos aplicativos empresariais em contoso.com atendendo aos seguintes requisitos:\n• Garantir que administradores em fabrikam.com possam conceder acesso aos seus usuários para os aplicativos empresariais de contoso.com.\n• Provisionar automaticamente identidades para os usuários de fabrikam.com habilitando o acesso aos aplicativos empresariais de contoso.com.\n• Fornecer gerenciamento baseado em políticas de atribuições de acesso, aprovações e expirações.\n• Minimizar o esforço administrativo.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Para provisionamento de identidades:",
        "opcoes": [
          "Colaboração B2B",
          "Conexão direta B2B",
          "Sincronização entre locatários (Cross-tenant synchronization)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para gerenciamento de acesso:",
        "opcoes": [
          "Gerenciamento de direitos (Entitlement management)",
          "Gerenciamento de Permissões (Permissions Management)",
          "Privileged Identity Management (PIM)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A sincronização entre locatários (Cross-tenant synchronization) automatiza a criação, atualização e remoção de usuários B2B entre locatários do Microsoft Entra, eliminando convites manuais. O Gerenciamento de direitos (Entitlement management) fornece pacotes de acesso com gerenciamento baseado em políticas para aprovações, delegação, atribuições e datas de expiração.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 61
  {
    "tipo": "comboboxs",
    "texto": "Você possui várias assinaturas do Azure e precisa usar definições do Azure Policy com correção automática para gerenciar a conformidade de novos recursos implantados nas assinaturas, minimizando o esforço administrativo.\nQual efeito do Azure Policy oferece suporte à correção e qual recurso do Azure deve ser usado para executá-la?",
    "pares": [
      {
        "requisito": "Efeito:",
        "opcoes": [
          "Append",
          "DeployIfNotExists",
          "Mutate"
        ],
        "resposta": 1
      },
      {
        "requisito": "Recurso:",
        "opcoes": [
          "Uma identidade gerenciada",
          "Um runbook da Automação do Azure",
          "Um aplicativo lógico do Azure"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Entre as opções apresentadas, o efeito DeployIfNotExists oferece suporte à criação de tarefas de correção automática por meio de implantações ARM (Append apenas acrescenta campos na criação/atualização e Mutate aplica-se ao Gatekeeper no Kubernetes). Para autenticar e executar a correção com o mínimo esforço administrativo, atribui-se uma identidade gerenciada diretamente na atribuição da política.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/how-to/remediate-resources",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 62
  {
    "tipo": "comboboxs",
    "texto": "Você possui um aplicativo móvel implantado para 100.000 usuários, onde cada instância coleta dados de uso.\nVocê precisa recomendar uma solução em sua assinatura do Azure que atenda aos seguintes requisitos:\n• Aceitar os dados de uso provenientes das instâncias do aplicativo.\n• Calcular a utilização média horária de CPU de cada instância do aplicativo e gravar a média em um Banco de Dados SQL do Azure.\n• Minimizar custos e esforço administrativo.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Os dispositivos móveis devem enviar os dados para:",
        "opcoes": [
          "Azure Cosmos DB",
          "Azure Event Hubs",
          "Azure Synapse Analytics",
          "Armazenamento de Tabelas do Azure"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para calcular a utilização média de CPU e enviar os resultados ao banco de dados, use:",
        "opcoes": [
          "Um trabalho do Azure Stream Analytics",
          "Um workspace do Azure Synapse Analytics",
          "Uma instância do Microsoft Dataverse",
          "Um projeto do Microsoft Power BI"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O Azure Event Hubs é o serviço gerenciado de ingestão de streaming de alta taxa de transferência ideal para receber telemetria contínua de 100.000 dispositivos com baixo custo e baixa latência. Um trabalho do Azure Stream Analytics consome nativamente o Event Hubs, calcula agregações em janelas de tempo (média horária de CPU) usando consultas SQL simples e grava os resultados diretamente no Banco de Dados SQL do Azure com esforço administrativo mínimo.",
    "link": "https://learn.microsoft.com/pt-br/azure/stream-analytics/stream-analytics-introduction",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Você possui um aplicativo do Serviço de Aplicativo do Azure (Azure App Service) chamado App1.\nVocê precisa recomendar uma solução para monitorar os tempos de resposta do App1 para os usuários finais, minimizando o esforço administrativo.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Verificação de integridade (Health check) no App Service",
      "Log Analytics",
      "Application Insights",
      "Monitor de conexão do Observador de Rede do Azure (Azure Network Watcher)"
    ],
    "resposta": 2,
    "explicacao": "O Application Insights é o serviço de gerenciamento de desempenho de aplicativos (APM) nativo do Azure Monitor que coleta tempos de resposta ponta a ponta percebidos pelos usuários finais (incluindo carregamento no navegador, solicitações HTTP e dependências) com ativação simples no App Service. O Health check testa apenas a disponibilidade básica das instâncias; o Log Analytics sozinho exige consultas e painéis manuais; e o monitor de conexão avalia apenas latência na camada de rede.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/app/app-insights-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Sua empresa possui departamentos de TI, segurança e finanças.\nVocê precisa implementar uma nova implantação do Azure que incluirá várias assinaturas e grupos de gerenciamento do Azure, atendendo aos seguintes requisitos:\n• Garantir que todas as políticas sejam atribuídas no nível de grupo de gerenciamento.\n• Garantir que todos os recursos do departamento financeiro tenham políticas de criptografia específicas aplicadas.\n• Garantir que somente usuários do departamento de TI possam criar máquinas virtuais em qualquer região do Azure.\n• Garantir que usuários do departamento financeiro possam criar máquinas virtuais somente na região East US.\nQual é o número mínimo de grupos de gerenciamento que você pode criar para a implantação planejada?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4"
    ],
    "resposta": 1,
    "explicacao": "São necessários no mínimo 2 grupos de gerenciamento: um para o departamento de TI (sem restrição de região para criação de VMs) e outro para o departamento financeiro (com as políticas específicas de criptografia e a restrição de criação de VMs apenas em East US). As assinaturas do departamento de segurança podem ser colocadas no grupo de gerenciamento financeiro, satisfazendo o requisito de que somente TI pode criar VMs em qualquer região sem exigir um terceiro grupo.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/management-groups/overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 65
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure.\nVocê precisa implementar uma política para garantir que todos os novos grupos de recursos incluam um valor para a marca (tag) chamada Department. A solução deve garantir que, se um valor NÃO for inserido para a marca Department, o grupo de recursos ainda assim seja criado.\nQual efeito você deve usar?",
    "opcoes": [
      "deny",
      "modify",
      "manual",
      "deployIfNotExists"
    ],
    "resposta": 1,
    "explicacao": "O efeito modify intercepta a solicitação de criação do grupo de recursos e adiciona automaticamente a marca Department com um valor padrão quando ela estiver ausente, permitindo que a criação seja concluída com sucesso. O efeito deny bloquearia a criação; manual exige atestação manual sem alterar propriedades na criação; e deployIfNotExists implanta recursos relacionados separados em vez de modificar propriedades do próprio grupo de recursos durante a requisição.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/effect-modify",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 66
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma rede local e uma assinatura do Azure, e planeja centralizar a coleta e análise de recursos locais e do Azure usando o Log Analytics.\nVocê está avaliando as implicações de custo de usar o plano de dados de Logs Básicos (Basic Logs) em comparação com o plano de Logs de Análise (Analytics Logs).\nO que aumentará os custos e o que reduzirá os custos ao usar o plano de dados de Logs Básicos?",
    "pares": [
      {
        "requisito": "Aumenta os custos:",
        "opcoes": [
          "Alertas",
          "Ingestão",
          "Consultas de log"
        ],
        "resposta": 2
      },
      {
        "requisito": "Reduz os custos:",
        "opcoes": [
          "Alertas",
          "Ingestão",
          "Consultas de log"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O plano de Logs Básicos (Basic Logs) reduz drasticamente o custo por GB na ingestão de grandes volumes de logs de baixa frequência de consulta em comparação aos Logs de Análise. Em contrapartida, enquanto os Logs de Análise incluem consultas KQL interativas sem cobrança adicional por varredura, os Logs Básicos cobram por GB verificado em cada consulta de log executada (e não suportam alertas padrão).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/basic-logs-configure",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 67
  {
    "tipo": "unica",
    "texto": "Você precisa recomendar uma solução para gerar um relatório mensal de todas as novas implantações de recursos do Azure Resource Manager (ARM) em sua assinatura do Azure.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Grupos de ações do Azure Monitor",
      "Log de Atividades do Azure (Azure Activity Log)",
      "Azure Advisor",
      "Métricas do Azure Monitor"
    ],
    "resposta": 1,
    "explicacao": "O Log de Atividades do Azure registra todas as operações administrativas do plano de controle executadas via ARM na assinatura, incluindo novas implantações de recursos, servindo como base oficial para relatórios mensais. Grupos de ações são canais de notificação; Azure Advisor exibe recomendações de boas práticas; e Métricas do Azure Monitor capturam séries temporais numéricas de desempenho.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/essentials/activity-log",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 68
  {
    "tipo": "unica",
    "texto": "Você possui um locatário do Microsoft Entra chamado contoso.com e uma organização parceira com um locatário do Microsoft Entra chamado fabrikam.com.\nVocê planeja fornecer aos usuários de fabrikam.com acesso aos recursos em contoso.com usando pacotes de acesso.\nVocê precisa garantir que os usuários de contoso.com atribuídos à função Gerenciador de atribuições de pacote de acesso (Access package assignment manager) possam atribuir pacotes de acesso somente aos usuários de fabrikam.com.\nO que você deve fazer primeiro no centro de administração do Microsoft Entra?",
    "opcoes": [
      "Nas configurações de Gerenciamento de direitos em Governança de Identidade, criar uma nova organização conectada.",
      "Nas configurações de Acesso entre locatários em Identidades Externas, criar uma nova organização.",
      "Nas configurações de Sincronização entre locatários, criar uma nova configuração.",
      "Nas configurações de Todos os provedores de identidade em Identidades Externas, criar um novo provedor de identidade SAML/WS-Fed."
    ],
    "resposta": 0,
    "explicacao": "No Gerenciamento de direitos (Entitlement management) do Microsoft Entra, uma organização conectada é o objeto necessário para representar um diretório externo (como fabrikam.com) como público-alvo selecionável em políticas de pacotes de acesso. Somente após criar essa organização conectada é possível restringir a atribuição de pacotes de acesso exclusivamente aos usuários de fabrikam.com.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/entitlement-management-organization",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 69
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém 1.000 máquinas virtuais e um workspace do Log Analytics chamado Workspace1.\nVocê planeja coletar logs JSON personalizados das máquinas virtuais e armazená-los em uma tabela personalizada no Workspace1.\nVocê precisa garantir que os logs sejam coletados usando a API de Ingestão de Logs (Logs Ingestion API) e que a solução impeça o acesso ao Workspace1 pela Internet.\nO que você deve incluir na solução?",
    "opcoes": [
      "Um Escopo de Link Privado do Azure Monitor (AMPLS)",
      "A conta de armazenamento vinculada do Workspace1",
      "Conector de Serviço (Service Connector)",
      "Uma conexão do Serviço de Emparelhamento do Azure (Azure Peering Service)"
    ],
    "resposta": 0,
    "explicacao": "O Escopo de Link Privado do Azure Monitor (AMPLS) permite conectar recursos do Azure Monitor — incluindo workspaces do Log Analytics e pontos de extremidade de coleta de dados usados pela Logs Ingestion API — a redes virtuais via Pontos de Extremidade Privados, bloqueando o acesso público pela Internet. A conta vinculada serve para CMK/exportação; o Service Connector é apenas um assistente de configuração; e o Azure Peering Service otimiza rotas para pontos de extremidade públicos.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/private-link-security",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 70
  {
    "tipo": "comboboxs",
    "texto": "Você possui seis assinaturas do Azure em um grupo de gerenciamento. Cada assinatura contém dois grupos de recursos, cada um contendo uma instância do Serviço de Aplicativo do Azure (Azure App Service) que usa slots de aplicativo.\nVocê precisa executar as seguintes ações em três das assinaturas:\n• Desabilitar o acesso à rede pública para todos os slots de aplicativo.\n• Atribuir marcas (tags) a todas as instâncias do App Service.\nA solução deve garantir que as instâncias do App Service nas assinaturas restantes não sejam afetadas e minimizar o esforço administrativo.\nQual é o número mínimo de definições e atribuições do Azure Policy necessárias?",
    "pares": [
      {
        "requisito": "Definições de política:",
        "opcoes": ["1", "2", "3", "6"],
        "resposta": 1
      },
      {
        "requisito": "Atribuições de política:",
        "opcoes": ["1", "2", "3", "4", "6"],
        "resposta": 0
      }
    ],
    "explicacao": "São necessárias 2 definições de política separadas porque cada regra avalia uma condição e aplica um efeito distinto (uma para desabilitar o acesso à rede pública dos slots e outra para atribuir marcas às instâncias do App Service). Para minimizar o esforço administrativo, ambas as definições podem ser agrupadas em uma única iniciativa (conjunto de políticas) com apenas 1 atribuição no nível do grupo de gerenciamento, definindo exclusões para as três assinaturas que não devem ser afetadas.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/initiative-definition-structure",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 71
  {
    "tipo": "comboboxs",
    "texto": "Você possui um datacenter local e uma assinatura do Azure contendo 100 bancos de dados de vários tipos, incluindo Banco de Dados SQL do Azure, Instâncias Gerenciadas de SQL do Azure, Azure Cosmos DB, Microsoft SQL Server, MySQL e Oracle.\nVocê precisa recomendar uma solução de dados que atenda aos seguintes requisitos:\n• Fornecer um único catálogo pesquisável com metadados dos dados de todos os bancos de dados, minimizando os requisitos de armazenamento.\n• Fornecer um data lake central com dados específicos de vários bancos de dados, incluindo um mecanismo de big data capaz de criar modelos de aprendizado de máquina.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Para o catálogo de dados pesquisável, use:",
        "opcoes": [
          "Azure Data Explorer",
          "Azure Data Factory",
          "Azure Synapse Analytics",
          "Mapa de Dados do Microsoft Purview (Microsoft Purview Data Map)"
        ],
        "resposta": 3
      },
      {
        "requisito": "Para o data lake central, use:",
        "opcoes": [
          "Azure Data Explorer",
          "Azure Data Factory",
          "Azure Synapse Analytics",
          "Mapa de Dados do Microsoft Purview (Microsoft Purview Data Map)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Mapa de Dados do Microsoft Purview verifica fontes híbridas e multicloud e cataloga apenas metadados (esquemas, linhagem e classificações) sem duplicar os dados subjacentes, minimizando o armazenamento. O Azure Synapse Analytics integra-se nativamente ao Azure Data Lake Storage Gen2 e inclui pools do Apache Spark como mecanismo de big data para criar e treinar modelos de aprendizado de máquina.",
    "link": "https://learn.microsoft.com/pt-br/purview/data-map-overview",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 72
  {
    "tipo": "comboboxs",
    "texto": "Você possui os seguintes projetos:\n• Project1: desenvolvimento de um aplicativo que processa imagens digitalizadas armazenadas em uma conta do Armazenamento de Blobs do Azure. Requisitos: usar computação de alto desempenho (HPC) e dimensionar dinamicamente.\n• Project2: migração de um aplicativo local que processa arquivos de log conforme chegam a um compartilhamento de arquivos SMB. Requisitos: minimizar o tempo para iniciar novos processos e dimensionar dinamicamente.\n• Project3: migração de um aplicativo local que processa documentos PDF armazenados em um sistema de arquivos local. Requisito: minimizar a necessidade de recodificação. O Project3 NÃO oferece suporte ao uso de contêineres.\nO que você deve incluir na recomendação de computação para cada projeto?",
    "pares": [
      {
        "requisito": "Project1:",
        "opcoes": [
          "Serviço de Aplicativo do Azure (Azure App Service)",
          "Azure Batch",
          "Instâncias de Contêiner do Azure (Azure Container Instances)",
          "Azure Functions",
          "Máquinas Virtuais do Azure"
        ],
        "resposta": 1
      },
      {
        "requisito": "Project2:",
        "opcoes": [
          "Serviço de Aplicativo do Azure (Azure App Service)",
          "Azure Batch",
          "Instâncias de Contêiner do Azure (Azure Container Instances)",
          "Azure Functions",
          "Máquinas Virtuais do Azure"
        ],
        "resposta": 2
      },
      {
        "requisito": "Project3:",
        "opcoes": [
          "Serviço de Aplicativo do Azure (Azure App Service)",
          "Azure Batch",
          "Instâncias de Contêiner do Azure (Azure Container Instances)",
          "Azure Functions",
          "Máquinas Virtuais do Azure"
        ],
        "resposta": 4
      }
    ],
    "explicacao": "O Project1 exige HPC e dimensionamento dinâmico para processamento paralelo em lote de imagens, caso típico do Azure Batch. O Project2 requer inicialização extremamente rápida de novos processos com montagem de compartilhamento SMB (Arquivos do Azure), atendido pelas Instâncias de Contêiner do Azure (ACI). O Project3 não suporta contêineres e precisa minimizar recodificação (migração lift-and-shift com acesso a sistema de arquivos local), exigindo Máquinas Virtuais do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/guide/technology-choices/compute-decision-tree",
    "dominio": "Criar soluções de infraestrutura",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 73
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Azure que contém um workspace do Log Analytics chamado WS1 acessível por um ponto de extremidade público e as seguintes máquinas virtuais:\n• Central US: 20 VMs executando instalação Server Core do Windows Server.\n• East US: 50 VMs executando Windows Server com serviços de infraestrutura baseados no IIS.\n• West US: 50 VMs executando Windows Server com serviços de aplicativo baseados no IIS.\nVocê precisa coletar logs usando o agente do Azure Monitor e encaminhá-los ao WS1 atendendo aos requisitos:\n• Coletar logs do Windows e logs do IIS das VMs em East US.\n• Coletar logs do Windows das VMs em Central US.\n• Coletar logs do IIS das VMs em West US.\n• Minimizar o volume de dados coletados.\nQual é o número mínimo de regras de coleta de dados (DCRs) e pontos de extremidade de coleta de dados (DCEs) necessários?",
    "pares": [
      {
        "requisito": "Número mínimo de DCRs:",
        "opcoes": ["1", "2", "3"],
        "resposta": 1
      },
      {
        "requisito": "Número mínimo de DCEs:",
        "opcoes": ["0", "1", "2", "3"],
        "resposta": 2
      }
    ],
    "explicacao": "Como uma mesma VM pode ser associada a múltiplas DCRs, são necessárias no mínimo 2 DCRs: uma para logs do Windows (associada às VMs de Central US e East US) e outra para logs do IIS (associada às VMs de East US e West US), evitando coleta redundante. Como a coleta de logs do IIS pelo agente do Azure Monitor exige um ponto de extremidade de coleta de dados (DCE) na mesma região dos recursos monitorados (East US e West US) e os logs padrão do Windows em Central US não exigem DCE sobre ponto de extremidade público, são necessários no mínimo 2 DCEs.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/agents/data-collection-iis",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 74
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma linha de produção monitorada por dispositivos IoT e está construindo um projeto para processar fluxos de dados desses dispositivos.\nVocê precisa recomendar uma solução de pipeline para executar as seguintes atividades:\n• Ingerir os fluxos de dados dos dispositivos IoT.\n• Analisar os dados e identificar defeitos de fabricação entre os itens na linha de produção.\n• Quando um defeito de fabricação for identificado, sinalizar o item para remoção da linha de produção.\nO que você deve incluir na recomendação para cada atividade?",
    "pares": [
      {
        "requisito": "Ingerir os fluxos de dados:",
        "opcoes": [
          "Azure Cosmos DB",
          "Azure Event Hubs",
          "Azure Functions",
          "Azure IoT Central",
          "Azure Stream Analytics"
        ],
        "resposta": 1
      },
      {
        "requisito": "Identificar defeitos:",
        "opcoes": [
          "Azure Cosmos DB",
          "Azure Event Hubs",
          "Azure Functions",
          "Azure IoT Central",
          "Azure Stream Analytics"
        ],
        "resposta": 4
      },
      {
        "requisito": "Sinalizar os itens:",
        "opcoes": [
          "Azure Cosmos DB",
          "Azure Event Hubs",
          "Azure Functions",
          "Azure IoT Central",
          "Azure Stream Analytics"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Azure Event Hubs ingere grandes volumes de fluxos de eventos contínuos com baixa latência. O Azure Stream Analytics processa esses fluxos em tempo real com consultas analíticas para detectar anomalias e defeitos de fabricação. Ao detectar um defeito, o Stream Analytics aciona diretamente o Azure Functions como saída sem servidor para executar a lógica de sinalização e remoção do item da linha de produção.",
    "link": "https://learn.microsoft.com/pt-br/azure/stream-analytics/stream-analytics-with-azure-functions",
    "dominio": "Criar soluções de armazenamento de dados",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 75
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém um aplicativo de terceiros no App Service chamado App1. O App1 usa o Microsoft Entra ID para autenticação e é licenciado por usuário.\nOs proprietários do App1 relatam que os custos de licenciamento estão mais altos do que o esperado.\nVocê precisa recomendar uma solução que permita aos proprietários do App1 monitorar mensalmente quais usuários têm acesso ao App1, seguindo o princípio de privilégio mínimo e minimizando o esforço administrativo.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Políticas de Acesso Condicional",
      "Privileged Identity Management (PIM)",
      "Revisões de acesso (access reviews)",
      "Identidades gerenciadas"
    ],
    "resposta": 2,
    "explicacao": "As revisões de acesso (access reviews) do Microsoft Entra ID permitem agendar revisões mensais nas quais os proprietários do aplicativo validam quais usuários realmente precisam manter acesso ao App1 e revogam atribuições desnecessárias, reduzindo custos de licenciamento por usuário com mínimo esforço administrativo. Acesso Condicional controla condições de login; PIM gerencia funções privilegiadas; e identidades gerenciadas autenticam recursos do Azure.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/create-access-review",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 76
  {
    "tipo": "dragdrop",
    "texto": "Você possui 15 máquinas virtuais Hyper-V locais e uma assinatura do Azure que contém um projeto do Azure Migrate chamado Project1.\nVocê precisa avaliar as máquinas virtuais para migração para o Azure usando o Project1.\nQuais quatro ações você deve executar em sequência? Ordene as ações corretamente (de 1 a 4).",
    "itens": [
      { "label": "Criar um novo host Hyper-V." },
      { "label": "Registrar a máquina virtual do dispositivo." },
      { "label": "Baixar o VHD do dispositivo de replicação do Azure Migrate." },
      { "label": "Baixar o VHD do dispositivo do Azure Migrate." },
      { "label": "Criar uma máquina virtual do dispositivo." },
      { "label": "Configurar a máquina virtual do dispositivo." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Baixar o VHD do dispositivo do Azure Migrate."],
      "2": ["Criar uma máquina virtual do dispositivo."],
      "3": ["Configurar a máquina virtual do dispositivo."],
      "4": ["Registrar a máquina virtual do dispositivo."]
    },
    "explicacao": "Para descobrir e avaliar VMs Hyper-V no Azure Migrate, primeiro baixa-se o VHD do dispositivo (appliance) do Azure Migrate (não o de replicação), cria-se a máquina virtual do dispositivo no ambiente Hyper-V existente, executa-se a configuração inicial da VM e do gerenciador de configuração do dispositivo e, por fim, registra-se o dispositivo no projeto do Azure Migrate usando a chave gerada.",
    "link": "https://learn.microsoft.com/pt-br/azure/migrate/tutorial-discover-hyper-v",
    "dominio": "Criar soluções de infraestrutura",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 77
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Azure que contém um Azure Key Vault chamado KV1.\nVocê precisa garantir que possa revisar como e quando o KV1 é acessado, minimizando custos.\nO que você deve usar?",
    "opcoes": [
      "Microsoft Purview",
      "O log de atividades do KV1",
      "Azure Monitor",
      "Microsoft Sentinel"
    ],
    "resposta": 1,
    "explicacao": "O log de atividades do recurso está disponível nativamente sem custos adicionais de ingestão e armazena eventos por 90 dias, minimizando os gastos operacionais em comparação com a ingestão contínua em workspaces do Log Analytics/Azure Monitor ou com o Microsoft Sentinel (SIEM). O Microsoft Purview é voltado à governança e catalogação de dados, e não ao rastreamento operacional de acesso a cofres de chaves.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/logging",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 78
  {
    "tipo": "comboboxs",
    "texto": "Você planeja desenvolver dois aplicativos hospedados no Azure que devem atender aos seguintes requisitos de monitoramento:\n• App1: medir a experiência do usuário e analisar o comportamento do usuário.\n• App2: coletar informações de uso sobre taxas de solicitação, coletar informações de uso sobre taxas de falha e coletar e analisar telemetria.\nO que você deve incluir na recomendação para cada aplicativo?",
    "pares": [
      {
        "requisito": "App1:",
        "opcoes": [
          "Application Insights",
          "Azure Data Explorer",
          "Log Analytics",
          "Monitoramento e integridade do Microsoft Entra"
        ],
        "resposta": 2
      },
      {
        "requisito": "App2:",
        "opcoes": [
          "Application Insights",
          "Azure Data Explorer",
          "Log Analytics",
          "Monitoramento e integridade do Microsoft Entra"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O Log Analytics atua como o repositório analítico central para consultar e analisar dados de logs e comportamento via KQL. O Application Insights é o recurso de gerenciamento de desempenho de aplicativos (APM) do Azure Monitor projetado para coletar telemetria de aplicativos ativos, incluindo taxas de solicitação, taxas de falha, tempos de resposta e exceções.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/app/app-insights-overview",
    "dominio": "Criar soluções de identidade, governança e monitoramento",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 79
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões com o mesmo cenário e problema. Cada questão apresenta uma solução exclusiva.\nSua empresa, Contoso, Ltd., possui um locatário do Microsoft Entra chamado contoso.com que usa o Privileged Identity Management (PIM) e está vinculado à assinatura Sub1. Você usa o Backup do Azure para fazer backup de todos os recursos em Sub1 em um cofre dos Serviços de Recuperação chamado Vault1.\nUma empresa externa chamada Fabrikam, Inc. presta serviços de gerenciamento de segurança à Contoso e possui seu próprio locatário do Microsoft Entra (fabrikam.com) e assinatura do Azure.\nVocê precisa impedir que uma conta de administrador comprometida em contoso.com modifique políticas de backup e exclua backups em Sub1.\nSolução: Configurar uma atribuição de função do PIM que exija aprovação para ativação por um administrador em contoso.com.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "A aprovação de ativação no PIM dentro do mesmo locatário (contoso.com) não estabelece um limite de confiança separado nem protege diretamente operações críticas do plano de dados do Backup do Azure contra um administrador já comprometido ou com função ativa no próprio locatário. Para atender ao requisito, é necessário configurar a Autorização Multiusuário (MUA) do Backup do Azure usando um Resource Guard em um locatário isolado (como fabrikam.com).",
    "link": "https://learn.microsoft.com/pt-br/azure/backup/multi-user-authorization-concept",
    "dominio": "Criar soluções de continuidade dos negócios",
    "simulado": "az305-2026-bloco01"
  },
  // Questao 80
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões com o mesmo cenário e problema. Cada questão apresenta uma solução exclusiva.\nSua empresa, Contoso, Ltd., possui um locatário do Microsoft Entra chamado contoso.com que usa o Privileged Identity Management (PIM) e está vinculado à assinatura Sub1. Você usa o Backup do Azure para fazer backup de todos os recursos em Sub1 em um cofre dos Serviços de Recuperação chamado Vault1.\nUma empresa externa chamada Fabrikam, Inc. presta serviços de gerenciamento de segurança à Contoso e possui seu próprio locatário do Microsoft Entra (fabrikam.com) e assinatura do Azure.\nVocê precisa impedir que uma conta de administrador comprometida em contoso.com modifique políticas de backup e exclua backups em Sub1.\nSolução: Configurar a Autorização Multiusuário (MUA) em Sub1 usando um Resource Guard de fabrikam.com.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "A Autorização Multiusuário (MUA) com um Resource Guard hospedado no locatário externo fabrikam.com cria uma camada adicional de proteção fora do limite de confiança comprometido de contoso.com. Mesmo que um administrador em contoso.com seja comprometido, ele não conseguirá modificar políticas de backup nem excluir dados protegidos no Vault1 sem autorização explícita concedida no Resource Guard gerenciado pela Fabrikam.",
    "link": "https://learn.microsoft.com/pt-br/azure/backup/multi-user-authorization-concept",
    "dominio": "Criar soluções de continuidade dos negócios",
    "simulado": "az305-2026-bloco01"
  }
];