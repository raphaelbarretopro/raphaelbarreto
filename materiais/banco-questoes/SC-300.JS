export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os seguintes objetos:\n• Um dispositivo chamado Device1\n• Usuários chamados User1, User2, User3, User4 e User5\n• Grupos chamados Group1, Group2, Group3, Group4 e Group5\n\nOs grupos estão configurados conforme abaixo:\n• Group1 | Tipo: Segurança | Associação: Atribuída | Membros: User1, User3, Group2, Group3\n• Group2 | Tipo: Segurança | Associação: Usuário Dinâmico | Membros: User2\n• Group3 | Tipo: Segurança | Associação: Dispositivo Dinâmico | Membros: Device1\n• Group4 | Tipo: Microsoft 365 | Associação: Atribuída | Membros: User4\n• Group5 | Tipo: Microsoft 365 | Associação: Usuário Dinâmico | Membros: User5\n\nA quais grupos você pode atribuir diretamente uma licença Microsoft Office 365 Enterprise E5?",
    "opcoes": [
      "Apenas Group1 e Group4",
      "Group1, Group2, Group3, Group4 e Group5",
      "Apenas Group1 e Group2",
      "Apenas Group1",
      "Apenas Group1, Group2, Group4 e Group5"
    ],
    "resposta": 1,
    "explicacao": "No licenciamento baseado em grupo do Microsoft Entra ID, é possível atribuir licenças diretamente a qualquer grupo de segurança (com associação atribuída ou dinâmica, incluindo grupos de dispositivos dinâmicos, embora a licença em si só seja consumida por usuários) e também a grupos do Microsoft 365 que tenham o atributo SecurityEnabled definido como True — o que ocorre por padrão quando os grupos são criados no portal do Microsoft Entra ID. Portanto, todos os cinco grupos (Group1, Group2, Group3, Group4 e Group5) aceitam a atribuição direta da licença.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/licensing-groups-assign",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você tem uma organização do Microsoft Exchange que usa o espaço de endereço SMTP contoso.com. Vários usuários utilizam seus endereços de e-mail contoso.com para inscrição por autoatendimento (self-service sign-up) no Microsoft Entra ID.\nVocê obtém privilégios de Administrador Global no locatário do Microsoft Entra ID que contém os usuários inscritos por autoatendimento.\nVocê precisa impedir que os usuários criem contas no locatário contoso.com do Microsoft Entra ID para inscrição por autoatendimento em serviços do Microsoft 365.\nQual cmdlet do PowerShell você deve executar?",
    "opcoes": [
      "Set-MsolCompanySettings",
      "Set-MsolDomainFederationSettings",
      "Update-MsolFederatedDomain",
      "Set-MsolDomain"
    ],
    "resposta": 0,
    "explicacao": "O cmdlet Set-MsolCompanySettings permite controlar as configurações globais do diretório relacionadas à inscrição por autoatendimento por meio dos parâmetros -AllowEmailVerifiedUsers $false (impede que usuários com e-mail verificado ingressem automaticamente no locatário) e -AllowAdHocSubscriptions $false (bloqueia assinaturas ad-hoc de autoatendimento). Os demais cmdlets gerenciam propriedades de domínio ou federação e não controlam políticas de inscrição por autoatendimento.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/directory-self-service-signup",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft 365 que usa o domínio fabrikam.com. Nas configurações de colaboração externa do Microsoft Entra ID, o recurso \"Senha de uso único por email para convidados\" (Email One-Time Passcode for guests) está habilitado (Sim), a inscrição por autoatendimento via fluxos de usuário está desabilitada (Não) e as restrições de colaboração permitem o envio de convites para qualquer domínio.\nUm usuário do domínio fabrikam.com compartilha uma biblioteca de documentos do Microsoft SharePoint Online com os usuários abaixo:\n• User1 (User1@contoso.com) — Usuário convidado já existente em fabrikam.com\n• User2 (User2@outlook.com) — Usuário que nunca acessou recursos em fabrikam.com\n• User3 (User3@fabrikam.com) — Usuário membro em fabrikam.com\n\nQuais usuários receberão uma senha de uso único (passcode) por e-mail?",
    "opcoes": [
      "Apenas User2",
      "Apenas User1",
      "Apenas User1 e User2",
      "User1, User2 e User3"
    ],
    "resposta": 0,
    "explicacao": "Quando o recurso de senha de uso único por e-mail (Email OTP) para convidados está habilitado, apenas usuários externos recém-convidados que ainda não resgataram um convite no locatário utilizam o código de uso único enviado por e-mail ao acessar o recurso compartilhado. O User1 já é um usuário convidado registrado em fabrikam.com e continua usando seu método de autenticação anterior. O User3 é um usuário interno do domínio fabrikam.com e não utiliza OTP de convidado. Assim, apenas o User2 receberá o código por e-mail.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/one-time-passcode",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você tem 2.500 usuários com licenças Microsoft Office 365 Enterprise E3 atribuídas individualmente.\nNa folha Grupos do Centro de administração do Microsoft Entra, você atribui licenças Microsoft 365 Enterprise E5 aos usuários por meio de grupo.\nVocê precisa remover as licenças Office 365 Enterprise E3 dos usuários utilizando o menor esforço administrativo possível.\nO que você deve usar?",
    "opcoes": [
      "A folha Governança de Identidades (Identity Governance) no Centro de administração do Microsoft Entra",
      "O cmdlet Set-AzureAdUser",
      "A folha Licenças (Licenses) no Centro de administração do Microsoft Entra",
      "O cmdlet Set-WindowsProductKey"
    ],
    "resposta": 2,
    "explicacao": "A folha Licenças no Centro de administração do Microsoft Entra permite selecionar o produto Office 365 Enterprise E3, visualizar todos os usuários licenciados diretamente e remover as atribuições em massa de forma centralizada com o menor esforço administrativo. A folha Governança de Identidades trata de revisões de acesso e pacotes de direitos, o cmdlet Set-AzureAdUser altera propriedades do usuário (não licenças em massa) e Set-WindowsProductKey gerencia chaves de ativação do Windows.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/licensing-groups-migrate-users",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 05
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Microsoft 365 chamado contoso.com com acesso de usuário convidado habilitado. Os seguintes usuários foram convidados para colaborar com contoso.com:\n• User1@outlook.com | Tipo: Convidado | Convite aceito: Não | Recurso compartilhado: Aplicativo empresarial\n• User2@fabrikam.com | Tipo: Convidado | Convite aceito: Sim | Recurso compartilhado: Aplicativo empresarial\n\nNas configurações de colaboração externa do Centro de administração do Microsoft Entra, você define as Restrições de colaboração como \"Permitir convites apenas para os domínios especificados (mais restritivo)\" e adiciona apenas o domínio de destino \"outlook.com\".\nEm um site do Microsoft SharePoint Online, um usuário tenta convidar User3@adatum.com para o site.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode aceitar o convite e obter acesso ao aplicativo empresarial.",
      "User2 pode acessar o aplicativo empresarial.",
      "User3 pode aceitar o convite e obter acesso ao site do SharePoint."
    ],
    "respostas": [true, true, false],
    "explicacao": "A primeira afirmação é verdadeira (Sim) porque o domínio outlook.com está na lista de domínios permitidos, possibilitando que User1 aceite o convite e acesse o aplicativo empresarial. A segunda afirmação é verdadeira (Sim) porque as restrições de colaboração afetam apenas o envio de novos convites e não revogam o acesso de convidados existentes que já aceitaram o convite anteriormente, como User2. A terceira afirmação é falsa (Não) porque o domínio adatum.com não está incluído na lista de domínios permitidos, impedindo que o convite para User3 seja enviado ou aceito.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/allow-deny-list",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 06
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com.\nVocê planeja convidar usuários de colaboração B2B do Microsoft Entra em massa (bulk invite).\nQuais dois parâmetros você deve incluir obrigatoriamente ao criar o convite em massa? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Endereço de e-mail (email address)",
      "URL de redirecionamento (redirection URL)",
      "Nome de usuário (username)",
      "Chave compartilhada (shared key)",
      "Senha (password)"
    ],
    "respostas": [0, 1],
    "explicacao": "No modelo CSV de convite em massa para usuários convidados B2B do Microsoft Entra ID, os dois campos obrigatórios são o endereço de e-mail do usuário convidado (Email address to invite) e a URL de redirecionamento (Redirection URL), para a qual o usuário é direcionado após aceitar o convite. Nome de usuário, chave compartilhada e senha não são definidos pelo locatário de destino, pois usuários convidados B2B autenticam-se usando suas próprias credenciais em seu provedor de identidade de origem.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/tutorial-bulk-invite",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 07
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os objetos listados abaixo:\n• User1 | Tipo: Usuário | Licença atribuída diretamente: Nenhuma\n• User2 | Tipo: Usuário | Licença atribuída diretamente: Microsoft Office 365 Enterprise E5\n• Group1 | Tipo: Grupo de segurança | Licença atribuída diretamente: Microsoft Office 365 Enterprise E5\n• Group2 | Tipo: Grupo do Microsoft 365 | Licença atribuída diretamente: Nenhuma\n• Group3 | Tipo: Grupo de segurança habilitado para email | Licença atribuída diretamente: Nenhuma\n\nQuais objetos você pode adicionar como membros ao Group3?",
    "opcoes": [
      "Apenas User2 e Group2",
      "Apenas User2, Group1 e Group2",
      "User1, User2, Group1 e Group2",
      "Apenas User1 e User2",
      "Apenas User2"
    ],
    "resposta": 4,
    "explicacao": "Grupos de segurança habilitados para email (mail-enabled security groups) são gerenciados no Centro de administração do Microsoft 365 ou do Exchange, exigindo que seus membros sejam destinatários habilitados para correio. O User2 possui licença do Office 365 Enterprise E5 (com caixa de correio) e pode ser adicionado. O User1 não possui licença ativa e não aparece como destinatário elegível para associação. O Group1 é um grupo de segurança padrão (não habilitado para email) e o Group2 é um grupo do Microsoft 365, que não suporta aninhamento em outros grupos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/admin/create-groups/compare-groups",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 08
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma organização local do Microsoft Exchange que usa o espaço de endereço SMTP contoso.com.\nVocê descobre que os usuários utilizam seus endereços de e-mail para inscrição por autoatendimento em serviços do Microsoft 365.\nVocê precisa obter privilégios de Administrador Global no locatário do Microsoft Entra ID que contém os usuários inscritos por autoatendimento.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Entrar no Centro de administração do Microsoft 365." },
      { "label": "Criar uma conta de usuário de inscrição por autoatendimento no locatário do Microsoft Entra ID." },
      { "label": "No Centro de administração do Microsoft 365, adicionar o nome de domínio." },
      { "label": "Responder à mensagem \"Tornar-se o administrador\" (Become the admin)." },
      { "label": "No Centro de administração do Microsoft 365, remover o nome de domínio." },
      { "label": "Criar um registro TXT na zona DNS contoso.com." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Criar uma conta de usuário de inscrição por autoatendimento no locatário do Microsoft Entra ID."],
      "2": ["Entrar no Centro de administração do Microsoft 365."],
      "3": ["Responder à mensagem \"Tornar-se o administrador\" (Become the admin)."],
      "4": ["Criar um registro TXT na zona DNS contoso.com."]
    },
    "explicacao": "Para assumir o controle administrativo interno (internal admin takeover) de um locatário não gerenciado, você deve primeiro criar uma conta de usuário por autoatendimento no mesmo domínio (contoso.com) para ingressar nesse diretório. Em seguida, entra no Centro de administração do Microsoft 365 com essa conta e seleciona a opção para responder à mensagem \"Tornar-se o administrador\" (Become the admin). Por fim, comprova a propriedade do domínio criando o registro TXT fornecido pela Microsoft na zona DNS pública de contoso.com, o que promove sua conta a Administrador Global.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/domains-admin-takeover",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 09
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém o usuário User1 e os seguintes grupos existentes:\n• Group1 | Tipo: Segurança | Associação: Atribuída\n• Group2 | Tipo: Segurança | Associação: Usuário Dinâmico\n• Group3 | Tipo: Segurança | Associação: Dispositivo Dinâmico\n• Group4 | Tipo: Microsoft 365 | Associação: Atribuída\n\nNo mesmo locatário, você cria os dois novos grupos abaixo:\n• GroupA | Tipo: Segurança | Associação: Atribuída\n• GroupB | Tipo: Microsoft 365 | Associação: Atribuída\n\nQuais membros você pode adicionar ao GroupA e ao GroupB? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "GroupA:",
        "opcoes": [
          "Apenas User1",
          "Apenas User1 e Group1",
          "Apenas User1, Group1 e Group2",
          "Apenas User1, Group1 e Group4",
          "Apenas User1, Group1, Group2 e Group3",
          "User1, Group1, Group2, Group3 e Group4"
        ],
        "resposta": 4
      },
      {
        "requisito": "GroupB:",
        "opcoes": [
          "Apenas User1",
          "Apenas User1 e Group4",
          "Apenas User1, Group1 e Group4",
          "Apenas User1, Group1, Group2 e Group4",
          "User1, Group1, Group2, Group3 e Group4"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O GroupA é um grupo de segurança com associação atribuída, o que permite adicionar usuários (User1) e aninhar outros grupos de segurança (Group1, Group2 e Group3, sejam atribuídos ou dinâmicos), mas não permite aninhar grupos do Microsoft 365 (Group4). Já o GroupB é um grupo do Microsoft 365, e grupos do Microsoft 365 não suportam aninhamento de nenhum outro grupo; portanto, apenas o usuário direto User1 pode ser adicionado ao GroupB.",
    "link": "https://learn.microsoft.com/pt-br/entra/fundamentals/how-to-manage-groups",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem uma floresta do Active Directory sincronizada com um locatário do Microsoft Entra ID.\nVocê descobre que, quando uma conta de usuário é desabilitada no Active Directory, o usuário desabilitado ainda consegue se autenticar no Microsoft Entra ID por até 30 minutos.\nVocê precisa garantir que, quando uma conta de usuário for desabilitada no Active Directory, ela seja imediatamente impedida de se autenticar no Microsoft Entra ID.\n\nSolução: Você configura o write-back de senha (password writeback).\n\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. O write-back de senha (password writeback) do Microsoft Entra Connect serve apenas para gravar na infraestrutura local do Active Directory alterações ou redefinições de senha realizadas na nuvem (como via SSPR). Ele não altera o método de autenticação nem valida o status da conta em tempo real no Active Directory local durante o logon.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/choose-ad-authn",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 11
  {
    "tipo": "unica",
    "texto": "Você tem uma floresta do Active Directory sincronizada com um locatário do Microsoft Entra ID.\nVocê descobre que, quando uma conta de usuário é desabilitada no Active Directory, o usuário desabilitado ainda consegue se autenticar no Microsoft Entra ID por até 30 minutos.\nVocê precisa garantir que, quando uma conta de usuário for desabilitada no Active Directory, ela seja imediatamente impedida de se autenticar no Microsoft Entra ID.\n\nSolução: Você configura a autenticação de passagem (pass-through authentication).\n\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Sim, atende ao objetivo. A autenticação de passagem (Pass-through Authentication — PTA) do Microsoft Entra ID valida as credenciais e o estado da conta do usuário diretamente contra os controladores de domínio do Active Directory local em tempo real por meio de agentes leves. Assim, assim que uma conta é desabilitada no Active Directory local, novas tentativas de autenticação na nuvem são bloqueadas imediatamente, sem aguardar o ciclo de sincronização de 30 minutos.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-pta",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID sincronizado com uma floresta do Active Directory.\nVocê descobre que, quando uma conta de usuário é desabilitada no Active Directory, o usuário desabilitado ainda consegue se autenticar no Microsoft Entra ID por até 30 minutos.\nVocê precisa garantir que, quando uma conta de usuário for desabilitada no Active Directory, ela seja imediatamente impedida de se autenticar no Microsoft Entra ID.\n\nSolução: Você configura políticas de Acesso Condicional (Conditional Access).\n\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. As políticas de Acesso Condicional avaliam sinais e propriedades já conhecidos pelo Microsoft Entra ID no momento da entrada. Se a sincronização de hash de senha estiver em uso, o Microsoft Entra ID só tomará conhecimento da desabilitação da conta no próximo ciclo de sincronização (até 30 minutos). Para impedir a autenticação imediatamente com base no status local do AD, é necessário usar autenticação de passagem (PTA) ou federação (como AD FS).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/choose-ad-authn",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os seguintes objetos:\n• Um dispositivo chamado Device1\n• Usuários chamados User1, User2, User3, User4 e User5\n• Cinco grupos chamados Group1, Group2, Group3, Group4 e Group5\n\nOs grupos estão configurados conforme abaixo:\n• Group1 | Tipo: Segurança | Associação: Atribuída | Membros: User1, User3, Group2, Group4\n• Group2 | Tipo: Segurança | Associação: Usuário Dinâmico | Membros: User2\n• Group3 | Tipo: Segurança | Associação: Dispositivo Dinâmico | Membros: Device1\n• Group4 | Tipo: Microsoft 365 | Associação: Atribuída | Membros: User4\n• Group5 | Tipo: Microsoft 365 | Associação: Atribuída | Membros: User5\n\nQuantas licenças serão utilizadas se você atribuir a licença Microsoft 365 Enterprise E5 ao Group1?",
    "opcoes": ["0", "2", "3", "4"],
    "resposta": 1,
    "explicacao": "O licenciamento baseado em grupo no Microsoft Entra ID não suporta grupos aninhados: as licenças são atribuídas somente aos usuários que são membros diretos do grupo selecionado. No Group1, apenas User1 e User3 são membros diretos do tipo usuário. Os membros dos grupos aninhados Group2 (User2) e Group4 (User4) não herdam a licença. Portanto, serão utilizadas exatamente 2 licenças.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/licensing-groups-assign",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com que contém um aplicativo empresarial do Microsoft Entra chamado App1.\nUm prestador de serviços terceirizado utiliza as credenciais user1@outlook.com.\nVocê precisa garantir que o prestador de serviços tenha acesso ao App1 e possa se autenticar como user1@outlook.com.\nO que você deve fazer?",
    "opcoes": [
      "Executar o cmdlet New-AzADUser.",
      "Configurar as configurações de colaboração externa (External collaboration settings).",
      "Adicionar um provedor de identidade WS-Fed.",
      "Criar uma conta de usuário convidado em contoso.com."
    ],
    "resposta": 3,
    "explicacao": "Para conceder a um usuário externo acesso a um aplicativo empresarial (App1) mantendo a autenticação com sua própria conta (user1@outlook.com), você deve criar/convidar uma conta de usuário convidado (colaboração B2B) no locatário contoso.com e atribuir o acesso ao App1. O cmdlet New-AzADUser cria contas internas do locatário, configurar restrições de colaboração externa por si só não provisiona o usuário e adicionar um provedor WS-Fed é desnecessário para contas Microsoft pessoais.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/b2b-quickstart-add-guest-users-portal",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 15
  {
    "tipo": "unica",
    "texto": "Sua rede contém uma floresta do Active Directory chamada contoso.com vinculada a um locatário do Microsoft Entra ID chamado contoso.com por meio do Microsoft Entra Connect.\nVocê precisa impedir a sincronização dos usuários que tenham o atributo extensionAttribute15 definido como NoSync.\nO que você deve fazer no Microsoft Entra Connect?",
    "opcoes": [
      "Criar uma regra de sincronização de entrada (inbound synchronization rule) para o conector do Windows Azure Active Directory.",
      "Configurar um perfil de execução de Importação Completa (Full Import).",
      "Criar uma regra de sincronização de entrada (inbound synchronization rule) para o conector do Active Directory Domain Services.",
      "Configurar um perfil de execução de Exportação (Export)."
    ],
    "resposta": 2,
    "explicacao": "Para aplicar filtragem baseada em atributos no Microsoft Entra Connect e impedir que determinados usuários locais sejam sincronizados para a nuvem, você deve criar uma regra de sincronização de entrada (inbound synchronization rule) associada ao conector do Active Directory Domain Services (AD DS), configurando o filtro para definir o atributo cloudFiltered como True quando extensionAttribute15 for igual a NoSync. Perfis de execução (Full Import ou Export) apenas executam ciclos do mecanismo de sincronização e não definem regras de filtragem.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-configure-filtering",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio local do Active Directory que sincroniza com um locatário do Microsoft Entra ID. O locatário contém os usuários abaixo:\n• User1 | Tipo: Usuário | Sincronizado do diretório: Não\n• User2 | Tipo: Usuário | Sincronizado do diretório: Sim\n• User3 | Tipo: Convidado (Guest) | Sincronizado do diretório: Não\n\nTodos os usuários trabalham remotamente. O Microsoft Entra Connect está configurado com:\n• Status de sincronização: Habilitado (última sincronização há menos de 1 hora)\n• Sincronização de hash de senha (PHS): Habilitada\n• Federação: Desabilitada\n• Logon único contínuo (Seamless SSO): Desabilitado\n• Autenticação de passagem (Pass-through authentication): Habilitada (2 agentes)\n\nA conectividade do domínio local com a Internet é perdida.\nQuais usuários conseguem entrar no Microsoft Entra ID?",
    "opcoes": [
      "Apenas User1 e User3",
      "Apenas User1",
      "User1, User2 e User3",
      "Apenas User1 e User2"
    ],
    "resposta": 0,
    "explicacao": "User1 é um usuário somente na nuvem e User3 é um usuário convidado externo; portanto, nenhum dos dois depende do Active Directory local para autenticação e ambos continuam conseguindo entrar normalmente. Já o User2 é um usuário sincronizado que utiliza a Autenticação de Passagem (PTA). Embora a Sincronização de Hash de Senha (PHS) também esteja habilitada, o failover de PTA para PHS não é automático — exige alteração manual no Microsoft Entra Connect (ou suporte da Microsoft se o servidor estiver inacessível). Sem conexão local à Internet, os agentes de PTA não conseguem validar a senha de User2.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-pta-current-limitations",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você tem uma floresta do Active Directory sincronizada com um locatário do Microsoft Entra ID.\nVocê descobre que, quando uma conta de usuário é desabilitada no Active Directory, o usuário desabilitado ainda consegue se autenticar no Microsoft Entra ID por até 30 minutos.\nVocê precisa garantir que, quando uma conta de usuário for desabilitada no Active Directory, ela seja imediatamente impedida de se autenticar no Microsoft Entra ID.\n\nSolução: Você configura a Proteção por Senha do Microsoft Entra (Microsoft Entra Password Protection).\n\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Não atende ao objetivo. A Proteção por Senha do Microsoft Entra detecta e bloqueia senhas fracas ou proibidas no momento em que os usuários criam ou alteram suas senhas, mas não interfere na validação em tempo real de contas desabilitadas durante a autenticação na nuvem. Para bloquear imediatamente contas desabilitadas no Active Directory local, a solução apropriada é a autenticação de passagem (PTA) ou federação.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/choose-ad-authn",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 18
  {
    "tipo": "simnao",
    "texto": "Sua rede contém um domínio local do Active Directory chamado contoso.com com os seguintes objetos:\n• User1 | Tipo: Usuário | OU: OU1 | Descrição: User1 é membro de Group1.\n• User2 | Tipo: Usuário | OU: OU1 | Descrição: User2 não é membro de nenhum grupo.\n• Group1 | Tipo: Grupo de segurança | OU: OU2 | Descrição: User1 e Group2 são membros de Group1.\n• Group2 | Tipo: Grupo de segurança | OU: OU1 | Descrição: Group2 é membro de Group1.\n\nVocê instala o Microsoft Entra Connect e configura:\n• Filtragem de Domínio e OU: \"Sincronizar domínios e OUs selecionados\" com OU1 e OU2 marcadas.\n• Filtragem de usuários e dispositivos: \"Sincronizar selecionados\" apontando para o grupo CN=Group1,OU=OU2,DC=contoso,DC=com.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 é sincronizado com o Microsoft Entra ID.",
      "User2 é sincronizado com o Microsoft Entra ID.",
      "Group2 é sincronizado com o Microsoft Entra ID."
    ],
    "respostas": [true, false, true],
    "explicacao": "A primeira afirmação é verdadeira (Sim) porque User1 está em uma OU selecionada (OU1) e é membro direto do grupo de filtragem Group1. A segunda afirmação é falsa (Não) porque, embora User2 esteja em OU1, ele não é membro de Group1 e, portanto, é excluído pelo filtro baseado em grupo. A terceira afirmação é verdadeira (Sim) porque Group2 está em OU1 e é um membro direto de Group1; na filtragem baseada em grupo do Microsoft Entra Connect, o objeto do grupo aninhado em si é sincronizado como membro direto de Group1, embora eventuais membros internos de Group2 sejam ignorados.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-install-custom",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 19
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com.\nVocê precisa garantir que a cobrança do Microsoft Entra External ID (Identidades Externas) seja baseada em usuários ativos mensais (MAU — Monthly Active Users).\nO que você deve configurar?",
    "opcoes": [
      "Um fluxo de usuário (user flow)",
      "Os termos de uso (terms of use)",
      "Uma assinatura vinculada (linked subscription)",
      "Uma revisão de acesso (access review)"
    ],
    "resposta": 2,
    "explicacao": "Para habilitar o modelo de cobrança baseado em usuários ativos mensais (MAU) nas Identidades Externas do Microsoft Entra, é obrigatório vincular o locatário a uma assinatura ativa do Azure por meio da configuração de Assinaturas vinculadas (Linked subscriptions). Fluxos de usuário definem a jornada de inscrição/entrada, termos de uso apresentam documentos legais para aceite e revisões de acesso auditam periodicamente permissões de acesso.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/external-identities-pricing",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 20
  {
    "tipo": "dragdrop",
    "texto": "Você tem um novo locatário do Microsoft 365 que usa o nome de domínio contoso.onmicrosoft.com.\nVocê registra o nome contoso.com em um registrador de domínios.\nVocê precisa usar contoso.com como o nome de domínio padrão para novos usuários do Microsoft 365.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Excluir o domínio contoso.onmicrosoft.com." },
      { "label": "Adicionar o nome de domínio personalizado contoso.com." },
      { "label": "Definir o domínio como principal." },
      { "label": "Criar um novo registro TXT no DNS." },
      { "label": "Verificar com êxito o nome de domínio." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Adicionar o nome de domínio personalizado contoso.com."],
      "2": ["Criar um novo registro TXT no DNS."],
      "3": ["Verificar com êxito o nome de domínio."],
      "4": ["Definir o domínio como principal."]
    },
    "explicacao": "Para configurar um domínio personalizado como padrão no Microsoft 365/Microsoft Entra ID, você deve primeiro adicionar o nome de domínio personalizado (contoso.com) no centro de administração. Em seguida, cria o registro TXT fornecido pela Microsoft no provedor DNS público para comprovar a propriedade. Depois que a propagação ocorrer, conclui a verificação do domínio com êxito e, por último, define contoso.com como domínio principal. O domínio inicial contoso.onmicrosoft.com não pode ser excluído.",
    "link": "https://learn.microsoft.com/pt-br/entra/fundamentals/add-custom-domain",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Microsoft Entra ID com uma licença Microsoft Entra ID P2 que contém os usuários abaixo:\n• Admin1 — Função: Administrador de Dispositivo na Nuvem (Cloud Device Administrator)\n• Admin2 — Função: Administrador de Dispositivo (Device Administrator)\n• User1 — Função: Nenhuma\n\nAs configurações de dispositivo do locatário estão definidas como:\n• Os usuários podem ingressar dispositivos no Microsoft Entra ID: Todos\n• Os usuários podem registrar seus dispositivos no Microsoft Entra ID: Todos\n• Os dispositivos a serem ingressados ou registrados no Microsoft Entra ID exigem Autenticação Multifator (MFA): Não\n• Número máximo de dispositivos por usuário: 5\n\nO User1 possui os seguintes dispositivos:\n• Device1 | Windows 10 | Ingressado no Microsoft Entra\n• Device2 | iOS | Registrado no Microsoft Entra\n• Device3 | Windows 10 | Registrado no Microsoft Entra\n• Device4 | Android | Registrado no Microsoft Entra\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode ingressar quatro dispositivos Windows 10 adicionais no Microsoft Entra ID.",
      "Admin1 pode definir como Sim a configuração \"Os dispositivos a serem ingressados ou registrados no Microsoft Entra ID exigem Autenticação Multifator\".",
      "Admin2 é um administrador local no Device3."
    ],
    "respostas": [false, true, false],
    "explicacao": "A primeira afirmação é falsa (Não) porque o limite máximo de dispositivos por usuário é 5 e contabiliza tanto dispositivos ingressados quanto registrados no Microsoft Entra ID; como User1 já possui 4 dispositivos, só poderá adicionar 1 dispositivo adicional. A segunda afirmação é verdadeira (Sim) porque a função Administrador de Dispositivo na Nuvem (Cloud Device Administrator) tem permissão para gerenciar as configurações de dispositivo do locatário. A terceira afirmação é falsa (Não) porque o Device3 é apenas registrado (não ingressado) no Microsoft Entra ID e a atribuição de administradores locais adicionais se aplica exclusivamente a dispositivos ingressados no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/devices/manage-device-identities",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 22
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém três usuários chamados User1, User2 e User3. Você precisa configurar as funções abaixo para cada usuário:\n• User1: Administrador de Usuários, Administradores de Dispositivos e Administrador de Governança de Identidades\n• User2: Gerenciamento de Registros (Records Management) e grupo de funções Administrador de Quarentena (Quarantine Administrator)\n• User3: Gerenciador de Segurança de Ponto de Extremidade (Endpoint Security Manager) e Administrador de Funções do Intune (Intune Role Administrator)\n\nQual portal você deve usar para configurar cada usuário? Cada portal pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Centro de administração do Microsoft Entra" },
      { "label": "Centro de administração do Exchange" },
      { "label": "Centro de conformidade do Microsoft 365 (Microsoft Purview)" },
      { "label": "Centro de administração do Microsoft Intune (Endpoint Manager)" },
      { "label": "Centro de administração do SharePoint" }
    ],
    "grupos": [
      "User1:",
      "User2:",
      "User3:"
    ],
    "respostas": {
      "User1:": ["Centro de administração do Microsoft Entra"],
      "User2:": ["Centro de administração do Exchange"],
      "User3:": ["Centro de administração do Microsoft Intune (Endpoint Manager)"]
    },
    "explicacao": "As funções de diretório do User1 (Administrador de Usuários, Administradores de Dispositivos e Administrador de Governança de Identidades) são funções internas do Microsoft Entra ID, gerenciadas no Centro de administração do Microsoft Entra. Os grupos de funções relacionados à mensageria e quarentena de e-mail do User2 (Records Management e Quarantine Administrator) são atribuídos no Centro de administração do Exchange. Já as funções voltadas a dispositivos e segurança de endpoints do User3 (Endpoint Security Manager e Intune Role Administrator) são funções internas do Intune, atribuídas no Centro de administração do Microsoft Intune (anteriormente Microsoft Endpoint Manager).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/role-based-access-control/permissions-reference",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Você tem uma floresta do Active Directory sincronizada com um locatário do Microsoft Entra ID. O locatário usa autenticação de passagem (pass-through authentication).\nUma política de segurança corporativa determina o seguinte:\n• Controladores de domínio nunca devem se comunicar diretamente com a Internet.\n• Apenas softwares estritamente necessários devem ser instalados nos servidores.\n\nO domínio do Active Directory contém os servidores locais listados abaixo:\n• Server1 — Controlador de domínio (emulador PDC)\n• Server2 — Controlador de domínio (mestre de infraestrutura)\n• Server3 — Servidor do Microsoft Entra Connect\n• Server4 — Servidor membro sem função atribuída\n\nVocê precisa garantir que os usuários possam continuar se autenticando no Microsoft Entra ID caso um servidor falhe.\nEm qual servidor você deve instalar um agente adicional de autenticação de passagem?",
    "opcoes": [
      "Server4",
      "Server2",
      "Server1",
      "Server3"
    ],
    "resposta": 0,
    "explicacao": "Para garantir alta disponibilidade na autenticação de passagem (PTA), a Microsoft recomenda instalar agentes autônomos adicionais em servidores membros ingressados no domínio com acesso de saída à Internet. O Server3 já executa o Microsoft Entra Connect (com o primeiro agente), enquanto Server1 e Server2 são controladores de domínio proibidos pela política corporativa de se comunicarem diretamente com a Internet. Portanto, o agente adicional deve ser instalado no Server4.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-pta-quick-start",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 24
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID chamado contoso.com que contém um aplicativo empresarial chamado App1.\nUm prestador de serviços terceirizado utiliza as credenciais user1@outlook.com.\nVocê precisa garantir que o prestador de serviços tenha acesso ao App1 e consiga se autenticar como user1@outlook.com.\nO que você deve fazer?",
    "opcoes": [
      "Executar o cmdlet New-AzureADMSInvitation.",
      "Configurar as configurações de colaboração externa (External collaboration settings).",
      "Adicionar um provedor de identidade WS-Fed.",
      "Implementar o Microsoft Entra Connect."
    ],
    "resposta": 0,
    "explicacao": "Para conceder acesso a um usuário externo com sua conta user1@outlook.com por meio de colaboração B2B do Microsoft Entra, é necessário convidá-lo como usuário convidado no locatário contoso.com. Entre as opções apresentadas, o cmdlet New-AzureADMSInvitation cria o convite B2B para o endereço externo. As configurações de colaboração externa já permitem convites por padrão sem criar o usuário, WS-Fed não é necessário para contas Outlook.com e o Microsoft Entra Connect sincroniza apenas identidades de diretórios locais.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/b2b-quickstart-invite-powershell",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você tem 2.500 usuários com licenças Microsoft Office 365 Enterprise E3 atribuídas individualmente.\nNa folha Grupos do Centro de administração do Microsoft Entra, você atribui licenças Microsoft 365 Enterprise E5 aos usuários.\nVocê precisa remover as licenças Office 365 Enterprise E3 dos usuários utilizando o menor esforço administrativo possível.\nO que você deve usar?",
    "opcoes": [
      "A folha Unidades administrativas (Administrative units) no Centro de administração do Microsoft Entra",
      "O cmdlet Set-AzureAdUser",
      "A folha Grupos (Groups) no Centro de administração do Microsoft Entra",
      "O cmdlet Set-MsolUserLicense"
    ],
    "resposta": 3,
    "explicacao": "Entre as opções fornecidas, o cmdlet Set-MsolUserLicense permite automatizar via script PowerShell a remoção em massa das licenças diretas Office 365 Enterprise E3 de todos os 2.500 usuários com o menor esforço administrativo. A folha Grupos não remove licenças atribuídas individualmente, a folha Unidades administrativas serve para delegação de escopo e o cmdlet Set-AzureAdUser não gerencia atribuições de licenças.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/licensing-groups-migrate-users",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 26
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra ID e um aplicativo Web do Azure chamado App1.\nVocê precisa fornecer aos usuários convidados inscrição por autoatendimento (self-service sign-up) para o App1 atendendo aos seguintes requisitos:\n• Os usuários convidados devem poder se inscrever usando uma senha de uso único (one-time password).\n• Os usuários devem informar nome, sobrenome, cidade e endereço de e-mail durante o processo de inscrição.\n\nO que você deve configurar no Centro de administração do Microsoft Entra para cada requisito? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Senha de uso único:",
        "opcoes": [
          "Uma assinatura vinculada",
          "Um provedor de identidade",
          "Microsoft Entra Privileged Identity Management (PIM)",
          "As configurações de colaboração externa"
        ],
        "resposta": 1
      },
      {
        "requisito": "Detalhes do usuário:",
        "opcoes": [
          "Um fluxo de usuário",
          "Revisões de acesso",
          "Um pacote de acesso",
          "As propriedades do locatário"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No Microsoft Entra External ID (Identidades Externas), a senha de uso único por e-mail (Email one-time passcode) é habilitada na seção de provedores de identidade (Todos os provedores de identidade). Para coletar atributos específicos durante a inscrição por autoatendimento — como nome, sobrenome, cidade e endereço de e-mail — e associar a experiência ao App1, você configura um fluxo de usuário (user flow) de inscrição.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/self-service-sign-up-overview",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 27
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID.\nVocê precisa criar 25 novas contas de usuário em massa carregando um arquivo de modelo CSV.\nQuais propriedades são obrigatórias no arquivo de modelo?",
    "opcoes": [
      "displayName, identityIssuer, usageLocation e userType",
      "accountEnabled, givenName, surname e userPrincipalName",
      "accountEnabled, displayName, userPrincipalName e passwordProfile",
      "accountEnabled, passwordProfile, usageLocation e userPrincipalName"
    ],
    "resposta": 2,
    "explicacao": "Ao criar usuários em massa no Microsoft Entra ID por meio do arquivo de modelo CSV, exatamente quatro campos são obrigatórios para cada registro: Nome de exibição (displayName), Nome de usuário (userPrincipalName), Senha inicial (passwordProfile) e Bloquear entrada (accountEnabled). Propriedades como usageLocation, givenName e surname são opcionais no modelo de criação em massa.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/users-bulk-add",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio local do Active Directory sincronizado com um locatário do Microsoft Entra ID.\nOs usuários entram em computadores com Windows 10 ingressados no domínio.\nVocê planeja implementar o Logon Único Contínuo do Microsoft Entra (Microsoft Entra Seamless SSO).\nVocê precisa configurar os computadores Windows 10 para oferecer suporte ao Seamless SSO.\nO que você deve fazer?",
    "opcoes": [
      "Configurar as Opções de entrada no aplicativo Configurações.",
      "Habilitar o Enterprise State Roaming.",
      "Modificar as configurações da Zona da Intranet (Intranet Zone).",
      "Instalar o Agente de Autenticação do Microsoft Entra Connect."
    ],
    "resposta": 2,
    "explicacao": "Para que os computadores Windows 10 ingressados no domínio utilizem o Logon Único Contínuo (Seamless SSO), é necessário adicionar a URL https://autologon.microsoftazuread-sso.com às configurações da Zona da Intranet Local dos usuários via Política de Grupo (GPO), além de habilitar a política \"Permitir atualizações na barra de status por meio de script\". Enterprise State Roaming sincroniza configurações de usuário, e o Agente de Autenticação do Microsoft Entra Connect é usado em servidores para autenticação de passagem (PTA).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sso-quick-start",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 29
  {
    "tipo": "dragdrop",
    "texto": "Você precisa solucionar incidentes recentes de segurança relacionados a identidades.\nQual tipo de política você deve configurar para cada incidente? Cada tipo de política pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Uma política de método de autenticação" },
      { "label": "Uma política de Acesso Condicional" },
      { "label": "Uma política de risco de entrada" },
      { "label": "Uma política de risco de usuário" }
    ],
    "grupos": [
      "Credenciais vazadas:",
      "Uma entrada de um navegador suspeito:",
      "Recursos acessados a partir de um endereço IP anônimo:"
    ],
    "respostas": {
      "Credenciais vazadas:": ["Uma política de risco de usuário"],
      "Uma entrada de um navegador suspeito:": ["Uma política de risco de entrada"],
      "Recursos acessados a partir de um endereço IP anônimo:": ["Uma política de risco de entrada"]
    },
    "explicacao": "No Microsoft Entra ID Protection, credenciais vazadas (leaked credentials) constituem uma detecção de risco de usuário, indicando que a identidade provavelmente foi comprometida e devendo ser tratada por uma política de risco de usuário (por exemplo, exigindo alteração segura de senha). Já uma entrada originada de um navegador suspeito e o acesso a partir de um endereço IP anônimo são detecções de risco de entrada (sign-in risk), que avaliam a probabilidade de uma tentativa específica de autenticação não ser legítima e devem ser respondidas por uma política de risco de entrada (por exemplo, exigindo MFA).",
    "link": "https://learn.microsoft.com/pt-br/entra/id-protection/concept-identity-protection-risks",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 30
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os usuários listados abaixo:\n• User1 | Tipo de usuário: Membro | Sincronizado do diretório: Sim\n• User2 | Tipo de usuário: Membro | Sincronizado do diretório: Não\n• User3 | Tipo de usuário: Convidado | Sincronizado do diretório: Não\n\nPara quais usuários você pode configurar diretamente no Microsoft Entra ID a propriedade Cargo (Job title) e a propriedade Local de uso (Usage location)? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Propriedade Cargo (Job title):",
        "opcoes": [
          "Apenas User2",
          "Apenas User1 e User2",
          "Apenas User2 e User3",
          "User1, User2 e User3"
        ],
        "resposta": 2
      },
      {
        "requisito": "Propriedade Local de uso (Usage location):",
        "opcoes": [
          "Apenas User2",
          "Apenas User1 e User2",
          "Apenas User2 e User3",
          "User1, User2 e User3"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Para usuários sincronizados do Active Directory local (User1), atributos como Cargo (Job title) têm autoridade no diretório local e ficam somente leitura na nuvem; portanto, a propriedade Cargo pode ser configurada diretamente no Microsoft Entra ID apenas para os usuários nativos da nuvem (User2 e User3). Já a propriedade Local de uso (Usage location) é um atributo gerenciado na nuvem utilizado para atribuição de licenças, podendo ser configurada diretamente no Microsoft Entra ID para todos os usuários: User1, User2 e User3.",
    "link": "https://learn.microsoft.com/pt-br/entra/fundamentals/how-to-manage-user-profile-info",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 31
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém um usuário chamado User1.\nVocê precisa garantir que User1 possa criar novos catálogos e adicionar recursos aos catálogos dos quais for proprietário.\nO que você deve fazer?",
    "opcoes": [
      "Na folha Funções e administradores (Roles and administrators), modificar a função Administrador de Grupos.",
      "Na folha Funções e administradores (Roles and administrators), modificar a função Administrador de Suporte de Serviço.",
      "Na folha Governança de Identidades (Identity Governance), modificar as configurações de Gerenciamento de direitos (Entitlement management).",
      "Na folha Governança de Identidades (Identity Governance), modificar as funções e administradores do catálogo Geral (General)."
    ],
    "resposta": 2,
    "explicacao": "No Gerenciamento de direitos (Entitlement management) do Microsoft Entra ID Governance, a permissão para criar novos catálogos (função Criador de catálogo / Catalog creator) é delegada nas configurações de Gerenciamento de direitos dentro da folha Governança de Identidades. Ao criar um catálogo, o usuário torna-se automaticamente proprietário dele, podendo adicionar recursos. Modificar funções apenas no catálogo Geral concede permissões restritas àquele catálogo, e Administrador de Grupos ou de Suporte de Serviço não concedem permissão para criar catálogos.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/entitlement-management-delegate",
    "dominio": "Planejar e automatizar a governança de identidade",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Sua rede contém um domínio local do Active Directory sincronizado com um locatário do Microsoft Entra ID.\nOs usuários entram em computadores com Windows 10 ingressados no domínio.\nVocê planeja implementar o Logon Único Contínuo do Microsoft Entra (Microsoft Entra Seamless SSO).\nVocê precisa configurar os computadores Windows 10 para oferecer suporte ao Seamless SSO.\nO que você deve fazer?",
    "opcoes": [
      "Configurar as Opções de entrada no aplicativo Configurações.",
      "Habilitar o Enterprise State Roaming.",
      "Modificar as configurações da Zona da Intranet Local (Local intranet Zone).",
      "Instalar o Agente de Autenticação do Microsoft Entra Connect."
    ],
    "resposta": 2,
    "explicacao": "Para habilitar o suporte ao Microsoft Entra Seamless SSO nos computadores Windows 10 ingressados no domínio, é necessário modificar as configurações da Zona da Intranet Local (por meio de GPO) adicionando a URL https://autologon.microsoftazuread-sso.com e habilitando a atualização da barra de status via script. As demais opções não configuram o cliente Windows para autenticação Kerberos silenciosa do Seamless SSO.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sso-quick-start",
    "dominio": "Implementar autenticação e gerenciamento de acesso",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 33
  {
    "tipo": "unica",
    "texto": "Sua empresa possui duas divisões chamadas Contoso East e Contoso West. Cada divisão tem sua própria floresta do Active Directory sincronizada via Microsoft Entra Connect com seu respectivo locatário do Microsoft 365 (locatário Contoso East e locatário Contoso West).\nVocê precisa conceder aos usuários da divisão Contoso East acesso a sites do Microsoft SharePoint Online no locatário Contoso West. A solução não deve exigir licenças adicionais do Microsoft 365.\nO que você deve fazer?",
    "opcoes": [
      "Configurar o Proxy de Aplicativo do Microsoft Entra (Application Proxy) no locatário Contoso West.",
      "Convidar os usuários de Contoso East como convidados (guests) no locatário Contoso West.",
      "Implantar um segundo servidor do Microsoft Entra Connect em Contoso East e configurá-lo para sincronizar a floresta do Active Directory de Contoso East com o locatário Contoso West.",
      "Configurar o servidor existente do Microsoft Entra Connect em Contoso East para sincronizar a floresta do Active Directory de Contoso East com o locatário Contoso West."
    ],
    "resposta": 1,
    "explicacao": "A colaboração B2B do Microsoft Entra (convidar os usuários de Contoso East como convidados no locatário Contoso West) permite compartilhar sites do Microsoft SharePoint Online entre locatários diferentes sem exigir licenças adicionais do Microsoft 365. O Proxy de Aplicativo destina-se à publicação de aplicativos Web locais, e sincronizar a mesma floresta do Active Directory com múltiplos locatários do Microsoft Entra via Microsoft Entra Connect não é uma topologia suportada (além de exigir licenciamento separado para usuários membros).",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/what-is-b2b",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 34
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém dois usuários chamados User1 e User2.\nVocê precisa garantir que User1 possa criar revisões de acesso para grupos e que User2 possa revisar o relatório de histórico de todas as revisões de acesso concluídas. A solução deve aplicar o princípio do menor privilégio.\nQual função você deve atribuir a cada usuário? Cada função pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Administrador Global" },
      { "label": "Leitor Global" },
      { "label": "Leitor de Relatórios" },
      { "label": "Operador de Segurança" },
      { "label": "Leitor de Segurança" },
      { "label": "Administrador de Usuários" }
    ],
    "grupos": [
      "User1:",
      "User2:"
    ],
    "respostas": {
      "User1:": ["Administrador de Usuários"],
      "User2:": ["Leitor de Segurança"]
    },
    "explicacao": "Aplicando o princípio do menor privilégio dentre as funções listadas, a função Administrador de Usuários permite criar, atualizar e excluir revisões de acesso para grupos e aplicativos sem conceder os privilégios amplos de Administrador Global. Para User2 apenas visualizar relatórios de histórico das revisões de acesso concluídas, a função Leitor de Segurança fornece acesso somente leitura às revisões de acesso com menor escopo de privilégios do que Leitor Global. O Leitor de Relatórios acessa relatórios de uso, não revisões de acesso.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/create-access-review",
    "dominio": "Planejar e automatizar a governança de identidade",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 35
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure.\nVocê precisa criar duas funções personalizadas chamadas Role1 e Role2 que atendam aos seguintes requisitos:\n• Os usuários atribuídos à Role1 devem poder criar ou excluir instâncias dos Aplicativos de Contêiner do Azure (Azure Container Apps).\n• Os usuários atribuídos à Role2 devem poder impor regras de proteção de rede adaptável (adaptive network hardening).\n\nQuais permissões de provedor de recursos são necessárias para cada função? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Role1:",
        "opcoes": [
          "Microsoft.App",
          "Microsoft.Compute",
          "Microsoft.Management",
          "Microsoft.Security"
        ],
        "resposta": 0
      },
      {
        "requisito": "Role2:",
        "opcoes": [
          "Microsoft.App",
          "Microsoft.Compute",
          "Microsoft.Network",
          "Microsoft.Security"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Para criar ou excluir instâncias dos Aplicativos de Contêiner do Azure (Azure Container Apps), a função personalizada Role1 requer permissões no provedor de recursos Microsoft.App (como Microsoft.App/containerApps/*). Já as regras de proteção de rede adaptável (adaptive network hardening) são um recurso do Microsoft Defender for Cloud, cujas permissões pertencem ao provedor de recursos Microsoft.Security.",
    "link": "https://learn.microsoft.com/pt-br/azure/role-based-access-control/resource-provider-operations",
    "dominio": "Planejar e automatizar a governança de identidade",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 36
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft 365 com 5.000 usuários, dos quais 100 são executivos atendidos por uma equipe de suporte dedicada.\nVocê precisa garantir que essa equipe de suporte possa redefinir senhas e gerenciar configurações de autenticação multifator (MFA) somente para os executivos, aplicando o princípio do menor privilégio.\nQual tipo de objeto e qual função do Microsoft Entra ID você deve usar? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tipo de objeto:",
        "opcoes": [
          "Uma unidade administrativa",
          "Uma função de administrador personalizada",
          "Um grupo dinâmico",
          "Um grupo do Microsoft 365"
        ],
        "resposta": 0
      },
      {
        "requisito": "Função:",
        "opcoes": [
          "Administrador de Autenticação",
          "Administrador de Grupos",
          "Administrador de Suporte Técnico",
          "Administrador de Senha"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Uma unidade administrativa (Administrative Unit) permite delimitar o escopo de funções administrativas do Microsoft Entra ID a um subconjunto específico de usuários (neste caso, os 100 executivos). A função Administrador de Autenticação (Authentication Administrator) atende ao princípio do menor privilégio porque permite tanto redefinir senhas quanto gerenciar métodos e configurações de MFA para usuários não administradores, enquanto Administrador de Suporte Técnico e Administrador de Senha não gerenciam métodos de MFA.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/role-based-access-control/administrative-units",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os usuários listados abaixo:\n• User1 — Grupo: Group1\n• User2 — Grupo: Group1\n• User3 — Grupo: Group2\n• User4 — Grupo: Group2\n• User5 — Grupo: Nenhum\n\nVocê tem uma unidade administrativa chamada Au1. Group1, User2 e User3 são membros de Au1.\nO usuário User5 recebe a função Administrador de Usuários (User administrator) com escopo em Au1.\nPara quais usuários User5 pode redefinir senhas?",
    "opcoes": [
      "User1, User2 e User3",
      "Apenas User1 e User2",
      "Apenas User3 e User4",
      "Apenas User2 e User3"
    ],
    "resposta": 3,
    "explicacao": "Quando um grupo (Group1) é adicionado a uma unidade administrativa, apenas o objeto do grupo entra no escopo de gerenciamento — seus membros não são incluídos automaticamente. Para que um administrador com escopo na unidade administrativa possa gerenciar propriedades ou redefinir senhas de usuários, esses usuários precisam ser membros diretos da unidade administrativa. Como apenas User2 e User3 são usuários adicionados diretamente a Au1 (User1 está apenas dentro de Group1), User5 só pode redefinir as senhas de User2 e User3.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/role-based-access-control/administrative-units",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 38
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém os usuários listados abaixo:\n• User1 | Local de uso: United States | Departamento: Sales | Cargo: Associate\n• User2 | Local de uso: Finland | Departamento: Sales | Cargo: Sales Rep\n• User3 | Local de uso: Australia | Departamento: Sales | Cargo: Manager\n\nVocê cria um grupo de usuários dinâmico e configura a seguinte sintaxe de regra:\nuser.usageLocation -in [\"US\",\"AU\"] -and (user.department -eq \"Sales\") -and -not (user.jobTitle -eq \"Manager\") -or (user.jobTitle -eq \"Sales Rep\")\n\nQuais usuários serão adicionados ao grupo?",
    "opcoes": [
      "Apenas User1",
      "Apenas User2",
      "Apenas User3",
      "Apenas User1 e User2",
      "Apenas User1 e User3",
      "User1, User2 e User3"
    ],
    "resposta": 3,
    "explicacao": "De acordo com a precedência de operadores em regras de associação dinâmica do Microsoft Entra ID, o operador -and tem prioridade sobre o operador -or. Assim, a regra é avaliada como dois blocos ligados por -or: o primeiro bloco exige usageLocation em US ou AU, departamento Sales e cargo diferente de Manager — condição atendida apenas por User1 (User3 é excluído por ter cargo Manager). O segundo bloco após o -or inclui qualquer usuário com cargo \"Sales Rep\", condição atendida por User2 mesmo estando na Finlândia. Portanto, apenas User1 e User2 serão adicionados ao grupo.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/groups-dynamic-membership",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft Entra ID que contém um usuário chamado User1.\nUser1 precisa gerenciar atribuições de licenças e redefinir senhas de usuários.\nQual função você deve atribuir a User1?",
    "opcoes": [
      "Administrador de Suporte Técnico (Helpdesk administrator)",
      "Administrador de Cobrança (Billing administrator)",
      "Administrador de Licenças (License administrator)",
      "Administrador de Usuários (User administrator)"
    ],
    "resposta": 3,
    "explicacao": "A função Administrador de Usuários (User administrator) é a única dentre as opções que permite tanto gerenciar atribuições de licenças quanto redefinir senhas de usuários (não administradores). O Administrador de Suporte Técnico redefine senhas, mas não gerencia licenças; o Administrador de Licenças gerencia licenças, mas não redefine senhas; e o Administrador de Cobrança realiza compras e gerencia assinaturas, sem permissão para redefinir senhas de usuários.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/role-based-access-control/permissions-reference",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem 2.500 usuários com licenças Microsoft Office 365 Enterprise E3 atribuídas individualmente.\nNa folha Grupos do Centro de administração do Microsoft Entra, você atribui licenças Microsoft Office 365 Enterprise E5 a um grupo que inclui todos os usuários.\nVocê precisa remover as licenças Office 365 Enterprise E3 dos usuários utilizando o menor esforço administrativo possível.\nO que você deve usar?",
    "opcoes": [
      "O cmdlet Set-MsolUserLicense",
      "O cmdlet Set-AzureADGroup",
      "O cmdlet Set-WindowsProductKey",
      "A folha Unidades administrativas (Administrative units) no Centro de administração do Microsoft Entra"
    ],
    "resposta": 0,
    "explicacao": "Entre as opções apresentadas, o cmdlet Set-MsolUserLicense permite remover em lote as licenças Office 365 Enterprise E3 atribuídas diretamente aos 2.500 usuários por meio de um script PowerShell, exigindo o menor esforço administrativo. Set-AzureADGroup altera propriedades de grupos (não remove licenças diretas), Set-WindowsProductKey gerencia chaves do Windows e a folha Unidades administrativas destina-se à delegação administrativa.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/licensing-groups-migrate-users",
    "dominio": "Implementar e gerenciar identidades de usuário",
    "simulado": "sc-300-2026-bloco01"
  }
];
