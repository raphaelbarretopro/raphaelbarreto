export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas da sua empresa. A empresa adquiriu recentemente uma assinatura do Microsoft 365 e todos os usuários possuem uma licença Microsoft 365 E3.\nVocê está configurando o Microsoft Teams para garantir que os usuários da empresa possam colaborar com usuários de uma empresa parceira e planeja criar contas de convidado para esses usuários.\nOs usuários com contas de convidado não devem poder convidar outros convidados. Apenas usuários da empresa parceira devem poder colaborar com os usuários da sua empresa usando o Microsoft Teams.\nQual das opções a seguir você deve configurar?",
    "opcoes": [
      "As configurações de compartilhamento externo no Centro de administração do SharePoint.",
      "As configurações de colaboração externa no Microsoft Entra ID.",
      "A configuração \"Usuários anônimos podem ingressar em uma reunião\" nas Configurações de reunião do Teams.",
      "A Política de reunião global no Centro de administração do Teams."
    ],
    "resposta": 1,
    "explicacao": "As configurações de colaboração externa no Microsoft Entra ID (anteriormente Azure Active Directory) controlam diretamente quem pode convidar usuários externos, permitem bloquear que convidados convidem outros convidados e possibilitam restringir convites apenas a domínios específicos (como o domínio da empresa parceira). O compartilhamento do SharePoint gerencia arquivos, enquanto as opções de reunião do Teams não controlam permissões de convite nem restrições de domínio para contas de convidado.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/external-collaboration-settings-configure",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas da sua empresa, que possui licenças Microsoft 365 E3 para todos os usuários. Você habilita o acesso de convidado no Microsoft Teams para permitir a colaboração com usuários externos.\nUma política de segurança da empresa determina que usuários convidados não devem poder usar suas câmeras durante reuniões do Microsoft Teams, enquanto os usuários internos da empresa devem poder utilizá-las.\nQual das ações a seguir você deve executar no Centro de administração do Microsoft Teams?",
    "opcoes": [
      "Configurar as opções de Acesso externo em Configurações para toda a organização.",
      "Configurar as opções de Configurações do Teams em Configurações para toda a organização.",
      "Configurar as opções de Acesso de convidado em Configurações para toda a organização.",
      "Configurar as opções de Áudio e vídeo na Política de reunião padrão."
    ],
    "resposta": 2,
    "explicacao": "Para restringir especificamente o uso de câmeras por usuários convidados sem afetar os usuários internos, deve-se ajustar o Acesso de convidado (Guest access) nas configurações organizacionais do Centro de administração do Microsoft Teams, desativando a permissão de vídeo para convidados. Alterar a política de reunião padrão afetaria todos os usuários, e o acesso externo controla apenas a federação entre domínios.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/guest-access",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador do Microsoft 365 para sua empresa, onde todos os usuários possuem licenças do Microsoft 365 e colaboram frequentemente por meio de chats privados no Microsoft Teams.\nVocê precisa garantir que um único usuário específico não consiga excluir permanentemente chats privados.\nQual das opções a seguir você deve configurar?",
    "opcoes": [
      "As opções de licença do Microsoft 365 do usuário no Centro de administração do Microsoft 365.",
      "Uma política de reunião no Microsoft Teams.",
      "Uma retenção de litígio (Litigation Hold) na caixa de correio do usuário.",
      "Um rótulo de confidencialidade no Centro de conformidade do Microsoft Purview."
    ],
    "resposta": 2,
    "explicacao": "Os chats privados do Microsoft Teams são armazenados na caixa de correio do Exchange Online de cada usuário participante. Aplicar uma retenção de litígio (Litigation Hold) na caixa de correio desse usuário preserva todas as mensagens de chat privado para fins de conformidade e descoberta eletrônica, impedindo sua exclusão permanente mesmo que o usuário tente apagá-las.",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-create-a-litigation-hold",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com os departamentos Vendas, Contas, Pesquisa e Produção. Todos os usuários possuem licenças Microsoft 365 E3 e utilizam o cliente de área de trabalho do Microsoft Teams.\nVocê planeja criar uma equipe para cada departamento e precisa garantir que a equipe Pesquisa seja identificada como \"Confidencial\" quando visualizada no cliente do Microsoft Teams.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar e publicar um Rótulo de confidencialidade no Centro de conformidade do Microsoft Purview.",
      "Configurar e publicar um Rótulo de retenção no Centro de conformidade do Microsoft Purview.",
      "Configurar uma Política de equipes no Centro de administração do Microsoft Teams.",
      "Configurar as Configurações de reunião no Centro de administração do Microsoft Teams."
    ],
    "resposta": 0,
    "explicacao": "Os rótulos de confidencialidade (Sensitivity Labels) permitem classificar e proteger contêineres como equipes do Microsoft Teams, grupos do Microsoft 365 e sites do SharePoint, exibindo visualmente a classificação (como \"Confidencial\") diretamente na interface do cliente do Teams e aplicando controles de privacidade e acesso externo. Rótulos de retenção gerenciam o ciclo de vida de dados, e as políticas do Teams não aplicam rótulos de classificação visual.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels-teams-groups-sites",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 05
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com os departamentos Vendas, Contas, Pesquisa e Produção. Todos os usuários possuem licenças Microsoft 365 E5 e cada departamento possui sua própria equipe no Microsoft Teams.\nAtualmente, usuários de qualquer departamento podem se comunicar com usuários de qualquer outro departamento no Teams. Você precisa configurar o ambiente para garantir que os usuários da equipe Pesquisa só possam se comunicar com outros usuários da própria equipe Pesquisa no Microsoft Teams.\nO que você deve fazer?",
    "opcoes": [
      "Configurar uma política de reunião do Teams.",
      "Configurar políticas de Barreiras de informações (Information Barriers).",
      "Configurar uma política de proteção de aplicativos.",
      "Configurar Pontes de conferência."
    ],
    "resposta": 1,
    "explicacao": "As Barreiras de informações (Information Barriers) permitem definir segmentos de usuários com base em atributos do diretório (como departamento) e criar políticas que bloqueiam ou restringem a comunicação e a colaboração entre segmentos específicos no Microsoft Teams, SharePoint e OneDrive. As demais opções não restringem a comunicação interna entre departamentos.",
    "link": "https://learn.microsoft.com/pt-br/purview/information-barriers-teams",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 06
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa cujos usuários possuem licenças Microsoft 365 E5 e utilizam o Microsoft Teams.\nVocê precisa garantir que seja notificado sempre que um usuário criar uma nova equipe utilizando a opção \"Criar uma equipe\" no cliente do Microsoft Teams.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar as opções de Colaboração externa no centro de administração do Microsoft Entra.",
      "Configurar uma política de supervisão no Centro de conformidade do Microsoft Purview.",
      "Configurar um caso de Descoberta Eletrônica (eDiscovery) no Centro de conformidade do Microsoft Purview.",
      "Configurar uma política de alerta no Centro de conformidade do Microsoft Purview."
    ],
    "resposta": 3,
    "explicacao": "Uma política de alerta no portal de conformidade do Microsoft Purview (anteriormente Centro de Segurança e Conformidade) permite monitorar atividades específicas nos logs de auditoria — como a criação de um novo grupo do Microsoft 365 ou equipe do Teams — e enviar notificações automáticas por e-mail aos administradores. Políticas de supervisão e casos de eDiscovery têm finalidades distintas.",
    "link": "https://learn.microsoft.com/pt-br/purview/alert-policies",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 07
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com licenças Microsoft 365 E5. Um usuário chamado User1 utiliza o cliente de área de trabalho do Microsoft Teams em um computador com Windows 10 e relata vários problemas ao usar o aplicativo.\nVocê precisa visualizar os logs de depuração no computador de User1.\nQual das ações a seguir você deve executar para gerar os logs de depuração?",
    "opcoes": [
      "Pressionar a combinação de teclas: Ctrl+Alt+Shift+1.",
      "Clicar com o botão direito no ícone do Teams e selecionar Obter Logs.",
      "Usar o Visualizador de Eventos do Windows e navegar até o Log de Aplicativos.",
      "Executar um relatório de Uso no Centro de administração do Teams."
    ],
    "resposta": 0,
    "explicacao": "No Windows, pressionar o atalho de teclado Ctrl+Alt+Shift+1 gera e salva automaticamente os arquivos de log de depuração (debug logs) do Microsoft Teams na pasta Downloads do usuário. O Visualizador de Eventos do Windows e os relatórios de uso do centro de administração não fornecem os logs de depuração do cliente do Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/log-files",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 com licenças E5 para todos os usuários, que utilizam o Microsoft Teams para colaboração.\nUm gerente deseja visualizar os relatórios de uso do Microsoft Teams. Você precisa atribuir ao gerente permissão para visualizar esses relatórios seguindo o princípio do privilégio mínimo.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Atribuir a função Administrador de Comunicações do Teams ao gerente.",
      "Atribuir a função Administrador de Segurança ao gerente.",
      "Atribuir a função Leitor de Relatórios (Reports Reader) ao gerente.",
      "Atribuir a função Gerenciador de Conformidade ao gerente."
    ],
    "resposta": 2,
    "explicacao": "A função Leitor de Relatórios (Reports Reader) concede acesso somente leitura aos dados de uso e relatórios de atividades nos centros de administração do Microsoft 365 e do Teams, sem permitir alterações de configuração. As funções Administrador de Comunicações do Teams e Administrador de Segurança concedem privilégios administrativos excessivos, violando o princípio do privilégio mínimo.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/using-admin-roles",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 09
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com assinatura do Microsoft 365 E5. Os usuários relatam que uma equipe foi excluída no Microsoft Teams, mas estava disponível ontem.\nVocê precisa restaurar a equipe excluída.\nQual ferramenta você deve usar?",
    "opcoes": [
      "O Centro de administração do Microsoft Teams",
      "O aplicativo cliente do Microsoft Teams",
      "O Centro de administração do Microsoft Entra",
      "O Centro de administração do Exchange Online"
    ],
    "resposta": 2,
    "explicacao": "Cada equipe do Microsoft Teams é apoiada por um grupo do Microsoft 365 gerenciado no Microsoft Entra ID (anteriormente Azure Active Directory). Quando uma equipe é excluída, o grupo subjacente entra em estado de exclusão reversível (soft-delete) por 30 dias e pode ser restaurado por meio do Centro de administração do Microsoft Entra, recuperando automaticamente a equipe, canais e arquivos associados.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/groups-restore-deleted",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 com licenças E5 para todos os usuários. Um grupo do Microsoft 365 contém 300 usuários, incluindo 50 contas de convidado, e uma equipe do Microsoft Teams foi criada a partir desse grupo.\nVocê precisa garantir que o grupo contenha apenas membros e convidados que realmente necessitem de acesso, removendo contas inativas ou que não precisem mais de acesso. A solução deve validar a associação do grupo mensalmente.\nQual das opções a seguir você deve configurar?",
    "opcoes": [
      "Uma política de Acesso Condicional",
      "Uma política de Supervisão",
      "Uma Revisão de Acesso (Access Review)",
      "Uma política do Teams"
    ],
    "resposta": 2,
    "explicacao": "As Revisões de Acesso (Access Reviews) na Governança de Identidade do Microsoft Entra ID permitem agendar validações recorrentes (como mensais) para membros internos e convidados de grupos do Microsoft 365 e equipes do Teams, removendo automaticamente usuários inativos ou negados pelos revisores. Políticas de Acesso Condicional, supervisão ou do Teams não executam recertificação periódica de associação.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/access-reviews-overview",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 11
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com assinatura Microsoft 365 E3. A rede corporativa inclui servidores Windows Server 2019 que hospedam uma Infraestrutura de Área de Trabalho Virtual (VDI), e todos os usuários usam o cliente de área de trabalho do Microsoft Teams em áreas de trabalho virtuais não persistentes.\nA Microsoft lançou uma atualização para o cliente do Microsoft Teams com novos recursos. Você precisa garantir que todos os usuários de área de trabalho virtual possam usar o cliente atualizado.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar a Política de Atualização do Teams com a opção Atualizar para o Teams.",
      "Desinstalar o pacote MSI do Microsoft Teams da imagem da VM e instalar a versão mais recente.",
      "Configurar um Objeto de Política de Grupo (GPO) para implantar a versão mais recente do cliente do Microsoft Teams.",
      "Configurar o Windows Update nos servidores que hospedam a VDI."
    ],
    "resposta": 1,
    "explicacao": "Em ambientes VDI não persistentes, o cliente do Microsoft Teams é implantado via instalação por máquina (per-machine) usando o pacote MSI, que desabilita as atualizações automáticas. Para atualizar o aplicativo para uma nova versão, é necessário desinstalar a versão atual da imagem base (golden image) da VM e instalar o pacote MSI mais recente.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-for-vdi",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com assinatura Microsoft 365 E5 e equipes configuradas para cada departamento. A equipe Pesquisa e Desenvolvimento possui um canal chamado Design.\nA empresa planeja trabalhar com um prestador de serviços externo para auxiliar no design de um novo produto e criou uma conta de convidado para ele. O prestador relata que não consegue publicar mensagens no canal Design.\nVocê precisa permitir que o prestador publique mensagens no canal Design. Qual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar a Política de reunião global no Centro de administração do Microsoft Teams.",
      "Configurar as opções de colaboração externa no Microsoft Entra ID.",
      "Configurar a Política de permissão de aplicativos padrão no Centro de administração do Microsoft Teams.",
      "Configurar as opções de Acesso de convidado no Centro de administração do Microsoft Teams."
    ],
    "resposta": 3,
    "explicacao": "As funcionalidades disponíveis para usuários convidados dentro do Microsoft Teams (como enviar mensagens, editar/excluir mensagens e interagir em canais) são governadas pelas configurações de Acesso de convidado (Guest Access) no Centro de administração do Microsoft Teams. As configurações de colaboração externa do Microsoft Entra ID controlam convites no diretório, e as políticas de reunião ou aplicativos não controlam a postagem em canais.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/guest-access",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 13
  {
    "tipo": "multipla",
    "texto": "Você trabalha como Administrador de Sistemas da sua empresa. A rede inclui um domínio do Active Directory e 200 computadores clientes executando Windows 10, todos ingressados no Active Directory local, registrados no Microsoft Entra ID e inscritos no Microsoft Intune.\nVocê precisa implantar o cliente do Microsoft Teams nos computadores clientes.\nQuais dois métodos de implantação a seguir você pode usar? (Escolha duas opções.)",
    "opcoes": [
      "Configurar uma política de Acesso Condicional no Microsoft Entra ID.",
      "Configurar um aplicativo no Microsoft Intune.",
      "Configurar um Objeto de Política de Grupo (GPO) do Active Directory.",
      "Configurar um registro de aplicativo no Microsoft Entra ID.",
      "Configurar uma Coleção no Microsoft Entra ID."
    ],
    "respostas": [1, 2],
    "explicacao": "Como os computadores Windows 10 estão inscritos no Microsoft Intune e ingressados no Active Directory local, o cliente do Microsoft Teams pode ser implantado centralmente configurando um aplicativo obrigatório no Microsoft Intune ou distribuindo o instalador por meio de um Objeto de Política de Grupo (GPO). Políticas de Acesso Condicional e registros de aplicativo no Microsoft Entra ID não distribuem software para dispositivos.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/msi-deployment",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 14
  {
    "tipo": "multipla",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com assinatura Microsoft 365 E3. Você configurou uma equipe no Microsoft Teams para cada departamento, e cada equipe inclui várias contas de convidado para prestadores externos.\nUma política de segurança possui os seguintes requisitos:\n• Prestadores externos não devem poder criar canais no Microsoft Teams.\n• Prestadores externos não devem poder atualizar canais no Microsoft Teams.\nQuais duas ações a seguir atenderiam ao requisito? (Escolha duas opções.)",
    "opcoes": [
      "Executar os cmdlets do PowerShell Get-AzureADGroup e Set-AzureADGroup.",
      "Configurar as opções de Acesso de convidado no Centro de administração do Microsoft Teams.",
      "Modificar a política de reunião padrão.",
      "Modificar as configurações de reunião.",
      "Executar os cmdlets do PowerShell Get-Team e Set-Team."
    ],
    "respostas": [1, 4],
    "explicacao": "As permissões que controlam se convidados podem criar e atualizar canais podem ser configuradas no Centro de administração do Microsoft Teams (nas permissões de convidado das equipes/configurações de acesso de convidado) ou automatizadas via PowerShell usando Get-Team combinado com Set-Team (parâmetro -AllowGuestCreateUpdateChannels $false). Os cmdlets de grupo do Entra ID e as políticas de reunião não controlam criação de canais.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/teams/set-team",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 15
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador de Sistemas de uma empresa com 300 usuários licenciados com Microsoft 365 E3. A empresa contratou um novo técnico para ajudar no gerenciamento do Microsoft Teams.\nVocê precisa atribuir uma função de segurança ao novo técnico para que ele possa executar as seguintes tarefas para todos os usuários:\n• Acessar, monitorar e solucionar problemas de qualidade e confiabilidade de chamadas usando os dados do Painel de Qualidade de Chamadas (CQD).\n• Usar o conjunto avançado de ferramentas de solução de problemas para diagnosticar problemas de qualidade de chamadas.\nQual das funções a seguir você deve atribuir ao técnico, minimizando as permissões concedidas?",
    "opcoes": [
      "Especialista em Suporte de Comunicações do Teams (Teams Communications Support Specialist)",
      "Administrador de Comunicações do Teams (Teams Communications Administrator)",
      "Engenheiro de Suporte de Comunicações do Teams (Teams Communications Support Engineer)",
      "Administrador de Serviço do Teams (Teams Service Administrator)"
    ],
    "resposta": 2,
    "explicacao": "A função Engenheiro de Suporte de Comunicações do Teams (Teams Communications Support Engineer) concede acesso ao Painel de Qualidade de Chamadas (CQD) e ao conjunto avançado de ferramentas de solução de problemas para todos os usuários (incluindo visualização completa de logs e PII), respeitando o privilégio mínimo. O Especialista em Suporte possui apenas ferramentas básicas, enquanto o Administrador de Comunicações e o Administrador do Teams concedem permissões de gerenciamento desnecessárias.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/using-admin-roles",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma matriz em Nova York e 20 filiais na América do Norte, algumas com conectividade de Internet de baixa largura de banda. Todos os usuários possuem licenças Microsoft 365 E3.\nVocê deseja implantar o Microsoft Teams nas filiais e planeja testar a qualidade das chamadas com usuários de teste.\nQual das ferramentas a seguir você deve usar para visualizar a perda de pacotes (packet loss) durante as chamadas do Microsoft Teams para as filiais?",
    "opcoes": [
      "Relatório de Uso do Microsoft Teams",
      "Painel de Qualidade de Chamadas (Call Quality Dashboard) do Microsoft Teams",
      "Relatório de Uso de Dispositivos do Microsoft Teams",
      "Microsoft Network Testing Companion"
    ],
    "resposta": 1,
    "explicacao": "O Painel de Qualidade de Chamadas (CQD) do Microsoft Teams coleta e exibe métricas detalhadas de telemetria de chamadas e reuniões, incluindo perda de pacotes, jitter e latência, permitindo analisar o desempenho por localidade ou sub-rede das filiais. Os relatórios de uso exibem apenas adoção e tipos de dispositivos, e o Network Testing Companion realiza testes sintéticos de rede, não analisando a perda de pacotes de chamadas reais do Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/turning-on-and-using-call-quality-dashboard",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura Microsoft 365 E3. A maioria dos usuários utiliza o Microsoft Teams, mas diversos usuários ainda utilizam o Microsoft Skype for Business Online para colaboração.\nVocê planeja migrar todos os usuários para o Microsoft Teams e precisa garantir que o aplicativo Microsoft Teams seja baixado e instalado em segundo plano para todos os usuários do Skype for Business.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar as opções de Atualização do Teams (Teams upgrade) no Centro de administração do Microsoft Teams.",
      "Configurar as opções de Acesso externo no Centro de administração do Microsoft Teams.",
      "Configurar uma política de Configuração de aplicativos no Centro de administração do Microsoft Teams.",
      "Configurar uma política de Permissão de aplicativos no Centro de administração do Microsoft Teams."
    ],
    "resposta": 0,
    "explicacao": "Nas configurações de Atualização do Teams (Teams upgrade) no Centro de administração do Microsoft Teams, existe a opção específica para baixar o aplicativo do Teams em segundo plano para usuários do Skype for Business, facilitando a transição e a coexistência. Acesso externo e políticas de aplicativos não controlam o download nem a migração do cliente do Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/setting-your-coexistence-and-upgrade-settings",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 18
  {
    "tipo": "unica",
    "texto": "Sua empresa adquiriu recentemente uma assinatura do Microsoft 365 com licenças E5 para todos os usuários e implantou o Microsoft Teams com diversas equipes e canais. Prestadores externos acessam o Teams usando contas de convidado.\nVocê precisa garantir que nenhum arquivo contendo malware possa ser aberto a partir de canais do Microsoft Teams, tanto por usuários da empresa quanto por prestadores externos.\nQual das opções a seguir você deve configurar?",
    "opcoes": [
      "Rótulos de confidencialidade.",
      "Proteção Avançada contra Ameaças (Advanced Threat Protection / Microsoft Defender para Office 365).",
      "Gerenciamento de Identidade Protegida.",
      "Política de Acesso Condicional."
    ],
    "resposta": 1,
    "explicacao": "A Proteção Avançada contra Ameaças (atualmente Microsoft Defender para Office 365) inclui o recurso Anexos Seguros (Safe Attachments) para SharePoint, OneDrive e Microsoft Teams, que identifica e bloqueia arquivos maliciosos em canais e bibliotecas, impedindo que usuários internos ou convidados os abram ou baixem. Rótulos de confidencialidade e Acesso Condicional não realizam detecção e bloqueio de malware em arquivos.",
    "link": "https://learn.microsoft.com/pt-br/defender-office-365/safe-attachments-for-spo-odb-teams-about",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 19
  {
    "tipo": "unica",
    "texto": "Sua empresa possui 300 usuários com licenças Microsoft 365 E3 que utilizam o Microsoft Teams. Um novo técnico foi contratado para ajudar no gerenciamento do Teams.\nVocê precisa atribuir uma função de segurança ao novo técnico para que ele execute as seguintes tarefas para todos os usuários:\n• Gerenciar reuniões, incluindo políticas e configurações de reunião.\n• Gerenciar voz, incluindo políticas de chamada, inventário e atribuição de números de telefone.\nQual das funções a seguir você deve atribuir ao técnico, minimizando as permissões concedidas?",
    "opcoes": [
      "Especialista em Suporte de Comunicações do Teams (Teams Communications Support Specialist)",
      "Administrador de Comunicações do Teams (Teams Communications Administrator)",
      "Engenheiro de Suporte de Comunicações do Teams (Teams Communications Support Engineer)",
      "Administrador de Serviço do Teams (Teams Service Administrator)"
    ],
    "resposta": 1,
    "explicacao": "A função Administrador de Comunicações do Teams (Teams Communications Administrator) concede permissões específicas para gerenciar recursos de chamadas, telefonia, números de telefone e políticas de reunião no Teams, sem conceder acesso administrativo completo a todo o serviço (como faria o Administrador de Serviço do Teams). As funções de suporte permitem apenas diagnosticar problemas, sem alterar políticas.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/using-admin-roles",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 20
  {
    "tipo": "unica",
    "texto": "Todos os usuários da sua empresa possuem licenças Microsoft 365 E3 e utilizam o Microsoft Skype for Business Online. Você planeja migrar todos os usuários para o Microsoft Teams e precisa permitir que ambos sejam usados durante o período de migração.\nVocê precisa configurar o modo de coexistência para garantir que os usuários recebam chats e chamadas no Skype for Business, mas utilizem o Microsoft Teams para colaboração em grupo e agendamento de reuniões.\nQual modo de coexistência você deve configurar?",
    "opcoes": [
      "Ilhas (Islands)",
      "Somente Skype for Business (Skype for Business only)",
      "Skype for Business com colaboração do Teams (Skype for Business with Teams collaboration)",
      "Skype for Business com colaboração e reuniões do Teams (Skype for Business with Teams collaboration and meetings)",
      "Somente Teams (Teams only)"
    ],
    "resposta": 3,
    "explicacao": "O modo \"Skype for Business com colaboração e reuniões do Teams\" mantém chats e chamadas de voz no Skype for Business enquanto direciona a colaboração em grupo (equipes e canais) e o agendamento de novas reuniões para o Microsoft Teams. O modo \"Skype for Business com colaboração do Teams\" mantém as reuniões no Skype for Business, e o modo Ilhas faz ambos operarem de forma independente.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/migration-interop-guidance-for-teams-with-skype",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 21
  {
    "tipo": "unica",
    "texto": "Sua empresa possui matriz em Nova York e 20 filiais, algumas com baixa largura de banda. Todos os usuários têm licenças Microsoft 365 E3 e utilizam o Microsoft Teams.\nVocê implantou Qualidade de Serviço (QoS) porque usuários das filiais relataram baixa qualidade ocasional em chamadas do Teams. Agora você precisa confirmar se as marcações de QoS estão sendo efetivamente aplicadas nas filiais.\nQual das ferramentas a seguir você deve usar?",
    "opcoes": [
      "Microsoft Network Monitor",
      "Microsoft Network Testing Companion",
      "Relatório de Uso de Dispositivos do Microsoft Teams",
      "Painel de Qualidade de Chamadas (CQD) do Microsoft Teams"
    ],
    "resposta": 0,
    "explicacao": "Para confirmar que a Qualidade de Serviço (QoS) está sendo aplicada na rede, é necessário capturar o tráfego e inspecionar os cabeçalhos dos pacotes IP para verificar a presença das marcações DSCP (Differentiated Services Code Point). O Microsoft Network Monitor é um analisador de pacotes capaz de realizar essa inspeção, enquanto o CQD e os demais relatórios não verificam cabeçalhos DSCP em nível de pacote.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/qos-in-teams",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Todos os usuários da sua empresa possuem licenças Microsoft 365 E3 e utilizam o Microsoft Skype for Business Online. Você planeja migrar todos os usuários para o Microsoft Teams e precisa que eles possam usar ambos durante a migração.\nVocê precisa configurar as opções de atualização do Teams para garantir que os usuários utilizem o Skype for Business apenas para chats e chamadas (usando o Teams para colaboração e reuniões).\nQual dos cmdlets do PowerShell a seguir você deve executar?",
    "opcoes": [
      "Grant-CsTeamsUpgradePolicy -PolicyName SfBWithTeamsCollabAndMeeting",
      "Grant-CsTeamsUpgradePolicy -PolicyName Islands",
      "Grant-CsTeamsUpgradePolicy -PolicyName SfBWithTeamsCollab",
      "Grant-CsTeamsUpgradePolicy -PolicyName SfBOnly"
    ],
    "resposta": 0,
    "explicacao": "O cmdlet Grant-CsTeamsUpgradePolicy com a política SfBWithTeamsCollabAndMeetings (listada no enunciado como SfBWithTeamsCollabAndMeeting) configura o modo de coexistência em que o Skype for Business permanece responsável apenas por chats e chamadas, enquanto equipes, canais e agendamento de reuniões são tratados no Microsoft Teams. SfBWithTeamsCollab mantém reuniões no Skype for Business, e SfBOnly desabilita recursos do Teams.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/teams/grant-csteamsupgradepolicy",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma matriz e 20 filiais, algumas com conectividade de Internet limitada. Todos os usuários possuem licenças Microsoft 365 E3.\nAntes de implantar o Microsoft Teams para os usuários das filiais, você precisa verificar se as filiais possuem largura de banda suficiente para suportar conferências de áudio e vídeo usando o Microsoft Teams.\nQual das ferramentas a seguir você deve usar?",
    "opcoes": [
      "Planejador de Rede da Microsoft (Microsoft Network Planner)",
      "Painel de Qualidade de Chamadas (CQD) do Microsoft Teams",
      "Microsoft Network Monitor",
      "Microsoft Network Testing Companion"
    ],
    "resposta": 0,
    "explicacao": "O Planejador de Rede (Network Planner), disponível no Centro de administração do Microsoft Teams, calcula e estima os requisitos de largura de banda necessários para áudio, vídeo e compartilhamento de tela em cada localidade com base no número de usuários e nas personas definidas. O CQD analisa chamadas já realizadas, e o Network Monitor captura pacotes locais.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/network-planner",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 24
  {
    "tipo": "unica",
    "texto": "Sua empresa adquiriu recentemente uma assinatura do Microsoft 365 com licenças E3 para todos os usuários e planeja implantar o Microsoft Teams.\nVocê precisa garantir que apenas os gerentes da empresa possam criar equipes no Microsoft Teams.\nQual das ações a seguir você deve executar primeiro?",
    "opcoes": [
      "Adicionar todos os gerentes a uma equipe do Microsoft Teams.",
      "Adicionar todos os gerentes a um grupo de distribuição universal.",
      "Adicionar todos os gerentes a um grupo do Microsoft 365 (Office 365).",
      "Adicionar todos os gerentes a um grupo de segurança universal."
    ],
    "resposta": 2,
    "explicacao": "Para restringir quem pode criar equipes no Microsoft Teams, é necessário primeiro agrupar os usuários autorizados (os gerentes) em um grupo específico no diretório para depois configurar a política de criação de grupos do Microsoft 365 vinculada ao ID desse grupo. Grupos de distribuição não servem para delegar permissões de controle de acesso no Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/solutions/manage-creation-of-groups",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e planeja migrar os usuários do Microsoft Skype for Business Online para o Microsoft Teams. Durante o período de migração, você configura o modo de coexistência \"Skype for Business com colaboração do Teams\" (Skype for Business with Teams Collaboration).\nQual das afirmações a seguir é verdadeira?",
    "opcoes": [
      "Os usuários recebem chats e chamadas e agendam reuniões apenas no Skype for Business, sem usar o Teams.",
      "Os usuários recebem chats e chamadas e agendam reuniões no Skype for Business, mas usam o Teams para colaboração em grupo.",
      "Os usuários recebem chats e chamadas no Skype for Business, mas usam o Teams para colaboração em grupo e agendamento de reuniões.",
      "Os usuários utilizam o Teams como sua única ferramenta de comunicação e colaboração."
    ],
    "resposta": 1,
    "explicacao": "No modo de coexistência \"Skype for Business com colaboração do Teams\", o Skype for Business continua gerenciando chats individuais, chamadas e agendamento de reuniões, enquanto o Microsoft Teams é disponibilizado exclusivamente para colaboração em grupo baseada em equipes e canais. O agendamento de reuniões no Teams só é habilitado no modo \"Skype for Business com colaboração e reuniões do Teams\".",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/migration-interop-guidance-for-teams-with-skype",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e um grande departamento de Vendas. Você precisa criar uma equipe no Microsoft Teams para os usuários do departamento de Vendas.\nOs usuários devem ser adicionados automaticamente à equipe quando ingressarem no departamento de Vendas e removidos automaticamente quando saírem dele.\nQual das ações a seguir você deve executar primeiro?",
    "opcoes": [
      "Criar um grupo de distribuição dinâmico e configurar uma regra de associação para o grupo.",
      "Criar um grupo de segurança do Microsoft Entra ID e adicionar os usuários de Vendas ao grupo.",
      "Criar um grupo do Microsoft 365 (Office 365) e configurar uma regra de associação dinâmica para o grupo.",
      "Criar uma nova equipe usando o cmdlet do PowerShell New-Team."
    ],
    "resposta": 2,
    "explicacao": "As equipes do Microsoft Teams são fundamentadas em grupos do Microsoft 365 (anteriormente grupos do Office 365). Ao criar um grupo do Microsoft 365 com associação dinâmica baseada no atributo de departamento (como Vendas) no Microsoft Entra ID e associá-lo a uma equipe, a entrada e a saída de membros são totalmente automatizadas. Grupos de distribuição e grupos de segurança não podem ser convertidos diretamente em equipes com associação dinâmica sincronizada dessa forma.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/dynamic-memberships",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 27
  {
    "tipo": "multipla",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e todos os usuários utilizam o Microsoft Teams.\nUma política de segurança da empresa possui o seguinte requisito:\n• Todos os arquivos usados em chats pessoais ou colaborações de equipe devem ser retidos por no mínimo um ano.\nVocê precisa configurar uma política de retenção para atender a esse requisito.\nA quais dois locais você deve aplicar a política de retenção? (Escolha duas opções.)",
    "opcoes": [
      "Contas do OneDrive",
      "E-mail do Exchange",
      "Chat do Teams",
      "Sites do SharePoint",
      "Mensagens de canal do Teams"
    ],
    "respostas": [0, 3],
    "explicacao": "No Microsoft Teams, os arquivos compartilhados em chats privados (pessoais) são armazenados na conta do OneDrive for Business do usuário que compartilhou o arquivo, enquanto os arquivos compartilhados em canais de equipe são armazenados no site do SharePoint Online associado à equipe. As opções \"Chat do Teams\" e \"Mensagens de canal do Teams\" retêm apenas as mensagens de texto, não os arquivos compartilhados.",
    "link": "https://learn.microsoft.com/pt-br/purview/retention-policies-teams",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e planeja implantar telefones do Microsoft Teams (Teams phones) para todos os usuários.\nUma política da empresa estabelece os seguintes requisitos para os telefones do Microsoft Teams:\n• O protetor de tela deve estar habilitado e configurado para iniciar após 60 segundos.\n• A captura de tela deve estar habilitada.\nQual das ações a seguir você deve executar para atender aos requisitos?",
    "opcoes": [
      "Configurar as opções de Configurações do Teams em Configurações para toda a organização no Centro de administração do Microsoft Teams.",
      "Configurar uma política de Configuração de aplicativos do Teams no Centro de administração do Microsoft Teams.",
      "Implantar um perfil de configuração (configuration profile) no Centro de administração do Microsoft Teams.",
      "Configurar uma política do Teams no Centro de administração do Microsoft Teams."
    ],
    "resposta": 2,
    "explicacao": "Configurações de hardware e interface de dispositivos telefônicos certificados para o Microsoft Teams — como tempo limite de protetor de tela, bloqueio de dispositivo e permissão de captura de tela — são gerenciadas por meio de Perfis de configuração (Configuration profiles) em Dispositivos do Teams > Telefones no Centro de administração do Microsoft Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/devices/device-management",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e os usuários convidam frequentemente usuários externos para reuniões do Microsoft Teams.\nOs usuários relatam que, quando convidados ingressam nas reuniões, eles precisam aguardar no lobby até serem admitidos pelo organizador da reunião. Você precisa configurar o sistema para garantir que os participantes ingressem diretamente na reunião sem esperar no lobby.\nO que você deve fazer?",
    "opcoes": [
      "Definir a configuração \"Admitir usuários automaticamente\" como \"Todos\" (Everyone) na política de reunião global.",
      "Definir a configuração \"Admitir usuários automaticamente\" como \"Todos na sua organização\" na política de reunião global.",
      "Habilitar a configuração \"Permitir Reunir agora em canais\" na política de reunião global.",
      "Habilitar a configuração \"Permitir Reunir agora em reuniões privadas\" na política de reunião global."
    ],
    "resposta": 0,
    "explicacao": "Para que participantes externos e convidados ignorem o lobby e entrem diretamente nas reuniões do Teams, a configuração \"Admitir usuários automaticamente\" (ou \"Quem pode ignorar o lobby\") na política de reunião global deve ser definida como \"Todos\" (Everyone). A opção \"Todos na sua organização\" ainda retém usuários externos no lobby, e as opções \"Reunir agora\" não controlam o comportamento do lobby.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/who-can-bypass-meeting-lobby",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador do Microsoft 365 em uma empresa cujos usuários possuem licenças E3 e utilizam o Microsoft Teams.\nUma política de segurança possui os seguintes requisitos:\n• Os apresentadores de reuniões não devem poder compartilhar a tela inteira.\n• Os apresentadores de reuniões devem poder compartilhar apenas a janela de um único aplicativo.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Modificar as Configurações de reunião (Meeting Settings).",
      "Modificar a política padrão de Eventos ao vivo (Live Events policy).",
      "Modificar a política de reunião padrão (Meeting policy).",
      "Modificar as Configurações de Eventos ao vivo (Live Events Settings)."
    ],
    "resposta": 2,
    "explicacao": "O modo de compartilhamento de tela (Tela inteira, Aplicativo único ou Desabilitado) é configurado em Compartilhamento de conteúdo dentro de uma Política de reunião (Meeting policy) no Centro de administração do Microsoft Teams. Ao ajustar o \"Modo de compartilhamento de tela\" para \"Aplicativo único\" na política padrão, todos os apresentadores ficam restritos a compartilhar apenas uma janela de aplicativo por vez.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/meeting-policies-content-sharing",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 31
  {
    "tipo": "multipla",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e todos os usuários utilizam o Microsoft Teams para colaboração.\nVocê precisa impedir que todos os usuários, exceto os gerentes, enviem mensagens marcadas como Urgentes. Os gerentes devem continuar podendo enviar mensagens marcadas como Urgentes.\nQuais duas ações a seguir você deve executar? (Escolha duas opções.)",
    "opcoes": [
      "Configurar uma nova política de Permissão e aplicá-la aos gerentes.",
      "Configurar uma nova política de Mensagens (Messaging policy) e aplicá-la aos gerentes.",
      "Modificar a política de Permissão padrão.",
      "Modificar a política de Mensagens (Messaging policy) padrão."
    ],
    "respostas": [1, 3],
    "explicacao": "A capacidade de enviar mensagens urgentes com notificações prioritárias é controlada pelas Políticas de mensagens (Messaging policies). Para restringir a todos exceto gerentes, deve-se primeiro desabilitar o envio de mensagens urgentes na política de mensagens padrão (global) e, em seguida, criar uma nova política de mensagens personalizada com esse recurso habilitado e atribuí-la aos gerentes.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/messaging-policies-in-teams",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Os usuários da equipe de Vendas da sua empresa convidam frequentemente clientes potenciais para reuniões do Microsoft Teams. Esses clientes potenciais não possuem contas de convidado no locatário.\nOs usuários de Vendas relatam que os clientes potenciais não conseguem ingressar nas reuniões.\nO que você deve fazer para permitir que os clientes potenciais ingressem nas reuniões?",
    "opcoes": [
      "Habilitar a opção \"Usuários anônimos podem ingressar em uma reunião\" nas Configurações de reunião.",
      "Definir \"Admitir usuários automaticamente\" como \"Todos\" na política de reunião global.",
      "Habilitar \"Permitir acesso de convidado no Teams\" nas Configurações para toda a organização.",
      "Definir \"Admitir usuários automaticamente\" como \"Todos na sua organização\" na política de reunião global."
    ],
    "resposta": 0,
    "explicacao": "Participantes externos que não possuem conta de convidado nem conta autenticada no locatário ingressam em reuniões do Teams como usuários anônimos. Para permitir o ingresso desses clientes potenciais, é necessário habilitar \"Usuários anônimos podem ingressar em uma reunião\" nas Configurações de reunião (Meeting settings) do Centro de administração do Microsoft Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/meeting-settings-in-teams",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 33
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura Microsoft 365 E3 que inclui Sistema de Telefonia (Phone System). Um usuário relata que não consegue fazer chamadas telefônicas nem acessar o teclado de discagem no cliente do Microsoft Teams, enquanto outros usuários conseguem realizar chamadas normalmente.\nVocê verifica que o usuário possui uma licença do Sistema de Telefonia atribuída.\nQual das ações a seguir você deve executar para permitir que o usuário faça chamadas no Microsoft Teams?",
    "opcoes": [
      "Modificar a política de Permissão de aplicativos.",
      "Configurar um endereço SIP para o usuário.",
      "Habilitar a conta do usuário para Enterprise Voice.",
      "Atribuir um Perfil de configuração ao usuário."
    ],
    "resposta": 2,
    "explicacao": "Mesmo quando o usuário possui uma licença do Sistema de Telefonia (Teams Phone), o teclado de discagem e a capacidade de realizar chamadas PSTN só ficam disponíveis quando o recurso Enterprise Voice está habilitado na conta do usuário (além da atribuição adequada de plano de chamada/roteamento). Políticas de aplicativo e perfis de configuração não habilitam voz corporativa.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/enable-users-for-direct-routing",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Os usuários do departamento de Marketing frequentemente promovem eventos ao vivo (live events) no Microsoft Teams para grandes públicos. Os usuários relatam baixo desempenho da Internet durante esses eventos, e você descobre que os eventos ao vivo consomem uma grande quantidade de largura de banda de Internet.\nQual das opções a seguir você deve configurar para reduzir a largura de banda de Internet consumida durante os eventos ao vivo?",
    "opcoes": [
      "Sistema de Telefonia da Microsoft (Microsoft Phone System).",
      "Um provedor de eCDN (Enterprise Content Delivery Network).",
      "Cloud Video Interop (CVI).",
      "Um provedor SIP."
    ],
    "resposta": 1,
    "explicacao": "Uma rede de distribuição de conteúdo corporativa (eCDN — Enterprise Content Delivery Network) otimiza a entrega de transmissões de vídeo ao vivo na rede interna, evitando que cada espectador baixe um fluxo separado diretamente da Internet e reduzindo drasticamente o consumo de largura de banda. Phone System, CVI e provedores SIP atendem a telefonia ou interoperabilidade de salas de vídeo.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-live-events/ecdn-for-teams-live-events",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e todos os usuários utilizam o Microsoft Teams.\nUma política de segurança possui os seguintes requisitos:\n• Todos os usuários, exceto os proprietários de equipe, devem ser impedidos de excluir mensagens enviadas.\n• Os proprietários de equipe devem poder excluir mensagens enviadas.\n• Todos os usuários devem ser impedidos de editar mensagens enviadas.\nVocê precisa configurar o Microsoft Teams atendendo aos requisitos e minimizando o número de políticas configuradas.\nO que você deve configurar?",
    "opcoes": [
      "Apenas a política de Mensagens (Messaging policy) padrão.",
      "A política de Mensagens padrão e uma política de Mensagens adicional.",
      "A política de Mensagens padrão e duas políticas de Mensagens adicionais.",
      "A política de Mensagens padrão e a política de Reunião padrão."
    ],
    "resposta": 0,
    "explicacao": "Todos os três requisitos podem ser configurados diretamente na única política de Mensagens global (padrão organizacional): ativar \"Os proprietários podem excluir mensagens enviadas\", desativar \"Os usuários podem excluir mensagens enviadas\" e desativar \"Os usuários podem editar mensagens enviadas\". Assim, não há necessidade de criar políticas adicionais.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/messaging-policies-in-teams",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E5 e planeja implantar o Sistema de Telefonia da Microsoft (Teams Phone).\nVocê precisa configurar o sistema com quatro saudações exclusivas:\n• Uma saudação para o horário comercial (segunda a sexta, das 09:00 às 17:00).\n• Uma saudação para fora do horário comercial (segunda a sexta, das 17:00 às 09:00).\n• Uma saudação exclusiva para fins de semana.\n• Uma saudação exclusiva para feriados nacionais (por exemplo, Páscoa e Natal).\nQual é o número mínimo de atendedores automáticos (auto attendants) que você precisa configurar?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4"
    ],
    "resposta": 1,
    "explicacao": "Um único atendedor automático (auto attendant) suporta no máximo três saudações distintas: horário comercial, fora do horário comercial e feriados. Como há necessidade de uma quarta saudação distinta específica para fins de semana, são necessários no mínimo 2 atendedores automáticos (por exemplo, encadeando um atendedor configurado para o horário de fim de semana que roteia chamadas fora desse período para o segundo atendedor com as outras três saudações).",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/plan-auto-attendant-call-queue",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e planeja hospedar eventos ao vivo (live events) no Microsoft Teams.\nVocê descobre que usuários externos sem contas de convidado não conseguem acessar os eventos ao vivo, embora usuários internos e usuários convidados consigam.\nQual das opções a seguir você deve configurar para permitir que usuários externos sem contas de convidado participem dos eventos ao vivo?",
    "opcoes": [
      "As configurações de Acesso externo para toda a organização",
      "A política de Reunião padrão",
      "As Configurações de eventos ao vivo (Live events settings)",
      "A política padrão de Eventos ao vivo (Live events policy)"
    ],
    "resposta": 3,
    "explicacao": "A opção \"Quem pode ingressar em eventos ao vivo agendados\" está localizada dentro da Política de eventos ao vivo (Live events policy) no Centro de administração do Microsoft Teams. Ao defini-la como \"Todos\" (Everyone), organizadores podem criar eventos públicos acessíveis a usuários externos sem conta de convidado. As Configurações de eventos ao vivo tratam apenas de URL de suporte e provedor eCDN.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-live-events/set-up-for-teams-live-events",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 38
  {
    "tipo": "unica",
    "texto": "Sua empresa possui 1.000 usuários com licenças Microsoft 365 E3. Aproximadamente 400 usuários utilizam o Microsoft Teams e 600 utilizam o Microsoft Skype for Business Online. Você planeja migrar todos os usuários para o Teams nos próximos três meses, e o modo de coexistência atual está definido como Ilhas (Islands).\nVocê precisa garantir que os usuários da empresa não percam mensagens de chat enviadas por outros colegas.\nO que você deve fazer?",
    "opcoes": [
      "Garantir que todos os usuários estejam conectados ao Microsoft Skype for Business ou ao Microsoft Teams.",
      "Alterar o modo de coexistência para Somente Teams (Teams only).",
      "Garantir que todos os usuários tenham o Microsoft Skype for Business e o Microsoft Teams instalados e estejam conectados em ambos os aplicativos.",
      "Alterar o modo de coexistência para Skype for Business com colaboração do Teams."
    ],
    "resposta": 2,
    "explicacao": "No modo de coexistência Ilhas (Islands), o Skype for Business e o Microsoft Teams operam como plataformas independentes sem interoperabilidade entre si: mensagens enviadas no Teams chegam apenas no Teams, e mensagens enviadas no Skype for Business chegam apenas no Skype for Business. Portanto, para não perder chats durante a coexistência em Ilhas, os usuários precisam estar conectados em ambos os clientes.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/migration-interop-guidance-for-teams-with-skype",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você está migrando usuários do Microsoft Skype for Business Online para o Microsoft Teams e o modo de coexistência está definido como Ilhas (Islands). Agora você planeja alterar o modo para Somente Teams (Teams Only).\nVocê precisa garantir que quaisquer reuniões online já agendadas no Skype for Business sejam convertidas para utilizar o Microsoft Teams.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Modificar a política de reunião padrão no Centro de administração do Microsoft Teams.",
      "Executar o cmdlet do PowerShell Start-CsExMeetingMigration.",
      "Executar o cmdlet do PowerShell Set-CsTeamsUpgradeConfiguration.",
      "Executar o cmdlet do PowerShell Set-CsTeamsMeetingConfiguration."
    ],
    "resposta": 1,
    "explicacao": "O Serviço de Migração de Reuniões (MMS — Meeting Migration Service) converte reuniões existentes do Skype for Business para reuniões do Microsoft Teams. Embora seja acionado automaticamente em certas transições de modo, o cmdlet Start-CsExMeetingMigration permite acionar e garantir explicitamente a migração das reuniões agendadas dos usuários.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/setting-up-meeting-migration-service-mms",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e você está configurando o Microsoft Teams. Os usuários do departamento de Marketing organizam frequentemente eventos e precisam gerenciar agendamentos de recursos.\nVocê deseja adicionar o aplicativo Microsoft Bookings ao cliente do Microsoft Teams para os usuários do departamento de Marketing.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar um Perfil de configuração personalizado que se aplique aos usuários de Marketing.",
      "Configurar uma política de Permissão de aplicativos personalizada que se aplique aos usuários de Marketing.",
      "Configurar uma política de Atualização do Teams personalizada que se aplique aos usuários de Marketing.",
      "Configurar uma política de Configuração de aplicativos (App setup policy) personalizada que se aplique aos usuários de Marketing."
    ],
    "resposta": 3,
    "explicacao": "As políticas de Configuração de aplicativos (App setup policies) controlam quais aplicativos são pré-instalados automaticamente para os usuários e fixados na barra de aplicativos do cliente do Microsoft Teams. Políticas de permissão controlam apenas quais aplicativos podem ser usados ou bloqueados, mas não instalam nem fixam o aplicativo para o usuário.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-app-setup-policies",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "Sua empresa adquiriu recentemente uma assinatura do Microsoft 365 E3 e você está configurando o Microsoft Teams.\nVocê precisa restringir as organizações externas com as quais os usuários podem se comunicar a apenas cinco empresas fornecedoras, usando a lista de domínios de e-mail dessas fornecedoras.\nQual das opções a seguir você deve configurar?",
    "opcoes": [
      "As configurações de Acesso externo (External access).",
      "As configurações de Acesso de convidado (Guest access).",
      "Uma política de Mensagens.",
      "As Configurações do Teams para toda a organização."
    ],
    "resposta": 0,
    "explicacao": "O Acesso externo (federação) no Centro de administração do Microsoft Teams permite controlar a comunicação (chats e chamadas) com usuários de outras organizações do Teams, possibilitando definir uma lista de domínios permitidos (allow list) exclusiva para os cinco domínios das fornecedoras. Acesso de convidado gerencia contas convidadas para ingressar em equipes internas.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/trusted-organizations-external-meetings-chat",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 42
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E5 e utiliza o Microsoft Teams. Uma equipe do departamento de Design de Produto contém contas de convidado usadas por designers externos.\nOs designers externos relatam que não conseguem acessar arquivos utilizados em reuniões ou chats do Microsoft Teams.\nQual das ações a seguir você deve executar para permitir que eles acessem os arquivos?",
    "opcoes": [
      "Modificar as configurações de Acesso de convidado no Microsoft Teams.",
      "Modificar as configurações de Acesso externo no Microsoft Teams.",
      "Modificar a política de reunião padrão no Microsoft Teams.",
      "Configurar as opções de Compartilhamento externo (External Sharing) no Microsoft SharePoint Online."
    ],
    "resposta": 3,
    "explicacao": "Os arquivos compartilhados no Microsoft Teams são armazenados no SharePoint Online (para canais) e no OneDrive for Business (para chats), cujas permissões de compartilhamento com usuários externos são governadas pelas configurações de Compartilhamento externo no Centro de administração do SharePoint Online. Sem a permissão adequada no SharePoint, convidados não conseguem abrir arquivos mesmo sendo membros da equipe.",
    "link": "https://learn.microsoft.com/pt-br/sharepoint/turn-external-sharing-on-or-off",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 43
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e várias equipes e canais configurados no Microsoft Teams.\nVocê precisa configurar o Microsoft Teams para garantir que apenas usuários externos pertencentes ao domínio de e-mail de uma empresa parceira específica possam enviar e-mails para os canais das equipes.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Modificar a lista de Domínios Aceitos no Centro de administração do Exchange Online.",
      "Modificar as opções de Integração de email nas Configurações do Teams no Centro de administração do Microsoft Teams.",
      "Modificar as configurações de Acesso de convidado para toda a organização no Centro de administração do Microsoft Teams.",
      "Modificar as opções de Organização nas Configurações do Teams no Centro de administração do Microsoft Teams."
    ],
    "resposta": 1,
    "explicacao": "Em Configurações do Teams > Integração de email (Email integration) no Centro de administração do Microsoft Teams, é possível habilitar o envio de e-mails para endereços de canais e restringir explicitamente quais domínios SMTP têm permissão para enviar e-mails aos canais. Domínios aceitos no Exchange Online e configurações de acesso de convidado não controlam esse filtro de e-mail para canais.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/enable-features-office-365",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 44
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura Microsoft 365 E3 que inclui Sistema de Telefonia (Phone System). Você planeja configurar um atendedor automático (auto attendant) que contará com um atendedor automático aninhado (nested auto attendant) para fornecer um menu de segundo nível conforme a opção selecionada pelo chamador.\nQual das ações a seguir você deve executar para configurar os atendedores automáticos e os recursos necessários?",
    "opcoes": [
      "Criar dois atendedores automáticos e depois criar uma conta de recurso.",
      "Criar uma conta de recurso e depois criar dois atendedores automáticos.",
      "Criar dois atendedores automáticos e depois criar duas contas de recurso.",
      "Criar duas contas de recurso e depois criar dois atendedores automáticos."
    ],
    "resposta": 3,
    "explicacao": "Todo atendedor automático — incluindo um atendedor automático aninhado que recebe chamadas roteadas pelo atendedor de primeiro nível — precisa estar associado a uma conta de recurso (resource account) para que as chamadas possam ser transferidas a ele. Portanto, o fluxo correto é criar primeiro duas contas de recurso e depois criar e vincular os dois atendedores automáticos.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/manage-resource-accounts",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 45
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E3 e um grande departamento de Vendas. Um grupo de distribuição chamado Vendas contém todas as contas de usuários desse departamento.\nVocê precisa criar uma equipe no Microsoft Teams para o departamento de Vendas e deseja minimizar o esforço administrativo criando a equipe a partir do grupo Vendas.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Configurar uma regra de associação para o grupo.",
      "Converter o grupo em um grupo de segurança universal.",
      "Converter o grupo em um grupo de segurança global.",
      "Converter o grupo em um grupo do Microsoft 365 (Office 365)."
    ],
    "resposta": 3,
    "explicacao": "Não é possível criar uma equipe do Microsoft Teams diretamente a partir de um grupo de distribuição tradicional. Primeiro, é necessário atualizar/converter o grupo de distribuição em um grupo do Microsoft 365 (anteriormente grupo do Office 365), e então habilitar o Microsoft Teams nesse grupo, preservando automaticamente seus membros.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-365/admin/manage/upgrade-distribution-lists",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 46
  {
    "tipo": "unica",
    "texto": "Sua empresa adquiriu recentemente uma assinatura do Microsoft 365 E3 e você está configurando o Microsoft Teams.\nUma política de segurança da empresa determina que os usuários não devem poder adicionar aplicativos ao Microsoft Teams.\nO que você deve configurar para atender a esse requisito de segurança?",
    "opcoes": [
      "A política global de Permissão de aplicativos (App permission policy).",
      "A política global do Teams.",
      "As Configurações do Teams para toda a organização.",
      "A política global de Configuração de aplicativos (App setup policy)."
    ],
    "resposta": 0,
    "explicacao": "A política global de Permissão de aplicativos (App permission policy) permite controlar quais aplicativos da Microsoft, de terceiros e personalizados podem ser instalados ou bloqueados pelos usuários no Microsoft Teams. Já a política de Configuração de aplicativos controla apenas quais aplicativos são fixados ou pré-instalados na barra lateral, sem bloquear adições pelos usuários.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-app-permission-policies",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 47
  {
    "tipo": "unica",
    "texto": "Você trabalha como Administrador do Microsoft 365 em uma empresa com licenças E5. Você carregou um aplicativo personalizado no Microsoft Teams que será utilizado por todos os usuários da empresa.\nVocê precisa garantir que esse aplicativo personalizado apareça no topo da barra de aplicativos no Microsoft Teams para todos os usuários.\nQual das ações a seguir você deve executar?",
    "opcoes": [
      "Configurar a política global de Configuração de aplicativos (App setup policy).",
      "Criar um perfil de configuração.",
      "Configurar a política global de Permissão de aplicativos (App permission policy).",
      "Configurar a política global do Teams."
    ],
    "resposta": 0,
    "explicacao": "Na política global de Configuração de aplicativos (App setup policy) do Centro de administração do Microsoft Teams, o administrador pode fixar aplicativos personalizados e reordenar exatamente sua posição na barra de aplicativos (colocando-o no topo) para todos os usuários da organização.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-app-setup-policies",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 48
  {
    "tipo": "unica",
    "texto": "Sua empresa possui licenças Microsoft 365 E5 e configurou equipes privadas para cada departamento. Você cria uma equipe privada adicional chamada Gerentes contendo todos os gerentes departamentais.\nVocê precisa garantir que a equipe Gerentes não apareça na lista de Equipes Sugeridas (Suggested Teams) para outros usuários.\nO que você deve fazer?",
    "opcoes": [
      "Modificar as permissões de membro da equipe Gerentes.",
      "Configurar uma nova política de permissão de aplicativos.",
      "Modificar as opções de descoberta de equipe (Team discovery) para a equipe Gerentes.",
      "Selecionar a opção Ocultar para a equipe Gerentes."
    ],
    "resposta": 2,
    "explicacao": "As opções de descoberta de equipe (Team discovery) determinam se uma equipe privada pode ser localizada em pesquisas ou exibida na lista de Equipes Sugeridas para usuários que ainda não são membros. A opção \"Ocultar\" afeta apenas a visualização pessoal do usuário que já participa da equipe.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/manage-teams-overview",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 49
  {
    "tipo": "unica",
    "texto": "Um desenvolvedor da sua empresa está criando um aplicativo personalizado para o Microsoft Teams e deseja testá-lo antes de liberá-lo para todos os usuários. Ele possui um arquivo .zip contendo o pacote do aplicativo.\nVocê precisa permitir que o desenvolvedor carregue o aplicativo no Microsoft Teams para testes, de modo que o aplicativo fique disponível apenas para o desenvolvedor.\nO que você deve fazer?",
    "opcoes": [
      "Modificar a política global de Configuração de aplicativos.",
      "Configurar uma política de Configuração de aplicativos (App setup policy) que se aplique apenas ao desenvolvedor.",
      "Modificar a política global de Permissão de aplicativos.",
      "Configurar uma política de Permissão de aplicativos que se aplique apenas ao desenvolvedor."
    ],
    "resposta": 1,
    "explicacao": "A configuração \"Carregar aplicativos personalizados\" (Upload custom apps) faz parte das Políticas de Configuração de aplicativos (App setup policies). Ao criar uma política de configuração personalizada com essa opção habilitada e atribuí-la exclusivamente ao desenvolvedor, ele poderá realizar o sideload do pacote .zip em seu contexto pessoal para testes sem liberar o recurso para toda a organização.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-custom-app-policies-and-settings",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 50
  {
    "tipo": "simnao",
    "texto": "Você possui uma assinatura do Microsoft 365 que usa o Microsoft Teams e contém os usuários a seguir:\n• User1: Função Administrador de Usuários | Licença Microsoft Entra ID P1 | Microsoft 365 Enterprise E5\n• User2: Função Nenhuma | Licença Microsoft Entra ID P1 | Microsoft 365 Enterprise E5\n• User3: Função Nenhuma | Licença Microsoft Entra ID P2 | Microsoft 365 Enterprise E5\n• User4: Função Nenhuma | Licença Microsoft Entra ID P2 | Microsoft 365 Enterprise E5\n• Guest1: Função Nenhuma | Licença Nenhuma | Microsoft 365 Nenhuma\n\nVocê possui a equipe Project1, cujo Proprietário é User2 e cujos Membros e convidados são User3, User4 e Guest1.\nUma nova revisão de acesso (access review) precisa ser criada para Project1.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode criar e gerenciar a revisão de acesso.",
      "User2 pode ser atribuído como revisor da revisão de acesso.",
      "Guest1 pode ser atribuído como revisor da revisão de acesso."
    ],
    "respostas": [true, false, false],
    "explicacao": "1) Sim: Administradores Globais ou Administradores de Usuários (como User1) não precisam de licença Microsoft Entra ID P2 atribuída para configurar e gerenciar revisões de acesso. 2) Não: Membros ou proprietários de grupo designados para atuar como revisores precisam de uma licença Microsoft Entra ID P2 (na tabela, User2 está listado explicitamente com P1). 3) Não: Usuários convidados sem licenciamento adequado (Guest1) também exigiriam cobertura de licenciamento Entra ID P2 para atuar como revisores em cenários de governança.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/access-reviews-overview",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Microsoft 365 que usa o Microsoft Teams e planeja implementar o Microsoft Teams Rooms. A solução deve atender aos seguintes requisitos:\n• Dar suporte ao Microsoft Teams Rooms, Microsoft Surface Hub e barras de colaboração para o Microsoft Teams.\n• Garantir que a Microsoft gerencie atualizações de firmware e aplicativos para sistemas de sala e periféricos.\n• Garantir que a Microsoft monitore e solucione problemas dos sistemas de sala e periféricos.\nQual licença você deve adquirir?",
    "opcoes": [
      "Advanced Communications",
      "Microsoft Teams Rooms Premium",
      "Microsoft Teams Rooms Standard",
      "Microsoft 365 Business Voice"
    ],
    "resposta": 1,
    "explicacao": "A licença Microsoft Teams Rooms Premium inclui o serviço gerenciado pela Microsoft (Managed Services), oferecendo monitoramento 24/7, gerenciamento de atualizações de firmware/aplicativos e solução de problemas proativa para sistemas de sala e periféricos. A licença Standard fornece apenas os recursos básicos sem o serviço gerenciado pela Microsoft.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/rooms/rooms-licensing",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 52
  {
    "tipo": "unica",
    "texto": "Sua assinatura do Microsoft 365 contém 1.000 usuários distribuídos em dois grupos:\n• Group1: Deve receber acesso total a chat, chamadas, aplicativos e reuniões no Microsoft Teams.\n• Group2: Deve ter o acesso a participantes externos bloqueado, videoconferência e compartilhamento de tela desabilitados, reuniões privadas desabilitadas e aplicativos específicos instalados automaticamente.\nVocê precisa configurar o Microsoft Teams para atender aos requisitos minimizando o esforço administrativo.\nO que você deve usar?",
    "opcoes": [
      "Pacotes de políticas (policy packages)",
      "Políticas de configuração de aplicativos",
      "Políticas do Microsoft Teams",
      "Políticas de reuniões"
    ],
    "resposta": 0,
    "explicacao": "Os pacotes de políticas (policy packages) reúnem um conjunto predefinido ou personalizado de múltiplas políticas do Teams (mensagens, reuniões, chamadas, configuração de aplicativos e eventos ao vivo) que podem ser atribuídas de uma só vez a grupos de usuários com funções semelhantes, reduzindo drasticamente o esforço administrativo em comparação à atribuição individual de cada tipo de política.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/manage-policy-packages",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você possui uma assinatura do Microsoft 365 com Microsoft Teams e 300 telefones IP certificados para o Microsoft Teams.\nVocê precisa localizar, agrupar e filtrar os telefones IP com base em palavras-chave.\nO que você deve usar?",
    "opcoes": [
      "Marcas de dispositivo (device tags)",
      "Rótulos de relatório (reporting labels)",
      "Um perfil de configuração",
      "Uma política de rótulos"
    ],
    "resposta": 0,
    "explicacao": "As marcas de dispositivo (device tags) no Centro de administração do Microsoft Teams permitem atribuir palavras-chave personalizadas a telefones IP e outros dispositivos do Teams para pesquisá-los, agrupá-los e filtrá-los rapidamente e aplicar ações em lote. Perfis de configuração ajustam parâmetros técnicos, e rótulos de relatório não servem para classificar dispositivos.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/devices/manage-device-tags",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 e planeja configurar o ambiente para permitir que usuários externos colaborem no Microsoft Teams usando acesso de convidado.\nUma nova política de segurança possui os seguintes requisitos:\n• Apenas usuários convidados de domínios específicos devem poder se conectar para colaborar usando o Microsoft Teams.\n• Usuários convidados devem ser impedidos de convidar outros convidados.\nSolução: No Centro de administração do Microsoft Teams, você modifica a política de reunião global.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "A política de reunião global no Centro de administração do Microsoft Teams controla apenas recursos de reuniões (como áudio, vídeo, lobby e gravação) e não possui configurações para restringir convites por domínio nem para impedir que usuários convidados convidem outros convidados. Esses controles são configurados nas definições de Colaboração externa do Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/external-collaboration-settings-configure",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 55
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 e planeja configurar o ambiente para permitir que usuários externos colaborem no Microsoft Teams usando acesso de convidado.\nUma nova política de segurança possui os seguintes requisitos:\n• Apenas usuários convidados de domínios específicos devem poder se conectar para colaborar usando o Microsoft Teams.\n• Usuários convidados devem ser impedidos de convidar outros convidados.\nSolução: No PowerShell, você executa os cmdlets New-AzureADPolicy e Set-AzureADPolicy.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Os cmdlets New-AzureADPolicy e Set-AzureADPolicy gerenciam políticas como tempo de vida de token e mapeamento de declarações, mas não controlam restrições de convite entre convidados nem a lista de domínios permitidos para colaboração B2B. Para atender a ambos os requisitos, é necessário configurar as opções de Colaboração externa no Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/external-collaboration-settings-configure",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 56
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 e planeja configurar o ambiente para permitir que usuários externos colaborem no Microsoft Teams usando acesso de convidado.\nUma nova política de segurança possui os seguintes requisitos:\n• Apenas usuários convidados de domínios específicos devem poder se conectar para colaborar usando o Microsoft Teams.\n• Usuários convidados devem ser impedidos de convidar outros convidados.\nSolução: No Centro de administração do Microsoft Entra (anteriormente Azure AD), você modifica as configurações de Colaboração externa (External collaboration settings).\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "As configurações de Colaboração externa no Centro de administração do Microsoft Entra fornecem exatamente ambos os controles exigidos: em configurações de convite de convidados, é possível impedir que convidados enviem convites, e em restrições de colaboração, é possível permitir convites somente para os domínios especificados.",
    "link": "https://learn.microsoft.com/pt-br/entra/external-id/external-collaboration-settings-configure",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 que usa um locatário do Microsoft Entra ID chamado contoso.com.\nVocê precisa impedir que usuários convidados no locatário utilizem câmeras durante reuniões do Microsoft Teams.\nSolução: No Centro de administração do Microsoft Entra, você modifica as configurações de Colaboração externa.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "As configurações de Colaboração externa no Microsoft Entra ID gerenciam permissões de convite e acesso no diretório, mas não controlam recursos de mídia em tempo real dentro do Microsoft Teams, como o uso de câmeras. Essa restrição deve ser configurada no Centro de administração do Microsoft Teams (em Acesso de convidado ou Políticas de reunião).",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/guest-access",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 58
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 que usa um locatário do Microsoft Entra ID chamado contoso.com.\nVocê precisa impedir que usuários convidados no locatário utilizem câmeras durante reuniões do Microsoft Teams.\nSolução: No Centro de administração do Microsoft Teams, você modifica as configurações de Colaboração externa (External collaboration settings).\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "No Centro de administração do Microsoft Teams, o controle de vídeo para convidados em reuniões é feito por meio das configurações de Acesso de convidado (Guest access) ou Políticas de reunião (Meeting policies), e não por configurações de colaboração externa/acesso externo (que governam federação entre domínios).",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/meeting-policies-audio-and-video",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 que usa um locatário do Microsoft Entra ID chamado contoso.com.\nVocê precisa impedir que usuários convidados no locatário utilizem câmeras durante reuniões do Microsoft Teams.\nSolução: No Centro de administração do Microsoft 365, você modifica as configurações de Compartilhamento (Sharing settings).\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "As configurações de Compartilhamento no Centro de administração do Microsoft 365 regulam a adição de convidados em grupos e o compartilhamento de arquivos e sites, não oferecendo controle sobre permissões de câmera em reuniões do Microsoft Teams. Para isso, deve-se configurar o Acesso de convidado ou as Políticas de reunião no Centro de administração do Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/meeting-policies-audio-and-video",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 60
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365. Você precisa impedir que um usuário chamado User1 exclua permanentemente chats privados no Microsoft Teams.\nSolução: Você coloca a caixa de correio de User1 em Retenção de Litígio (Litigation Hold).\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "As mensagens de chats privados do Microsoft Teams são armazenadas na caixa de correio do Exchange Online dos usuários envolvidos. Colocar a caixa de correio de User1 em Retenção de Litígio (Litigation Hold) preserva todo o conteúdo da caixa de correio — incluindo chats privados — em uma pasta oculta recuperável, impedindo sua exclusão permanente.",
    "link": "https://learn.microsoft.com/pt-br/purview/ediscovery-create-a-litigation-hold",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 61
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365. Você precisa impedir que um usuário chamado User1 exclua permanentemente chats privados no Microsoft Teams.\nSolução: Você cria uma Retenção In-loco (In-Place Hold) para o site do Microsoft SharePoint usado pelo Microsoft Teams.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Chats privados do Microsoft Teams não são armazenados no SharePoint Online, e sim nas caixas de correio individuais do Exchange Online dos participantes (o SharePoint armazena apenas os arquivos compartilhados em canais). Portanto, aplicar uma retenção ao site do SharePoint não impede a exclusão de chats privados.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/security-compliance-overview",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 62
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365. Você precisa impedir que um usuário chamado User1 exclua permanentemente chats privados no Microsoft Teams.\nSolução: Você coloca as caixas de correio de grupo usadas pelo Microsoft Teams em Retenção de Litígio (Litigation Hold).\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "As caixas de correio de grupo do Microsoft 365 armazenam mensagens de canais padrão das equipes, mas os chats privados (1:1 e em grupo fora de canais) são armazenados nas caixas de correio individuais dos usuários participantes. Portanto, colocar apenas as caixas de correio de grupo em Retenção de Litígio não protege os chats privados de User1.",
    "link": "https://learn.microsoft.com/pt-br/purview/retention-policies-teams",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Você é administrador do Microsoft Teams da sua empresa. Todas as equipes usadas pelo departamento jurídico devem atender aos seguintes requisitos de conformidade:\n• Cada equipe deve expirar 365 dias após sua criação.\n• Todo o conteúdo da equipe deve ser excluído quando a equipe expirar.\n• Um administrador deve poder restaurar o conteúdo excluído da equipe por 30 dias.\nO que você deve fazer?",
    "opcoes": [
      "No Centro de administração do Microsoft Teams, modificar a política de equipes.",
      "No PowerShell, executar o cmdlet New-AzureADMSGroupLifecyclePolicy.",
      "No Centro de conformidade do Microsoft Purview, criar uma política de prevenção contra perda de dados (DLP).",
      "No Centro de administração do Microsoft 365, modificar as configurações de grupo do Office 365."
    ],
    "resposta": 1,
    "explicacao": "O cmdlet New-AzureADMSGroupLifecyclePolicy cria uma política de expiração para grupos do Microsoft 365 (que sustentam as equipes do Teams), permitindo definir o tempo de expiração em 365 dias. Quando uma equipe expira sem renovação, todo o conteúdo é excluído e entra em período padrão de exclusão reversível de 30 dias para restauração por administradores.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/users/groups-lifecycle",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 contendo 20 equipes.\nVocê precisa garantir que uma equipe chamada Team1 seja identificada como \"Altamente Confidencial\" no cliente do Microsoft Teams.\nO que você deve usar?",
    "opcoes": [
      "Uma política de configuração de aplicativos do Teams no Centro de administração do Microsoft Teams",
      "Um rótulo de confidencialidade no Centro de conformidade do Microsoft Purview",
      "Uma política de supervisão no Centro de conformidade do Microsoft Purview",
      "Uma política de equipes no Centro de administração do Microsoft Teams"
    ],
    "resposta": 1,
    "explicacao": "Um rótulo de confidencialidade (sensitivity label) publicado no Centro de conformidade do Microsoft Purview pode ser aplicado diretamente a equipes do Microsoft Teams, exibindo o indicador visual \"Altamente Confidencial\" no cliente do Teams e impondo controles de privacidade e acesso externo. Políticas de supervisão ou do Teams não rotulam equipes.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels-teams-groups-sites",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 65
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365. Ao entrar no Painel de Qualidade de Chamadas (CQD) da Microsoft para revisar a qualidade das chamadas por localização, você descobre que nenhum local está definido.\nVocê precisa garantir que todas as informações de qualidade de chamadas no painel sejam segmentadas por localização.\nO que você deve fazer primeiro?",
    "opcoes": [
      "No Centro de administração do Microsoft Teams, configurar rótulos de relatório.",
      "No Painel de Qualidade de Chamadas da Microsoft, selecionar Carregamento de Dados do Locatário (Tenant Data Upload).",
      "Executar o cmdlet do PowerShell Set-CsQoEConfiguration.",
      "No Centro de administração do Microsoft Teams, executar o Planejador de Rede (Network Planner)."
    ],
    "resposta": 1,
    "explicacao": "Para segmentar métricas de qualidade de chamadas por edifícios, filiais ou localizações no Painel de Qualidade de Chamadas (CQD), é necessário carregar um arquivo CSV mapeando sub-redes IP para locais físicos por meio da opção Carregamento de Dados do Locatário (Tenant Data Upload) no próprio CQD. Sem esse mapeamento, o CQD não consegue correlacionar os dados de chamadas às localidades.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/cqd-upload-tenant-building-data",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 66
  {
    "tipo": "comboboxs",
    "texto": "Você possui uma assinatura do Microsoft 365 e cria uma conta do Microsoft Teams Rooms chamada Room1.\nVocê precisa garantir que Room1 aceite convites de reunião automaticamente e impeça que convites sejam aceitos se a sala estiver indisponível.\nComo você deve completar o comando do PowerShell a seguir?\nSet-CalendarProcessing -Identity 'Room1' -AutomateProcessing [opção 1] -AllowConflicts [opção 2]",
    "pares": [
      {
        "requisito": "-AutomateProcessing:",
        "opcoes": [
          "AutoAccept",
          "AutoProcessing",
          "AutoUpdate"
        ],
        "resposta": 0
      },
      {
        "requisito": "-AllowConflicts:",
        "opcoes": [
          "$false",
          "$null",
          "$true"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No cmdlet Set-CalendarProcessing do Exchange Online, o parâmetro -AutomateProcessing AutoAccept faz com que o recurso de sala aceite ou recuse automaticamente solicitações de reunião conforme a disponibilidade, e -AllowConflicts $false garante que solicitações em horários já ocupados sejam recusadas automaticamente.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/exchange/set-calendarprocessing",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 67
  {
    "tipo": "unica",
    "texto": "Sua empresa utiliza o Microsoft Teams e possui os seguintes departamentos e equipes:\n• Vendas: Team1\n• Pesquisa e Desenvolvimento: Team2\n• Finanças: Team3\nVocê precisa recomendar uma solução para impedir que usuários de cada departamento convidem usuários de outros departamentos para sua equipe.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Políticas de permissão de aplicativos",
      "Proteção de Informações do Azure (Azure Information Protection)",
      "Políticas de conformidade de comunicação",
      "Políticas de barreiras de informações (information barrier policies)"
    ],
    "resposta": 3,
    "explicacao": "As políticas de barreiras de informações (Information Barriers) restringem a comunicação e a colaboração entre segmentos de usuários no Microsoft Teams, impedindo que membros de um departamento pesquisem, convidem ou adicionem usuários de outros departamentos restritos às suas equipes. Conformidade de comunicação apenas monitora mensagens após o envio, sem bloqueá-las.",
    "link": "https://learn.microsoft.com/pt-br/purview/information-barriers-teams",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 68
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura Microsoft 365 E5, utiliza o Skype for Business Online e planeja atualizar para o Microsoft Teams. A rede contém os seguintes dispositivos (todos com o aplicativo Skype for Business instalado):\n• 100 computadores executando Windows 10\n• 50 dispositivos Android\n• 50 dispositivos iPhone\nVocê precisa implantar o Microsoft Teams em todos os dispositivos. O que você deve fazer?",
    "opcoes": [
      "No Centro de administração do Microsoft Teams, definir \"Baixar o aplicativo Teams em segundo plano para usuários do Skype for Business\" como Ativado.",
      "Criar um Objeto de Política de Grupo (GPO) que contenha um pacote de aplicativo e vincular o GPO.",
      "No Centro de administração do Microsoft Teams, criar uma política de configuração de aplicativos que inclua o Microsoft Teams e atribuí-la a todos os usuários.",
      "No Microsoft Intune, enviar por push o Microsoft Teams para todos os dispositivos."
    ],
    "resposta": 3,
    "explicacao": "Como o ambiente é heterogêneo (Windows 10, Android e iOS), o Microsoft Intune é a única opção capaz de implantar o aplicativo Microsoft Teams centralmente em todas as plataformas. O GPO e o download em segundo plano do Skype for Business aplicam-se apenas a dispositivos Windows, e as políticas de configuração de aplicativos gerenciam apenas aplicativos executados dentro do Teams já instalado.",
    "link": "https://learn.microsoft.com/pt-br/mem/intune/apps/apps-add",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 69
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 com várias equipes. A política de segurança da empresa determina que um administrador deve ser notificado sempre que uma nova equipe for criada usando a opção \"Criar uma equipe do zero\" (Build a team from scratch).\nO que você deve fazer para atender a esse requisito?",
    "opcoes": [
      "No Centro de conformidade do Microsoft Purview, habilitar a conformidade de comunicação.",
      "No Centro de conformidade do Microsoft Purview, criar uma política de alerta do Microsoft 365 (Office 365 alert policy).",
      "No Centro de administração do Microsoft Entra, criar uma notificação de proteção.",
      "No Centro de administração do Microsoft Teams, modificar a política global de equipes."
    ],
    "resposta": 1,
    "explicacao": "Criar uma equipe do zero gera um novo grupo do Microsoft 365 registrado nos logs de auditoria. Uma política de alerta no portal de conformidade do Microsoft Purview pode monitorar a atividade de criação de equipe/grupo e notificar automaticamente os administradores designados.",
    "link": "https://learn.microsoft.com/pt-br/purview/alert-policies",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 70
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 e planeja hospedar eventos ao vivo (live events) no Microsoft Teams para grupos com mais de 5.000 usuários.\nVocê precisa recomendar uma solução que minimize a largura de banda necessária para transmitir os eventos.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Um Controlador de Borda de Sessão (SBC)",
      "Um codificador de terceiros",
      "Um provedor de eCDN",
      "Um serviço de Cloud Video Interop (CVI)"
    ],
    "resposta": 2,
    "explicacao": "Um provedor de eCDN (Enterprise Content Delivery Network) otimiza a distribuição de vídeo em larga escala dentro da rede corporativa, armazenando em cache ou distribuindo o fluxo localmente para reduzir drasticamente a largura de banda de Internet consumida durante grandes eventos ao vivo. SBC trata roteamento de voz, codificadores produzem o vídeo de entrada e CVI conecta salas de videoconferência de terceiros.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-live-events/ecdn-for-teams-live-events",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 71
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365. Você precisa impedir que os usuários utilizem o Microsoft Teams para se comunicar com usuários de uma empresa parceira que utiliza o domínio de e-mail litewareinc.com.\nO que você deve fazer no Centro de administração do Microsoft Teams?",
    "opcoes": [
      "Desativar o acesso de convidado.",
      "Criar uma nova política de mensagens.",
      "Modificar as configurações de Acesso externo (External access).",
      "Criar uma nova política de reuniões."
    ],
    "resposta": 2,
    "explicacao": "Para bloquear a comunicação federada (chats e chamadas) no Microsoft Teams com um domínio externo específico como litewareinc.com, deve-se acessar Usuários > Acesso externo (External access) no Centro de administração do Microsoft Teams e adicionar o domínio à lista de domínios bloqueados. Desativar o acesso de convidado afetaria todos os convidados de qualquer domínio.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/trusted-organizations-external-meetings-chat",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 72
  {
    "tipo": "unica",
    "texto": "Sua empresa possui um locatário do Microsoft 365. Usuários convidados relatam que não conseguem acessar arquivos nem o Microsoft OneNote a partir do Microsoft Teams, embora consigam acessar canais, chats e conversas.\nPara qual serviço você deve configurar o compartilhamento externo a fim de garantir que os convidados possam acessar arquivos e o OneNote no Microsoft Teams?",
    "opcoes": [
      "Microsoft Teams",
      "Microsoft SharePoint Online",
      "Microsoft OneDrive for Business",
      "Microsoft Viva Engage (Yammer)"
    ],
    "resposta": 1,
    "explicacao": "Os arquivos de canais e os blocos de anotações do OneNote associados às equipes do Microsoft Teams ficam armazenados nas bibliotecas de documentos do SharePoint Online vinculadas a cada equipe. Portanto, para que convidados acessem esses recursos, é indispensável habilitar e configurar adequadamente o compartilhamento externo no Microsoft SharePoint Online.",
    "link": "https://learn.microsoft.com/pt-br/sharepoint/turn-external-sharing-on-or-off",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 73
  {
    "tipo": "unica",
    "texto": "Você possui um usuário do Active Directory chamado User1 e precisa garantir que ele possa visualizar os seguintes relatórios:\n• Relatório de atividades do usuário do Microsoft Teams\n• Relatório de uso de dispositivos do Microsoft Teams\nA solução deve limitar a capacidade de User1 de fazer alterações nos serviços do Microsoft 365.\nQual função você deve atribuir a User1?",
    "opcoes": [
      "Administrador de Serviço do Teams (Teams Service Administrator)",
      "Leitor de Relatórios (Reports reader)",
      "Especialista em Suporte de Comunicações do Teams",
      "Leitor do Centro de Mensagens (Message Center reader)"
    ],
    "resposta": 1,
    "explicacao": "A função Leitor de Relatórios (Reports reader) concede acesso somente leitura aos relatórios de atividades de usuários e uso de dispositivos do Microsoft Teams, sem permissão para modificar serviços do Microsoft 365. O Administrador de Serviço do Teams possui privilégios de alteração amplos, e o Leitor do Centro de Mensagens visualiza apenas comunicados de serviço.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-analytics-and-reporting/teams-reporting-reference",
    "dominio": "Monitorar, relatar e solucionar problemas de um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 74
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa planeja migrar do Microsoft Skype for Business Online para o Microsoft Teams. O modo de coexistência para toda a organização está definido como Somente Teams (Teams Only).\nA empresa possui dois usuários, User1 e User2, e você precisa implementar uma solução de migração que atenda aos seguintes requisitos:\n• User1 deve poder conversar por chat e criar reuniões usando apenas o Skype for Business.\n• User1 deve poder ler e publicar mensagens usando canais do Microsoft Teams.\n• User2 deve usar apenas o Microsoft Teams.\nComo você deve completar o comando do PowerShell?",
    "pares": [
      {
        "requisito": "Cmdlet:",
        "opcoes": [
          "Grant-CsClientPolicy",
          "Grant-CsTeamsUpgradePolicy",
          "Move-CsLegacyUser"
        ],
        "resposta": 1
      },
      {
        "requisito": "-PolicyName:",
        "opcoes": [
          "Islands",
          "SfBOnly",
          "SfBWithTeamsCollab",
          "SfBWithTeamsCollabAndMeetings",
          "UpgradeToTeams"
        ],
        "resposta": 2
      },
      {
        "requisito": "-Identity:",
        "opcoes": [
          "User1",
          "User2"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Como o modo global da organização já está definido como Somente Teams, User2 já herda automaticamente essa configuração. É necessário apenas atribuir uma política específica a User1 com Grant-CsTeamsUpgradePolicy -PolicyName SfBWithTeamsCollab -Identity User1, permitindo que User1 utilize o Skype for Business para chats e reuniões enquanto colabora em canais no Microsoft Teams.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/teams/grant-csteamsupgradepolicy",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 75
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 e planeja permitir que os usuários reservem reuniões em diversas salas de conferência da empresa usando o cliente do Microsoft Teams.\nO que você deve criar no Microsoft 365 para cada sala de conferência?",
    "opcoes": [
      "Uma equipe (team)",
      "Uma caixa de correio de recurso (resource mailbox)",
      "Um atendedor automático (auto attendant)",
      "Um grupo do Microsoft 365 (Office 365)"
    ],
    "resposta": 1,
    "explicacao": "Para permitir que os usuários reservem salas de conferência pelo calendário do Microsoft Teams e do Outlook, cada sala deve possuir uma caixa de correio de recurso (resource mailbox / caixa de correio de sala) no Exchange Online, que gerencia o calendário e a disponibilidade da sala.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/rooms/with-office-365",
    "dominio": "Gerenciar reuniões e chamadas",
    "simulado": "ms-700-bloco01"
  },
  // Questao 76
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft 365 e um grupo do Microsoft Teams chamado Group1.\nVocê precisa remover usuários inativos de Group1, garantindo que os membros do grupo sejam validados todos os meses.\nO que você deve usar?",
    "opcoes": [
      "Solicitações de titulares de dados no Centro de conformidade do Microsoft Purview",
      "Revisões de acesso (access reviews) no Centro de administração do Microsoft Entra",
      "Casos de Descoberta Eletrônica (eDiscovery) no Centro de conformidade do Microsoft Purview",
      "Relatórios de uso no Centro de administração do Microsoft Teams"
    ],
    "resposta": 1,
    "explicacao": "As revisões de acesso (access reviews) no Microsoft Entra ID automatizam a recertificação periódica (como mensal) da associação de grupos e equipes do Microsoft Teams, permitindo remover automaticamente membros inativos ou cujo acesso não seja aprovado. Relatórios de uso apenas exibem estatísticas, sem remover membros.",
    "link": "https://learn.microsoft.com/pt-br/entra/id-governance/create-access-review",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 77
  {
    "tipo": "dragdrop",
    "texto": "Você possui uma assinatura do Microsoft 365 com licenças Microsoft Entra ID P2 e precisa implementar o gerenciamento de ciclo de vida do Microsoft Teams para atender aos requisitos a seguir. Associe o recurso apropriado a cada requisito. Cada recurso pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Política de expiração de grupos do Microsoft 365" },
      { "label": "Revisões de acesso no Microsoft Entra ID" },
      { "label": "Microsoft Entra Privileged Identity Management (PIM)" },
      { "label": "Gerenciamento de direitos no Microsoft Entra ID" }
    ],
    "grupos": [
      "Todas as equipes não utilizadas devem ser excluídas após 180 dias.",
      "Usuários convidados inativos devem ser removidos das equipes automaticamente a cada três meses.",
      "As funções de administrador do Microsoft Teams devem ser atribuídas apenas por períodos específicos."
    ],
    "respostas": {
      "Todas as equipes não utilizadas devem ser excluídas após 180 dias.": ["Política de expiração de grupos do Microsoft 365"],
      "Usuários convidados inativos devem ser removidos das equipes automaticamente a cada três meses.": ["Revisões de acesso no Microsoft Entra ID"],
      "As funções de administrador do Microsoft Teams devem ser atribuídas apenas por períodos específicos.": ["Microsoft Entra Privileged Identity Management (PIM)"]
    },
    "explicacao": "A Política de expiração de grupos do Microsoft 365 remove automaticamente equipes inativas após o prazo definido (180 dias). As Revisões de acesso no Microsoft Entra ID validam periodicamente (a cada três meses) e removem convidados inativos. O Microsoft Entra Privileged Identity Management (PIM) fornece acesso privilegiado just-in-time e limitado por tempo para funções administrativas do Teams.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/plan-teams-lifecycle",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 78
  {
    "tipo": "dragdrop",
    "texto": "Você está planejando a estratégia de conformidade do Microsoft Teams. Todas as tarefas de conformidade serão executadas por um usuário do departamento de conformidade que receberá a função Administrador Global e não será proprietário de equipe.\nAssocie a ferramenta apropriada a cada tarefa administrativa. Cada ferramenta pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Centro de administração do Microsoft Teams" },
      { "label": "Centro de administração do Microsoft Entra" },
      { "label": "Cliente de área de trabalho do Microsoft Teams" }
    ],
    "grupos": [
      "Restaurar uma equipe excluída.",
      "Arquivar uma equipe.",
      "Excluir permanentemente uma equipe."
    ],
    "respostas": {
      "Restaurar uma equipe excluída.": ["Centro de administração do Microsoft Entra"],
      "Arquivar uma equipe.": ["Centro de administração do Microsoft Teams"],
      "Excluir permanentemente uma equipe.": ["Centro de administração do Microsoft Entra"]
    },
    "explicacao": "Como o administrador não é proprietário das equipes, ele arquiva equipes pelo Centro de administração do Microsoft Teams (tornando-as somente leitura). Já a restauração de equipes excluídas reversivelmente e a exclusão permanente (purga) de equipes são realizadas no Centro de administração do Microsoft Entra por meio do gerenciamento de grupos excluídos do Microsoft 365.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/archive-or-delete-a-team",
    "dominio": "Gerenciar equipes, canais, chats e aplicativos",
    "simulado": "ms-700-bloco01"
  },
  // Questao 79
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 e uma solução de Infraestrutura de Área de Trabalho Virtual (VDI). A política de atualização do Teams está definida para o modo Somente Teams (Teams only), e você implantou o pacote MSI do Microsoft Teams na VDI.\nMeses depois, os usuários da VDI relatam que estão sem diversos novos recursos do Microsoft Teams.\nSolução: Você executa o cmdlet Grant-CsTeamsUpgradePolicy especificando o parâmetro -PolicyName.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "O cmdlet Grant-CsTeamsUpgradePolicy altera apenas o modo de coexistência entre o Skype for Business e o Microsoft Teams (que já está em Somente Teams) e não atualiza o binário do cliente instalado via MSI em ambientes VDI. Para disponibilizar novos recursos na VDI, é necessário atualizar o pacote de instalação do cliente na imagem.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-for-vdi",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  },
  // Questao 80
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender às metas declaradas.\nSua empresa possui uma assinatura do Microsoft 365 e uma solução de Infraestrutura de Área de Trabalho Virtual (VDI). A política de atualização do Teams está definida para o modo Somente Teams (Teams only), e você implantou o pacote MSI do Microsoft Teams na VDI.\nMeses depois, os usuários da VDI relatam que estão sem diversos novos recursos do Microsoft Teams.\nSolução: Você desinstala o pacote MSI do Microsoft Teams e reinstala um novo pacote MSI do Microsoft Teams.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Em implantações VDI por máquina (per-machine) usando o pacote MSI, as atualizações automáticas do cliente do Teams ficam desabilitadas. Desinstalar o pacote MSI desatualizado e instalar a versão mais recente na imagem base atualiza o cliente do Teams para os usuários da VDI, liberando os novos recursos.",
    "link": "https://learn.microsoft.com/pt-br/microsoftteams/teams-for-vdi",
    "dominio": "Configurar e gerenciar um ambiente do Teams",
    "simulado": "ms-700-bloco01"
  }
];