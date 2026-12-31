export const questoes = [
  // Questao 01
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nA Contoso é uma empresa de consultoria com assinatura Microsoft 365 E5 e quatro sites do Microsoft SharePoint Online: Site1, Site2, Site3 e Site4. Entre os requisitos técnicos, os documentos do Site1 que incluírem números de cartão de crédito devem ser rotulados automaticamente.\nVocê precisa atender aos requisitos técnicos para os documentos do Site1. Quais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Criar um rótulo de confidencialidade." },
      { "label": "Aguardar 24 horas e, em seguida, ativar a política." },
      { "label": "Criar um tipo de informações confidenciais." },
      { "label": "Criar um rótulo de retenção." },
      { "label": "Criar uma política de rotulagem automática." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Criar um rótulo de confidencialidade."],
      "2": ["Criar uma política de rotulagem automática."],
      "3": ["Aguardar 24 horas e, em seguida, ativar a política."]
    },
    "explicacao": "Para rotular automaticamente documentos do SharePoint que contenham números de cartão de crédito, primeiro é necessário criar um rótulo de confidencialidade que defina a classificação e a proteção desejadas. Em seguida, cria-se uma política de rotulagem automática utilizando o tipo de informações confidenciais integrado de número de cartão de crédito (não é necessário criar um novo SIT). Por fim, toda política de rotulagem automática é iniciada obrigatoriamente em modo de simulação; após aguardar pelo menos 24 horas para avaliação dos resultados, o administrador ativa a política para aplicação efetiva.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-sensitivity-label-automatically",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 02
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\nO locatário Microsoft 365 E5 da Contoso possui as seguintes contas administrativas:\n• Admin1: Leitor Global (Global Reader)\n• Admin2: Administrador de Dados de Conformidade (Compliance Data Administrator)\n• Admin3: Administrador de Conformidade (Compliance Administrator)\n• Admin4: Operador de Segurança (Security Operator)\n• Admin5: Administrador de Segurança (Security Administrator)\nUm dos requisitos técnicos determina que todos os usuários administrativos devem poder criar rótulos de confidencialidade do Microsoft 365, aplicando o princípio do privilégio mínimo sempre que possível.\nA qual usuário ou usuários você deve atribuir a função Administrador de Rótulo de Confidencialidade (Sensitivity Label Administrator)?",
    "opcoes": [
      "Somente Admin1",
      "Somente Admin1 e Admin4",
      "Somente Admin1 e Admin5",
      "Somente Admin1, Admin2 e Admin3",
      "Somente Admin1, Admin2, Admin4 e Admin5"
    ],
    "resposta": 1,
    "explicacao": "As funções Administrador de Dados de Conformidade (Admin2), Administrador de Conformidade (Admin3) e Administrador de Segurança (Admin5) já possuem permissões integradas no Microsoft Purview para criar e gerenciar rótulos de confidencialidade. Já o Leitor Global (Admin1) possui apenas acesso somente leitura e o Operador de Segurança (Admin4) gerencia alertas e incidentes sem permissão de criação de rótulos. Seguindo o princípio do privilégio mínimo, a função Administrador de Rótulo de Confidencialidade deve ser atribuída apenas a Admin1 e Admin4.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém um canal do Microsoft Teams chamado Channel1. O Channel1 armazena documentos de pesquisa e desenvolvimento.\nVocê planeja implementar o Microsoft 365 Copilot para a assinatura e precisa impedir que o conteúdo dos arquivos armazenados no Channel1 seja incluído em respostas geradas pelo Copilot e exibido a usuários não autorizados.\nO que você deve usar?",
    "opcoes": [
      "Prevenção contra perda de dados (DLP)",
      "Gerenciamento de Risco Interno do Microsoft Purview",
      "Barreiras de Informações (IBs) do Microsoft Purview",
      "Rótulos de confidencialidade"
    ],
    "resposta": 3,
    "explicacao": "O Microsoft 365 Copilot respeita rigorosamente as permissões e os controles de criptografia definidos pelos rótulos de confidencialidade do Microsoft Purview. Ao aplicar rótulos de confidencialidade com criptografia aos documentos do Channel1, apenas usuários autorizados (com permissões adequadas, incluindo VIEW e EXTRACT) terão acesso ao conteúdo nas respostas geradas pelo Copilot, evitando exposição a usuários sem autorização.",
    "link": "https://learn.microsoft.com/pt-br/copilot/microsoft-365/microsoft-365-copilot-privacy",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 04
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Defender for Cloud Apps.\nVocê planeja implantar uma política de arquivos do Defender for Cloud Apps que será disparada quando as seguintes condições forem atendidas:\n• Um arquivo for compartilhado externamente.\n• Um arquivo estiver rotulado como Somente interno (Internal only).\nQual filtro você deve usar para cada condição? Cada filtro pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Nível de acesso (Access level)" },
      { "label": "Colaboradores (Collaborators)" },
      { "label": "Política correspondente (Matched policy)" },
      { "label": "Rótulo de confidencialidade (Sensitivity label)" }
    ],
    "grupos": [
      "Quando um arquivo é compartilhado externamente.",
      "Quando um arquivo está rotulado como Somente interno."
    ],
    "respostas": {
      "Quando um arquivo é compartilhado externamente.": ["Nível de acesso (Access level)"],
      "Quando um arquivo está rotulado como Somente interno.": ["Rótulo de confidencialidade (Sensitivity label)"]
    },
    "explicacao": "Nas políticas de arquivos do Microsoft Defender for Cloud Apps, o filtro Nível de acesso (Access level) identifica como o arquivo está compartilhado, permitindo detectar compartilhamentos externos ou públicos. Já o filtro Rótulo de confidencialidade (Sensitivity label) identifica arquivos classificados com um rótulo específico do Microsoft Purview, como \"Somente interno\".",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/file-policy",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 05
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém três arquivos DOCX chamados File1, File2 e File3. Você cria os seguintes rótulos de confidencialidade:\n• Label1 — Permissão: Quaisquer usuários autenticados (Visualizador); Aplicar marcação de conteúdo: Desabilitado\n• Label2 — Permissão: Nenhuma; Aplicar marcação de conteúdo: Habilitado\nVocê aplica os rótulos aos arquivos: File1 (Nenhum), File2 (Label1) e File3 (Label2). Em seguida, você solicita ao Microsoft 365 Copilot que resuma os arquivos e recebe os seguintes resultados:\n• Summary1: baseado no conteúdo de File1 e File3\n• Summary2: baseado no conteúdo de File2\n• Summary3: baseado no conteúdo de File1, File2 e File3\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Summary1 tem um rótulo de confidencialidade aplicado.",
      "Summary2 tem um rótulo de confidencialidade aplicado.",
      "Summary3 tem um rótulo de confidencialidade aplicado."
    ],
    "respostas": [true, true, true],
    "explicacao": "Quando o Microsoft 365 Copilot gera conteúdo ou resumos a partir de arquivos rotulados aos quais o usuário tem acesso autorizado, a herança de rótulo de confidencialidade aplica automaticamente o rótulo de maior prioridade presente entre os arquivos referenciados, independentemente de o rótulo possuir criptografia ou apenas marcação de conteúdo. Assim, Summary1 herda Label2 (de File3), Summary2 herda Label1 (de File2) e Summary3 herda o rótulo de maior prioridade entre Label1 e Label2.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 06
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê precisa criar um rótulo de confidencialidade chamado Label1. A solução deve garantir que os usuários possam usar o Microsoft 365 Copilot para resumir arquivos que tenham o Label1 aplicado.\nQual permissão você deve selecionar para o Label1?",
    "opcoes": [
      "Exportar conteúdo (EXPORT)",
      "Copiar e extrair conteúdo (EXTRACT)",
      "Editar conteúdo (DOCEDIT)",
      "Direitos de visualização (VIEW)"
    ],
    "resposta": 1,
    "explicacao": "Para que o Microsoft 365 Copilot consiga ler e resumir arquivos criptografados por um rótulo de confidencialidade, o usuário precisa ter, além da permissão de visualização (VIEW), o direito de uso Copiar e extrair conteúdo (EXTRACT). Somente VIEW permite visualizar o documento, mas impede que o Copilot extraia o conteúdo para gerar resumos; EXPORT e DOCEDIT concedem privilégios desnecessários para apenas resumir o arquivo.",
    "link": "https://learn.microsoft.com/pt-br/purview/encryption-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 07
  {
    "tipo": "simnao",
    "texto": "Você tem um rótulo de confidencialidade do Microsoft 365 publicado para todos os usuários do seu locatário do Microsoft Entra ID com as seguintes configurações:\n• Nome do rótulo: Rebranding\n• Dica de ferramenta (Tooltip): Usado para todos os documentos contendo informações sobre o esforço de rebranding\n• Criptografia: Proteção avançada para conteúdo com este rótulo\n• Marcação de conteúdo: Marca d'água: INTERNAL\n• Prevenção contra perda de dados de ponto de extremidade / Rotulagem automática: Não configurado\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Todos os documentos armazenados no computador de cada usuário incluirão uma marca d'água automaticamente.",
      "Se o rótulo de confidencialidade for aplicado a um documento, o documento terá um cabeçalho que contém a palavra \"INTERNAL\".",
      "O rótulo de confidencialidade só pode ser aplicado a documentos que contenham a palavra rebranding."
    ],
    "respostas": [false, false, false],
    "explicacao": "Primeira afirmação (Não): a rotulagem automática não está configurada e o rótulo só adiciona marca d'água quando aplicado ao documento, não automaticamente em todos os arquivos locais. Segunda afirmação (Não): a marcação de conteúdo configurada é uma marca d'água (Watermark: INTERNAL), e não um cabeçalho (Header). Terceira afirmação (Não): o texto em Tooltip serve apenas como orientação visual para os usuários; não restringe tecnicamente quais documentos podem receber o rótulo manualmente.",
    "link": "https://learn.microsoft.com/pt-br/purview/create-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 08
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário Microsoft 365 E5 que contém um rótulo de confidencialidade chamado label1, configurado em Controle de acesso com:\n• Configurar configurações de controle de acesso: Habilitado\n• Atribuir permissões agora: Selecionado\n• O acesso do usuário ao conteúdo expira: 90 dias após a aplicação do rótulo\n• Permitir acesso offline: Sempre\n• Usuários e grupos atribuídos: 0 itens\n• Usar marca d'água dinâmica: Desmarcado\n• Usar Criptografia de Chave Dupla (Double Key Encryption): Marcado (https://sts.contoso.com)\nVocê planeja habilitar a coautoria para arquivos criptografados e precisa garantir que arquivos com label1 aplicado ofereçam suporte à coautoria. Quais duas configurações você deve modificar?",
    "opcoes": [
      "Remover configurações de controle de acesso se já aplicadas aos itens",
      "Atribuir permissões agora ou deixar os usuários decidirem",
      "O acesso do usuário ao conteúdo expira",
      "Permitir acesso offline",
      "Atribuir permissões (Assign permissions)",
      "Usar marca d'água dinâmica",
      "Usar Criptografia de Chave Dupla (Use Double Key Encryption)"
    ],
    "respostas": [4, 6],
    "explicacao": "Para que arquivos criptografados com label1 suportem coautoria simultânea, é necessário: (1) configurar usuários ou grupos com permissões adequadas de edição por meio de \"Atribuir permissões\" (atualmente há 0 itens atribuídos) e (2) desabilitar \"Usar Criptografia de Chave Dupla (Double Key Encryption)\", pois o recurso de coautoria para arquivos criptografados no Microsoft 365 não é compatível com DKE.",
    "link": "https://learn.microsoft.com/pt-br/purview/co-authoring-encrypted-documents",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 09
  {
    "tipo": "comboboxs",
    "texto": "Você tem um novo locatário Microsoft 365 E5.\nVocê precisa criar um classificador treinável personalizado que detectará formulários de pedido de produtos. A solução deve seguir o princípio do privilégio mínimo.\nO que você deve fazer primeiro e qual função deve ser atribuída? Selecione as opções apropriadas para cada requisito.",
    "pares": [
      {
        "requisito": "Ação a ser executada:",
        "opcoes": [
          "Criar um esquema de Correspondência Exata de Dados (EDM).",
          "Importar um pacote de regras de prevenção contra perda de dados (DLP).",
          "Iniciar o processo de adesão (opt-in)."
        ],
        "resposta": 2
      },
      {
        "requisito": "Para executar a ação, atribuir a função de:",
        "opcoes": [
          "Administrador de Conformidade (Compliance Administrator)",
          "Administrador Global (Global Administrator)",
          "Administrador de Segurança (Security Administrator)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para começar a usar classificadores treináveis personalizados em um novo locatário, o primeiro passo clássico exigido pelo Microsoft Purview é iniciar o processo de adesão (opt-in) para classificação de conteúdo, o que exige permissões de Administrador Global. Após a ativação do recurso no locatário, funções menos privilegiadas como Administrador de Conformidade podem criar e treinar os classificadores.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 10
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 e um arquivo chamado Customer.csv que contém uma lista de 1.000 nomes de clientes.\nVocê planeja usar o arquivo Customer.csv para classificar documentos armazenados em uma biblioteca do Microsoft SharePoint Online.\nO que você deve criar no portal do Microsoft Purview e qual tipo de elemento você deve selecionar?",
    "pares": [
      {
        "requisito": "Criar:",
        "opcoes": [
          "Um tipo de informações confidenciais (Sensitive info type)",
          "Um classificador treinável (Trainable classifier)",
          "Um escopo adaptável (Adaptive scope)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Elemento:",
        "opcoes": [
          "Funções (Functions)",
          "Dicionário de palavras-chave (Keyword dictionary)",
          "Expressão regular (Regular expression)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Um dicionário de palavras-chave (Keyword dictionary) permite importar listas extensas de termos (como 1.000 nomes de clientes em um arquivo CSV ou TXT) e gerenciá-las facilmente como parte de um tipo de informações confidenciais (SIT) personalizado no portal do Microsoft Purview. Expressões regulares não são ideais para listas longas de nomes próprios, e funções não podem ser criadas sob medida para nomes.",
    "link": "https://learn.microsoft.com/pt-br/purview/create-a-keyword-dictionary",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 11
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê precisa habilitar o suporte para rótulos de confidencialidade para arquivos do Office no Microsoft SharePoint Online.\nO que você deve usar?",
    "opcoes": [
      "O portal do Microsoft Purview",
      "O centro de administração do Microsoft Entra",
      "O centro de administração do SharePoint",
      "O centro de administração do Microsoft 365"
    ],
    "resposta": 0,
    "explicacao": "O suporte a rótulos de confidencialidade para arquivos do Office armazenados no SharePoint Online e no OneDrive é habilitado diretamente no portal do Microsoft Purview (em Proteção de informações > Rótulos, selecionando a opção para habilitar o processamento de arquivos do Office no SharePoint e OneDrive).",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels-sharepoint-onedrive-files",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365.\nVocê precisa personalizar o email criptografado da assinatura para atender aos seguintes requisitos:\n• Garantir que, quando um email criptografado for enviado, ele inclua o logotipo da empresa.\n• Minimizar o esforço administrativo.\nQual cmdlet do PowerShell você deve executar?",
    "opcoes": [
      "Set-IRMConfiguration",
      "Set-OMEConfiguration",
      "Set-RMSTemplate",
      "New-OMEConfiguration"
    ],
    "resposta": 1,
    "explicacao": "O cmdlet Set-OMEConfiguration modifica o modelo padrão de marca do Microsoft Purview Message Encryption (OME), permitindo adicionar o logotipo da empresa para todos os emails criptografados sem a necessidade de criar um novo modelo (New-OMEConfiguration) e configurar regras adicionais de fluxo de mensagens, minimizando assim o esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/exchange/set-omeconfiguration",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê precisa garantir que mensagens de email criptografadas enviadas a um destinatário externo possam ser revogadas ou expirem em sete dias.\nO que você deve configurar primeiro?",
    "opcoes": [
      "Um modelo de marca personalizada (custom branding template)",
      "Uma regra de fluxo de mensagens",
      "Um rótulo de confidencialidade",
      "Uma política de Acesso Condicional"
    ],
    "resposta": 0,
    "explicacao": "Na Criptografia Avançada de Mensagens do Microsoft Purview (Advanced Message Encryption), a expiração de mensagens criptografadas enviadas a destinatários externos (como 7 dias) é configurada primeiro em um modelo de marca personalizada criado via PowerShell (New-OMEConfiguration com o parâmetro -EmailExpirationDays). Somente depois esse modelo é associado a uma regra de fluxo de mensagens no Exchange Online.",
    "link": "https://learn.microsoft.com/pt-br/purview/ome-advanced-expiration",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 14
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê precisa identificar documentos que contenham números de pedido de patente compostos pelas letras PA seguidas de oito dígitos, por exemplo, PA 12345678. A solução deve minimizar o esforço administrativo.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "Para identificar os documentos, use uma classificação de dados de:",
        "opcoes": [
          "Correspondência exata de dados (EDM)",
          "Tipo de informações confidenciais (Sensitive info type)",
          "Classificador treinável (Trainable classifier)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Configure as classificações de dados usando:",
        "opcoes": [
          "Dicionário de palavras-chave (Keyword dictionary)",
          "Expressão regular (Regular expression)",
          "Função (Function)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Como os números de pedido de patente seguem um formato estruturado e previsível (as letras \"PA\" seguidas de oito dígitos), a abordagem mais eficiente e com menor esforço administrativo é criar um tipo de informações confidenciais (SIT) personalizado utilizando uma expressão regular (regex) como elemento primário.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 15
  {
    "tipo": "unica",
    "texto": "Você tem um site do Microsoft SharePoint Online chamado Site1 que contém uma biblioteca de documentos com mais de 1.000 arquivos em inglês, alguns dos quais são currículos de candidatos a emprego.\nVocê planeja aplicar um rótulo de confidencialidade automaticamente a qualquer documento identificado como currículo, mas apenas documentos que contenham experiência profissional, formação acadêmica e realizações devem ser rotulados automaticamente.\nVocê precisa identificar e categorizar os currículos minimizando o esforço administrativo. O que você deve incluir na solução?",
    "opcoes": [
      "Um classificador treinável (trainable classifier)",
      "Um dicionário de palavras-chave",
      "Uma função",
      "Um classificador de correspondência exata de dados (EDM)"
    ],
    "resposta": 0,
    "explicacao": "Currículos não possuem um padrão fixo ou lista fechada de valores; sua identificação depende do contexto e da estrutura do texto (experiência profissional, educação, realizações). O Microsoft Purview oferece inclusive um classificador treinável integrado para currículos (Resumes) e permite treinar classificadores personalizados baseados em aprendizado de máquina, minimizando o esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-learn-about",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 16
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém os seguintes grupos e recursos:\n• Group1 (Grupo do Microsoft 365)\n• Group2 (Grupo de segurança)\n• Site1 (Site do Microsoft SharePoint Online)\n• Team1 (Equipe do Microsoft Teams)\nVocê cria um rótulo de confidencialidade chamado Label1 e precisa publicá-lo e configurá-lo para ser aplicado automaticamente.\nPara quais destinos você pode publicar o Label1 e em quais destinos ele pode ser aplicado automaticamente?",
    "pares": [
      {
        "requisito": "Publicar para:",
        "opcoes": [
          "Somente Site1",
          "Somente Group1",
          "Somente Group1 e Group2",
          "Somente Group1 e Site1",
          "Somente Site1 e Team1",
          "Group1, Group2, Site1 e Team1"
        ],
        "resposta": 2
      },
      {
        "requisito": "Aplicar automaticamente a:",
        "opcoes": [
          "Somente Site1",
          "Somente Group1",
          "Somente Group1 e Group2",
          "Somente Group1 e Site1",
          "Somente Site1 e Team1",
          "Group1, Group2, Site1 e Team1"
        ],
        "resposta": 4
      }
    ],
    "explicacao": "Políticas de publicação de rótulos de confidencialidade destinam-se a usuários e grupos (como Group1 e Group2, quando habilitados para email), disponibilizando o rótulo nos aplicativos desses usuários. Já as políticas de rotulagem automática (auto-labeling) atuam sobre locais de armazenamento de conteúdo, como sites do SharePoint Online (Site1) e sites associados a equipes do Microsoft Teams (Team1).",
    "link": "https://learn.microsoft.com/pt-br/purview/create-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 17
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Exchange Online e o Microsoft Teams.\nVocê precisa garantir que, quando um usuário enviar uma mensagem contendo um anexo na nuvem (cloud attachment), um rótulo de retenção seja aplicado ao anexo na nuvem por meio de uma política de rotulagem automática.\nComo você deve configurar o rótulo de retenção para iniciar o período de retenção e a quais locais deve aplicar a política de rotulagem automática?",
    "pares": [
      {
        "requisito": "Iniciar o período de retenção com base em quando os itens foram:",
        "opcoes": [
          "Criados (Created)",
          "Rotulados (Labeled)",
          "Modificados pela última vez (Last modified)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Locais:",
        "opcoes": [
          "Somente caixas de correio e sites de Grupos do Microsoft 365",
          "Somente contas do OneDrive e sites clássicos e de comunicação do SharePoint",
          "Somente caixas de correio e sites de Grupos do Microsoft 365, contas do OneDrive e sites clássicos e de comunicação do SharePoint"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Ao configurar uma política de rotulagem automática para anexos na nuvem compartilhados via Exchange Online e Microsoft Teams, o Microsoft Purview retém a versão específica compartilhada no momento em que o rótulo é aplicado, exigindo que o período de retenção seja baseado em quando o item foi rotulado (Labeled). Além disso, como anexos na nuvem podem estar hospedados no OneDrive (chats do Teams), em sites do SharePoint ou em sites de Grupos do Microsoft 365 (canais do Teams), todos esses três locais devem ser incluídos na política.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-retention-labels-automatically",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 18
  {
    "tipo": "comboboxs",
    "texto": "Você cria uma política de prevenção contra perda de dados (DLP) que atende aos seguintes requisitos:\n• Impede que usuários convidados acessem um documento confidencial compartilhado durante um chat do Microsoft Teams.\n• Impede que usuários convidados acessem um documento confidencial armazenado em um canal do Microsoft Teams.\nQual local você deve selecionar para cada requisito?",
    "pares": [
      {
        "requisito": "Impedir que usuários convidados acessem um documento confidencial compartilhado durante um chat do Microsoft Teams:",
        "opcoes": [
          "Email do Exchange",
          "Contas do OneDrive",
          "Sites do SharePoint",
          "Mensagens de chat e canal do Teams"
        ],
        "resposta": 1
      },
      {
        "requisito": "Impedir que usuários convidados acessem um documento confidencial armazenado em um canal do Microsoft Teams:",
        "opcoes": [
          "Email do Exchange",
          "Contas do OneDrive",
          "Sites do SharePoint",
          "Mensagens de chat e canal do Teams"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No Microsoft Teams, arquivos compartilhados em chats individuais ou em grupo são armazenados na conta do OneDrive do usuário que compartilhou o arquivo; portanto, a proteção por DLP exige o local \"Contas do OneDrive\". Já os arquivos armazenados em canais do Teams ficam gravados na biblioteca de documentos do site subjacente do SharePoint Online, exigindo o local \"Sites do SharePoint\".",
    "link": "https://learn.microsoft.com/pt-br/purview/dlp-microsoft-teams",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 19
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Purview.\nVocê precisa criar um tipo de informações confidenciais (SIT) para detectar códigos de projeto que começam com as letras \"pjt\", seguidas por seis dígitos, e terminam com as letras \"sct\" (exemplo: pjt123456sct).\nComo você deve completar a expressão regular `pjt [Parte 1][Parte 2] sct`?",
    "pares": [
      {
        "requisito": "Parte 1 (classe de caracteres para dígitos):",
        "opcoes": [
          "[0-9]",
          "(0-9)",
          "#0-9#",
          "^0-9^"
        ],
        "resposta": 0
      },
      {
        "requisito": "Parte 2 (quantificador para exatamente seis repetições):",
        "opcoes": [
          "(6)",
          "%6%",
          "{6}",
          "#6#",
          ":6:"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Em expressões regulares (regex), os colchetes `[0-9]` definem uma classe de caracteres que corresponde a qualquer dígito numérico de 0 a 9, e as chaves `{6}` atuam como quantificador indicando que o elemento anterior deve se repetir exatamente seis vezes. Juntas, formam `pjt[0-9]{6}sct`.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 20
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém um dispositivo Windows 11 chamado Device1 e três usuários chamados User1, User2 e User3.\nVocê planeja implantar a Proteção de Informações do Azure (AIP) e o cliente de Proteção de Informações do Microsoft Purview no Device1 para que os usuários executem as seguintes ações:\n• User1 testará a funcionalidade do cliente.\n• User2 instalará e configurará o conector do Microsoft Rights Management.\n• User3 será configurado como a conta de serviço do verificador de proteção de informações (scanner).\nA solução deve maximizar a segurança do processo de entrada dos usuários. O que você deve fazer?",
    "opcoes": [
      "Excluir User1 e User2 da autenticação multifator (MFA).",
      "Habilitar User2 e User3 para autenticação sem senha.",
      "Excluir User2 e User3 da autenticação multifator (MFA).",
      "Habilitar User1, User2 e User3 para autenticação com chave de acesso (FIDO2)."
    ],
    "resposta": 2,
    "explicacao": "Tanto a conta usada para instalar e configurar o conector do Microsoft Rights Management (User2) quanto a conta de serviço do verificador (scanner) de proteção de informações (User3) não oferecem suporte à autenticação multifator (MFA) interativa durante a instalação/operação do serviço, exigindo que ambas sejam excluídas da MFA. Ao manter a MFA ativa para User1 (que testa o cliente interativamente) e excluir apenas User2 e User3, maximiza-se a segurança dentro dos limites técnicos suportados.",
    "link": "https://learn.microsoft.com/pt-br/purview/deploy-scanner",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 21
  {
    "tipo": "comboboxs",
    "texto": "Você utiliza códigos de projeto que possuem o formato de três caracteres alfabéticos (representando o tipo de projeto) seguidos por três dígitos, por exemplo, Abc123.\nVocê precisa criar um novo tipo de informações confidenciais para os códigos de projeto.\nComo você deve configurar a expressão regular `(\\s)([Parte 1][Parte 2])(\\s)` para detectar o conteúdo?",
    "pares": [
      {
        "requisito": "Parte 1 (três caracteres alfabéticos maiúsculos ou minúsculos):",
        "opcoes": [
          "[aA]{3}",
          "[abc]{3}",
          "[alpha]{3}",
          "[a-zA-Z]{3}"
        ],
        "resposta": 3
      },
      {
        "requisito": "Parte 2 (três dígitos numéricos):",
        "opcoes": [
          "\\d{000-999}",
          "\\d{123}",
          "\\d{3}"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Na sintaxe de expressões regulares do Microsoft Purview, `[a-zA-Z]{3}` corresponde a exatamente três letras (maiúsculas ou minúsculas) e `\\d{3}` corresponde a exatamente três dígitos numéricos. Assim, a combinação `[a-zA-Z]{3}\\d{3}` detecta corretamente códigos no formato `Abc123`.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você possui um alerta do Microsoft 365 chamado Alert2 exibido no painel de alertas com as seguintes propriedades:\n• Gravidade: Média (Medium)\n• Nome do alerta: Alert2\n• Status: Resolvido (Resolved)\n• Categoria: Prevenção contra perda de dados (Data loss prevention)\n• Contagem de atividades: 1\n• Última ocorrência: há 6 dias\nVocê precisa gerenciar o status do Alert2. Para qual status você pode alterar o Alert2?",
    "opcoes": [
      "O status não pode ser alterado.",
      "Somente Descartado (Dismissed)",
      "Somente Em investigação (Investigating)",
      "Somente Ativo (Active) ou Em investigação (Investigating)",
      "Em investigação (Investigating), Ativo (Active) ou Descartado (Dismissed)"
    ],
    "resposta": 4,
    "explicacao": "No gerenciamento de alertas de prevenção contra perda de dados (DLP) no Microsoft Purview e no Microsoft Defender, mesmo após um alerta ser marcado como Resolvido (Resolved), um analista autorizado pode alterar seu status novamente para qualquer um dos outros estados do fluxo de trabalho: Ativo (Active), Em investigação (Investigating) ou Descartado (Dismissed).",
    "link": "https://learn.microsoft.com/pt-br/purview/dlp-alerts-dashboard-get-started",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 23
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que usa políticas de rótulo de retenção.\nVocê precisa identificar todas as alterações feitas em rótulos de retenção nos últimos 30 dias.\nO que você deve usar no portal do Microsoft Purview?",
    "opcoes": [
      "Relatórios (Reports)",
      "Gerenciador de atividades (Activity explorer)",
      "Pesquisa de conteúdo (Content search)",
      "Pesquisa de dados de uso (Use data search)"
    ],
    "resposta": 1,
    "explicacao": "O Gerenciador de atividades (Activity explorer) no portal do Microsoft Purview fornece uma visão detalhada e filtrável das atividades relacionadas a rótulos de confidencialidade e rótulos de retenção (como aplicação, alteração e remoção de rótulos) ocorridas nos últimos 30 dias. Relatórios trazem apenas visões agregadas e a Pesquisa de conteúdo destina-se à descoberta de itens de conteúdo para eDiscovery, não ao histórico de atividades de rotulagem.",
    "link": "https://learn.microsoft.com/pt-br/purview/data-classification-activity-explorer",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 24
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém um usuário chamado User1.\nVocê implanta o Gerenciamento de Postura de Segurança de Dados para IA do Microsoft Purview (DSPM for AI).\nVocê precisa garantir que User1 possa verificar o status da auditoria da assinatura. A solução deve seguir o princípio do privilégio mínimo.\nA qual grupo de funções você deve adicionar User1?",
    "opcoes": [
      "Leitor de Segurança (Security Reader)",
      "Analistas de Gerenciamento de Risco Interno (Insider Risk Management Analysts)",
      "Investigadores de Gerenciamento de Risco Interno (Insider Risk Management Investigators)",
      "Gerenciamento de Organização Somente Leitura para Microsoft Exchange Online (View-Only Organization Management)"
    ],
    "resposta": 3,
    "explicacao": "Para verificar se a auditoria unificada está habilitada na assinatura (pré-requisito do DSPM for AI) com privilégio mínimo, o usuário precisa de permissões somente leitura sobre a configuração e os logs de auditoria no Exchange Online, como as concedidas pelo grupo de funções Gerenciamento de Organização Somente Leitura (View-Only Organization Management), que inclui a função Logs de Auditoria Somente Leitura (View-Only Audit Logs). Os grupos de Risco Interno não abrangem a auditoria geral do locatário, e o Leitor de Segurança não concede acesso à verificação de configuração de auditoria do Exchange Online.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 25
  {
    "tipo": "comboboxs",
    "texto": "Você precisa implementar uma política de conformidade de informações para atender aos seguintes requisitos:\n• Documentos que contenham números de passaporte dos Estados Unidos, Alemanha, Austrália e Japão devem ser identificados automaticamente.\n• Quando um usuário tentar enviar um email ou anexo que contenha um número de passaporte, ele deverá receber uma dica (tooltip) no Microsoft Outlook.\n• Os usuários devem ser bloqueados ao tentar usar o Microsoft SharePoint Online ou o OneDrive for Business para compartilhar um documento que contenha um número de passaporte.\nQual é o número mínimo de rótulos de confidencialidade e políticas de rotulagem automática que você deve criar?",
    "pares": [
      {
        "requisito": "Rótulos de confidencialidade:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 0
      },
      {
        "requisito": "Políticas de rotulagem automática:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 0
      }
    ],
    "explicacao": "Apenas 1 rótulo de confidencialidade e 1 política de rotulagem automática são necessários. Uma única política de rotulagem automática pode combinar os quatro tipos de informações confidenciais integrados (números de passaporte dos EUA, Alemanha, Austrália e Japão) na mesma condição, abranger Exchange Online, SharePoint Online e OneDrive simultaneamente e aplicar o mesmo rótulo de confidencialidade com as proteções e dicas necessárias.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-sensitivity-label-automatically",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você descobriu recentemente que os desenvolvedores da sua empresa enviaram chaves de Conta de Armazenamento do Azure (Azure Storage Account keys) em texto sem formatação por email para terceiros.\nVocê precisa garantir que, quando chaves de Conta de Armazenamento do Azure forem enviadas por email, os emails sejam criptografados.\nSolução: você cria uma política de prevenção contra perda de dados (DLP) com Email do Exchange, Sites do SharePoint, Contas do OneDrive e Mensagens de chat e canal do Teams selecionados.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Apenas criar uma política de DLP abrangendo esses locais não garante que os emails serão criptografados. Políticas de DLP detectam, bloqueiam, restringem compartilhamento e geram alertas/dicas de política, mas não criptografam mensagens automaticamente sem uma ação específica de criptografia (como uma regra de fluxo de mensagens do Exchange Online aplicando o Microsoft Purview Message Encryption ou uma política de rotulagem automática que aplique um rótulo de confidencialidade com criptografia).",
    "link": "https://learn.microsoft.com/pt-br/purview/dlp-learn-about-dlp",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 27
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê precisa rotular emails do Microsoft Exchange Online que correspondam às seguintes condições, minimizando o esforço administrativo:\n• Contenham ofertas de emprego\n• Contenham linguagem ofensiva\n• Contenham termos e condições médicas\nQual tipo de classificação de dados você deve usar para cada condição? Cada tipo pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Correspondência exata de dados (EDM)" },
      { "label": "Tipo de informações confidenciais (Sensitive info type)" },
      { "label": "Classificador treinável (Trainable classifier)" }
    ],
    "grupos": [
      "Contêm ofertas de emprego:",
      "Contêm linguagem ofensiva:",
      "Contêm termos e condições médicas:"
    ],
    "respostas": {
      "Contêm ofertas de emprego:": ["Classificador treinável (Trainable classifier)"],
      "Contêm linguagem ofensiva:": ["Classificador treinável (Trainable classifier)"],
      "Contêm termos e condições médicas:": ["Tipo de informações confidenciais (Sensitive info type)"]
    },
    "explicacao": "Ofertas de emprego (cartas-proposta de RH) e linguagem ofensiva são conteúdos contextuais e não estruturados; o Microsoft Purview fornece classificadores treináveis integrados (como HR e Profanity/Offensive language) que identificam esse conteúdo com mínimo esforço. Já termos e condições médicas podem ser detectados diretamente por tipos de informações confidenciais (SITs) integrados, como códigos de doenças (ICD-10-CM) e termos médicos padronizados.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-learn-about",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 28
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nNo Microsoft Exchange Online, você possui a regra de fluxo de mensagens chamada \"Protect with OMEv2\" (Status: Habilitado, Modo: Impor) configurada da seguinte forma:\n• Aplicar esta regra se: For enviada para \"Fora da organização\" e incluir estas palavras no assunto da mensagem: \"[Encrypt]\"\n• Executar o seguinte: proteger mensagens com direitos usando o modelo RMS \"Não Encaminhar\" (Do Not Forward)\nSelecione a opção que completa corretamente cada afirmação com base nessa configuração.",
    "pares": [
      {
        "requisito": "Mensagens de saída com a cadeia \"[Encrypt]\" no(a) _____ da mensagem serão criptografadas:",
        "opcoes": [
          "corpo (body)",
          "endereço de email (email address)",
          "cabeçalho (header)",
          "linha de assunto (subject line)"
        ],
        "resposta": 3
      },
      {
        "requisito": "A regra de fluxo de mensagens irá:",
        "opcoes": [
          "permitir que os destinatários copiem e colem o conteúdo da mensagem",
          "permitir que os destinatários imprimam a mensagem",
          "impedir que os destinatários imprimam a mensagem",
          "impedir que os destinatários visualizem anexos"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A condição da regra verifica explicitamente a presença do texto \"[Encrypt]\" no assunto da mensagem (subject line). Quanto à ação, o modelo RMS \"Não Encaminhar\" (Do Not Forward) criptografa a mensagem e impede que os destinatários encaminhem, imprimam ou copiem o conteúdo, embora ainda possam abrir e visualizar anexos suportados.",
    "link": "https://learn.microsoft.com/pt-br/purview/define-mail-flow-rules-to-encrypt-email",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 29
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém os seguintes dispositivos:\n• Device1: Windows 11, arquitetura x64\n• Device2: Windows 11, arquitetura ARM64\n• Device3: Windows 10, arquitetura x86\nVocê publica rótulos de confidencialidade da Proteção de Informações do Microsoft Purview e planeja implantar o cliente de proteção de informações nos dispositivos para garantir que os rótulos possam ser aplicados a imagens e documentos confidenciais.\nEm quais dispositivos você pode instalar o cliente de proteção de informações e o que os usuários devem usar para aplicar os rótulos?",
    "pares": [
      {
        "requisito": "Dispositivos:",
        "opcoes": [
          "Somente Device1",
          "Somente Device1 e Device2",
          "Somente Device1 e Device3",
          "Device1, Device2 e Device3"
        ],
        "resposta": 2
      },
      {
        "requisito": "Usar:",
        "opcoes": [
          "Explorador de Arquivos (File Explorer)",
          "Microsoft Word",
          "O portal do Microsoft Defender",
          "O portal do Microsoft Purview",
          "O aplicativo Configurações"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O cliente de Proteção de Informações do Microsoft Purview (que inclui o rotulador integrado ao Windows) oferece suporte às arquiteturas Windows x64 (Device1) e x86 (Device3), mas não oferece suporte a dispositivos ARM64 (Device2). Com o cliente instalado, os usuários aplicam rótulos a imagens e arquivos não-Office diretamente pelo Explorador de Arquivos (clicando com o botão direito > Classificar e proteger).",
    "link": "https://learn.microsoft.com/pt-br/purview/information-protection-client",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 30
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém dois tipos de informações confidenciais (SITs):\n• SIT1 — Método de detecção: Impressão digital de documento (Fingerprint)\n• SIT2 — Método de detecção: Expressão regular (Regular expression)\nVocê planeja criar as seguintes políticas e atribuí-las a um site do Microsoft SharePoint Online:\n• DLP1: Política de prevenção contra perda de dados (DLP)\n• Retention1: Política de rotulagem automática de rótulo de retenção\n• Sensitivity1: Política de rotulagem automática de rótulo de confidencialidade\nQuais políticas podem usar o SIT1 e quais políticas podem usar o SIT2?",
    "pares": [
      {
        "requisito": "SIT1 (Impressão digital):",
        "opcoes": [
          "Somente DLP1",
          "Somente Retention1",
          "Somente DLP1 e Retention1",
          "Somente Retention1 e Sensitivity1",
          "DLP1, Retention1 e Sensitivity1"
        ],
        "resposta": 0
      },
      {
        "requisito": "SIT2 (Expressão regular):",
        "opcoes": [
          "Somente DLP1",
          "Somente Retention1",
          "Somente DLP1 e Retention1",
          "Somente Retention1 e Sensitivity1",
          "DLP1, Retention1 e Sensitivity1"
        ],
        "resposta": 4
      }
    ],
    "explicacao": "Tipos de informações confidenciais baseados em impressão digital de documento (Document Fingerprinting, como SIT1) são suportados apenas em políticas de prevenção contra perda de dados (DLP), não podendo ser usados em políticas de rotulagem automática de retenção ou confidencialidade. Já SITs padrão baseados em expressões regulares (como SIT2) são compatíveis com os três tipos de política: DLP1, Retention1 e Sensitivity1.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-document-fingerprinting",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 31
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém dois sites do Microsoft SharePoint Online chamados Site1 e Site2.\nVocê planeja usar políticas para atender aos seguintes requisitos:\n• Adicionar uma marca d'água \"Confidential\" a um documento se ele contiver as palavras Project1 ou Project2.\n• Reter um documento por sete anos se ele contiver informações de cartão de crédito.\n• Adicionar uma marca d'água \"Internal Use Only\" a todos os documentos armazenados no Site2.\n• Adicionar uma marca d'água \"Confidential\" a todos os documentos armazenados no Site1.\nVocê precisa recomendar o número mínimo de tipos de informações confidenciais (SITs) necessários. Quantos tipos de informações confidenciais você deve recomendar?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4"
    ],
    "resposta": 1,
    "explicacao": "São necessários no mínimo 2 tipos de informações confidenciais (SITs): um SIT personalizado (com lista de palavras-chave) para detectar \"Project1\" ou \"Project2\" e um SIT integrado (Número de Cartão de Crédito) para a regra de retenção de 7 anos. Os dois requisitos restantes aplicam rótulos a todos os documentos do Site1 e do Site2, o que é configurado via rótulo padrão de biblioteca do SharePoint, sem exigir novos SITs.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitive-information-type-learn-about",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 32
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém os seguintes tipos de informações confidenciais (SITs):\n• SIT1 — Elemento primário: Expressão regular `prd:\\d{4}`; Proximidade de caracteres: 15; Elemento de suporte: Palavra-chave `product`; Verificações adicionais: Nenhuma\n• SIT2 — Elemento primário: Expressão regular `(\\d{10}|\\d{12})`; Proximidade: Nenhuma; Elemento de suporte: Nenhum; Verificações adicionais: Excluir valores específicos `111-111-1111`\n• SIT3 — Elemento primário: Função `Func_credit_card`; Proximidade: Nenhuma; Elemento de suporte: Nenhum; Verificações adicionais: Nenhuma\nUm usuário envia os seguintes emails:\n• Email1: \"The product code you requested for the bicycle is prd:1234.\"\n• Email2: \"The bank account number is 123456789012. Contact your account rep at 111-111-1111.\"\n• Email3: \"Please use my credit card that ends with 0023 and has an expiration date of 01/25.\"\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O SIT1 identificará e corresponderá ao conteúdo do Email1.",
      "O SIT2 identificará e corresponderá ao conteúdo do Email2.",
      "O SIT3 identificará e corresponderá ao conteúdo do Email3."
    ],
    "respostas": [false, true, false],
    "explicacao": "No Email1, existem 39 caracteres entre a palavra de suporte \"product\" e o elemento primário \"prd:1234\", ultrapassando a proximidade máxima configurada de 15 caracteres; logo, o SIT1 não gera correspondência (Não). No Email2, o valor \"123456789012\" possui 12 dígitos válidos e não está na lista de exclusão (\"111-111-1111\"); portanto, o SIT2 corresponde ao conteúdo (Sim). No Email3, há apenas os 4 últimos dígitos (\"0023\"), o que não satisfaz a função de validação de número completo de cartão de crédito `Func_credit_card` (Não).",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 33
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém dois usuários chamados User1 e User2.\nEm 1º de janeiro, você cria o rótulo de confidencialidade Label1 com as configurações:\n• Atribuir permissões agora ou deixar os usuários decidirem: Atribuir permissões agora\n• O acesso do usuário ao conteúdo expira: Após 21 dias\n• Atribuir permissões a usuários e grupos específicos: Coautor (Co-Author): User1 e User2\nEm 2 de janeiro, você publica o Label1 para User1. Em 3 de janeiro, User1 cria o documento Doc1 no Microsoft Word e aplica o Label1. Em 4 de janeiro, User2 edita o Doc1. Em 15 de janeiro, você aumenta o período de expiração do conteúdo do Label1 para 28 dias.\nQuando o acesso ao Doc1 expirará para o User2?",
    "opcoes": [
      "23 de janeiro",
      "24 de janeiro",
      "25 de janeiro",
      "31 de janeiro"
    ],
    "resposta": 1,
    "explicacao": "A data de expiração do acesso é gravada nos metadados de criptografia do documento no momento exato em que o rótulo é aplicado. Alterações posteriores na definição do rótulo não modificam retroativamente arquivos já rotulados (a menos que sejam rotulados novamente). Como o Label1 foi aplicado em 3 de janeiro com validade de 21 dias, o acesso ao Doc1 expirará em 24 de janeiro (3 + 21).",
    "link": "https://learn.microsoft.com/pt-br/purview/encryption-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 34
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário Microsoft 365 E5 que contém um classificador treinável chamado Classifier1.\nVocê precisa aumentar a precisão do Classifier1. A solução deve usar o princípio do privilégio mínimo.\nQual recurso você deve usar e a qual grupo de funções você deve ser adicionado?",
    "pares": [
      {
        "requisito": "Recurso:",
        "opcoes": [
          "Gerenciador de atividades (Activity explorer)",
          "Gerenciador de conteúdo (Content explorer)",
          "Gerenciador de Conformidade (Compliance Manager)",
          "Governança de Informações da Microsoft (Microsoft Information Governance)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Grupo de funções:",
        "opcoes": [
          "Administrador de Dados de Conformidade (Compliance Data Administrator)",
          "Colaboradores do Gerenciador de Conformidade (Compliance Manager Contributors)",
          "Leitores do Gerenciador de Conformidade (Compliance Manager Readers)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para retreinar e melhorar a precisão de um classificador treinável existente, o administrador revisa os itens classificados e fornece feedback (correspondência correta ou incorreta) no Gerenciador de conteúdo (Content explorer). Entre as opções listadas, o grupo de funções com menor privilégio capaz de visualizar itens no Gerenciador de conteúdo e gerenciar dados de conformidade é o Administrador de Dados de Conformidade (Compliance Data Administrator).",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 35
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém User1 (sem associação a grupos), User2 (membro de Group1) e Group1.\nA assinatura possui um dispositivo Windows 11 chamado Device1 com o cliente de Proteção de Informações do Microsoft Purview instalado. O Device1 contém os seguintes itens locais:\n• File1.png (Arquivo em C:\\Temp)\n• File2.docx (Arquivo em D:\\Folder1)\n• Folder2 (Pasta em D:\\)\nVocê publica um rótulo de confidencialidade chamado Label1 para User1 e Group1.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode aplicar Label1 ao File1.png usando o cliente de proteção de informações.",
      "User1 pode aplicar Label1 à Folder2 usando o cliente de proteção de informações.",
      "User1 pode aplicar Label1 ao File2.docx usando o cliente de proteção de informações."
    ],
    "respostas": [true, false, true],
    "explicacao": "Com o cliente de Proteção de Informações do Microsoft Purview instalado no Windows, User1 (para quem o Label1 foi publicado) pode rotular arquivos de imagem não-Office como File1.png (Sim) e documentos do Office como File2.docx (Sim) pelo Explorador de Arquivos. Entretanto, o cliente aplica rótulos apenas a arquivos individuais — embora permita selecionar uma pasta para rotular os arquivos dentro dela, a pasta Folder2 em si não recebe um rótulo de confidencialidade (Não).",
    "link": "https://learn.microsoft.com/pt-br/purview/information-protection-client",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você tem um locatário Microsoft 365 E5 que usa o domínio contoso.com.\nUm usuário chamado User1 envia emails com marca personalizada baseados em link, criptografados usando a Criptografia Avançada de Mensagens do Microsoft Purview (Advanced Message Encryption), para os seguintes destinatários:\n• Recipient1: Recipient1@contoso.com\n• Recipient2: Recipient2@fabrikam.onmicrosoft.com\n• Recipient3: Recipient3@outlook.com\n• Recipient4: Recipient4@gmail.com\nPara quais destinatários o User1 pode revogar os emails?",
    "opcoes": [
      "Somente Recipient1",
      "Somente Recipient4",
      "Somente Recipient1 e Recipient2",
      "Somente Recipient3 e Recipient4",
      "Recipient1, Recipient2, Recipient3 e Recipient4"
    ],
    "resposta": 1,
    "explicacao": "A revogação de emails criptografados só é suportada quando o destinatário recebe uma experiência baseada em link no portal da web do Microsoft Purview Message Encryption. Destinatários do Microsoft 365 (contoso.com e fabrikam.onmicrosoft.com) e contas pessoais da Microsoft (outlook.com) recebem descriptografia nativa embutida (inline) nos clientes Outlook compatíveis, impossibilitando a revogação. Apenas destinatários de provedores externos como Gmail (Recipient4) recebem a experiência baseada em link e podem ter o acesso revogado.",
    "link": "https://learn.microsoft.com/pt-br/purview/revoke-ome-encrypted-mail",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 37
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém as seguintes políticas de prevenção contra perda de dados (DLP):\n• DLP1: Aplicada a email do Microsoft Exchange Online\n• DLP2: Aplicada a sites do Microsoft SharePoint Online\n• DLP3: Aplicada a mensagens de chat e canal do Microsoft Teams\nVocê tem um formulário personalizado de informações de funcionários chamado Template1.docx e planeja criar um tipo de informações confidenciais chamado Sensitive1 usando a impressão digital de documento (document fingerprint) do Template1.docx.\nO que você deve usar para criar o Sensitive1 e em quais políticas de DLP você pode usá-lo?",
    "pares": [
      {
        "requisito": "Criar Sensitive1 usando:",
        "opcoes": [
          "PowerShell de Segurança e Conformidade",
          "O centro de administração do Exchange",
          "O portal do Microsoft Purview",
          "O centro de administração do SharePoint"
        ],
        "resposta": 2
      },
      {
        "requisito": "Usar Sensitive1 em:",
        "opcoes": [
          "Somente DLP1",
          "Somente DLP2",
          "Somente DLP1 e DLP2",
          "DLP1, DLP2 e DLP3"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "No Microsoft Purview, os tipos de informações confidenciais baseados em impressão digital de documento (Fingerprint-based SIT) são criados diretamente no portal do Microsoft Purview (em Classificação de dados > Tipos de informações confidenciais > Criar SIT baseado em impressão digital). Uma vez criado, o SIT de impressão digital fica disponível para uso em políticas de DLP no Exchange Online (DLP1), SharePoint Online (DLP2) e Microsoft Teams (DLP3).",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-document-fingerprinting",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 38
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Microsoft 365 que usa o Microsoft Teams e cria uma política de prevenção contra perda de dados (DLP) para impedir que usuários do Teams compartilhem informações confidenciais.\nVocê precisa atender aos seguintes requisitos:\n• Documentos que contenham informações confidenciais não devem ser compartilhados inadequadamente no Microsoft Teams.\n• Se um usuário tentar compartilhar informações confidenciais durante uma sessão de chat do Microsoft Teams, a mensagem deverá ser excluída imediatamente.\nQuais três locais você deve selecionar na política de DLP?",
    "opcoes": [
      "Email do Exchange",
      "Sites do SharePoint",
      "Contas do OneDrive",
      "Mensagens de chat e canal do Teams",
      "Instâncias (Dispositivos / Nuvem)",
      "Repositórios locais (On-premises repositories)",
      "Workspaces do Fabric e do Power BI"
    ],
    "respostas": [1, 2, 3],
    "explicacao": "Para proteger completamente tanto os documentos quanto as mensagens trocadas no Microsoft Teams, é necessário selecionar: \"Sites do SharePoint\" (onde ficam armazenados os documentos dos canais do Teams), \"Contas do OneDrive\" (onde ficam armazenados os documentos compartilhados em chats do Teams) e \"Mensagens de chat e canal do Teams\" (para bloquear e remover em tempo real mensagens de texto contendo informações confidenciais).",
    "link": "https://learn.microsoft.com/pt-br/purview/dlp-microsoft-teams",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você precisa receber alertas quando usuários compartilharem documentos confidenciais do Microsoft OneDrive com quaisquer usuários externos à sua empresa.\nO que você deve fazer?",
    "opcoes": [
      "No portal do Microsoft Defender, criar uma política de atividade.",
      "No portal do Microsoft Purview, iniciar uma pesquisa do eDiscovery Avançado.",
      "No centro de administração do Exchange, criar uma política de prevenção contra perda de dados (DLP).",
      "No portal do Microsoft Defender, criar uma política de arquivo (file policy)."
    ],
    "resposta": 3,
    "explicacao": "No portal do Microsoft Defender (integrado ao Microsoft Defender for Cloud Apps), uma política de arquivo (file policy) inspeciona arquivos armazenados em serviços de nuvem como o OneDrive for Business com base em filtros de nível de acesso (compartilhamento externo) e classificação de conteúdo, gerando alertas e ações de governança. Políticas de atividade monitoram eventos gerais de ação e não inspecionam propriedades de compartilhamento de arquivos confidenciais em repouso da mesma forma; o eDiscovery é investigativo e políticas de DLP não são criadas no centro de administração do Exchange para OneDrive.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/file-policy",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 40
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 e identifica os seguintes requisitos de prevenção contra perda de dados (DLP):\n• Enviar notificações aos usuários se eles tentarem enviar anexos contendo um Número de Seguro Social da UE (EU SSN) ou ID equivalente.\n• Impedir que quaisquer mensagens de email contendo números de cartão de crédito sejam enviadas para fora da organização.\n• Bloquear o compartilhamento externo de conteúdo do Microsoft OneDrive que contenha números de passaporte da UE.\n• Enviar alertas por email aos administradores sempre que ocorrer qualquer correspondência de regra.\nQual é o número mínimo de políticas de DLP e de regras de DLP que você deve criar para atender aos requisitos?",
    "pares": [
      {
        "requisito": "Políticas de DLP:",
        "opcoes": ["1", "2", "3"],
        "resposta": 1
      },
      {
        "requisito": "Regras de DLP:",
        "opcoes": ["1", "2", "3", "4"],
        "resposta": 2
      }
    ],
    "explicacao": "Em uma política de DLP do Microsoft Purview, todas as regras pertencentes à mesma política são avaliadas contra todos os locais definidos nessa política. Como os dois primeiros requisitos aplicam-se exclusivamente ao Exchange Online (emails/anexos) e o terceiro aplica-se exclusivamente ao OneDrive, são necessárias no mínimo 2 políticas de DLP (uma para Exchange Online com 2 regras e outra para OneDrive com 1 regra), totalizando 3 regras. O envio de alertas aos administradores é configurado diretamente dentro de cada uma das 3 regras.",
    "link": "https://learn.microsoft.com/pt-br/purview/dlp-create-deploy-policy",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 41
  {
    "tipo": "unica",
    "texto": "Você tem uma pasta do Microsoft OneDrive que contém os seguintes arquivos:\n• 50 arquivos .jpg\n• 300 arquivos .docx\n• 50 arquivos .txt\n• 20 arquivos .zip\nNo Microsoft Defender for Cloud Apps, você cria uma política de arquivo para aplicar automaticamente uma classificação.\nQual é o efeito de aplicar a política?",
    "opcoes": [
      "A política se aplicará somente aos arquivos .docx e .txt, e os classificará imediatamente.",
      "A política se aplicará somente aos arquivos .docx, e classificará apenas 100 arquivos por dia.",
      "A política se aplicará a todos os arquivos, mas classificará apenas 100 arquivos por dia.",
      "A política se aplicará somente aos arquivos .docx e .txt, e os classificará em até 24 horas."
    ],
    "resposta": 2,
    "explicacao": "No Microsoft Defender for Cloud Apps, as políticas de arquivo para aplicação automática de rótulos de confidencialidade abrangem os arquivos no escopo da pasta configurada, mas possuem um limite de taxa de governança de até 100 arquivos classificados por dia por política (processando lotes diários até concluir todos os itens).",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/azip-integration",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 42
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê planeja implantar o Gerenciamento de Postura de Segurança de Dados para IA do Microsoft Purview (DSPM for AI) para proteger dados da empresa que contenham Informações de Identificação Pessoal (PII) contra compartilhamento com ferramentas de IA generativa de terceiros.\nVocê precisa concluir os pré-requisitos para a implantação planejada. Quais duas soluções do Microsoft Purview você deve usar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Prevenção contra perda de dados (Data Loss Prevention)",
      "Barreiras de Informações (Information Barriers)",
      "Gerenciamento de Risco Interno (Insider Risk Management)",
      "Conformidade de Comunicação (Communication Compliance)",
      "Auditoria (Audit)"
    ],
    "respostas": [0, 3],
    "explicacao": "Para proteger e monitorar o compartilhamento de dados corporativos com informações pessoais (PII) em ferramentas de IA generativa dentro do DSPM for AI, a Prevenção contra perda de dados (Data Loss Prevention) fornece os controles para detectar e bloquear o envio de dados confidenciais para sites e aplicativos de IA, enquanto a Conformidade de Comunicação (Communication Compliance) monitora interações e comunicações de IA quanto a violações de políticas corporativas e regulatórias.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 43
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém quatro usuários (User1, User2, User3 e User4) e um arquivo chamado File1.docx com um rótulo de confidencialidade aplicado e configurado com as seguintes permissões:\n• User1: Proprietário (Owner)\n• User2: Editor\n• User3: Editor Restrito (Restricted Editor)\n• User4: Visualizador (Viewer)\nQuais usuários podem resumir o File1 usando o Microsoft 365 Copilot?",
    "opcoes": [
      "Somente User1",
      "Somente User1 e User2",
      "Somente User1, User2 e User3",
      "User1, User2, User3 e User4"
    ],
    "resposta": 1,
    "explicacao": "Para que o Microsoft 365 Copilot possa extrair e resumir o conteúdo de um arquivo criptografado por um rótulo de confidencialidade, o usuário precisa ter os direitos de uso VIEW e EXTRACT. As funções Proprietário (Owner/Co-Owner) e Editor (Co-Author) incluem o direito EXTRACT, enquanto Editor Restrito (Reviewer) e Visualizador (Viewer) não concedem EXTRACT. Portanto, apenas User1 e User2 podem resumir o File1 com o Copilot.",
    "link": "https://learn.microsoft.com/pt-br/purview/encryption-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 44
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 com o usuário User1 e três rótulos de confidencialidade publicados para ele:\n• Label1: VIEW concedido; EXTRACT não concedido; EXPORT não concedido\n• Label2: VIEW concedido; EXTRACT concedido; EXPORT não concedido\n• Label3: VIEW concedido; EXTRACT não concedido; EXPORT concedido\nOs rótulos são aplicados aos arquivos: File1 (Label1), File2 (Label2) e File3 (Label3).\nQuais arquivos o Microsoft 365 Copilot pode resumir para o User1?",
    "opcoes": [
      "Somente File2",
      "Somente File3",
      "Somente File2 e File3",
      "File1, File2 e File3"
    ],
    "resposta": 0,
    "explicacao": "O Microsoft 365 Copilot exige especificamente as permissões VIEW e EXTRACT para ler e resumir o conteúdo de documentos protegidos por rótulos de confidencialidade. Como apenas o Label2 (aplicado ao File2) concede tanto VIEW quanto EXTRACT ao User1, somente o File2 pode ser resumido pelo Copilot; ter apenas VIEW (File1) ou VIEW + EXPORT sem EXTRACT (File3) não é suficiente.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 45
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Defender for Cloud Apps.\nVocê precisa garantir o recebimento de um alerta quando um usuário carregar (fizer upload de) um documento para um serviço de armazenamento em nuvem de terceiros.\nO que você deve usar?",
    "opcoes": [
      "Uma política de risco interno",
      "Uma política de arquivo (file policy)",
      "Um rótulo de confidencialidade",
      "Uma política de atividade (activity policy)"
    ],
    "resposta": 3,
    "explicacao": "No Microsoft Defender for Cloud Apps, uma política de atividade (activity policy) monitora ações executadas pelos usuários em aplicativos de nuvem conectados em tempo real — incluindo uploads de arquivos para serviços de armazenamento de terceiros — e dispara alertas imediatamente quando a ação ocorre. Políticas de arquivo avaliam propriedades de arquivos já armazenados, e rótulos de confidencialidade não geram alertas de upload para nuvens de terceiros.",
    "link": "https://learn.microsoft.com/pt-br/defender-cloud-apps/user-activity-policies",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 46
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Purview.\nVocê está avaliando o uso de verificações personalizadas de avaliação de dados (custom data assessment scans) para identificar o possível compartilhamento excessivo (oversharing) de dados na assinatura.\nQual é o número máximo de itens que as avaliações de dados podem suportar por local?",
    "opcoes": [
      "50.000",
      "100.000",
      "200.000",
      "500.000"
    ],
    "resposta": 2,
    "explicacao": "As verificações personalizadas de avaliação de dados (data assessments) no Gerenciamento de Postura de Segurança de Dados (DSPM) do Microsoft Purview suportam o limite máximo de 200.000 itens por local (como um site do SharePoint) durante a avaliação de compartilhamento excessivo.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 47
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura Microsoft 365 E5 e planeja criar um novo tipo de informações confidenciais (SIT) no portal do Microsoft Purview copiando e modificando um SIT existente.\nO painel Tipos de informações confidenciais exibe os seguintes itens:\n• ABA Routing Number (Tipo: Entity | Publicador: Microsoft Corporation)\n• ASP.NET Machine Key (Tipo: Credential | Publicador: Microsoft Corporation)\n• Adatum document patterns (Tipo: Fingerprint | Publicador: sk230122outlook.onmicrosoft.com)\n• Adatum numbers (Tipo: Entity | Publicador: Contoso Ltd)\n• All Credential Types (Tipo: BundledCredential | Publicador: Microsoft Corporation)\n• All Full Names (Tipo: BundledEntity | Publicador: Microsoft Corporation)\nQuais são dois SITs que você pode copiar e modificar?",
    "opcoes": [
      "ABA Routing Number",
      "ASP.NET Machine Key",
      "Adatum document patterns",
      "Adatum numbers",
      "All Credential Types",
      "All Full Names"
    ],
    "respostas": [0, 3],
    "explicacao": "No portal do Microsoft Purview, é possível copiar e modificar tipos de informações confidenciais do tipo Entity — tanto integrados da Microsoft (como ABA Routing Number) quanto personalizados (como Adatum numbers). Tipos baseados em Credential, BundledCredential (All Credential Types), BundledEntity (All Full Names) e Fingerprint (Adatum document patterns) não suportam a ação de copiar para criar um novo SIT editável.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 48
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que possui um classificador de correspondência exata de dados (EDM) do Microsoft Purview chamado EDM1.\nVocê planeja criar as seguintes políticas do Microsoft Purview:\n• DLP1: Prevenção contra perda de dados (DLP)\n• Insider1: Gerenciamento de risco interno (Insider risk management)\n• Retention1: Política de retenção (Retention)\nQuais políticas podem usar o EDM1?",
    "opcoes": [
      "Somente DLP1",
      "Somente Retention1",
      "Somente DLP1 e Insider1",
      "Somente Insider1 e Retention1",
      "DLP1, Insider1 e Retention1"
    ],
    "resposta": 2,
    "explicacao": "Classificadores de correspondência exata de dados (EDM) podem ser utilizados como condições em políticas de DLP (DLP1) e em políticas de Gerenciamento de Risco Interno (Insider1) para detectar exfiltração de registros sensíveis específicos. Políticas de retenção padrão (Retention1) aplicam-se no nível do contêiner/local e não utilizam classificadores ou SITs (apenas políticas de rotulagem automática de rótulos de retenção suportam classificadores).",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-learn-about-exact-data-match-based-sits",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 49
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft 365 e cria:\n• Um rótulo de confidencialidade\n• Uma política de rotulagem automática\nVocê precisa garantir que o rótulo de confidencialidade seja aplicado a todos os dados descobertos pela política de rotulagem automática.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Executar o cmdlet Enable-TransportRule.",
      "Habilitar o gerenciamento de risco interno.",
      "Criar um classificador treinável.",
      "Executar a política em modo de simulação."
    ],
    "resposta": 3,
    "explicacao": "Antes de ativar uma política de rotulagem automática de rótulos de confidencialidade no Microsoft Purview, é obrigatório executá-la primeiro em modo de simulação. Isso permite validar se as regras estão identificando corretamente o conteúdo desejado e revisar possíveis falsos positivos antes de aplicar o rótulo em produção.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-sensitivity-label-automatically",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 50
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 habilitada para oferecer suporte a classificadores treináveis e planeja criar um classificador treinável personalizado baseado em um modelo de formulário organizacional.\nVocê precisa identificar qual função de controle de acesso baseado em função (RBAC) é necessária para criar o classificador treinável (usando o princípio do privilégio mínimo) e onde armazenar o conteúdo semente (seed content).\nO que você deve identificar?",
    "pares": [
      {
        "requisito": "Função RBAC:",
        "opcoes": [
          "Administrador de Conformidade (Compliance Administrator)",
          "Administrador Global (Global Administrator)",
          "Administrador de Segurança (Security Administrator)",
          "Operador de Segurança (Security Operator)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Onde armazenar o conteúdo semente (seed content):",
        "opcoes": [
          "Um contêiner de Armazenamento de Blobs do Azure",
          "Uma pasta no Microsoft OneDrive",
          "Uma pasta pública do Microsoft Exchange Online",
          "Uma pasta do Microsoft SharePoint Online"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Uma vez que o locatário já está habilitado (opt-in) para classificadores treináveis, a função Administrador de Conformidade (Compliance Administrator) atende ao princípio do privilégio mínimo para criar e treinar classificadores personalizados. Os arquivos de exemplo positivo (conteúdo semente) e de teste devem ser armazenados em uma pasta dedicada no Microsoft SharePoint Online para ingestão pelo Microsoft Purview.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Teams e planeja implementar rótulos de confidencialidade.\nVocê precisa garantir que seja possível visualizar e aplicar rótulos de confidencialidade a novos sites do Microsoft Teams.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Executar o cmdlet Set-SPOSite.",
      "Criar um novo rótulo de confidencialidade com escopo para Grupos e sites.",
      "Configurar a propriedade EnableMIPLabels no Microsoft Entra ID.",
      "Executar o cmdlet Execute-AzureAdLabelSync."
    ],
    "resposta": 2,
    "explicacao": "Antes de criar rótulos com escopo para Grupos e sites ou aplicá-los a novas equipes do Microsoft Teams e sites do SharePoint, é necessário primeiro habilitar o suporte a rótulos de confidencialidade para contêineres definindo a configuração `EnableMIPLabels` como `True` nas configurações de grupo do Microsoft Entra ID. Somente depois disso sincronizam-se os rótulos (`Execute-AzureAdLabelSync`) e configuram-se as opções de Grupos e sites.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels-teams-groups-sites",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 52
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém:\n• Grupos: Group1 (Grupo do Microsoft 365, Group1@contoso.com) e Dist1 (Grupo de distribuição, Dist1@contoso.com)\n• Usuários: User1 (membro de Group1), User2 (membro de Dist1) e User3 (nenhum grupo)\nVocê cria as seguintes regras de fluxo de mensagens no Exchange Online:\n• Rule1: Aplicar se o destinatário for membro de group1@contoso.com -> Aplicar Criptografia de Mensagens do Office 365 e proteção de direitos\n• Rule2: Aplicar se o remetente for dist1@contoso.com -> Aplicar Criptografia de Mensagens do Office 365 e proteção de direitos\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Se User2 enviar uma mensagem de email para User3, a mensagem será criptografada automaticamente.",
      "Se User2 enviar uma mensagem de email para User1, a mensagem será criptografada automaticamente.",
      "Se User3 enviar uma mensagem de email para Group1, a mensagem entregue a User1 será criptografada automaticamente."
    ],
    "respostas": [false, true, false],
    "explicacao": "Primeira afirmação (Não): a Rule2 verifica se o remetente É `dist1@contoso.com` (e não \"é membro de dist1@contoso.com\"). Como User2 envia em seu próprio nome para User3, nenhuma regra corresponde. Segunda afirmação (Sim): quando User2 envia para User1, o destinatário (User1) é membro de Group1, acionando a Rule1 e criptografando a mensagem. Terceira afirmação (Não): quando User3 envia diretamente para o endereço do Grupo do Microsoft 365 (`Group1@contoso.com`), o destinatário avaliado pela regra de transporte é o próprio grupo (que não é expandido para membros individuais antes da regra), não correspondendo à condição da Rule1.",
    "link": "https://learn.microsoft.com/pt-br/exchange/security-and-compliance/mail-flow-rules/conditions-and-exceptions",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que possui um rótulo de confidencialidade chamado Sensitivity1.\nVocê planeja criar uma política de rotulagem automática que aplicará o Sensitivity1 às caixas de correio do Microsoft Exchange Online.\nEm 1º de fevereiro, você cria a política de rotulagem automática e habilita o modo de simulação usando as configurações padrão. Nenhuma modificação é feita na política enquanto ela está em modo de simulação.\nQuando a política será ativada pela primeira vez?",
    "opcoes": [
      "2 de fevereiro",
      "6 de fevereiro",
      "15 de fevereiro",
      "Nunca"
    ],
    "resposta": 3,
    "explicacao": "Uma política de rotulagem automática configurada em modo de simulação no Microsoft Purview nunca é ativada automaticamente com o passar dos dias. Ela permanece em simulação indefinidamente até que um administrador revise os resultados e clique manualmente para ativar a política.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-sensitivity-label-automatically",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 54
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nVocê precisa garantir que qualquer mensagem ou documento que contenha um número de cartão de crédito seja excluído automaticamente 12 meses após ter sido criado. A solução deve minimizar o esforço administrativo.\nQuais dois componentes você deve criar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Uma política de rotulagem automática para um rótulo de confidencialidade",
      "Um rótulo de confidencialidade",
      "Uma política de rotulagem automática para um rótulo de retenção",
      "Um rótulo de retenção",
      "Um tipo de informações confidenciais (SIT)"
    ],
    "respostas": [2, 3],
    "explicacao": "Para excluir automaticamente conteúdo 12 meses após a criação com base na presença de números de cartão de crédito, você deve criar um rótulo de retenção (configurado para excluir após 12 meses da criação) e uma política de rotulagem automática para esse rótulo de retenção usando o tipo de informações confidenciais integrado de Número de Cartão de Crédito (dispensando a criação de um novo SIT). Rótulos de confidencialidade não gerenciam retenção nem exclusão automática.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-retention-labels-automatically",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 55
  {
    "tipo": "dragdrop",
    "texto": "Cenário Prático (Simulação):\nVocê precisa fornecer aos usuários a capacidade de classificar manualmente arquivos que contenham informações de produto armazenados em sites do SharePoint Online, atendendo aos seguintes requisitos:\n• Os usuários devem poder aplicar a classificação Product1 aos arquivos.\n• Qualquer usuário autenticado deve poder abrir arquivos classificados como Product1.\n• Arquivos classificados como Product1 devem ser criptografados.\nOrdene as quatro etapas corretas para concluir a configuração no portal do Microsoft Purview.",
    "itens": [
      { "label": "Acessar Proteção de informações > Rótulos e selecionar ou criar o rótulo Product1." },
      { "label": "Definir o escopo para Itens (Arquivos) e selecionar Controlar acesso (criptografia)." },
      { "label": "Em Atribuir permissões, selecionar \"Quaisquer usuários autenticados\" com a permissão Visualizador (View)." },
      { "label": "Salvar o rótulo Product1 e garantir sua publicação em uma política de rótulos." },
      { "label": "Habilitar a Criptografia de Chave Dupla (DKE) e desativar o controle de acesso." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Acessar Proteção de informações > Rótulos e selecionar ou criar o rótulo Product1."],
      "2": ["Definir o escopo para Itens (Arquivos) e selecionar Controlar acesso (criptografia)."],
      "3": ["Em Atribuir permissões, selecionar \"Quaisquer usuários autenticados\" com a permissão Visualizador (View)."],
      "4": ["Salvar o rótulo Product1 e garantir sua publicação em uma política de rótulos."]
    },
    "explicacao": "Para permitir que os usuários classifiquem manualmente arquivos do SharePoint com o rótulo criptografado Product1 acessível por qualquer usuário autenticado, deve-se: (1) abrir ou criar o rótulo Product1 em Proteção de informações > Rótulos no Microsoft Purview; (2) configurar o escopo para Arquivos e habilitar o Controle de acesso (criptografia); (3) atribuir a permissão de visualização (View) a \"Quaisquer usuários autenticados\"; e (4) salvar e publicar o rótulo para os usuários.",
    "link": "https://learn.microsoft.com/pt-br/purview/encryption-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 56
  {
    "tipo": "dragdrop",
    "texto": "Cenário Prático (Simulação):\nVocê descobre que todos os usuários podem aplicar o rótulo de confidencialidade \"Confidential - Finance\".\nVocê precisa garantir que o rótulo \"Confidential - Finance\" esteja disponível apenas para os membros do grupo Leadership.\nOrdene as quatro etapas corretas para atender a esse requisito no portal do Microsoft Purview.",
    "itens": [
      { "label": "Acessar Proteção de informações > Políticas de rótulo (Label policies)." },
      { "label": "Editar a política global existente para remover o rótulo \"Confidential - Finance\"." },
      { "label": "Criar uma nova política de rótulo (ou editar uma dedicada) incluindo o rótulo \"Confidential - Finance\"." },
      { "label": "Publicar essa política exclusivamente para o grupo Leadership e salvar as alterações." },
      { "label": "Excluir o rótulo \"Confidential - Finance\" em Proteção de informações > Rótulos." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Acessar Proteção de informações > Políticas de rótulo (Label policies)."],
      "2": ["Editar a política global existente para remover o rótulo \"Confidential - Finance\"."],
      "3": ["Criar uma nova política de rótulo (ou editar uma dedicada) incluindo o rótulo \"Confidential - Finance\"."],
      "4": ["Publicar essa política exclusivamente para o grupo Leadership e salvar as alterações."]
    },
    "explicacao": "A disponibilidade de um rótulo de confidencialidade para aplicação pelos usuários é controlada exclusivamente pelas Políticas de rótulo (Label policies) no portal do Microsoft Purview. É necessário remover o rótulo \"Confidential - Finance\" da política publicada para todos os usuários e publicá-lo em uma política direcionada apenas ao grupo Leadership.",
    "link": "https://learn.microsoft.com/pt-br/purview/create-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 57
  {
    "tipo": "dragdrop",
    "texto": "Cenário Prático (Simulação):\nVocê planeja aplicar automaticamente uma marca d'água aos documentos de um projeto chamado Falcon.\nVocê precisa criar um rótulo de confidencialidade que adicione a marca d'água \"Project Falcon\" na cor vermelha, fonte tamanho 12, disposta diagonalmente nos documentos.\nOrdene as quatro etapas corretas para criar esse rótulo no portal do Microsoft Purview.",
    "itens": [
      { "label": "Acessar Proteção de informações > Rótulos e selecionar \"Criar um rótulo\"." },
      { "label": "Definir o nome do rótulo e selecionar o escopo Itens > Arquivos." },
      { "label": "Habilitar \"Aplicar marcação de conteúdo\" e marcar a opção \"Adicionar marca d'água\"." },
      { "label": "Inserir o texto \"Project Falcon\", definir tamanho 12, cor vermelha, layout diagonal e concluir o assistente." },
      { "label": "Selecionar apenas o escopo \"Grupos e sites\" e habilitar o bloqueio de preservação." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Acessar Proteção de informações > Rótulos e selecionar \"Criar um rótulo\"."],
      "2": ["Definir o nome do rótulo e selecionar o escopo Itens > Arquivos."],
      "3": ["Habilitar \"Aplicar marcação de conteúdo\" e marcar a opção \"Adicionar marca d'água\"."],
      "4": ["Inserir o texto \"Project Falcon\", definir tamanho 12, cor vermelha, layout diagonal e concluir o assistente."]
    },
    "explicacao": "Marcas d'água são configuradas na etapa \"Aplicar marcação de conteúdo\" de um rótulo de confidencialidade cujo escopo inclui Itens > Arquivos (marcas d'água não se aplicam a emails nem apenas a contêineres). Ao configurar o texto \"Project Falcon\", fonte tamanho 12, cor vermelha e layout diagonal e concluir o assistente, o rótulo fica pronto para uso em uma política de rotulagem automática.",
    "link": "https://learn.microsoft.com/pt-br/purview/create-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 58
  {
    "tipo": "dragdrop",
    "texto": "Cenário Prático (Simulação):\nVocê planeja criar uma política de prevenção contra perda de dados (DLP) que será aplicada a conteúdo que contenha as seguintes palavras-chave: Tailspin, Litware e Falcon.\nVocê precisa criar uma lista de palavras-chave que possa ser usada na política de DLP.\nOrdene as quatro etapas corretas no portal do Microsoft Purview.",
    "itens": [
      { "label": "Acessar Classificação de dados > Classificadores > Tipos de informações confidenciais." },
      { "label": "Selecionar \"Criar tipo de informações confidenciais\" e informar um nome e uma descrição." },
      { "label": "Criar um padrão adicionando um elemento primário do tipo Lista de palavras-chave com Tailspin, Litware e Falcon." },
      { "label": "Revisar as configurações e selecionar Criar para salvar o novo SIT para uso na política de DLP." },
      { "label": "Criar um classificador treinável e enviar 50 amostras negativas em uma pasta pública do Exchange." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Acessar Classificação de dados > Classificadores > Tipos de informações confidenciais."],
      "2": ["Selecionar \"Criar tipo de informações confidenciais\" e informar um nome e uma descrição."],
      "3": ["Criar um padrão adicionando um elemento primário do tipo Lista de palavras-chave com Tailspin, Litware e Falcon."],
      "4": ["Revisar as configurações e selecionar Criar para salvar o novo SIT para uso na política de DLP."]
    },
    "explicacao": "Para detectar um conjunto pequeno e definido de termos (Tailspin, Litware, Falcon) em políticas de DLP, cria-se um tipo de informações confidenciais (SIT) personalizado no portal do Microsoft Purview usando uma Lista de palavras-chave (Keyword list) como elemento primário do padrão. Após salvo, esse SIT fica disponível como condição em políticas de DLP.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 59
  {
    "tipo": "multipla",
    "texto": "Você tem uma assinatura Microsoft 365 E5 e implanta o Gerenciamento de Postura de Segurança de Dados para IA do Microsoft Purview (DSPM for AI).\nVocê precisa editar as políticas padrão criadas como parte da implantação.\nQuais duas soluções do Microsoft Purview você deve usar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Gerenciamento de Risco Interno (Insider Risk Management)",
      "Proteção de Informações (Information Protection)",
      "Gerenciador de Conformidade (Compliance Manager)",
      "DSPM para IA (DSPM for AI)",
      "Barreiras de Informações (Information Barriers)",
      "Gerenciamento do Ciclo de Vida de Dados (Data Lifecycle Management)",
      "Prevenção contra perda de dados (Data Loss Prevention)"
    ],
    "respostas": [0, 6],
    "explicacao": "As políticas padrão de um clique implantadas pelo DSPM for AI (para detectar uso arriscado de IA e impedir o envio de informações confidenciais a sites de IA) são criadas dentro das soluções Gerenciamento de Risco Interno (Insider Risk Management) e Prevenção contra perda de dados (Data Loss Prevention). Para personalizar ou editar essas políticas após criadas, o administrador deve abri-las nessas respectivas soluções do portal do Microsoft Purview.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 60
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém três usuários (User1, User2 e User3) e um arquivo chamado File1.docx.\nVocê cria um rótulo de confidencialidade chamado Label1 configurado com:\n• User1: Coautor (Co-Author)\n• User2: Revisor (Review)\n• User3: Visualizador (Viewer)\n• Usar marca d'água dinâmica: Desmarcado\n• Usar Criptografia de Chave Dupla (Use Double Key Encryption): Marcado\nVocê aplica o Label1 ao File1. Para quais usuários o Microsoft 365 Copilot pode resumir o File1?",
    "opcoes": [
      "Nenhum usuário",
      "Somente User1",
      "Somente User1 e User2",
      "User1, User2 e User3"
    ],
    "resposta": 0,
    "explicacao": "A Criptografia de Chave Dupla (Double Key Encryption — DKE) protege o arquivo usando duas chaves, sendo uma controlada exclusivamente pelo cliente fora da nuvem da Microsoft. Por design, serviços do Microsoft 365 — incluindo o Microsoft 365 Copilot — não conseguem descriptografar nem processar arquivos protegidos por DKE, independentemente do nível de permissão atribuído ao usuário. Assim, nenhum usuário pode usar o Copilot para resumir o File1.",
    "link": "https://learn.microsoft.com/pt-br/purview/double-key-encryption",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 61
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém quatro usuários (User1, User2, User3 e User4) e um arquivo chamado File1.docx.\nAo File1, você aplica um rótulo de confidencialidade (sem DKE) com as seguintes permissões:\n• User1: Coproprietário (Co-Owner)\n• User2: Coautor (Co-Author)\n• User3: Revisor (Reviewer)\n• User4: Visualizador (Viewer)\nSelecione a opção que completa corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "O Microsoft 365 Copilot pode resumir o File1 para:",
        "opcoes": [
          "Somente User1",
          "Somente User1 e User2",
          "Somente User1, User2 e User3",
          "User1, User2, User3 e User4"
        ],
        "resposta": 1
      },
      {
        "requisito": "O Microsoft 365 Copilot pode referenciar o File1 usando um link para:",
        "opcoes": [
          "Somente User1",
          "Somente User1 e User2",
          "Somente User1, User2 e User3",
          "User1, User2, User3 e User4"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Para resumir o conteúdo de um arquivo criptografado, o Copilot exige o direito EXTRACT além de VIEW, presente apenas nas funções Coproprietário (User1) e Coautor (User2). Entretanto, como todos os quatro usuários possuem pelo menos permissão de visualização (VIEW) sobre o arquivo no Microsoft 365, o Copilot pode exibir uma referência/link para o File1 nas respostas para User1, User2, User3 e User4.",
    "link": "https://learn.microsoft.com/pt-br/purview/ai-microsoft-purview",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 62
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que usa o Microsoft Purview Audit (Premium) com a licença complementar de Retenção de Log de Auditoria de 10 Anos.\nA assinatura contém as seguintes políticas de retenção de auditoria (todas para User1 e tipo de registro SharePoint):\n• RP1 — Atividades: Created site collection | Duração: 1 Ano | Prioridade: 30\n• RP2 — Atividades: Nenhuma (todas) | Duração: 3 Anos | Prioridade: 20\n• RP3 — Atividades: Created site collection | Duração: 3 Anos | Prioridade: 40\n• RP4 — Atividades: Renamed site | Duração: 6 Meses | Prioridade: 10\nNo centro de administração do SharePoint Online, User1 executa as ações:\n• Action1: Arquiva um site (Archives a site)\n• Action2: Cria um conjunto de sites (Creates a site collection)\n• Action3: Renomeia um site (Renames a site)\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Action1 será retida por um ano.",
      "Action2 será retida por três anos.",
      "Action3 será retida por seis meses."
    ],
    "respostas": [false, true, true],
    "explicacao": "Nas políticas de retenção de auditoria do Microsoft Purview, um número de prioridade menor indica prioridade MAIOR (10 > 20 > 30 > 40), e políticas personalizadas prevalecem sobre a política padrão de 1 ano do E5. Para Action1 (Arquivar site), aplica-se a RP2 (todas as atividades do SharePoint, prioridade 20 -> 3 anos), logo não é retida por 1 ano (Não). Para Action2 (Criar conjunto de sites), correspondem RP2 (prioridade 20, 3 anos), RP1 (prioridade 30, 1 ano) e RP3 (prioridade 40, 3 anos); vence a RP2 de maior prioridade, retendo por 3 anos (Sim). Para Action3 (Renomear site), correspondem RP4 (prioridade 10, 6 meses) e RP2 (prioridade 20, 3 anos); vence a RP4 (prioridade 10), retendo por 6 meses (Sim).",
    "link": "https://learn.microsoft.com/pt-br/purview/audit-log-retention-policies",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 63
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 que contém dois dispositivos Windows chamados Device1 e Device2. O Device1 tem o navegador padrão definido como Microsoft Edge e o Device2 tem o navegador padrão definido como Google Chrome.\nVocê precisa garantir que o Gerenciamento de Risco Interno do Microsoft Purview possa coletar sinais quando um usuário copiar arquivos para um dispositivo USB usando o navegador padrão.\nO que você deve implantar em cada dispositivo?",
    "pares": [
      {
        "requisito": "Device1 (Microsoft Edge):",
        "opcoes": [
          "A extensão do Microsoft Purview (Microsoft Purview extension)",
          "A extensão Proteção do Navegador do Microsoft Defender",
          "O cliente de Proteção de Informações do Microsoft Purview"
        ],
        "resposta": 2
      },
      {
        "requisito": "Device2 (Google Chrome):",
        "opcoes": [
          "A extensão do Microsoft Purview (Microsoft Purview extension)",
          "A extensão Proteção do Navegador do Microsoft Defender",
          "O cliente de Proteção de Informações do Microsoft Purview"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No Google Chrome (Device2), é obrigatório implantar a extensão do Microsoft Purview (Microsoft Purview extension) para que a DLP de ponto de extremidade e o Gerenciamento de Risco Interno coletem sinais de atividades no navegador. Já o Microsoft Edge (Device1) oferece suporte nativo sem exigir a extensão do navegador (entre as opções disponíveis na questão, seleciona-se o cliente do Microsoft Purview no sistema operacional, enquanto no Chrome a extensão específica do Microsoft Purview é indispensável).",
    "link": "https://learn.microsoft.com/pt-br/purview/endpoint-dlp-getting-started",
    "dominio": "Gerenciar riscos, alertas e atividades",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 64
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário Microsoft 365 E5 com os seguintes rótulos de confidencialidade em ordem crescente:\n• Public (Ordem: 0 - mais baixo)\n• General (Ordem: 1)\n• Confidential (Ordem: 2)\n• Confidential/Internal (Ordem: 3)\n• Confidential/External (Ordem: 4 - mais alto; configurado para criptografar arquivos e emails)\nTodos esses rótulos são publicados para todos os usuários por meio da política Sensitivity Policy1, configurada com: \"Os usuários devem fornecer justificativa para remover um rótulo ou reduzir sua classificação\".\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O rótulo de confidencialidade Internal herda todas as configurações do rótulo Confidential.",
      "Os usuários devem fornecer justificativa se alterarem o rótulo de um conteúdo de Confidential/Internal para Confidential/External.",
      "O conteúdo que tiver o rótulo Confidential/External aplicado manterá as configurações de criptografia se o rótulo de confidencialidade for removido da política de rótulo."
    ],
    "respostas": [false, false, true],
    "explicacao": "Primeira afirmação (Não): no Microsoft Purview, sub-rótulos (como Confidential/Internal) não herdam automaticamente configurações do rótulo pai (Confidential); o rótulo pai atua apenas como agrupamento lógico. Segunda afirmação (Não): alterar de Confidential/Internal (ordem 3) para Confidential/External (ordem 4) significa ELEVAR a classificação, e não reduzi-la, portanto não exige justificativa. Terceira afirmação (Sim): a criptografia aplicada a um documento ou email é persistente e permanece no arquivo mesmo que o rótulo seja posteriormente removido da política de publicação.",
    "link": "https://learn.microsoft.com/pt-br/purview/create-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 65
  {
    "tipo": "comboboxs",
    "texto": "Você tem um site do Microsoft SharePoint Online chamado Site1 e um rótulo de confidencialidade chamado Sensitivity1 que adiciona uma marca d'água e um cabeçalho ao conteúdo.\nVocê cria uma política para aplicar automaticamente o Sensitivity1 a emails no Microsoft Exchange Online e a documentos no Site1.\nComo o Sensitivity1 marcará os emails correspondentes e os documentos do Site1?",
    "pares": [
      {
        "requisito": "Email do Exchange Online:",
        "opcoes": [
          "Somente um cabeçalho",
          "Somente uma marca d'água",
          "Uma marca d'água e um cabeçalho"
        ],
        "resposta": 0
      },
      {
        "requisito": "Documentos do Site1:",
        "opcoes": [
          "Somente um cabeçalho",
          "Somente uma marca d'água",
          "Uma marca d'água e um cabeçalho"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Os rótulos de confidencialidade do Microsoft Purview aplicam cabeçalhos e rodapés a mensagens de email do Exchange Online, mas NÃO oferecem suporte a marcas d'água em emails; assim, os emails receberão apenas o cabeçalho. Já documentos do Office armazenados no SharePoint Online (Site1) suportam ambos os recursos, recebendo tanto a marca d'água quanto o cabeçalho.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 66
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5.\nNo Microsoft Exchange Online, há uma regra de fluxo de mensagens chamada \"Protect with OMEv2\" (Status: Habilitado, Modo: Impor) configurada para aplicar o modelo RMS \"Não Encaminhar\" (Do Not Forward) sempre que uma mensagem for enviada para \"Fora da organização\" e incluir \"[Encrypt]\" no assunto.\nSelecione a opção que completa corretamente cada afirmação com base nessa configuração.",
    "pares": [
      {
        "requisito": "Destinatários que usam Gmail:",
        "opcoes": [
          "devem entrar no portal do Office 365 Message Encryption (OME) para ler as mensagens",
          "não conseguirão ler as mensagens",
          "terão as mensagens descriptografadas automaticamente"
        ],
        "resposta": 0
      },
      {
        "requisito": "Destinatários de uma assinatura externa do Microsoft 365:",
        "opcoes": [
          "devem entrar no portal do Office 365 Message Encryption (OME) para ler as mensagens",
          "não conseguirão ler as mensagens",
          "terão as mensagens descriptografadas automaticamente"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Destinatários que utilizam provedores como o Gmail recebem um link para acessar o portal do Office 365 Message Encryption (Microsoft Purview Message Encryption), onde autenticam-se (por conta Google federada ou código de uso único) para ler a mensagem. Já destinatários de outras assinaturas do Microsoft 365 que usam clientes Outlook compatíveis têm a mensagem descriptografada automaticamente (experiência inline nativa).",
    "link": "https://learn.microsoft.com/pt-br/purview/ome",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 67
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Microsoft 365, cria um novo classificador treinável e precisa treiná-lo.\nQual origem você pode usar para treinar o classificador?",
    "opcoes": [
      "Um site local (on-premises) do Microsoft SharePoint Server",
      "Um compartilhamento de Arquivos do Azure (Azure Files)",
      "Um site do Microsoft SharePoint Online",
      "Um compartilhamento de arquivos NFS"
    ],
    "resposta": 2,
    "explicacao": "Os classificadores treináveis personalizados do Microsoft Purview requerem que os conjuntos de conteúdo semente (exemplos positivos) e de teste sejam armazenados em uma pasta de um site do Microsoft SharePoint Online. Repositórios locais (SharePoint Server, NFS) e compartilhamentos do Azure Files não são suportados como origem de treinamento.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 68
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém o rótulo de confidencialidade \"Contoso Confidential\", publicado para todos os usuários e configurado com:\n• Escopo: Arquivos e outros ativos de dados, Email\n• Marcação de conteúdo: Rodapé \"Contoso Confidential Internal use only\"\n• Rotulagem automática para arquivos e emails: Nenhuma (None)\n• Controle de acesso: Atribuir permissões agora; Expiração de acesso: Nunca; Permitir acesso offline: Somente por um número de dias (7 dias); Usuários e grupos: AuthenticatedUsers (Co-Author)\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Se uma conta de usuário for desabilitada, o usuário será impedido imediatamente de abrir um arquivo protegido por Contoso Confidential.",
      "Usuários convidados poderão abrir documentos protegidos por Contoso Confidential.",
      "Contoso Confidential será aplicado automaticamente aos arquivos armazenados no Microsoft SharePoint Online."
    ],
    "respostas": [false, true, false],
    "explicacao": "Primeira afirmação (Não): como a opção \"Permitir acesso offline\" está definida para 7 dias, um usuário que já abriu o arquivo poderá continuar acessando-o em cache por até 7 dias mesmo após a conta ser desabilitada, não havendo bloqueio imediato. Segunda afirmação (Sim): a permissão Co-Author foi atribuída a `AuthenticatedUsers` (Quaisquer usuários autenticados), o que inclui usuários convidados autenticados no locatário. Terceira afirmação (Não): a configuração de rotulagem automática para arquivos e emails está definida como \"Nenhuma (None)\", logo o rótulo não será aplicado automaticamente no SharePoint Online.",
    "link": "https://learn.microsoft.com/pt-br/purview/encryption-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 69
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura Microsoft 365 E5 e um modelo de marca personalizada da Criptografia Avançada de Mensagens do Microsoft Purview chamado OME1.\nVocê precisa criar uma regra de fluxo de mensagens do Microsoft Exchange Online para aplicar o OME1 a emails.\nComo você deve configurar a regra?",
    "pares": [
      {
        "requisito": "Aplicar esta regra se (alvo):",
        "opcoes": [
          "As propriedades da mensagem (The message properties)",
          "Um cabeçalho da mensagem (A message header)",
          "O destinatário (The recipient)",
          "O remetente (The sender)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Aplicar esta regra se (condição):",
        "opcoes": [
          "Contém qualquer um destes tipos de informações confidenciais",
          "Tem propriedades específicas incluindo qualquer uma destas palavras",
          "Inclui a classificação",
          "Inclui o nível de importância",
          "É externo/interno (Is external/internal)"
        ],
        "resposta": 4
      },
      {
        "requisito": "Para aplicar a marca personalizada às mensagens OME1 (ação):",
        "opcoes": [
          "Aplicar um aviso de isenção de responsabilidade à mensagem.",
          "Modificar as propriedades da mensagem.",
          "Modificar a segurança da mensagem.",
          "Redirecionar a mensagem."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No centro de administração do Exchange, para aplicar um modelo de marca personalizada do Microsoft Purview Advanced Message Encryption (OME1) a mensagens enviadas externamente, define-se a condição \"O destinatário\" > \"É externo/interno\" (Fora da organização) e, na seção de ações, seleciona-se \"Modificar a segurança da mensagem\" (Modify the message security) > \"Aplicar a Criptografia de Mensagens do Office 365 e proteção de direitos\", escolhendo o modelo OME1.",
    "link": "https://learn.microsoft.com/pt-br/purview/define-mail-flow-rules-to-encrypt-email",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 70
  {
    "tipo": "unica",
    "texto": "Você possui uma classificação baseada em um classificador treinável e está insatisfeito com os resultados obtidos.\nVocê precisa retreinar o classificador.\nO que você deve usar no portal do Microsoft Purview?",
    "opcoes": [
      "Gerenciador de conteúdo em Classificação de dados (Content explorer from Data classification)",
      "Rótulos em Proteção de informações",
      "Rótulos em Governança de informações",
      "Pesquisa de conteúdo (Content search)"
    ],
    "resposta": 0,
    "explicacao": "Para retreinar um classificador treinável e aprimorar sua taxa de acertos no Microsoft Purview, utiliza-se o Gerenciador de conteúdo (Content explorer) dentro de Classificação de dados, onde é possível revisar os itens detectados e marcar correspondências corretas ou falsos positivos para retroalimentar o modelo.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 71
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Microsoft 365 que já aderiu (opt-in) aos classificadores treináveis.\nVocê precisa garantir que um usuário chamado User1 possa criar classificadores treináveis personalizados usando o princípio do privilégio mínimo.\nQual função você deve atribuir ao User1?",
    "opcoes": [
      "Administrador de Segurança (Security Administrator)",
      "Administrador de Conformidade (Compliance Administrator)",
      "Administrador Global (Global Administrator)",
      "Operador de Segurança (Security Operator)"
    ],
    "resposta": 1,
    "explicacao": "Depois que o locatário já concluiu a adesão (opt-in) para classificadores treináveis, a função Administrador de Conformidade (Compliance Administrator) concede as permissões necessárias para criar, treinar e publicar classificadores treináveis personalizados no portal do Microsoft Purview sem conceder os privilégios excessivos de Administrador Global.",
    "link": "https://learn.microsoft.com/pt-br/purview/trainable-classifiers-get-started-with",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 72
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura Microsoft 365 E5, cria um rótulo de confidencialidade chamado Label1 e o publica para todos os usuários e grupos.\nVocê possui os seguintes arquivos em um site do SharePoint Online:\n• File1.doc\n• File2.docx\n• File3.xlsx\n• File4.txt\nVocê precisa identificar quais arquivos podem receber o Label1 nativamente no SharePoint Online. Quais arquivos você deve identificar?",
    "opcoes": [
      "Somente File2.docx",
      "Somente File2.docx e File3.xlsx",
      "Somente File1.doc, File2.docx e File3.xlsx",
      "File1.doc, File2.docx, File3.xlsx e File4.txt"
    ],
    "resposta": 1,
    "explicacao": "Os rótulos de confidencialidade nativos do Microsoft 365 no SharePoint Online e no OneDrive oferecem suporte apenas aos formatos modernos do Office baseados em OpenXML (.docx, .xlsx e .pptx) e PDF (quando habilitado). Formatos legados (.doc) e arquivos de texto simples (.txt) não são suportados nativamente para rotulagem integrada no SharePoint Online.",
    "link": "https://learn.microsoft.com/pt-br/purview/sensitivity-labels-sharepoint-onedrive-files",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 73
  {
    "tipo": "unica",
    "texto": "Você precisa testar os recursos da Criptografia Avançada de Mensagens do Microsoft Purview (Advanced Message Encryption) para sua empresa. O teste deve verificar:\n• Os nomes dos modelos padrão adquiridos\n• O status de verificação de criptografia e descriptografia\nQual cmdlet do PowerShell você deve executar?",
    "opcoes": [
      "Test-OAuthConnectivity",
      "Test-ClientAccessRule",
      "Test-IRMConfiguration",
      "Test-Mailflow"
    ],
    "resposta": 2,
    "explicacao": "O cmdlet `Test-IRMConfiguration` no Exchange Online PowerShell valida toda a configuração do Gerenciamento de Direitos de Informação (IRM) subjacente ao Microsoft Purview Message Encryption, verificando a aquisição dos modelos padrão do RMS e testando se os processos de criptografia e descriptografia estão operando corretamente.",
    "link": "https://learn.microsoft.com/pt-br/powershell/module/exchange/test-irmconfiguration",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 74
  {
    "tipo": "unica",
    "texto": "Ao final de um projeto, você carrega os documentos do projeto em uma biblioteca do Microsoft SharePoint Online que contém muitos arquivos. Veja uma amostra dos nomes dos arquivos do projeto:\n• aei_AA989.docx\n• bci_WS098.docx\n• cei_DF112.docx\n• ebc_QQ454.docx\n• ecc_BB565.docx\nTodos os documentos que usam esse formato devem ser rotulados como \"Project Documents\". Você precisa criar uma política de aplicação automática de rótulo de retenção.\nO que você deve usar para identificar os arquivos?",
    "opcoes": [
      "Um rótulo de retenção",
      "Um classificador treinável",
      "Um tipo de informações confidenciais (sensitive info type)"
    ],
    "resposta": 2,
    "explicacao": "Entre as opções fornecidas, um tipo de informações confidenciais (SIT) personalizado com expressão regular (como `[a-z]{3}_[A-Z]{2}\\d{3}`) é o recurso adequado para detectar padrões alfanuméricos estruturados e utilizá-los como condição em uma política de aplicação automática de rótulo de retenção. Rótulos de retenção apenas definem o ciclo de vida, e classificadores treináveis destinam-se a conteúdo semântico não estruturado.",
    "link": "https://learn.microsoft.com/pt-br/purview/apply-retention-labels-automatically",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 75
  {
    "tipo": "dragdrop",
    "texto": "Você tem um locatário do Microsoft 365.\nUm novo requisito regulatório determina que todos os documentos que contenham uma ID de patente sejam rotulados, retidos por 10 anos e, em seguida, excluídos. A política usada para aplicar as configurações de retenção nunca deve poder ser desabilitada ou excluída por ninguém.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Adicionar um bloqueio de gerenciamento (management lock)." },
      { "label": "Criar um rótulo de retenção." },
      { "label": "Criar uma política de retenção." },
      { "label": "Criar uma política de rótulo de retenção." },
      { "label": "Adicionar um bloqueio de preservação (preservation lock)." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Criar um rótulo de retenção."],
      "2": ["Criar uma política de rótulo de retenção."],
      "3": ["Adicionar um bloqueio de preservação (preservation lock)."]
    },
    "explicacao": "Primeiro, cria-se um rótulo de retenção configurado para reter por 10 anos e excluir ao final do período. Em segundo lugar, cria-se uma política de rótulo de retenção (ou política de rotulagem automática de retenção) para publicar/aplicar esse rótulo aos locais desejados. Por fim, aplica-se um bloqueio de preservação (Preservation Lock) à política, tornando-a imutável de modo que ninguém — nem mesmo um Administrador Global — possa desabilitá-la, excluí-la ou encurtar o período de retenção.",
    "link": "https://learn.microsoft.com/pt-br/purview/preservation-lock",
    "dominio": "Implementar a prevenção contra perda de dados e a retenção",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 76
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft 365.\nVocê precisa criar um novo tipo de informações confidenciais (SIT) para itens que contenham:\n• Um número de identificação de funcionário composto pela data de contratação seguida por um número de três dígitos.\n• As palavras \"Employee\", \"ID\" ou \"Identification\" dentro de 300 caracteres do número de identificação do funcionário.\nO que você deve usar para os elementos primário e secundário?",
    "pares": [
      {
        "requisito": "Elemento primário:",
        "opcoes": [
          "Funções (Functions)",
          "Uma lista de palavras-chave (A keyword list)",
          "Uma expressão regular (A regular expression)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Elemento secundário:",
        "opcoes": [
          "Funções (Functions)",
          "Uma lista de palavras-chave (A keyword list)",
          "Uma expressão regular (A regular expression)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O número de identificação do funcionário segue um padrão formatado personalizado (data de contratação + 3 dígitos), que deve ser definido por meio de uma expressão regular (regex) como elemento primário — não existem funções integradas para IDs internos personalizados. As três palavras de contexto (\"Employee\", \"ID\", \"Identification\") dentro da proximidade de 300 caracteres formam um conjunto pequeno e fixo de termos, ideal para uma lista de palavras-chave (keyword list) como elemento secundário (evidência de suporte).",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 77
  {
    "tipo": "unica",
    "texto": "Você planeja implementar a Criptografia Avançada de Mensagens do Microsoft Purview (Advanced Message Encryption).\nVocê precisa garantir que emails criptografados enviados a destinatários externos expirem após sete dias.\nO que você deve criar primeiro?",
    "opcoes": [
      "Uma regra de fluxo de mensagens",
      "Um certificado X.509 versão 3",
      "Um modelo de marca personalizada (custom branding template)",
      "Um domínio remoto no Microsoft Exchange",
      "Um conector no Microsoft Exchange"
    ],
    "resposta": 2,
    "explicacao": "Na Criptografia Avançada de Mensagens do Microsoft Purview, o prazo de expiração para emails enviados a destinatários externos (7 dias) é definido dentro de um modelo de marca personalizada criado com o cmdlet `New-OMEConfiguration` (`-EmailExpirationDays 7`). Esse modelo precisa ser criado antes de ser referenciado em uma regra de fluxo de mensagens do Exchange Online.",
    "link": "https://learn.microsoft.com/pt-br/purview/ome-advanced-expiration",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 78
  {
    "tipo": "comboboxs",
    "texto": "Você está implementando a Criptografia Avançada de Mensagens do Microsoft Purview para um locatário do Microsoft 365 chamado contoso.com e precisa atender aos seguintes requisitos:\n• Todos os emails enviados para o domínio fabrikam.com devem ser criptografados automaticamente.\n• Os emails criptografados devem expirar sete dias após serem enviados.\nO que você deve configurar para cada requisito?",
    "pares": [
      {
        "requisito": "Todos os emails para o domínio fabrikam.com devem ser criptografados automaticamente:",
        "opcoes": [
          "Um conector de dados no portal do Microsoft Purview",
          "Uma política de prevenção contra perda de dados (DLP) no portal do Microsoft Purview",
          "Um conector de fluxo de mensagens no centro de administração do Exchange",
          "Uma regra de fluxo de mensagens no centro de administração do Exchange"
        ],
        "resposta": 3
      },
      {
        "requisito": "Os emails criptografados devem expirar sete dias após serem enviados:",
        "opcoes": [
          "Um modelo de marca personalizada no PowerShell do Microsoft Exchange Online",
          "Uma política de rótulo no portal do Microsoft Purview",
          "Uma regra de fluxo de mensagens no centro de administração do Exchange",
          "Um tipo de informações confidenciais no portal do Microsoft Purview"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para criptografar automaticamente todos os emails destinados a um domínio específico (`fabrikam.com`), configura-se uma regra de fluxo de mensagens (mail flow rule) no centro de administração do Exchange (conectores de fluxo de mensagens controlam apenas roteamento/TLS, não criptografia OME/AME). Já a expiração de 7 dias para emails criptografados com Criptografia Avançada de Mensagens é definida em um modelo de marca personalizada criado via PowerShell do Exchange Online (`New-OMEConfiguration`).",
    "link": "https://learn.microsoft.com/pt-br/purview/ome-advanced-expiration",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 79
  {
    "tipo": "simnao",
    "texto": "Você tem duas assinaturas do Microsoft 365 chamadas Contoso e Fabrikam com os usuários:\n• User1 (user1@contoso.com) e User2 (user2@contoso.com) na Contoso\n• User3 (user3@fabrikam.com) e User4 (user4@fabrikam.com) na Fabrikam\nVocê possui um rótulo de confidencialidade chamado Sensitivity1 configurado em Controle de acesso com:\n• contoso.com: Coproprietário (Co-Owner)\n• fabrikam.com: Revisor (Reviewer)\nOs arquivos possuem o rótulo Sensitivity1 aplicado da seguinte forma:\n• File1: Aplicado automaticamente por uma política de rotulagem automática\n• File2: Aplicado por User2\n• File3: Aplicado por User1\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User1 pode editar os direitos do File1.",
      "User2 pode editar os direitos do File3.",
      "User3 pode imprimir o File2."
    ],
    "respostas": [true, true, false],
    "explicacao": "Todos os usuários do domínio `contoso.com` (incluindo User1 e User2) recebem a função Coproprietário (Co-Owner), que concede controle total sobre o item protegido, inclusive a capacidade de alterar direitos e permissões independentemente de quem aplicou o rótulo — logo, User1 pode editar direitos do File1 (Sim) e User2 pode editar direitos do File3 (Sim). Já `fabrikam.com` (User3) possui a função Revisor (Reviewer), que permite visualizar e editar, mas NÃO inclui permissão de impressão (`PRINT`); portanto, User3 não pode imprimir o File2 (Não).",
    "link": "https://learn.microsoft.com/pt-br/purview/encryption-sensitivity-labels",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  },

  // Questao 80
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Microsoft 365 que contém os seguintes tipos de informações confidenciais (SITs) no portal do Microsoft Purview:\n• ABA Routing Number (Tipo: Entity | Publicador: Microsoft Corporation)\n• ASP.NET Machine Key (Tipo: Credential | Publicador: Microsoft Corporation)\n• Adatum document patterns (Tipo: Fingerprint | Publicador: 111923cdkContoso.onmicrosoft.com)\n• Adatum numbers (Tipo: Entity | Publicador: Contoso)\n• All Credential Types (Tipo: BundledCredential | Publicador: Microsoft Corporation)\n• All Full Names (Tipo: BundledEntity | Publicador: Microsoft Corporation)\nSelecione a opção que completa corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Para criar um novo SIT, você pode copiar:",
        "opcoes": [
          "Somente ABA Routing Number e Adatum numbers",
          "Somente ABA Routing Number, Adatum numbers e All Full Names",
          "Somente Adatum document patterns e Adatum numbers",
          "Somente Adatum numbers",
          "todos os SITs"
        ],
        "resposta": 0
      },
      {
        "requisito": "Você pode editar diretamente sem criar uma cópia antes:",
        "opcoes": [
          "Somente ABA Routing Number e Adatum numbers",
          "Somente ABA Routing Number, Adatum numbers e All Full Names",
          "Somente Adatum document patterns e Adatum numbers",
          "Somente Adatum numbers",
          "todos os SITs"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No Microsoft Purview, a operação de copiar um SIT para criar um novo é suportada apenas para SITs do tipo Entity (como ABA Routing Number e Adatum numbers), não sendo permitida para tipos Credential, BundledCredential, BundledEntity ou Fingerprint. Já a edição direta sem cópia prévia só é permitida para SITs personalizados criados pela própria organização — neste caso, Adatum document patterns e Adatum numbers —, pois os SITs integrados publicados pela Microsoft Corporation são somente leitura.",
    "link": "https://learn.microsoft.com/pt-br/purview/sit-create-a-custom-sensitive-information-type",
    "dominio": "Implementar a proteção de informações",
    "simulado": "sc401-2026-bloco01"
  }
];