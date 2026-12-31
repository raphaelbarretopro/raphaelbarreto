export const questoes = [
  // Questao 01
  {
    "tipo": "comboboxs",
    "texto": "Cenário — Contoso, Ltd.:\n• Locatário Microsoft Entra (contoso.com) com os usuários: Admin1 (Global Administrator), Admin2 (AI Administrator), Admin3 (Privileged Role Administrator) e User1 (nenhuma função).\n• Configurações do Privileged Identity Management (PIM) para a função AI Administrator:\n• Duração máxima de ativação: 1 dia\n• Exigir aprovação para ativar: Habilitado\n• Aprovadores configurados: Nenhum\n• Expirar atribuições elegíveis após: 1 mês\n• Expirar atribuições ativas após: 15 dias\n\nO User1 solicitou a ativação da função AI Administrator. Quais aprovadores podem aprovar a solicitação e por quanto tempo o User1 permanecerá como AI Administrator após a aprovação?",
    "pares": [
      {
        "requisito": "Aprovadores elegíveis:",
        "opcoes": [
          "Somente Admin1",
          "Somente Admin3",
          "Somente Admin1 e Admin2",
          "Somente Admin1 e Admin3",
          "Somente Admin2 e Admin3",
          "Admin1, Admin2 e Admin3"
        ],
        "resposta": 3
      },
      {
        "requisito": "Duração máxima ativa da função:",
        "opcoes": [
          "1 dia",
          "15 dias",
          "1 mês"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Quando a opção de exigir aprovação está habilitada no Microsoft Entra PIM e nenhum aprovador específico é definido, o PIM utiliza automaticamente os aprovadores padrão: usuários ativos nas funções Global Administrator (Admin1) e Privileged Role Administrator (Admin3). O Admin2 não possui privilégios de governança de funções para aprovar ativações. Como o User1 está ativando uma atribuição elegível, aplica-se a configuração de duração máxima de ativação, que está definida como 1 dia (e não o prazo de expiração de atribuições ativas diretas de 15 dias).",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/privileged-identity-management/pim-how-to-change-default-settings",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 02
  {
    "tipo": "simnao",
    "texto": "Cenário — Contoso, Ltd.:\n• Locatário Microsoft Entra (contoso.com): Admin1 (Global Administrator), Admin2 (AI Administrator), Admin3 (Privileged Role Administrator) e User1 (nenhuma função).\n• Configurações do PIM:\n• Função AI Administrator: Duração máxima de ativação = 1 dia; Exigir aprovação = Habilitado; Aprovadores = Nenhum; Expirar atribuições elegíveis = 1 mês; Expirar atribuições ativas = 15 dias.\n• Função Agent ID Developer: Duração máxima de ativação = 1 dia; Exigir aprovação = Desabilitado; Aprovadores = Nenhum; Expirar atribuições elegíveis = 1 mês; Expirar atribuições ativas = 15 dias.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Admin1 deve aprovar solicitações para a função Agent ID Developer.",
      "O Admin2 pode aprovar solicitações para a função AI Administrator.",
      "O Admin3 pode atribuir ao User1 uma atribuição ativa de dois dias para a função Agent ID Developer."
    ],
    "respostas": [false, false, true],
    "explicacao": "1) Não: a função Agent ID Developer está com a exigência de aprovação desabilitada, portanto ativações elegíveis não passam por aprovação do Admin1. 2) Não: sem aprovadores explícitos configurados, apenas Global Administrators e Privileged Role Administrators podem aprovar solicitações no PIM; o Admin2 (AI Administrator) não tem essa permissão. 3) Sim: como Privileged Role Administrator, o Admin3 pode criar uma atribuição ativa direta no PIM com duração de até 15 dias (o limite de 1 dia aplica-se apenas à ativação de atribuições elegíveis).",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/privileged-identity-management/pim-how-to-approve-requests",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você tem um servidor lógico do Banco de Dados SQL do Azure chamado Server1 que contém um banco de dados chamado DB1.\nVocê precisa configurar a autenticação do Server1 para atender aos seguintes requisitos:\n• A autenticação SQL não pode ser usada para nenhum banco de dados no Server1.\n• A solução deve ser imposta centralmente no nível do servidor.\n\nO que você deve fazer?",
    "opcoes": [
      "Configurar um administrador do Microsoft Entra para o Server1.",
      "Habilitar uma identidade gerenciada para o Server1.",
      "Habilitar a autenticação somente do Microsoft Entra para o Server1.",
      "Remover os logins SQL do DB1."
    ],
    "resposta": 2,
    "explicacao": "Habilitar a autenticação somente do Microsoft Entra (Microsoft Entra-only authentication) no servidor lógico desabilita centralmente a autenticação SQL (usuário e senha) para o banco master e todos os bancos de dados do Server1. Apenas definir um administrador do Microsoft Entra não bloqueia logins SQL existentes, identidades gerenciadas servem para o servidor acessar outros recursos do Azure, e remover logins apenas no DB1 não impõe a restrição centralmente no servidor.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/authentication-azure-ad-only-authentication",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra com as seguintes configurações:\n• O consentimento do usuário para aplicativos está desabilitado.\n• Somente administradores podem conceder permissões aos aplicativos.\n\nVocê registra um aplicativo chamado App1 que usa permissões delegadas do Microsoft Graph. Você precisa configurar o App1 para atender aos seguintes requisitos:\n• Permitir que os usuários entrem sem solicitações interativas de consentimento.\n• Permitir que o App1 acesse o Microsoft Graph em nome do usuário conectado.\n\nO que você deve fazer?",
    "opcoes": [
      "Configurar os aplicativos empresariais para exigir atribuição de usuário e atribuir usuários ao App1.",
      "Modificar o registro de aplicativo para usar permissões de aplicativo em vez de permissões delegadas.",
      "Adicionar as permissões delegadas necessárias do Microsoft Graph ao registro de aplicativo e contar com o consentimento do usuário durante a entrada.",
      "Conceder consentimento de administrador ao App1 para as permissões delegadas necessárias."
    ],
    "resposta": 3,
    "explicacao": "Como o consentimento do usuário está desabilitado no locatário, conceder consentimento de administrador em todo o locatário para as permissões delegadas pré-autoriza o App1 para todos os usuários, eliminando prompts interativos e mantendo o acesso em nome do usuário conectado. Exigir atribuição controla quem pode entrar, mas não concede consentimento; permissões de aplicativo eliminam o contexto do usuário; e depender de consentimento do usuário falhará devido à política do locatário.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/enterprise-apps/grant-admin-consent",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 05
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Microsoft Entra que usa o Privileged Identity Management (PIM).\nVocê precisa modificar as configurações da função AI Administrator para atender aos seguintes requisitos:\n• O acesso elevado deve ser avaliado por outro administrador antes de ser concedido.\n• O acesso privilegiado deve ser removido automaticamente após um período fixo.\n\nQuais duas configurações você deve configurar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Expirar atribuições ativas após (Expire active assignments after)",
      "Exigir aprovação para ativar (Require approval to activate)",
      "Exigir justificativa na ativação (Require justification on activation)",
      "Expirar atribuições elegíveis após (Expire eligible assignments after)",
      "Duração máxima de ativação (Activation maximum duration)"
    ],
    "respostas": [1, 4],
    "explicacao": "A opção \"Exigir aprovação para ativar\" impõe a revisão de outro administrador antes que a elevação seja efetivada, enquanto \"Duração máxima de ativação\" define o tempo limite após o qual o acesso privilegiado ativado é revogado automaticamente. Exigir justificativa apenas registra um texto para auditoria sem aprovação; já as configurações de expiração de atribuições ativas ou elegíveis controlam o ciclo de vida das atribuições, e não o tempo da sessão ativada.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/privileged-identity-management/pim-how-to-change-default-settings",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 06
  {
    "tipo": "unica",
    "texto": "Você tem dois grupos de gerenciamento chamados MG1 e MG2 que contêm várias assinaturas do Azure vinculadas a um locatário do Microsoft Entra.\nVocê tem um usuário chamado User1 e um administrador global chamado Admin1.\nVocê é informado de que o User1 criou uma assinatura do Azure chamada Sub1 no grupo de gerenciamento MG2 e é o único proprietário (Owner) da assinatura.\nVocê precisa garantir que o Admin1 possa remover a função Proprietário do User1 na Sub1.\n\nO que você deve fazer primeiro?",
    "opcoes": [
      "Mover a Sub1 para o MG1.",
      "Atribuir ao Admin1 a função User Access Administrator na Sub1.",
      "Instruir o Admin1 a usar o Privileged Identity Management (PIM) para solicitar a função Security Administrator.",
      "Instruir o Admin1 a habilitar o gerenciamento de acesso para recursos do Azure (Access management for Azure resources)."
    ],
    "resposta": 3,
    "explicacao": "A função Global Administrator no Microsoft Entra ID não concede automaticamente permissões RBAC do Azure nas assinaturas. Para gerenciar o acesso na Sub1, o Admin1 precisa primeiro habilitar a opção \"Gerenciamento de acesso para recursos do Azure\" nas propriedades do Microsoft Entra ID, o que concede temporariamente a função User Access Administrator no escopo raiz (/) e permite alterar atribuições de função em qualquer assinatura do locatário.",
    "link": "https://learn.microsoft.com/pt-br/azure/role-based-access-control/elevate-access-global-admin",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 07
  {
    "tipo": "unica",
    "texto": "Você tem um grupo de gerenciamento chamado MG1 que contém duas assinaturas chamadas Sub1 e Sub2.\nA Sub1 contém um grupo de recursos chamado RG-Exception e um grupo de recursos chamado RG1 que hospeda recursos do Microsoft Foundry.\nVocê precisa atribuir uma Política do Azure (Azure Policy) para forçar que novas implantações do Foundry no MG1 usem pontos de extremidade privados (private endpoints). A solução NÃO deve restringir implantações no RG-Exception.\n\nComo você deve configurar a política?",
    "opcoes": [
      "Atribuir a política ao MG1 e excluir o RG-Exception.",
      "Atribuir a política à Sub1 e ao RG-Exception.",
      "Atribuir a política ao MG1 e ao RG-Exception.",
      "Atribuir a política à Sub1 e excluir o RG-Exception."
    ],
    "resposta": 0,
    "explicacao": "Atribuir a política no escopo do grupo de gerenciamento MG1 garante herança automática para Sub1 e Sub2, enquanto a inclusão de RG-Exception nas exclusões (notScopes) isenta apenas esse grupo de recursos. Atribuir somente à Sub1 deixaria a Sub2 sem governança, e uma única atribuição de política não aceita dois escopos-alvo distintos simultaneamente.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/assignment-structure",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Você tem um cofre de chaves do Azure Key Vault chamado KV1 que usa autorização baseada em função (Azure RBAC). O KV1 armazena cadeias de conexão de banco de dados para um aplicativo Web do Serviço de Aplicativo do Azure (Azure App Service) chamado App1.\nVocê habilita um firewall no KV1 e permite acesso ao KV1 apenas a partir da rede virtual que contém o App1.\nVocê precisa garantir que o App1 possa recuperar segredos do KV1 sem usar credenciais armazenadas na configuração do aplicativo.\n\nO que você deve criar?",
    "opcoes": [
      "Uma política de acesso para o KV1.",
      "Um registro de aplicativo para o App1.",
      "Um ponto de extremidade privado para o KV1.",
      "Uma identidade gerenciada para o App1."
    ],
    "resposta": 3,
    "explicacao": "Uma identidade gerenciada (atribuída pelo sistema ou pelo usuário) fornece ao App1 uma identidade autenticada automaticamente pelo Microsoft Entra ID, eliminando segredos ou certificados na configuração do aplicativo e permitindo conceder permissões RBAC no KV1 (como Key Vault Secrets User). Políticas de acesso são incompatíveis com o modelo RBAC, registros de aplicativo exigem gerenciamento de credenciais, e um ponto de extremidade privado trata apenas de conectividade de rede, não de identidade.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/managed-identity",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 09
  {
    "tipo": "dragdrop",
    "texto": "Você tem um locatário do Microsoft Entra e precisa implementar autenticação sem senha atendendo aos seguintes requisitos:\n• Os usuários podem entrar sem senha usando um dispositivo móvel.\n• Novos usuários que entram pela primeira vez devem usar um método de entrada emitido pelo suporte técnico (helpdesk) que expira.\n\nQual método de autenticação você deve habilitar para cada requisito? Cada método pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Tokens OATH de hardware" },
      { "label": "Microsoft Authenticator" },
      { "label": "SMS" },
      { "label": "Passe de Acesso Temporário (Temporary Access Pass)" },
      { "label": "Chamada de voz" }
    ],
    "grupos": [
      "Entrada sem senha:",
      "Primeiro acesso para novos usuários:"
    ],
    "respostas": {
      "Entrada sem senha:": ["Microsoft Authenticator"],
      "Primeiro acesso para novos usuários:": ["Passe de Acesso Temporário (Temporary Access Pass)"]
    },
    "explicacao": "O aplicativo Microsoft Authenticator oferece entrada por telefone sem senha em dispositivos móveis usando biometria ou PIN. O Passe de Acesso Temporário (Temporary Access Pass — TAP) é uma senha temporária com tempo limitado emitida por administradores ou equipe de suporte para permitir o primeiro acesso seguro e o registro de métodos sem senha permanentes.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-authentication-passwordless",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra com o consentimento do usuário para aplicativos desabilitado.\nVocê registra um aplicativo chamado App1 que solicita as seguintes permissões delegadas do Microsoft Graph:\n• User.Read\n• Mail.Read\n\nVocê precisa configurar as permissões do locatário para atender aos seguintes requisitos:\n• Permitir que os usuários concedam consentimento para permissões de baixo risco sem interação do administrador.\n• Garantir que aplicativos que solicitem permissões de privilégios mais elevados exijam aprovação do administrador.\n\nO que você deve fazer?",
    "opcoes": [
      "Conceder consentimento de administrador em todo o locatário para o App1.",
      "Configurar atribuições de aplicativo para o App1.",
      "Configurar atribuições de função do Privileged Identity Management (PIM).",
      "Criar uma política de consentimento de aplicativo (app consent policy)."
    ],
    "resposta": 3,
    "explicacao": "Uma política de consentimento de aplicativo no Microsoft Entra ID permite definir classificações de permissões de baixo risco para as quais os usuários podem consentir por conta própria, exigindo aprovação de administrador para qualquer permissão fora dessa classificação. Conceder consentimento de administrador apenas ao App1 não cria governança reutilizável; atribuições controlam acesso de entrada; e o PIM gerencia funções administrativas, não consentimento OAuth.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/enterprise-apps/manage-app-consent-policies",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 11
  {
    "tipo": "unica",
    "texto": "Você tem um grupo de gerenciamento do Azure chamado MG1 que contém duas assinaturas chamadas Sub1 e Sub2. Ambas as assinaturas estão vinculadas a um locatário do Microsoft Entra que contém um grupo de segurança chamado Group1.\nVocê precisa garantir que os membros do Group1 possam atribuir funções aos recursos na Sub1 e na Sub2. A solução deve seguir o princípio do privilégio mínimo.\n\nQual função você deve atribuir ao Group1?",
    "opcoes": [
      "Contributor no escopo do MG1",
      "Contributor nos escopos da Sub1 e da Sub2",
      "User Access Administrator no escopo do MG1",
      "Owner no escopo do MG1"
    ],
    "resposta": 2,
    "explicacao": "A função User Access Administrator concede apenas permissões para gerenciar atribuições de acesso sem permitir modificar ou excluir os recursos em si, atendendo ao privilégio mínimo. Aplicá-la no escopo do MG1 permite herança automática para Sub1 e Sub2. Contributor não permite atribuir funções, e Owner concede privilégios excessivos sobre todos os recursos.",
    "link": "https://learn.microsoft.com/pt-br/azure/role-based-access-control/built-in-roles/privileged#user-access-administrator",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 12
  {
    "tipo": "dragdrop",
    "texto": "Você tem um Azure Key Vault chamado KV1 que usa controle de acesso baseado em função (Azure RBAC) para autorização no plano de dados.\nVocê tem um usuário chamado User1 e um aplicativo Web do Azure App Service chamado App1 com identidade gerenciada atribuída pelo sistema.\nVocê precisa configurar a autorização atendendo aos seguintes requisitos:\n• O App1 deve poder recuperar segredos do KV1.\n• O User1 deve gerenciar as configurações do KV1 sem acessar os valores dos segredos.\n• A solução deve seguir o princípio do privilégio mínimo.\n\nQual função você deve atribuir a cada identidade no KV1? Cada função pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Key Vault Administrator" },
      { "label": "Key Vault Contributor" },
      { "label": "Key Vault Secrets Officer" },
      { "label": "Key Vault Secrets User" }
    ],
    "grupos": [
      "User1:",
      "App1:"
    ],
    "respostas": {
      "User1:": ["Key Vault Contributor"],
      "App1:": ["Key Vault Secrets User"]
    },
    "explicacao": "A função Key Vault Contributor atua no plano de gerenciamento, permitindo ao User1 configurar o cofre sem conceder permissão de leitura aos valores dos segredos no plano de dados RBAC. A função Key Vault Secrets User concede ao App1 apenas permissão de leitura do conteúdo de segredos no plano de dados, seguindo o princípio do privilégio mínimo.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/rbac-guide",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 13
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém 50 máquinas virtuais e tem o Microsoft Defender for Cloud habilitado.\nA Sub1 contém um Azure Key Vault chamado KV1 e uma Política do Azure que exige armazenar todos os segredos no KV1. Ocasionalmente, os desenvolvedores armazenam tokens em texto simples e chaves privadas SSH nas máquinas virtuais.\nVocê precisa configurar o Defender for Cloud para detectar segredos em texto simples nas máquinas virtuais, minimizando alterações administrativas nas VMs.\n\nComo você deve configurar o Defender for Cloud?",
    "pares": [
      {
        "requisito": "Plano a habilitar:",
        "opcoes": [
          "Defender Cloud Security Posture Management (CSPM)",
          "Microsoft Defender for Cloud Apps",
          "Microsoft Defender for Key Vault"
        ],
        "resposta": 0
      },
      {
        "requisito": "Recurso a habilitar:",
        "opcoes": [
          "Verificação de máquina sem agente (Agentless machine scanning)",
          "Conformidade regulatória",
          "Avaliação de vulnerabilidades nas máquinas virtuais"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O plano Defender Cloud Security Posture Management (CSPM) oferece a verificação de máquina sem agente (agentless machine scanning), que analisa instantâneos de disco das VMs sem instalar agentes e inclui detecção de segredos em texto simples (como tokens e chaves SSH). O Defender for Key Vault monitora o cofre, não os discos das VMs.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/concept-agentless-data-collection",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 14
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure e precisa criar e implantar uma Política do Azure (Azure Policy) que atenda aos seguintes requisitos:\n• Quando uma nova máquina virtual for implantada, instalar automaticamente uma extensão de segurança personalizada.\n• Disparar uma tarefa de remediação gerada automaticamente para máquinas virtuais não compatíveis a fim de instalar a extensão.\n\nO que você deve incluir na política?",
    "pares": [
      {
        "requisito": "Efeito da definição:",
        "opcoes": [
          "Append",
          "DeployIfNotExists",
          "EnforceOPAConstraint",
          "EnforceRegoPolicy",
          "Modify"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para remediação, definir:",
        "opcoes": [
          "Uma identidade gerenciada com a função Contributor",
          "Uma identidade gerenciada com a função User Access Administrator",
          "Uma entidade de serviço com a função Contributor",
          "Uma entidade de serviço com a função User Access Administrator"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O efeito DeployIfNotExists executa automaticamente uma implantação de modelo ARM (como a instalação de uma extensão de VM) quando o recurso filho exigido não existe e oferece suporte a tarefas de remediação. Para executar a remediação, a atribuição de política requer uma identidade gerenciada com permissões suficientes para implantar a extensão, como a função Contributor.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/effect-deploy-if-not-exists",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 15
  {
    "tipo": "multipla",
    "texto": "Cenário — Fabrikam, Inc.:\n• A Fabrikam possui duas assinaturas do Azure (Sub1 e Sub2) e uma assinatura Microsoft 365 E5 vinculadas ao locatário fabrikam.com.\n• A Sub1 contém o grupo de recursos RG1 com o servidor lógico Azure SQL Database SQLServer1 e o banco de dados SQLdb1.\n• Atualmente, o SQLServer1 usa autenticação do Microsoft SQL Server.\n• Alteração planejada: impor autenticação multifator (MFA) quando os administradores de banco de dados acessarem o SQLdb1.\n\nVocê precisa implementar a alteração planejada para o SQLdb1. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Criar uma política de conformidade.",
      "Configurar a autenticação do Microsoft Entra para o SQLServer1.",
      "Criar uma política de Acesso Condicional (Conditional Access).",
      "Configurar identidade de cliente federada para o SQLdb1.",
      "Configurar uma identidade gerenciada atribuída pelo usuário para o SQLdb1."
    ],
    "respostas": [1, 2],
    "explicacao": "Para exigir MFA no acesso administrativo ao SQLdb1, é necessário primeiro habilitar a autenticação do Microsoft Entra no servidor lógico SQLServer1 (já que logins SQL nativos não suportam MFA) e, em seguida, criar uma política de Acesso Condicional no Microsoft Entra ID exigindo MFA para o aplicativo Azure SQL Database. Políticas de conformidade do Intune e identidades gerenciadas/federadas não impõem MFA a administradores humanos.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/authentication-mfa-ssms-overview",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Cenário — Fabrikam, Inc.:\n• Alteração planejada: criar uma nova conta de armazenamento chamada storage2 que ofereça suporte ao Armazenamento de Tabelas do Azure (Azure Table storage).\n• Requisito técnico: todos os dados nas contas de armazenamento devem ser criptografados usando chaves gerenciadas pela Fabrikam (customer-managed keys).\n\nVocê precisa implementar a alteração planejada para a storage2 atendendo aos requisitos técnicos de criptografia. O que você deve fazer?",
    "opcoes": [
      "Habilitar a proteção contra limpeza (purge protection) para a storage2.",
      "Criar um escopo de criptografia (encryption scope) na storage2.",
      "Configurar a storage2 para usar uma chave de criptografia de conta.",
      "Atribuir uma função do controle de acesso baseado em função do Azure (Azure RBAC) à storage2."
    ],
    "resposta": 2,
    "explicacao": "O Armazenamento de Tabelas do Azure (Table storage) não oferece suporte a escopos de criptografia (encryption scopes), que se aplicam apenas a Blobs e Arquivos. Para usar chaves gerenciadas pelo cliente (CMK) no Table storage, é necessário habilitar o suporte no nível da conta de armazenamento usando uma chave de criptografia de conta. A proteção contra limpeza é uma configuração do Key Vault, e RBAC controla acesso, não chaves de criptografia.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/customer-managed-keys-overview",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você tem um servidor lógico do Banco de Dados SQL do Azure chamado Server1 que contém vários bancos de dados.\nOs bancos de dados contêm logins legados de autenticação SQL que não devem mais poder ser usados para entrada, mas NÃO devem ser removidos dos bancos de dados.\nVocê precisa garantir que a autenticação SQL seja negada para conexões.\n\nO que você deve fazer?",
    "opcoes": [
      "Executar CREATE USER ... FROM EXTERNAL PROVIDER em cada banco de dados.",
      "Criar uma política de Acesso Condicional.",
      "Habilitar a autenticação somente do Microsoft Entra para o Server1.",
      "Atribuir a função SQL Server Contributor ao Server1."
    ],
    "resposta": 2,
    "explicacao": "Habilitar a autenticação somente do Microsoft Entra no Server1 bloqueia todas as tentativas de entrada via autenticação SQL em nível de servidor sem exigir a exclusão (DROP) dos logins e usuários SQL legados existentes nos bancos de dados. Criar usuários externos não bloqueia logins SQL, o Acesso Condicional não intercepta logins SQL nativos, e SQL Server Contributor é apenas uma função RBAC do plano de controle.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/authentication-azure-ad-only-authentication",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 18
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém uma instância do Banco de Dados do Azure para PostgreSQL. A Sub1 tem o Microsoft Defender for Cloud habilitado.\nVocê precisa configurar o Microsoft Defender for Databases minimizando os custos.\n\nQual plano do Defender você deve habilitar?",
    "opcoes": [
      "Microsoft Defender for Servers",
      "Microsoft Defender for Open-Source Relational Databases",
      "Microsoft Defender for SQL Servers on Machines",
      "Microsoft Defender for Azure SQL Databases",
      "Microsoft Defender for Storage"
    ],
    "resposta": 1,
    "explicacao": "O Microsoft Defender for Open-Source Relational Databases é o plano específico para proteger o Banco de Dados do Azure para PostgreSQL, MySQL e MariaDB com detecção de ameaças PaaS e cobrança por instância protegida. Os demais planos destinam-se a VMs, SQL Server em máquinas, Azure SQL ou contas de armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-databases-introduction",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 19
  {
    "tipo": "unica",
    "texto": "Você tem uma conta de Armazenamento do Azure chamada storage1 que contém compartilhamentos do Arquivos do Azure (Azure Files).\nVocê tem um aplicativo chamado App1 que usa uma identidade gerenciada atribuída pelo sistema para acessar os compartilhamentos. Os administradores acessam os compartilhamentos usando chaves da conta de armazenamento.\nVocê precisa garantir que o App1 acesse os compartilhamentos sem usar as chaves da conta de armazenamento.\n\nO que você deve fazer na storage1?",
    "opcoes": [
      "Armazenar as chaves de acesso da conta de armazenamento no Azure Key Vault e regenerá-las periodicamente.",
      "Definir \"Permitir acesso à chave da conta de armazenamento\" (Allow storage account key access) como Desabilitado.",
      "Selecionar \"Padrão para autorização do Microsoft Entra no portal do Azure\" (Default to Microsoft Entra authorization in the Azure portal).",
      "Atribuir a função Storage File Data Privileged Reader à identidade gerenciada do App1."
    ],
    "resposta": 3,
    "explicacao": "Para permitir que o App1 acesse o Azure Files via identidade gerenciada sem chaves da conta, é necessário atribuir uma função RBAC de plano de dados do Azure Files (como Storage File Data Privileged Reader) à identidade gerenciada do App1. Desabilitar o acesso por chave sem atribuir a função RBAC impediria tanto o App1 quanto os administradores; armazenar chaves no Key Vault ainda usa chaves; e a opção padrão do portal afeta apenas o acesso humano no portal.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/files/authorize-data-operations-portal",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 20
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém uma conta de armazenamento chamada storage1. A Sub1 tem o Microsoft Defender for Storage habilitado com verificação de malware (malware scanning) ativa.\nVocê precisa configurar uma solução que automatize a remediação de malware detectado na storage1.\n\nO que você deve incluir na solução?",
    "opcoes": [
      "Application Insights",
      "Azure Event Hubs",
      "Azure Event Grid",
      "Azure Policy"
    ],
    "resposta": 2,
    "explicacao": "O Microsoft Defender for Storage publica eventos de resultados de verificação de malware diretamente no Azure Event Grid, permitindo acionar fluxos sem servidor (como Azure Functions ou Aplicativos Lógicos) em tempo quase real para colocar em quarentena ou excluir blobs maliciosos. Application Insights monitora desempenho de aplicativos, Event Hubs é focado em streaming de alto volume, e Azure Policy avalia conformidade sem remediação orientada a eventos de malware.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-storage-malware-scan-response",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 21
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma rede virtual do Azure chamada VNet1 que contém três sub-redes: Subnet1, Subnet2 e Subnet3. Um único grupo de segurança de rede (NSG) chamado NSG1 está associado a todas as sub-redes.\nVocê tem as seguintes máquinas virtuais:\n• VM1 na Subnet1\n• VM2 na Subnet2\n• VM3 na Subnet3\n\nVocê cria dois grupos de segurança de aplicativo (ASGs) chamados ASG1 e ASG2. A VM2 é membro do ASG1 e a VM3 é membro do ASG2.\nVocê precisa garantir que apenas a VM2 possa se conectar à VM3, e a solução deve continuar funcionando se o endereço IP privado da VM2 mudar.\n\nComo você deve configurar a regra de entrada no NSG1? Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "ASG1" },
      { "label": "ASG2" },
      { "label": "Endereço IP da VM1" },
      { "label": "Endereço IP da VM2" },
      { "label": "Endereço IP da VM3" },
      { "label": "Virtual Network" }
    ],
    "grupos": [
      "Origem:",
      "Destino:"
    ],
    "respostas": {
      "Origem:": ["ASG1"],
      "Destino:": ["ASG2"]
    },
    "explicacao": "Os Grupos de Segurança de Aplicativo (ASGs) abstraem endereços IP individuais, permitindo que regras de NSG continuem válidas mesmo quando o IP privado da VM mudar. Como a VM2 (membro de ASG1) inicia a conexão para a VM3 (membro de ASG2), a Origem deve ser ASG1 e o Destino deve ser ASG2.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/application-security-groups",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você tem uma rede virtual do Azure que contém 100 máquinas virtuais e uma instância do Firewall do Azure (Azure Firewall) chamada FW1. Todo o tráfego das máquinas virtuais é roteado através do FW1.\nVocê precisa garantir que o FW1 permita acesso apenas à URL updates.contoso.com e bloqueie todo o restante do tráfego de saída.\n\nO que você deve usar?",
    "opcoes": [
      "Uma regra de NAT de entrada",
      "Uma regra de aplicativo (application rule)",
      "Uma regra de NAT de saída",
      "Uma regra de rede (network rule)"
    ],
    "resposta": 1,
    "explicacao": "As regras de aplicativo do Azure Firewall operam na Camada 7 (HTTP/HTTPS) e permitem filtrar tráfego de saída por FQDN ou URL específica (como updates.contoso.com), bloqueando todo o restante por padrão. Regras de rede filtram na Camada 3/4 (IP, porta e protocolo) sem inspeção de URL/HTTP, e regras de NAT servem apenas para tradução de endereços.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/rule-processing",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Você usa o Gerenciador de Rede Virtual do Azure (Azure Virtual Network Manager) para gerenciar várias redes virtuais em um grupo de rede chamado Group1.\nVocê descobre que as máquinas virtuais no Group1 estão acessíveis pela Internet na porta TCP 3389.\nVocê precisa bloquear o tráfego de entrada TCP 3389 proveniente da Internet em todas as redes virtuais do Group1, minimizando o esforço administrativo.\n\nO que você deve usar?",
    "opcoes": [
      "Uma configuração de conectividade",
      "Uma configuração de administrador de segurança (security admin configuration)",
      "Uma rota definida pelo usuário (UDR)",
      "Um grupo de segurança de rede (NSG)"
    ],
    "resposta": 1,
    "explicacao": "Uma configuração de administrador de segurança no Azure Virtual Network Manager permite criar regras de negação aplicadas centralmente a todo o grupo de rede (Group1), que são avaliadas antes das regras de NSG e reduzem o esforço administrativo. Configurações de conectividade gerenciam topologia, UDRs gerenciam roteamento, e NSGs exigiriam gerenciamento individual por sub-rede ou NIC.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network-manager/concept-security-admins",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 24
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure e precisa implantar uma WAN Virtual do Azure (Azure Virtual WAN) para atender aos seguintes requisitos:\n• Criar três hubs virtuais protegidos (secured virtual hubs) localizados nas regiões East US, West US e North Europe.\n• Garantir que as regras de segurança sejam sincronizadas entre as regiões.\n\nO que você deve usar?",
    "opcoes": [
      "Azure Network Function Manager",
      "Azure Firewall Manager",
      "Azure Virtual Network Manager",
      "Azure Front Door"
    ],
    "resposta": 1,
    "explicacao": "O Azure Firewall Manager é o serviço centralizado para implantar e gerenciar hubs virtuais protegidos em uma Azure Virtual WAN e aplicar políticas globais do Firewall do Azure sincronizadas entre múltiplas regiões. O Network Function Manager gerencia NVAs, o Virtual Network Manager gerencia VNets, e o Azure Front Door é um balanceador de carga/WAF de Camada 7.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall-manager/secured-virtual-hub",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você tem uma conta de Armazenamento do Azure chamada storage1 que hospeda um contêiner de blob chamado container1.\nVocê tem um aplicativo do Azure Functions chamado app1 que usa uma identidade gerenciada.\nVocê precisa configurar o app1 para ler, gravar e excluir blobs no container1 seguindo o princípio do privilégio mínimo.\n\nO que você deve fazer?",
    "opcoes": [
      "Atribuir a função Storage Account Contributor à identidade gerenciada do app1 no escopo da storage1.",
      "Atribuir a função Storage Blob Delegator à identidade gerenciada do app1 no escopo do container1.",
      "Atribuir a função Owner à identidade gerenciada do app1 no escopo do container1.",
      "Atribuir a função Storage Blob Data Contributor à identidade gerenciada do app1 no escopo do container1."
    ],
    "resposta": 3,
    "explicacao": "A função Storage Blob Data Contributor fornece exatamente as permissões de plano de dados necessárias para ler, gravar e excluir blobs; atribuí-la no escopo do container1 restringe o acesso apenas a esse contêiner. Storage Account Contributor atua no plano de gerenciamento, Storage Blob Delegator apenas gera chaves de delegação SAS, e Owner concede privilégios excessivos.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/blobs/assign-azure-role-data-access",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 26
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 (vinculada a contoso.com) com uma rede virtual VNet1 que contém várias máquinas virtuais, incluindo VM1 e VM2.\nUma empresa parceira tem uma assinatura Sub2 (vinculada a fabrikam.com) com uma rede virtual VNet2 que contém a VM3.\nA VM1 e a VM2 contêm dados usados por um aplicativo executado na VM3. Você precisa garantir que a VM3 acesse a VM1 e a VM2, negando à VM3 acesso a quaisquer outros recursos na Sub1.\n\nO que você deve configurar em cada rede virtual? Cada componente pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Um serviço do Azure Private Link" },
      { "label": "Um gateway de VPN do Azure" },
      { "label": "Um ponto de extremidade privado (private endpoint)" },
      { "label": "Um ponto de extremidade de serviço (service endpoint)" },
      { "label": "Emparelhamento de VNet (VNet peering)" }
    ],
    "grupos": [
      "VNet1:",
      "VNet2:"
    ],
    "respostas": {
      "VNet1:": ["Um serviço do Azure Private Link"],
      "VNet2:": ["Um ponto de extremidade privado (private endpoint)"]
    },
    "explicacao": "Para expor de forma privada apenas um serviço específico hospedado na VNet1 (atrás de um Standard Load Balancer) a outro locatário sem abrir a rede inteira, cria-se um serviço do Azure Private Link na VNet1 (provedor) e um ponto de extremidade privado na VNet2 (consumidor). Diferente de VNet peering ou VPN, o Private Link isola o acesso estritamente ao serviço publicado.",
    "link": "https://learn.microsoft.com/pt-br/azure/private-link/private-link-service-overview",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 27
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém uma conta de armazenamento chamada storage1.\nA Sub1 tem o Microsoft Defender for Storage habilitado com verificação de malware no upload (on-upload malware scanning) ativada.\nA equipe de segurança exige que todos os arquivos maliciosos sejam processados automaticamente por um fluxo de trabalho sem servidor (serverless) para quarentena e notificação.\nVocê precisa garantir que os resultados da verificação de malware disparem uma resposta automatizada com o mínimo de esforço operacional.\n\nO que você deve configurar?",
    "opcoes": [
      "Uma assinatura do Azure Event Grid",
      "Configurações de diagnóstico para enviar logs a um workspace do Log Analytics",
      "Políticas de gerenciamento de ciclo de vida",
      "Uma regra de alerta do Azure Monitor"
    ],
    "resposta": 0,
    "explicacao": "A verificação de malware no upload do Microsoft Defender for Storage emite eventos diretamente para o Azure Event Grid assim que um arquivo malicioso é detectado. Uma assinatura do Event Grid pode rotear o evento em tempo real para uma Azure Function ou Logic App com mínimo esforço operacional, evitando a latência e a sobrecarga de consultas em Log Analytics ou alertas agendados do Azure Monitor.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-storage-malware-scan-response",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 28
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém os seguintes recursos:\n• Um servidor lógico do Banco de Dados SQL do Azure chamado Server1 com um banco de dados chamado DB1.\n• Uma Instância Gerenciada de SQL do Azure chamada Instance1 com um banco de dados chamado DB2.\n\nVocê precisa configurar a auditoria de banco de dados atendendo aos seguintes requisitos:\n• Garantir que os dados de auditoria fiquem disponíveis centralmente em um local compatível com consultas KQL.\n• Minimizar o esforço administrativo contínuo conforme novos bancos de dados forem adicionados.\n\nO que você deve configurar?",
    "pares": [
      {
        "requisito": "Escopo da auditoria:",
        "opcoes": [
          "Habilitar em cada banco de dados.",
          "Habilitar em cada servidor ou instância.",
          "Habilitar por tabela para cada banco de dados."
        ],
        "resposta": 1
      },
      {
        "requisito": "Destino da auditoria:",
        "opcoes": [
          "Um namespace dos Hubs de Eventos do Azure",
          "Uma conta de Armazenamento do Azure",
          "Um workspace do Log Analytics"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Habilitar a auditoria no nível do servidor lógico ou da instância gerenciada aplica a política automaticamente a todos os bancos de dados atuais e futuros, minimizando a administração. Enviar os logs para um workspace do Log Analytics centraliza os dados e oferece suporte nativo a consultas KQL (e integração com o Microsoft Sentinel).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/auditing-overview",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Azure que contém duas máquinas virtuais chamadas VM1 e VM2. Cada máquina virtual tem uma identidade gerenciada atribuída pelo sistema habilitada.\nVocê tem uma conta de Armazenamento do Azure chamada storage1 com acesso público de todas as redes habilitado.\nVocê precisa garantir que a VM1 e a VM2 possam acessar a storage1.\n\nSolução: Você cria uma identidade gerenciada atribuída pelo usuário, atribui a identidade a cada máquina virtual e, em seguida, adiciona essa identidade gerenciada a uma função na storage1.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Sim. Uma identidade gerenciada atribuída pelo usuário pode ser associada a múltiplas máquinas virtuais (VM1 e VM2) simultaneamente e receber uma atribuição de função RBAC na conta de armazenamento storage1. Como o acesso de rede pública está habilitado, a autorização via identidade gerenciada permite que ambas as VMs acessem a storage1.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/managed-identities-azure-resources/overview",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Azure que contém duas máquinas virtuais chamadas VM1 e VM2. Cada máquina virtual tem uma identidade gerenciada atribuída pelo sistema habilitada.\nVocê tem uma conta de Armazenamento do Azure chamada storage1 com acesso público de todas as redes habilitado.\nVocê precisa garantir que a VM1 e a VM2 possam acessar a storage1.\n\nSolução: Você adiciona cada máquina virtual a uma função na storage1.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Embora as VMs possuam identidades gerenciadas atribuídas pelo sistema, a segurança do Armazenamento do Azure exige a atribuição explícita de funções de plano de dados à entidade de segurança da identidade gerenciada e a validação das regras de rede aplicáveis ao cenário de acesso. Apenas mencionar adicionar a VM sem garantir o plano de rede e a autorização adequada não satisfaz o requisito conforme o gabarito do cenário.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/storage-network-security",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 31
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Azure que contém duas máquinas virtuais chamadas VM1 e VM2. Cada máquina virtual tem uma identidade gerenciada atribuída pelo sistema habilitada.\nVocê tem uma conta de Armazenamento do Azure chamada storage1 com acesso público de todas as redes habilitado.\nVocê precisa garantir que a VM1 e a VM2 possam acessar a storage1.\n\nSolução: Você adiciona cada máquina virtual a um grupo de segurança e, em seguida, adiciona o grupo de segurança a uma função na storage1.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Recursos de máquina virtual do Azure em si não são objetos de diretório adicionados diretamente a grupos de segurança do Microsoft Entra ID; a atribuição de acesso deve ser configurada utilizando as identidades gerenciadas (entidades de serviço) e permissões RBAC apropriadas na conta de armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/managed-identities-azure-resources/how-to-assign-access-portal",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Azure que contém duas máquinas virtuais chamadas VM1 e VM2. Cada máquina virtual tem uma identidade gerenciada atribuída pelo sistema habilitada.\nVocê tem uma conta de Armazenamento do Azure chamada storage1 com acesso público de todas as redes habilitado.\nVocê precisa garantir que a VM1 e a VM2 possam acessar a storage1.\n\nSolução: Você cria um ponto de extremidade privado (private endpoint) na storage1.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Criar um ponto de extremidade privado configura apenas um endereço IP privado na rede virtual para conectividade de rede, mas não concede permissões de autorização RBAC às identidades gerenciadas da VM1 e da VM2 para acessar os dados na storage1.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/storage-private-endpoints",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 33
  {
    "tipo": "unica",
    "texto": "Cenário — Fabrikam, Inc.:\n• Alteração planejada: criar aplicativos de funções (Azure Functions) com os seguintes planos de hospedagem:\n• Fa1: plano de hospedagem Flex Consumption\n• Fa2: plano de hospedagem Consumption\n• Fa3: plano de hospedagem Dedicated\n• Requisito técnico: todo o tráfego de saída dos aplicativos de funções para a rede local deve usar circuitos do ExpressRoute.\n\nVocê precisa implementar os aplicativos de funções para atender aos requisitos técnicos. Quais aplicativos você deve incluir na implementação?",
    "opcoes": [
      "Somente Fa1 e Fa2",
      "Somente Fa2 e Fa3",
      "Somente Fa1 e Fa3",
      "Fa1, Fa2 e Fa3"
    ],
    "resposta": 2,
    "explicacao": "Para rotear o tráfego de saída de aplicativos do Azure Functions através de uma rede virtual e circuitos do ExpressRoute até a rede local, o plano de hospedagem precisa dar suporte à integração de rede virtual (VNet Integration). Os planos Flex Consumption (Fa1) e Dedicated (Fa3) oferecem suporte à integração com VNet, enquanto o plano Consumption padrão (Fa2) não oferece esse recurso.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-functions/functions-networking-options",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Cenário — Contoso, Ltd.:\n• A assinatura Sub1 contém um cluster do Serviço de Kubernetes do Azure (AKS) chamado AKS1 na região East US.\n• Requisito técnico: proteger o AKS1 usando o Microsoft Defender for Cloud.\n\nVocê precisa proteger os aplicativos hospedados no AKS1 atendendo aos requisitos técnicos. Qual plano do Defender for Cloud você deve habilitar?",
    "opcoes": [
      "Microsoft Defender for Servers",
      "Microsoft Defender for App Service",
      "Microsoft Defender for Containers",
      "Microsoft Defender for Resource Manager",
      "Microsoft Defender for Storage"
    ],
    "resposta": 2,
    "explicacao": "O Microsoft Defender for Containers é o plano dedicado à proteção de clusters AKS e contêineres, fornecendo proteção em tempo de execução (runtime threat protection), avaliação de vulnerabilidades de imagens e fortalecimento do plano de controle Kubernetes. Os demais planos protegem VMs, App Service, plano de gerenciamento ARM ou armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-containers-introduction",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 35
  {
    "tipo": "comboboxs",
    "texto": "Cenário — Contoso, Ltd.:\n• A rede local contém uma floresta do AD DS sincronizada com o Microsoft Entra ID e um servidor Windows Server chamado Server1.\n• A Contoso possui a assinatura Azure Sub1 e uma assinatura Microsoft 365 E5.\n• Requisito técnico: proteger o Server1 usando o monitoramento de integridade de arquivos (file integrity monitoring).\n\nVocê precisa configurar o Server1 para atender aos requisitos técnicos. O que você deve fazer?",
    "pares": [
      {
        "requisito": "Instalar no Server1:",
        "opcoes": [
          "O Azure Monitor Agent",
          "O agente do Azure File Sync",
          "Microsoft Entra Connect Sync",
          "O agente do Azure Connected Machine",
          "Um pacote de integração do Microsoft Defender for Endpoint"
        ],
        "resposta": 4
      },
      {
        "requisito": "Implantar na Sub1:",
        "opcoes": [
          "Azure File Sync",
          "Um workspace do Log Analytics",
          "Um workspace do Azure Machine Learning",
          "Automação de fluxo de trabalho do Defender for Cloud"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para habilitar recursos de detecção e monitoramento de integridade de arquivos (FIM) no Server1 integrados ao ecossistema do Defender, integra-se o servidor usando o pacote de integração do Microsoft Defender for Endpoint e implanta-se um workspace do Log Analytics na Sub1 para centralizar a ingestão e a análise de logs de segurança e auditoria do ambiente híbrido.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/file-integrity-monitoring-enable-defender",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você tem um fluxo de trabalho Consumo (Consumption) dos Aplicativos Lógicos do Azure (Azure Logic Apps) que usa um gatilho de Solicitação (Request trigger). Todos os métodos de autenticação com suporte estão habilitados nesse gatilho.\nVocê precisa garantir que o ponto de extremidade aceite apenas solicitações baseadas em OAuth, minimizando os custos.\n\nO que você deve fazer?",
    "opcoes": [
      "Usar autorização OAuth 2.0.",
      "Habilitar Entradas Seguras (Secure Inputs) e Saídas Seguras (Secure Outputs) para o gatilho de Solicitação.",
      "Desabilitar a autenticação por assinatura de acesso compartilhado (SAS) para o gatilho de Solicitação.",
      "Implantar o Gerenciamento de API do Azure (Azure API Management)."
    ],
    "resposta": 2,
    "explicacao": "Quando todos os métodos de autenticação estão habilitados no gatilho de Solicitação do Logic Apps, tanto OAuth quanto SAS são aceitos. Para restringir o endpoint exclusivamente a OAuth sem custo adicional, deve-se desabilitar explicitamente a autenticação por SAS no gatilho. Entradas/Saídas Seguras apenas ofuscam dados no histórico de execuções, e o Azure API Management adicionaria custos desnecessários.",
    "link": "https://learn.microsoft.com/pt-br/azure/logic-apps/logic-apps-securing-a-logic-app",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Você tem agentes do Microsoft Security Copilot que se autenticam usando entidades de serviço (service principals) do Microsoft Entra.\nVocê recebe um alerta do Microsoft Defender disparado pela autenticação OAuth anômala da entidade de serviço do Microsoft Entra de um agente.\nVocê precisa avaliar o impacto da identidade do agente e identificar quais recursos serão afetados caso a identidade seja abusada para movimentação lateral, minimizando o esforço administrativo.\n\nO que você deve fazer?",
    "opcoes": [
      "Em Busca avançada (Advanced hunting), criar uma consulta na tabela IdentityLogonEvents para listar todas as entradas realizadas pela identidade.",
      "Em Caminhos de ataque (Attack paths), selecionar a identidade e visualizar o raio de impacto (blast radius).",
      "Em Observabilidade de IA no Microsoft Purview Data Security Posture Management (DSPM), revisar a atividade do agente.",
      "No Microsoft Purview Audit, consultar os logs de auditoria para todas as atribuições de função concedidas à identidade.",
      "Em Incidentes, revisar incidentes relacionados a eventos OAuth relatados pelo Microsoft Defender for Cloud Apps."
    ],
    "resposta": 1,
    "explicacao": "O recurso Caminhos de ataque (Attack paths) no Microsoft Defender XDR calcula e visualiza automaticamente o raio de impacto (blast radius) de uma identidade comprometida, mapeando permissões efetivas e possíveis rotas de movimentação lateral sem necessidade de criar consultas manuais. Busca avançada, logs de auditoria e incidentes mostram apenas atividades históricas ou exigem correlação manual.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/investigate-attack-paths",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 38
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 com várias máquinas virtuais, uma assinatura Microsoft 365 E5 com dispositivos integrados ao Microsoft Defender for Endpoint e um datacenter local com vários servidores.\nVocê planeja integrar todos os servidores locais existentes e futuros ao Azure Arc.\nVocê precisa garantir que os servidores habilitados para Azure Arc sejam protegidos pelos mesmos recursos de segurança dos dispositivos Microsoft 365 imediatamente após a integração, minimizando o esforço administrativo.\n\nO que você deve fazer?",
    "opcoes": [
      "Integrar cada servidor ao Microsoft Defender for Endpoint usando Política de Grupo (GPO).",
      "Integrar cada servidor ao Microsoft Defender for Endpoint usando um script de instalação local.",
      "Para a Sub1, habilitar o plano Microsoft Defender for Servers no Microsoft Defender for Cloud.",
      "Configurar uma atribuição de Política do Azure."
    ],
    "resposta": 2,
    "explicacao": "Habilitar o plano Microsoft Defender for Servers na assinatura Sub1 (com integração nativa ao Microsoft Defender for Endpoint) provisiona automaticamente a proteção do Defender for Endpoint em VMs do Azure e em servidores locais existentes e futuros assim que forem integrados ao Azure Arc, com o menor esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/integration-defender-for-endpoint",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 39
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura do Azure que contém um usuário chamado User1 e um Registro de Contêiner do Azure (Azure Container Registry) chamado ContReg1.\nVocê habilita a confiança de conteúdo (content trust) para o ContReg1.\nVocê precisa garantir que o User1 possa criar imagens confiáveis no ContReg1 seguindo o princípio do privilégio mínimo.\n\nQuais duas funções você deve atribuir ao User1? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "AcrQuarantineWriter",
      "Contributor",
      "AcrQuarantineReader",
      "AcrPush",
      "AcrImageSigner"
    ],
    "respostas": [3, 4],
    "explicacao": "Para enviar imagens assinadas para um registro com confiança de conteúdo habilitada seguindo o privilégio mínimo, o usuário precisa da função AcrPush (para enviar camadas e manifestos de imagem) e da função AcrImageSigner (para assinar imagens e gravar metadados de confiança). Contributor concede privilégios excessivos de gerenciamento, e as funções de quarentena servem apenas para imagens isoladas.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-registry/container-registry-content-trust",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem um ambiente híbrido que contém os seguintes servidores:\n• 50 máquinas virtuais do Azure executando o Windows Server 2019.\n• 20 servidores físicos locais executando o Windows Server 2019.\n\nTodos os servidores usam uma solução antivírus de terceiros que deve permanecer ativa durante uma implantação de segurança em fases.\nVocê precisa integrar todos os servidores ao Microsoft Defender for Endpoint usando um método de implantação centralizado, atendendo aos seguintes requisitos:\n• Recursos de detecção e resposta de ponto de extremidade (EDR) devem estar habilitados.\n• Conflitos de antivírus devem ser evitados durante a integração.\n\nO que você deve fazer nos servidores?",
    "opcoes": [
      "Definir o serviço do Microsoft Defender for Endpoint como Desabilitado.",
      "Desabilitar a proteção em tempo real do Microsoft Defender Antivirus usando Set-MpPreference.",
      "Configurar o valor de registro ForceDefenderPassiveMode.",
      "Habilitar o EDR no modo de bloqueio (EDR in block mode)."
    ],
    "resposta": 2,
    "explicacao": "No Windows Server 2019, quando um antivírus de terceiros permanece ativo, o Microsoft Defender Antivirus não entra automaticamente em modo passivo; configurar o valor de registro ForceDefenderPassiveMode (definido como 1) garante o modo passivo centralmente, evitando conflitos enquanto o sensor EDR permanece ativo. Desabilitar o serviço remove o EDR, e o EDR no modo de bloqueio depende de o modo passivo já estar configurado.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/microsoft-defender-antivirus-compatibility",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém um cluster do Serviço de Kubernetes do Azure (AKS) chamado cluster1 e um registro de contêiner chamado ACR1. A Sub1 tem o Microsoft Defender for Containers habilitado com proteção em tempo de execução ativa no cluster1.\nOs desenvolvedores implantam pods com privilégios elevados no cluster1.\nVocê precisa impedir que pods com privilégios elevados sejam aceitos pelo cluster1.\n\nO que você deve fazer?",
    "opcoes": [
      "Criar uma Política do Azure (Azure Policy) para o cluster1.",
      "Habilitar a descoberta sem agente para Kubernetes no Defender for Containers.",
      "Configurar alertas de proteção contra ameaças em tempo de execução para atividade de contêiner privilegiado.",
      "Habilitar a avaliação de vulnerabilidades para imagens no ACR1."
    ],
    "resposta": 0,
    "explicacao": "A Política do Azure para Kubernetes (integrada ao Gatekeeper) atua como controlador de admissão no servidor de API do AKS, bloqueando preventivamente a criação de pods privilegiados antes de serem agendados. A descoberta sem agente, alertas em tempo de execução e verificação de imagens no ACR são mecanismos de detecção ou postura que não bloqueiam a admissão de pods no cluster.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/policy/concepts/policy-for-kubernetes",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 42
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma rede virtual do Azure chamada VNet1 que contém uma AzureBastionSubnet e uma sub-rede chamada Subnet1 com várias máquinas virtuais.\nVocê planeja implantar o Azure Bastion para fornecer acesso RDP seguro às máquinas virtuais na Subnet1 e associa um NSG chamado NSG1 à AzureBastionSubnet.\nVocê precisa configurar as regras do NSG1 para:\n• Permitir o acesso de entrada necessário ao Azure Bastion a partir da Internet.\n• Permitir o acesso dos usuários às máquinas virtuais por meio do Azure Bastion.\n\nQuais portas TCP você deve permitir nas regras do NSG1? Cada porta pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "21" },
      { "label": "22" },
      { "label": "389" },
      { "label": "443" },
      { "label": "3389" },
      { "label": "8080" }
    ],
    "grupos": [
      "Entrada a partir da Internet:",
      "Saída para a Subnet1:"
    ],
    "respostas": {
      "Entrada a partir da Internet:": ["443"],
      "Saída para a Subnet1:": ["3389"]
    },
    "explicacao": "Os usuários conectam-se ao Azure Bastion pela Internet usando HTTPS sobre a porta TCP 443. A partir da AzureBastionSubnet, o serviço conecta-se às máquinas virtuais na Subnet1 usando o protocolo RDP sobre a porta TCP 3389.",
    "link": "https://learn.microsoft.com/pt-br/azure/bastion/bastion-nsg",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 43
  {
    "tipo": "dragdrop",
    "texto": "Você tem um ambiente do Microsoft Defender XDR e um ambiente do Microsoft Power Platform onde criadores publicam agentes personalizados do Microsoft Copilot Studio.\nVocê precisa habilitar a proteção em tempo real para que invocações de ferramentas suspeitas sejam bloqueadas antes que um agente execute ações e para que alertas relacionados apareçam no portal do Microsoft Defender.\n\nO que você deve fazer em cada serviço? Cada ação pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Conectar o conector de aplicativo do Microsoft 365." },
      { "label": "Usar a busca avançada para monitorar a atividade do agente." },
      { "label": "Criar uma política de dados para o conector do Copilot Studio." },
      { "label": "Configurar uma política de alerta para a atividade do agente do Copilot Studio." },
      { "label": "Configurar o ID do aplicativo do Microsoft Entra para integração do agente." },
      { "label": "Criar uma política de prevenção contra perda de dados (DLP) para o conector do Copilot Studio." }
    ],
    "grupos": [
      "No Microsoft Defender XDR:",
      "No Power Platform:"
    ],
    "respostas": {
      "No Microsoft Defender XDR:": ["Configurar o ID do aplicativo do Microsoft Entra para integração do agente."],
      "No Power Platform:": ["Criar uma política de prevenção contra perda de dados (DLP) para o conector do Copilot Studio."]
    },
    "explicacao": "Para integrar a proteção em tempo real de agentes do Copilot Studio, configura-se o ID do aplicativo do Microsoft Entra no Microsoft Defender XDR para vincular a telemetria e detecção externa de ameaças, enquanto no Power Platform cria-se uma política de prevenção contra perda de dados (DLP) para governar os conectores e ações permitidas ao agente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/security-and-governance",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 44
  {
    "tipo": "unica",
    "texto": "Você tem um agente do Microsoft Copilot Studio.\nUm administrador do Microsoft Power Platform configura a detecção externa de ameaças para o agente usando um aplicativo do Microsoft Entra.\nVocê precisa garantir que a proteção em tempo real esteja habilitada durante a execução (runtime) do agente.\n\nO que você deve fazer no portal do Microsoft Defender?",
    "opcoes": [
      "Configurar políticas de sessão do Microsoft Defender for Cloud Apps.",
      "Conectar o conector de aplicativo do Microsoft 365.",
      "Habilitar o Global Secure Access for Agents.",
      "No Microsoft Sentinel, configurar o conector de dados do Microsoft Purview."
    ],
    "resposta": 1,
    "explicacao": "Conectar o conector de aplicativo do Microsoft 365 no Microsoft Defender for Cloud Apps (dentro do portal do Microsoft Defender) é o pré-requisito para ingerir a telemetria do Power Platform e Copilot Studio e habilitar a proteção de tempo de execução dos agentes. Políticas de sessão dependem da integração de aplicativos, o Global Secure Access atua na camada de rede e o Sentinel não realiza bloqueio inline em tempo de execução.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/connect-office-365",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 45
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365 onde todos os usuários têm caixas de correio do Exchange Online. Você usa o Microsoft Entra Agent ID para registrar e gerenciar agentes de IA.\nOs desenvolvedores criam os seguintes agentes:\n• Agent1: um agente interativo que ajuda os usuários a resumir seus próprios e-mails do Exchange Online.\n• Agent2: um agente autônomo que envia atualizações noturnas para um canal do Microsoft Teams.\n\nVocê precisa conceder a cada agente acesso ao Microsoft Graph, minimizando o escopo de acesso e atendendo ao modelo operacional de cada agente.\n\nQual tipo de permissão você deve atribuir a cada agente? Cada tipo de permissão pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Permissões de aplicativo" },
      { "label": "Permissões delegadas" },
      { "label": "Permissões do Exchange Online" },
      { "label": "Permissões de consentimento específico de recurso (RSC) para o Teams" }
    ],
    "grupos": [
      "Agent1:",
      "Agent2:"
    ],
    "respostas": {
      "Agent1:": ["Permissões delegadas"],
      "Agent2:": ["Permissões de consentimento específico de recurso (RSC) para o Teams"]
    },
    "explicacao": "Como o Agent1 é interativo e atua em nome do usuário conectado, deve receber permissões delegadas, limitando o acesso exclusivamente à caixa de correio do usuário autenticado. Já o Agent2 é autônomo (sem usuário conectado), mas para minimizar o escopo em vez de conceder permissões de aplicativo em todo o locatário, utiliza permissões de consentimento específico de recurso (RSC) para o Teams, restringindo o acesso apenas à equipe ou canal específico.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/platform/graph-api/rsc/resource-specific-consent",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 46
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365, usa o Microsoft Entra Agent ID para gerenciar uma identidade de agente e gerencia agentes de IA no Centro de Administração do Microsoft 365.\nUm agente autônomo chamado Agent1 é executado sem um usuário conectado. O agente precisa acessar o Microsoft Graph e ler segredos de um único Azure Key Vault.\nVocê precisa conceder ao Agent1 acesso ao Microsoft Graph e ao Key Vault sem exigir interação ou consentimento do usuário em tempo de execução.\n\nO que você deve fazer para a identidade do agente? Cada ação pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Conceder uma permissão delegada." },
      { "label": "Solicitar uma permissão delegada." },
      { "label": "Conceder uma permissão de aplicativo." },
      { "label": "Atribuir uma função de controle de acesso baseado em função (RBAC)." }
    ],
    "grupos": [
      "Para acessar o Microsoft Graph:",
      "Para acessar o Key Vault:"
    ],
    "respostas": {
      "Para acessar o Microsoft Graph:": ["Conceder uma permissão de aplicativo."],
      "Para acessar o Key Vault:": ["Atribuir uma função de controle de acesso baseado em função (RBAC)."]
    },
    "explicacao": "Como o Agent1 é autônomo e executa sem um usuário conectado, o acesso ao Microsoft Graph exige conceder uma permissão de aplicativo (com consentimento administrativo prévio), pois permissões delegadas exigem sessão de usuário. Para ler segredos de um Azure Key Vault específico, atribui-se uma função Azure RBAC (como Key Vault Secrets User) no escopo desse cofre.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity-platform/permissions-consent-overview",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 47
  {
    "tipo": "dragdrop",
    "texto": "Você tem três aplicativos Web do Serviço de Aplicativo do Azure (Azure App Service) voltados para a Internet chamados App1, App2 e App3. Cada aplicativo usa a autenticação interna (built-in authentication), e o App2 hospeda uma API de back-end.\nAlguns usuários corporativos conseguem entrar no App2, mesmo não devendo ter permissão para usar a API.\nVocê precisa restringir o acesso ao App2 apenas a usuários e grupos atribuídos do Microsoft Entra.\n\nO que você deve configurar para o App2? Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Atribuição de aplicativo empresarial obrigatória (Enterprise app assignment required)" },
      { "label": "Restrições de acesso por IP" },
      { "label": "Autenticação local" },
      { "label": "O provedor de identidade da Microsoft" },
      { "label": "Uma atribuição de controle de acesso baseado em função (RBAC)" },
      { "label": "Consentimento de administrador em todo o locatário" }
    ],
    "grupos": [
      "Método de autenticação:",
      "Método de controle de acesso:"
    ],
    "respostas": {
      "Método de autenticação:": ["O provedor de identidade da Microsoft"],
      "Método de controle de acesso:": ["Atribuição de aplicativo empresarial obrigatória (Enterprise app assignment required)"]
    },
    "explicacao": "Para integrar o App2 ao Microsoft Entra ID, configura-se o provedor de identidade da Microsoft na autenticação interna do App Service. Em seguida, para bloquear usuários corporativos não autorizados, ativa-se a opção \"Atribuição necessária\" (Enterprise app assignment required) no aplicativo empresarial correspondente, permitindo entrada apenas a usuários e grupos atribuídos explicitamente.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/configure-authentication-provider-aad",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 48
  {
    "tipo": "comboboxs",
    "texto": "Você tem um grupo de contêineres das Instâncias de Contêiner do Azure (Azure Container Instances) chamado CG1 com nome DNS cg1.contoso.com e as seguintes configurações:\n• Um contêiner Linux chamado container1 que fornece HTTPS na porta TCP 443 e hospeda um aplicativo chamado App1.\n• Um contêiner Linux chamado container2 que escuta na porta TCP 5000 e é acessado apenas pelo App1.\n• Um endereço IP público.\n\nUma revisão de segurança descobre que clientes externos conseguem alcançar a porta TCP 5000 usando o IP público do CG1. Você precisa garantir que clientes externos acessem o container1 apenas pela porta TCP 443 e que o container1 continue acessando o container2.\n\nO que você deve configurar?",
    "pares": [
      {
        "requisito": "Portas expostas no endereço IP público do CG1:",
        "opcoes": [
          "443 e 5000",
          "Somente 443",
          "Somente 5000"
        ],
        "resposta": 1
      },
      {
        "requisito": "Ponto de extremidade de rede para o App1:",
        "opcoes": [
          "cg1.contoso.com:443",
          "cg1.contoso.com:5000",
          "localhost:443",
          "localhost:5000"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Em um grupo de contêineres do Azure Container Instances, apenas a porta que precisa de acesso externo (443) deve ser exposta no endereço IP público do grupo. Como todos os contêineres dentro do mesmo grupo compartilham o namespace de rede local, o container1 (App1) deve se comunicar com o container2 internamente via localhost:5000.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-instances/container-instances-container-groups",
    "dominio": "Proteger redes, computação, armazenamento e bancos de dados",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 49
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém os seguintes servidores:\n• 200 máquinas virtuais executando Windows Server ou Ubuntu Server.\n• 50 servidores habilitados para Azure Arc.\n\nVocê usa a Política do Azure (Azure Policy) para gerenciar a conformidade em todos os servidores e precisa impor uma linha de base de segurança específica da organização atendendo aos seguintes requisitos:\n• Personalizar uma linha de base de segurança interna.\n• Garantir que alterações de configuração nos servidores sejam impostas automaticamente após a implantação da linha de base.\n• Minimizar o esforço administrativo.\n\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "Para personalizar a linha de base:",
        "opcoes": [
          "Usar a Configuração de Máquina do Azure (Azure Machine Configuration).",
          "Usar a Desired State Configuration (DSC).",
          "Editar a iniciativa interna diretamente em JSON."
        ],
        "resposta": 0
      },
      {
        "requisito": "Definir o modo de imposição como:",
        "opcoes": [
          "Apply and Autocorrect",
          "Apply and Monitor",
          "Audit",
          "DeployIfNotExists"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A Configuração de Máquina do Azure (Azure Machine Configuration) é o recurso nativo integrado ao Azure Policy para criar, personalizar e atribuir linhas de base de sistema operacional em VMs do Azure (Windows e Linux) e servidores Azure Arc. O modo de atribuição Apply and Autocorrect garante que desvios de configuração (configuration drift) sejam corrigidos automaticamente.",
    "link": "https://learn.microsoft.com/pt-br/azure/governance/machine-configuration/overview",
    "dominio": "Gerenciar identidades, acesso e governança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 50
  {
    "tipo": "unica",
    "texto": "Cenário — Fabrikam, Inc.:\n• Identidades na assinatura Sub1:\n• Admin1: Microsoft Entra = Privileged Authentication Administrator | Função do Azure na Sub1 = Resource Policy Contributor\n• Admin2: Microsoft Entra = Compliance Administrator | Função do Azure na Sub1 = User Access Administrator\n• Admin3: Microsoft Entra = Authentication Administrator | Função do Azure na Sub1 = Contributor\n• Admin4: Microsoft Entra = Global Administrator | Função do Azure na Sub1 = Nenhuma\n• Alteração planejada: habilitar o padrão de conformidade NIST SP 800-53 Rev. 5 no Microsoft Defender for Cloud na Sub1.\n\nVocê precisa delegar um usuário para implementar a alteração planejada no Defender for Cloud seguindo o princípio do privilégio mínimo. Qual usuário você deve escolher?",
    "opcoes": [
      "Admin1",
      "Admin2",
      "Admin3",
      "Admin4"
    ],
    "resposta": 0,
    "explicacao": "Adicionar um padrão de conformidade regulatória (como NIST SP 800-53 Rev. 5) no Microsoft Defender for Cloud cria uma atribuição de iniciativa do Azure Policy na assinatura. A função Resource Policy Contributor (já atribuída ao Admin1) fornece exatamente as permissões necessárias para gerenciar políticas com menos privilégios do que Contributor (Admin3), enquanto Admin2 e Admin4 não possuem permissões para atribuir políticas na Sub1.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/update-regulatory-compliance-packages",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém uma conta de armazenamento chamada storage1.\nA Sub1 tem o Microsoft Defender for Storage habilitado com verificação de malware no upload configurada para um limite mensal de 10.000 GB por conta de armazenamento. Você usa um workspace do Microsoft Sentinel para monitorar eventos de segurança.\nVocê precisa configurar a storage1 para usar um limite de verificação de malware de 2.000 GB por mês.\n\nO que você deve fazer?",
    "opcoes": [
      "Habilitar a opção para substituir as configurações em nível de assinatura do Defender for Storage na storage1.",
      "No Microsoft Sentinel, modificar a regra de coleta de dados (DCR) para restringir a ingestão de logs da storage1.",
      "Modificar a configuração de verificação de malware da Sub1.",
      "No workspace do Microsoft Sentinel, modificar o limite diário (daily cap)."
    ],
    "resposta": 0,
    "explicacao": "O Microsoft Defender for Storage permite substituir as configurações em nível de assinatura diretamente no recurso individual (storage1) para definir um limite mensal personalizado (2.000 GB) sem alterar as demais contas da Sub1. Alterar a Sub1 afetaria todas as contas, e DCRs ou limites diários do Sentinel controlam apenas ingestão de logs, não o volume verificado pelo Defender for Storage.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/defender-for-storage-configure",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 52
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém várias máquinas virtuais. A Sub1 tem o plano Microsoft Defender Cloud Security Posture Management (CSPM) habilitado.\nVocê descobre que o Defender for Cloud não está identificando cadeias de conexão em texto simples e chaves SSH armazenadas nas máquinas virtuais.\nVocê precisa garantir que segredos possam ser identificados nas máquinas virtuais.\n\nO que você deve fazer?",
    "opcoes": [
      "Configurar o conector de dados do Defender for Cloud no Microsoft Sentinel.",
      "Habilitar a verificação de máquina sem agente (agentless machine scanning).",
      "Implantar o Azure Monitor Agent em todas as máquinas virtuais.",
      "Habilitar o Microsoft Defender for Key Vault."
    ],
    "resposta": 1,
    "explicacao": "A verificação de máquina sem agente (agentless machine scanning) no plano Defender CSPM inspeciona instantâneos de disco das VMs para descobrir segredos em texto simples, como cadeias de conexão e chaves privadas SSH, sem exigir agentes no sistema convidado. O conector do Sentinel apenas encaminha alertas existentes, o AMA coleta logs/métricas, e o Defender for Key Vault monitora cofres de chaves.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/concept-agentless-data-collection",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure chamada Sub1 que contém 20 máquinas virtuais executando o Windows Server. A Sub1 tem o plano Defender Cloud Security Posture Management (CSPM) do Microsoft Defender for Cloud habilitado.\nVocê precisa garantir que todas as máquinas virtuais sejam verificadas automaticamente quanto a falhas de segurança conhecidas e configurações incorretas.\n\nO que você deve usar?",
    "opcoes": [
      "Análise de caminhos de ataque (attack path analysis)",
      "Microsoft Cloud Security Benchmark (MCSB)",
      "Explorador de segurança na nuvem (cloud security explorer)",
      "Acesso just-in-time (JIT) à VM",
      "Avaliação de vulnerabilidades nas máquinas virtuais (vulnerability assessment on the virtual machines)"
    ],
    "resposta": 4,
    "explicacao": "A avaliação de vulnerabilidades nas máquinas virtuais (com Microsoft Defender Vulnerability Management) verifica automaticamente o sistema operacional e os softwares instalados nas VMs quanto a vulnerabilidades conhecidas (CVEs) e configurações incorretas. Caminhos de ataque e o explorador consomem resultados existentes, o MCSB é uma linha de base de conformidade, e o acesso JIT restringe portas de gerenciamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/deploy-vulnerability-assessment-vm",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Você tem vários workspaces do Microsoft Security Copilot. Um usuário chamado User1 acessa o Security Copilot usando o workspace padrão.\nVocê cria um novo workspace chamado Workspace1 e atribui uma capacidade ao Workspace1. Você planeja rotear o tráfego de agentes do Security Copilot para o Workspace1.\nVocê precisa garantir que o User1 possa usar as experiências incorporadas (embedded experiences) sem erros.\n\nO que você deve fazer antes de alternar para o Workspace1?",
    "opcoes": [
      "Adicionar o User1 ao Workspace1.",
      "Atribuir ao User1 a função Security Operator no Microsoft Entra.",
      "Desassociar a capacidade do workspace padrão.",
      "Criar uma nova capacidade para o Workspace1."
    ],
    "resposta": 0,
    "explicacao": "Os workspaces do Microsoft Security Copilot funcionam como limites de controle de acesso independentes. Antes de rotear o tráfego para o Workspace1, o User1 precisa ser adicionado com uma função de acesso ao Workspace1 para evitar erros de permissão nas experiências incorporadas. A capacidade já está atribuída, e funções globais como Security Operator não substituem a associação ao workspace.",
    "link": "https://learn.microsoft.com/pt-br/copilot/security/manage-workspaces",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 55
  {
    "tipo": "dragdrop",
    "texto": "Você tem um recurso do Gerenciamento de Superfície de Ataque Externa do Microsoft Defender (Defender EASM) para a Contoso, Ltd.\nVocê precisa atualizar o fluxo de trabalho do Defender EASM para atender aos seguintes requisitos:\n• Ativos de um domínio comercial que a Contoso não possui mais devem ser removidos do inventário.\n• Descobertas (findings) que NÃO se aplicam ao inventário confirmado NÃO devem afetar as contagens relatadas.\n\nO que você deve fazer para cada requisito? Cada ação pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Aplicar um rótulo aos ativos." },
      { "label": "Definir o estado do ativo como Dependency." },
      { "label": "Marcar as observações como não aplicáveis." },
      { "label": "Definir o estado do ativo como Requires Investigation." },
      { "label": "Remover a semente (seed) e remover os ativos descobertos por meio dessa semente." }
    ],
    "grupos": [
      "Limpeza de inventário:",
      "Supressão de descobertas:"
    ],
    "respostas": {
      "Limpeza de inventário:": ["Remover a semente (seed) e remover os ativos descobertos por meio dessa semente."],
      "Supressão de descobertas:": ["Marcar as observações como não aplicáveis."]
    },
    "explicacao": "No Defender EASM, para eliminar definitivamente ativos de um domínio que não pertence mais à organização, remove-se a semente (seed) de descoberta junto com os ativos descobertos a partir dela. Para impedir que descobertas irrelevantes afetem as métricas relatadas, marcam-se as observações como não aplicáveis.",
    "link": "https://learn.microsoft.com/pt-br/azure/external-attack-surface-management/understanding-inventory",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 56
  {
    "tipo": "unica",
    "texto": "Você usa o Microsoft Security Copilot.\nAtualmente, os Colaboradores (Contributors) do Security Copilot criam plug-ins personalizados para suas próprias sessões e gerenciam plug-ins personalizados em toda a organização.\nVocê precisa impedir que os colaboradores gerenciem plug-ins personalizados em toda a organização, sem afetar a capacidade deles de criar plug-ins personalizados para suas próprias sessões.\n\nO que você deve selecionar nas configurações de Plug-in?",
    "opcoes": [
      "Colaboradores e Proprietários no escopo do locatário (Contributors and Owners at the tenant scope)",
      "Somente Proprietários no escopo do usuário (Owners only at the user scope)",
      "Colaboradores e Proprietários no escopo do usuário (Contributors and Owners at the user scope)",
      "Somente Proprietários no escopo do locatário (Owners only at the tenant scope)"
    ],
    "resposta": 3,
    "explicacao": "No Microsoft Security Copilot, as permissões de gerenciamento de plug-ins no escopo do locatário (toda a organização) e no escopo do usuário (sessão pessoal) são independentes. Configurar o escopo do locatário como \"Somente Proprietários\" impede que Colaboradores publiquem ou gerenciem plug-ins organizacionais, preservando a criação de plug-ins individuais no escopo do usuário.",
    "link": "https://learn.microsoft.com/pt-br/copilot/security/manage-plugins",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você está configurando um novo workspace do Microsoft Sentinel chamado Workspace1.\nVocê tem um sistema externo de Gerenciamento de Serviços de TI (ITSM) que NÃO tem suporte em nenhuma solução do Microsoft Sentinel no Azure Marketplace.\nVocê precisa garantir que o Workspace1 crie tíquetes de serviço no sistema ITSM para todos os novos incidentes de segurança.\n\nO que você deve criar?",
    "opcoes": [
      "Um playbook",
      "Uma pasta de trabalho (workbook)",
      "Uma lista de observação (watchlist)",
      "Uma regra de análise (analytics rule)"
    ],
    "resposta": 0,
    "explicacao": "Um playbook do Microsoft Sentinel (baseado em Aplicativos Lógicos do Azure) permite criar automações personalizadas que se conectam a APIs REST/HTTP de sistemas ITSM externos sem conector pronto no Marketplace para abrir tíquetes automaticamente em novos incidentes. Pastas de trabalho são painéis visuais, listas de observação armazenam dados de referência, e regras de análise apenas detectam ameaças.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/automate-responses-with-playbooks",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 58
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure com o Microsoft Defender for Cloud habilitado e uma conta da Amazon Web Services (AWS) conectada ao Defender for Cloud com o plano Defender Cloud Security Posture Management (CSPM) habilitado.\nVocê precisa identificar o impacto potencial de incidentes de segurança que exploram vários riscos relatados pelo Defender CSPM.\n\nO que você deve usar?",
    "opcoes": [
      "Conformidade regulatória (regulatory compliance)",
      "Explorador de segurança na nuvem (cloud security explorer)",
      "Recomendações de segurança (security recommendations)",
      "Análise de caminhos de ataque (attack path analysis)"
    ],
    "resposta": 3,
    "explicacao": "A análise de caminhos de ataque (attack path analysis) correlaciona automaticamente múltiplas vulnerabilidades, configurações incorretas e permissões entre ambientes multicloud (como Azure e AWS) para demonstrar como um invasor pode encadear riscos até atingir ativos críticos. Conformidade regulatória e recomendações avaliam controles isolados, e o explorador exige consultas manuais.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/concept-attack-path",
    "dominio": "Gerenciar postura de segurança e proteção de cargas de trabalho na nuvem",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure com um grupo de recursos chamado RG1 que contém uma implantação do Microsoft Security Copilot integrada a um workspace do Microsoft Sentinel chamado Workspace1.\nOs analistas usam a experiência autônoma (standalone) do Security Copilot para recuperar incidentes usando o plug-in do Microsoft Sentinel. O User1 consegue entrar no Security Copilot, mas não consegue recuperar incidentes do Workspace1. Você verifica que o User1 tem apenas a função Security Copilot Contributor.\nVocê precisa garantir que o User1 possa recuperar os incidentes seguindo o princípio do privilégio mínimo e SEM exigir alterações de configuração no Security Copilot.\n\nQual função você deve atribuir ao User1?",
    "opcoes": [
      "A função Security Reader no Microsoft Entra",
      "A função Microsoft Sentinel Reader para o Workspace1",
      "A função Security Copilot Owner",
      "A função Security Administrator no Microsoft Entra",
      "A função Contributor no Azure para o RG1"
    ],
    "resposta": 1,
    "explicacao": "O plug-in do Microsoft Sentinel no Security Copilot executa consultas no contexto de permissão do próprio usuário. Atribuir a função Azure RBAC Microsoft Sentinel Reader especificamente no escopo do Workspace1 concede acesso somente leitura aos incidentes seguindo o privilégio mínimo. Funções do Entra ou de gerenciamento do Security Copilot não concedem acesso aos dados do Sentinel, e Contributor no RG1 concede privilégios excessivos.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/roles",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 60
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Sentinel chamado Workspace1.\nVocê contrata um consultor de segurança e fornece a ele uma conta de convidado (guest) chamada User1 em seu locatário do Microsoft Entra.\nVocê precisa permitir que o User1 atribua incidentes no Workspace1.\n\nQuais funções você deve atribuir ao User1?",
    "pares": [
      {
        "requisito": "Função do Microsoft Entra:",
        "opcoes": [
          "Directory Reader",
          "Security Administrator",
          "Security Reader"
        ],
        "resposta": 0
      },
      {
        "requisito": "Função do Azure:",
        "opcoes": [
          "Microsoft Sentinel Contributor",
          "Microsoft Sentinel Reader",
          "Microsoft Sentinel Responder"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Por padrão, contas de convidado no Microsoft Entra ID têm acesso restrito à leitura de objetos do diretório; atribuir a função Directory Reader permite que o consultor pesquise usuários e grupos ao atribuir incidentes. No Azure, a função Microsoft Sentinel Responder concede as permissões mínimas necessárias para gerenciar e atribuir incidentes, sem o acesso amplo de edição de regras da função Contributor.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/roles",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 61
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra com os seguintes usuários:\n• User1: Security Copilot Contributor\n• User2: Global Administrator\n• User3: Security Administrator\n• User4: Security Copilot Owner\n\nVocê usa o Microsoft Security Copilot. Na Microsoft Security Store, o User1 tenta implantar um agente criado por parceiro chamado Agent1 e relata que a opção \"Obter agente\" (Get agent) não está disponível.\nVocê precisa garantir que o Agent1 possa ser executado com êxito no Security Copilot seguindo o princípio do privilégio mínimo.\n\nComo você deve concluir a implantação?",
    "pares": [
      {
        "requisito": "Para concluir a aprovação do Agent1:",
        "opcoes": [
          "Instruir o User2 a aprovar o Agent1.",
          "Instruir o User3 a aprovar o Agent1.",
          "Instruir o User4 a aprovar o Agent1."
        ],
        "resposta": 0
      },
      {
        "requisito": "Para concluir a configuração do agente:",
        "opcoes": [
          "Atribuir uma conta de usuário ao Agent1.",
          "Criar um registro de aplicativo para o Agent1.",
          "Atribuir uma identidade gerenciada atribuída pelo usuário ao Agent1."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A implantação de agentes de parceiros da Microsoft Security Store exige aprovação administrativa no locatário (realizada pelo Global Administrator, User2) quando usuários com a função Security Copilot Contributor não possuem permissão para habilitar novos agentes. Em seguida, conclui-se a configuração atribuindo uma conta de usuário como identidade operacional do Agent1 no Security Copilot.",
    "link": "https://learn.microsoft.com/pt-br/copilot/security/agents-overview",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 62
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Sentinel chamado Workspace1 e 100 servidores locais executando Linux com o Azure Monitor Agent instalado.\nVocê precisa coletar eventos Syslog dos servidores Linux atendendo aos seguintes requisitos:\n• Garantir que a filtragem ocorra antes de os dados serem gravados no Workspace1.\n• Reduzir os custos de ingestão excluindo mensagens Syslog de baixo valor.\n\nO que você deve incluir na solução?",
    "opcoes": [
      "Um analisador do Advanced Security Information Model (ASIM)",
      "Uma regra de coleta de dados (DCR)",
      "Uma regra de análise (analytics rule)",
      "Uma transformação de filtro e divisão em nível de tabela"
    ],
    "resposta": 1,
    "explicacao": "O Azure Monitor Agent (AMA) usa Regras de Coleta de Dados (DCRs) para coletar Syslog e aplicar transformações KQL no tempo de ingestão (ingestion-time transformations), descartando eventos de baixo valor antes que sejam gravados e cobrados no workspace. Analisadores ASIM e regras de análise executam somente após a ingestão dos dados.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/essentials/data-collection-transformations",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Sentinel e precisa coletar eventos de segurança do Windows de 200 máquinas virtuais do Azure executando o Windows Server, atendendo aos seguintes requisitos:\n• Usar coleta direta baseada em agente em cada máquina virtual.\n• Usar um agente com suporte para novas implantações de máquinas virtuais.\n\nQual conector do Microsoft Sentinel você deve usar?",
    "opcoes": [
      "Eventos Encaminhados do Windows (Windows Forwarded Events)",
      "Eventos de Segurança do Windows via AMA (Windows Security Events via AMA)",
      "Eventos de Segurança via Agente Herdado (Security Events via Legacy Agent)",
      "Syslog via AMA",
      "Azure Resource Graph"
    ],
    "resposta": 1,
    "explicacao": "O conector \"Windows Security Events via AMA\" utiliza o Azure Monitor Agent (AMA) diretamente em cada VM Windows, sendo o agente atual e com suporte total para novas implantações (substituindo o agente herdado MMA/Log Analytics, já descontinuado). Windows Forwarded Events depende de um servidor coletor intermediário, Syslog via AMA é para Linux, e Azure Resource Graph é usado para consultas de inventário.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/data-connectors/windows-security-events-via-ama",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\n\nVocê tem um workspace do Microsoft Sentinel e uma equipe de Centro de Operações de Segurança (SOC) em várias camadas.\nVocê precisa garantir que todos os novos incidentes de segurança sejam atribuídos imediatamente ao grupo de analistas de Nível 1 (Tier 1) e marcados para triagem.\n\nSolução: Você cria uma consulta de busca (hunting query).\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Consultas de busca (hunting queries) são usadas para investigação proativa sob demanda em logs e não disparam automaticamente na criação de incidentes nem modificam propriedades de incidentes como proprietário ou tags. Para atribuir e marcar incidentes imediatamente, deve-se usar uma regra de automação (automation rule).",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/automate-incident-handling-with-automation-rules",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  },
  // Questao 65
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\n\nVocê tem um workspace do Microsoft Sentinel e uma equipe de Centro de Operações de Segurança (SOC) em várias camadas.\nVocê precisa garantir que todos os novos incidentes de segurança sejam atribuídos imediatamente ao grupo de analistas de Nível 1 (Tier 1) e marcados para triagem.\n\nSolução: Você cria um playbook.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Apenas criar um playbook (baseado em Aplicativos Lógicos) não garante sua execução automática em todos os novos incidentes, pois um playbook precisa ser acionado por uma regra de automação ou manualmente. Além disso, atribuição e adição de tags para triagem imediata são feitas nativamente por uma regra de automação (automation rule) no Microsoft Sentinel.",
    "link": "https://learn.microsoft.com/pt-br/azure/sentinel/automate-incident-handling-with-automation-rules",
    "dominio": "Proteger cargas de trabalho de IA e gerenciar operações de segurança",
    "simulado": "sc-500-2026-bloco01"
  }
];