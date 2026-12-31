export const questoes = [
  // Questao 01
  {
    "tipo": "simnao",
    "texto": "Estudo de Caso — ADatum Corporation:\nA ADatum possui um domínio Active Directory local (adatum.com) e um locatário híbrido do Microsoft Entra ID com assinatura Microsoft 365 E5.\n• Usuários: User1 (Cloud Device Administrator; GroupA), User2 (Microsoft Entra Joined Device Local Administrator; GroupB), User3 (Global Reader; GroupA, GroupB), User4 (Global Administrator; Group1).\n• Dispositivos Windows 10 (ingressados no Microsoft Entra e registrados no Intune): Device1 (Corporativo; Group1; BitLocker=Sim, Secure Boot=Não), Device2 (Corporativo; Group1, Group2; BitLocker=Sim, Secure Boot=Sim), Device3 (Pessoal; Group1; BitLocker=Não, Secure Boot=Não), Device4 (Pessoal; Group2; BitLocker=Não, Secure Boot=Sim), Device5 (Corporativo; Group3; BitLocker=Sim, Secure Boot=Não). Todos possuem o arquivo C:\\AppA.exe e a pasta D:\\Folder1.\n• Perfil de proteção de ponto de extremidade (Protection1) com Acesso a pastas controlado (Controlled folder access): Proteção de pastas = Habilitada; Aplicativos permitidos = C:\\*\\AppA.exe; Pastas protegidas adicionais = D:\\Folder1; Atribuído a = Group2, GroupB.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode criar um arquivo chamado D:\\Folder1\\file1.txt no Device4 usando o Bloco de Notas (Notepad).",
      "User2 pode remover D:\\Folder1 da lista de pastas protegidas no Device2.",
      "User3 pode criar um arquivo chamado C:\\Users\\User3\\Desktop\\file1.txt no Device2 executando um script personalizado do Windows PowerShell."
    ],
    "respostas": [false, true, false],
    "explicacao": "No primeiro item, o perfil Protection1 aplica o Acesso a pastas controlado ao Group2 (do qual o Device4 é membro), protegendo D:\\Folder1 e permitindo acesso apenas ao aplicativo C:\\*\\AppA.exe; assim, o Bloco de Notas é impedido de gravar nessa pasta (Não). No segundo item, o User2 possui a função Microsoft Entra Joined Device Local Administrator, o que lhe concede privilégios de administrador local no Device2, permitindo alterar configurações locais de pastas protegidas conforme o cenário avaliado (Sim). No terceiro item, a pasta Área de Trabalho (Desktop) é protegida por padrão pelo Acesso a pastas controlado aplicado ao Device2 (Group2) e ao User3 (GroupB), bloqueando a gravação por um script PowerShell personalizado não listado como permitido (Não).",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/controlled-folders",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 02
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — ADatum Corporation:\nA ADatum possui cinco dispositivos Windows 10 ingressados no Microsoft Entra ID e registrados no Microsoft Intune:\n• Device1: Corporativo, membro de Group1\n• Device2: Corporativo, membro de Group1 e Group2\n• Device3: Pessoal, membro de Group1\n• Device4: Pessoal, membro de Group2\n• Device5: Corporativo, membro de Group3\nAtualmente, nenhum dispositivo foi implantado usando o Windows Autopilot. A empresa configurou o perfil de implantação do Windows Autopilot Profile1 com a opção \"Converter todos os dispositivos de destino para o Autopilot\" definida como Sim, atribuído aos grupos incluídos: Group1 e grupos excluídos: Group2.\n\nQuais dispositivos são registrados usando o serviço de implantação do Windows Autopilot?",
    "opcoes": [
      "Device1 apenas",
      "Device3 apenas",
      "Device1 e Device3 apenas",
      "Device1, Device2 e Device3"
    ],
    "resposta": 0,
    "explicacao": "A opção \"Converter todos os dispositivos de destino para o Autopilot\" registra automaticamente no serviço Windows Autopilot apenas dispositivos corporativos (corporate-owned) que executam uma versão compatível do Windows e estão registrados em MDM (Intune). Como o Profile1 inclui o Group1 e exclui o Group2, o Device2 é excluído. O Device3 pertence ao Group1, mas é de propriedade pessoal (personally-owned), não sendo elegível para conversão. Portanto, apenas o Device1 é registrado.",
    "link": "https://learn.microsoft.com/pt-br/autopilot/automatic-registration",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 03
  {
    "tipo": "simnao",
    "texto": "Estudo de Caso — ADatum Corporation:\nOs dispositivos Windows 10 registrados no Microsoft Intune estão configurados da seguinte forma:\n• Device1: membro de Group1; BitLocker = Sim; Inicialização Segura (Secure Boot) = Não\n• Device2: membro de Group1 e Group2; BitLocker = Sim; Secure Boot = Sim\n• Device3: membro de Group1; BitLocker = Não; Secure Boot = Não\n• Device4: membro de Group2; BitLocker = Não; Secure Boot = Sim\n• Device5: membro de Group3; BitLocker = Sim; Secure Boot = Não\nAs políticas de conformidade do Intune são:\n• Policy1: Exigir apenas BitLocker (atribuída a Group1)\n• Policy2: Exigir apenas Secure Boot (atribuída a Group1)\n• Policy3: Exigir BitLocker e Secure Boot (atribuída a Group2)\nNas configurações integradas de política de conformidade do Intune, a opção \"Marcar dispositivos sem política de conformidade atribuída como\" está definida como Compatível (Compliant).\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Device1 é marcado como compatível.",
      "Device4 é marcado como compatível.",
      "Device5 é marcado como compatível."
    ],
    "respostas": [false, false, true],
    "explicacao": "O Device1 pertence ao Group1 e recebe Policy1 (BitLocker) e Policy2 (Secure Boot); como não tem Secure Boot habilitado, falha na Policy2 e é marcado como não compatível (Não). O Device4 pertence ao Group2 e recebe a Policy3 (exige BitLocker e Secure Boot); como não possui BitLocker habilitado, é marcado como não compatível (Não). O Device5 pertence apenas ao Group3, que não possui nenhuma política de conformidade atribuída; como a configuração integrada do Intune marca dispositivos sem política atribuída como compatíveis, o Device5 é marcado como compatível (Sim).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/device-compliance-get-started",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 04
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — ADatum Corporation:\nA ADatum possui cinco dispositivos Windows 10 registrados no Microsoft Intune:\n• Device1: Corporativo, Group1, Marca de escopo: Default\n• Device2: Corporativo, Group1 e Group2, Marca de escopo: Tag2\n• Device3: Pessoal, Group1, Marca de escopo: Tag1\n• Device4: Pessoal, Group2, Marca de escopo: Tag2\n• Device5: Corporativo, Group3, Marca de escopo: Default\nVocê implementa o perfil de configuração de limite de rede chamado Boundary1 conforme as alterações planejadas:\n• Limite de rede: 192.168.1.0/24\n• Marcas de escopo (Scope tags): Tag1\n• Grupos incluídos: Group1, Group2\n\nEm quais dispositivos o limite de rede 192.168.1.0/24 é aplicado?",
    "opcoes": [
      "Device2 apenas",
      "Device3 apenas",
      "Device1, Device2 e Device5 apenas",
      "Device1, Device2, Device3 e Device4 apenas"
    ],
    "resposta": 3,
    "explicacao": "As marcas de escopo (scope tags) no Microsoft Intune controlam apenas a visibilidade administrativa baseada em RBAC para administradores e não restringem a atribuição de políticas aos dispositivos. Como o perfil Boundary1 está atribuído a Group1 e Group2, ele é aplicado a todos os dispositivos membros desses grupos — tanto corporativos quanto pessoais —, ou seja, Device1, Device2, Device3 e Device4. O Device5 pertence apenas ao Group3 e não recebe o perfil.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/fundamentals/scope-tags",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 05
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 e usa o Microsoft Intune Suite para gerenciar dispositivos. Você possui uma política de proteção de aplicativo para iOS configurada da seguinte forma:\n• Requisitos de acesso: PIN para acesso = Exigir; Substituir biometria por PIN após tempo limite = Exigir (Tempo limite = 30 minutos de inatividade); Credenciais de conta corporativa ou de estudante para acesso = Exigir; Verificar novamente os requisitos de acesso após minutos de inatividade = 30.\n• Inicialização condicional: Máximo de tentativas de PIN = 5 -> Ação: Redefinir PIN (Reset PIN); Período de carência offline = 720 -> Bloquear acesso (minutos); Período de carência offline = 90 -> Apagar dados (dias); Dispositivos com jailbreak/root -> Bloquear acesso.\n\nSelecione a opção de resposta que completa corretamente cada declaração com base nas configurações apresentadas.",
    "pares": [
      {
        "requisito": "Após 30 minutos de inatividade, o usuário será solicitado a fornecer:",
        "opcoes": [
          "apenas as credenciais da conta",
          "apenas o PIN",
          "o PIN e as credenciais da conta"
        ],
        "resposta": 2
      },
      {
        "requisito": "Inserir o PIN incorreto cinco vezes irá:",
        "opcoes": [
          "bloquear o acesso",
          "redefinir o PIN do aplicativo",
          "redefinir o PIN do dispositivo",
          "apagar os dados da empresa"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Como tanto \"PIN para acesso\" (com substituição de biometria após 30 minutos) quanto \"Credenciais de conta corporativa ou de estudante para acesso\" estão definidos como Exigir, e a verificação dos requisitos de acesso ocorre após 30 minutos de inatividade, o usuário precisará fornecer o PIN e as credenciais da conta. Na seção de inicialização condicional, o limite de 5 tentativas máximas de PIN aciona a ação \"Redefinir PIN\", que solicita ao usuário reautenticar-se para redefinir o PIN do aplicativo (e não o PIN do dispositivo).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/app-protection-policy-settings-ios",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 06
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 e um computador que executa o Windows 11. Você precisa criar uma instalação personalizada do Microsoft 365 Apps para grandes empresas.\n\nQuais quatro ações você deve executar em sequência? Organize as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Executar setup.exe e especificar o parâmetro /packager." },
      { "label": "Baixar a Ferramenta de Implantação do Office (ODT) da Microsoft e executar o arquivo executável (.exe) de autoextração." },
      { "label": "Editar o arquivo de configuração XML." },
      { "label": "Executar setup.exe e especificar o parâmetro /download." },
      { "label": "Executar setup.exe e especificar o parâmetro /configure." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Baixar a Ferramenta de Implantação do Office (ODT) da Microsoft e executar o arquivo executável (.exe) de autoextração."],
      "2": ["Editar o arquivo de configuração XML."],
      "3": ["Executar setup.exe e especificar o parâmetro /download."],
      "4": ["Executar setup.exe e especificar o parâmetro /configure."]
    },
    "explicacao": "Para personalizar a implantação do Microsoft 365 Apps com a Ferramenta de Implantação do Office (ODT), primeiro baixa-se e extrai-se o executável da ODT (obtendo o setup.exe e os arquivos XML de exemplo). Em seguida, edita-se o arquivo XML para definir aplicativos, idiomas, arquitetura e canal de atualização. Depois, executa-se setup.exe com o parâmetro /download para baixar os arquivos de instalação e, por fim, executa-se setup.exe com /configure para aplicar a instalação personalizada. O parâmetro /packager é usado apenas para pacotes App-V.",
    "link": "https://learn.microsoft.com/pt-br/deployoffice/overview-office-deployment-tool",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 07
  {
    "tipo": "unica",
    "texto": "Você possui dispositivos registrados no Microsoft Intune conforme mostrado abaixo:\n• Device1: Windows 10\n• Device2: Windows 11\n• Device3: Android\n• Device4: iOS\n\nEm quais dispositivos você pode aplicar políticas de configuração de aplicativo (app configuration policies)?",
    "opcoes": [
      "Device2 apenas",
      "Device1 e Device2 apenas",
      "Device3 e Device4 apenas",
      "Device2, Device3 e Device4 apenas",
      "Device1, Device2, Device3 e Device4"
    ],
    "resposta": 2,
    "explicacao": "No Microsoft Intune, as políticas de configuração de aplicativo (app configuration policies) são projetadas para fornecer definições de configuração específicas para aplicativos executados em dispositivos iOS/iPadOS e Android (tanto em dispositivos gerenciados quanto em aplicativos gerenciados). Elas não se aplicam a dispositivos Windows 10 ou Windows 11. Portanto, apenas Device3 (Android) e Device4 (iOS) são compatíveis.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/app-configuration-policies-overview",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 08
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com que contém os seguintes dispositivos registrados no Microsoft Intune:\n• Device1: Windows 10\n• Device2: Android 8.0\n• Device3: Android 9\n• Device4: iOS 11.0\n• Device5: iOS 11.4.1\nTodos os dispositivos possuem um aplicativo chamado App1. Você precisa impedir que os usuários copiem dados do App1 e colem esses dados em outros aplicativos.\n\nQual tipo de política e quantas políticas no mínimo você deve criar no Intune?",
    "pares": [
      {
        "requisito": "Tipo de política:",
        "opcoes": [
          "Política de configuração de aplicativo",
          "Política de proteção de aplicativo",
          "Política de Acesso Condicional",
          "Política de conformidade de dispositivo"
        ],
        "resposta": 1
      },
      {
        "requisito": "Número mínimo de políticas:",
        "opcoes": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "As políticas de proteção de aplicativo (app protection policies / MAM) controlam como os dados corporativos são acessados e compartilhados dentro dos aplicativos, permitindo restringir ações de recortar, copiar e colar. Como cada política de proteção de aplicativo no Intune é específica para uma única plataforma, são necessárias no mínimo 3 políticas para cobrir todos os dispositivos listados: uma para Windows, uma para Android e uma para iOS/iPadOS.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/app-protection-policy",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 09
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune Suite para gerenciar dispositivos. Você planeja implantar dois aplicativos chamados App1 e App2 em todos os dispositivos Windows, e o App1 deve ser instalado antes do App2. No centro de administração do Intune, você cria e implanta dois aplicativos do Windows (Win32).\n\nPara garantir que o App1 seja instalado antes do App2 em todos os dispositivos, o que você deve configurar?",
    "opcoes": [
      "as configurações de implantação do App1",
      "um grupo dinâmico de dispositivos",
      "uma regra de detecção",
      "as configurações de implantação do App2"
    ],
    "resposta": 3,
    "explicacao": "Para impor uma ordem de instalação entre aplicativos Win32 no Microsoft Intune, você configura uma dependência (Dependency) nas propriedades/configurações de implantação do aplicativo dependente — neste caso, o App2 — especificando o App1 como pré-requisito com instalação automática habilitada. Regras de detecção apenas verificam se um aplicativo já está presente, e grupos dinâmicos não controlam ordem de instalação.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/apps-win32-add",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft Intune com os seguintes dispositivos registrados:\n• Device1: Android 8.1.0\n• Device2: Android 9\n• Device3: iOS 11.4.1\n• Device4: iOS 12.3.1\n• Device5: iOS 12.3.2\nUm aplicativo chamado App1 está instalado em cada dispositivo.\n\nQual é o número mínimo de políticas de configuração de aplicativo necessárias para gerenciar o App1?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "resposta": 1,
    "explicacao": "No Microsoft Intune, as políticas de configuração de aplicativo são criadas por plataforma de sistema operacional, e não por versão individual do sistema operacional ou por dispositivo. Como os cinco dispositivos estão distribuídos em apenas duas plataformas (Android e iOS), são necessárias no mínimo 2 políticas de configuração de aplicativo: uma para Android e outra para iOS/iPadOS.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/app-configuration-policies-overview",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 11
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 100 dispositivos iOS registrados no Microsoft Intune. Você precisa implantar um aplicativo de linha de negócios (LOB) personalizado nos dispositivos usando o Intune.\n\nQual extensão você deve selecionar para o arquivo de pacote do aplicativo?",
    "opcoes": [
      ".intunemac",
      ".ipa",
      ".apk",
      ".appx"
    ],
    "resposta": 1,
    "explicacao": "Os pacotes de aplicativos de linha de negócios (LOB) para iOS/iPadOS no Microsoft Intune utilizam a extensão .ipa. A extensão .intunemac é usada para aplicativos macOS encapsulados, .apk é usada para aplicativos Android e .appx é usada para aplicativos do Windows.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/lob-apps-ios",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém um usuário chamado User1 e um aplicativo Web chamado App1. O App1 deve aceitar apenas solicitações de autenticação moderna.\nVocê planeja criar uma política de Acesso Condicional chamada CAPolicy1 com as seguintes configurações:\n• Usuários ou identidades de carga de trabalho: User1\n• Aplicativos na nuvem ou ações: App1\n• Controles de acesso (Conceder): Bloquear acesso\n\nVocê precisa bloquear apenas solicitações de autenticação herdada (legacy authentication) para o App1. Qual condição você deve adicionar à CAPolicy1?",
    "opcoes": [
      "Filtrar dispositivos (Filter for devices)",
      "Plataformas de dispositivo (Device platforms)",
      "Risco de usuário (User risk)",
      "Risco de entrada (Sign-in risk)",
      "Aplicativos cliente (Client apps)"
    ],
    "resposta": 4,
    "explicacao": "Para direcionar uma política de Acesso Condicional especificamente para solicitações de autenticação herdada, você deve configurar a condição \"Aplicativos cliente\" (Client apps) selecionando \"Clientes do Exchange ActiveSync\" e \"Outros clientes\" (que englobam protocolos legados como POP, IMAP e SMTP), mantendo o controle de concessão como Bloquear acesso.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/block-legacy-authentication",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 13
  {
    "tipo": "multipla",
    "texto": "Todos os usuários têm os aplicativos do Microsoft 365 implantados. Você precisa configurar os aplicativos do Microsoft 365 para atender aos seguintes requisitos:\n• Habilitar a instalação automática do WebView2 Runtime.\n• Impedir que os usuários enviem comentários (feedback).\n\nQuais duas seções você deve configurar no centro de administração do Microsoft 365 Apps? Cada resposta correta vale um ponto.",
    "opcoes": [
      "Monthly Enterprise (Servicing)",
      "Device Configuration (Customization)",
      "Policy Management (Customization)",
      "What's New Management (Customization)",
      "Apps Health (Health)",
      "Security Update Status (Health)",
      "OneDrive Sync (Health)",
      "Service Health (Health)",
      "Inventory"
    ],
    "resposta": undefined,
    "respostas": [1, 2],
    "explicacao": "No centro de administração do Microsoft 365 Apps, a instalação automática do WebView2 Runtime é configurada em Personalização (Customization) > Configuração de Dispositivo (Device Configuration), nas configurações de Aplicativos Modernos. Já a restrição para impedir o envio de comentários (feedback) pelos usuários é gerenciada por meio do Serviço de Política de Nuvem em Personalização (Customization) > Gerenciamento de Política (Policy Management).",
    "link": "https://learn.microsoft.com/pt-br/deployoffice/admincenter/overview-cloud-policy",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 e 10 computadores que executam o Windows 10 e estão registrados no gerenciamento de dispositivo móvel (MDM). Você precisa implantar o pacote Microsoft 365 Apps para grandes empresas em todos os computadores.\n\nO que você deve fazer?",
    "opcoes": [
      "No centro de administração do Microsoft Intune, criar um perfil de dispositivo Windows 10.",
      "No Microsoft Entra ID, adicionar um registro de aplicativo.",
      "No Microsoft Entra ID, adicionar um aplicativo empresarial.",
      "No centro de administração do Microsoft Intune, adicionar um aplicativo."
    ],
    "resposta": 3,
    "explicacao": "O Microsoft Intune possui um tipo de aplicativo nativo para implantar o Microsoft 365 Apps (Windows 10 e posteriores). Para distribuí-lo aos dispositivos gerenciados por MDM, basta adicionar o aplicativo no centro de administração do Microsoft Intune (em Aplicativos > Windows > Adicionar) e atribuí-lo aos grupos de usuários ou dispositivos desejados.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/apps-add-office365",
    "dominio": "Gerenciar aplicativos",
    "simulado": "md-102-bloco01"
  },

  // Questao 15
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune Suite para gerenciar dispositivos. Um dispositivo Windows 11 chamado Device1 está registrado no Intune e encontra-se offline há 30 dias.\nVocê precisa remover o Device1 do Intune imediatamente. A solução deve garantir que, se o dispositivo fizer check-in novamente, todos os aplicativos e dados provisionados pelo Intune sejam removidos, enquanto aplicativos instalados pelo usuário, dados pessoais e aplicativos pré-instalados pelo OEM sejam mantidos.\n\nQual ação você deve usar?",
    "opcoes": [
      "uma ação Excluir (Delete)",
      "uma ação Desativar (Retire)",
      "uma ação Recomeçar (Fresh Start)",
      "uma ação Redefinição do Autopilot (Autopilot Reset)"
    ],
    "resposta": 0,
    "explicacao": "A ação Excluir (Delete) remove o dispositivo imediatamente do centro de administração do Intune e, na próxima vez em que o dispositivo fizer check-in, executa automaticamente a retirada (retire) dos dados e aplicativos corporativos gerenciados pelo Intune, preservando dados pessoais, aplicativos do usuário e aplicativos OEM. A ação Desativar (Retire) mantém o registro até o check-in, enquanto Fresh Start e Autopilot Reset removem aplicativos ou redefinem o sistema operacional.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/remote-actions/devices-wipe",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune Suite para gerenciar dispositivos. Você precisa revisar os tempos de inicialização e as frequências de reinicialização dos dispositivos.\n\nO que você deve usar?",
    "opcoes": [
      "Azure Monitor",
      "Intune Data Warehouse",
      "Microsoft Defender for Endpoint",
      "Análise de Ponto de Extremidade (Endpoint analytics)"
    ],
    "resposta": 3,
    "explicacao": "A Análise de Ponto de Extremidade (Endpoint analytics), integrada ao Microsoft Intune, fornece métricas detalhadas de experiência do usuário e desempenho de inicialização (Startup performance), incluindo tempos de boot, tempos de entrada e frequência de reinicializações e telas azuis (BSOD).",
    "link": "https://learn.microsoft.com/pt-br/mem/analytics/overview",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 17
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 e cria uma nova política de anéis de atualização chamada Policy1 com as seguintes configurações:\n• Período de adiamento de atualização de qualidade (dias): 0\n• Período de adiamento de atualização de recursos (dias): 30\n• Atualizar dispositivos Windows 10 para a versão mais recente do Windows 11: Não\n• Usar configurações de prazo: Permitir\n• Prazo para atualizações de recursos: 30\n• Prazo para atualizações de qualidade: 0\n• Período de carência: 0\n\nSelecione a opção de resposta que completa corretamente cada declaração com base nas configurações apresentadas.",
    "pares": [
      {
        "requisito": "Atualizações que contêm correções e melhorias para funcionalidades existentes do Windows:",
        "opcoes": [
          "podem ser adiadas indefinidamente",
          "podem ser adiadas por 30 dias",
          "serão instaladas imediatamente"
        ],
        "resposta": 2
      },
      {
        "requisito": "Atualizações que contêm novas funcionalidades do Windows serão instaladas dentro de [prazo] após o lançamento:",
        "opcoes": [
          "1 dia",
          "30 dias",
          "60 dias"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Atualizações que contêm correções e melhorias correspondem às atualizações de qualidade (quality updates); como o adiamento, o prazo e o período de carência estão todos configurados como 0 dias, elas serão instaladas imediatamente após o lançamento. Já as atualizações que contêm novas funcionalidades correspondem às atualizações de recursos (feature updates): com 30 dias de adiamento somados a 30 dias de prazo (e 0 dias de carência), elas serão instaladas dentro de 60 dias após o lançamento.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/windows-10-update-rings",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 18
  {
    "tipo": "unica",
    "texto": "Você possui computadores que executam o Windows 10 e se conectam a um workspace do Azure Log Analytics. O workspace está configurado para coletar todos os eventos disponíveis dos logs de eventos do Windows. Os computadores registraram os eventos abaixo:\n• Event ID 1 | Log: Application | Tipo: Success | Computer1\n• Event ID 2 | Log: System | Tipo: Information | Computer1\n• Event ID 3 | Log: Security | Tipo: Audit Success | Computer2\n• Event ID 4 | Log: System | Tipo: Error | Computer2\n\nQuais eventos são coletados no workspace do Log Analytics?",
    "opcoes": [
      "1 apenas",
      "2 e 3 apenas",
      "1 e 3 apenas",
      "1, 2 e 4 apenas",
      "1, 2, 3 e 4"
    ],
    "resposta": 3,
    "explicacao": "A coleta padrão de Logs de Eventos do Windows em um workspace do Azure Log Analytics permite coletar eventos dos logs Application e System (além de logs personalizados), mas não coleta eventos do log Security diretamente por meio dessa configuração padrão — eventos de segurança exigem soluções específicas como Microsoft Defender for Cloud ou Microsoft Sentinel. Portanto, apenas os eventos 1, 2 e 4 são coletados.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/agents/data-sources-windows-events",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 19
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 10 dispositivos Android Enterprise. Cada dispositivo possui um perfil de trabalho de propriedade corporativa e está registrado no Microsoft Intune. Você precisa configurar os dispositivos para executar um único aplicativo no modo quiosque (kiosk mode).\n\nQual categoria de definições de configuração você deve modificar no perfil de restrições de dispositivo?",
    "opcoes": [
      "Usuários e Contas (Users and Accounts)",
      "Geral (General)",
      "Segurança do sistema (System security)",
      "Experiência do dispositivo (Device experience)"
    ],
    "resposta": 3,
    "explicacao": "Nos perfis de restrições de dispositivo para Android Enterprise no Microsoft Intune, as configurações de modo quiosque (incluindo a seleção do modo de aplicativo único e a especificação do aplicativo) ficam localizadas na categoria Experiência do dispositivo (Device experience).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/device-restrictions-android-for-work",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 20
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 500 dispositivos macOS registrados no Microsoft Intune. Você precisa garantir que possa aplicar políticas de antivírus do Microsoft Defender for Endpoint aos dispositivos macOS. A solução deve minimizar o esforço administrativo.\n\nO que você deve fazer?",
    "opcoes": [
      "Integrar os dispositivos macOS ao portal de conformidade do Microsoft Purview.",
      "No centro de administração do Microsoft Intune, criar uma linha de base de segurança (security baseline).",
      "Instalar o Defender for Endpoint nos dispositivos macOS.",
      "No centro de administração do Microsoft Intune, criar um perfil de configuração."
    ],
    "resposta": 3,
    "explicacao": "Para integrar e gerenciar as configurações do Microsoft Defender for Endpoint em dispositivos macOS pelo Microsoft Intune com o menor esforço administrativo, você cria e implanta um perfil de configuração (que entrega o pacote de integração/preferências e permissões do sistema necessárias). O macOS não utiliza linhas de base de segurança do Windows no Intune, e o portal do Microsoft Purview não gerencia políticas de antivírus do Defender for Endpoint.",
    "link": "https://learn.microsoft.com/pt-br/defender-endpoint/mac-install-with-intune",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 21
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Microsoft Entra ID e 100 dispositivos Windows 10 ingressados no Microsoft Entra e gerenciados pelo Microsoft Intune. Você precisa configurar o Firewall do Microsoft Defender e o Microsoft Defender Antivírus nos dispositivos. A solução deve minimizar o esforço administrativo.\n\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Para configurar o Microsoft Defender Antivírus, criar um Objeto de Política de Grupo (GPO) e definir as configurações do Windows Defender Antivírus.",
      "Para configurar o Firewall do Microsoft Defender, criar um perfil de configuração de dispositivo e definir as configurações de Restrições de dispositivo (Device restrictions).",
      "Para configurar o Microsoft Defender Antivírus, criar um perfil de configuração de dispositivo e definir as configurações de Proteção de ponto de extremidade (Endpoint protection).",
      "Para configurar o Microsoft Defender Antivírus, criar um perfil de configuração de dispositivo e definir as configurações de Restrições de dispositivo (Device restrictions).",
      "Para configurar o Firewall do Microsoft Defender, criar um perfil de configuração de dispositivo e definir as configurações de Proteção de ponto de extremidade (Endpoint protection).",
      "Para configurar o Firewall do Microsoft Defender, criar um Objeto de Política de Grupo (GPO) e configurar o Windows Defender Firewall com Segurança Avançada."
    ],
    "respostas": [3, 4],
    "explicacao": "Como os dispositivos são ingressados apenas no Microsoft Entra ID (e não em um AD local), GPOs não se aplicam. Nos modelos de perfis de configuração de dispositivo do Microsoft Intune, as definições do Microsoft Defender Antivírus fazem parte do modelo Restrições de dispositivo (Device restrictions), enquanto as definições do Firewall do Microsoft Defender ficam no modelo Proteção de ponto de extremidade (Endpoint protection).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/device-restrictions-windows-10",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você tem um grupo do Microsoft Entra chamado Group1 que contém dois dispositivos Windows 10 Enterprise chamados Device1 e Device2. Você cria um perfil de configuração de dispositivo chamado Profile1 e o atribui ao Group1.\nVocê precisa garantir que o Profile1 seja aplicado apenas ao Device1.\n\nO que você deve modificar no Profile1?",
    "opcoes": [
      "Atribuições (Assignments)",
      "Configurações (Settings)",
      "Marcas de escopo (Scope Tags)",
      "Regras de aplicabilidade (Applicability Rules)"
    ],
    "resposta": 0,
    "explicacao": "Para restringir a aplicação do Profile1 apenas ao Device1, você deve modificar a seção Atribuições (Assignments) — por exemplo, aplicando um filtro de atribuição direcionado ao Device1 ou alterando os grupos incluídos/excluídos. Regras de aplicabilidade filtram apenas por edição ou versão do sistema operacional, e marcas de escopo afetam apenas permissões administrativas de RBAC.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/device-profile-assign",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 23
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365 que inclui o Microsoft Intune. Você precisa implementar uma solução do Microsoft Defender for Endpoint que atenda aos seguintes requisitos:\n• Impor conformidade para o Defender for Endpoint usando o Acesso Condicional\n• Impedir a execução de scripts suspeitos nos dispositivos\n\nAssocie cada recurso ao requisito correspondente. Cada recurso pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Uma política de restrição de dispositivo" },
      { "label": "Uma linha de base de segurança" },
      { "label": "Uma regra de redução da superfície de ataque (ASR)" },
      { "label": "Uma conexão do Intune" }
    ],
    "grupos": [
      "Impõe conformidade:",
      "Impede scripts suspeitos:"
    ],
    "respostas": {
      "Impõe conformidade:": ["Uma conexão do Intune"],
      "Impede scripts suspeitos:": ["Uma regra de redução da superfície de ataque (ASR)"]
    },
    "explicacao": "Para impor conformidade do Microsoft Defender for Endpoint integrada ao Acesso Condicional, é necessário estabelecer a conexão serviço a serviço entre o Defender for Endpoint e o Microsoft Intune, permitindo que o nível de risco do dispositivo seja avaliado nas políticas de conformidade. Para bloquear a execução de scripts suspeitos (como PowerShell ofuscado, VBScript ou JavaScript malicioso), utilizam-se regras de redução da superfície de ataque (Attack Surface Reduction - ASR).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/advanced-threat-protection",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 24
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio Active Directory local e um locatário do Microsoft Entra ID. O Objeto de Política de Grupo (GPO) Default Domain Policy contém as seguintes configurações:\n• LockoutBadCount: 0\n• MaximumPasswordAge: 42\n• MinimumPasswordAge: 1\n• MinimumPasswordLength: 7\n• PasswordComplexity: True\n• PasswordHistorySize: 24\nVocê precisa migrar essas configurações existentes da Default Domain Policy para um perfil de configuração de dispositivo no Intune.\n\nQual modelo de perfil de configuração de dispositivo você deve usar?",
    "opcoes": [
      "Modelos Administrativos (Administrative Templates)",
      "Proteção de ponto de extremidade (Endpoint protection)",
      "Restrições de dispositivo (Device restrictions)",
      "Personalizado (Custom)"
    ],
    "resposta": 2,
    "explicacao": "As políticas de senha e bloqueio de conta (como comprimento mínimo, complexidade, histórico, idade da senha e limite de bloqueio) são migradas no Microsoft Intune usando o modelo de perfil de configuração Restrições de dispositivo (Device restrictions), na categoria Senha (Password). Modelos Administrativos e Proteção de ponto de extremidade não contêm essas definições, e um perfil Personalizado (OMA-URI) é desnecessário quando há suporte nativo.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/device-restrictions-windows-10",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 25
  {
    "tipo": "multipla",
    "texto": "Você tem 100 computadores que executam o Windows 10 e se conectam a um workspace do Azure Log Analytics.\n\nQuais três tipos de dados você pode coletar dos computadores usando o Log Analytics? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "eventos de falha do log de Segurança (Security)",
      "a lista de processos e seus tempos de execução",
      "a utilização média do processador",
      "eventos de erro do log do Sistema (System)",
      "logs de aplicativos de terceiros armazenados como arquivos de texto"
    ],
    "respostas": [0, 2, 3],
    "explicacao": "Por meio de agentes do Azure Monitor/Log Analytics em computadores Windows, é possível coletar dados de logs de eventos do Windows (incluindo eventos de erro do log do Sistema e eventos de falha do log de Segurança via conector de segurança) e contadores de desempenho do Windows (como a utilização média do processador). A lista detalhada de processos com tempos de execução individuais não é uma fonte de dados nativa padrão de coleta direta do Log Analytics.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-monitor/logs/data-sources",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 25 computadores executando o Windows 11 e registrados no Microsoft Intune. Você precisa integrar (onboard) os dispositivos ao Microsoft Defender for Endpoint.\n\nO que você deve criar no centro de administração do Microsoft Intune?",
    "opcoes": [
      "uma política de redução da superfície de ataque (ASR)",
      "uma linha de base de segurança (security baseline)",
      "uma política de detecção e resposta de ponto de extremidade (EDR)",
      "uma política de proteção de conta (account protection)",
      "uma política de antivírus (antivirus)"
    ],
    "resposta": 2,
    "explicacao": "Em Segurança de ponto de extremidade (Endpoint security) no Microsoft Intune, a integração (onboarding) de dispositivos Windows ao Microsoft Defender for Endpoint é realizada por meio de uma política de Detecção e resposta de ponto de extremidade (EDR), que implanta o pacote de integração e configura o compartilhamento de telemetria com o portal do Defender.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/endpoint-security-edr-policy",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 27
  {
    "tipo": "multipla",
    "texto": "Sua empresa usa o Microsoft Intune para gerenciar dispositivos. Você precisa garantir que apenas dispositivos Android que utilizam perfis de trabalho do Android (Android work profiles) possam se registrar no Intune.\n\nQuais duas configurações você deve realizar nas restrições de registro de dispositivo (device enrollment restrictions)? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Em Configurações da Plataforma, definir Administrador de dispositivos Android — Propriedade Pessoal como Bloquear.",
      "Em Configurações da Plataforma, definir Android Enterprise (perfil de trabalho) como Permitir.",
      "Em Configurações da Plataforma, definir Administrador de dispositivos Android — Propriedade Pessoal como Permitir.",
      "Em Configurações da Plataforma, definir Administrador de dispositivos Android como Bloquear."
    ],
    "respostas": [1, 3],
    "explicacao": "Para garantir que exclusivamente dispositivos com perfil de trabalho do Android Enterprise possam ser registrados, você deve definir \"Android Enterprise (perfil de trabalho)\" como Permitir e bloquear integralmente o método legado definindo \"Administrador de dispositivos Android\" como Bloquear (impedindo tanto dispositivos pessoais quanto corporativos de usar o gerenciamento herdado).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/enrollment/enrollment-restrictions-set",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 28
  {
    "tipo": "comboboxs",
    "texto": "Você possui um perfil de configuração de dispositivo Quiosque (Windows 10 e posteriores) com as seguintes configurações:\n• Modo quiosque: Aplicativo único, quiosque em tela inteira\n• Tipo de logon do usuário: Logon automático (Auto logon)\n• Tipo de aplicativo: Adicionar navegador Microsoft Edge\n• URL do Quiosque do Edge: https://contoso.com\n• Tipo de modo quiosque do Microsoft Edge: Navegação Pública (Public Browsing - InPrivate)\n• Atualizar navegador após tempo ocioso: 5 minutos\n\nSelecione a opção de resposta que completa corretamente cada declaração com base nas configurações apresentadas.",
    "pares": [
      {
        "requisito": "Os usuários:",
        "opcoes": [
          "podem acessar qualquer URL",
          "não conseguem visualizar a barra de endereços no Microsoft Edge",
          "podem acessar apenas URLs que incluem contoso.com",
          "podem acessar apenas URLs que começam com https://contoso.com"
        ],
        "resposta": 0
      },
      {
        "requisito": "Dispositivos Windows 10 e posteriores podem ter:",
        "opcoes": [
          "uma única instância do Microsoft Edge com uma única guia",
          "uma única instância do Microsoft Edge com várias guias",
          "várias instâncias do Microsoft Edge com várias guias",
          "várias instâncias do Microsoft Edge, cada uma com uma única guia"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No modo quiosque de Navegação Pública (Public Browsing / InPrivate) do Microsoft Edge, o navegador exibe a barra de endereços e permite que os usuários naveguem para qualquer URL (diferentemente do modo de sinalização digital/interativa, que oculta controles). Além disso, nesse modo quiosque de aplicativo único, o Windows executa uma única instância em tela inteira do Microsoft Edge com suporte a várias guias, limpando a sessão após o tempo limite de inatividade.",
    "link": "https://learn.microsoft.com/pt-br/deployedge/microsoft-edge-configure-kiosk-mode",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 29
  {
    "tipo": "comboboxs",
    "texto": "Você tem 100 dispositivos Windows 10 registrados no Microsoft Intune. Você precisa configurar os dispositivos para obter atualizações do Windows pela internet e de outros computadores em uma rede local.\n\nQual configuração de Otimização de Entrega (Delivery Optimization) você deve configurar e qual tipo de objeto do Intune você deve criar?",
    "pares": [
      {
        "requisito": "Configuração de Otimização de Entrega:",
        "opcoes": [
          "Tipo de otimização de largura de banda",
          "Modo de download (Download mode)",
          "Cache ponto a ponto de VPN (VPN peer caching)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Objeto do Intune:",
        "opcoes": [
          "Um perfil de configuração",
          "Políticas de configuração de aplicativo",
          "Atualizações de qualidade para Windows 10 e posteriores",
          "Anéis de atualização para Windows 10 e posteriores"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A configuração Modo de download (Download mode) da Otimização de Entrega determina as fontes de download (como HTTP combinado com pares na mesma rede local/LAN ou grupo). No Microsoft Intune, as configurações de Otimização de Entrega são gerenciadas por meio de um perfil de configuração de dispositivo (usando o modelo Otimização de Entrega ou o Catálogo de Configurações), e não pelos anéis de atualização.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/delivery-optimization-windows",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 30
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Microsoft Entra ID com os seguintes usuários:\n• User1: membro de Group1\n• User2: membro de Group2\nVocê possui dispositivos registrados no Microsoft Intune:\n• Device1: Windows 10, membro de Group1\n• Device2: Android, membro de Group1\n• Device3: iOS, membro de Group2\nNo Intune, você cria e envia uma notificação personalizada chamada Notification1 para o Group1.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 recebe Notification1 no Device1.",
      "User2 recebe Notification1 no Device2.",
      "User1 recebe Notification1 no Device3."
    ],
    "respostas": [false, false, true],
    "explicacao": "As notificações personalizadas no Microsoft Intune têm duas regras fundamentais: elas são compatíveis apenas com dispositivos iOS/iPadOS e Android (não funcionam no Windows) e são entregues exclusivamente com base em grupos de usuários (grupos de dispositivos são ignorados). Assim, o User1 não recebe no Device1 porque é Windows 10 (Não); o User2 não recebe no Device2 porque pertence ao Group2, mesmo que o Device2 esteja no Group1 (Não); e o User1 recebe no Device3 porque o User1 está no Group1 e o Device3 executa iOS (Sim).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/remote-actions/custom-notifications",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 31
  {
    "tipo": "unica",
    "texto": "Você usa o Microsoft Intune e o Intune Data Warehouse. Você precisa criar um relatório de inventário de dispositivos que inclua os dados armazenados no data warehouse.\n\nO que você deve usar para criar o relatório?",
    "opcoes": [
      "o aplicativo Portal da Empresa (Company Portal)",
      "Análise de Ponto de Extremidade (Endpoint analytics)",
      "o aplicativo do portal do Azure",
      "Microsoft Power BI"
    ],
    "resposta": 3,
    "explicacao": "O Intune Data Warehouse expõe dados históricos de inventário e conformidade por meio de um feed OData projetado para integração direta com o Microsoft Power BI (incluindo o aplicativo de modelo Compliance do Intune no Power BI), permitindo construir relatórios e painéis personalizados.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/developer/reports-nav-create-intune-reports",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 32
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 e 25 Apple iPads. Você precisa registrar os iPads no Microsoft Intune usando o método de registro do Apple Configurator.\n\nO que você deve fazer primeiro?",
    "opcoes": [
      "Configurar um certificado de push de MDM da Apple.",
      "Adicionar sua conta de usuário como um gerente de registro de dispositivo (DEM).",
      "Modificar as restrições de registro.",
      "Carregar um arquivo que contenha os identificadores de dispositivo de cada iPad."
    ],
    "resposta": 0,
    "explicacao": "Antes de registrar qualquer dispositivo iOS/iPadOS ou macOS no Microsoft Intune — seja por meio do Apple Configurator, Automated Device Enrollment ou Portal da Empresa —, o pré-requisito obrigatório inicial é configurar um certificado de push de MDM da Apple (APNs) no Intune para habilitar a comunicação entre o Intune e os dispositivos Apple.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/enrollment/apple-configurator-enroll-ios",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 33
  {
    "tipo": "comboboxs",
    "texto": "Você tem 100 computadores que executam o Windows 10, sem servidores locais, e todos estão ingressados no Microsoft Entra ID. Os computadores têm diferentes configurações de atualização e alguns estão configurados para atualizações manuais.\nVocê precisa configurar o Windows Update atendendo aos seguintes requisitos:\n• A configuração deve ser gerenciada a partir de um local central.\n• O tráfego de internet deve ser minimizado.\n• Os custos devem ser minimizados.\n\nComo você deve configurar o Windows Update?",
    "pares": [
      {
        "requisito": "Tecnologia do Windows Update a ser usada:",
        "opcoes": [
          "Windows Server Update Services (WSUS)",
          "Microsoft Configuration Manager",
          "Windows Update for Business"
        ],
        "resposta": 2
      },
      {
        "requisito": "Gerenciar a configuração usando:",
        "opcoes": [
          "Um Objeto de Política de Grupo (GPO)",
          "Microsoft Configuration Manager",
          "Microsoft Intune"
        ],
        "resposta": 2
      },
      {
        "requisito": "Gerenciar o tráfego usando:",
        "opcoes": [
          "Otimização de Entrega (Delivery Optimization)",
          "BranchCache",
          "Cache de pares (Peer cache)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Sem servidores locais e com dispositivos ingressados no Microsoft Entra ID, o Windows Update for Business permite gerenciar atualizações diretamente da nuvem sem custos de infraestrutura (diferentemente de WSUS ou Configuration Manager). O Microsoft Intune centraliza o gerenciamento das políticas de atualização na nuvem (sem depender de GPO local), e a Otimização de Entrega (Delivery Optimization) reduz o consumo de banda da internet compartilhando atualizações ponto a ponto na rede local.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/update/waas-manage-updates-wufb",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém 150 dispositivos Windows ingressados no Microsoft Entra híbrido e registrados no Microsoft Intune. Você precisa configurar a Otimização de Entrega (Delivery Optimization) nos dispositivos para atender aos seguintes requisitos:\n• Permitir downloads da internet e de outros computadores na rede local.\n• Limitar a porcentagem de largura de banda utilizada a 50%.\n\nO que você deve usar?",
    "opcoes": [
      "um perfil de configuração",
      "uma configuração de Política de Grupo do Windows Update for Business",
      "uma configuração de Política de Grupo dos Serviços de Rede Ponto a Ponto da Microsoft",
      "um perfil de Anel de atualização para Windows 10 e posteriores"
    ],
    "resposta": 0,
    "explicacao": "No Microsoft Intune, tanto o modo de download (permitindo pares da rede local e internet) quanto os limites percentuais de largura de banda da Otimização de Entrega são configurados por meio de um perfil de configuração de dispositivo (modelo Otimização de Entrega ou Catálogo de Configurações). Os anéis de atualização controlam apenas prazos, adiamentos e reinicializações, não a largura de banda da Otimização de Entrega.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/delivery-optimization-windows",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 35
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio Active Directory chamado contoso.com e um computador chamado Computer1 que executa o Windows 10. Você possui os seguintes grupos:\n• Group1: Grupo de distribuição universal (contoso.com)\n• Group2: Grupo de segurança global (contoso.com)\n• Group3: Grupo local (Computer1)\n• Group4: Grupo local (Computer1)\n\nQuais grupos podem ser adicionados ao Group4?",
    "opcoes": [
      "Group2 apenas",
      "Group1 e Group2 apenas",
      "Group2 e Group3 apenas",
      "Group1, Group2 e Group3"
    ],
    "resposta": 0,
    "explicacao": "Um grupo local em um computador Windows (Group4) pode conter contas locais, contas de domínio e grupos de segurança globais ou universais do domínio (como o Group2). Ele não pode conter grupos de distribuição (Group1), pois grupos de distribuição não possuem SID de segurança, nem outros grupos locais do mesmo computador (Group3).",
    "link": "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/understand-security-groups",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 36
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém computadores executando o Windows 11 e registrados no Microsoft Intune. Você precisa criar uma política de conformidade que atenda aos seguintes requisitos:\n• Exigir Criptografia de Unidade de Disco BitLocker em cada dispositivo\n• Exigir uma versão mínima do sistema operacional\n\nAssocie a configuração da política de conformidade a cada requisito. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Integridade do Dispositivo (Device Health)" },
      { "label": "Propriedades do Dispositivo (Device Properties)" },
      { "label": "Microsoft Defender for Endpoint" },
      { "label": "Segurança do Sistema (System Security)" }
    ],
    "grupos": [
      "Exige BitLocker:",
      "Exige uma versão mínima do sistema operacional:"
    ],
    "respostas": {
      "Exige BitLocker:": ["Integridade do Dispositivo (Device Health)"],
      "Exige uma versão mínima do sistema operacional:": ["Propriedades do Dispositivo (Device Properties)"]
    },
    "explicacao": "Nas políticas de conformidade do Windows 10/11 no Microsoft Intune, a exigência do BitLocker (juntamente com Inicialização Segura e Integridade de Código) fica na seção Integridade do Dispositivo (Device Health). Já os requisitos de versão mínima e máxima do sistema operacional ficam na seção Propriedades do Dispositivo (Device Properties).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/compliance-policy-create-windows",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 37
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que usa o Microsoft Intune e contém os seguintes dispositivos Windows 11:\n• Device1: membro de Group1; BitLocker = Habilitado\n• Device2: membro de Group1 e Group3; BitLocker = Desabilitado\n• Device3: membro de Group1 e Group2; BitLocker = Habilitado\nVocê implanta a política de conformidade Policy1 (Windows 10 e posteriores) configurada com:\n• Integridade do Dispositivo: Exigir BitLocker = Exigir\n• Ações para não conformidade: Marcar dispositivo como não compatível imediatamente\n• Atribuições: Grupos incluídos = Group1, Group3; Grupos excluídos = Group2.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Device1 terá a Policy1 atribuída e será marcado como compatível.",
      "Device2 terá a Policy1 atribuída e será marcado como compatível.",
      "Device3 terá a Policy1 atribuída e será marcado como compatível."
    ],
    "respostas": [true, false, false],
    "explicacao": "O Device1 pertence ao Group1 (incluído) e tem o BitLocker habilitado, portanto recebe a Policy1 e é marcado como compatível (Sim). O Device2 recebe a Policy1 por ser membro de Group1 e Group3, mas está com o BitLocker desabilitado, sendo marcado imediatamente como não compatível (Não). O Device3 pertence ao Group2, que está nos grupos excluídos; no Intune, a exclusão tem precedência sobre a inclusão, portanto a Policy1 não é atribuída ao Device3 (Não).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/compliance-policy-create-windows",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 38
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém os seguintes dispositivos:\n• Device1: Windows 10\n• Device2: iOS\n• Device3: Android Enterprise\nVocê precisa garantir que apenas dispositivos executando firmware ou compilações de sistema operacional confiáveis possam acessar recursos de rede.\n\nAssocie a configuração de política de conformidade apropriada a cada dispositivo. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Exigir BitLocker" },
      { "label": "Impedir que dispositivos com jailbreak tenham acesso corporativo." },
      { "label": "Impedir que dispositivos com root tenham acesso corporativo." },
      { "label": "Exigir que a Inicialização Segura (Secure Boot) esteja habilitada no dispositivo." }
    ],
    "grupos": [
      "Device1:",
      "Device2:",
      "Device3:"
    ],
    "respostas": {
      "Device1:": ["Exigir que a Inicialização Segura (Secure Boot) esteja habilitada no dispositivo."],
      "Device2:": ["Impedir que dispositivos com jailbreak tenham acesso corporativo."],
      "Device3:": ["Impedir que dispositivos com root tenham acesso corporativo."]
    },
    "explicacao": "Para validar a integridade do firmware e do sistema operacional, no Windows 10 (Device1) configura-se a exigência de Inicialização Segura (Secure Boot), que impede o carregamento de software de inicialização não assinado. No iOS (Device2), bloqueia-se o acesso de dispositivos com jailbreak, e no Android Enterprise (Device3), bloqueia-se o acesso de dispositivos com root.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/device-compliance-get-started",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 39
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém 1.000 dispositivos Windows 11 registrados no Microsoft Intune. Você planeja criar e monitorar os resultados de uma política de conformidade usada para validar a versão do BIOS dos dispositivos.\n\nQuais quatro ações você deve executar em sequência? Organize as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Revisar o painel de conformidade para verificar os resultados." },
      { "label": "Criar e atribuir uma política de conformidade com configurações de Segurança do Sistema." },
      { "label": "Revisar a pasta de trabalho Insights e Relatórios de Acesso Condicional para verificar os resultados." },
      { "label": "Criar um script de descoberta do PowerShell e um arquivo JSON." },
      { "label": "Carregar o script do PowerShell no Intune." },
      { "label": "Carregar o arquivo JSON no Microsoft Entra ID." },
      { "label": "Criar e atribuir uma política de conformidade personalizada." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Criar um script de descoberta do PowerShell e um arquivo JSON."],
      "2": ["Carregar o script do PowerShell no Intune."],
      "3": ["Criar e atribuir uma política de conformidade personalizada."],
      "4": ["Revisar o painel de conformidade para verificar os resultados."]
    },
    "explicacao": "Como a verificação de versão do BIOS não é uma configuração integrada de conformidade do Intune, utiliza-se a conformidade personalizada: (1) cria-se um script PowerShell de descoberta e um arquivo JSON com as regras esperadas; (2) carrega-se o script do PowerShell no Intune (em Segurança de ponto de extremidade / Conformidade > Scripts); (3) cria-se e atribui-se a política de conformidade personalizada vinculando o script e carregando o JSON no Intune; e (4) monitoram-se os resultados no painel de conformidade do Intune.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/compliance-use-custom-settings",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 40
  {
    "tipo": "dragdrop",
    "texto": "Você tem um computador que executa o Windows 10 e contém dois usuários locais chamados User1 e User2. Você precisa garantir que os usuários possam executar as seguintes ações usando o princípio de privilégio mínimo:\n• User1 deve poder ajustar a data e a hora.\n• User2 deve poder limpar os logs do Windows.\n\nA qual grupo você deve adicionar cada usuário? Cada grupo pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Administrators" },
      { "label": "Event Log Readers" },
      { "label": "Performance Log Users" },
      { "label": "Power Users" },
      { "label": "System Managed Accounts Group" }
    ],
    "grupos": [
      "User1:",
      "User2:"
    ],
    "respostas": {
      "User1:": ["Administrators"],
      "User2:": ["Administrators"]
    },
    "explicacao": "Entre os grupos locais internos listados no Windows 10, apenas o grupo Administrators possui por padrão o direito de alterar a hora do sistema (SeSystemtimePrivilege) e a permissão para limpar os logs de eventos do Windows. O grupo Event Log Readers permite apenas a leitura dos logs (não a limpeza), e o grupo Power Users não possui mais privilégios administrativos nas versões modernas do Windows.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/understand-default-user-accounts",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 41
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com e os seguintes dispositivos:\n• Device1: Windows 11\n• Device2: Windows 10\n• Device3: iOS\n• Device4: Ubuntu Linux\n\nQuais dispositivos podem ser ingressados no Microsoft Entra (Entra joined) e quais dispositivos podem ser registrados em contoso.com?",
    "pares": [
      {
        "requisito": "Ingressados no Microsoft Entra (Entra joined):",
        "opcoes": [
          "Device1 apenas",
          "Device1 e Device2 apenas",
          "Device1 e Device3 apenas",
          "Device1, Device2 e Device3 apenas",
          "Device1, Device2, Device3 e Device4"
        ],
        "resposta": 1
      },
      {
        "requisito": "Registrados em contoso.com (Entra registered):",
        "opcoes": [
          "Device1 e Device2 apenas",
          "Device2 e Device3 apenas",
          "Device3 e Device4 apenas",
          "Device2, Device3 e Device4 apenas",
          "Device1, Device2, Device3 e Device4"
        ],
        "resposta": 4
      }
    ],
    "explicacao": "O ingresso no Microsoft Entra (Microsoft Entra join) é voltado para dispositivos corporativos executando Windows 10 e Windows 11 (Device1 e Device2). Já o registro no Microsoft Entra (Microsoft Entra registered) é compatível com diversas plataformas de dispositivos, incluindo Windows 10, Windows 11, iOS/iPadOS, Android, macOS e Ubuntu Desktop (Device1, Device2, Device3 e Device4).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/devices/overview",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 42
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com com os seguintes usuários:\n• Admin1@contoso.com: função Administrador de Segurança (Security Administrator)\n• Admin2@contoso.com: função Administrador de Dispositivos de Nuvem (Cloud Device Administrator)\n• User1@contoso.com: Nenhuma função\nVocê possui um computador chamado Computer1 executando o Windows 10 em um grupo de trabalho (workgroup), com os usuários locais:\n• Administrator1 (Network Configuration Operators)\n• Administrator2 (Power Users)\n• UserA (Administrators)\nUserA ingressa o Computer1 no Microsoft Entra ID usando as credenciais de User1@contoso.com.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1@contoso.com é membro do grupo local Administrators no Computer1.",
      "Admin1@contoso.com pode configurar o firewall e o Microsoft Defender no Computer1.",
      "Admin2@contoso.com pode instalar software no Computer1."
    ],
    "respostas": [true, false, false],
    "explicacao": "Ao ingressar um dispositivo no Microsoft Entra ID, são adicionados automaticamente ao grupo local Administrators apenas o usuário que realizou o ingresso (User1@contoso.com), a função Administrador Global (Global Administrator) e a função Administrador Local de Dispositivo Ingressado no Microsoft Entra (Microsoft Entra Joined Device Local Administrator). Assim, User1@contoso.com torna-se administrador local (Sim), enquanto Admin1@contoso.com (Security Administrator) e Admin2@contoso.com (Cloud Device Administrator) não recebem privilégios administrativos locais no Computer1 (Não e Não).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/devices/assign-local-admin",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 43
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio Active Directory com um usuário chamado Admin1. Todos os computadores executam o Windows 10 e você habilitou a comunicação remota do Windows PowerShell (PowerShell remoting) nos computadores.\nVocê precisa garantir que o Admin1 possa estabelecer conexões remotas do PowerShell com os computadores usando o princípio de privilégio mínimo.\n\nA qual grupo você deve adicionar o Admin1?",
    "opcoes": [
      "Operadores de Assistência de Controle de Acesso (Access Control Assistance Operators)",
      "Usuários da Área de Trabalho Remota (Remote Desktop Users)",
      "Usuários Avançados (Power Users)",
      "Usuários de Gerenciamento Remoto (Remote Management Users)"
    ],
    "resposta": 3,
    "explicacao": "O grupo interno Usuários de Gerenciamento Remoto (Remote Management Users) concede acesso específico aos recursos WMI e WinRM usados pela comunicação remota do PowerShell, atendendo ao princípio de privilégio mínimo sem conceder privilégios completos de administrador local nem acesso interativo de Área de Trabalho Remota.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_remote_requirements",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft Intune e está criando um perfil de implantação do Windows Autopilot chamado Profile1 para dispositivos Windows 10 com as seguintes configurações de OOBE:\n• Modo de implantação: Orientado pelo usuário (User-Driven)\n• Ingressar no Microsoft Entra como: Ingressado no Microsoft Entra\n• Termos de Licença de Software Microsoft: Ocultar\n• Configurações de privacidade: Ocultar\n• Ocultar opções de alteração de conta: Ocultar\n• Tipo de conta de usuário: Padrão (Standard)\n• Permitir implantação pré-provisionada: Não\n• Idioma (Região): Padrão do sistema operacional\n• Configurar teclado automaticamente: Não\n• Aplicar modelo de nome do dispositivo: Não\n\nSelecione a opção de resposta que completa corretamente cada declaração com base nas configurações apresentadas.",
    "pares": [
      {
        "requisito": "Os usuários que implantam um dispositivo usando o Profile1:",
        "opcoes": [
          "são impedidos de modificar quaisquer configurações da área de trabalho",
          "podem criar usuários locais adicionais no dispositivo",
          "podem modificar as configurações da área de trabalho para todos os usuários do dispositivo",
          "podem modificar as configurações da área de trabalho apenas para si mesmos"
        ],
        "resposta": 3
      },
      {
        "requisito": "Os usuários podem configurar o(as) [opção] durante a implantação:",
        "opcoes": [
          "nome do computador",
          "configurações da Cortana",
          "layout do teclado"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Como o \"Tipo de conta de usuário\" está definido como Padrão (Standard), o usuário não é administrador local e, portanto, não pode criar contas locais nem alterar configurações globais de outros usuários, podendo modificar configurações da área de trabalho apenas para o próprio perfil. Como a opção \"Configurar teclado automaticamente\" está definida como Não, a tela de seleção do layout do teclado é exibida para o usuário durante a OOBE.",
    "link": "https://learn.microsoft.com/pt-br/autopilot/profiles",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 45
  {
    "tipo": "comboboxs",
    "texto": "Você tem um servidor chamado Server1 e computadores que executam o Windows 10. O Server1 tem o Microsoft Deployment Toolkit (MDT) instalado. Você planeja atualizar os computadores Windows 10 para o Windows 11 usando o assistente de implantação do MDT e precisa criar um compartilhamento de implantação (deployment share) no Server1.\n\nO que você deve fazer no Server1 e quais são os componentes mínimos que você deve adicionar ao compartilhamento de implantação do MDT?",
    "pares": [
      {
        "requisito": "No Server1:",
        "opcoes": [
          "Importar o módulo DISM do PowerShell.",
          "Importar o módulo WindowsAutopilotIntune do Windows PowerShell.",
          "Instalar o Kit de Avaliação e Implantação do Windows (Windows ADK).",
          "Instalar a função de servidor Serviços de Implantação do Windows (WDS)."
        ],
        "resposta": 2
      },
      {
        "requisito": "Adicionar ao compartilhamento de implantação do MDT:",
        "opcoes": [
          "Imagem do Windows 11 e pacote apenas",
          "Imagem do Windows 11 e sequência de tarefas apenas",
          "Imagem do Windows 11 apenas",
          "Imagem do Windows 11, sequência de tarefas e pacote"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Windows ADK (junto com o complemento Windows PE) é um pré-requisito obrigatório no servidor MDT para gerar imagens de inicialização e dar suporte às implantações. Dentro do compartilhamento de implantação, os componentes mínimos necessários para executar uma atualização via assistente do MDT são a imagem do sistema operacional Windows 11 e a sequência de tarefas (task sequence) correspondente.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/prepare-for-windows-deployment-with-mdt",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 46
  {
    "tipo": "dragdrop",
    "texto": "Você tem um servidor do Microsoft Deployment Toolkit (MDT) chamado MDT1. Quando os computadores iniciam a partir da imagem LiteTouchPE_x64.iso e se conectam ao MDT1, a tela de boas-vindas (Welcome — Run the Deployment Wizard) é exibida.\nVocê precisa impedir que a tela de boas-vindas apareça quando os computadores se conectarem ao MDT1.\n\nQuais três ações você deve executar em sequência? Organize as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Modificar a sequência de tarefas." },
      { "label": "Substituir a imagem ISO." },
      { "label": "Modificar o arquivo CustomSettings.ini." },
      { "label": "Modificar o arquivo Bootstrap.ini." },
      { "label": "Atualizar o compartilhamento de implantação." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Modificar o arquivo Bootstrap.ini."],
      "2": ["Modificar o arquivo CustomSettings.ini."],
      "3": ["Atualizar o compartilhamento de implantação."]
    },
    "explicacao": "Para suprimir a tela inicial de boas-vindas do MDT (definindo SkipBDDWelcome=YES), primeiro edita-se o arquivo Bootstrap.ini (lido no ambiente WinPE antes de conectar-se ao compartilhamento) e ajustam-se as regras de automação no CustomSettings.ini; em seguida, atualiza-se o compartilhamento de implantação para regenerar a imagem de inicialização LiteTouch com o novo Bootstrap.ini incorporado.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/configure-mdt-settings",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 47
  {
    "tipo": "unica",
    "texto": "Você usa o Windows Admin Center para administrar remotamente computadores que executam o Windows 10. Ao se conectar ao Windows Admin Center, o navegador exibe o aviso \"Este site não é seguro — O certificado de segurança do site ainda não é válido ou expirou (Código de erro: DLG_FLAGS_INVALID_CA)\".\nVocê precisa impedir que a mensagem apareça ao se conectar ao Windows Admin Center.\n\nPara qual repositório de certificados (certificate store) você deve importar o certificado?",
    "opcoes": [
      "Emissores de Autenticação de Cliente (Client Authentication Issuers)",
      "Pessoal (Personal)",
      "Autoridades de Certificação Raiz Confiáveis (Trusted Root Certification Authorities)"
    ],
    "resposta": 2,
    "explicacao": "O erro DLG_FLAGS_INVALID_CA indica que o certificado SSL/TLS usado pelo Windows Admin Center (geralmente autoassinado ou emitido por uma CA interna) não é confiável para o computador cliente. Para eliminar o aviso de segurança, o certificado (ou o certificado da CA emissora) deve ser importado para o repositório Autoridades de Certificação Raiz Confiáveis (Trusted Root Certification Authorities) do cliente.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/manage/windows-admin-center/deploy/install",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 48
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com com os seguintes dispositivos:\n• Device1: Windows 11; Status no Microsoft Entra = Registrado (Registered); MDM = Nenhum\n• Device2: Windows 10; Status no Microsoft Entra = Ingressado (Joined); MDM = Nenhum\n• Device3: Windows 10; Status no Microsoft Entra = Ingressado (Joined); MDM = Microsoft Intune\nO locatário possui os grupos:\n• Group1: membros = Group2, Device1, Device3\n• Group2: membros = Device2\nVocê adiciona o perfil de implantação do Windows Autopilot Profile1 com \"Converter todos os dispositivos de destino para o Autopilot\" = Sim, modo Autoimplantação (Self-Deploying), atribuído a Group1.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Se o Device1 iniciar no modo OOBE (Experiência Inicial), o dispositivo será implantado usando o Autopilot.",
      "Se o Device2 iniciar no modo OOBE (Experiência Inicial), o dispositivo será implantado usando o Autopilot.",
      "Se o Device3 iniciar no modo OOBE (Experiência Inicial), o dispositivo será implantado usando o Autopilot."
    ],
    "respostas": [false, false, true],
    "explicacao": "A opção \"Converter todos os dispositivos de destino para o Autopilot\" registra automaticamente apenas dispositivos corporativos que estejam gerenciados por MDM (Microsoft Intune). O Device1 e o Device2 não estão registrados no MDM (MDM = Nenhum), portanto não recebem o perfil nem são convertidos para o Autopilot (Não e Não). O Device3 está ingressado no Microsoft Entra, registrado no Intune e pertence ao Group1, sendo convertido para o Autopilot e implantado por ele ao iniciar na OOBE (Sim).",
    "link": "https://learn.microsoft.com/pt-br/autopilot/automatic-registration",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 49
  {
    "tipo": "multipla",
    "texto": "Sua rede contém um domínio Active Directory com 1.000 computadores que executam o Windows 11. Você precisa configurar as definições de Área de Trabalho Remota (Remote Desktop) de todos os computadores para atender aos seguintes requisitos:\n• Impedir o compartilhamento do conteúdo da área de transferência (clipboard).\n• Garantir que os usuários se autentiquem usando Autenticação no Nível da Rede (NLA).\n\nQuais dois nós sob Host da Sessão da Área de Trabalho Remota (Remote Desktop Session Host) no Editor de Gerenciamento de Política de Grupo você deve usar? Cada resposta correta vale um ponto.",
    "opcoes": [
      "Conexões (Connections)",
      "Redirecionamento de Dispositivos e Recursos (Device and Resource Redirection)",
      "Licenciamento (Licensing)",
      "Redirecionamento de Impressora (Printer Redirection)",
      "Perfis (Profiles)",
      "Agente de Conexão de Área de Trabalho Remota (RD Connection Broker)",
      "Ambiente de Sessão Remota (Remote Session Environment)",
      "Segurança (Security)",
      "Limites de Tempo de Sessão (Session Time Limits)",
      "Pastas temporárias (Temporary folders)"
    ],
    "respostas": [1, 7],
    "explicacao": "A política \"Não permitir redirecionamento da Área de Transferência\" encontra-se no nó Redirecionamento de Dispositivos e Recursos (Device and Resource Redirection). Já a política \"Exigir autenticação do usuário para conexões remotas usando a Autenticação no Nível da Rede\" encontra-se no nó Segurança (Security).",
    "link": "https://learn.microsoft.com/pt-br/windows-server/remote/remote-desktop-services/clients/remote-desktop-allow-access",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 50
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune Suite. Dispositivos Windows ingressados no Microsoft Entra registram-se automaticamente no Intune. Você possui os dispositivos compatíveis com o Windows 11 listados abaixo:\n• Device1: Windows 10 Pro 64 bits; Ingressado no Microsoft Entra = Sim; Aplicativos LOB instalados = Não\n• Device2: Windows 10 Pro 32 bits; Ingressado no Microsoft Entra = Não; Aplicativos LOB instalados = Sim\n• Device3: Windows 10 Pro 64 bits; Ingressado no Microsoft Entra = Não; Aplicativos LOB instalados = Sim\nVocê precisa avaliar o Windows Autopilot e a atualização in-loco (in-place upgrade) como métodos de implantação para implementar o Windows 11 Pro nos dispositivos, mantendo todas as configurações e aplicativos dos usuários.\n\nQuais dispositivos podem ser atualizados usando cada método?",
    "pares": [
      {
        "requisito": "Windows Autopilot:",
        "opcoes": [
          "Nenhum dos dispositivos",
          "Device1 apenas",
          "Device1 e Device3 apenas",
          "Device1, Device2 e Device3"
        ],
        "resposta": 0
      },
      {
        "requisito": "Atualização in-loco (In-place upgrade):",
        "opcoes": [
          "Nenhum dos dispositivos",
          "Device1 apenas",
          "Device1 e Device3 apenas",
          "Device1, Device2 e Device3"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Windows Autopilot é usado para provisionar dispositivos novos ou redefinidos de fábrica, e não realiza atualização de sistema operacional (de Windows 10 para Windows 11) preservando aplicativos e configurações do usuário — logo, nenhum dos dispositivos pode ser atualizado por esse método. A atualização in-loco preserva aplicativos e configurações, mas exige arquitetura compatível: como o Windows 11 existe apenas em 64 bits, somente o Device1 e o Device3 (Windows 10 Pro 64 bits) podem passar por atualização in-loco; o Device2 (32 bits) exige instalação limpa.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/upgrade/windows-upgrade-paths",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 51
  {
    "tipo": "dragdrop",
    "texto": "Você tem 100 computadores que executam o Windows 10 e planeja implantar o Windows 11 neles executando uma instalação do tipo limpar e carregar (wipe and load). Você precisa recomendar um método para manter as configurações e os dados dos usuários.\n\nQuais três ações você deve recomendar que sejam executadas em sequência? Organize as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Configurar o redirecionamento de pastas conhecidas no Microsoft OneDrive." },
      { "label": "Executar scanstate.exe." },
      { "label": "Executar loadstate.exe." },
      { "label": "Habilitar o Enterprise State Roaming." },
      { "label": "Criar um backup de imagem do sistema." },
      { "label": "Implantar o Windows 11." },
      { "label": "Restaurar um backup de imagem do sistema." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Executar scanstate.exe."],
      "2": ["Implantar o Windows 11."],
      "3": ["Executar loadstate.exe."]
    },
    "explicacao": "Na migração de estado do usuário com a Ferramenta de Migração de Estado do Usuário (USMT) em cenários wipe and load, primeiro executa-se o scanstate.exe no sistema Windows 10 para capturar os arquivos e configurações do usuário em um repositório de migração; em seguida, realiza-se a implantação limpa do Windows 11; e, por último, executa-se o loadstate.exe para restaurar os dados e configurações migrados no novo sistema operacional.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/usmt/usmt-scanstate-syntax",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 52
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune Suite e o Windows Autopilot para implantar o Windows 11 em dispositivos. Um engenheiro de suporte relata que, quando uma implantação falha, não é possível coletar os logs de implantação do dispositivo com falha.\nVocê precisa garantir que, quando uma implantação falhar, os logs de implantação possam ser coletados.\n\nO que você deve configurar?",
    "opcoes": [
      "as configurações de registro automático",
      "o perfil de implantação do Windows Autopilot",
      "o perfil da Página de Status de Registro (ESP)",
      "o perfil de configuração de dispositivo"
    ],
    "resposta": 2,
    "explicacao": "A opção \"Permitir que os usuários coletem logs sobre erros de instalação\" é configurada diretamente no perfil da Página de Status de Registro (Enrollment Status Page — ESP) no Microsoft Intune. Quando habilitada, exibe o botão \"Coletar logs\" na tela de erro durante falhas do Autopilot.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/enrollment/windows-enrollment-status",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 53
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura do Microsoft 365 E5 que contém um usuário chamado User1 e usa o Microsoft Intune Suite. Você possui um dispositivo chamado Device1 registrado no Intune.\nVocê precisa garantir que o User1 possa usar a Ajuda Remota (Remote Help) a partir do centro de administração do Intune para o Device1.\n\nQuais três ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Implantar o aplicativo Ajuda Remota (Remote Help) no Device1.",
      "Atribuir a função Operador do Suporte Técnico (Help Desk Operator) ao User1.",
      "Atribuir a função Administrador do Intune ao User1.",
      "Atribuir uma licença Microsoft 365 E5 ao User1.",
      "Executar novamente a integração do dispositivo no Device1.",
      "Atribuir a licença de complemento Ajuda Remota (Remote Help add-on) ao User1."
    ],
    "respostas": [0, 1, 5],
    "explicacao": "Para que o User1 forneça suporte via Ajuda Remota no Device1, o aplicativo Ajuda Remota precisa estar instalado no dispositivo gerenciado (Device1), o User1 precisa de permissões RBAC adequadas no Intune (como a função integrada Operador do Suporte Técnico, respeitando o privilégio mínimo) e precisa possuir licenciamento válido para o recurso (licença de complemento Remote Help / Intune Suite).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/fundamentals/remote-help",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 54
  {
    "tipo": "unica",
    "texto": "Você tem um dispositivo compatível com Windows 11 chamado Device1 que executa o Windows 10 Enterprise de 64 bits e possui o Microsoft Office 2019 instalado. Você tem as seguintes imagens do Windows 11 Enterprise:\n• Image1 (x64): Imagem personalizada do Windows 11 com o Office 2021 instalado\n• Image2 (x64): Imagem padrão do Windows 11 criada pela Microsoft\n\nQuais imagens podem ser usadas para executar uma atualização in-loco (in-place upgrade) do Device1?",
    "opcoes": [
      "Image1 apenas",
      "Image2 apenas",
      "Image1 e Image2"
    ],
    "resposta": 1,
    "explicacao": "A atualização in-loco (in-place upgrade) do Windows exige obrigatoriamente a mídia/imagem padrão oficial criada pela Microsoft (install.wim padrão — Image2). Imagens personalizadas capturadas com aplicativos pré-instalados (como a Image1 com Office 2021) não são suportadas para atualização in-loco, pois o processo preserva os aplicativos existentes e não consegue resolver conflitos com aplicativos embutidos na imagem.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/windows-10-deployment-scenarios",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 55
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune Suite. Sua rede contém um domínio Active Directory Domain Services (AD DS) local que sincroniza com um locatário do Microsoft Entra ID usando o Microsoft Entra Connect. Você usa o Microsoft Intune e o Configuration Manager para gerenciar dispositivos.\nVocê precisa recomendar um plano de implantação para novos dispositivos Windows 11 que atenda aos seguintes requisitos:\n• Os dispositivos do departamento de marketing devem ser ingressados apenas no domínio AD DS. O departamento de TI instalará aplicativos complexos nos dispositivos no momento da compilação (build time), antes de entregá-los aos usuários.\n• Os dispositivos do departamento de vendas (Sales) devem ser ingressados no Microsoft Entra ID e serão enviados diretamente do fabricante para a residência dos usuários.\n• O esforço administrativo deve ser minimizado.\n\nQual método de implantação você deve recomendar para cada departamento?",
    "pares": [
      {
        "requisito": "Vendas (Sales):",
        "opcoes": [
          "Configuration Manager",
          "Windows Autopilot com registro automático",
          "Windows Autopilot com registro manual",
          "Windows Autopilot com registro OEM"
        ],
        "resposta": 3
      },
      {
        "requisito": "Marketing:",
        "opcoes": [
          "Configuration Manager",
          "Windows Autopilot com registro automático",
          "Windows Autopilot com registro manual",
          "Windows Autopilot com registro OEM"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para Vendas (Sales), os dispositivos serão enviados diretamente do fabricante para os usuários finais e ingressados no Microsoft Entra ID; o Windows Autopilot com registro OEM permite que o fabricante registre os hashes de hardware diretamente no locatário, minimizando o esforço da TI. Para Marketing, os dispositivos ingressarão apenas no AD DS local (cenário não suportado pelo Autopilot) e exigem instalação de aplicativos complexos pela TI antes da entrega, tornando o Microsoft Configuration Manager o método adequado.",
    "link": "https://learn.microsoft.com/pt-br/autopilot/overview",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 56
  {
    "tipo": "unica",
    "texto": "Você tem um compartilhamento de implantação do Microsoft Deployment Toolkit (MDT) chamado DS1. No nó Out-of-Box Drivers, você cria pastas contendo drivers para diferentes modelos de hardware. Você precisa configurar a tarefa Inject Drivers do MDT para usar a detecção PnP (Plug and Play) para instalar os drivers de um dos modelos de hardware.\n\nO que você deve fazer primeiro?",
    "opcoes": [
      "Importar um pacote de sistema operacional.",
      "Criar um perfil de seleção (selection profile).",
      "Adicionar uma tarefa Gather à sequência de tarefas.",
      "Adicionar uma tarefa Validate à sequência de tarefas."
    ],
    "resposta": 1,
    "explicacao": "Para direcionar a tarefa Inject Drivers a uma pasta específica de drivers de um modelo de hardware usando detecção PnP no MDT, você deve primeiro criar um perfil de seleção (selection profile) que aponte para a pasta correspondente em Out-of-Box Drivers e, depois, selecionar esse perfil na etapa Inject Drivers da sequência de tarefas.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/deploy-a-windows-10-image-using-mdt",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você tem um servidor local chamado Server1 que hospeda um compartilhamento de implantação do Microsoft Deployment Toolkit (MDT) chamado MDT1. Você precisa garantir que o MDT1 dê suporte a implantações multicast.\n\nO que você deve instalar no Server1?",
    "opcoes": [
      "E/S de Múltiplos Caminhos (MPIO)",
      "Conector MultiPoint (Multipoint Connector)",
      "Serviços de Implantação do Windows (WDS)",
      "Windows Server Update Services (WSUS)"
    ],
    "resposta": 2,
    "explicacao": "O MDT depende dos Serviços de Implantação do Windows (Windows Deployment Services — WDS) para fornecer recursos de inicialização de rede via PXE e transmissões multicast durante implantações simultâneas de sistemas operacionais em vários clientes.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/deploy-a-windows-10-image-using-mdt",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 58
  {
    "tipo": "unica",
    "texto": "Sua empresa padronizou o Windows 10 Enterprise para todos os usuários. Alguns usuários compram o próprio computador no varejo com o Windows 10 Pro instalado. Você precisa recomendar uma solução para atualizar os computadores para o Windows 10 Enterprise, ingressá-los no Microsoft Entra ID e instalar vários aplicativos da Microsoft Store, atendendo aos seguintes requisitos:\n• Garantir que quaisquer aplicativos instalados pelos usuários sejam mantidos.\n• Minimizar a intervenção do usuário.\n\nQual é a melhor recomendação para atingir o objetivo?",
    "opcoes": [
      "Windows Autopilot",
      "Microsoft Deployment Toolkit (MDT)",
      "um pacote de provisionamento do Designer de Configuração do Windows (Windows Configuration Designer)",
      "Serviços de Implantação do Windows (WDS)"
    ],
    "resposta": 2,
    "explicacao": "Um pacote de provisionamento (.ppkg) criado com o Designer de Configuração do Windows (Windows Configuration Designer) pode ser aplicado a um dispositivo existente sem apagar dados ou aplicativos instalados pelo usuário, permitindo alterar a edição do Windows (Pro para Enterprise), realizar o ingresso em massa no Microsoft Entra ID e instalar aplicativos com mínima intervenção do usuário.",
    "link": "https://learn.microsoft.com/pt-br/windows/configuration/provisioning-packages/provisioning-packages",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 59
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário com soluções diferentes.\n\nSua empresa tem um locatário do Microsoft Entra ID chamado contoso.com que contém vários dispositivos Windows 10. Quando novos dispositivos Windows 10 são ingressados em contoso.com, os usuários são solicitados a configurar um PIN de quatro dígitos. Você precisa garantir que os usuários sejam solicitados a configurar um PIN de seis dígitos ao ingressar os dispositivos Windows 10 em contoso.com.\n\nSolução: No centro de administração do Microsoft Entra, você modifica as Configurações de usuário (User settings) e as Configurações de dispositivo (Device settings).\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "As configurações de usuário e de dispositivo no centro de administração do Microsoft Entra não controlam o comprimento mínimo do PIN do Windows Hello para Empresas. Para exigir um PIN de seis dígitos durante o ingresso, é necessário habilitar o registro automático de MDM e configurar a política de registro do Windows Hello para Empresas no Microsoft Intune.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/windows-hello",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 60
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário com soluções diferentes.\n\nSua empresa tem um locatário do Microsoft Entra ID chamado contoso.com que contém vários dispositivos Windows 10. Quando novos dispositivos Windows 10 são ingressados em contoso.com, os usuários são solicitados a configurar um PIN de quatro dígitos. Você precisa garantir que os usuários sejam solicitados a configurar um PIN de seis dígitos ao ingressar os dispositivos Windows 10 em contoso.com.\n\nSolução: No centro de administração do Microsoft Entra, você configura o registro automático de gerenciamento de dispositivo móvel (MDM). No centro de administração do Microsoft Intune, você cria e atribui um perfil de restrições de dispositivo (device restrictions profile).\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Embora o registro automático de MDM seja necessário, um perfil de restrições de dispositivo no Microsoft Intune gerencia políticas de senha e recursos gerais do sistema, não o comprimento mínimo de PIN do Windows Hello para Empresas aplicado no registro. Para isso, devem ser configuradas as opções de registro do Windows Hello para Empresas (ou uma política de proteção de conta do Windows Hello para Empresas).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/windows-hello",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 61
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário com soluções diferentes.\n\nSua empresa tem um locatário do Microsoft Entra ID chamado contoso.com que contém vários dispositivos Windows 10. Quando novos dispositivos Windows 10 são ingressados em contoso.com, os usuários são solicitados a configurar um PIN de quatro dígitos. Você precisa garantir que os usuários sejam solicitados a configurar um PIN de seis dígitos ao ingressar os dispositivos Windows 10 em contoso.com.\n\nSolução: No centro de administração do Microsoft Entra, você configura o registro automático de gerenciamento de dispositivo móvel (MDM). No centro de administração do Microsoft Intune, você configura as opções de registro do Windows Hello para Empresas (Windows Hello for Business).\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Habilitar o registro automático de MDM no Microsoft Entra garante que os novos dispositivos Windows 10 sejam registrados automaticamente no Intune durante o ingresso. Em seguida, configurar as opções de registro do Windows Hello para Empresas no Intune (definindo o comprimento mínimo do PIN como 6) garante que os usuários sejam solicitados a criar um PIN de seis dígitos durante o provisionamento.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/windows-hello",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 62
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nA Contoso é uma empresa de consultoria com escritórios em Montreal, Seattle e Nova York, e está abrindo uma filial em Phoenix. Os computadores são gerenciados pelo Configuration Manager e os dispositivos móveis são gerenciados pelo Microsoft Intune.\nEntre os requisitos técnicos da Contoso está: \"Bloquear o envio de dados de diagnóstico e telemetria de uso pelos dispositivos iOS.\"\n\nVocê precisa atender ao requisito técnico para os dispositivos iOS. Qual objeto você deve criar no Intune?",
    "opcoes": [
      "um perfil de implantação",
      "uma política de proteção de aplicativo",
      "um perfil de configuração de dispositivo",
      "uma política de conformidade"
    ],
    "resposta": 2,
    "explicacao": "Para impedir que dispositivos iOS/iPadOS enviem dados de diagnóstico e uso à Apple, configura-se a definição \"Bloquear envio de dados de diagnóstico e uso para a Apple\" dentro de um perfil de configuração de dispositivo (modelo Restrições de dispositivo para iOS/iPadOS) no Microsoft Intune.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/configuration/device-restrictions-ios",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 63
  {
    "tipo": "simnao",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nOs dispositivos registrados no Microsoft Intune estão configurados abaixo:\n• Device1: Android; Criptografia = Desabilitada; Membro de = Group1\n• Device2: iOS; Criptografia = Não aplicável; Membro de = Group2, Group3\n• Device3: Android; Criptografia = Desabilitada; Membro de = Group2, Group3\n• Device4: iOS; Criptografia = Não aplicável; Membro de = Group2\nAs políticas de conformidade no Intune são:\n• Policy1: Android; Exigir criptografia = Não configurado; Incluir = Group3; Excluir = Nenhum\n• Policy2: iOS; Exigir criptografia = Não aplicável; Incluir = Group2; Excluir = Group3\n• Policy3: Android; Exigir criptografia = Exigir; Incluir = Group1; Excluir = Nenhum\n\nVocê está avaliando quais dispositivos estão compatíveis. Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Device1 está compatível.",
      "Device3 está compatível.",
      "Device4 está compatível."
    ],
    "respostas": [false, true, true],
    "explicacao": "O Device1 (Android, Group1) recebe a Policy3, que exige criptografia; como sua criptografia está desabilitada, ele não está compatível (Não). O Device3 (Android, Group2 e Group3) recebe apenas a Policy1 (Android, atribuída ao Group3), na qual a exigência de criptografia está como Não configurado; portanto, ele está compatível (Sim). O Device4 (iOS, Group2) recebe a Policy2 (iOS, atribuída ao Group2 com exclusão do Group3) e cumpre todos os requisitos (Sim).",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/device-compliance-get-started",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 64
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nA Contoso está abrindo um novo escritório em Phoenix, onde a maioria dos usuários trabalhará de casa. Novos computadores com o Windows 10 Pro pré-instalado já foram comprados. Um dos requisitos técnicos é implantar o Windows 10 Enterprise nesses computadores dos usuários de Phoenix usando o Windows Autopilot.\n\nVocê precisa se preparar para a implantação dos computadores do escritório de Phoenix. O que você deve fazer primeiro?",
    "opcoes": [
      "Generalizar os computadores e configurar as Configurações de dispositivo no centro de administração do Microsoft Entra.",
      "Extrair o número de série de cada computador para um arquivo XML e carregar o arquivo no centro de administração do Microsoft Intune.",
      "Extrair as informações de ID de hardware de cada computador para um arquivo CSV e carregar o arquivo no centro de administração do Microsoft Intune.",
      "Generalizar os computadores e configurar as definições de Mobilidade (MDM e MAM) no centro de administração do Microsoft Entra.",
      "Extrair as informações de número de série de cada computador para um arquivo CSV e carregar o arquivo no centro de administração do Microsoft Intune."
    ],
    "resposta": 2,
    "explicacao": "Como os computadores já foram comprados (portanto não registrados previamente pelo OEM), é necessário coletar o hash/ID de hardware de cada máquina (por exemplo, com o script Get-WindowsAutopilotInfo.ps1) em um arquivo CSV e importá-lo no centro de administração do Microsoft Intune para registrá-los no serviço Windows Autopilot. Somente o número de série não é suficiente para o registro manual via CSV.",
    "link": "https://learn.microsoft.com/pt-br/autopilot/add-devices",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 65
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nO domínio da Contoso possui os seguintes usuários no Intune:\n• User1: Função = Administrador do Intune; Membro de = GroupA\n• User2: Função = Nenhuma; Membro de = GroupB; configurado como Gerente de Registro de Dispositivo (DEM) no Intune.\nAs restrições de limite de dispositivos no Intune estão configuradas assim:\n• Prioridade 1: Restriction1 — Limite: 15 dispositivos — Atribuída a: GroupB\n• Prioridade 2: Restriction2 — Limite: 10 dispositivos — Atribuída a: GroupA\n• Padrão: Todos os usuários — Limite: 5 dispositivos\n\nQual é o número máximo de dispositivos que User1 e User2 podem registrar no Intune?",
    "pares": [
      {
        "requisito": "User1 pode registrar no máximo:",
        "opcoes": [
          "5 dispositivos",
          "10 dispositivos",
          "15 dispositivos",
          "1.000 dispositivos",
          "Um número ilimitado de dispositivos"
        ],
        "resposta": 1
      },
      {
        "requisito": "User2 pode registrar no máximo:",
        "opcoes": [
          "5 dispositivos",
          "10 dispositivos",
          "15 dispositivos",
          "1.000 dispositivos",
          "Um número ilimitado de dispositivos"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "O User1 é membro do GroupA e recebe a política Restriction2 (Prioridade 2), que tem precedência sobre o limite padrão de 5 dispositivos, permitindo registrar até 10 dispositivos (a função Administrador do Intune não remove o limite de registro de dispositivos). O User2 está configurado como Gerente de Registro de Dispositivo (DEM), o que lhe permite registrar e gerenciar até 1.000 dispositivos no Microsoft Intune, independentemente das restrições padrão de limite de dispositivos.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/enrollment/device-enrollment-manager-enroll",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 66
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nOs dispositivos registrados no Intune são:\n• Device1: Android; Membro de = Group1\n• Device2: iOS; Membro de = Group2, Group3\n• Device3: Android; Membro de = Group2, Group3\n• Device4: iOS; Membro de = Group2\nAs políticas de conformidade de dispositivo e suas atribuições são:\n• Policy1: Plataforma = Android; Incluir = Group3; Excluir = Nenhum\n• Policy2: Plataforma = iOS; Incluir = Group2; Excluir = Group3\n• Policy3: Plataforma = Android; Incluir = Group1; Excluir = Nenhum\n\nA quais dispositivos a Policy1 e a Policy2 se aplicam?",
    "pares": [
      {
        "requisito": "Policy1:",
        "opcoes": [
          "Device1 apenas",
          "Device2 apenas",
          "Device3 apenas",
          "Device4 apenas",
          "Device2 e Device3 apenas",
          "Device1 e Device3 apenas",
          "Device1, Device2 e Device3"
        ],
        "resposta": 2
      },
      {
        "requisito": "Policy2:",
        "opcoes": [
          "Device1 apenas",
          "Device2 apenas",
          "Device3 apenas",
          "Device4 apenas",
          "Device2 e Device3 apenas",
          "Device1 e Device3 apenas",
          "Device1, Device2 e Device3"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "A Policy1 destina-se à plataforma Android e inclui o Group3; embora Device2 e Device3 estejam no Group3, apenas o Device3 é Android, portanto a Policy1 aplica-se somente ao Device3. A Policy2 destina-se à plataforma iOS, inclui o Group2 e exclui o Group3; entre os dispositivos iOS do Group2 (Device2 e Device4), o Device2 é excluído por também pertencer ao Group3, restando apenas o Device4.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/protect/device-compliance-get-started",
    "dominio": "Gerenciar identidade e conformidade",
    "simulado": "md-102-bloco01"
  },

  // Questao 67
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio Active Directory chamado contoso.com com dois computadores executando o Windows 10 chamados Computer1 e Computer2. No Computer1, você precisa executar o cmdlet Invoke-Command para rodar vários comandos do PowerShell no Computer2.\n\nO que você deve fazer primeiro?",
    "opcoes": [
      "No Computer2, executar o cmdlet Enable-PSRemoting.",
      "No Computer2, adicionar o Computer1 ao grupo Usuários de Gerenciamento Remoto (Remote Management Users).",
      "No Active Directory, configurar a opção Confiável para Delegação na conta de computador do Computer2.",
      "No Computer1, executar o cmdlet New-PSSession."
    ],
    "resposta": 0,
    "explicacao": "Para que o Computer2 aceite conexões remotas enviadas pelo Invoke-Command a partir do Computer1, é necessário primeiro habilitar a comunicação remota do PowerShell no computador de destino (Computer2) executando o cmdlet Enable-PSRemoting, que inicia o serviço WinRM, cria o ouvinte e libera a porta no firewall.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/enable-psremoting",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 68
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os seguintes dispositivos:\n• Device1: Windows 11 Pro | Tipo de ingresso no Microsoft Entra: Ingressado (Joined)\n• Device2: Windows 11 Pro | Tipo de ingresso no Microsoft Entra: Registrado (Registered)\n• Device3: Windows 10 Pro | Tipo de ingresso no Microsoft Entra: Ingressado (Joined)\n• Device4: Windows 10 Pro | Tipo de ingresso no Microsoft Entra: Registrado (Registered)\n\nQuais dispositivos podem ser ativados usando a Ativação de Assinatura (Subscription Activation)?",
    "opcoes": [
      "Device1 apenas",
      "Device1 e Device2 apenas",
      "Device1 e Device3 apenas",
      "Device1, Device2, Device3 e Device4"
    ],
    "resposta": 2,
    "explicacao": "A Ativação de Assinatura do Windows requer que o dispositivo execute uma edição qualificada (como Windows 10 Pro ou Windows 11 Pro) e esteja ingressado no Microsoft Entra (Entra joined) ou ingressado no Microsoft Entra híbrido (Hybrid Entra joined). Dispositivos apenas registrados (Entra registered) não são elegíveis. Portanto, apenas Device1 e Device3 podem usar a Ativação de Assinatura.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/windows-10-subscription-activation",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 69
  {
    "tipo": "unica",
    "texto": "Você tem 25 computadores que executam o Windows 10 Pro e uma assinatura do Microsoft 365 E5 que usa o Microsoft Intune. Você precisa atualizar os computadores para o Windows 11 Enterprise usando uma atualização in-loco. A solução deve minimizar o esforço administrativo.\n\nO que você deve usar?",
    "opcoes": [
      "Microsoft Deployment Toolkit (MDT) e uma imagem padrão do Windows 11 Enterprise",
      "Microsoft Configuration Manager e uma imagem personalizada do Windows 11 Enterprise",
      "Windows Autopilot",
      "Ativação de Assinatura (Subscription Activation)"
    ],
    "resposta": 3,
    "explicacao": "A Ativação de Assinatura (Subscription Activation) atualiza automaticamente a edição de dispositivos Windows Pro qualificados para Windows Enterprise sem a necessidade de chaves de produto ou reimagem, minimizando o esforço administrativo em ambientes Microsoft 365 E5 gerenciados pelo Intune. Imagens personalizadas não são suportadas para atualização in-loco e o Windows Autopilot destina-se ao provisionamento inicial.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/windows-10-subscription-activation",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 70
  {
    "tipo": "unica",
    "texto": "Você usa o Microsoft Deployment Toolkit (MDT) para gerenciar implantações do Windows 11. No Deployment Workbench, você modifica as configurações do WinPE e adiciona suporte ao PowerShell. Você precisa gerar um novo conjunto de arquivos de imagem de inicialização do WinPE contendo as configurações atualizadas.\n\nO que você deve fazer?",
    "opcoes": [
      "No nó Deployment Shares, atualizar o compartilhamento de implantação (Update Deployment Share).",
      "No nó Advanced Configuration, criar uma nova mídia.",
      "No nó Packages, importar um novo pacote de sistema operacional.",
      "No nó Operating Systems, importar um novo sistema operacional."
    ],
    "resposta": 0,
    "explicacao": "Sempre que alterações são feitas nas configurações do WinPE, nos drivers do WinPE ou no Bootstrap.ini no Deployment Workbench do MDT, é necessário executar a ação Atualizar Compartilhamento de Implantação (Update Deployment Share) no nó Deployment Shares para reconstruir as imagens de inicialização (.wim e .iso) com os novos recursos incluídos.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/deploy-a-windows-10-image-using-mdt",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 71
  {
    "tipo": "unica",
    "texto": "Você está substituindo 100 dispositivos Windows de propriedade da empresa e precisa usar o Microsoft Deployment Toolkit (MDT) para limpar com segurança e descomissionar os dispositivos, atendendo aos seguintes requisitos:\n• Fazer backup do estado do usuário.\n• Minimizar o esforço administrativo.\n\nQual modelo de sequência de tarefas (task sequence template) você deve usar?",
    "opcoes": [
      "Standard Client Task Sequence",
      "Standard Client Replace Task Sequence",
      "Litetouch OEM Task Sequence",
      "Sysprep and Capture"
    ],
    "resposta": 1,
    "explicacao": "O modelo Standard Client Replace Task Sequence no MDT é projetado especificamente para cenários de substituição de computadores antigos: ele captura o backup completo do estado do usuário (via USMT) e opcionalmente faz o backup do sistema antes de limpar e descomissionar a máquina antiga, exigindo esforço administrativo mínimo.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/get-started-with-the-microsoft-deployment-toolkit",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 72
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio Active Directory com um computador chamado Computer1 que executa o Windows 11. Você precisa habilitar o serviço Gerenciamento Remoto do Windows (WinRM) no Computer1 e executar as seguintes configurações:\n• Definir o tipo de inicialização do serviço WinRM como Automático.\n• Criar um ouvinte (listener) que aceite solicitações de qualquer endereço IP.\n• Habilitar uma exceção de firewall para comunicações WS-Management.\n\nQual cmdlet do PowerShell você deve usar?",
    "opcoes": [
      "Connect-WSMan",
      "Enable-PSRemoting",
      "Invoke-WSManAction",
      "Enable-PSSessionConfiguration"
    ],
    "resposta": 1,
    "explicacao": "O cmdlet Enable-PSRemoting automatiza todas as etapas necessárias para receber comandos remotos do PowerShell: inicia o serviço WinRM, altera seu tipo de inicialização para Automático, cria um ouvinte que aceita solicitações em qualquer endereço IP e habilita a exceção de firewall para o tráfego WS-Management.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/enable-psremoting",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 73
  {
    "tipo": "simnao",
    "texto": "Sua rede contém um domínio Active Directory Domain Services (AD DS) local sincronizado com um locatário do Microsoft Entra ID. O locatário contém os usuários:\n• User1: Membro de = Group1; Sincronização local = Desabilitada\n• User2: Membro de = Group2; Sincronização local = Habilitada\nVocê atribui licenças Windows 10/11 Enterprise E5 para Group1 e User2.\nVocê implanta os dispositivos:\n• Device1: Windows 11 Pro; Ingressado em = Microsoft Entra ID\n• Device2: Windows 11 Pro; Ingressado em = AD DS\n• Device3: Windows 10 Pro; Ingressado em = Microsoft Entra ID\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Se User1 entrar no Device1, o Device1 será atualizado automaticamente para o Windows 11 Enterprise.",
      "Se User2 entrar no Device2, o Device2 será atualizado automaticamente para o Windows 11 Enterprise.",
      "Se User2 entrar no Device3, o Device3 será atualizado automaticamente para o Windows 11 Enterprise."
    ],
    "respostas": [true, false, false],
    "explicacao": "O Device1 executa o Windows 11 Pro e está ingressado no Microsoft Entra ID; quando o User1 (licenciado via Group1 com Windows 10/11 Enterprise E5) entra nele, a Ativação de Assinatura faz o upgrade automático para Windows 11 Enterprise (Sim). O Device2 está ingressado apenas no AD DS local (não no Microsoft Entra ID nem híbrido), portanto não pode usar a Ativação de Assinatura (Não). O Device3 executa Windows 10 Pro, de modo que a Ativação de Assinatura o atualiza para Windows 10 Enterprise, e não para Windows 11 Enterprise (Não).",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/windows-10-subscription-activation",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 74
  {
    "tipo": "simnao",
    "texto": "Sua rede contém um domínio Active Directory chamado adatum.com, um grupo de trabalho (Workgroup) e computadores Windows 10:\n• Computer1: membro de Adatum.com; Perfil ativo do Firewall do Windows Defender = Domínio\n• Computer2: membro de Adatum.com; Perfil ativo do Firewall do Windows Defender = Domínio\n• Computer3: membro de Workgroup; Perfil ativo do Firewall do Windows Defender = Público\nAs contas locais de Administrador nos três computadores têm o mesmo nome de usuário e senha.\nNo Computer1, o Firewall do Windows Defender (Aplicativos permitidos) permite no perfil Domínio apenas: Proximity Sharing, Recommended Troubleshooting, Remote Assistance e Remote Service Management (estando desmarcados Remote Desktop, Remote Event Log Management, Remote Event Monitor, Remote Scheduled Tasks Management, Remote Shutdown, Remote Volume Management e Routing and Remote Access).\nOs serviços no Computer1 têm os estados: RasAuto (Parado), RasMan (Em execução), RemoteAccess (Parado), RemoteRegistry (Parado), RetailDemo (Parado), RmSvc (Em execução), RpcEptMapper (Em execução), RpcLocator (Parado) e RpcSs (Em execução).\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A partir do Computer2, você pode usar o Gerenciamento de Disco (Disk Management) para gerenciar o Computer1 remotamente.",
      "A partir do Computer2, você pode usar o Editor do Registro (Registry Editor) para editar o registro do Computer1 remotamente.",
      "A partir do Computer3, você pode usar o Monitor de Desempenho (Performance Monitor) para monitorar o desempenho do Computer1."
    ],
    "respostas": [false, false, false],
    "explicacao": "No primeiro item, o Gerenciamento de Disco remoto exige que a regra Gerenciamento de Volume Remoto (Remote Volume Management) esteja permitida no Firewall do Windows Defender do Computer1, o que está desmarcado (Não). No segundo item, a edição remota do registro requer que o serviço Registro Remoto (RemoteRegistry) esteja em execução no Computer1, mas ele está Parado (Não). No terceiro item, o monitoramento remoto de desempenho exige exceções de firewall (Logs e Alertas de Desempenho / WMI) não habilitadas no Computer1, além de o Computer3 estar em um grupo de trabalho com perfil Público (Não).",
    "link": "https://learn.microsoft.com/pt-br/windows/security/operating-system-security/network-security/windows-firewall/",
    "dominio": "Gerenciar, manter e proteger dispositivos",
    "simulado": "md-102-bloco01"
  },

  // Questao 75
  {
    "tipo": "unica",
    "texto": "Você tem um host Hyper-V que contém as seguintes máquinas virtuais:\n• VM1: Geração 1 | 4 processadores virtuais | 16 GB de memória\n• VM2: Geração 2 | 1 processador virtual | 8 GB de memória\n• VM3: Geração 2 | 2 processadores virtuais | 4 GB de memória\n\nEm quais máquinas virtuais você pode instalar o Windows 11?",
    "opcoes": [
      "VM1 apenas",
      "VM3 apenas",
      "VM1 e VM2 apenas",
      "VM2 e VM3 apenas",
      "VM1, VM2 e VM3"
    ],
    "resposta": 1,
    "explicacao": "Para instalar o Windows 11 em uma máquina virtual do Hyper-V, ela precisa ser de Geração 2 (para dar suporte a UEFI, Inicialização Segura e vTPM 2.0) e atender aos requisitos mínimos de hardware de pelo menos 2 processadores virtuais e 4 GB de RAM. A VM1 é Geração 1 (incompatível) e a VM2 tem apenas 1 processador virtual (incompatível). Apenas a VM3 atende a todos os requisitos.",
    "link": "https://learn.microsoft.com/pt-br/windows/whats-new/windows-11-requirements",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 76
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa o Microsoft Intune e contém os seguintes usuários:\n• User1: Membro de = Group1; Licença = Nenhuma\n• User2: Membro de = Group1; Licença = Microsoft 365 E3\n• User3: Membro de = Group2; Licença = Microsoft 365 E5\nO Group2 foi atribuído à Página de Status de Registro (Enrollment Status Page).\nVocê possui os seguintes dispositivos:\n• Device1: Windows 10 Pro; Departamento = Marketing\n• Device2: Windows 10 Home; Departamento = Research\n• Device3: Windows 10; Departamento = Marketing\nVocê captura e carrega os IDs de hardware dos dispositivos do departamento de Marketing e configura o Windows Autopilot.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode concluir o processo do Autopilot no Device1.",
      "User2 pode concluir o processo do Autopilot no Device1.",
      "User3 pode visualizar informações de configuração do dispositivo durante a fase de registro do Device1."
    ],
    "respostas": [false, true, true],
    "explicacao": "O Windows Autopilot exige uma licença qualificada que inclua Microsoft Intune e Microsoft Entra ID P1/P2; como o User1 não possui licença, ele não pode concluir o Autopilot no Device1 (Não). O User2 possui licença Microsoft 365 E3 e o Device1 executa Windows 10 Pro com ID de hardware registrado (Marketing), podendo concluir o processo (Sim). O User3 possui Microsoft 365 E5 e pertence ao Group2, que está atribuído à Página de Status de Registro (ESP), permitindo visualizar as informações de progresso de configuração durante o registro do Device1 (Sim).",
    "link": "https://learn.microsoft.com/pt-br/autopilot/licensing-requirements",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 77
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém um usuário chamado User1, ao qual foi atribuída uma licença Windows 10/11 Enterprise E3. Você usa o Microsoft Intune Suite para gerenciar dispositivos.\nO User1 ativa os seguintes dispositivos:\n• Device1: Windows 11 Enterprise\n• Device2: Windows 10 Enterprise\n• Device3: Windows 11 Enterprise\n\nQuantos dispositivos adicionais o User1 pode ativar?",
    "opcoes": [
      "2",
      "3",
      "7",
      "8"
    ],
    "resposta": 0,
    "explicacao": "Cada licença de usuário do Windows 10/11 Enterprise E3 ou E5 permite ativar o Windows Enterprise em até 5 dispositivos por usuário por meio da Ativação de Assinatura. Como o User1 já ativou 3 dispositivos (Device1, Device2 e Device3), ele ainda pode ativar mais 2 dispositivos (5 - 3 = 2).",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/windows-10-subscription-activation",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 78
  {
    "tipo": "dragdrop",
    "texto": "Sua empresa tem um computador chamado Computer1 que executa o Windows 10 e era usado por um funcionário que deixou a empresa. Você planeja reaproveitar o Computer1 e atribuí-lo a um novo usuário, reimplantando-o com o Windows Autopilot.\n\nQuais três ações você deve executar em sequência? Organize as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Carregar o arquivo usando o Microsoft Intune." },
      { "label": "Gerar um arquivo CSV que contém as informações do computador." },
      { "label": "Redefinir o computador." },
      { "label": "Gerar um arquivo JSON que contém as informações do computador." },
      { "label": "Carregar o arquivo executando azcopy.exe." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Gerar um arquivo CSV que contém as informações do computador."],
      "2": ["Carregar o arquivo usando o Microsoft Intune."],
      "3": ["Redefinir o computador."]
    },
    "explicacao": "Para reaproveitar um computador existente com o Windows Autopilot, primeiro gera-se o arquivo CSV contendo o hash de hardware e o número de série do dispositivo (via script PowerShell); em seguida, importa-se esse arquivo CSV no Microsoft Intune para registrar o dispositivo no serviço Autopilot; por fim, redefine-se o computador para que o novo usuário passe pela experiência inicial (OOBE) configurada pelo Autopilot.",
    "link": "https://learn.microsoft.com/pt-br/autopilot/add-devices",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 79
  {
    "tipo": "unica",
    "texto": "Você usa o Microsoft Deployment Toolkit (MDT) para implantar o Windows 11. Você cria uma nova sequência de tarefas usando o modelo Standard Client Task Sequence para implantar o Windows 11 Enterprise em novos computadores que possuem um único disco rígido. Você precisa modificar a sequência de tarefas para criar um volume de sistema e um volume de dados.\n\nQual fase você deve modificar na sequência de tarefas?",
    "opcoes": [
      "Inicialização (Initialization)",
      "Restauração de Estado (State Restore)",
      "Pré-instalação (Preinstall)",
      "Pós-instalação (Postinstall)"
    ],
    "resposta": 2,
    "explicacao": "No modelo Standard Client Task Sequence do MDT, as etapas de particionamento e formatação do disco rígido (Format and Partition Disk — BIOS/UEFI) são executadas na fase Pré-instalação (Preinstall), antes que a imagem do sistema operacional seja aplicada ao disco.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/deploy-a-windows-10-image-using-mdt",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  },

  // Questao 80
  {
    "tipo": "unica",
    "texto": "Você tem um compartilhamento de implantação do Microsoft Deployment Toolkit (MDT). No Deployment Workbench, você abre o Assistente de Nova Sequência de Tarefas e seleciona o modelo Standard Client Upgrade Task Sequence. Você descobre que nenhuma imagem de sistema operacional está listada na página Selecionar SO (Select OS).\nVocê precisa conseguir selecionar uma imagem de sistema operacional para executar uma atualização in-loco para o Windows 11.\n\nO que você deve fazer?",
    "opcoes": [
      "Habilitar o monitoramento para o compartilhamento de implantação.",
      "Importar um conjunto completo de arquivos de origem (Full set of source files).",
      "Importar um arquivo de imagem personalizado.",
      "Executar o Assistente de Atualização de Compartilhamento de Implantação."
    ],
    "resposta": 1,
    "explicacao": "O modelo Standard Client Upgrade Task Sequence do MDT exige os arquivos completos de instalação do Windows (incluindo setup.exe e a estrutura completa da mídia) para executar uma atualização in-loco, exibindo apenas sistemas operacionais importados com a opção \"Conjunto completo de arquivos de origem\" (Full set of source files). Imagens personalizadas (.wim isolados) não aparecem nessa etapa.",
    "link": "https://learn.microsoft.com/pt-br/windows/deployment/deploy-windows-mdt/deploy-a-windows-10-image-using-mdt",
    "dominio": "Implantar o cliente Windows",
    "simulado": "md-102-bloco01"
  }
];