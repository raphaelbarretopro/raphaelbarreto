export const questoes = [
  // Questao 01
  {
    "tipo": "dragdrop",
    "texto": "Você está investigando um incidente usando o Microsoft 365 Defender.\nVocê precisa criar uma consulta de investigação avançada (advanced hunting) para contar autenticações de entrada com falha em três dispositivos chamados CFOLaptop, CEOLaptop e COOLaptop.\nComo você deve completar a consulta, sabendo que existe o operador lógico \"and\" fixo ao final da linha 2? Ordene os quatro blocos corretos na área de resposta.",
    "itens": [
      { "label": "| project LogonFailures=count()" },
      { "label": "| summarize LogonFailures=count() by DeviceName, LogonType" },
      { "label": "| where ActionType == FailureReason" },
      { "label": "| where DeviceName in (\"CFOLaptop\", \"CEOLaptop\", \"COOLaptop\")" },
      { "label": "ActionType == \"LogonFailed\"" },
      { "label": "ActionType == FailureReason" },
      { "label": "DeviceEvents" },
      { "label": "DeviceLogonEvents" }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["DeviceLogonEvents"],
      "2": ["| where DeviceName in (\"CFOLaptop\", \"CEOLaptop\", \"COOLaptop\")"],
      "3": ["ActionType == \"LogonFailed\""],
      "4": ["| summarize LogonFailures=count() by DeviceName, LogonType"]
    },
    "explicacao": "A tabela DeviceLogonEvents armazena eventos de autenticação e logon em dispositivos, ao contrário de DeviceEvents (ações gerais). Em seguida, filtra-se pelos três nomes de dispositivos com where DeviceName in (...) conectado pelo operador lógico and à condição ActionType == \"LogonFailed\". Por fim, o operador summarize (e não project) calcula a contagem agregada agrupada por DeviceName e LogonType.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-devicelogonevents-table",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você precisa receber um alerta de segurança quando um usuário tentar entrar a partir de um local que nunca foi usado por outros usuários da sua organização para entrar.\nQual política de detecção de anomalias você deve usar?",
    "opcoes": [
      "Viagem impossível (Impossible travel)",
      "Atividade de endereços IP anônimos (Activity from anonymous IP addresses)",
      "Atividade de país pouco frequente (Activity from infrequent country)",
      "Detecção de malware (Malware detection)"
    ],
    "resposta": 2,
    "explicacao": "A política Atividade de país pouco frequente avalia o histórico de locais usados na organização e dispara alertas quando ocorre atividade de um local nunca ou raramente visitado por qualquer usuário do locatário. Viagem impossível analisa a velocidade entre dois logons de um mesmo usuário, IPs anônimos detectam proxies/Tor/VPNs anônimas e Detecção de malware analisa arquivos maliciosos.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/anomaly-detection-policy",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Defender para Office 365.\nVocê possui sites do Microsoft SharePoint Online que contêm documentos confidenciais. Os documentos contêm números de conta de clientes, cada um composto por 32 caracteres alfanuméricos.\nVocê precisa criar uma política de prevenção contra perda de dados (DLP) para proteger os documentos confidenciais.\nO que você deve usar para detectar quais documentos são confidenciais?",
    "opcoes": [
      "Pesquisa do SharePoint",
      "Uma consulta de investigação no Microsoft 365 Defender",
      "Azure Information Protection",
      "Correspondência de padrões RegEx"
    ],
    "resposta": 3,
    "explicacao": "Para identificar um padrão estruturado e personalizado como um número de conta com exatamente 32 caracteres alfanuméricos em políticas de DLP, deve-se criar um tipo de informação confidencial personalizado baseado em expressão regular (RegEx). A pesquisa do SharePoint não impõe detecção de DLP, o advanced hunting serve para investigação de ameaças e o AIP aplica rótulos e criptografia, mas não substitui a definição de padrão RegEx.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 04
  {
    "tipo": "multipla",
    "texto": "Sua empresa usa aplicativos de linha de negócios que contêm macros VBA do Microsoft Office.\nVocê precisa impedir que os usuários baixem e executem cargas adicionais a partir das macros VBA do Office como processos filho adicionais.\nQuais dois comandos você pode executar para atingir a meta? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Add-MpPreference -AttackSurfaceReductionRules_Ids D4F940AB-401B-4EFC-AADC-AD5F3C50688A -AttackSurfaceReductionRules_Actions Enabled",
      "Set-MpPreference -AttackSurfaceReductionRules_Ids D4F940AB-401B-4EFC-AADC-AD5F3C50688A -AttackSurfaceReductionRules_Actions AuditMode",
      "Add-MpPreference -AttackSurfaceReductionRules_Ids D4F940AB-401B-4EFC-AADC-AD5F3C50688A -AttackSurfaceReductionRules_Actions AuditMode",
      "Set-MpPreference -AttackSurfaceReductionRules_Ids D4F940AB-401B-4EFC-AADC-AD5F3C50688A -AttackSurfaceReductionRules_Actions Enabled"
    ],
    "respostas": [0, 3],
    "explicacao": "O GUID D4F940AB-401B-4EFC-AADC-AD5F3C50688A corresponde à regra de Redução da Superfície de Ataque (ASR) \"Bloquear a criação de processos filho por todos os aplicativos do Office\". Para efetivamente bloquear a ação, o parâmetro -AttackSurfaceReductionRules_Actions deve ser definido como Enabled (AuditMode apenas registra eventos). Tanto Add-MpPreference (adiciona à lista atual) quanto Set-MpPreference (substitui a lista existente) habilitam a regra.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/attack-surface-reduction-rules-reference",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 05
  {
    "tipo": "multipla",
    "texto": "Sua empresa usa o Microsoft Defender para Ponto de Extremidade.\nA empresa possui documentos do Microsoft Word que contêm macros. Os documentos são usados frequentemente nos dispositivos da equipe de contabilidade.\nVocê precisa ocultar falsos positivos na fila de Alertas, mantendo a postura de segurança existente.\nQuais três ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Resolver o alerta automaticamente.",
      "Ocultar o alerta.",
      "Criar uma regra de supressão com escopo para qualquer dispositivo.",
      "Criar uma regra de supressão com escopo para um grupo de dispositivos.",
      "Gerar o alerta."
    ],
    "respostas": [1, 3, 4],
    "explicacao": "Para criar uma regra de supressão no Microsoft Defender para Ponto de Extremidade, é necessário primeiro selecionar um alerta gerado na fila (gerar o alerta), configurar a regra com escopo restrito ao grupo de dispositivos específico da equipe de contabilidade para manter a postura de segurança no restante da empresa e definir a ação como ocultar o alerta (em vez de resolver automaticamente ou aplicar a qualquer dispositivo).",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/manage-alerts",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 06
  {
    "tipo": "dragdrop",
    "texto": "Você abre o portal do Microsoft Defender for Cloud Apps (anteriormente Cloud App Security) na guia Cloud Discovery > Aplicativos descobertos, onde o aplicativo Launchpad aparece com pontuação de risco 3.\nSeu ambiente NÃO tem o Microsoft Defender para Ponto de Extremidade habilitado.\nVocê precisa remediar o risco do aplicativo Launchpad.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Marcar o aplicativo como Não sancionado (Unsanctioned)." },
      { "label": "Executar o script no dispositivo de origem (source appliance)." },
      { "label": "Executar o script no Azure Cloud Shell." },
      { "label": "Selecionar o aplicativo." },
      { "label": "Marcar o aplicativo como Sancionado (Sanctioned)." },
      { "label": "Gerar um script de bloqueio." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Selecionar o aplicativo."],
      "2": ["Marcar o aplicativo como Não sancionado (Unsanctioned)."],
      "3": ["Gerar um script de bloqueio."],
      "4": ["Executar o script no dispositivo de origem (source appliance)."]
    },
    "explicacao": "Sem a integração com o Microsoft Defender para Ponto de Extremidade, o bloqueio de aplicativos de Shadow IT descobertos no Cloud Discovery exige: selecionar o aplicativo Launchpad, marcá-lo como Não sancionado (Unsanctioned), gerar um script de bloqueio compatível com o firewall ou proxy utilizado e executar esse script no dispositivo de rede de origem.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/governance-discovery",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 07
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5.\nVocê planeja executar investigações entre domínios usando o Microsoft 365 Defender.\nVocê precisa criar uma consulta de investigação avançada para identificar dispositivos afetados por um anexo de e-mail malicioso:\n\nEmailAttachmentInfo\n| where SenderFromAddress =~ \"MaliciousSender@example.com\"\n| where isnotempty(SHA256)\n| [Operador 1] (\n    DeviceFileEvents\n    | [Operador 2] FileName, SHA256\n) on SHA256\n| [Operador 3] Timestamp, FileName, SHA256, DeviceName, DeviceId, NetworkMessageId, SenderFromAddress, RecipientEmailAddress\n\nSelecione as opções apropriadas para completar a consulta.",
    "pares": [
      {
        "requisito": "Operador 1 (correlacionar EmailAttachmentInfo e DeviceFileEvents):",
        "opcoes": ["extend", "join", "project", "union"],
        "resposta": 1
      },
      {
        "requisito": "Operador 2 (selecionar FileName e SHA256 de DeviceFileEvents):",
        "opcoes": ["extend", "join", "project", "union"],
        "resposta": 2
      },
      {
        "requisito": "Operador 3 (definir as colunas da saída final):",
        "opcoes": ["extend", "join", "project", "union"],
        "resposta": 2
      }
    ],
    "explicacao": "O operador join correlaciona registros de EmailAttachmentInfo com DeviceFileEvents usando o hash SHA256 em comum. Dentro da subconsulta de DeviceFileEvents e no final da consulta, o operador project seleciona apenas as colunas necessárias, melhorando o desempenho e a legibilidade da saída.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-query-emails-devices",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 08
  {
    "tipo": "multipla",
    "texto": "Você tem a seguinte consulta de investigação avançada no Microsoft 365 Defender:\n\nDeviceProcessEvents\n| where Timestamp > ago(24h)\n  and InitiatingProcessFileName == 'rundll32.exe'\n  and InitiatingProcessCommandLine !contains \" \"\n  and FileName in ('schtasks.exe')\n  and ProcessCommandLine has 'Change' and ProcessCommandLine has 'SystemRestore'\n  and ProcessCommandLine has 'disable'\n| project Timestamp, AccountName, ProcessCommandLine\n\nVocê precisa receber um alerta quando qualquer processo desabilitar a Restauração do Sistema em um dispositivo gerenciado pelo Microsoft Defender nas últimas 24 horas.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Criar uma regra de detecção.",
      "Criar uma regra de supressão.",
      "Adicionar | order by Timestamp à consulta.",
      "Substituir DeviceProcessEvents por DeviceNetworkEvents.",
      "Adicionar DeviceId e ReportId à saída da consulta."
    ],
    "respostas": [0, 4],
    "explicacao": "Consultas de investigação avançada por si só não geram alertas; é necessário criar uma regra de detecção personalizada (custom detection rule). Além disso, toda regra de detecção personalizada baseada em tabelas de eventos de dispositivo exige que a saída inclua obrigatoriamente as colunas Timestamp, DeviceId e ReportId (Timestamp já está presente, faltando adicionar DeviceId e ReportId).",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/custom-detection-rules",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 09
  {
    "tipo": "multipla",
    "texto": "Você está investigando um possível ataque que implanta uma nova variante de ransomware.\nVocê tem três grupos de dispositivos personalizados. Os grupos contêm dispositivos que armazenam informações altamente confidenciais.\nVocê planeja executar ações automatizadas em todos os dispositivos.\nVocê precisa agrupar temporariamente as máquinas para executar ações nos dispositivos.\nQuais três ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Atribuir uma marca (tag) ao grupo de dispositivos.",
      "Adicionar os usuários dos dispositivos à função de administrador.",
      "Adicionar uma marca (tag) às máquinas.",
      "Criar um novo grupo de dispositivos com classificação (rank) 1.",
      "Criar uma nova função de administrador.",
      "Criar um novo grupo de dispositivos com classificação (rank) 4."
    ],
    "respostas": [0, 2, 3],
    "explicacao": "No Microsoft Defender para Ponto de Extremidade, cada dispositivo pertence ao grupo correspondente de maior prioridade (menor número de rank). Para reunir temporariamente todas as máquinas em um único grupo, você deve criar um novo grupo de dispositivos com rank 1 (prioridade máxima acima dos três existentes), configurar uma regra de associação baseada em marca (tag) nesse grupo e aplicar essa mesma marca às máquinas.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/machine-groups",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê está configurando a integração do Microsoft Defender para Identidade com o Active Directory.\nNo portal do Microsoft Defender para Identidade, você precisa configurar várias contas para que invasores tentem explorá-las.\nSolução: Em Marcas de entidade (Entity tags), você adiciona as contas como contas Honeytoken.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Contas Honeytoken no Microsoft Defender para Identidade funcionam como iscas configuradas especificamente para atrair invasores. Como contas honeytoken não devem ter atividade legítima, qualquer tentativa de autenticação ou acesso associada a elas gera alertas de alta fidelidade.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/entity-tags",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 11
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê está configurando a integração do Microsoft Defender para Identidade com o Active Directory.\nNo portal do Microsoft Defender para Identidade, você precisa configurar várias contas para que invasores tentem explorá-las.\nSolução: No Microsoft Entra ID Protection, você configura a política de risco de entrada (sign-in risk policy).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "A política de risco de entrada do Microsoft Entra ID Protection avalia a probabilidade de uma autenticação na nuvem estar comprometida, mas não configura contas-isca (honeytokens) no Active Directory monitoradas pelo Microsoft Defender para Identidade. Para atingir o objetivo, é necessário marcar as contas como Honeytoken em Entity tags.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/entity-tags",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 12
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê está configurando a integração do Microsoft Defender para Identidade com o Active Directory.\nNo portal do Microsoft Defender para Identidade, você precisa configurar várias contas para que invasores tentem explorá-las.\nSolução: Você adiciona as contas a um grupo do Active Directory e adiciona o grupo como um grupo Confidencial (Sensitive group).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "A marca Confidencial (Sensitive) é usada para identificar usuários, grupos ou recursos legítimos de alto valor que exigem proteção extra contra movimentação lateral. Contas criadas como isca para detectar exploração por invasores devem ser marcadas como Honeytoken, e não como grupo Confidencial.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/entity-tags",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você implementa políticas de Anexos Seguros (Safe Attachments) no Microsoft Defender para Office 365.\nOs usuários relatam que mensagens de e-mail contendo anexos demoram mais do que o esperado para serem recebidas.\nVocê precisa reduzir o tempo de entrega das mensagens com anexos sem comprometer a segurança. Os anexos devem ser verificados contra malware e qualquer mensagem contendo malware deve ser bloqueada.\nO que você deve configurar nas políticas de Anexos Seguros?",
    "opcoes": [
      "Entrega Dinâmica (Dynamic Delivery)",
      "Substituir (Replace)",
      "Bloquear e Habilitar redirecionamento (Block and Enable redirect)",
      "Monitorar e Habilitar redirecionamento (Monitor and Enable redirect)"
    ],
    "resposta": 0,
    "explicacao": "A Entrega Dinâmica (Dynamic Delivery) entrega o corpo da mensagem imediatamente ao destinatário enquanto substitui o anexo por um espaço reservado durante a verificação de malware. Se o anexo for limpo, ele é recolocado na mensagem; caso seja malicioso, é bloqueado. Substituir ainda atrasa a entrega até o fim da verificação, e Monitorar não bloqueia o malware.",
    "link": "https://learn.microsoft.com/pt-br/defender-office-365/safe-attachments-about",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 14
  {
    "tipo": "comboboxs",
    "texto": "Você é informado sobre um aumento de e-mails maliciosos recebidos pelos usuários.\nVocê precisa criar uma consulta de investigação avançada no Microsoft 365 Defender para identificar se as contas dos destinatários foram comprometidas. A consulta deve retornar as 20 entradas mais recentes realizadas pelos destinatários em até uma hora após o recebimento do e-mail malicioso:\n\nlet MaliciousEmails =\n[Tabela 1]\n| where MalwareFilterVerdict == \"Malware\"\n| project TimeEmail = Timestamp, Subject, SenderFromAddress, AccountName = tostring(split(RecipientEmailAddress, \"@\")[0]);\nMaliciousEmails\n| join (\n    [Tabela 2]\n    | project LogonTime = Timestamp, AccountName, DeviceName\n) on AccountName\n| where (LogonTime - TimeEmail) between (0min .. 60min)\n| [Operador final]\n\nSelecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tabela 1 (eventos de e-mail com veredito de malware):",
        "opcoes": ["EmailAttachmentInfo", "EmailEvents", "IdentityLogonEvents"],
        "resposta": 1
      },
      {
        "requisito": "Tabela 2 (eventos de autenticação das contas):",
        "opcoes": ["EmailAttachmentInfo", "EmailEvents", "IdentityLogonEvents"],
        "resposta": 2
      },
      {
        "requisito": "Operador final (limitar o resultado a 20 registros):",
        "opcoes": ["select 20", "take 20", "top 20"],
        "resposta": 1
      }
    ],
    "explicacao": "A tabela EmailEvents armazena metadados de mensagens de e-mail, incluindo Subject, SenderFromAddress, RecipientEmailAddress e MalwareFilterVerdict. A tabela IdentityLogonEvents registra atividades de autenticação relacionadas às identidades. Por fim, take 20 é o único operador sintaticamente válido sem cláusula by (select não existe em KQL e top exige uma cláusula by).",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-query-emails-devices",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 15
  {
    "tipo": "unica",
    "texto": "Você recebe um boletim de segurança sobre um possível ataque que usa um arquivo de imagem.\nVocê precisa criar um indicador de comprometimento (IoC) no Microsoft Defender para Ponto de Extremidade para impedir o ataque.\nQual tipo de indicador você deve usar?",
    "opcoes": [
      "Um indicador de URL/domínio com Ação definida como Somente alerta (Alert only)",
      "Um indicador de URL/domínio com Ação definida como Alertar e bloquear (Alert and block)",
      "Um indicador de hash de arquivo com Ação definida como Alertar e bloquear (Alert and block)",
      "Um indicador de certificado com Ação definida como Alertar e bloquear (Alert and block)"
    ],
    "resposta": 2,
    "explicacao": "Como o vetor do ataque é um arquivo de imagem específico, deve-se criar um indicador de hash de arquivo (MD5, SHA-1 ou SHA-256) com a ação Alertar e bloquear (Alert and block) no Microsoft Defender para Ponto de Extremidade, garantindo prevenção ativa e geração de alerta caso o arquivo seja encontrado.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/indicator-file",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 16
  {
    "tipo": "multipla",
    "texto": "Sua empresa implanta os seguintes serviços:\n• Microsoft Defender para Identidade\n• Microsoft Defender para Ponto de Extremidade\n• Microsoft Defender para Office 365\n\nVocê precisa conceder a um analista de segurança a capacidade de usar o portal de segurança do Microsoft 365. O analista deve poder aprovar e rejeitar ações pendentes geradas pelo Microsoft Defender para Ponto de Extremidade. A solução deve usar o princípio de privilégio mínimo.\nQuais duas funções você deve atribuir ao analista? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "A função Administrador de Dados de Conformidade no Microsoft Entra ID",
      "A função Ações de correção ativas (Active remediation actions) no Microsoft Defender para Ponto de Extremidade",
      "A função Administrador de Segurança no Microsoft Entra ID",
      "A função Leitor de Segurança (Security Reader) no Microsoft Entra ID"
    ],
    "respostas": [1, 3],
    "explicacao": "Para seguir o princípio de privilégio mínimo, o analista deve receber a função Leitor de Segurança (Security Reader) no Microsoft Entra ID para acessar e visualizar o portal do Microsoft 365 Defender, combinada à permissão Ações de correção ativas (Active remediation actions) no RBAC do Defender para Ponto de Extremidade, que concede especificamente a capacidade de aprovar e rejeitar ações pendentes sem elevar para Administrador de Segurança.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/rbac",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 17
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Defender e uma assinatura do Azure que usa o Microsoft Sentinel.\nVocê precisa identificar todos os dispositivos que contêm arquivos provenientes de e-mails enviados por um remetente malicioso conhecido. A consulta será baseada na correspondência do hash SHA256:\n\nEmailAttachmentInfo\n| where SenderFromAddress =~ \"MaliciousSender@example.com\"\n| where isnotempty[Seleção 1]\n| join (\n    DeviceFileEvents\n    | project FileName, SHA256\n) on [Seleção 2]\n| project Timestamp, FileName, SHA256, DeviceName, DeviceId, NetworkMessageId, SenderFromAddress, RecipientEmailAddress\n\nSelecione as opções apropriadas para completar a consulta.",
    "pares": [
      {
        "requisito": "Seleção 1 (parâmetro de isnotempty):",
        "opcoes": ["(DeviceId)", "(RecipientEmailAddress)", "(SenderFromAddress)", "(SHA256)"],
        "resposta": 3
      },
      {
        "requisito": "Seleção 2 (coluna de junção no operador join):",
        "opcoes": ["DeviceId", "RecipientEmailAddress", "SenderFromAddress", "SHA256"],
        "resposta": 3
      }
    ],
    "explicacao": "Para correlacionar anexos de e-mail com arquivos presentes nos dispositivos utilizando o hash SHA256, primeiro filtramos registros onde o valor de SHA256 não está vazio com where isnotempty(SHA256) e, em seguida, fazemos a junção (join) entre EmailAttachmentInfo e DeviceFileEvents utilizando exatamente a coluna SHA256.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-query-emails-devices",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 18
  {
    "tipo": "multipla",
    "texto": "Você precisa configurar o Microsoft Defender for Cloud Apps (Cloud App Security) para gerar alertas e disparar ações de remediação em resposta ao compartilhamento externo de arquivos confidenciais.\nQuais duas ações você deve executar no portal do Cloud App Security? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Em Configurações (Settings), selecionar Proteção de Informações, selecionar Azure Information Protection e marcar \"Verificar arquivos apenas para rótulos de classificação do Azure Information Protection e avisos de inspeção de conteúdo deste locatário\".",
      "Selecionar Investigar arquivos e filtrar Aplicativo como Office 365.",
      "Selecionar Investigar arquivos e selecionar Nova política da pesquisa.",
      "Em Configurações (Settings), selecionar Proteção de Informações, selecionar Azure Information Protection e marcar \"Verificar automaticamente novos arquivos quanto a rótulos de classificação do Azure Information Protection e avisos de inspeção de conteúdo\".",
      "Em Configurações (Settings), selecionar Proteção de Informações, selecionar Arquivos e habilitar o monitoramento de arquivos (file monitoring).",
      "Selecionar Investigar arquivos e filtrar Tipo de arquivo como Documento."
    ],
    "respostas": [3, 4],
    "explicacao": "Para que o Defender for Cloud Apps detecte arquivos confidenciais e aplique políticas de alerta/remediação em compartilhamentos externos, é necessário habilitar o monitoramento de arquivos (file monitoring) e ativar a verificação automática de novos arquivos para rótulos de classificação e avisos de inspeção de conteúdo do Azure Information Protection.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/azip-integration",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 19
  {
    "tipo": "comboboxs",
    "texto": "Você adquire uma assinatura do Microsoft 365 e planeja configurar o Microsoft Defender for Cloud Apps (Cloud App Security).\nVocê precisa criar uma política personalizada baseada em modelo que detecte conexões com aplicativos do Microsoft 365 originadas de uma rede botnet.\nO que você deve usar? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tipo de modelo de política (Policy template type):",
        "opcoes": [
          "Política de acesso (Access policy)",
          "Política de atividade (Activity policy)",
          "Política de detecção de anomalias (Anomaly detection policy)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Filtrar com base em (Filter based on):",
        "opcoes": [
          "Marca de endereço IP (IP address tag)",
          "Origem (Source)",
          "Cadeia de caracteres do agente do usuário (User agent string)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Uma Política de atividade (Activity policy) permite monitorar atividades de usuários em aplicativos na nuvem com filtros customizados. Ao filtrar por Marca de endereço IP (IP address tag), é possível usar marcas internas de inteligência contra ameaças da Microsoft (como Botnet) para detectar conexões originadas dessas redes.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/user-activity-policies",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 20
  {
    "tipo": "unica",
    "texto": "Sua empresa tem um único escritório em Istambul e uma assinatura do Microsoft 365.\nA empresa planeja usar políticas de Acesso Condicional para impor autenticação multifator (MFA).\nVocê precisa impor MFA para todos os usuários que trabalham remotamente.\nO que você deve incluir na solução?",
    "opcoes": [
      "Um alerta de fraude (fraud alert)",
      "Uma política de risco do usuário (user risk policy)",
      "Um local nomeado (named location)",
      "Uma política de risco de entrada (sign-in risk policy)"
    ],
    "resposta": 2,
    "explicacao": "Para diferenciar usuários que acessam a partir do escritório em Istambul daqueles que trabalham remotamente em uma política de Acesso Condicional, define-se o intervalo de IPs do escritório como um local nomeado (named location) confiável e exclui-se esse local da política que exige MFA. Alerta de fraude e políticas de risco do Entra ID Protection não realizam filtragem por localização corporativa estática.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/location-condition",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 21
  {
    "tipo": "multipla",
    "texto": "Você está configurando o Microsoft Defender for Cloud Apps (Cloud App Security).\nVocê tem uma política personalizada de detecção de ameaças baseada nos intervalos de endereços IP dos escritórios da sua empresa nos Estados Unidos.\nVocê recebe muitos alertas relacionados a viagem impossível e entradas de endereços IP arriscados e determina que 99% dos alertas são entradas legítimas dos escritórios corporativos.\nVocê precisa evitar alertas para entradas legítimas de locais conhecidos.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Configurar o enriquecimento automático de dados (automatic data enrichment).",
      "Adicionar os endereços IP à categoria de intervalo de endereços corporativos (Corporate).",
      "Aumentar o nível de sensibilidade da política de detecção de anomalias de viagem impossível.",
      "Adicionar os endereços IP à categoria de intervalo de endereços Outros (Other) e adicionar uma marca.",
      "Criar uma política de atividade com uma exclusão para os endereços IP."
    ],
    "respostas": [0, 1],
    "explicacao": "Adicionar os intervalos de IPs dos escritórios à categoria Corporativo (Corporate) informa ao Defender for Cloud Apps que se trata de redes confiáveis da organização, reduzindo falsos positivos de viagem impossível e IPs arriscados. O enriquecimento automático de dados complementa a identificação de locais e redes corporativas. Aumentar a sensibilidade geraria ainda mais alertas, e a categoria Outros não marca os IPs como corporativos.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/ip-tags",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê está configurando a integração do Microsoft Defender para Identidade com o Active Directory.\nNo portal do Microsoft Defender para Identidade, você precisa configurar várias contas para que invasores tentem explorá-las.\nSolução: Você adiciona cada conta como uma conta Confidencial (Sensitive account).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Marcar contas como Confidenciais (Sensitive) serve para proteger identidades ativas e privilegiadas, não para criar contas-isca para invasores explorarem. Para o cenário de contas-isca no Microsoft Defender para Identidade, as contas devem ser configuradas como contas Honeytoken.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/entity-tags",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft 365 que usa o Microsoft Exchange Online e o Microsoft Defender para Office 365.\nO que você deve usar para identificar se a limpeza automática de hora zero (ZAP) moveu uma mensagem de e-mail da caixa de correio de um usuário?",
    "opcoes": [
      "O relatório Status da Proteção contra Ameaças (Threat Protection Status) no Microsoft Defender para Office 365",
      "O log de auditoria da caixa de correio no Exchange",
      "O relatório de tipos de arquivo de Anexos Seguros no Microsoft Defender para Office 365",
      "O relatório de fluxo de mensagens no Exchange"
    ],
    "resposta": 0,
    "explicacao": "Para verificar se a limpeza automática de hora zero (ZAP) removeu ou moveu uma mensagem após a entrega, deve-se utilizar o relatório Status da Proteção contra Ameaças (Threat Protection Status) ou o Gerenciador de Ameaças (Threat Explorer) no Microsoft Defender para Office 365.",
    "link": "https://learn.microsoft.com/pt-br/defender-office-365/zero-hour-auto-purge",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 24
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém 1.000 dispositivos Windows 10 com o Microsoft 365 Apps instalado.\nVocê precisa mitigar as seguintes ameaças de dispositivo:\n• Macros do Microsoft Excel que baixam scripts de sites não confiáveis\n• Usuários que abrem anexos executáveis no Microsoft Outlook\n• Exploits de regras e formulários do Outlook\n\nO que você deve usar?",
    "opcoes": [
      "Microsoft Defender Antivírus",
      "Regras de redução da superfície de ataque (ASR) no Microsoft Defender para Ponto de Extremidade",
      "Firewall do Windows Defender",
      "Controle adaptável de aplicativos no Microsoft Defender for Cloud"
    ],
    "resposta": 1,
    "explicacao": "As regras de Redução da Superfície de Ataque (ASR) no Microsoft Defender para Ponto de Extremidade mitigam proativamente comportamentos de risco específicos de aplicativos do Office e clientes de e-mail, como bloquear conteúdo executável de clientes de e-mail, impedir que aplicativos do Office criem processos filho ou conteúdo executável e bloquear abuso de macros.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/attack-surface-reduction",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você tem uma solução de gerenciamento de eventos e informações de segurança (SIEM) de terceiros.\nVocê precisa garantir que a solução SIEM possa gerar alertas para eventos de entrada do Microsoft Entra ID quase em tempo real.\nO que você deve fazer para rotear os eventos para a solução SIEM?",
    "opcoes": [
      "Criar um workspace do Microsoft Sentinel com o conector Eventos de Segurança.",
      "Configurar as definições de diagnóstico no Microsoft Entra ID para transmitir para um hub de eventos (Event Hub).",
      "Criar um workspace do Microsoft Sentinel com o conector do Microsoft Entra ID.",
      "Configurar as definições de diagnóstico no Microsoft Entra ID para arquivar em uma conta de armazenamento."
    ],
    "resposta": 1,
    "explicacao": "Para enviar logs de entrada do Microsoft Entra ID a uma solução SIEM de terceiros com baixa latência (quase em tempo real), deve-se configurar as definições de diagnóstico para transmitir os logs a um Hub de Eventos do Azure (Azure Event Hubs), do qual o SIEM realiza a ingestão contínua. Arquivar em conta de armazenamento é indicado para retenção de longo prazo, não para alertas quase em tempo real.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/monitoring-health/howto-stream-logs-to-event-hub",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 26
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Azure vinculada a um locatário do Microsoft Entra ID com dois usuários: User1 e User2.\nVocê planeja implantar o Microsoft Defender for Cloud e precisa habilitar User1 e User2 a executarem tarefas no nível da assinatura:\n• User1: Atribuir iniciativas, editar políticas de segurança e habilitar provisionamento automático.\n• User2: Exibir alertas e recomendações, aplicar recomendações de segurança e descartar alertas.\n\nA solução deve usar o princípio de privilégio mínimo. Associe a função apropriada a cada usuário.",
    "itens": [
      { "label": "Colaborador (Contributor)" },
      { "label": "Proprietário (Owner)" },
      { "label": "Administrador de Segurança (Security administrator)" },
      { "label": "Leitor de Segurança (Security reader)" }
    ],
    "grupos": ["User1", "User2"],
    "respostas": {
      "User1": ["Proprietário (Owner)"],
      "User2": ["Colaborador (Contributor)"]
    },
    "explicacao": "No Microsoft Defender for Cloud, atribuir iniciativas de política no nível da assinatura exige a função Proprietário (Owner). Já aplicar recomendações de segurança (que requerem permissão de gravação nos recursos) e descartar alertas pode ser executado com a função Colaborador (Contributor), atendendo ao privilégio mínimo para User2.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/permissions",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 27
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 200 dispositivos Windows 10 registrados no Microsoft Defender para Ponto de Extremidade.\nVocê precisa garantir que os usuários possam acessar os dispositivos usando uma conexão de shell remoto diretamente do portal do Microsoft 365 Defender, usando o princípio de privilégio mínimo.\nO que você deve fazer no portal do Microsoft 365 Defender?",
    "pares": [
      {
        "requisito": "Para configurar o Microsoft Defender para Ponto de Extremidade:",
        "opcoes": [
          "Ativar a detecção e resposta de ponto de extremidade (EDR) no modo de bloqueio",
          "Ativar a Resposta em Tempo Real (Live Response)",
          "Desativar a Proteção contra Violação (Tamper Protection)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para configurar os dispositivos:",
        "opcoes": [
          "Adicionar um trabalho de avaliação de rede",
          "Criar um grupo de dispositivos que contenha os dispositivos e definir o nível de Automação como Completo (Full)",
          "Criar um grupo de dispositivos que contenha os dispositivos e definir o nível de Automação como Sem resposta automatizada (No automated response)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O recurso Resposta em Tempo Real (Live Response) fornece acesso instantâneo a dispositivos por meio de uma conexão de shell remoto no portal do Microsoft 365 Defender. Além disso, o escopo de acesso RBAC aos dispositivos é controlado por grupos de dispositivos configurados no portal.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/live-response",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 28
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft 365 Defender e contém um usuário chamado User1.\nVocê é notificado de que a conta de User1 está comprometida e precisa revisar os alertas disparados nos dispositivos nos quais User1 entrou:\n\nDeviceInfo\n| where LoggedOnUsers contains \"user1\"\n| distinct DeviceId\n| [Operador 1] kind=inner AlertEvidence on DeviceId\n| project AlertId\n| join AlertInfo on AlertId\n| [Operador 2] AlertId, Timestamp, Title, Severity, Category\n\nSelecione as opções apropriadas para completar a consulta.",
    "pares": [
      {
        "requisito": "Operador 1 (correlacionar DeviceId com AlertEvidence):",
        "opcoes": ["extend", "join", "project"],
        "resposta": 1
      },
      {
        "requisito": "Operador 2 (exibir as colunas especificadas dos alertas):",
        "opcoes": ["project", "summarize", "take"],
        "resposta": 0
      }
    ],
    "explicacao": "O operador join kind=inner correlaciona os DeviceId encontrados em DeviceInfo com a tabela AlertEvidence sem duplicação indevida do lado esquerdo. Por fim, project seleciona exatamente as colunas AlertId, Timestamp, Title, Severity e Category na saída final.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-query-emails-devices",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft SharePoint Online.\nVocê exclui usuários da assinatura.\nVocê precisa ser notificado se os usuários excluídos tiverem baixado vários documentos de sites do SharePoint Online durante o mês anterior à exclusão de suas contas.\nO que você deve usar?",
    "opcoes": [
      "Uma política de arquivo no Microsoft Defender for Cloud Apps",
      "Uma política de revisão de acesso (access review policy)",
      "Uma política de alerta no Microsoft Defender para Office 365",
      "Uma política de risco interno (insider risk policy)"
    ],
    "resposta": 3,
    "explicacao": "O Gerenciamento de Risco Interno do Microsoft Purview (Insider Risk Management) oferece modelos específicos, como roubo de dados por usuários que estão saindo da organização, correlacionando eventos de exclusão de conta ou desligamento com downloads em massa anteriores no SharePoint Online. As demais opções não correlacionam o ciclo de vida de desligamento do usuário com exfiltração retroativa.",
    "link": "https://learn.microsoft.com/pt-br/purview/insider-risk-management",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 com o Microsoft 365 Defender habilitado.\nVocê precisa identificar todas as alterações feitas nos rótulos de confidencialidade (sensitivity labels) durante os últimos sete dias.\nO que você deve usar?",
    "opcoes": [
      "A folha Incidentes do portal do Microsoft 365 Defender",
      "As configurações de Alertas na folha Prevenção contra Perda de Dados do portal de conformidade do Microsoft Purview",
      "O Gerenciador de atividades (Activity explorer) no portal de conformidade do Microsoft Purview",
      "As configurações do Explorer na folha E-mail e colaboração do portal do Microsoft 365 Defender"
    ],
    "resposta": 2,
    "explicacao": "O Gerenciador de atividades (Activity explorer) no portal de conformidade do Microsoft Purview registra eventos relacionados à classificação de dados, incluindo aplicação, alteração (upgrade/downgrade) e remoção de rótulos de confidencialidade em arquivos e e-mails.",
    "link": "https://learn.microsoft.com/pt-br/purview/data-classification-activity-explorer",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 31
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft 365 Defender.\nVocê precisa identificar todas as entidades afetadas por um incidente.\nQual guia você deve usar no portal do Microsoft 365 Defender?",
    "opcoes": [
      "Investigações (Investigations)",
      "Dispositivos (Devices)",
      "Evidências e Resposta (Evidence and Response)",
      "Alertas (Alerts)"
    ],
    "resposta": 2,
    "explicacao": "A guia Evidências e Resposta (Evidence and Response) dentro de um incidente exibe de forma consolidada todos os eventos suportados e as entidades suspeitas ou afetadas (arquivos, processos, endereços IP, URLs, e-mails e identidades) presentes nos alertas do incidente, junto com seu status de remediação.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/investigate-incidents",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 vinculada a um locatário híbrido do Microsoft Entra ID.\nVocê precisa identificar todas as alterações feitas no grupo Domain Admins durante os últimos 30 dias.\nO que você deve usar?",
    "opcoes": [
      "O relatório Modificações em grupos confidenciais (Modifications of sensitive groups) no Microsoft Defender para Identidade",
      "A avaliação de postura de segurança de identidade no Microsoft Defender for Cloud Apps",
      "A pasta de trabalho Análise de Provisionamento do Microsoft Entra ID",
      "As configurações de Visão Geral do Gerenciamento de Risco Interno"
    ],
    "resposta": 0,
    "explicacao": "O Microsoft Defender para Identidade inclui o relatório interno Modificações em grupos confidenciais (Modifications of sensitive groups), que audita inclusões e remoções em grupos privilegiados do Active Directory, como Domain Admins, permitindo rastrear alterações nos últimos 30 dias.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/reports",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 33
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft 365 Defender e possui políticas de prevenção contra perda de dados (DLP) com alertas agregados configurados.\nVocê precisa identificar as entidades impactadas em um alerta agregado.\nO que você deve revisar no painel de gerenciamento de alertas DLP do portal de conformidade do Microsoft Purview?",
    "opcoes": [
      "A guia Eventos (Events) do alerta",
      "A guia Tipos de Informações Confidenciais (Sensitive Info Types) do alerta",
      "O Log de gerenciamento (Management log)",
      "A guia Detalhes (Details) do alerta"
    ],
    "resposta": 0,
    "explicacao": "Em um alerta agregado de DLP, a guia Eventos (Events) lista todos os eventos individuais agrupados naquele alerta, exibindo as entidades específicas impactadas (arquivos, mensagens, usuários e dispositivos) para investigação detalhada.",
    "link": "https://learn.microsoft.com/pt-br/purview/dlp-alerts-dashboard-get-started",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft 365 Defender.\nVocê planeja criar uma consulta de investigação a partir do Microsoft Defender e precisa criar uma consulta rastreada personalizada que será usada para avaliar o status de ameaças da assinatura.\nNo portal do Microsoft 365 Defender, qual página você deve usar para criar a consulta?",
    "opcoes": [
      "Análise de ameaças (Threat analytics)",
      "Investigação Avançada (Advanced Hunting)",
      "Explorer",
      "Políticas e regras (Policies & rules)"
    ],
    "resposta": 1,
    "explicacao": "A página Investigação Avançada (Advanced Hunting) permite criar, salvar e executar consultas KQL personalizadas para buscar proativamente indicadores de ameaças e avaliar o status de segurança em todo o ambiente do Microsoft 365 Defender.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-overview",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Defender para Ponto de Extremidade.\nVocê precisa adicionar indicadores de ameaça para todos os endereços IP no intervalo de 171.23.34.32 a 171.23.34.63. A solução deve minimizar o esforço administrativo.\nO que você deve fazer no portal do Microsoft 365 Defender?",
    "opcoes": [
      "Criar um arquivo de importação que contenha os endereços IP individuais do intervalo, selecionar Importar e importar o arquivo.",
      "Criar um arquivo de importação que contenha o endereço IP 171.23.34.32/27, selecionar Importar e importar o arquivo.",
      "Selecionar Adicionar indicador e definir o endereço IP como 171.23.34.32-171.23.34.63.",
      "Selecionar Adicionar indicador e definir o endereço IP como 171.23.34.32/27."
    ],
    "resposta": 0,
    "explicacao": "Os indicadores de IP personalizados no Microsoft Defender para Ponto de Extremidade não aceitam intervalos CIDR (como /27) nem faixas com hífen; eles exigem endereços IP individuais. Para minimizar o esforço administrativo ao cadastrar 32 IPs, deve-se listar os IPs individuais em um arquivo CSV e usar o recurso de importação em massa.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/indicator-ip-domain",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que usa o Microsoft Defender para Ponto de Extremidade.\nVocê precisa garantir que possa permitir ou bloquear um intervalo especificado pelo usuário de endereços IP e URLs.\nO que você deve habilitar primeiro em Recursos avançados (Advanced features) nas Configurações de Pontos de Extremidade do portal do Microsoft 365 Defender?",
    "opcoes": [
      "Indicadores de rede personalizados (custom network indicators)",
      "Resposta em tempo real para servidores (live response for servers)",
      "Detecção e resposta de ponto de extremidade (EDR) no modo de bloqueio",
      "Filtragem de conteúdo da Web (web content filtering)"
    ],
    "resposta": 0,
    "explicacao": "Para permitir ou bloquear conexões a endereços IP, domínios ou URLs definidos em listas personalizadas de indicadores, é necessário ativar previamente a opção Indicadores de rede personalizados (Custom network indicators) em Configurações > Pontos de extremidade > Recursos avançados.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/indicator-ip-domain",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 37
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Azure que contém os usuários a seguir:\n• User1: Administrador de Segurança (Security administrator)\n• User2: Leitor de Segurança (Security reader)\n• User3: Colaborador (Contributor)\n\nVocê precisa delegar as tarefas abaixo usando o princípio de privilégio mínimo:\n• Habilitar o Microsoft Defender para Servidores em máquinas virtuais.\n• Revisar recomendações de segurança e habilitar verificações de vulnerabilidade de servidor.\n\nAssocie o usuário apropriado a cada tarefa.",
    "itens": [
      { "label": "User1" },
      { "label": "User2" },
      { "label": "User3" }
    ],
    "grupos": [
      "Habilitar o Microsoft Defender para Servidores em máquinas virtuais:",
      "Revisar recomendações de segurança e habilitar verificações de vulnerabilidade de servidor:"
    ],
    "respostas": {
      "Habilitar o Microsoft Defender para Servidores em máquinas virtuais:": ["User1"],
      "Revisar recomendações de segurança e habilitar verificações de vulnerabilidade de servidor:": ["User1"]
    },
    "explicacao": "A função Administrador de Segurança (User1) possui permissões específicas do Microsoft Defender for Cloud para habilitar planos do Defender na assinatura, revisar recomendações e gerenciar avaliações de vulnerabilidade, sem conceder acesso amplo de gerenciamento geral de recursos como a função Colaborador (User3). Leitor de Segurança (User2) tem apenas permissão de leitura.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/permissions",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 38
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5.\nVocê precisa criar uma consulta de investigação que retorne cada e-mail que contenha um anexo chamado Document.pdf, atendendo aos requisitos:\n• Mostrar apenas e-mails enviados durante a última hora.\n• Otimizar o desempenho da consulta.\n\nEmailAttachmentInfo\n[Seleção 1]\n| where Subject == \"Document Attachment\" and FileName == \"Document.pdf\"\n[Seleção 2]\n\nSelecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Seleção 1 (filtro temporal inicial para otimizar desempenho):",
        "opcoes": [
          "| join DeviceFileEvents on SHA256",
          "| join kind=inner (DeviceFileEvents | where Timestamp > ago(1h)) on SHA256",
          "| where Timestamp > ago(1h)",
          "| where Timestamp < ago(1h)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Seleção 2 (junção otimizada com DeviceFileEvents):",
        "opcoes": [
          "| join DeviceFileEvents on SHA256",
          "| join kind=inner (DeviceFileEvents | where Timestamp > ago(1h)) on SHA256",
          "| where Timestamp > ago(1h)",
          "| where Timestamp < ago(1h)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Como boa prática de desempenho em KQL, aplica-se o filtro de tempo logo no início da consulta (| where Timestamp > ago(1h)) para reduzir imediatamente o volume de linhas antes de outros filtros e junções. Na junção com DeviceFileEvents, também se filtra a tabela à direita pela última hora dentro de um inner join em SHA256, evitando varrer todo o histórico da tabela.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-best-practices",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Sua empresa tem uma rede local (on-premises) que usa o Microsoft Defender para Identidade.\nA Pontuação Segura da Microsoft (Microsoft Secure Score) da empresa inclui uma avaliação de segurança associada à delegação Kerberos insegura (unsecure Kerberos delegation).\nVocê precisa remediar o risco de segurança.\nO que você deve fazer?",
    "opcoes": [
      "Desabilitar protocolos herdados nos computadores listados como entidades expostas.",
      "Impor assinatura LDAP nos computadores listados como entidades expostas.",
      "Modificar as propriedades dos objetos de computador listados como entidades expostas.",
      "Instalar a extensão Local Administrator Password Solution (LAPS) nos computadores listados como entidades expostas."
    ],
    "resposta": 2,
    "explicacao": "A delegação Kerberos sem restrições ou insegura é configurada diretamente nas propriedades (guia Delegação / atributos do Active Directory) dos objetos de computador ou usuário expostos. Portanto, a correção consiste em modificar as propriedades desses objetos de computador para desabilitar a delegação ou restringi-la apenas a serviços específicos.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/security-assessment-unconstrained-kerberos",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft 365 Defender.\nUma ação de remediação de uma investigação automatizada coloca um arquivo em quarentena em vários dispositivos.\nVocê precisa marcar o arquivo como seguro e removê-lo da quarentena nos dispositivos.\nO que você deve usar no portal do Microsoft 365 Defender?",
    "opcoes": [
      "Na guia Histórico (History) da Central de ações (Action center), reverter as ações.",
      "Na página de investigação, revisar os processos de AIR.",
      "Em Quarentena na página Revisar, modificar as regras.",
      "No Rastreador de ameaças (Threat tracker), revisar as consultas."
    ],
    "resposta": 0,
    "explicacao": "Todas as ações de remediação concluídas pela Investigação e Resposta Automatizadas (AIR), como colocar arquivos em quarentena em pontos de extremidade, ficam registradas na guia Histórico (History) da Central de ações (Action center), onde o analista pode desfazê-las (reverter) para restaurar o arquivo da quarentena.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/action-center",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft 365 Defender.\nVocê precisa revisar novas técnicas de ataque descobertas pela Microsoft e identificar recursos vulneráveis na assinatura. A solução deve minimizar o esforço administrativo.\nQual folha você deve usar no portal do Microsoft 365 Defender?",
    "opcoes": [
      "Investigação avançada (Advanced hunting)",
      "Análise de ameaças (Threat analytics)",
      "Incidentes e alertas (Incidents & alerts)",
      "Centro de aprendizagem (Learning hub)"
    ],
    "resposta": 1,
    "explicacao": "A folha Análise de ameaças (Threat analytics) fornece relatórios detalhados de pesquisadores da Microsoft sobre novas campanhas e técnicas de ataque, correlacionando automaticamente esses dados com o seu ambiente para indicar ativos impactados, dispositivos vulneráveis e mitigações recomendadas com esforço administrativo mínimo.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/threat-analytics",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 42
  {
    "tipo": "unica",
    "texto": "Estudo de caso — Fabrikam, Inc.\nA Fabrikam é uma empresa de serviços financeiros com filiais em Nova York, Londres e Cingapura, além de usuários remotos que acessam recursos corporativos e em nuvem via VPN. A rede possui uma floresta AD DS (fabrikam.com) sincronizada com o Microsoft Entra ID via Microsoft Entra Connect com autenticação de passagem (PTA). Todos os usuários possuem licenças Microsoft 365 E5 e Entra ID P2, com Microsoft Defender para Identidade e Microsoft Defender for Cloud Apps implantados.\nProblema atual: O Defender para Identidade gera um alto volume de alertas falsos positivos de \"Suspeita de ataque DCSync\".\nRequisito do Defender para Identidade: Minimizar o esforço administrativo necessário para investigar os alertas falsos positivos.\n\nVocê precisa minimizar o esforço necessário para investigar os alertas falsos positivos do Microsoft Defender para Identidade.\nO que você deve revisar?",
    "opcoes": [
      "A hora de atualização de status (status update time)",
      "O método de resolução do computador de origem (resolution method of the source computer)",
      "O status do alerta (alert status)",
      "A certeza do computador de origem (certainty of the source computer)"
    ],
    "resposta": 3,
    "explicacao": "No Microsoft Defender para Identidade, a Resolução de Nomes de Rede (NNR) mapeia endereços IP para nomes de computadores e atribui um nível de certeza (certainty) ao computador de origem do alerta (alta ou baixa certeza). Revisar a certeza do computador de origem permite identificar rapidamente se um alerta falso positivo foi atribuído incorretamente devido à baixa certeza na resolução de IP para nome.",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/nnr-policy",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 43
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft 365 Defender. Sua rede contém um domínio Active Directory Domain Services (AD DS) local sincronizado com o Microsoft Entra ID.\nVocê precisa identificar as 100 tentativas de entrada mais recentes registradas em dispositivos e controladores de domínio AD DS:\n\nDeviceLogonEvents\n| extend Table = 'table1'\n| take 100\n| [Operador 1] (\n    [Tabela 2]\n    | extend Table = 'table2'\n    | take 100\n)\n| project-reorder Timestamp, Table, AccountDomain, AccountName, AccountUpn, AccountSid\n| order by Timestamp asc\n\nSelecione as opções apropriadas para completar a consulta KQL.",
    "pares": [
      {
        "requisito": "Operador 1 (combinar as linhas das duas tabelas):",
        "opcoes": ["join kind = full outer", "join kind = inner", "union"],
        "resposta": 2
      },
      {
        "requisito": "Tabela 2 (eventos de entrada registrados nos controladores de domínio AD DS):",
        "opcoes": ["IdentityInfo", "IdentityLogonEvents", "IdentityQueryEvents"],
        "resposta": 1
      }
    ],
    "explicacao": "A tabela IdentityLogonEvents contém os eventos de autenticação registrados pelo Microsoft Defender para Identidade nos controladores de domínio AD DS (além de serviços na nuvem). O operador union combina verticalmente as linhas retornadas por DeviceLogonEvents e IdentityLogonEvents em um único conjunto de resultados.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-identitylogonevents-table",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft 365 Defender. Sua rede contém um domínio AD DS local sincronizado com o Microsoft Entra ID.\nVocê precisa identificar solicitações LDAP feitas por usuários do AD DS para enumerar objetos do AD DS:\n\n[Tabela]\n| where [Operador](AccountSid)\n\nSelecione as opções apropriadas para completar a consulta KQL.",
    "pares": [
      {
        "requisito": "Tabela (solicitações LDAP e consultas de diretório):",
        "opcoes": ["IdentityDirectoryEvents", "IdentityInfo", "IdentityQueryEvents"],
        "resposta": 2
      },
      {
        "requisito": "Operador (verificar se AccountSid possui valor):",
        "opcoes": ["contains", "has", "isnotempty"],
        "resposta": 2
      }
    ],
    "explicacao": "A tabela IdentityQueryEvents registra consultas executadas contra o Active Directory, como consultas LDAP, DNS e SMB usadas para enumerar objetos do diretório. A função isnotempty(AccountSid) garante que apenas eventos associados a uma conta identificada (SID preenchido) sejam retornados.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-identityqueryevents-table",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 45
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft 365 Defender.\nVocê precisa garantir que possa investigar ameaças usando dados no log de auditoria unificado do Microsoft Defender for Cloud Apps.\nO que você deve configurar primeiro?",
    "opcoes": [
      "As configurações de Enriquecimento do usuário (User enrichment)",
      "O conector do Azure",
      "O conector do Office 365",
      "As configurações de Carregamento automático de logs (Automatic log upload)"
    ],
    "resposta": 2,
    "explicacao": "Para que o Microsoft Defender for Cloud Apps ingira atividades e eventos do log de auditoria unificado do Microsoft 365, é necessário conectar primeiro o aplicativo por meio do conector do Office 365.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/connect-office-365",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 46
  {
    "tipo": "simnao",
    "texto": "Você tem uma regra de detecção personalizada que inclui a seguinte consulta KQL:\n\nAlertInfo\n| where Severity == \"High\"\n| distinct AlertId\n| join AlertEvidence on AlertId\n| where EntityType in (\"User\", \"Mailbox\")\n| where EvidenceRole == \"Impacted\"\n| summarize by Timestamp, AlertId, AccountName, AccountObjectId, EntityType, DeviceId, SHA256\n| join EmailEvents on $left.AccountObjectId == $right.RecipientObjectId\n| where DeliveryAction == \"Delivered\"\n| summarize by Timestamp, AlertId, ReportId, RecipientObjectId, RecipientEmailAddress, EntityType, DeviceId, SHA256\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A regra de detecção personalizada pode ser usada para automatizar a exclusão de mensagens de e-mail da caixa de correio de um usuário com base na coluna RecipientEmailAddress.",
      "A regra de detecção personalizada pode ser usada para restringir automaticamente a execução de aplicativos com base na coluna DeviceId.",
      "A regra de detecção personalizada pode ser usada para automatizar a exclusão de um arquivo com base na coluna SHA256."
    ],
    "respostas": [false, true, true],
    "explicacao": "1) Não: para executar ações automatizadas em mensagens de e-mail (como mover ou excluir) em regras de detecção personalizadas, a consulta precisa retornar tanto RecipientEmailAddress quanto NetworkMessageId (que está ausente na saída). 2) Sim: a presença de DeviceId habilita ações de resposta no dispositivo, como restringir a execução de aplicativos. 3) Sim: a presença de SHA256 permite acionar ações de resposta de arquivo, como colocar em quarentena ou bloquear/excluir o arquivo.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/custom-detection-rules",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 47
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que usa o Microsoft Defender para Servidores Plano 1 e contém um servidor chamado Server1.\nVocê habilita a verificação sem agente (agentless scanning).\nVocê precisa impedir que o Server1 seja verificado. A solução deve minimizar o esforço administrativo.\nO que você deve fazer?",
    "opcoes": [
      "Criar uma marca de exclusão (exclusion tag).",
      "Atualizar a assinatura para o Defender para Servidores Plano 2.",
      "Criar uma regra de governança.",
      "Criar um grupo de exclusão."
    ],
    "resposta": 0,
    "explicacao": "Na verificação sem agente do Microsoft Defender para Servidores, é possível excluir máquinas específicas definindo uma marca de exclusão (chave/valor de tag do Azure) nas configurações do plano e aplicando essa marca ao recurso Server1, evitando a verificação com esforço mínimo.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/concept-agentless-data-collection",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 48
  {
    "tipo": "multipla",
    "texto": "Você precisa configurar o Microsoft Defender for Cloud Apps para gerar alertas e disparar ações de remediação em resposta ao compartilhamento externo de arquivos confidenciais.\nQuais duas ações você deve executar no portal do Microsoft 365 Defender? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Em Configurações, selecionar Proteção de Informações, selecionar Azure Information Protection e marcar \"Verificar arquivos apenas para rótulos de classificação do Azure Information Protection e avisos de inspeção de conteúdo deste locatário\".",
      "Em Aplicativos de nuvem (Cloud apps), selecionar Arquivos e filtrar Tipo de arquivo como Documento.",
      "Em Configurações, selecionar Proteção de Informações, selecionar Arquivos e habilitar o monitoramento de arquivos.",
      "Em Aplicativos de nuvem (Cloud apps), selecionar Arquivos e filtrar Aplicativo como Office 365.",
      "Em Aplicativos de nuvem (Cloud apps), selecionar Arquivos e selecionar Nova política da pesquisa.",
      "Em Configurações, selecionar Proteção de Informações, selecionar Azure Information Protection e marcar \"Verificar automaticamente novos arquivos quanto a rótulos de classificação do Azure Information Protection e avisos de inspeção de conteúdo\"."
    ],
    "respostas": [4, 5],
    "explicacao": "Para detectar e remediar compartilhamentos externos de arquivos confidenciais no portal do Microsoft 365 Defender, deve-se habilitar a verificação automática de novos arquivos quanto a rótulos de classificação e avisos de inspeção de conteúdo e criar uma nova política de arquivo a partir da pesquisa em Aplicativos de nuvem > Arquivos.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/data-protection-policies",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 49
  {
    "tipo": "comboboxs",
    "texto": "Sua rede contém um domínio AD DS local sincronizado com o Microsoft Entra ID. Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft 365 Defender.\nVocê precisa identificar todas as tentativas de autenticação interativa feitas pelos usuários do departamento financeiro (Finance) da sua empresa:\n\n[Tabela 1]\n| where Department == 'Finance'\n| project-rename objid = AccountObjectId\n| join [Tabela 2] on $left.objid == $right.AccountObjectId\n\nSelecione as opções apropriadas para completar a consulta KQL.",
    "pares": [
      {
        "requisito": "Tabela 1 (atributos de diretório dos usuários, incluindo Department):",
        "opcoes": ["BehaviorAnalytics", "IdentityInfo", "IdentityQueryEvents"],
        "resposta": 1
      },
      {
        "requisito": "Tabela 2 (eventos de autenticação no Microsoft Defender XDR):",
        "opcoes": ["AuditLogs", "IdentityLogonEvents", "SigninLogs"],
        "resposta": 1
      }
    ],
    "explicacao": "No advanced hunting do Microsoft 365 Defender, a tabela IdentityInfo armazena atributos de perfil das contas de usuário, incluindo Department e AccountObjectId. A tabela IdentityLogonEvents registra as tentativas de autenticação interativa e não interativa, permitindo correlacionar pelo AccountObjectId (AuditLogs e SigninLogs pertencem ao Microsoft Sentinel/Log Analytics).",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/advanced-hunting-identityinfo-table",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 50
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Defender para Ponto de Extremidade.\nVocê precisa identificar quaisquer dispositivos que dispararam um alerta de malware e coletar evidências relacionadas ao alerta. A solução deve garantir que você possa usar os resultados para iniciar o isolamento do dispositivo afetado.\nO que você deve usar no portal do Microsoft 365 Defender?",
    "opcoes": [
      "Incidentes (Incidents)",
      "Remediação (Remediation)",
      "Investigações (Investigations)",
      "Investigação avançada (Advanced hunting)"
    ],
    "resposta": 0,
    "explicacao": "A folha Incidentes (Incidents) no portal do Microsoft 365 Defender agrupa alertas relacionados, exibe todos os dispositivos afetados e evidências coletadas em uma única visualização e permite acionar diretamente ações de resposta como isolar o dispositivo ou coletar pacote de investigação.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/incidents-overview",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 51
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Purview e contém um usuário chamado User1.\nUser1 compartilha um arquivo de relatório do Microsoft Power BI da pasta Microsoft OneDrive da empresa com um usuário externo usando o Microsoft Teams.\nVocê precisa identificar qual arquivo de relatório do Power BI foi compartilhado.\nComo você deve configurar a pesquisa de auditoria?",
    "pares": [
      {
        "requisito": "Atividades (Activities):",
        "opcoes": [
          "Arquivo copiado (Copied file)",
          "Arquivos baixados para o computador (Downloaded files to computer)",
          "Compartilhar arquivo, pasta ou site (Share file, folder, or site)",
          "Relatório do Power BI compartilhado (Shared Power BI report)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Tipo de registro (Record type):",
        "opcoes": [
          "MicrosoftTeams",
          "OneDrive",
          "PowerBiAudit",
          "Shared Power BI report"
        ],
        "resposta": 3
      },
      {
        "requisito": "Carga de trabalho (Workload):",
        "opcoes": [
          "MicrosoftTeams",
          "OneDrive",
          "PowerBi",
          "SharePoint"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No log de auditoria do Microsoft Purview, os filtros de Atividade, Tipo de registro e Carga de trabalho restringem os eventos retornados. A atividade selecionada busca o evento de compartilhamento de arquivo/pasta/site, o tipo de registro especifica o compartilhamento de relatório do Power BI e a carga de trabalho aponta para o Microsoft Teams onde o compartilhamento ocorreu.",
    "link": "https://learn.microsoft.com/pt-br/purview/audit-search",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 52
  {
    "tipo": "dragdrop",
    "texto": "Estudo de caso — Litware Inc.\nA Litware é uma empresa de energia renovável com escritórios em Boston e Seattle e uma floresta Active Directory local (litware.com) sincronizada com o Microsoft Entra ID. O controlador de domínio DC1 (Windows Server 2019, em Boston) conecta-se diretamente à Internet.\nRequisito de negócios: Todos os controladores de domínio devem ser protegidos usando o Microsoft Defender para Identidade.\n\nVocê precisa configurar o DC1 para atender aos requisitos de negócios.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Fornecer credenciais de administrador de domínio para o domínio Active Directory litware.com." },
      { "label": "Criar uma instância do Microsoft Defender para Identidade." },
      { "label": "Fornecer credenciais de administrador global para o locatário do Microsoft Entra ID litware.com." },
      { "label": "Instalar o sensor no DC1." },
      { "label": "Instalar o sensor autônomo (standalone sensor) no DC1." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Criar uma instância do Microsoft Defender para Identidade."],
      "2": ["Fornecer credenciais de administrador de domínio para o domínio Active Directory litware.com."],
      "3": ["Instalar o sensor no DC1."]
    },
    "explicacao": "Para proteger o controlador de domínio DC1, primeiro cria-se a instância do Microsoft Defender para Identidade, depois configura-se a conexão ao domínio fornecendo as credenciais do Active Directory litware.com e, por fim, instala-se o sensor diretamente no controlador de domínio DC1 (o sensor autônomo é usado apenas em servidores dedicados separados via espelhamento de porta, nunca instalado no próprio DC).",
    "link": "https://learn.microsoft.com/pt-br/defender-for-identity/deploy/install-sensor",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Purview e o Microsoft Teams.\nVocê tem uma equipe chamada Team1 que possui um projeto chamado Project1.\nVocê precisa identificar quaisquer arquivos do Project1 armazenados no site da equipe Team1 entre 1º de fevereiro de 2023 e 10 de fevereiro de 2023.\nQual consulta KQL (Keyword Query Language) você deve executar?",
    "opcoes": [
      "(c:c)(Project1)(date=(2023-02-01)...date=(2023-02-10))",
      "AuditLogs | where Timestamp between (datetime(2023-02-01)..datetime(2023-02-10)) | where FileName contains \"Project1\"",
      "Project1(c:c)(date=2023-02-01..2023-02-10)",
      "AuditLogs | where Timestamp > ago(10d) | where FileName contains \"Project1\""
    ],
    "resposta": 2,
    "explicacao": "Na Pesquisa de Conteúdo e Descoberta Eletrônica do Microsoft Purview, utiliza-se a Keyword Query Language (KQL), diferente da Kusto Query Language usada em AuditLogs/Sentinel. A sintaxe válida para buscar a palavra-chave Project1 em um intervalo de datas é Project1(c:c)(date=2023-02-01..2023-02-10).",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-keyword-queries-and-search-conditions",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Defender para Ponto de Extremidade.\nVocê precisa criar uma consulta que vincule as tabelas AlertInfo, AlertEvidence e DeviceLogonEvents. A solução deve retornar todas as linhas das tabelas.\nQual operador você deve usar?",
    "opcoes": [
      "search *",
      "union kind = inner",
      "join kind = inner",
      "evaluate hint.remote ="
    ],
    "resposta": 1,
    "explicacao": "Em KQL, o operador union combina resultados de várias tabelas retornando todas as linhas de cada tabela em uma única saída. Diferente de join (que mescla colunas horizontalmente apenas onde há chaves correspondentes), union preserva todas as linhas das tabelas especificadas.",
    "link": "https://learn.microsoft.com/pt-br/kusto/query/union-operator",
    "dominio": "Gerenciar ameaças de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 55
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 100 dispositivos Windows 10 integrados ao Microsoft 365 Defender.\nVocê precisa garantir que possa iniciar conexões de shell remoto nos dispositivos integrados a partir do portal do Microsoft 365 Defender.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Modificar as permissões do Microsoft 365 Defender.",
      "Criar um grupo de dispositivos.",
      "Em Recursos avançados nas configurações de Pontos de Extremidade do portal do Microsoft 365 Defender, habilitar a investigação automatizada.",
      "Configurar o controle de acesso baseado em função (RBAC)."
    ],
    "resposta": 3,
    "explicacao": "Antes de criar grupos de dispositivos ou delegar o uso de sessões de Resposta em Tempo Real (Live Response / shell remoto) no Microsoft Defender para Ponto de Extremidade, é necessário habilitar e configurar o controle de acesso baseado em função (RBAC) para gerenciar permissões de resposta ativa.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/live-response",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 56
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Defender para Ponto de Extremidade.\nVocê precisa criar uma regra de detecção que atenda aos seguintes requisitos:\n• Seja disparada quando um dispositivo com vulnerabilidades críticas de software esteve ativo durante a última hora\n• Limite o número de resultados duplicados\n\nDeviceTvmSoftwareVulnerabilities\n| where VulnerabilitySeverityLevel == 'Critical'\n[Seleção 1]\n| join kind=inner DeviceInfo on DeviceId\n| where Timestamp between (now(-1h)..now())\n[Seleção 2]\n\nSelecione as opções apropriadas para completar a consulta KQL.",
    "pares": [
      {
        "requisito": "Seleção 1 (eliminar duplicatas por dispositivo antes da junção):",
        "opcoes": [
          "| distinct CveId",
          "| distinct DeviceId",
          "| project-away CveId",
          "| project-keep DeviceId"
        ],
        "resposta": 1
      },
      {
        "requisito": "Seleção 2 (retornar as colunas obrigatórias para regra de detecção personalizada):",
        "opcoes": [
          "| distinct DeviceId",
          "| distinct DeviceId, ReportId",
          "| project Timestamp, DeviceId, ReportId",
          "| summarize count() by DeviceId, ReportId"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Como um único dispositivo pode possuir diversas vulnerabilidades críticas, usar | distinct DeviceId antes do join garante apenas um registro por dispositivo, eliminando duplicatas. No final, uma regra de detecção personalizada exige obrigatoriamente as colunas Timestamp, DeviceId e ReportId, selecionadas com | project Timestamp, DeviceId, ReportId.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/custom-detection-rules",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 57
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Teams.\nVocê precisa executar uma pesquisa de conteúdo (content search) nos chats do Teams de um usuário usando o portal de conformidade do Microsoft Purview. A solução deve minimizar o escopo da pesquisa.\nComo você deve configurar a pesquisa de conteúdo?",
    "pares": [
      {
        "requisito": "Locais (Locations):",
        "opcoes": [
          "Caixas de correio do Exchange (Exchange mailboxes)",
          "Pastas públicas do Exchange (Exchange public folders)",
          "Sites do SharePoint (SharePoint sites)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Palavras-chave / Propriedade (Keywords):",
        "opcoes": ["Category", "ItemClass", "Kind"],
        "resposta": 2
      }
    ],
    "explicacao": "As mensagens de chat 1:1 e em grupo do Microsoft Teams são armazenadas nas caixas de correio do Exchange dos usuários participantes. Para restringir o escopo apenas às mensagens do Teams dentro da caixa de correio, utiliza-se a propriedade de palavra-chave Kind (por exemplo, kind:microsoftteams).",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-keyword-queries-and-search-conditions",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 58
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 100 dispositivos Linux integrados ao Microsoft 365 Defender.\nVocê precisa iniciar a coleta de pacotes de investigação desses dispositivos usando o portal do Microsoft 365 Defender.\nQual ação de resposta você deve usar?",
    "opcoes": [
      "Executar verificação antivírus (Run antivirus scan)",
      "Iniciar Investigação Automatizada (Initiate Automated Investigation)",
      "Coletar pacote de investigação (Collect investigation package)",
      "Iniciar Sessão de Resposta em Tempo Real (Initiate Live Response Session)"
    ],
    "resposta": 2,
    "explicacao": "A ação de resposta Coletar pacote de investigação (Collect investigation package) reúne em um arquivo compactado (.zip) informações forenses do dispositivo (incluindo sistemas Linux integrados), como processos, conexões de rede e logs para análise posterior.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/respond-machine-alerts",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 59
  {
    "tipo": "multipla",
    "texto": "Você precisa configurar o Microsoft Defender for Cloud Apps para gerar alertas e disparar ações de remediação em resposta ao compartilhamento externo de arquivos confidenciais.\nQuais duas ações você deve executar no portal do Microsoft 365 Defender? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Em Configurações, selecionar Aplicativos de Nuvem (Cloud App), selecionar Microsoft Information Protection e marcar \"Verificar arquivos apenas para rótulos de confidencialidade do Microsoft Information Protection e avisos de inspeção de conteúdo deste locatário\".",
      "Em Aplicativos de nuvem, selecionar Arquivos e filtrar Tipo de arquivo como Documento.",
      "Em Configurações, selecionar Aplicativos de Nuvem (Cloud App), selecionar Microsoft Information Protection, selecionar Arquivos e habilitar o monitoramento de arquivos.",
      "Em Aplicativos de nuvem, selecionar Arquivos e filtrar Aplicativo como Office 365.",
      "Em Aplicativos de nuvem, selecionar Arquivos e selecionar Nova política da pesquisa.",
      "Em Configurações, selecionar Aplicativos de Nuvem (Cloud App), selecionar Microsoft Information Protection e marcar \"Verificar automaticamente novos arquivos quanto a rótulos de confidencialidade do Microsoft Information Protection e avisos de inspeção de conteúdo\"."
    ],
    "respostas": [2, 5],
    "explicacao": "Habilitar o monitoramento de arquivos e ativar a verificação automática de novos arquivos para rótulos de confidencialidade do Microsoft Information Protection são os dois pré-requisitos em Configurações para que o Microsoft Defender for Cloud Apps inspecione continuamente arquivos compartilhados externamente e acione alertas e remediações.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/azip-integration",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 60
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Purview.\nSua empresa tem um projeto chamado Project1.\nVocê precisa identificar todas as mensagens de e-mail que contenham a palavra Project1 na linha de assunto. A solução deve pesquisar apenas as caixas de correio dos usuários que trabalharam no Project1.\nO que você deve fazer?",
    "opcoes": [
      "Executar uma pesquisa de dados do usuário (user data search).",
      "Criar uma disposição de gerenciamento de registros (records management disposition).",
      "Executar uma pesquisa de auditoria (audit search).",
      "Executar uma pesquisa de conteúdo (content search)."
    ],
    "resposta": 3,
    "explicacao": "A ferramenta Pesquisa de conteúdo (Content search) no Microsoft Purview permite pesquisar o conteúdo de e-mails (incluindo linha de assunto) especificando caixas de correio individuais como escopo. A pesquisa de auditoria registra atividades administrativas e de usuários, mas não pesquisa palavras-chave no conteúdo das mensagens.",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-content-search",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 61
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Defender XDR.\nVocê descobre que, quando o Microsoft Defender para Ponto de Extremidade gera alertas para um arquivo executável comumente usado, isso causa fadiga de alertas.\nVocê precisa ajustar (tune) os alertas.\nQuais duas ações uma regra de ajuste de alertas (alert tuning rule) pode executar para os alertas? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "excluir (delete)",
      "ocultar (hide)",
      "resolver (resolve)",
      "mesclar (merge)",
      "atribuir (assign)"
    ],
    "respostas": [1, 2],
    "explicacao": "As regras de ajuste de alertas (alert tuning) no Microsoft Defender XDR permitem reduzir a fadiga de alertas configurando automaticamente a ação de ocultar (hide) ou resolver (resolve) alertas recorrentes que correspondam às condições especificadas. Excluir, mesclar e atribuir não são ações de regras de ajuste de alertas.",
    "link": "https://learn.microsoft.com/pt-br/defender-xdr/alert-tuning",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 62
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Microsoft 365 e 1.000 dispositivos Windows que possuem um antivírus de terceiros instalado e o Microsoft Defender Antivírus em modo passivo.\nVocê precisa garantir que os dispositivos estejam protegidos contra artefatos maliciosos não detectados pelo antivírus de terceiros.\nSolução: Você configura a detecção e resposta de ponto de extremidade (EDR) no modo de bloqueio (block mode).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "O EDR no modo de bloqueio foi projetado especificamente para ambientes em que um antivírus de terceiros é a solução principal e o Microsoft Defender Antivírus opera em modo passivo. Ele permite que o Microsoft Defender para Ponto de Extremidade bloqueie e corrija artefatos maliciosos pós-violação que passaram despercebidos pelo antivírus de terceiros.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/edr-in-block-mode",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Microsoft 365 e 1.000 dispositivos Windows que possuem um antivírus de terceiros instalado e o Microsoft Defender Antivírus em modo passivo.\nVocê precisa garantir que os dispositivos estejam protegidos contra artefatos maliciosos não detectados pelo antivírus de terceiros.\nSolução: Você configura o Acesso controlado a pastas (Controlled folder access).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "O Acesso controlado a pastas protege diretórios específicos contra alterações não autorizadas por ransomware, mas exige o Microsoft Defender Antivírus em modo ativo e não remedia artefatos maliciosos gerais ignorados por antivírus de terceiros. A solução correta é habilitar o EDR no modo de bloqueio.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/edr-in-block-mode",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Microsoft 365 e 1.000 dispositivos Windows que possuem um antivírus de terceiros instalado e o Microsoft Defender Antivírus em modo passivo.\nVocê precisa garantir que os dispositivos estejam protegidos contra artefatos maliciosos não detectados pelo antivírus de terceiros.\nSolução: Você habilita a investigação e resposta automatizadas (AIR).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Habilitar apenas a investigação e resposta automatizadas (AIR) não garante o bloqueio imediato de artefatos maliciosos quando o Microsoft Defender Antivírus está em modo passivo. Para bloquear e remediar ameaças perdidas pelo antivírus de terceiros nesse cenário, é necessário configurar o EDR no modo de bloqueio.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/edr-in-block-mode",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 65
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Defender XDR.\nVocê precisa implementar regras de engodo (deception rules). A solução deve garantir que você possa limitar o escopo das regras.\nO que você deve criar primeiro?",
    "opcoes": [
      "Grupos de dispositivos (device groups)",
      "Marcas de dispositivo (device tags)",
      "Marcas de entidade honeytoken (honeytoken entity tags)",
      "Marcas de entidade confidencial (sensitive entity tags)"
    ],
    "resposta": 1,
    "explicacao": "Na capacidade de engodo (deception) do Microsoft Defender XDR, o escopo de implantação das regras de engodo (iscas e chamarizes) é segmentado utilizando marcas de dispositivo (device tags), permitindo escolher exatamente em quais máquinas as iscas serão aplicadas.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/deception-overview",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 66
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê tem uma assinatura do Microsoft 365 e 1.000 dispositivos Windows integrados ao Microsoft Defender para Ponto de Extremidade, que possuem um antivírus de terceiros instalado e o Microsoft Defender Antivírus em modo passivo.\nVocê precisa garantir que os dispositivos estejam protegidos contra artefatos maliciosos não detectados pelo antivírus de terceiros.\nSolução: Você habilita a Resposta em Tempo Real (Live Response).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "A Resposta em Tempo Real (Live Response) fornece apenas acesso de shell remoto para investigação e remediação manual sob demanda, não oferecendo proteção automática contra artefatos maliciosos não detectados pelo antivírus de terceiros. A solução adequada é o EDR no modo de bloqueio.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/edr-in-block-mode",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 67
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê usa o Microsoft Defender for Cloud (anteriormente Azure Security Center) e recebe um alerta de segurança.\nVocê precisa exibir recomendações para resolver o alerta no Microsoft Defender for Cloud.\nSolução: Em Alertas de segurança (Security alerts), você seleciona o alerta, seleciona Executar ação (Take Action) e expande a seção Evitar ataques futuros (Prevent future attacks).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "A seção Evitar ataques futuros (Prevent future attacks) apresenta recomendações de endurecimento para prevenir incidentes semelhantes no futuro, não as etapas para resolver o alerta atual. Para visualizar orientações para resolver o alerta existente, deve-se expandir a seção Mitigar a ameaça (Mitigate the threat).",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/managing-and-responding-alerts",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 68
  {
    "tipo": "unica",
    "texto": "Você recebe um alerta do Microsoft Defender para Key Vault.\nVocê descobre que o alerta foi gerado a partir de vários endereços IP suspeitos.\nVocê precisa reduzir o risco de vazamento de segredos do Key Vault enquanto investiga o problema. A solução deve ser implementada o mais rápido possível e minimizar o impacto sobre usuários legítimos.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Modificar as configurações de controle de acesso do cofre de chaves.",
      "Habilitar o firewall do Key Vault.",
      "Criar um grupo de segurança de aplicativo (ASG).",
      "Modificar a política de acesso do cofre de chaves."
    ],
    "resposta": 1,
    "explicacao": "Habilitar o firewall do Azure Key Vault bloqueia imediatamente o acesso a partir de endereços IP suspeitos e externos não autorizados, permitindo liberar apenas redes virtuais e IPs confiáveis dos usuários legítimos, contendo o risco de vazamento rapidamente durante a investigação.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/network-security",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 69
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure com o Microsoft Defender for Cloud habilitado para todos os tipos de recursos compatíveis.\nVocê cria um aplicativo lógico do Azure chamado LA1 e planeja usá-lo para remediar automaticamente os riscos de segurança detectados no Microsoft Defender for Cloud.\nVocê precisa testar LA1 no Microsoft Defender for Cloud.\nO que você deve fazer? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Definir o gatilho de LA1 como:",
        "opcoes": [
          "Quando uma recomendação do Microsoft Defender for Cloud (Azure Security Center) for criada ou disparada",
          "Quando um alerta do Microsoft Defender for Cloud (Azure Security Center) for criado ou disparado",
          "Quando uma resposta a um alerta do Microsoft Defender for Cloud (Azure Security Center) for disparada"
        ],
        "resposta": 0
      },
      {
        "requisito": "Disparar a execução de LA1 em:",
        "opcoes": [
          "Recomendações (Recommendations)",
          "Automação de fluxo de trabalho (Workflow automation)",
          "Alertas de segurança (Security alerts)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A automação de resposta no Microsoft Defender for Cloud integra aplicativos lógicos (Logic Apps) por meio de conectores com gatilhos dedicados para recomendações ou alertas de segurança. A execução do fluxo pode ser validada diretamente a partir dos alertas de segurança ou recomendações no portal.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/workflow-automation",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 70
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura que usa o Microsoft Defender for Cloud e possui 100 máquinas virtuais em um grupo de recursos chamado RG1.\nVocê atribui a função Administrador de Segurança (Security Admin) a um novo usuário chamado SecAdmin1.\nVocê precisa garantir que SecAdmin1 possa aplicar correções rápidas (quick fixes) às máquinas virtuais usando o Microsoft Defender for Cloud. A solução deve usar o princípio de privilégio mínimo.\nQual função você deve atribuir a SecAdmin1?",
    "opcoes": [
      "A função Leitor de Segurança (Security Reader) para a assinatura",
      "A função Colaborador (Contributor) para a assinatura",
      "A função Colaborador (Contributor) para RG1",
      "A função Proprietário (Owner) para RG1"
    ],
    "resposta": 2,
    "explicacao": "Para aplicar correções rápidas (quick fixes) em recursos específicos, é necessária permissão de gravação sobre esses recursos, fornecida pela função Colaborador (Contributor). Atribuir Colaborador apenas no escopo do grupo de recursos RG1 — em vez de toda a assinatura ou Proprietário — atende rigorosamente ao princípio de privilégio mínimo.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/permissions",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 71
  {
    "tipo": "multipla",
    "texto": "Você provisiona uma máquina virtual Linux em uma nova assinatura do Azure, habilita o Microsoft Defender for Cloud e integra a máquina virtual a ele.\nVocê precisa verificar se um ataque na máquina virtual dispara um alerta no Microsoft Defender for Cloud.\nQuais dois comandos Bash você deve executar na máquina virtual? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "cp /bin/echo ./asc_alerttest_662jfi039n",
      "./alerttest testing eicar pipe",
      "cp /bin/echo ./alerttest",
      "./asc_alerttest_662jfi039n testing eicar pipe"
    ],
    "respostas": [0, 3],
    "explicacao": "Para validar a geração de alertas em VMs Linux no Microsoft Defender for Cloud, a Microsoft fornece um procedimento de simulação seguro: copiar o binário inofensivo /bin/echo com o nome específico ./asc_alerttest_662jfi039n e executá-lo com os argumentos testing eicar pipe. Essa assinatura de nome e parâmetros é reconhecida pelo agente para gerar um alerta de teste.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/alert-validation",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 72
  {
    "tipo": "unica",
    "texto": "Você cria uma assinatura do Azure chamada sub1 e, nela, um workspace do Log Analytics chamado workspace1.\nVocê habilita o Microsoft Defender for Cloud e o configura para usar workspace1.\nVocê precisa coletar logs de eventos de segurança das máquinas virtuais do Azure que se reportam a workspace1.\nO que você deve fazer?",
    "opcoes": [
      "No Microsoft Defender for Cloud, habilitar a coleta de dados (data collection).",
      "Em sub1, registrar um provedor.",
      "No Microsoft Defender for Cloud, criar uma Automação de fluxo de trabalho.",
      "Em workspace1, criar uma pasta de trabalho (workbook)."
    ],
    "resposta": 0,
    "explicacao": "Para coletar logs brutos de eventos de segurança das máquinas virtuais do Azure e enviá-los ao workspace do Log Analytics configurado, é necessário habilitar a coleta de dados (data collection) nas configurações de ambiente do Microsoft Defender for Cloud.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/enable-data-collection",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 73
  {
    "tipo": "dragdrop",
    "texto": "Você cria uma nova assinatura do Azure e começa a coletar logs para o Azure Monitor.\nVocê precisa configurar o Microsoft Defender for Cloud para detectar possíveis ameaças relacionadas a entradas de endereços IP suspeitos em máquinas virtuais do Azure. A solução deve validar a configuração.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Alterar o limite de severidade de alertas para e-mails para Médio." },
      { "label": "Copiar um arquivo executável em uma máquina virtual e renomeá-lo como ASC_AlertTest_662jfi039N.exe." },
      { "label": "Habilitar o Microsoft Defender for Cloud para a assinatura." },
      { "label": "Alterar o limite de severidade de alertas para e-mails para Baixo." },
      { "label": "Executar o arquivo executável e especificar os argumentos apropriados." },
      { "label": "Renomear o arquivo executável como AlertTest.exe." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Habilitar o Microsoft Defender for Cloud para a assinatura."],
      "2": ["Copiar um arquivo executável em uma máquina virtual e renomeá-lo como ASC_AlertTest_662jfi039N.exe."],
      "3": ["Executar o arquivo executável e especificar os argumentos apropriados."]
    },
    "explicacao": "Para habilitar e validar alertas de ameaças em VMs Windows no Microsoft Defender for Cloud, primeiro ativa-se o plano do Defender na assinatura; em seguida, copia-se um executável (como cmd.exe) renomeando-o exatamente como ASC_AlertTest_662jfi039N.exe; por fim, executa-se o arquivo com os argumentos de teste (por exemplo, -foo) para disparar o alerta de validação.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/alert-validation",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 74
  {
    "tipo": "unica",
    "texto": "Sua empresa usa o Microsoft Defender for Cloud.\nA equipe de operações de segurança informa que NÃO está recebendo notificações por e-mail para alertas de segurança.\nO que você deve configurar no Microsoft Defender for Cloud para habilitar as notificações por e-mail?",
    "opcoes": [
      "Soluções de segurança (Security solutions)",
      "Política de segurança (Security policy)",
      "Preços e configurações (Pricing & settings)",
      "Alertas de segurança (Security alerts)",
      "Microsoft Defender"
    ],
    "resposta": 2,
    "explicacao": "As notificações por e-mail de alertas de segurança (endereços destinatários, funções notificadas e nível mínimo de severidade) são configuradas em Preços e configurações (Pricing & settings — atualmente também acessado via Configurações de ambiente > Notificações por email) para a assinatura selecionada.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/configure-email-notifications",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 75
  {
    "tipo": "dragdrop",
    "texto": "Você tem recursos no Azure e no Google Cloud.\nVocê precisa ingerir dados do Google Cloud Platform (GCP) no Microsoft Defender for Cloud.\nEm qual ordem você deve executar as cinco ações?",
    "itens": [
      { "label": "Habilitar o Security Health Analytics." },
      { "label": "No Microsoft Defender for Cloud, adicionar conectores de nuvem." },
      { "label": "Configurar o GCP Security Command Center." },
      { "label": "Criar uma conta de serviço dedicada e uma chave privada." },
      { "label": "Habilitar a API do GCP Security Command Center." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Configurar o GCP Security Command Center."],
      "2": ["Habilitar o Security Health Analytics."],
      "3": ["Habilitar a API do GCP Security Command Center."],
      "4": ["Criar uma conta de serviço dedicada e uma chave privada."],
      "5": ["No Microsoft Defender for Cloud, adicionar conectores de nuvem."]
    },
    "explicacao": "Na integração legada do GCP ao Microsoft Defender for Cloud via Security Command Center (SCC), configura-se primeiro o GCP SCC, habilita-se o verificador Security Health Analytics para gerar descobertas, ativa-se a API do SCC para acesso programático, cria-se uma conta de serviço com chave privada para autenticação e, por fim, adiciona-se o conector de nuvem no Microsoft Defender for Cloud.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/quickstart-onboard-gcp",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 76
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê usa o Microsoft Defender for Cloud (anteriormente Azure Security Center) e recebe um alerta de segurança.\nVocê precisa exibir recomendações para resolver o alerta no Microsoft Defender for Cloud.\nSolução: Em Conformidade regulatória (Regulatory compliance), você baixa o relatório.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "O relatório de Conformidade regulatória apresenta a postura geral da assinatura em relação a normas e padrões (como ISO 27001, CIS, PCI-DSS), não as etapas de correção específicas para um alerta de segurança individual. Para resolver o alerta, deve-se abrir o alerta em Alertas de segurança e revisar a guia Executar ação > Mitigar a ameaça.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/managing-and-responding-alerts",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 77
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão contém uma solução única que pode ou não atender às metas declaradas.\n\nVocê usa o Microsoft Defender for Cloud (anteriormente Azure Security Center) e recebe um alerta de segurança.\nVocê precisa exibir recomendações para resolver o alerta no Microsoft Defender for Cloud.\nSolução: Em Alertas de segurança (Security alerts), você seleciona o alerta, seleciona Executar ação (Take Action) e expande a seção Mitigar a ameaça (Mitigate the threat).\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Ao abrir um alerta em Alertas de segurança e navegar para Executar ação (Take Action) > Mitigar a ameaça (Mitigate the threat), o Microsoft Defender for Cloud exibe as etapas manuais e recomendações diretas necessárias para investigar e resolver o alerta ativo.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/managing-and-responding-alerts",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 78
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure com o Microsoft Defender for Cloud habilitado para todos os tipos de recursos compatíveis.\nVocê precisa configurar a exportação contínua (continuous export) de alertas de alta severidade para permitir sua recuperação por uma solução SIEM de terceiros.\nPara qual serviço você deve exportar os alertas?",
    "opcoes": [
      "Azure Cosmos DB",
      "Azure Event Grid",
      "Hubs de Eventos do Azure (Azure Event Hubs)",
      "Azure Data Lake"
    ],
    "resposta": 2,
    "explicacao": "O recurso de exportação contínua do Microsoft Defender for Cloud oferece suporte a dois destinos nativos: um workspace do Log Analytics ou um namespace de Hubs de Eventos do Azure (Azure Event Hubs). Para integração com soluções SIEM de terceiros, utiliza-se o Azure Event Hubs.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/continuous-export",
    "dominio": "Gerenciar um ambiente de operações de segurança",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 79
  {
    "tipo": "unica",
    "texto": "Você é responsável por responder a alertas do Microsoft Defender para Key Vault.\nDurante a investigação de um alerta, você descobre tentativas não autorizadas de acessar um cofre de chaves a partir de um nó de saída Tor.\nO que você deve configurar para mitigar a ameaça?",
    "opcoes": [
      "Firewalls e redes virtuais do Key Vault",
      "Permissões do Microsoft Entra ID",
      "Controle de acesso baseado em função (RBAC) para o cofre de chaves",
      "As configurações de política de acesso do cofre de chaves"
    ],
    "resposta": 0,
    "explicacao": "Para bloquear o acesso ao Azure Key Vault originado de endereços IP públicos não confiáveis, como nós de saída da rede Tor, deve-se restringir o tráfego de rede configurando Firewalls e redes virtuais do Key Vault para negar acesso público por padrão e permitir apenas redes confiáveis.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/network-security",
    "dominio": "Gerenciar a resposta a incidentes",
    "simulado": "sc-200-2026-bloco01"
  },
  // Questao 80
  {
    "tipo": "comboboxs",
    "texto": "Você precisa usar um modelo do Azure Resource Manager (ARM) para criar uma automação de fluxo de trabalho que disparará uma remediação automática quando alertas de segurança específicos forem recebidos pelo Microsoft Defender for Cloud:\n\n\"resources\": [\n  {\n    \"type\": \"[Provedor 1]/automations\",\n    \"apiVersion\": \"2019-01-01-preview\",\n    \"name\": \"[parameters('name')]\",\n    \"location\": \"[parameters('location')]\",\n    \"properties\": {\n      \"isEnabled\": true,\n      \"actions\": [\n        {\n          \"actionType\": \"LogicApp\",\n          \"logicAppResourceId\": \"[resourceId('[Provedor 2]/workflows', parameters('appName'))]\",\n          \"uri\": \"[listCallbackURL(resourceId(parameters('subscriptionId'), parameters('resourceGroupName'), '[Provedor 2]/workflows/triggers', parameters('appName'), 'manual'), '2019-05-01').value]\"\n        }\n      ]\n    }\n  }\n]\n\nSelecione os provedores de recursos apropriados para completar o modelo ARM.",
    "pares": [
      {
        "requisito": "Provedor 1 (tipo de recurso de automação do Defender for Cloud — /automations):",
        "opcoes": ["Microsoft.Automation", "Microsoft.Logic", "Microsoft.Security"],
        "resposta": 2
      },
      {
        "requisito": "Provedor 2 (tipo de recurso do aplicativo lógico — /workflows/triggers):",
        "opcoes": ["Microsoft.Automation", "Microsoft.Logic", "Microsoft.Security"],
        "resposta": 1
      }
    ],
    "explicacao": "As regras de automação de fluxo de trabalho do Microsoft Defender for Cloud são provisionadas pelo provedor de recursos Microsoft.Security/automations. Já os aplicativos lógicos (Logic Apps) e seus gatilhos utilizados na ação de resposta pertencem ao provedor Microsoft.Logic/workflows.",
    "link": "https://learn.microsoft.com/pt-br/azure/defender-for-cloud/workflow-automation",
    "dominio": "Configurar proteções e detecções",
    "simulado": "sc-200-2026-bloco01"
  }
];