export const questoes = [
  // Questao 01
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nA Blue Yonder Airlines está implantando um agente de IA no Microsoft Copilot Studio para atender clientes na web, no aplicativo móvel e funcionários internos no Microsoft Teams.\n\nRequisitos de conformidade, segurança e IA Responsável (RAI):\n• Políticas de prevenção contra perda de dados (DLP) do Power Platform devem bloquear fluxos de dados não autorizados.\n• Filtros de moderação de conteúdo de IA Responsável devem estar habilitados.\n• Modificações de prompt devem impor tom, avisos de isenção de responsabilidade e comportamento de recusa.\n• As respostas generativas devem ser restritas para evitar violações de política.\n\nVocê precisa configurar o agente no Copilot Studio para atender aos requisitos de IA Responsável e proteção de dados da Blue Yonder Airlines.\n\nQuais três ações você deve executar em sequência? Organize as ações na ordem correta.",
    "itens": [
      { "label": "Adicionar modificações de prompt personalizadas." },
      { "label": "Realizar testes adversariais." },
      { "label": "Definir políticas de Prevenção contra Perda de Dados (DLP)." },
      { "label": "Integrar com o Microsoft Purview." },
      { "label": "Desabilitar respostas generativas." },
      { "label": "Configurar filtros de moderação de conteúdo." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Adicionar modificações de prompt personalizadas."],
      "2": ["Configurar filtros de moderação de conteúdo."],
      "3": ["Realizar testes adversariais."]
    },
    "explicacao": "Primeiro, adicionam-se modificações de prompt personalizadas (instruções do sistema) para definir as regras fundamentais de tom, avisos obrigatórios e limites de recusa do modelo generativo. Em seguida, configuram-se os filtros de moderação de conteúdo para aplicar proteção em tempo real sobre prompts de entrada e respostas geradas. Por fim, executam-se testes adversariais (red-teaming) para validar, antes da publicação, se as instruções e os filtros resistem a tentativas de manipulação ou injeção de prompt. Desabilitar respostas generativas contraria a arquitetura desejada, enquanto políticas DLP e Microsoft Purview atuam no nível de governança de conectores e ciclo de vida de dados, e não na configuração direta de segurança conversacional do nó generativo.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/nlu-boost-node",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 02
  {
    "tipo": "multipla",
    "texto": "Uma empresa utiliza um agente no Microsoft Copilot Studio que gera respostas estruturadas usando um modelo de instrução reutilizável. As respostas seguem o tom e o formato exigidos. Durante uma revisão de conformidade, a equipe descobre que as respostas foram geradas por um modelo que não consta na lista aprovada.\n\nA empresa exige que o modelo de instrução reutilizável continue sendo usado e que o modelo utilizado para respostas orientadas por prompt atenda aos requisitos de governança.\n\nVocê precisa configurar a solução para garantir que as respostas orientadas por prompt sejam geradas com um modelo aprovado. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Selecionar um modelo aprovado no catálogo de modelos do Microsoft Foundry na configuração usada para geração de respostas orientadas por prompt.",
      "Configurar o Azure AI Search como fonte de grounding para que o requisito de modelo aprovado seja imposto durante a geração da resposta.",
      "Garantir que o modelo de instrução reutilizável seja o aplicado ao agente que gera a resposta estruturada.",
      "Publicar o agente para que o modelo usado pelas respostas orientadas por prompt seja atualizado automaticamente.",
      "Habilitar citações para que as respostas geradas possam ser rastreadas e cumpram os requisitos de governança.",
      "Adicionar uma linha ao modelo de instrução exigindo que o agente utilize apenas modelos aprovados ao gerar respostas."
    ],
    "respostas": [0, 2],
    "explicacao": "Para atender à governança de modelos, é necessário selecionar explicitamente um modelo aprovado no catálogo do Microsoft Foundry na configuração de geração orientada por prompt, vinculando a execução ao modelo homologado. Além disso, deve-se confirmar que o modelo de instrução reutilizável aprovado permanece associado ao agente para preservar o formato e o tom estruturados. O Azure AI Search controla apenas a recuperação de dados (grounding), publicar o agente não altera o modelo configurado, citações oferecem rastreabilidade sem governar a escolha do modelo, e instruções textuais no prompt não possuem autoridade para alternar o modelo subjacente na plataforma.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/models-overview",
    "dominio": "Projetar e planejar soluções de agentes de IA",
    "simulado": "ab-620-bloco01"
  },
  // Questao 03
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa precisa fundamentar (ground) as respostas de um agente no Microsoft Copilot Studio usando dados corporativos em tempo real de um sistema compatível por meio de um conector do Microsoft Power Platform.\n\nRequisitos:\n• Autenticar usando uma conexão válida.\n• Adicionar o conector como fonte de conhecimento em tempo real.\n• Selecionar as tabelas para fundamentação de conhecimento.\n\nEm qual ordem você deve executar as ações para adicionar o conector do Power Platform como fonte de conhecimento em tempo real?",
    "itens": [
      { "label": "Selecionar as tabelas a serem incluídas como fonte de conhecimento." },
      { "label": "Adicionar o conector ao agente." },
      { "label": "Selecionar um conector em tempo real na caixa de diálogo Adicionar conhecimento." },
      { "label": "Entrar e criar uma nova conexão ou reutilizar uma conexão existente." },
      { "label": "Adicionar uma fonte de conhecimento." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Adicionar uma fonte de conhecimento."],
      "2": ["Selecionar um conector em tempo real na caixa de diálogo Adicionar conhecimento."],
      "3": ["Entrar e criar uma nova conexão ou reutilizar uma conexão existente."],
      "4": ["Selecionar as tabelas a serem incluídas como fonte de conhecimento."],
      "5": ["Adicionar o conector ao agente."]
    },
    "explicacao": "O fluxo de configuração de um conector em tempo real no Copilot Studio inicia-se ao acionar a adição de uma fonte de conhecimento. Em seguida, escolhe-se o conector em tempo real desejado na caixa de diálogo correspondente. Depois, realiza-se a autenticação criando uma nova conexão ou reutilizando uma conexão válida já existente. Somente após autenticar a conexão é possível listar e selecionar as tabelas específicas para o grounding. Por último, finaliza-se adicionando o conector configurado ao agente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 04
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nA Blue Yonder Airlines está implantando um agente de IA no Microsoft Copilot Studio sem código personalizado, utilizando apenas recursos nativos da plataforma.\n\nFontes de dados e requisitos de conhecimento:\n• Base de conhecimento de suporte ao cliente: biblioteca do SharePoint com PDFs e documentos de políticas internas.\n• Conteúdo de avisos de viagem (Travel Advisory): API REST fornecida por serviços de parceiros.\n• O agente deve usar métodos escaláveis para integração de conhecimento e não deve depender de tópicos de perguntas e respostas criados manualmente para cada documento.\n• A precisão para FAQs conhecidas deve ser maior ou igual a 95%, com controle rigoroso de conformidade e moderação de IA Responsável.\n\nVocê precisa configurar o agente no Copilot Studio para usar fontes de conhecimento internas e de parceiros externos para responder perguntas sobre os serviços da companhia aérea. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Usar um conector do Microsoft Graph para indexar o conteúdo de avisos de viagem do parceiro.",
      "Escrever pares individuais de perguntas e respostas para cada documento como tópicos separados.",
      "Habilitar pesquisa irrestrita na web para o agente.",
      "Adicionar os documentos de políticas internas como fonte de conhecimento."
    ],
    "respostas": [0, 3],
    "explicacao": "Usar um conector do Microsoft Graph (Copilot connector) permite indexar de forma escalável e sem código personalizado o conteúdo de avisos de viagem proveniente do parceiro externo para uso nas respostas generativas. Adicionar a biblioteca do SharePoint com os documentos de políticas internas diretamente como fonte de conhecimento nativa atende à exigência de escalabilidade para conteúdo não estruturado. Criar tópicos manuais para cada documento viola explicitamente o requisito de integração escalável, e habilitar pesquisa irrestrita na web viola os controles de segurança, precisão e conformidade.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-copilot-studio",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 05
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nA Blue Yonder Airlines exige que seu agente de IA no Microsoft Copilot Studio cumpra rigorosas políticas de governança e IA Responsável:\n• Modificações de prompt devem ser adicionadas para impor tom, avisos de isenção de responsabilidade e comportamento de recusa.\n• Avisos de isenção de responsabilidade devem ser aplicados de forma consistente em todas as respostas generativas.\n• Edições manuais em tópicos individuais devem ser evitadas.\n• O agente deve usar métodos escaláveis de integração de conhecimento, sem depender de tópicos de perguntas e respostas criados manualmente.\n\nVocê precisa garantir que toda resposta gerada por IA do agente no Copilot Studio inclua um aviso de isenção de responsabilidade em conformidade com as políticas da empresa. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Adicionar uma mensagem de saudação que inclua o aviso de isenção de responsabilidade.",
      "Adicionar uma modificação de prompt nas configurações do nó de respostas generativas.",
      "Criar um tópico de aviso de isenção de responsabilidade que sempre seja executado primeiro.",
      "Desabilitar respostas generativas e usar apenas respostas pré-elaboradas.",
      "Editar a primeira mensagem de cada tópico para incluir o aviso de isenção de responsabilidade."
    ],
    "respostas": [1, 2],
    "explicacao": "Adicionar uma modificação de prompt nas configurações do nó de respostas generativas garante de forma centralizada que o modelo inclua o aviso de isenção de responsabilidade em todas as respostas sintetizadas por IA, sem exigir edições manuais em cada tópico. Complementarmente, criar um tópico dedicado que sempre seja executado primeiro cobre o ponto inicial/interceptação do fluxo conversacional onde o aviso precisa ser assegurado de forma uniforme. Uma mensagem de saudação isolada não cobre interações posteriores, desabilitar respostas generativas viola o requisito de conhecimento escalável e editar cada tópico individualmente contraria a regra de evitar manutenção manual por tópico.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/nlu-boost-node",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 06
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de identidade e acesso do agente no Microsoft Copilot Studio:\n• Clientes: acesso anônimo permitido para consultas gerais (como status de voo e política de bagagem); autenticação obrigatória para acesso a dados pessoais (como reservas e pontos de fidelidade).\n• Equipe interna: autenticação via Microsoft Entra ID no Microsoft Teams.\n• A identidade do usuário deve ser usada para acesso a dados; credenciais compartilhadas ou do criador do agente não devem ser usadas.\n\nAssocie o requisito de autenticação correto a cada cenário de interação do usuário. Cada requisito pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Permitir acesso anônimo." },
      { "label": "Exigir entrada do cliente usando uma conta." },
      { "label": "Exigir entrada do agente interno usando o Microsoft Entra ID." },
      { "label": "Usar as credenciais do autor do agente para chamadas de dados autenticadas." }
    ],
    "grupos": [
      "Um cliente pergunta: \"Qual é a franquia de bagagem para voos internacionais?\"",
      "Um cliente pergunta: \"Posso revisar minhas próximas viagens?\"",
      "Um agente de suporte interno acessa o agente do Copilot pelo Microsoft Teams para consultar o perfil de um membro do programa de fidelidade."
    ],
    "respostas": {
      "Um cliente pergunta: \"Qual é a franquia de bagagem para voos internacionais?\"": ["Permitir acesso anônimo."],
      "Um cliente pergunta: \"Posso revisar minhas próximas viagens?\"": ["Exigir entrada do cliente usando uma conta."],
      "Um agente de suporte interno acessa o agente do Copilot pelo Microsoft Teams para consultar o perfil de um membro do programa de fidelidade.": ["Exigir entrada do agente interno usando o Microsoft Entra ID."]
    },
    "explicacao": "Informações públicas e gerais, como franquia de bagagem, permitem acesso anônimo sem exigir login do cliente. Para revisar reservas pessoais, o cliente precisa autenticar-se com sua própria conta para proteger dados pessoais (PII). Já o agente de suporte interno que acessa dados corporativos pelo Microsoft Teams deve autenticar-se via Microsoft Entra ID. O uso das credenciais do autor do agente é expressamente proibido pelos requisitos de segurança.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/configuration-end-user-authentication",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 07
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa possui um conector personalizado já aprovado e disponível no ambiente. Um criador deseja que um agente no Microsoft Copilot Studio chame esse conector durante uma conversa para recuperar informações de um sistema interno.\n\nRequisitos da solução:\n• O agente deve disponibilizar o conector para etapas de tópicos.\n• O agente deve executar a chamada do conector com uma conexão válida.\n• A chamada do conector deve receber os valores de entrada necessários em tempo de execução.\n\nAssocie a configuração correta a cada requisito para usar o conector personalizado como ferramenta. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Mapear variáveis do tópico para as entradas da ferramenta." },
      { "label": "Adicionar o conector como uma ferramenta no agente." },
      { "label": "Adicionar o conector como uma fonte de conhecimento." },
      { "label": "Criar ou reutilizar uma conexão para o conector." }
    ],
    "grupos": [
      "O agente deve disponibilizar o conector para etapas de tópicos.",
      "O agente deve executar a chamada do conector com uma conexão válida.",
      "A chamada do conector deve receber os valores de entrada necessários em tempo de execução."
    ],
    "respostas": {
      "O agente deve disponibilizar o conector para etapas de tópicos.": ["Adicionar o conector como uma ferramenta no agente."],
      "O agente deve executar a chamada do conector com uma conexão válida.": ["Criar ou reutilizar uma conexão para o conector."],
      "A chamada do conector deve receber os valores de entrada necessários em tempo de execução.": ["Mapear variáveis do tópico para as entradas da ferramenta."]
    },
    "explicacao": "Para que um conector personalizado possa ser invocado em etapas de tópicos, ele deve primeiro ser adicionado como uma ferramenta (ação) no agente. Para autenticar e executar a chamada com sucesso, é obrigatório criar ou reutilizar uma conexão válida para o conector. Por fim, para enviar dados dinâmicos capturados durante a conversa no momento da execução, mapeiam-se as variáveis do tópico para os parâmetros de entrada da ferramenta. Adicionar como fonte de conhecimento não atende à invocação transacional como ferramenta.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/advanced-connectors",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 08
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa precisa fundamentar (ground) as respostas de um agente no Microsoft Copilot Studio usando dados corporativos em tempo real de um sistema compatível por meio de um conector do Microsoft Power Platform.\n\nRequisitos:\n• Autenticar usando uma conexão válida.\n• Adicionar o conector como uma fonte de conhecimento em tempo real.\n• Selecionar as tabelas para fundamentação de conhecimento.\n\nEm qual ordem você deve executar as ações na interface do Copilot Studio para adicionar o conector do Power Platform como fonte de conhecimento em tempo real?",
    "itens": [
      { "label": "Selecionar Entrar e criar uma nova conexão ou reutilizar uma conexão existente." },
      { "label": "Selecionar as tabelas a serem incluídas como fonte de conhecimento." },
      { "label": "Selecionar Adicionar conhecimento na experiência de Conhecimento do agente." },
      { "label": "Selecionar o conector em tempo real na caixa de diálogo Adicionar conhecimento." },
      { "label": "Selecionar Adicionar ao agente para concluir a conexão." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Selecionar Adicionar conhecimento na experiência de Conhecimento do agente."],
      "2": ["Selecionar o conector em tempo real na caixa de diálogo Adicionar conhecimento."],
      "3": ["Selecionar Entrar e criar uma nova conexão ou reutilizar uma conexão existente."],
      "4": ["Selecionar as tabelas a serem incluídas como fonte de conhecimento."],
      "5": ["Selecionar Adicionar ao agente para concluir a conexão."]
    },
    "explicacao": "Na experiência de Conhecimento do agente, o processo segue uma sequência dependente: primeiro abre-se o fluxo selecionando Adicionar conhecimento; depois escolhe-se o conector em tempo real na caixa de diálogo; em seguida autentica-se com uma conexão nova ou existente; depois selecionam-se as tabelas que serão consultadas pelo agente; e, por último, clica-se em Adicionar ao agente para concluir e ativar a fonte de conhecimento.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 09
  {
    "tipo": "comboboxs",
    "texto": "Você implanta um agente no Microsoft Copilot Studio que aciona um fluxo da nuvem (cloud flow) para atualizar registros de clientes no Microsoft Dataverse. Após a implantação, várias execuções falham devido a um problema temporário de autenticação e o fluxo continua sendo acionado, gerando novas falhas.\n\nSelecione a ação de monitoramento e gerenciamento apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "Interromper execuções adicionais com falha durante a solução de problemas.",
        "opcoes": [
          "Excluir o fluxo.",
          "Desabilitar o fluxo.",
          "Cancelar a execução mais recente.",
          "Modificar a condição do gatilho."
        ],
        "resposta": 1
      },
      {
        "requisito": "Processar uma execução que falhou após resolver o problema de autenticação.",
        "opcoes": [
          "Reiniciar o fluxo.",
          "Atualizar o fluxo.",
          "Reenviar a execução.",
          "Recriar o gatilho."
        ],
        "resposta": 2
      },
      {
        "requisito": "Validar imediatamente após a resolução se as execuções mais recentes foram bem-sucedidas.",
        "opcoes": [
          "Republicar o fluxo.",
          "Revisar o histórico de atividades.",
          "Exportar o fluxo para uma solução.",
          "Inspecionar o resumo de Análise (Analytics)."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Desabilitar (desativar) o fluxo impede imediatamente que o gatilho dispare novas execuções com falha enquanto a autenticação é corrigida, sem perder a definição do fluxo. Após corrigir a conexão, reenviar a execução (Resubmit) processa novamente a instância que falhou com os mesmos dados originais. Por fim, revisar o histórico de atividades (histórico de execuções) fornece visibilidade imediata do status de cada execução individual, ao contrário do painel de Analytics, que exibe métricas agregadas com latência.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/fix-flow-failures",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 10
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está preparando um fluxo de agente (agent flow) para que ele possa ser invocado por um agente durante conversas.\n\nRequisitos:\n• O agente deve conseguir acionar o fluxo.\n• O fluxo do agente deve ser verificado antes do uso.\n\nEm qual ordem você deve executar as ações para preparar o fluxo do agente?",
    "itens": [
      { "label": "Configurar o gatilho de invocação que permite ao agente chamar o fluxo do agente." },
      { "label": "Disponibilizar o fluxo do agente para uso pelo agente." },
      { "label": "Validar o comportamento do fluxo do agente com execuções de teste representativas." },
      { "label": "Configurar as ações que implementam o comportamento necessário." },
      { "label": "Criar um novo artefato de fluxo de agente no ambiente." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Criar um novo artefato de fluxo de agente no ambiente."],
      "2": ["Configurar o gatilho de invocação que permite ao agente chamar o fluxo do agente."],
      "3": ["Configurar as ações que implementam o comportamento necessário."],
      "4": ["Validar o comportamento do fluxo do agente com execuções de teste representativas."],
      "5": ["Disponibilizar o fluxo do agente para uso pelo agente."]
    },
    "explicacao": "A preparação de um fluxo de agente segue uma ordem lógica de construção e validação: primeiro cria-se o artefato do fluxo no ambiente; depois configura-se o gatilho de invocação (definindo os parâmetros de entrada do agente); em seguida adicionam-se as ações que implementam a lógica de negócios; antes de expor ao agente, executam-se testes representativos para validar entradas, saídas e comportamento; finalmente, disponibiliza-se (ativa/publica) o fluxo para uso nas conversas do agente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 11
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa utiliza um fluxo de agente que ocasionalmente requer intervenção humana (human-in-the-loop) antes de continuar a execução. Algumas ações automatizadas devem pausar até que uma pessoa forneça uma decisão ou informação adicional.\n\nSelecione a configuração apropriada para cada requisito do fluxo.",
    "pares": [
      {
        "requisito": "Capturar uma resposta humana para uso na lógica posterior (downstream).",
        "opcoes": [
          "Enviar uma notificação a um usuário.",
          "Usar as saídas de resposta da ação nas etapas subsequentes.",
          "Habilitar o registro de análise (analytics) para a resposta."
        ],
        "resposta": 1
      },
      {
        "requisito": "Continuar o processamento na mesma execução do fluxo após o envio da resposta.",
        "opcoes": [
          "Republicar o fluxo após o envio da decisão.",
          "Acionar uma nova execução do fluxo quando uma resposta for recebida.",
          "Permitir que a ação aguarde e retorne uma resposta antes de continuar."
        ],
        "resposta": 2
      },
      {
        "requisito": "Aguardar uma decisão manual antes de prosseguir.",
        "opcoes": [
          "Adicionar uma ação de aprovação humana.",
          "Adicionar um gatilho manual ao fluxo.",
          "Enviar uma mensagem solicitando entrada."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para reutilizar a decisão ou os comentários humanos em condições e etapas posteriores, referenciam-se as saídas dinâmicas produzidas pela ação de aprovação. Para manter o contexto na mesma instância de execução sem iniciar outro fluxo, utiliza-se uma ação síncrona de espera (como Iniciar e aguardar uma aprovação) que pausa o fluxo até o retorno da resposta. Para impor um ponto formal de decisão manual, adiciona-se uma ação de aprovação humana.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/get-started-approvals",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 12
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa usa um agente que invoca um fluxo de agente para trocar informações durante uma conversa. A empresa exige que o agente envie dados para o fluxo e receba resultados estruturados de volta na mesma execução do fluxo.\n\nSelecione a configuração apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "Capturar os dados fornecidos pelo agente.",
        "opcoes": [
          "Usar uma variável interna.",
          "Adicionar um parâmetro de entrada de texto.",
          "Armazenar valores apenas no tópico."
        ],
        "resposta": 1
      },
      {
        "requisito": "Retornar resultados de dados ao agente.",
        "opcoes": [
          "Registrar valores no histórico de execuções.",
          "Armazenar valores apenas no fluxo.",
          "Adicionar um parâmetro de saída de texto."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A troca de dados entre um agente do Copilot Studio e um fluxo depende do contrato de entrada e saída do fluxo. Para receber valores enviados pelo agente, deve-se definir um parâmetro de entrada no gatilho do fluxo. Para devolver resultados estruturados ao tópico do agente na mesma execução, deve-se definir um parâmetro de saída na ação de resposta ao agente. Variáveis internas ou registros no histórico não expõem dados através da fronteira entre agente e fluxo.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 13
  {
    "tipo": "dragdrop",
    "texto": "Você está configurando um agente no Microsoft Copilot Studio para uma organização que utiliza Microsoft Dataverse, Dynamics 365 e SharePoint Online. O agente deve recuperar informações de sistemas corporativos e documentos internos.\n\nAssocie a solução de recuperação de dados apropriada a cada requisito. Cada solução pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Criar uma resposta manual no tópico." },
      { "label": "Conectar-se a um conector do Power Platform." },
      { "label": "Carregar um arquivo na Base de Conhecimento do agente." },
      { "label": "Configurar uma resposta generativa sem dados corporativos." }
    ],
    "grupos": [
      "Recuperar o saldo atual de uma conta de cliente armazenada no Dataverse.",
      "Recuperar o status de envio em tempo real de um pedido que é atualizado ao longo do dia no Dynamics 365.",
      "Responder a perguntas com base no conteúdo de um documento PDF estático de políticas.",
      "Fornecer uma mensagem de boas-vindas que NÃO dependa de dados corporativos."
    ],
    "respostas": {
      "Recuperar o saldo atual de uma conta de cliente armazenada no Dataverse.": ["Conectar-se a um conector do Power Platform."],
      "Recuperar o status de envio em tempo real de um pedido que é atualizado ao longo do dia no Dynamics 365.": ["Conectar-se a um conector do Power Platform."],
      "Responder a perguntas com base no conteúdo de um documento PDF estático de políticas.": ["Carregar um arquivo na Base de Conhecimento do agente."],
      "Fornecer uma mensagem de boas-vindas que NÃO dependa de dados corporativos.": ["Criar uma resposta manual no tópico."]
    },
    "explicacao": "Consultas a registros transacionais e dados dinâmicos em tempo real no Dataverse e no Dynamics 365 exigem conectores do Power Platform para consultar diretamente os registros atualizados. Documentos estáticos e não estruturados, como um PDF de políticas, são atendidos carregando o arquivo na Base de Conhecimento do agente para fundamentação generativa (RAG). Já uma saudação fixa que não depende de dados externos deve ser configurada como uma resposta manual direta em um nó de mensagem do tópico.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-copilot-studio",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 14
  {
    "tipo": "unica",
    "texto": "Um agente chama um fluxo e exige que valores de saída estruturados sejam retornados. No entanto, o agente está recebendo valores inesperados ou vazios.\n\nVocê precisa configurar o agente para que os dados sejam trocados corretamente entre o agente e o fluxo. O que você deve fazer?",
    "opcoes": [
      "Validar as definições de parâmetros.",
      "Alterar o esquema do gatilho.",
      "Revisar o histórico de execuções do fluxo.",
      "Adicionar uma ação Analisar JSON (Parse JSON) dentro do fluxo.",
      "Republicar o agente."
    ],
    "resposta": 0,
    "explicacao": "Quando um agente recebe saídas vazias ou inesperadas de um fluxo, a causa raiz está normalmente em uma incompatibilidade no contrato de parâmetros (nomes, tipos de dados ou mapeamento de variáveis entre a ação de resposta do fluxo e as saídas esperadas no nó do agente). Validar as definições de parâmetros corrige essa divergência. Alterar o esquema do gatilho afeta apenas entradas enviadas ao fluxo; revisar o histórico apenas diagnostica sem corrigir a configuração; Parse JSON manipula dados internos do fluxo sem alterar o contrato de saída; e republicar o agente não corrige definições incorretas.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 15
  {
    "tipo": "unica",
    "texto": "Uma empresa está criando um agente no Microsoft Copilot Studio que deve atender aos seguintes requisitos:\n• As respostas devem ser fundamentadas (grounded) em conteúdo interno aprovado.\n• O agente deve conseguir recuperar informações de fontes de dados configuradas dentro de um tópico.\n\nVocê precisa configurar o agente para que as respostas do tópico sejam fundamentadas em fontes de dados personalizadas. O que você deve configurar?",
    "opcoes": [
      "Habilitar análises (analytics) para revisar quais tópicos os usuários acionam com mais frequência.",
      "Adicionar um prompt personalizado orientando o agente a responder apenas com base em dados da empresa.",
      "Configurar fontes de conhecimento em um nó de respostas generativas.",
      "Adicionar o SharePoint como fonte de conhecimento apenas no nível do agente.",
      "Aumentar o limite de comprimento da resposta para melhorar a completude das respostas."
    ],
    "resposta": 2,
    "explicacao": "Para fundamentar respostas usando fontes de dados personalizadas especificamente dentro de um tópico, deve-se configurar as fontes de conhecimento diretamente em um nó de respostas generativas (Generative answers node) nesse tópico. Isso permite delimitar o escopo de recuperação (RAG) ao ponto exato da conversa. Análises servem apenas para monitoramento, prompts personalizados não realizam busca em repositórios externos, configurar apenas no nível do agente não aplica o escopo específico de tópico e alterar o limite de tamanho da resposta não influencia o grounding.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/nlu-boost-node",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 16
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está criando um tópico de agente no Microsoft Copilot Studio que deve recuperar informações de status em tempo real de uma API REST externa usando um nó Enviar solicitação HTTP (Send HTTP request).\n\nRequisitos do tópico:\n• A solicitação deve incluir o cabeçalho de autenticação necessário.\n• A solicitação deve chamar o endpoint usando o método HTTP correto.\n• A resposta deve ser configurada com um tipo de dados apropriado com base em um esquema e salva para que o tópico possa reutilizar os valores retornados.\n\nAssocie a configuração correta a cada requisito do nó Enviar solicitação HTTP. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Adicionar os cabeçalhos necessários à solicitação HTTP." },
      { "label": "Definir o método como GET na solicitação HTTP." },
      { "label": "Selecionar o tipo de dados JSON e salvar a resposta em uma variável." },
      { "label": "Definir o método como POST e enviar JSON no corpo da solicitação." }
    ],
    "grupos": [
      "Configurar a autenticação para a solicitação.",
      "Selecionar o método HTTP correto para recuperar dados.",
      "Configurar o tratamento de dados estruturados e o armazenamento de dados para reutilização no tópico."
    ],
    "respostas": {
      "Configurar a autenticação para a solicitação.": ["Adicionar os cabeçalhos necessários à solicitação HTTP."],
      "Selecionar o método HTTP correto para recuperar dados.": ["Definir o método como GET na solicitação HTTP."],
      "Configurar o tratamento de dados estruturados e o armazenamento de dados para reutilização no tópico.": ["Selecionar o tipo de dados JSON e salvar a resposta em uma variável."]
    },
    "explicacao": "Em chamadas REST com o nó Enviar solicitação HTTP, tokens ou chaves de API são enviados nos cabeçalhos (headers) da requisição. O método HTTP padrão para consultar/recuperar dados sem alterar o estado do servidor é GET. Para manipular o retorno de maneira estruturada e reaproveitar propriedades em etapas posteriores do tópico, define-se o tipo de dados da resposta como JSON (com base no esquema) e armazena-se o resultado em uma variável do tópico.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-http-node",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Uma empresa está implantando um agente para seus funcionários com os seguintes requisitos:\n• O acesso deve ser restrito apenas a funcionários internos.\n• A autenticação do usuário final deve ser obrigatória.\n\nVocê precisa configurar o agente de acordo com os requisitos da empresa. O que você deve fazer?",
    "opcoes": [
      "Selecionar Autenticar com Microsoft Entra ID para o agente.",
      "Habilitar Exigir Acesso Seguro na segurança do canal Web.",
      "Publicar o agente como uma experiência de site público.",
      "Selecionar Autenticar com conta pessoal para o agente."
    ],
    "resposta": 0,
    "explicacao": "Selecionar Autenticar com Microsoft Entra ID impõe autenticação obrigatória usando contas corporativas do locatário da organização, restringindo o acesso exclusivamente a funcionários internos. Exigir Acesso Seguro no canal Web protege a troca de tokens no canal, mas não impõe identidade corporativa; publicar como site público permite acesso anônimo; e conta pessoal (MSA) autorizaria usuários externos fora do diretório da empresa.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/configuration-end-user-authentication",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 18
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está integrando um agente do Microsoft Copilot Studio a um aplicativo personalizado usando o Microsoft 365 Agents SDK.\n\nRequisitos:\n• O fluxo de implantação deve seguir uma sequência orientada por dependências.\n• O agente deve ser publicado antes que os valores de configuração sejam recuperados.\n• A validação de ponta a ponta deve ocorrer antes da implantação em produção.\n\nEm qual ordem você deve executar as ações para planejar o fluxo de implantação?",
    "itens": [
      { "label": "Configurar e habilitar o canal de integração de destino do agente." },
      { "label": "Recuperar os valores atuais de configuração do agente." },
      { "label": "Implantar o aplicativo web em produção." },
      { "label": "Implementar o Microsoft 365 Agents SDK no aplicativo usando a configuração do agente." },
      { "label": "Publicar o agente." },
      { "label": "Validar o fluxo de conversa de ponta a ponta em um ambiente de teste." }
    ],
    "grupos": ["1", "2", "3", "4", "5", "6"],
    "respostas": {
      "1": ["Publicar o agente."],
      "2": ["Recuperar os valores atuais de configuração do agente."],
      "3": ["Configurar e habilitar o canal de integração de destino do agente."],
      "4": ["Implementar o Microsoft 365 Agents SDK no aplicativo usando a configuração do agente."],
      "5": ["Validar o fluxo de conversa de ponta a ponta em um ambiente de teste."],
      "6": ["Implantar o aplicativo web em produção."]
    },
    "explicacao": "A sequência orientada por dependências exige primeiro publicar o agente para disponibilizar sua definição atualizada na nuvem. Depois, recuperam-se os valores de configuração necessários (como identificadores e endpoint). Em seguida, configura-se e habilita-se o canal de destino no Copilot Studio para aceitar conexões externas. Com canal e configuração prontos, implementa-se o Microsoft 365 Agents SDK no aplicativo, executa-se a validação de ponta a ponta em ambiente de teste e, somente após a verificação bem-sucedida, implanta-se o aplicativo web em produção.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/publication-connect-bot-to-custom-application",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 19
  {
    "tipo": "multipla",
    "texto": "Um agente no Microsoft Copilot Studio já existe em um ambiente de desenvolvimento. Você precisa prepará-lo para ser movido para um ambiente de produção usando a abordagem compatível baseada em soluções do Power Platform.\n\nVocê precisa criar um pacote exportável que contenha o agente existente. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Remover os tópicos do agente diretamente da solução para evitar erros de exportação.",
      "Converter a solução em uma solução gerenciada para que possa ser exportada.",
      "Exportar a solução não gerenciada que contém o agente.",
      "Publicar o agente em um canal e exportar a configuração do canal.",
      "Criar uma solução personalizada e adicionar o agente existente à solução."
    ],
    "respostas": [2, 4],
    "explicacao": "No gerenciamento do ciclo de vida de aplicativos (ALM) do Power Platform, agentes existentes devem ser adicionados a uma solução personalizada não gerenciada no ambiente de desenvolvimento para agrupar o agente e suas dependências. Em seguida, exporta-se a solução que contém o agente para gerar o pacote transferível para outros ambientes. Remover tópicos compromete a integridade funcional do agente; não se converte uma solução de desenvolvimento em gerenciada no local antes da exportação (a opção gerenciada é escolhida no momento da exportação/pipeline); e exportar configurações de canal não empacota a lógica nem os componentes do agente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-export-import-bots",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa deseja usar conteúdo de uma base de conhecimento corporativa não Microsoft para fundamentar (ground) as respostas de um agente no Copilot Studio.\n\nSelecione o comportamento do conector do Copilot que atende a cada requisito.",
    "pares": [
      {
        "requisito": "Dar suporte à fundamentação (grounding) a partir de dados indexados.",
        "opcoes": [
          "Recuperar conteúdo indexado.",
          "Executar operações em tempo de execução.",
          "Recuperar dados ao vivo em tempo de execução."
        ],
        "resposta": 0
      },
      {
        "requisito": "Usar controles de acesso existentes do sistema de origem.",
        "opcoes": [
          "Respeitar permissões existentes.",
          "Ignorar permissões para recuperação mais rápida.",
          "Respeitar apenas permissões existentes dos autores do agente."
        ],
        "resposta": 0
      },
      {
        "requisito": "Dar suporte a operações somente leitura.",
        "opcoes": [
          "Impedir atualizações transacionais.",
          "Permitir operações de gravação autenticadas.",
          "Habilitar atualizações para melhorar o desempenho."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Os conectores do Copilot para fontes de conhecimento corporativas indexam o conteúdo externo para que o agente recupere dados indexados durante o grounding, respeitando as permissões (ACLs) do usuário no sistema de origem para evitar exposição indevida de dados e operando exclusivamente em modo somente leitura, impedindo gravações ou atualizações transacionais na origem.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-graph-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 21
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender aos objetivos declarados.\n\nUm agente usa um fluxo que chama um serviço externo que ocasionalmente pode falhar ou atingir o tempo limite (timeout). Quando ocorre uma falha, o agente deve atender aos seguintes requisitos:\n• Não deve encerrar silenciosamente.\n• Deve enviar uma notificação contendo os detalhes do erro.\n\nVocê precisa configurar o fluxo do agente para que as falhas sejam tratadas de forma controlada e previsível.\n\nSolução: Tentar novamente a ação com falha sem tratar a falha.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Apenas configurar novas tentativas (retry) não resolve o tratamento de falhas. Caso todas as tentativas falhem, o fluxo continuará falhando sem executar nenhuma ramificação de tratamento ou envio de notificação com os detalhes do erro, violando ambos os requisitos.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/error-handling",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender aos objetivos declarados.\n\nUm agente usa um fluxo que chama um serviço externo que ocasionalmente pode falhar ou atingir o tempo limite (timeout). Quando ocorre uma falha, o agente deve atender aos seguintes requisitos:\n• Não deve encerrar silenciosamente.\n• Deve enviar uma notificação contendo os detalhes do erro.\n\nVocê precisa configurar o fluxo do agente para que as falhas sejam tratadas de forma controlada e previsível.\n\nSolução: Configurar condições de \"executar após\" (configure run after) para caminhos de falha.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Configurar condições de \"executar após\" (Configure run after) para os estados de falha e tempo limite é o mecanismo nativo do Power Automate para criar caminhos determinísticos de tratamento de erro. Isso evita o encerramento silencioso do fluxo e permite direcionar a execução para ações que coletam os detalhes do erro e enviam notificações apropriadas.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/error-handling",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender aos objetivos declarados.\n\nUm agente usa um fluxo que chama um serviço externo que ocasionalmente pode falhar ou atingir o tempo limite (timeout). Quando ocorre uma falha, o agente deve atender aos seguintes requisitos:\n• Não deve encerrar silenciosamente.\n• Deve enviar uma notificação contendo os detalhes do erro.\n\nVocê precisa configurar o fluxo do agente para que as falhas sejam tratadas de forma controlada e previsível.\n\nSolução: Enviar uma notificação com detalhes relevantes do erro.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Adicionar uma ação compensatória no caminho de falha que envia uma notificação contendo os detalhes do erro (como código HTTP e mensagem de exceção) evita o término silencioso e cumpre o requisito de reportar explicitamente os dados da falha ocorrida no serviço externo.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/error-handling",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 24
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de autenticação, segurança e governança do agente no Copilot Studio:\n• Acesso anônimo é permitido para consultas gerais (como política de bagagem); entrada obrigatória para dados pessoais.\n• A identidade do usuário deve ser usada para acesso a dados; credenciais compartilhadas ou do criador não devem ser usadas.\n• Filtros de moderação de conteúdo de IA Responsável e modificações de prompt personalizadas devem ser aplicados para restringir respostas generativas e evitar violações de política.\n\nVocê precisa avaliar se as decisões atuais de configuração do agente da Blue Yonder estão em conformidade com as políticas de segurança e governança da empresa. Associe o status de conformidade correto a cada decisão de configuração. Cada status pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Em conformidade" },
      { "label": "Fora de conformidade" }
    ],
    "grupos": [
      "O agente permite acesso anônimo para consultas gerais, como políticas de bagagem.",
      "O agente usa pesquisa aberta na web para responder perguntas além do conhecimento interno.",
      "A equipe depende apenas de filtros de conteúdo padrão sem instruções personalizadas de IA Responsável (RAI).",
      "O agente usa uma credencial administrativa compartilhada para todo acesso a dados internos."
    ],
    "respostas": {
      "O agente permite acesso anônimo para consultas gerais, como políticas de bagagem.": ["Em conformidade"],
      "O agente usa pesquisa aberta na web para responder perguntas além do conhecimento interno.": ["Fora de conformidade"],
      "A equipe depende apenas de filtros de conteúdo padrão sem instruções personalizadas de IA Responsável (RAI).": ["Fora de conformidade"],
      "O agente usa uma credencial administrativa compartilhada para todo acesso a dados internos.": ["Fora de conformidade"]
    },
    "explicacao": "Permitir acesso anônimo para perguntas públicas e gerais, como políticas de bagagem, está em conformidade com os requisitos. Já usar pesquisa aberta na web viola o controle de precisão e a restrição de respostas generativas; depender apenas de filtros padrão descumpre a obrigação de adicionar modificações de prompt personalizadas para tom, avisos e recusa; e utilizar uma credencial administrativa compartilhada viola diretamente a política que exige o uso da identidade individual do usuário e proíbe credenciais compartilhadas.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/security-and-governance",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 25
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de segurança e conformidade da Blue Yonder Airlines para o agente no Microsoft Copilot Studio:\n• Implantar o agente no site público, aplicativo móvel e Microsoft Teams com experiência consistente.\n• Políticas de prevenção contra perda de dados (DLP) do Power Platform devem ser aplicadas para bloquear fluxos de dados não autorizados.\n• Filtros de moderação de conteúdo de IA Responsável devem estar habilitados.\n• Modificações de prompt devem impor tom, avisos de isenção de responsabilidade e comportamento de recusa de forma consistente em todas as respostas generativas, evitando edições manuais em tópicos individuais.\n\nVocê precisa implantar o agente no site público e no Microsoft Teams garantindo conformidade com os requisitos de segurança e IA Responsável. Quais duas ações você deve executar antes de disponibilizar o agente em ambos os canais? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Configurar modificações de prompt no nível do sistema para impor tom, avisos de isenção de responsabilidade e comportamento de recusa.",
      "Adicionar manualmente avisos de isenção de responsabilidade em cada tópico antes de publicar.",
      "Incorporar o canal web e depender das configurações no nível do canal para impor a moderação de conteúdo.",
      "Configurar políticas DLP do Power Platform para restringir conectores de dados não autorizados.",
      "Publicar o agente e depois habilitar os filtros de IA Responsável individualmente para cada canal."
    ],
    "respostas": [0, 3],
    "explicacao": "Configurar modificações de prompt no nível do sistema garante governança uniforme de tom, avisos obrigatórios e recusas em todos os canais sem manutenção manual por tópico. Configurar políticas DLP no Power Platform antes da publicação bloqueia conectores e fluxos de dados não autorizados no nível do ambiente. Editar cada tópico manualmente viola os requisitos técnicos, e filtros de IA Responsável/moderação de conteúdo são configurados de forma centralizada no agente antes da publicação, não por canal individual após publicar.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/admin-data-loss-prevention",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 26
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de plataforma e controle de conteúdo da Blue Yonder Airlines:\n• Markdown deve ser usado para formatação (por exemplo, negrito e listas com marcadores); HTML não é compatível.\n• Avisos de isenção de responsabilidade devem ser aplicados de forma consistente em todas as respostas generativas.\n• Edições manuais em tópicos individuais devem ser evitadas.\n\nVocê precisa configurar as respostas do agente da Blue Yonder de acordo com os requisitos de controle de conteúdo e plataforma da empresa. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Adicionar o texto obrigatório do aviso de isenção de responsabilidade dentro de cada tópico individual.",
      "Configurar instruções de prompt que incluam o texto do aviso de isenção de responsabilidade.",
      "Usar sintaxe Markdown no conteúdo das respostas.",
      "Inserir formatação HTML diretamente nas respostas dos tópicos.",
      "Duplicar o texto do aviso de isenção de responsabilidade em tópicos reutilizáveis."
    ],
    "respostas": [1, 2],
    "explicacao": "Configurar instruções de prompt no nível do sistema garante que o aviso de isenção de responsabilidade seja incluído de maneira centralizada e consistente em todas as respostas generativas, evitando manutenção manual. Usar sintaxe Markdown atende à restrição técnica da plataforma para renderização consistente em web, aplicativo móvel e Microsoft Teams. Adicionar ou duplicar avisos em tópicos individuais viola a diretriz de evitar edições manuais, e HTML não é suportado conforme os requisitos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-send-message",
    "dominio": "Projetar e planejar soluções de agentes de IA",
    "simulado": "ab-620-bloco01"
  },
  // Questao 27
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série de questões que apresentam o mesmo cenário. Cada questão contém uma solução exclusiva que pode ou não atender aos objetivos declarados.\n\nUm agente usa um fluxo que chama um serviço externo que ocasionalmente pode falhar ou atingir o tempo limite (timeout). Quando ocorre uma falha, o agente deve atender aos seguintes requisitos:\n• Não deve encerrar silenciosamente.\n• Deve enviar uma notificação contendo os detalhes do erro.\n\nVocê precisa configurar o fluxo do agente para que as falhas sejam tratadas de forma controlada e previsível.\n\nSolução: Encerrar o fluxo imediatamente quando ocorrer um erro.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Encerrar o fluxo imediatamente ao ocorrer um erro impede a execução de ações posteriores de tratamento e notificação, fazendo o processo interromper sem reportar os detalhes do erro, o que viola os dois requisitos declarados.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/error-handling",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Uma empresa exige que um agente no Microsoft Copilot Studio responda a perguntas usando conteúdo armazenado em um sistema de base de conhecimento de terceiros e reutilize esse conteúdo para fundamentação de conhecimento (grounding). O agente deve fundamentar as respostas usando conhecimento corporativo indexado proveniente de um sistema não Microsoft.\n\nQual abordagem de integração você deve usar?",
    "opcoes": [
      "Chamar a API de terceiros a partir de um tópico para cada pergunta.",
      "Adicionar uma ferramenta do Copilot Studio como fonte de conhecimento em tempo real.",
      "Adicionar uma ferramenta do Copilot Studio e chamá-la a partir de um tópico.",
      "Adicionar uma fonte de conhecimento de conector do Copilot (Copilot connector) para conteúdo autorizado."
    ],
    "resposta": 3,
    "explicacao": "Adicionar uma fonte de conhecimento baseada em conector do Copilot (Copilot connector / Microsoft Graph connector) ingere e indexa conteúdo autorizado de sistemas não Microsoft de forma nativa, permitindo fundamentação reutilizável com respeito a permissões. Chamar APIs ou ferramentas diretamente a partir de tópicos realiza operações pontuais em tempo de execução sem fornecer o índice corporativo persistente exigido para grounding.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-graph-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 29
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa utiliza um conector compatível do Power Platform para fornecer acesso em tempo real a registros corporativos para fundamentação de conhecimento em um agente no Microsoft Copilot Studio.\n\nRequisitos da fonte de conhecimento:\n• Evitar copiar dados corporativos para um índice.\n• Manter os controles de acesso do sistema de origem aplicados.\n• Acessar dados chamando o sistema em tempo de execução.\n\nAssocie a configuração apropriada a cada requisito. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Usar conector em tempo real." },
      { "label": "Usar permissões existentes." },
      { "label": "Recuperar dados sem indexação." },
      { "label": "Adicionar o Azure AI Search como fonte de conhecimento." }
    ],
    "grupos": [
      "Evitar copiar dados corporativos para um índice.",
      "Manter os controles de acesso do sistema de origem aplicados.",
      "Acessar dados chamando o sistema em tempo de execução."
    ],
    "respostas": {
      "Evitar copiar dados corporativos para um índice.": ["Recuperar dados sem indexação."],
      "Manter os controles de acesso do sistema de origem aplicados.": ["Usar permissões existentes."],
      "Acessar dados chamando o sistema em tempo de execução.": ["Usar conector em tempo real."]
    },
    "explicacao": "Recuperar dados sem indexação garante que os registros permaneçam apenas no repositório de origem sem criar cópias em um índice externo. Usar permissões existentes assegura que o agente respeite os controles de acesso e listas de permissões (ACLs) do usuário na fonte. Usar um conector em tempo real permite consultar diretamente as APIs do sistema durante a execução da conversa. O Azure AI Search exigiria indexação, contrariando o primeiro requisito.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Um administrador de locatário configura um conector do Copilot que indexa conteúdo de um sistema de conhecimento externo no Microsoft Graph.\n\nUm criador está desenvolvendo um agente que deve:\n• Usar o conhecimento corporativo indexado durante a geração de respostas.\n• Evitar duplicar ou carregar manualmente o mesmo conteúdo.\n• Evitar invocar o sistema como uma ferramenta transacional.\n\nVocê precisa configurar o agente para que as respostas sejam fundamentadas nas fontes de conhecimento autorizadas. O que você deve fazer?",
    "opcoes": [
      "Adicionar a fonte de conhecimento corporativa configurada ao conhecimento do agente.",
      "Criar um novo conector personalizado dentro da configuração do agente.",
      "Adicionar o conector como uma ferramenta e invocá-lo a partir de um tópico.",
      "Carregar documentos do sistema externo diretamente no armazenamento de conhecimento de arquivos do agente."
    ],
    "resposta": 0,
    "explicacao": "Como o conector do Copilot já indexou o conteúdo externo no Microsoft Graph no nível do locatário, basta adicionar essa fonte de conhecimento corporativa diretamente na seção de Conhecimento do agente. Assim, o agente consome o índice compartilhado sem duplicação, sem carregamento manual e sem invocações transacionais como ferramenta. Criar conectores personalizados, chamá-lo como ferramenta ou carregar arquivos manualmente violaria diretamente os requisitos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-graph-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 31
  {
    "tipo": "dragdrop",
    "texto": "Uma solução contendo um agente do Microsoft Copilot Studio é implantada em vários ambientes que exigem valores de configuração diferentes. Os valores devem variar por ambiente sem modificar o conteúdo da solução.\n\nAssocie a abordagem de configuração correta a cada requisito de gerenciamento do ciclo de vida de aplicativos (ALM). Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Usar configurações específicas de canal." },
      { "label": "Definir variáveis de ambiente na solução." },
      { "label": "Publicar versões distintas do agente para cada ambiente." },
      { "label": "Codificar os valores de configuração diretamente na configuração do agente." }
    ],
    "grupos": [
      "Permitir que valores sejam definidos durante a importação.",
      "Excluir valores da definição do agente.",
      "Executar uma instância dedicada do agente para cada ambiente individual."
    ],
    "respostas": {
      "Permitir que valores sejam definidos durante a importação.": ["Definir variáveis de ambiente na solução."],
      "Excluir valores da definição do agente.": ["Usar configurações específicas de canal."],
      "Executar uma instância dedicada do agente para cada ambiente individual.": ["Publicar versões distintas do agente para cada ambiente."]
    },
    "explicacao": "Definir variáveis de ambiente na solução permite parametrizar e informar valores específicos durante a importação em ambientes de desenvolvimento, teste e produção sem alterar o pacote. Usar configurações específicas de canal mantém parâmetros de endpoints e segurança de canal desacoplados da definição principal do agente. Publicar versões distintas do agente em cada ambiente garante instâncias isoladas e dedicadas por ambiente. Codificar valores diretamente (hardcode) viola as práticas de ALM.",
    "link": "https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/environmentvariables",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 32
  {
    "tipo": "comboboxs",
    "texto": "Uma equipe utiliza variáveis de ambiente para separar a configuração de um agente no Copilot Studio para que a mesma solução possa ser movida entre ambientes.\n\nSelecione o comportamento correto de tratamento de variáveis de ambiente para cada cenário.",
    "pares": [
      {
        "requisito": "Um administrador atualiza um valor de configuração confidencial e precisa que a alteração entre em vigor em tempo de execução sem republicar o agente.",
        "opcoes": [
          "Republicar o agente para aplicar a atualização.",
          "Usar um tipo de variável de ambiente secreta para permitir resolução em tempo de execução.",
          "Fazer a atualização diretamente no Copilot Studio."
        ],
        "resposta": 1
      },
      {
        "requisito": "Um criador precisa confirmar um valor de configuração, mas não pode modificá-lo a partir do Copilot Studio.",
        "opcoes": [
          "As variáveis de ambiente são armazenadas como variáveis de tópico.",
          "As variáveis de ambiente são somente leitura no Copilot Studio.",
          "As variáveis de ambiente podem ser editadas por qualquer criador no Copilot Studio."
        ],
        "resposta": 1
      },
      {
        "requisito": "Um administrador atualiza um valor de configuração não secreto e precisa que o valor atualizado seja usado pelo agente publicado em tempo de execução.",
        "opcoes": [
          "O valor só pode ser alterado codificando-o diretamente no agente.",
          "O agente deve ser republicado para que o valor atualizado tenha efeito em tempo de execução.",
          "O agente obtém automaticamente o Valor Atual atualizado do ambiente no início de cada sessão."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Variáveis de ambiente do tipo secreto (como referências ao Azure Key Vault) resolvem valores confidenciais dinamicamente em tempo de execução sem exigir republicação do agente. Dentro da tela de criação do Copilot Studio, variáveis de ambiente são somente leitura para manter o controle administrativo centralizado nas soluções do Power Platform. Quando um valor atual não secreto é atualizado no ambiente, o agente passa a ler o valor atualizado automaticamente ao iniciar novas sessões.",
    "link": "https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/environmentvariables",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 33
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está configurando um fluxo de agente que usa vários tipos de ações para executar operações e processar dados:\n• Uma ação HTTP deve conectar-se a um serviço externo.\n• Uma ação de dados deve referenciar os dados corretos a serem processados.\n\nAssocie a configuração apropriada a cada tipo de ação. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Entrada e mapeamento" },
      { "label": "Relações de tabelas e chaves" },
      { "label": "Endpoint e autenticação" },
      { "label": "Tempo limite de conexão e política de repetição" }
    ],
    "grupos": [
      "Ação HTTP",
      "Ação de dados"
    ],
    "respostas": {
      "Ação HTTP": ["Endpoint e autenticação"],
      "Ação de dados": ["Entrada e mapeamento"]
    },
    "explicacao": "Uma ação HTTP realiza chamadas REST diretas a serviços externos, exigindo a configuração da URL de destino (endpoint) e do método de autenticação (como chave de API, OAuth ou cabeçalho de autorização). Já uma ação de dados opera sobre registros ou estruturas de dados, requerendo parâmetros de entrada e mapeamento de campos para indicar exatamente quais dados serão processados.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Uma empresa possui agentes no Microsoft Copilot Studio e precisa impedir que eles utilizem conectores não permitidos e fluxos de dados inseguros. Os administradores devem conseguir aplicar controles de governança para prevenir e relatar violações.\n\nO que você deve fazer?",
    "opcoes": [
      "Configurar o Application Insights para coletar telemetria em tempo de execução.",
      "Revisar as perguntas frequentes de segurança para entender as proteções padrão.",
      "Revisar as análises (analytics) do agente para detectar uso arriscado de conectores.",
      "Configurar políticas de dados (DLP)."
    ],
    "resposta": 3,
    "explicacao": "Políticas de dados (políticas de Prevenção contra Perda de Dados — DLP) no Centro de Administração do Power Platform permitem classificar conectores como Corporativos, Não corporativos ou Bloqueados, impedindo de forma ativa fluxos de dados inseguros e conectores não autorizados, além de permitir governança e relatórios de violações. Application Insights e análises do agente oferecem apenas observabilidade retrospectiva sem capacidade de bloqueio, e ler FAQs não aplica controles técnicos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/admin-data-loss-prevention",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 35
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está projetando um fluxo de agente que inclui estágios com intervenção humana (human-in-the-loop) durante a execução.\n\nRequisitos:\n• Deve aguardar uma decisão humana antes de retomar.\n• Deve coletar informações e depois continuar a execução.\n\nAssocie o comportamento de fluxo correto a cada estágio. Cada comportamento pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Aguardar uma resposta e capturar entradas." },
      { "label": "Enviar uma solicitação e continuar imediatamente." },
      { "label": "Enviar uma notificação para aprovação e continuar." },
      { "label": "Aguardar uma resposta e ramificar com base na decisão." }
    ],
    "grupos": [
      "Aprovação",
      "Coleta de informações"
    ],
    "respostas": {
      "Aprovação": ["Aguardar uma resposta e ramificar com base na decisão."],
      "Coleta de informações": ["Aguardar uma resposta e capturar entradas."]
    },
    "explicacao": "No estágio de Aprovação, o fluxo pausa para aguardar a decisão do aprovador (como Aprovar ou Rejeitar) e direciona a lógica para ramificações condicionais conforme o resultado. No estágio de Coleta de informações, o fluxo aguarda o retorno do usuário e captura os dados fornecidos em variáveis para continuidade do processamento. Enviar solicitações ou notificações sem aguardar viola o requisito de pausar até a resposta humana.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/get-started-approvals",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 36
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está criando um tópico de agente no Microsoft Copilot Studio que usa um nó de respostas generativas para responder a perguntas dos usuários com base em fontes de conhecimento autorizadas.\n\nRequisitos do nó de respostas generativas:\n• Usar a mensagem do usuário no nó de respostas generativas.\n• Delimitar o nó do tópico para consultar apenas dados designados.\n• Restringir as respostas a dados corporativos aprovados.\n\nAssocie a configuração apropriada a cada requisito. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Selecionar Pesquisar apenas fontes selecionadas." },
      { "label": "Selecionar Activity.Text no campo Entrada." },
      { "label": "Habilitar orquestração generativa para o agente." },
      { "label": "Desmarcar Permitir que a IA use seu próprio conhecimento geral." }
    ],
    "grupos": [
      "Usar a mensagem do usuário no nó de respostas generativas.",
      "Delimitar o nó do tópico para consultar apenas dados designados.",
      "Restringir as respostas a dados corporativos aprovados."
    ],
    "respostas": {
      "Usar a mensagem do usuário no nó de respostas generativas.": ["Selecionar Activity.Text no campo Entrada."],
      "Delimitar o nó do tópico para consultar apenas dados designados.": ["Selecionar Pesquisar apenas fontes selecionadas."],
      "Restringir as respostas a dados corporativos aprovados.": ["Desmarcar Permitir que a IA use seu próprio conhecimento geral."]
    },
    "explicacao": "Definir Activity.Text no campo Entrada repassa exatamente a mensagem enviada pelo usuário no turno atual ao nó de respostas generativas. Marcar Pesquisar apenas fontes selecionadas limita a busca do nó apenas às fontes configuradas nele, ignorando outras fontes globais. Desmarcar Permitir que a IA use seu próprio conhecimento geral impede que o modelo responda com base em conhecimento paramétrico genérico, restringindo a resposta exclusivamente aos dados corporativos aprovados.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/nlu-boost-node",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 37
  {
    "tipo": "multipla",
    "texto": "Uma empresa está criando um tópico de agente no Microsoft Copilot Studio que deve atender aos seguintes requisitos:\n• Coletar entrada estruturada do usuário em uma única etapa.\n• Armazenar os valores enviados para uso posterior na conversa.\n\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Usar a versão mais recente do esquema de Cartões Adaptáveis (Adaptive Cards) em todos os canais para garantir suporte total a recursos.",
      "Colar o JSON do cartão em um nó de Mensagem para coletar a resposta do usuário.",
      "Adicionar campos de entrada ao cartão e incluir um botão Action.Submit.",
      "Adicionar um nó Perguntar com Cartão Adaptável (Ask with Adaptive Card) ao tópico.",
      "Usar Action.Execute no botão para que o cartão possa executar comandos em vários canais."
    ],
    "respostas": [2, 3],
    "explicacao": "O nó Perguntar com Cartão Adaptável (Ask with Adaptive Card) exibe o cartão, pausa a conversa aguardando o envio do usuário e mapeia automaticamente os valores recebidos para variáveis do tópico. No payload do cartão, é necessário incluir campos de entrada (como Input.Text ou Input.ChoiceSet) e um botão Action.Submit para submeter o formulário estruturado de volta ao tópico. Um nó de Mensagem é unidirecional e não aguarda nem armazena entradas; Action.Execute é usado para ações universais de invocação em canais compatíveis e não substitui o envio de formulário padrão do nó; e forçar a versão mais recente do esquema pode causar falhas de renderização em canais que suportam versões anteriores.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-ask-with-adaptive-card",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 38
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de autenticação, segurança e governança do agente no Copilot Studio:\n• Acesso anônimo é permitido para consultas gerais (como política de bagagem); entrada obrigatória para dados pessoais.\n• A identidade do usuário deve ser usada para acesso a dados; credenciais compartilhadas ou do criador não devem ser usadas.\n• Filtros de moderação de conteúdo de IA Responsável e modificações de prompt personalizadas devem ser aplicados para restringir respostas generativas e evitar violações de política.\n\nVocê precisa avaliar se as decisões atuais de configuração do agente da Blue Yonder estão em conformidade com as políticas de segurança e governança da empresa. Associe o status de conformidade correto a cada decisão de configuração. Cada status pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Em conformidade" },
      { "label": "Fora de conformidade" }
    ],
    "grupos": [
      "O agente permite acesso anônimo para consultas gerais, como políticas de bagagem.",
      "O agente usa pesquisa aberta na web para responder perguntas além do conhecimento interno.",
      "A equipe depende apenas de filtros de conteúdo padrão sem instruções personalizadas de IA Responsável (RAI).",
      "O agente usa uma credencial administrativa compartilhada para todo acesso a dados internos."
    ],
    "respostas": {
      "O agente permite acesso anônimo para consultas gerais, como políticas de bagagem.": ["Em conformidade"],
      "O agente usa pesquisa aberta na web para responder perguntas além do conhecimento interno.": ["Fora de conformidade"],
      "A equipe depende apenas de filtros de conteúdo padrão sem instruções personalizadas de IA Responsável (RAI).": ["Fora de conformidade"],
      "O agente usa uma credencial administrativa compartilhada para todo acesso a dados internos.": ["Fora de conformidade"]
    },
    "explicacao": "Políticas de bagagem constituem informações públicas que podem ser consultadas anonimamente em conformidade com os requisitos. Por outro lado, habilitar pesquisa aberta na web introduz riscos de alucinação e respostas fora das políticas; usar apenas filtros padrão descumpre a obrigação de instruções personalizadas de IA Responsável; e compartilhar uma credencial administrativa para dados internos viola os princípios de privilégio mínimo, rastreabilidade e uso obrigatório da identidade do usuário.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/security-and-governance",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 39
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de segurança e conformidade da Blue Yonder Airlines para o agente no Microsoft Copilot Studio:\n• Implantar o agente no site público, aplicativo móvel e Microsoft Teams com experiência consistente.\n• Políticas de prevenção contra perda de dados (DLP) do Power Platform devem ser aplicadas para bloquear fluxos de dados não autorizados.\n• Filtros de moderação de conteúdo de IA Responsável devem estar habilitados.\n• Modificações de prompt devem impor tom, avisos de isenção de responsabilidade e comportamento de recusa de forma consistente em todas as respostas generativas, evitando edições manuais em tópicos individuais.\n\nVocê precisa implantar o agente no site público e no Microsoft Teams garantindo conformidade com os requisitos de segurança e IA Responsável. Quais duas ações você deve executar antes de disponibilizar o agente em ambos os canais? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Configurar modificações de prompt no nível do sistema para impor tom, avisos de isenção de responsabilidade e comportamento de recusa.",
      "Adicionar manualmente avisos de isenção de responsabilidade em cada tópico antes de publicar.",
      "Incorporar o canal web e depender das configurações no nível do canal para impor a moderação de conteúdo.",
      "Configurar políticas DLP do Power Platform para restringir conectores de dados não autorizados.",
      "Publicar o agente e depois habilitar os filtros de IA Responsável individualmente para cada canal."
    ],
    "respostas": [0, 3],
    "explicacao": "As modificações de prompt no nível do sistema garantem que tom, avisos obrigatórios e comportamento de recusa sejam aplicados globalmente em todos os canais. As políticas DLP do Power Platform atuam como barreira de governança no ambiente para bloquear conectores e fluxos de dados não autorizados. Editar cada tópico manualmente não escala nem cobre respostas generativas globais, e a moderação de conteúdo de IA Responsável é configurada no nível do agente antes da publicação, não por canal após publicar.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/admin-data-loss-prevention",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 40
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de plataforma e controle de conteúdo da Blue Yonder Airlines:\n• Markdown deve ser usado para formatação (por exemplo, negrito e listas com marcadores); HTML não é compatível.\n• Avisos de isenção de responsabilidade devem ser aplicados de forma consistente em todas as respostas generativas.\n• Edições manuais em tópicos individuais devem ser evitadas.\n\nVocê precisa configurar as respostas do agente da Blue Yonder de acordo com os requisitos de controle de conteúdo e plataforma da empresa. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Adicionar o texto obrigatório do aviso de isenção de responsabilidade dentro de cada tópico individual.",
      "Configurar instruções de prompt que incluam o texto do aviso de isenção de responsabilidade.",
      "Usar sintaxe Markdown no conteúdo das respostas.",
      "Inserir formatação HTML diretamente nas respostas dos tópicos.",
      "Duplicar o texto do aviso de isenção de responsabilidade em tópicos reutilizáveis."
    ],
    "respostas": [1, 2],
    "explicacao": "Incluir o aviso de isenção de responsabilidade nas instruções de prompt no nível do sistema garante consistência em todas as respostas generativas sem necessidade de manutenção manual tópico a tópico. O uso de Markdown atende à exigência da plataforma para formatação compatível entre web, aplicativo móvel e Microsoft Teams, enquanto HTML não é compatível e duplicar textos em tópicos viola os requisitos de governança.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-send-message",
    "dominio": "Projetar e planejar soluções de agentes de IA",
    "simulado": "ab-620-bloco01"
  },
  // Questao 41
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nA Blue Yonder Airlines está implantando um agente de IA no Microsoft Copilot Studio sem código personalizado, utilizando apenas recursos nativos da plataforma.\n\nFontes de dados e requisitos de conhecimento:\n• Base de conhecimento de suporte ao cliente: biblioteca do SharePoint com PDFs e documentos de políticas internas.\n• Conteúdo de avisos de viagem (Travel Advisory): API REST fornecida por serviços de parceiros.\n• O agente deve usar métodos escaláveis para integração de conhecimento e não deve depender de tópicos de perguntas e respostas criados manualmente para cada documento.\n\nVocê precisa configurar o agente no Copilot Studio para usar fontes de conhecimento internas e de parceiros externos para responder perguntas sobre os serviços da companhia aérea. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Usar um conector do Microsoft Graph para indexar o conteúdo de avisos de viagem do parceiro.",
      "Escrever pares individuais de perguntas e respostas para cada documento como tópicos separados.",
      "Habilitar pesquisa irrestrita na web para o agente.",
      "Adicionar os documentos de políticas internas como fonte de conhecimento."
    ],
    "respostas": [0, 3],
    "explicacao": "Um conector do Microsoft Graph permite indexar com segurança o conteúdo externo de avisos de viagem do parceiro no índice corporativo para consultas generativas. Adicionar os documentos internos de políticas como fonte de conhecimento nativa permite aplicar recuperação aumentada (RAG) diretamente sobre conteúdo aprovado. Criar pares manuais de perguntas e respostas não escala e contraria os requisitos, e habilitar pesquisa irrestrita na web expõe o agente a informações públicas não verificadas.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-copilot-studio",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 42
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nA Blue Yonder Airlines exige que seu agente de IA no Microsoft Copilot Studio cumpra rigorosas políticas de governança e IA Responsável:\n• Modificações de prompt devem ser adicionadas para impor tom, avisos de isenção de responsabilidade e comportamento de recusa.\n• Avisos de isenção de responsabilidade devem ser aplicados de forma consistente em todas as respostas generativas.\n• Edições manuais em tópicos individuais devem ser evitadas.\n\nVocê precisa garantir que toda resposta gerada por IA do agente no Copilot Studio inclua um aviso de isenção de responsabilidade em conformidade com as políticas da empresa. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Adicionar uma mensagem de saudação que inclua o aviso de isenção de responsabilidade.",
      "Adicionar uma modificação de prompt nas configurações do nó de respostas generativas.",
      "Criar um tópico de aviso de isenção de responsabilidade que sempre seja executado primeiro.",
      "Desabilitar respostas generativas e usar apenas respostas pré-elaboradas.",
      "Editar a primeira mensagem de cada tópico para incluir o aviso de isenção de responsabilidade."
    ],
    "respostas": [1, 2],
    "explicacao": "Adicionar uma modificação de prompt nas configurações do nó de respostas generativas instrui o modelo a aplicar o aviso obrigatório em cada resposta gerada dinamicamente. Criar um tópico dedicado que sempre seja executado primeiro estabelece uma camada consistente de inicialização/interceptação antes do envio das respostas ao usuário. Uma saudação simples aparece apenas uma vez no início da conversa, desabilitar respostas generativas inviabiliza o uso escalável da base de conhecimento e editar manualmente cada tópico viola os requisitos técnicos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/nlu-boost-node",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 43
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Blue Yonder Airlines\n\nRequisitos de identidade e acesso do agente no Microsoft Copilot Studio:\n• Clientes: acesso anônimo permitido para consultas gerais (como status de voo e política de bagagem); autenticação obrigatória para acesso a dados pessoais (como reservas e pontos de fidelidade).\n• Equipe interna: autenticação via Microsoft Entra ID no Microsoft Teams.\n• A identidade do usuário deve ser usada para acesso a dados; credenciais compartilhadas ou do criador do agente não devem ser usadas.\n\nAssocie o requisito de autenticação correto a cada cenário de interação do usuário. Cada requisito pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Permitir acesso anônimo." },
      { "label": "Exigir entrada do cliente usando uma conta." },
      { "label": "Exigir entrada do agente interno usando o Microsoft Entra ID." },
      { "label": "Usar as credenciais do autor do agente para chamadas de dados autenticadas." }
    ],
    "grupos": [
      "Um cliente pergunta: \"Qual é a franquia de bagagem para voos internacionais?\"",
      "Um cliente pergunta: \"Posso revisar minhas próximas viagens?\"",
      "Um agente de suporte interno acessa o agente do Copilot pelo Microsoft Teams para consultar o perfil de um membro do programa de fidelidade."
    ],
    "respostas": {
      "Um cliente pergunta: \"Qual é a franquia de bagagem para voos internacionais?\"": ["Permitir acesso anônimo."],
      "Um cliente pergunta: \"Posso revisar minhas próximas viagens?\"": ["Exigir entrada do cliente usando uma conta."],
      "Um agente de suporte interno acessa o agente do Copilot pelo Microsoft Teams para consultar o perfil de um membro do programa de fidelidade.": ["Exigir entrada do agente interno usando o Microsoft Entra ID."]
    },
    "explicacao": "A franquia de bagagem é uma informação pública geral e deve permanecer disponível com acesso anônimo. Consultar próximas viagens envolve dados pessoais e registros privados de reserva, exigindo autenticação da conta do cliente. O representante de suporte interno operando no Microsoft Teams deve autenticar-se com Microsoft Entra ID para acessar perfis corporativos de fidelidade, nunca utilizando credenciais do autor do agente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/configuration-end-user-authentication",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 44
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa possui um conector personalizado já aprovado e disponível no ambiente. Um criador deseja que um agente no Microsoft Copilot Studio chame esse conector durante uma conversa para recuperar informações de um sistema interno.\n\nRequisitos da solução:\n• O agente deve disponibilizar o conector para etapas de tópicos.\n• O agente deve executar a chamada do conector com uma conexão válida.\n• A chamada do conector deve receber os valores de entrada necessários em tempo de execução.\n\nAssocie a configuração correta a cada requisito para usar o conector personalizado como ferramenta. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Mapear variáveis do tópico para as entradas da ferramenta." },
      { "label": "Adicionar o conector como uma ferramenta no agente." },
      { "label": "Adicionar o conector como uma fonte de conhecimento." },
      { "label": "Criar ou reutilizar uma conexão para o conector." }
    ],
    "grupos": [
      "O agente deve disponibilizar o conector para etapas de tópicos.",
      "O agente deve executar a chamada do conector com uma conexão válida.",
      "A chamada do conector deve receber os valores de entrada necessários em tempo de execução."
    ],
    "respostas": {
      "O agente deve disponibilizar o conector para etapas de tópicos.": ["Adicionar o conector como uma ferramenta no agente."],
      "O agente deve executar a chamada do conector com uma conexão válida.": ["Criar ou reutilizar uma conexão para o conector."],
      "A chamada do conector deve receber os valores de entrada necessários em tempo de execução.": ["Mapear variáveis do tópico para as entradas da ferramenta."]
    },
    "explicacao": "Adicionar o conector como ferramenta no agente torna-o selecionável nas etapas de criação de tópicos. Criar ou reutilizar uma conexão fornece o contexto de autenticação válido exigido pelo sistema interno. Mapear variáveis do tópico para as entradas da ferramenta garante que os dados coletados na conversa sejam passados dinamicamente à API durante a execução.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/advanced-connectors",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 45
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa precisa fundamentar (ground) as respostas de um agente no Microsoft Copilot Studio usando dados corporativos em tempo real de um sistema compatível por meio de um conector do Microsoft Power Platform.\n\nRequisitos:\n• Autenticar usando uma conexão válida.\n• Adicionar o conector como uma fonte de conhecimento em tempo real.\n• Selecionar as tabelas para fundamentação de conhecimento.\n\nEm qual ordem você deve executar as ações na interface do Copilot Studio para adicionar o conector do Power Platform como fonte de conhecimento em tempo real?",
    "itens": [
      { "label": "Selecionar Entrar e criar uma nova conexão ou reutilizar uma conexão existente." },
      { "label": "Selecionar as tabelas a serem incluídas como fonte de conhecimento." },
      { "label": "Selecionar Adicionar conhecimento na experiência de Conhecimento do agente." },
      { "label": "Selecionar o conector em tempo real na caixa de diálogo Adicionar conhecimento." },
      { "label": "Selecionar Adicionar ao agente para concluir a conexão." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Selecionar Adicionar conhecimento na experiência de Conhecimento do agente."],
      "2": ["Selecionar o conector em tempo real na caixa de diálogo Adicionar conhecimento."],
      "3": ["Selecionar Entrar e criar uma nova conexão ou reutilizar uma conexão existente."],
      "4": ["Selecionar as tabelas a serem incluídas como fonte de conhecimento."],
      "5": ["Selecionar Adicionar ao agente para concluir a conexão."]
    },
    "explicacao": "A partir da área de Conhecimento do agente, inicia-se selecionando Adicionar conhecimento, escolhe-se o conector em tempo real desejado, realiza-se o login criando ou reutilizando uma conexão autenticada, selecionam-se as tabelas que ficarão disponíveis para consulta e, por fim, confirma-se em Adicionar ao agente para ativar o grounding dinâmico.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-add-connectors",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 46
  {
    "tipo": "comboboxs",
    "texto": "Você implanta um agente no Microsoft Copilot Studio que aciona um fluxo da nuvem (cloud flow) para atualizar registros de clientes no Microsoft Dataverse. Após a implantação, várias execuções falham devido a um problema temporário de autenticação e o fluxo continua sendo acionado, gerando novas falhas.\n\nSelecione a ação de monitoramento e gerenciamento apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "Interromper execuções adicionais com falha durante a solução de problemas.",
        "opcoes": [
          "Excluir o fluxo.",
          "Desabilitar o fluxo.",
          "Cancelar a execução mais recente.",
          "Modificar a condição do gatilho."
        ],
        "resposta": 1
      },
      {
        "requisito": "Processar uma execução que falhou após resolver o problema de autenticação.",
        "opcoes": [
          "Reiniciar o fluxo.",
          "Atualizar o fluxo.",
          "Reenviar a execução.",
          "Recriar o gatilho."
        ],
        "resposta": 2
      },
      {
        "requisito": "Validar imediatamente após a resolução se as execuções mais recentes foram bem-sucedidas.",
        "opcoes": [
          "Republicar o fluxo.",
          "Revisar o histórico de atividades.",
          "Exportar o fluxo para uma solução.",
          "Inspecionar o resumo de Análise (Analytics)."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Desabilitar o fluxo pausa temporariamente o disparo de novas execuções enquanto o problema de credenciais é resolvido, sem excluir a automação. Reenviar a execução (Resubmit) reprocessa uma instância falha com os mesmos dados de entrada após corrigir a conexão. Revisar o histórico de atividades exibe imediatamente o status individual (Bem-sucedido ou Com falha) das execuções mais recentes.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/fix-flow-failures",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  },
  // Questao 47
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está preparando um fluxo de agente (agent flow) para que ele possa ser invocado por um agente durante conversas.\n\nRequisitos:\n• O agente deve conseguir acionar o fluxo.\n• O fluxo do agente deve ser verificado antes do uso.\n\nEm qual ordem você deve executar as ações para preparar o fluxo do agente?",
    "itens": [
      { "label": "Configurar o gatilho de invocação que permite ao agente chamar o fluxo do agente." },
      { "label": "Disponibilizar o fluxo do agente para uso pelo agente." },
      { "label": "Validar o comportamento do fluxo do agente com execuções de teste representativas." },
      { "label": "Configurar as ações que implementam o comportamento necessário." },
      { "label": "Criar um novo artefato de fluxo de agente no ambiente." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Criar um novo artefato de fluxo de agente no ambiente."],
      "2": ["Configurar o gatilho de invocação que permite ao agente chamar o fluxo do agente."],
      "3": ["Configurar as ações que implementam o comportamento necessário."],
      "4": ["Validar o comportamento do fluxo do agente com execuções de teste representativas."],
      "5": ["Disponibilizar o fluxo do agente para uso pelo agente."]
    },
    "explicacao": "Primeiro cria-se o artefato do fluxo no ambiente do Power Platform. Em seguida, configura-se o gatilho de invocação definindo as entradas esperadas do agente. Depois, implementam-se as ações da lógica de negócios, valida-se o fluxo por meio de testes representativos e, por último, disponibiliza-se o fluxo para ser descoberto e invocado pelo agente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 48
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa utiliza um fluxo de agente que ocasionalmente requer intervenção humana (human-in-the-loop) antes de continuar a execução. Algumas ações automatizadas devem pausar até que uma pessoa forneça uma decisão ou informação adicional.\n\nSelecione a configuração apropriada para cada requisito do fluxo.",
    "pares": [
      {
        "requisito": "Capturar uma resposta humana para uso na lógica posterior (downstream).",
        "opcoes": [
          "Enviar uma notificação a um usuário.",
          "Usar as saídas de resposta da ação nas etapas subsequentes.",
          "Habilitar o registro de análise (analytics) para a resposta."
        ],
        "resposta": 1
      },
      {
        "requisito": "Continuar o processamento na mesma execução do fluxo após o envio da resposta.",
        "opcoes": [
          "Republicar o fluxo após o envio da decisão.",
          "Acionar uma nova execução do fluxo quando uma resposta for recebida.",
          "Permitir que a ação aguarde e retorne uma resposta antes de continuar."
        ],
        "resposta": 2
      },
      {
        "requisito": "Aguardar uma decisão manual antes de prosseguir.",
        "opcoes": [
          "Adicionar uma ação de aprovação humana.",
          "Adicionar um gatilho manual ao fluxo.",
          "Enviar uma mensagem solicitando entrada."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Usar as saídas da ação de resposta em etapas subsequentes disponibiliza o resultado e os comentários do revisor para decisões condicionais posteriores. Configurar a ação para aguardar e retornar a resposta mantém a mesma instância do fluxo pausada até o envio humano, retomando o processamento sem disparar outra execução. Adicionar uma ação de aprovação humana cria o ponto de verificação auditável que exige decisão manual.",
    "link": "https://learn.microsoft.com/pt-br/power-automate/get-started-approvals",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 49
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa usa um agente que invoca um fluxo de agente para trocar informações durante uma conversa. A empresa exige que o agente envie dados para o fluxo e receba resultados estruturados de volta na mesma execução do fluxo.\n\nSelecione a configuração apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "Capturar os dados fornecidos pelo agente.",
        "opcoes": [
          "Usar uma variável interna.",
          "Adicionar um parâmetro de entrada de texto.",
          "Armazenar valores apenas no tópico."
        ],
        "resposta": 1
      },
      {
        "requisito": "Retornar resultados de dados ao agente.",
        "opcoes": [
          "Registrar valores no histórico de execuções.",
          "Armazenar valores apenas no fluxo.",
          "Adicionar um parâmetro de saída de texto."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Adicionar um parâmetro de entrada no gatilho do fluxo cria a interface necessária para capturar variáveis enviadas pelo agente durante a conversa. Adicionar um parâmetro de saída no bloco de resposta do fluxo retorna os dados processados ao contexto conversacional do agente na mesma execução.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 50
  {
    "tipo": "dragdrop",
    "texto": "Você está configurando um agente no Microsoft Copilot Studio para uma organização que utiliza Microsoft Dataverse, Dynamics 365 e SharePoint Online. O agente deve recuperar informações de sistemas corporativos e documentos internos.\n\nAssocie a solução de recuperação de dados apropriada a cada requisito. Cada solução pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Criar uma resposta manual no tópico." },
      { "label": "Conectar-se a um conector do Power Platform." },
      { "label": "Carregar um arquivo na Base de Conhecimento do agente." },
      { "label": "Configurar uma resposta generativa sem dados corporativos." }
    ],
    "grupos": [
      "Recuperar o saldo atual de uma conta de cliente armazenada no Dataverse.",
      "Recuperar o status de envio em tempo real de um pedido que é atualizado ao longo do dia no Dynamics 365.",
      "Responder a perguntas com base no conteúdo de um documento PDF estático de políticas.",
      "Fornecer uma mensagem de boas-vindas que NÃO dependa de dados corporativos."
    ],
    "respostas": {
      "Recuperar o saldo atual de uma conta de cliente armazenada no Dataverse.": ["Conectar-se a um conector do Power Platform."],
      "Recuperar o status de envio em tempo real de um pedido que é atualizado ao longo do dia no Dynamics 365.": ["Conectar-se a um conector do Power Platform."],
      "Responder a perguntas com base no conteúdo de um documento PDF estático de políticas.": ["Carregar um arquivo na Base de Conhecimento do agente."],
      "Fornecer uma mensagem de boas-vindas que NÃO dependa de dados corporativos.": ["Criar uma resposta manual no tópico."]
    },
    "explicacao": "Tanto o saldo de conta no Dataverse quanto o status de envio em tempo real no Dynamics 365 são dados transacionais dinâmicos que devem ser consultados diretamente via conector do Power Platform. Para um PDF estático de políticas, o carregamento na Base de Conhecimento do agente permite indexação e recuperação generativa (RAG). Já uma mensagem fixa de boas-vindas independe de sistemas corporativos e deve ser configurada como resposta manual no tópico.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/knowledge-copilot-studio",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Um agente chama um fluxo e exige que valores de saída estruturados sejam retornados. No entanto, o agente está recebendo valores inesperados ou vazios.\n\nVocê precisa configurar o agente para que os dados sejam trocados corretamente entre o agente e o fluxo. O que você deve fazer?",
    "opcoes": [
      "Validar as definições de parâmetros.",
      "Alterar o esquema do gatilho.",
      "Revisar o histórico de execuções do fluxo.",
      "Adicionar uma ação Analisar JSON (Parse JSON) dentro do fluxo.",
      "Republicar o agente."
    ],
    "resposta": 0,
    "explicacao": "A troca de dados estruturados entre um agente e um fluxo depende do alinhamento exato de nomes, diferenciação de maiúsculas/minúsculas e tipos de dados nos parâmetros de saída. Validar as definições de parâmetros corrige o desalinhamento de contrato que causa valores vazios ou inesperados. O esquema do gatilho trata apenas entradas, o histórico apenas observa a execução, Parse JSON atua internamente no fluxo e republicar não corrige mapeamentos incorretos.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 52
  {
    "tipo": "unica",
    "texto": "Uma empresa está criando um agente no Microsoft Copilot Studio que deve atender aos seguintes requisitos:\n• As respostas devem ser fundamentadas (grounded) em conteúdo interno aprovado.\n• O agente deve conseguir recuperar informações de fontes de dados configuradas dentro de um tópico.\n\nVocê precisa configurar o agente para que as respostas do tópico sejam fundamentadas em fontes de dados personalizadas. O que você deve configurar?",
    "opcoes": [
      "Habilitar análises (analytics) para revisar quais tópicos os usuários acionam com mais frequência.",
      "Adicionar um prompt personalizado orientando o agente a responder apenas com base em dados da empresa.",
      "Configurar fontes de conhecimento em um nó de respostas generativas.",
      "Adicionar o SharePoint como fonte de conhecimento apenas no nível do agente.",
      "Aumentar o limite de comprimento da resposta para melhorar a completude das respostas."
    ],
    "resposta": 2,
    "explicacao": "Configurar as fontes de conhecimento diretamente em um nó de respostas generativas dentro do tópico permite definir o escopo exato dos repositórios aprovados a serem consultados naquela ramificação da conversa. Análises servem para telemetria, prompts personalizados não realizam busca em fontes externas, configurar apenas no nível do agente não aplica regras específicas de tópico e aumentar o tamanho da resposta não habilita grounding.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/nlu-boost-node",
    "dominio": "Configurar fontes de conhecimento e grounding",
    "simulado": "ab-620-bloco01"
  },
  // Questao 53
  {
    "tipo": "dragdrop",
    "texto": "Uma empresa está criando um tópico de agente no Microsoft Copilot Studio que deve recuperar informações de status em tempo real de uma API REST externa usando um nó Enviar solicitação HTTP (Send HTTP request).\n\nRequisitos do tópico:\n• A solicitação deve incluir o cabeçalho de autenticação necessário.\n• A solicitação deve chamar o endpoint usando o método HTTP correto.\n• A resposta deve ser configurada com um tipo de dados apropriado com base em um esquema e salva para que o tópico possa reutilizar os valores retornados.\n\nAssocie a configuração correta a cada requisito do nó Enviar solicitação HTTP. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Adicionar os cabeçalhos necessários à solicitação HTTP." },
      { "label": "Definir o método como GET na solicitação HTTP." },
      { "label": "Selecionar o tipo de dados JSON e salvar a resposta em uma variável." },
      { "label": "Definir o método como POST e enviar JSON no corpo da solicitação." }
    ],
    "grupos": [
      "Configurar a autenticação para a solicitação.",
      "Selecionar o método HTTP correto para recuperar dados.",
      "Configurar o tratamento de dados estruturados e o armazenamento de dados para reutilização no tópico."
    ],
    "respostas": {
      "Configurar a autenticação para a solicitação.": ["Adicionar os cabeçalhos necessários à solicitação HTTP."],
      "Selecionar o método HTTP correto para recuperar dados.": ["Definir o método como GET na solicitação HTTP."],
      "Configurar o tratamento de dados estruturados e o armazenamento de dados para reutilização no tópico.": ["Selecionar o tipo de dados JSON e salvar a resposta em uma variável."]
    },
    "explicacao": "Em solicitações HTTP personalizadas, credenciais como chaves de API ou tokens Bearer são enviadas por meio de cabeçalhos HTTP. O método GET é o verbo REST apropriado para recuperar informações sem alterar dados no servidor. Selecionar o tipo de dados JSON e salvar a resposta em uma variável permite analisar o payload estruturado e reutilizar seus campos em nós subsequentes do tópico.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-http-node",
    "dominio": "Criar fluxos de agentes, tópicos e integrações",
    "simulado": "ab-620-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Uma empresa está implantando um agente para seus funcionários com os seguintes requisitos:\n• O acesso deve ser restrito apenas a funcionários internos.\n• A autenticação do usuário final deve ser obrigatória.\n\nVocê precisa configurar o agente de acordo com os requisitos da empresa. O que você deve fazer?",
    "opcoes": [
      "Selecionar Autenticar com Microsoft Entra ID para o agente.",
      "Habilitar Exigir Acesso Seguro na segurança do canal Web.",
      "Publicar o agente como uma experiência de site público.",
      "Selecionar Autenticar com conta pessoal para o agente."
    ],
    "resposta": 0,
    "explicacao": "Selecionar Autenticar com Microsoft Entra ID exige login com credenciais corporativas do locatário da organização, garantindo que apenas funcionários internos possam acessar o agente, além de habilitar integração nativa com logon único (SSO), Acesso Condicional e MFA. As demais opções não restringem o acesso ao diretório corporativo interno ou expõem o agente publicamente.",
    "link": "https://learn.microsoft.com/pt-br/microsoft-copilot-studio/configuration-end-user-authentication",
    "dominio": "Gerenciar autenticação, segurança, ALM e implantação",
    "simulado": "ab-620-bloco01"
  }
];