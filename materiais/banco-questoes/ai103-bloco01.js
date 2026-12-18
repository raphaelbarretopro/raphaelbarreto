export const questoes = [
  // Questao 01
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Contoso, Ltd.\n\nVisão Geral:\nA Contoso, Ltd. é uma empresa multinacional de varejo que cria, implanta e gerencia soluções de IA generativa e baseadas em agentes usando o Microsoft Foundry.\n\nAmbiente Existente:\n• Identidade: A Contoso usa o Microsoft Entra ID para gerenciamento de identidade, autenticação e autorização. A equipe Agent1Dev Team otimiza e mantém soluções de IA; a equipe Agent1Test Team valida as soluções antes da implantação.\n• Ambiente Generativo: A implantação do Microsoft Foundry contém dois projetos: Project1 e Project2. O Project1 está implantado em uma região do Azure localizada na União Europeia (UE) e contém um agente de suporte ao cliente chamado Agent1, que usa uma implantação de modelo base (sem pipeline de avaliação de segurança, fluxos de aprovação de ferramentas ou restrições de memória configurados). O Project2 contém um modelo de geração de vídeo para a equipe de marketing.\n• Dados: A conta do Azure Blob Storage chamada storage1 armazena fichas detalhadas de produtos em PDF.\n\nRequisitos Técnicos:\n• A implantação de modelo usada pelo Agent1 deve suportar cargas de trabalho de IA generativa escaláveis e de alta taxa de transferência, dimensionando dinamicamente para lidar com tráfego variável de suporte ao cliente, sem exigir capacidade de taxa de transferência reservada.\n• As fichas de produtos devem ser processadas por um pipeline de indexação com busca semântica e vetorial para gerar respostas relevantes, completas e precisas.\n• A versão do modelo usada pelo Agent1 deve permanecer consistente para garantir respostas estáveis.\n• Os dados processados pelo modelo devem permanecer dentro da União Europeia (UE).\n\nPergunta:\nVocê precisa configurar a implantação de modelo para o Agent1 a fim de atender aos requisitos técnicos. O que você deve configurar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tipo de implantação (Deployment type):",
        "opcoes": [
          "Standard",
          "Global Standard",
          "Global Provisioned"
        ],
        "resposta": 0
      },
      {
        "requisito": "Política de atualização de versão (Version update policy):",
        "opcoes": [
          "Quando a versão atual expirar (Once the current version expires)",
          "Desativar atualizações automáticas de versão de modelo (Opt out of automatic model version upgrades)",
          "Atualizar assim que uma nova versão padrão ficar disponível (Upgrade once a new default version becomes available)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O tipo de implantação Standard atende ao modelo de pagamento conforme o uso (pay-as-you-go), dimensionando dinamicamente para tráfego variável sem exigir unidades de taxa de transferência provisionadas (PTUs) reservadas, ao mesmo tempo em que mantém o processamento dos dados na região configurada (dentro da UE). As opções Global Standard e Global Provisioned roteiam o tráfego globalmente, violando o requisito de residência de dados na UE, e a opção Provisioned ainda exige capacidade reservada.\n\nPara a política de atualização de versão, selecionar \"Quando a versão atual expirar\" mantém a versão do modelo estável e previsível durante todo o seu ciclo de suporte, evitando mudanças inesperadas de comportamento que ocorreriam com a atualização imediata para novas versões padrão.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/foundry-models/concepts/deployment-types",
    "dominio": "Planejar e gerenciar soluções de IA no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 02
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.\n\nVisão Geral e Ambiente:\nA Contoso, Ltd. gerencia no Microsoft Foundry o projeto Project1 (implantado na UE), que hospeda o agente de suporte ao cliente Agent1. As fichas de produtos em PDF estão armazenadas na conta do Azure Blob Storage storage1.\n\nRequisitos de Segurança e Conformidade:\n• Chaves de API NÃO devem ser usadas para acessar modelos implantados no Foundry.\n• O acesso aos recursos do Azure deve seguir o princípio do privilégio mínimo, com autenticação via Microsoft Entra.\n• O acesso ao Project1 deve ser atribuído aos grupos de segurança SC_Agent1_Dev e SC_Agent1_Test.\n• O Agent1 nunca deve revelar informações de clientes, mesmo que um documento com dados de clientes seja adicionado erroneamente ao repositório de fichas de produtos em storage1.\n• As fichas de produtos podem conter imagens com texto incorporado. O Agent1 deve ser protegido contra instruções maliciosas potencialmente ocultas nessas imagens.\n\nPergunta:\nVocê precisa configurar o Agent1 para atender aos requisitos de segurança e conformidade. O que você deve usar?",
    "opcoes": [
      "Filtragem de conteúdo de automutilação (self-harm content filtering)",
      "Escudos de prompt (Prompt Shields)",
      "Detecção de informações de identificação pessoal (PII)",
      "Filtragem de conteúdo de violência (violence content filtering)"
    ],
    "resposta": 1,
    "explicacao": "Os Escudos de prompt (Prompt Shields) do Azure AI Content Safety são projetados para detectar e mitigar ataques de injeção de prompt diretos (vindos do usuário) e indiretos (ocultos em documentos de terceiros ou em texto incorporado em imagens), protegendo o Agent1 contra instruções maliciosas escondidas nas fichas de produtos. A filtragem de automutilação e a filtragem de violência tratam categorias de dano de conteúdo gerado/recebido, mas não impedem manipulação por instruções ocultas. Embora a detecção de PII ajude a identificar dados pessoais, o foco principal de defesa ativa contra instruções maliciosas e manipulação do comportamento do agente é atendido pelos Prompt Shields.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/content-safety/concepts/jailbreak-detection",
    "dominio": "Implementar segurança e governança de IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você está planejando um projeto do Microsoft Foundry chamado Project1 que conterá vários agentes. Cada agente acessará o mesmo recurso do Azure AI Search.\nVocê precisa recomendar uma solução para gerenciar centralmente as credenciais do Azure AI Search dentro do Project1. A solução deve ser implementada em todos os agentes.\nO que você deve recomendar?",
    "opcoes": [
      "Habilitar o controle de acesso baseado em função (RBAC) para o recurso do Azure AI Search.",
      "Desabilitar o controle de acesso baseado em chave no recurso do Azure AI Search.",
      "Adicionar uma conexão ao recurso do Azure AI Search.",
      "Criar um ponto de extremidade privado gerenciado que se conecta ao recurso do Azure AI Search."
    ],
    "resposta": 2,
    "explicacao": "Adicionar uma conexão (connection) ao recurso do Azure AI Search dentro do projeto Project1 no Microsoft Foundry permite centralizar a configuração e o gerenciamento de credenciais em um único ponto, compartilhado por todos os agentes do projeto sem duplicação ou exposição em código. O RBAC define permissões de acesso, mas não consolida a configuração de conexão entre os agentes; desabilitar acesso por chave não centraliza credenciais por si só; e um ponto de extremidade privado gerenciado trata apenas de isolamento de rede.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/how-to/connections-add",
    "dominio": "Planejar e gerenciar soluções de IA no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 04
  {
    "tipo": "simnao",
    "texto": "Sua empresa está realizando um piloto de um agente de suporte ao cliente em um projeto do Microsoft Foundry chamado Project1. O Project1 está conectado a um recurso existente do Application Insights, e a equipe de suporte analisa as execuções na guia Traces (Rastreamentos).\n\nO Foundry Agent Service está configurado para executar as seguintes ações:\n• Recuperar a cadeia de conexão do Application Insights chamando project_client.telemetry.get_application_insights_connection_string().\n• Chamar configure_azure_monitor(connection_string=...) para habilitar a telemetria.\n\nUm serviço LangChain separado está configurado para usar OpenTelemetry com as seguintes definições:\n• Usa AzureAIOpenTelemetryTracer(connection_string=..., enable_content_recording=False).\n• Passa o rastreador usando config={\"callbacks\": [azure_tracer]}.\n\nA política da empresa estabelece os seguintes requisitos:\n• A telemetria do LangChain e do OpenTelemetry deve ser distinguível dentro do mesmo recurso do Application Insights.\n• Segredos e credenciais NÃO devem ser armazenados em prompts, argumentos de ferramentas ou atributos de span.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O serviço LangChain aparecerá na guia Traces (Rastreamentos) sem a configuração de um rastreador (tracer).",
      "Definir valores diferentes de OTEL_SERVICE_NAME separa os serviços no Application Insights.",
      "Ao usar enable_content_recording=False, prompts e dados de ferramentas serão capturados na telemetria."
    ],
    "respostas": [false, true, false],
    "explicacao": "Afirmação 1 (Não): O rastreamento com OpenTelemetry exige instrumentação explícita; sem configurar e anexar um rastreador (como AzureAIOpenTelemetryTracer ou configure_azure_monitor), nenhum span do serviço LangChain será capturado ou enviado ao Application Insights.\n\nAfirmação 2 (Sim): A variável de ambiente OTEL_SERVICE_NAME define o nome lógico do serviço nos dados de telemetria do OpenTelemetry, permitindo separar, filtrar e visualizar cada serviço de forma distinta no Application Insights.\n\nAfirmação 3 (Não): Definir enable_content_recording=False desabilita a gravação do conteúdo de prompts, respostas e cargas úteis de ferramentas nos atributos dos spans, protegendo dados sensíveis e credenciais contra registro em logs.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/how-to/develop/trace-application",
    "dominio": "Monitorar, avaliar e observar aplicativos e agentes de IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 05
  {
    "tipo": "dragdrop",
    "texto": "Você tem um projeto do Microsoft Foundry que processa documentos de compras enviados por fornecedores.\nVocê precisa implementar dois pipelines usando o Azure Content Understanding in Foundry Tools. A solução deve atender aos seguintes requisitos:\n• Incluir um pipeline chamado Pipeline1 que ofereça suporte ao processamento econômico e de alto volume de faturas em PDF independentes.\n• Incluir um pipeline chamado Pipeline2 que ofereça suporte à validação entre documentos usando raciocínio em várias etapas e dados de referência.\n\nComo você deve configurar cada pipeline? Associe as configurações apropriadas aos pipelines corretos. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Tarefa de vários arquivos no modo Pro (Multi-file task in pro mode)" },
      { "label": "Tarefa de vários arquivos no modo Standard (Multi-file task in standard mode)" },
      { "label": "Tarefa de arquivo único no modo Pro (Single-file task in pro mode)" },
      { "label": "Tarefa de arquivo único no modo Standard (Single-file task in standard mode)" }
    ],
    "grupos": [
      "Pipeline1:",
      "Pipeline2:"
    ],
    "respostas": {
      "Pipeline1:": ["Tarefa de arquivo único no modo Standard (Single-file task in standard mode)"],
      "Pipeline2:": ["Tarefa de vários arquivos no modo Pro (Multi-file task in pro mode)"]
    },
    "explicacao": "Para o Pipeline1, a opção correta é \"Tarefa de arquivo único no modo Standard\", pois faturas independentes em alto volume são processadas individualmente com menor custo computacional e extração padronizada eficiente. Para o Pipeline2, a opção correta é \"Tarefa de vários arquivos no modo Pro\", já que o modo Pro foi projetado para correlacionar vários arquivos em conjunto, executar raciocínio em múltiplas etapas e validar informações entre documentos usando dados de referência.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/content-understanding/overview",
    "dominio": "Implementar soluções de conteúdo, fala e busca em IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 06
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma aplicação Python chamada App1 que se integra a um projeto do Microsoft Foundry chamado Project1.\nVocê precisa garantir que a App1 atenda aos seguintes requisitos:\n• Autentique-se usando uma identidade gerenciada do Microsoft Entra.\n• Envie prompts a um modelo implantado usando a Azure OpenAI Responses API.\n\nAnalise o trecho de código Python abaixo e selecione as opções apropriadas para preencher [Espaço 1] e [Espaço 2]:\n\nfrom azure.identity import DefaultAzureCredential\nfrom azure.ai.projects import AIProjectClient\n\ncredential = [Espaço 1]()\n\nproject_client = AIProjectClient(\n    endpoint=\"https://contosoai.services.ai.azure.com/api/projects/project1\",\n    credential=credential,\n)\n\nwith project_client.get_openai_client() as openai_client:\n    response = openai_client.responses.[Espaço 2](\n        model=\"trail-guide-chat\",\n        input=\"Create a 3-day hiking itinerary near Seattle.\",\n    )\n    print(response.output_text)",
    "pares": [
      {
        "requisito": "Espaço 1 — Inicialização da credencial (credential = [Espaço 1]()):",
        "opcoes": [
          "AzureKeyCredential",
          "ClientSecretCredential",
          "DefaultAzureCredential"
        ],
        "resposta": 2
      },
      {
        "requisito": "Espaço 2 — Método da API Responses (openai_client.responses.[Espaço 2](...)):",
        "opcoes": [
          "compact",
          "create",
          "retrieve"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No Espaço 1, utiliza-se DefaultAzureCredential, que já está importada no início do script e oferece suporte automático à autenticação via identidade gerenciada do Microsoft Entra em ambientes Azure (além de credenciais locais de desenvolvimento), dispensando chaves de API ou segredos de cliente. No Espaço 2, o método create (openai_client.responses.create) é o método padrão da Responses API para enviar um prompt de entrada ao modelo e gerar uma nova resposta.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/openai/how-to/responses",
    "dominio": "Desenvolver agentes e fluxos de trabalho no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 07
  {
    "tipo": "comboboxs",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um fluxo de trabalho (workflow) para um processo de triagem de suporte ao cliente.\nVocê possui um nó \"Ask a question\" (Fazer uma pergunta) que armazena as respostas do usuário em uma variável local chamada Var01.\nVocê precisa criar as seguintes expressões em Power Fx:\n• Uma expressão de condição If/else que garanta que Var01 contenha um valor.\n• Uma expressão de \"Send message\" (Enviar mensagem) que retorne a resposta armazenada do usuário em letras maiúsculas.\n\nComo você deve configurar as expressões? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Expressão de condição If/else:",
        "opcoes": [
          "IsBlank(Local.Var01)",
          "IsEmpty(Local.Var01)",
          "Not(IsBlank(Local.Var01))"
        ],
        "resposta": 2
      },
      {
        "requisito": "Expressão de Send message (Enviar mensagem):",
        "opcoes": [
          "{Local.Var01}",
          "{Upper(Local.Var01)}",
          "{Upper(Var01)}"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Na condição If/else, IsBlank(Local.Var01) retorna verdadeiro quando a variável está em branco; envolvê-la com Not() — resultando em Not(IsBlank(Local.Var01)) — garante que a condição seja verdadeira somente quando houver um valor preenchido (IsEmpty é voltada para tabelas/coleções). Na expressão de envio de mensagem, a interpolação entre chaves com a função Upper() e o escopo explícito Local. — {Upper(Local.Var01)} — converte corretamente o texto armazenado na variável local para letras maiúsculas.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/overview",
    "dominio": "Desenvolver agentes e fluxos de trabalho no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 08
  {
    "tipo": "comboboxs",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente de suporte ao cliente criado com o Foundry Agent Service.\nO agente faz upload de capturas de tela enviadas pelos usuários para o Azure Storage por meio de uma ferramenta de chamados (ticketing tool) e recebe uma URL de blob para raciocínio adicional.\nVocê precisa usar a moderação de imagens durante as execuções do agente e impedir que conteúdo prejudicial seja retornado. O Azure AI Content Safety deve acessar as imagens usando a URL do blob. A solução deve seguir o princípio do privilégio mínimo.\n\nO que você deve configurar para o Content Safety? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Guardrails (Proteções):",
        "opcoes": [
          "Selecionar Tool call (Chamada de ferramenta) e definir Action (Ação) como Block (Bloquear).",
          "Selecionar User input (Entrada do usuário) e Output (Saída) e definir Action (Ação) como Annotate (Anotar).",
          "Selecionar User input (Entrada do usuário) e Tool response (Resposta da ferramenta) e definir Action (Ação) como Annotate (Anotar).",
          "Selecionar User input (Entrada do usuário), Output (Saída), Tool response (Resposta da ferramenta) e Tool call (Chamada de ferramenta) e definir Action (Ação) como Block (Bloquear)."
        ],
        "resposta": 3
      },
      {
        "requisito": "Acesso ao armazenamento (Storage access):",
        "opcoes": [
          "Chaves de acesso da conta de armazenamento (Storage account access keys)",
          "Uma identidade atribuída pelo usuário com a função Storage Queue Data Contributor",
          "Uma identidade gerenciada atribuída pelo sistema com a função Storage Blob Data Reader",
          "Uma identidade gerenciada atribuída pelo sistema com a função Storage Blob Data Contributor"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para impedir que conteúdo prejudicial seja processado ou retornado em qualquer etapa da execução do agente (incluindo entradas do usuário, chamadas e respostas de ferramentas com URLs de blob e saída final), os guardrails devem cobrir User input, Output, Tool response e Tool call com a ação definida como Block (a ação Annotate apenas marca o conteúdo sem bloqueá-lo).\n\nPara o acesso ao armazenamento seguindo o princípio do privilégio mínimo, deve-se usar uma identidade gerenciada atribuída pelo sistema com a função Storage Blob Data Reader, que evita o uso de chaves compartilhadas e concede apenas permissão de leitura nos blobs, sem privilégios desnecessários de gravação ou exclusão (como ocorreria com Contributor) nem permissões voltadas a filas (Queue).",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/content-safety/overview",
    "dominio": "Implementar segurança e governança de IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 09
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry que contém três agentes:\n• TriageAgent: classifica as solicitações recebidas dos clientes.\n• PolicyAgent: responde a perguntas sobre políticas pesquisando conteúdo interno.\n• ActionAgent: cria ou atualiza chamados chamando uma API HTTP.\n\nVocê precisa orquestrar os agentes para garantir que as solicitações dos clientes atendam aos seguintes requisitos:\n• Oferecer suporte a um processo determinístico baseado em etapas que utilize ramificação condicional e estado compartilhado entre os agentes.\n• Acionar opcionalmente uma ação de chamado com base no resultado da triagem.\n• Minimizar o esforço de desenvolvimento.\n\nO que você deve incluir na solução?",
    "opcoes": [
      "Um fluxo de trabalho (workflow)",
      "Threads e execuções (runs) sem um fluxo de trabalho",
      "Uma sessão de chat em grupo multiagente",
      "Execuções separadas de agentes coordenadas no código da aplicação"
    ],
    "resposta": 0,
    "explicacao": "Um fluxo de trabalho (workflow) no Microsoft Foundry permite orquestrar múltiplos agentes de forma declarativa e determinística, com suporte nativo a etapas sequenciais, ramificações condicionais (if/else) e compartilhamento de variáveis/estado entre agentes, minimizando o esforço de desenvolvimento. Sessões de chat em grupo multiagente são voltadas a interações mais fluidas e autônomas, não estritamente determinísticas; já coordenar threads ou execuções manualmente em código aumenta significativamente o esforço de engenharia e manutenção.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/overview",
    "dominio": "Desenvolver agentes e fluxos de trabalho no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente. O agente utiliza o Azure Speech in Foundry Tools.\nVocê ajusta (fine-tune) um modelo base de conversão de fala em texto (speech-to-text) para a localidade en-us e publica o modelo.\nO agente chama a API REST de conversão de fala em texto e recebe uma mensagem de erro indicando que o ID do projeto é inválido.\nVocê precisa definir a propriedade project com o ID correto.\nPara qual valor você deve definir a propriedade project?",
    "opcoes": [
      "A URL do projeto (project URL)",
      "O ID do projeto do Custom Speech (custom speech project ID)",
      "O ID do projeto (project ID)",
      "A URL do ponto de extremidade do Custom Speech (custom speech endpoint URL)"
    ],
    "resposta": 1,
    "explicacao": "Ao ajustar e publicar um modelo personalizado de reconhecimento de fala no Azure Speech, é gerado um identificador específico do projeto de Fala Personalizada (custom speech project ID). A chamada à API REST deve referenciar esse ID específico do Custom Speech, e não o ID genérico do projeto do Foundry nem a URL completa do projeto ou do ponto de extremidade.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/speech-service/custom-speech-overview",
    "dominio": "Implementar soluções de conteúdo, fala e busca em IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 11
  {
    "tipo": "comboboxs",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente chamado PaymentAgent.\nO PaymentAgent inclui uma ferramenta de função (function tool) que emite reembolsos a clientes usando uma API externa.\nVocê está criando um fluxo de trabalho em YAML e precisa garantir que ele pause para aprovação humana e continue com a etapa de reembolso somente após a aprovação ser concedida.\n\nAnalise a definição YAML abaixo e selecione as opções apropriadas para preencher [Espaço 1] e [Espaço 2]:\n\nsteps:\n  - id: propose_refund\n    type: agent\n    agent: PaymentAgent\n\n  - id: approval\n    type: [Espaço 1]\n\n  - id: execute_refund\n    type: agent\n    agent: PaymentAgent\n    condition: [Espaço 2]",
    "pares": [
      {
        "requisito": "Espaço 1 — Valor de type na etapa approval:",
        "opcoes": [
          "ask_question",
          "basic_chat",
          "data_transformation"
        ],
        "resposta": 0
      },
      {
        "requisito": "Espaço 2 — Valor de condition na etapa execute_refund:",
        "opcoes": [
          "approval == \"approved\"",
          "propose_refund.output != null",
          "true"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No Espaço 1, o tipo ask_question é utilizado em fluxos declarativos para pausar a execução e aguardar uma entrada ou decisão externa (como a aprovação humana), ao contrário de basic_chat ou data_transformation, que executam automaticamente. No Espaço 2, a condição approval == \"approved\" garante que a etapa execute_refund só seja executada quando o resultado da etapa de aprovação for explicitamente aprovado, evitando reembolsos automáticos não autorizados.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/overview",
    "dominio": "Desenvolver agentes e fluxos de trabalho no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você tem um recurso do Azure Speech in Foundry Tools que hospeda um modelo personalizado de conversão de fala em texto implantado em um ponto de extremidade personalizado. Um agente usa esse ponto de extremidade para executar reconhecimento de fala em tempo real.\nVocê está se aproximando da data de expiração do modelo personalizado de conversão de fala em texto.\nQual é o comportamento esperado quando o modelo expirar?",
    "opcoes": [
      "As solicitações de reconhecimento de fala retornarão um erro 4xx até que um novo modelo personalizado seja implantado.",
      "As solicitações de reconhecimento de fala continuarão usando o modelo personalizado expirado até que ele seja removido manualmente.",
      "As solicitações de reconhecimento de fala farão fallback para o modelo base mais recente da mesma localidade (locale).",
      "O modelo personalizado será excluído automaticamente quando expirar."
    ],
    "resposta": 2,
    "explicacao": "Quando um modelo personalizado de reconhecimento de fala (Custom Speech) expira no Azure Speech, o serviço é projetado para preservar a continuidade operacional: as solicitações de reconhecimento de fala passam a fazer fallback para o modelo base mais recente disponível para a mesma localidade (locale), evitando interrupção imediata com erros 4xx ou a continuidade indefinida em um modelo sem suporte.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/speech-service/model-lifecycle",
    "dominio": "Implementar soluções de conteúdo, fala e busca em IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry que contém uma implantação de modelo.\nVocê tem uma aplicação que chama a implantação usando a API v1 do Azure OpenAI e DefaultAzureCredential.\nOs desenvolvedores da sua empresa recebem erros HTTP 403 ao enviar solicitações de inferência, mesmo após executarem az login.\nVocê precisa garantir que os desenvolvedores possam executar inferência de modelos. A solução deve seguir o princípio do privilégio mínimo.\nQual função de controle de acesso baseado em função (RBAC) você deve atribuir aos desenvolvedores?",
    "opcoes": [
      "Cognitive Services User",
      "Cognitive Services OpenAI User",
      "Contributor",
      "Cognitive Services Data Reader"
    ],
    "resposta": 1,
    "explicacao": "A função Cognitive Services OpenAI User concede exatamente as permissões de plano de dados necessárias para enviar chamadas de inferência a implantações de modelos do Azure OpenAI via autenticação do Microsoft Entra, seguindo o princípio do privilégio mínimo. A função Contributor concede permissões amplas de gerenciamento de recursos (excessivas), Cognitive Services User é mais genérica para múltiplos serviços de IA, e Cognitive Services Data Reader não fornece permissões completas de execução de inferência na API do Azure OpenAI.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/openai/how-to/role-based-access-control",
    "dominio": "Planejar e gerenciar soluções de IA no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente. O agente possui uma ferramenta de Model Context Protocol (MCP) que consulta uma base de conhecimento armazenada no Azure AI Search.\nAlgumas execuções do agente retornam respostas diretamente do modelo base sem invocar a base de conhecimento, resultando em respostas sem citações fundamentadas.\nVocê recebe o seguinte trecho de código que executa o agente:\n\nrun = project_client.agents.runs.create_and_process(\n    thread_id=thread.id,\n    agent_id=agent.id\n)\n\nVocê precisa adicionar o parâmetro tool_choice correto ao código para forçar deterministicamente o agente a invocar a ferramenta MCP em cada execução.\nO que você deve adicionar?",
    "opcoes": [
      "tool_choice=\"required\"",
      "tool_choice=\"auto\"",
      "tool_choice={\"type\": \"knowledge_base\"}",
      "tool_choice={\"type\": \"mcp\"}"
    ],
    "resposta": 0,
    "explicacao": "Definir tool_choice=\"required\" instrui deterministicamente o orquestrador a exigir que o modelo invoque uma ou mais ferramentas configuradas antes de produzir a resposta final. Como o agente conta com a ferramenta MCP para consultar a base de conhecimento, isso impede que ele responda diretamente com o modelo base sem fundamentação. A opção \"auto\" é o comportamento padrão (não determinístico), e as opções com \"type\": \"knowledge_base\" ou \"type\": \"mcp\" não correspondem à sintaxe válida para forçar a execução dessa ferramenta nesse parâmetro.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/how-to/tools/model-context-protocol",
    "dominio": "Desenvolver agentes e fluxos de trabalho no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 15
  {
    "tipo": "dragdrop",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente de suporte ao cliente fundamentado em documentação interna.\nApós uma atualização recente, os usuários relatam os seguintes problemas:\n• Algumas respostas não têm suporte nos documentos recuperados.\n• Um pequeno número de respostas é sinalizado por violações de política.\n\nVocê precisa avaliar cada problema.\nQuais sinais de observabilidade você deve usar para cada problema? Associe os sinais de observabilidade apropriados aos problemas corretos. Cada sinal pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Métricas de avaliação de fundamentação (Groundedness evaluation metrics)" },
      { "label": "Rastreamentos de detalhamento de latência (Latency breakdown traces)" },
      { "label": "Métricas de risco e segurança (Risk and safety metrics)" },
      { "label": "Análise de uso de tokens (Token usage analytics)" }
    ],
    "grupos": [
      "Respostas sem suporte nos documentos recuperados:",
      "Violações de política:"
    ],
    "respostas": {
      "Respostas sem suporte nos documentos recuperados:": ["Métricas de avaliação de fundamentação (Groundedness evaluation metrics)"],
      "Violações de política:": ["Métricas de risco e segurança (Risk and safety metrics)"]
    },
    "explicacao": "As métricas de avaliação de fundamentação (Groundedness evaluation metrics) medem o quanto as afirmações geradas pelo modelo estão efetivamente apoiadas nos documentos recuperados, identificando alucinações e respostas sem suporte. Já as métricas de risco e segurança (Risk and safety metrics) avaliam conformidade com diretrizes de conteúdo (como ódio, violência, automutilação e ataques de prompt), identificando violações de política. Latência e uso de tokens monitoram desempenho e custo, não qualidade factual ou segurança.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/evaluation-metrics-built-in",
    "dominio": "Monitorar, avaliar e observar aplicativos e agentes de IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry chamado Project1 que contém um agente. O agente utiliza uma especificação OpenAPI 3.0 para chamar um serviço externo de previsão do tempo.\nO serviço de previsão do tempo exige que uma chave seja enviada em um cabeçalho HTTP. O valor da chave está armazenado como uma conexão no Project1.\nVocê precisa garantir que o valor da chave armazenado na conexão seja incluído automaticamente sempre que a ferramenta OpenAPI for invocada.\nO que você deve configurar na especificação OpenAPI?",
    "opcoes": [
      "Um parâmetro de cabeçalho definido para cada operação",
      "Uma conexão do Azure Key Vault",
      "Um esquema de segurança de chave de API (API key security scheme)",
      "Um esquema de segurança de token Bearer (Bearer token security scheme)"
    ],
    "resposta": 2,
    "explicacao": "Configurar um esquema de segurança de chave de API (API key security scheme) na seção securitySchemes da especificação OpenAPI 3.0 define de forma padronizada o nome do cabeçalho HTTP onde a chave deve ser enviada, permitindo que o Microsoft Foundry injete automaticamente o valor armazenado na conexão do projeto em todas as invocações da ferramenta. Definir parâmetros de cabeçalho por operação gera redundância e não vincula automaticamente a autenticação da conexão; o esquema Bearer não atende a APIs que exigem chave de API no cabeçalho; e uma conexão adicional do Azure Key Vault não faz parte da especificação OpenAPI.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/how-to/tools/openapi-specified-tools",
    "dominio": "Desenvolver agentes e fluxos de trabalho no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry que atende a um aplicativo de chat de alto volume.\nA maioria das solicitações consiste em perguntas frequentes (FAQs) simples, mas algumas exigem raciocínio avançado.\nVocê precisa reduzir custos e latência para consultas comuns, sem degradar a qualidade das respostas para perguntas complexas.\nO que você deve fazer?",
    "opcoes": [
      "Rotear todas as solicitações para um modelo menor.",
      "Usar uma cascata de modelos (model cascade) que roteia as solicitações para modelos diferentes.",
      "Aumentar o valor do parâmetro max_tokens para todas as solicitações.",
      "Rotear todas as solicitações para o modelo mais capaz."
    ],
    "resposta": 1,
    "explicacao": "Uma cascata de modelos (model cascade) direciona consultas simples e frequentes (FAQs) para modelos menores, mais rápidos e econômicos, enquanto encaminha solicitações que exigem raciocínio avançado para modelos mais capazes. Isso reduz custos e latência no grande volume de consultas comuns sem comprometer a qualidade das perguntas complexas. Rotear tudo para um modelo menor degrada respostas complexas; rotear tudo para o modelo mais capaz eleva custos e latência; e aumentar max_tokens pode aumentar ainda mais o custo e a latência.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/models-overview",
    "dominio": "Planejar e gerenciar soluções de IA no Microsoft Foundry",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 18
  {
    "tipo": "comboboxs",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente interno de perguntas e respostas (Q&A).\nOs usuários relatam os seguintes problemas ao fazer perguntas ao agente:\n• Um aumento na seguinte resposta: \"Nenhuma informação relevante encontrada\".\n• Erros periódicos HTTP 429 (limite de taxa excedido) durante horários de pico.\n\nVocê precisa identificar se cada problema é causado por indisponibilidade do modelo, limites de recursos ou falhas de inferência.\nO que você deve fazer? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Métricas a habilitar (Metrics to enable):",
        "opcoes": [
          "Model Availability Rate e Provisioned Utilization",
          "Apenas Tokens Cache Match Rate",
          "Apenas Total Requests filtrado para o código de status 200",
          "Time To Response e Total Tokens"
        ],
        "resposta": 0
      },
      {
        "requisito": "Log de diagnóstico a coletar (Diagnostic log to collect):",
        "opcoes": [
          "AllMetrics",
          "audit",
          "RequestResponse",
          "trace"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "As métricas Model Availability Rate e Provisioned Utilization permitem diagnosticar diretamente se há indisponibilidade do modelo no serviço ou saturação de capacidade/limites de recursos que causam erros HTTP 429 (Too Many Requests) nos horários de pico. Para investigar falhas de inferência e entender o aumento das respostas \"Nenhuma informação relevante encontrada\", a categoria de log de diagnóstico RequestResponse registra os detalhes das solicitações e respostas da API (incluindo códigos de status e payloads) em um workspace do Log Analytics.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/openai/how-to/monitor-openai",
    "dominio": "Monitorar, avaliar e observar aplicativos e agentes de IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 19
  {
    "tipo": "unica",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente de alto tráfego.\nApós uma atualização recente, os custos operacionais aumentaram significativamente.\nO monitoramento confirma que o volume de tráfego de usuários para o agente permaneceu inalterado.\nVocê suspeita que alterações nas características das solicitações ou respostas estejam causando o aumento. Você precisa identificar se os custos adicionais são impulsionados pelo tamanho da entrada do modelo, pelo tamanho da saída do modelo ou pela expansão do uso de ferramentas.\nQual recurso de observabilidade você deve usar?",
    "opcoes": [
      "Latência (latency)",
      "Métricas de avaliação (evaluation metrics)",
      "Taxa de sucesso de execução (run success rate)",
      "Uso de tokens (token usage)"
    ],
    "resposta": 3,
    "explicacao": "A cobrança de modelos generativos está diretamente vinculada ao consumo de tokens de entrada (prompts, contexto e retornos de ferramentas) e de saída (respostas geradas). Com o volume de usuários constante, analisar o uso de tokens (token usage) permite identificar exatamente se o aumento de custo decorre de entradas maiores, saídas mais longas ou chamadas extras de ferramentas. Latência, métricas de avaliação e taxa de sucesso não discriminam os direcionadores de consumo e faturamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/observability",
    "dominio": "Monitorar, avaliar e observar aplicativos e agentes de IA",
    "simulado": "ai-103-2026-bloco01"
  },

  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Você tem um projeto do Microsoft Foundry que contém um agente.\nO agente utiliza ferramentas para recuperar conteúdo interno e chamar APIs externas, e está configurado para permitir que o modelo decida quando chamar as ferramentas.\nVocê precisa publicar o agente para um fluxo de trabalho de conformidade. A solução deve atender aos seguintes requisitos:\n• Cada execução do fluxo de trabalho deve incluir uma etapa de recuperação antes de gerar uma resposta.\n• As chamadas de ferramentas devem autenticar-se usando a própria identidade do agente publicado.\n• O acesso às ferramentas deve usar uma identidade isolada de outros recursos do projeto.\n• O acesso às ferramentas deve oferecer suporte ao rastreamento de auditoria.\n\nO que você deve fazer? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Definir tool_choice como:",
        "opcoes": [
          "auto",
          "none",
          "required"
        ],
        "resposta": 2
      },
      {
        "requisito": "Configurar a ferramenta para autenticar por meio de:",
        "opcoes": [
          "Armazenamento de chaves de API nos prompts",
          "Uso da identidade compartilhada de agente do projeto",
          "Uso de uma identidade de agente distinta vinculada ao aplicativo cliente"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Definir tool_choice como required obriga deterministicamente o modelo a invocar a ferramenta de recuperação em todas as execuções antes de gerar a resposta (em vez de decidir livremente como ocorre com auto, ou desabilitar ferramentas como ocorre com none).\n\nPara atender aos requisitos de isolamento e rastreamento de auditoria em conformidade, a autenticação da ferramenta deve usar uma identidade de agente distinta vinculada ao aplicativo cliente, evitando o compartilhamento de credenciais com outros recursos do projeto e eliminando o risco crítico de expor chaves de API em prompts.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/concepts/agent-identity",
    "dominio": "Implementar segurança e governança de IA",
    "simulado": "ai-103-2026-bloco01"
  }
];
