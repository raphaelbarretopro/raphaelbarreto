# Simulado grátis da AI-103, gerado por ferramentas/importa_bloco.py a partir de ai103-bloco01.js
# Não edite à mão: corrija o bloco e importe de novo.
CODIGO = 'AI-103'
QUESTOES = [{'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'Você precisa configurar a implantação de modelo para o Agent1 a fim de atender aos requisitos técnicos. O que você deve configurar? Para responder, selecione as '
              'opções apropriadas na área de resposta.',
  'antes': [('titulo', 'Estudo de Caso — Contoso, Ltd.'),
            ('titulo', 'Visão Geral'),
            ('p',
             'A Contoso, Ltd. é uma empresa multinacional de varejo que cria, implanta e gerencia soluções de IA generativa e baseadas em agentes usando o Microsoft Foundry.'),
            ('titulo', 'Ambiente Existente'),
            ('lista',
             ['Identidade: A Contoso usa o Microsoft Entra ID para gerenciamento de identidade, autenticação e autorização. A equipe Agent1Dev Team otimiza e mantém soluções de '
              'IA; a equipe Agent1Test Team valida as soluções antes da implantação.',
              'Ambiente Generativo: A implantação do Microsoft Foundry contém dois projetos: Project1 e Project2. O Project1 está implantado em uma região do Azure localizada na '
              'União Europeia (UE) e contém um agente de suporte ao cliente chamado Agent1, que usa uma implantação de modelo base (sem pipeline de avaliação de segurança, fluxos '
              'de aprovação de ferramentas ou restrições de memória configurados). O Project2 contém um modelo de geração de vídeo para a equipe de marketing.',
              'Dados: A conta do Azure Blob Storage chamada storage1 armazena fichas detalhadas de produtos em PDF.']),
            ('titulo', 'Requisitos Técnicos'),
            ('lista',
             ['A implantação de modelo usada pelo Agent1 deve suportar cargas de trabalho de IA generativa escaláveis e de alta taxa de transferência, dimensionando dinamicamente '
              'para lidar com tráfego variável de suporte ao cliente, sem exigir capacidade de taxa de transferência reservada.',
              'As fichas de produtos devem ser processadas por um pipeline de indexação com busca semântica e vetorial para gerar respostas relevantes, completas e precisas.',
              'A versão do modelo usada pelo Agent1 deve permanecer consistente para garantir respostas estáveis.',
              'Os dados processados pelo modelo devem permanecer dentro da União Europeia (UE).'])],
  'depois': [],
  'expl': 'O tipo de implantação Standard atende ao modelo de pagamento conforme o uso (pay-as-you-go), dimensionando dinamicamente para tráfego variável sem exigir unidades de '
          'taxa de transferência provisionadas (PTUs) reservadas, ao mesmo tempo em que mantém o processamento dos dados na região configurada (dentro da UE). As opções Global '
          'Standard e Global Provisioned roteiam o tráfego globalmente, violando o requisito de residência de dados na UE, e a opção Provisioned ainda exige capacidade '
          'reservada.\n'
          '\n'
          'Para a política de atualização de versão, selecionar "Quando a versão atual expirar" mantém a versão do modelo estável e previsível durante todo o seu ciclo de '
          'suporte, evitando mudanças inesperadas de comportamento que ocorreriam com a atualização imediata para novas versões padrão.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/foundry-models/concepts/deployment-types'],
  'tipo': 'listas',
  'itens': [('Tipo de implantação (Deployment type)', ['Standard', 'Global Standard', 'Global Provisioned'], 0, ''),
            ('Política de atualização de versão (Version update policy)',
             ['Quando a versão atual expirar (Once the current version expires)',
              'Desativar atualizações automáticas de versão de modelo (Opt out of automatic model version upgrades)',
              'Atualizar assim que uma nova versão padrão ficar disponível (Upgrade once a new default version becomes available)'],
             0,
             '')]},
 {'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'Você precisa configurar o Agent1 para atender aos requisitos de segurança e conformidade. O que você deve usar?',
  'antes': [('titulo', 'Estudo de Caso — Contoso, Ltd.'),
            ('titulo', 'Visão Geral e Ambiente'),
            ('p',
             'A Contoso, Ltd. gerencia no Microsoft Foundry o projeto Project1 (implantado na UE), que hospeda o agente de suporte ao cliente Agent1. As fichas de produtos em PDF '
             'estão armazenadas na conta do Azure Blob Storage storage1.'),
            ('titulo', 'Requisitos de Segurança e Conformidade'),
            ('lista',
             ['Chaves de API NÃO devem ser usadas para acessar modelos implantados no Foundry.',
              'O acesso aos recursos do Azure deve seguir o princípio do privilégio mínimo, com autenticação via Microsoft Entra.',
              'O acesso ao Project1 deve ser atribuído aos grupos de segurança SC_Agent1_Dev e SC_Agent1_Test.',
              'O Agent1 nunca deve revelar informações de clientes, mesmo que um documento com dados de clientes seja adicionado erroneamente ao repositório de fichas de produtos '
              'em storage1.',
              'As fichas de produtos podem conter imagens com texto incorporado. O Agent1 deve ser protegido contra instruções maliciosas potencialmente ocultas nessas '
              'imagens.'])],
  'depois': [],
  'expl': 'Os Escudos de prompt (Prompt Shields) do Azure AI Content Safety são projetados para detectar e mitigar ataques de injeção de prompt diretos (vindos do usuário) e '
          'indiretos (ocultos em documentos de terceiros ou em texto incorporado em imagens), protegendo o Agent1 contra instruções maliciosas escondidas nas fichas de produtos. '
          'A filtragem de automutilação e a filtragem de violência tratam categorias de dano de conteúdo gerado/recebido, mas não impedem manipulação por instruções ocultas. '
          'Embora a detecção de PII ajude a identificar dados pessoais, o foco principal de defesa ativa contra instruções maliciosas e manipulação do comportamento do agente é '
          'atendido pelos Prompt Shields.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/content-safety/concepts/jailbreak-detection'],
  'tipo': 'unica',
  'ops': [('Filtragem de conteúdo de automutilação (self-harm content filtering)', False, ''),
          ('Escudos de prompt (Prompt Shields)', True, ''),
          ('Detecção de informações de identificação pessoal (PII)', False, ''),
          ('Filtragem de conteúdo de violência (violence content filtering)', False, '')]},
 {'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'O que você deve recomendar?',
  'antes': [('p', 'Você está planejando um projeto do Microsoft Foundry chamado Project1 que conterá vários agentes. Cada agente acessará o mesmo recurso do Azure AI Search.'),
            ('p',
             'Você precisa recomendar uma solução para gerenciar centralmente as credenciais do Azure AI Search dentro do Project1. A solução deve ser implementada em todos os '
             'agentes.')],
  'depois': [],
  'expl': 'Adicionar uma conexão (connection) ao recurso do Azure AI Search dentro do projeto Project1 no Microsoft Foundry permite centralizar a configuração e o gerenciamento '
          'de credenciais em um único ponto, compartilhado por todos os agentes do projeto sem duplicação ou exposição em código. O RBAC define permissões de acesso, mas não '
          'consolida a configuração de conexão entre os agentes; desabilitar acesso por chave não centraliza credenciais por si só; e um ponto de extremidade privado gerenciado '
          'trata apenas de isolamento de rede.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/how-to/connections-add'],
  'tipo': 'unica',
  'ops': [('Habilitar o controle de acesso baseado em função (RBAC) para o recurso do Azure AI Search.', False, ''),
          ('Desabilitar o controle de acesso baseado em chave no recurso do Azure AI Search.', False, ''),
          ('Adicionar uma conexão ao recurso do Azure AI Search.', True, ''),
          ('Criar um ponto de extremidade privado gerenciado que se conecta ao recurso do Azure AI Search.', False, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.',
  'antes': [('p',
             'Sua empresa está realizando um piloto de um agente de suporte ao cliente em um projeto do Microsoft Foundry chamado Project1. O Project1 está conectado a um recurso '
             'existente do Application Insights, e a equipe de suporte analisa as execuções na guia Traces (Rastreamentos).'),
            ('p', 'O Foundry Agent Service está configurado para executar as seguintes ações:'),
            ('lista',
             ['Recuperar a cadeia de conexão do Application Insights chamando project_client.telemetry.get_application_insights_connection_string().',
              'Chamar configure_azure_monitor(connection_string=...) para habilitar a telemetria.']),
            ('p', 'Um serviço LangChain separado está configurado para usar OpenTelemetry com as seguintes definições:'),
            ('lista',
             ['Usa AzureAIOpenTelemetryTracer(connection_string=..., enable_content_recording=False).', 'Passa o rastreador usando config={"callbacks": [azure_tracer]}.']),
            ('titulo', 'A política da empresa estabelece os seguintes requisitos'),
            ('lista',
             ['A telemetria do LangChain e do OpenTelemetry deve ser distinguível dentro do mesmo recurso do Application Insights.',
              'Segredos e credenciais NÃO devem ser armazenados em prompts, argumentos de ferramentas ou atributos de span.'])],
  'depois': [],
  'expl': 'Afirmação 1 (Não): O rastreamento com OpenTelemetry exige instrumentação explícita; sem configurar e anexar um rastreador (como AzureAIOpenTelemetryTracer ou '
          'configure_azure_monitor), nenhum span do serviço LangChain será capturado ou enviado ao Application Insights.\n'
          '\n'
          'Afirmação 2 (Sim): A variável de ambiente OTEL_SERVICE_NAME define o nome lógico do serviço nos dados de telemetria do OpenTelemetry, permitindo separar, filtrar e '
          'visualizar cada serviço de forma distinta no Application Insights.\n'
          '\n'
          'Afirmação 3 (Não): Definir enable_content_recording=False desabilita a gravação do conteúdo de prompts, respostas e cargas úteis de ferramentas nos atributos dos '
          'spans, protegendo dados sensíveis e credenciais contra registro em logs.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/how-to/develop/trace-application'],
  'tipo': 'simnao',
  'itens': [('O serviço LangChain aparecerá na guia Traces (Rastreamentos) sem a configuração de um rastreador (tracer).', False, ''),
            ('Definir valores diferentes de OTEL_SERVICE_NAME separa os serviços no Application Insights.', True, ''),
            ('Ao usar enable_content_recording=False, prompts e dados de ferramentas serão capturados na telemetria.', False, '')]},
 {'assunto': 'Implementar soluções de extração de informações',
  'pergunta': 'Como você deve configurar cada pipeline? Associe as configurações apropriadas aos pipelines corretos. Cada configuração pode ser usada uma vez, mais de uma vez ou '
              'não ser usada.',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que processa documentos de compras enviados por fornecedores.'),
            ('p', 'Você precisa implementar dois pipelines usando o Azure Content Understanding in Foundry Tools. A solução deve atender aos seguintes requisitos:'),
            ('lista',
             ['Incluir um pipeline chamado Pipeline1 que ofereça suporte ao processamento econômico e de alto volume de faturas em PDF independentes.',
              'Incluir um pipeline chamado Pipeline2 que ofereça suporte à validação entre documentos usando raciocínio em várias etapas e dados de referência.'])],
  'depois': [],
  'expl': 'Para o Pipeline1, a opção correta é "Tarefa de arquivo único no modo Standard", pois faturas independentes em alto volume são processadas individualmente com menor '
          'custo computacional e extração padronizada eficiente. Para o Pipeline2, a opção correta é "Tarefa de vários arquivos no modo Pro", já que o modo Pro foi projetado para '
          'correlacionar vários arquivos em conjunto, executar raciocínio em múltiplas etapas e validar informações entre documentos usando dados de referência.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/content-understanding/overview'],
  'tipo': 'arrastar',
  'alvos': [('Pipeline1', 'Tarefa de arquivo único no modo Standard (Single-file task in standard mode)', ''),
            ('Pipeline2', 'Tarefa de vários arquivos no modo Pro (Multi-file task in pro mode)', '')],
  'pecas': ['Tarefa de vários arquivos no modo Pro (Multi-file task in pro mode)',
            'Tarefa de vários arquivos no modo Standard (Multi-file task in standard mode)',
            'Tarefa de arquivo único no modo Pro (Single-file task in pro mode)',
            'Tarefa de arquivo único no modo Standard (Single-file task in standard mode)']},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'Analise o trecho de código Python abaixo e selecione as opções apropriadas para preencher [Espaço 1] e [Espaço 2]:',
  'antes': [('p', 'Você tem uma aplicação Python chamada App1 que se integra a um projeto do Microsoft Foundry chamado Project1.'),
            ('p', 'Você precisa garantir que a App1 atenda aos seguintes requisitos:'),
            ('lista', ['Autentique-se usando uma identidade gerenciada do Microsoft Entra.', 'Envie prompts a um modelo implantado usando a Azure OpenAI Responses API.'])],
  'depois': [('codigo',
              'from azure.identity import DefaultAzureCredential\n'
              'from azure.ai.projects import AIProjectClient\n'
              '\n'
              'credential = [Espaço 1]()\n'
              '\n'
              'project_client = AIProjectClient(\n'
              '    endpoint="https://contosoai.services.ai.azure.com/api/projects/project1",\n'
              '    credential=credential,\n'
              ')\n'
              '\n'
              'with project_client.get_openai_client() as openai_client:\n'
              '    response = openai_client.responses.[Espaço 2](\n'
              '        model="trail-guide-chat",\n'
              '        input="Create a 3-day hiking itinerary near Seattle.",\n'
              '    )\n'
              '    print(response.output_text)')],
  'expl': 'No Espaço 1, utiliza-se DefaultAzureCredential, que já está importada no início do script e oferece suporte automático à autenticação via identidade gerenciada do '
          'Microsoft Entra em ambientes Azure (além de credenciais locais de desenvolvimento), dispensando chaves de API ou segredos de cliente. No Espaço 2, o método create '
          '(openai_client.responses.create) é o método padrão da Responses API para enviar um prompt de entrada ao modelo e gerar uma nova resposta.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/openai/how-to/responses'],
  'tipo': 'listas',
  'itens': [('Espaço 1 — Inicialização da credencial (credential = [Espaço 1]())', ['AzureKeyCredential', 'ClientSecretCredential', 'DefaultAzureCredential'], 2, ''),
            ('Espaço 2 — Método da API Responses (openai_client.responses.[Espaço 2](...))', ['compact', 'create', 'retrieve'], 1, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'Como você deve configurar as expressões? Para responder, selecione as opções apropriadas na área de resposta.',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um fluxo de trabalho (workflow) para um processo de triagem de suporte ao cliente.'),
            ('p', 'Você possui um nó "Ask a question" (Fazer uma pergunta) que armazena as respostas do usuário em uma variável local chamada Var01.'),
            ('titulo', 'Você precisa criar as seguintes expressões em Power Fx'),
            ('lista',
             ['Uma expressão de condição If/else que garanta que Var01 contenha um valor.',
              'Uma expressão de "Send message" (Enviar mensagem) que retorne a resposta armazenada do usuário em letras maiúsculas.'])],
  'depois': [],
  'expl': 'Na condição If/else, IsBlank(Local.Var01) retorna verdadeiro quando a variável está em branco; envolvê-la com Not() — resultando em Not(IsBlank(Local.Var01)) — garante '
          'que a condição seja verdadeira somente quando houver um valor preenchido (IsEmpty é voltada para tabelas/coleções). Na expressão de envio de mensagem, a interpolação '
          'entre chaves com a função Upper() e o escopo explícito Local. — {Upper(Local.Var01)} — converte corretamente o texto armazenado na variável local para letras '
          'maiúsculas.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/overview'],
  'tipo': 'listas',
  'itens': [('Expressão de condição If/else', ['IsBlank(Local.Var01)', 'IsEmpty(Local.Var01)', 'Not(IsBlank(Local.Var01))'], 2, ''),
            ('Expressão de Send message (Enviar mensagem)', ['{Local.Var01}', '{Upper(Local.Var01)}', '{Upper(Var01)}'], 1, '')]},
 {'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'O que você deve configurar para o Content Safety? Para responder, selecione as opções apropriadas na área de resposta.',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente de suporte ao cliente criado com o Foundry Agent Service.'),
            ('p',
             'O agente faz upload de capturas de tela enviadas pelos usuários para o Azure Storage por meio de uma ferramenta de chamados (ticketing tool) e recebe uma URL de '
             'blob para raciocínio adicional.'),
            ('p',
             'Você precisa usar a moderação de imagens durante as execuções do agente e impedir que conteúdo prejudicial seja retornado. O Azure AI Content Safety deve acessar as '
             'imagens usando a URL do blob. A solução deve seguir o princípio do privilégio mínimo.')],
  'depois': [],
  'expl': 'Para impedir que conteúdo prejudicial seja processado ou retornado em qualquer etapa da execução do agente (incluindo entradas do usuário, chamadas e respostas de '
          'ferramentas com URLs de blob e saída final), os guardrails devem cobrir User input, Output, Tool response e Tool call com a ação definida como Block (a ação Annotate '
          'apenas marca o conteúdo sem bloqueá-lo).\n'
          '\n'
          'Para o acesso ao armazenamento seguindo o princípio do privilégio mínimo, deve-se usar uma identidade gerenciada atribuída pelo sistema com a função Storage Blob Data '
          'Reader, que evita o uso de chaves compartilhadas e concede apenas permissão de leitura nos blobs, sem privilégios desnecessários de gravação ou exclusão (como '
          'ocorreria com Contributor) nem permissões voltadas a filas (Queue).',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/content-safety/overview'],
  'tipo': 'listas',
  'itens': [('Guardrails (Proteções)',
             ['Selecionar Tool call (Chamada de ferramenta) e definir Action (Ação) como Block (Bloquear).',
              'Selecionar User input (Entrada do usuário) e Output (Saída) e definir Action (Ação) como Annotate (Anotar).',
              'Selecionar User input (Entrada do usuário) e Tool response (Resposta da ferramenta) e definir Action (Ação) como Annotate (Anotar).',
              'Selecionar User input (Entrada do usuário), Output (Saída), Tool response (Resposta da ferramenta) e Tool call (Chamada de ferramenta) e definir Action (Ação) como '
              'Block (Bloquear).'],
             3,
             ''),
            ('Acesso ao armazenamento (Storage access)',
             ['Chaves de acesso da conta de armazenamento (Storage account access keys)',
              'Uma identidade atribuída pelo usuário com a função Storage Queue Data Contributor',
              'Uma identidade gerenciada atribuída pelo sistema com a função Storage Blob Data Reader',
              'Uma identidade gerenciada atribuída pelo sistema com a função Storage Blob Data Contributor'],
             2,
             '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'O que você deve incluir na solução?',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém três agentes:'),
            ('lista',
             ['TriageAgent: classifica as solicitações recebidas dos clientes.',
              'PolicyAgent: responde a perguntas sobre políticas pesquisando conteúdo interno.',
              'ActionAgent: cria ou atualiza chamados chamando uma API HTTP.']),
            ('p', 'Você precisa orquestrar os agentes para garantir que as solicitações dos clientes atendam aos seguintes requisitos:'),
            ('lista',
             ['Oferecer suporte a um processo determinístico baseado em etapas que utilize ramificação condicional e estado compartilhado entre os agentes.',
              'Acionar opcionalmente uma ação de chamado com base no resultado da triagem.',
              'Minimizar o esforço de desenvolvimento.'])],
  'depois': [],
  'expl': 'Um fluxo de trabalho (workflow) no Microsoft Foundry permite orquestrar múltiplos agentes de forma declarativa e determinística, com suporte nativo a etapas '
          'sequenciais, ramificações condicionais (if/else) e compartilhamento de variáveis/estado entre agentes, minimizando o esforço de desenvolvimento. Sessões de chat em '
          'grupo multiagente são voltadas a interações mais fluidas e autônomas, não estritamente determinísticas; já coordenar threads ou execuções manualmente em código aumenta '
          'significativamente o esforço de engenharia e manutenção.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/overview'],
  'tipo': 'unica',
  'ops': [('Um fluxo de trabalho (workflow)', True, ''),
          ('Threads e execuções (runs) sem um fluxo de trabalho', False, ''),
          ('Uma sessão de chat em grupo multiagente', False, ''),
          ('Execuções separadas de agentes coordenadas no código da aplicação', False, '')]},
 {'assunto': 'Implementar soluções de análise de texto',
  'pergunta': 'Para qual valor você deve definir a propriedade project?',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente. O agente utiliza o Azure Speech in Foundry Tools.'),
            ('p', 'Você ajusta (fine-tune) um modelo base de conversão de fala em texto (speech-to-text) para a localidade en-us e publica o modelo.'),
            ('p', 'O agente chama a API REST de conversão de fala em texto e recebe uma mensagem de erro indicando que o ID do projeto é inválido.'),
            ('p', 'Você precisa definir a propriedade project com o ID correto.')],
  'depois': [],
  'expl': 'Ao ajustar e publicar um modelo personalizado de reconhecimento de fala no Azure Speech, é gerado um identificador específico do projeto de Fala Personalizada (custom '
          'speech project ID). A chamada à API REST deve referenciar esse ID específico do Custom Speech, e não o ID genérico do projeto do Foundry nem a URL completa do projeto '
          'ou do ponto de extremidade.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/speech-service/custom-speech-overview'],
  'tipo': 'unica',
  'ops': [('A URL do projeto (project URL)', False, ''),
          ('O ID do projeto do Custom Speech (custom speech project ID)', True, ''),
          ('O ID do projeto (project ID)', False, ''),
          ('A URL do ponto de extremidade do Custom Speech (custom speech endpoint URL)', False, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'Analise a definição YAML abaixo e selecione as opções apropriadas para preencher [Espaço 1] e [Espaço 2]:',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente chamado PaymentAgent.'),
            ('p', 'O PaymentAgent inclui uma ferramenta de função (function tool) que emite reembolsos a clientes usando uma API externa.'),
            ('p',
             'Você está criando um fluxo de trabalho em YAML e precisa garantir que ele pause para aprovação humana e continue com a etapa de reembolso somente após a aprovação '
             'ser concedida.')],
  'depois': [('codigo',
              'steps:\n'
              '  - id: propose_refund\n'
              '    type: agent\n'
              '    agent: PaymentAgent\n'
              '\n'
              '  - id: approval\n'
              '    type: [Espaço 1]\n'
              '\n'
              '  - id: execute_refund\n'
              '    type: agent\n'
              '    agent: PaymentAgent\n'
              '    condition: [Espaço 2]')],
  'expl': 'No Espaço 1, o tipo ask_question é utilizado em fluxos declarativos para pausar a execução e aguardar uma entrada ou decisão externa (como a aprovação humana), ao '
          'contrário de basic_chat ou data_transformation, que executam automaticamente. No Espaço 2, a condição approval == "approved" garante que a etapa execute_refund só seja '
          'executada quando o resultado da etapa de aprovação for explicitamente aprovado, evitando reembolsos automáticos não autorizados.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/overview'],
  'tipo': 'listas',
  'itens': [('Espaço 1 — Valor de type na etapa approval', ['ask_question', 'basic_chat', 'data_transformation'], 0, ''),
            ('Espaço 2 — Valor de condition na etapa execute_refund', ['approval == "approved"', 'propose_refund.output != null', 'true'], 0, '')]},
 {'assunto': 'Implementar soluções de análise de texto',
  'pergunta': 'Qual é o comportamento esperado quando o modelo expirar?',
  'antes': [('p',
             'Você tem um recurso do Azure Speech in Foundry Tools que hospeda um modelo personalizado de conversão de fala em texto implantado em um ponto de extremidade '
             'personalizado. Um agente usa esse ponto de extremidade para executar reconhecimento de fala em tempo real.'),
            ('p', 'Você está se aproximando da data de expiração do modelo personalizado de conversão de fala em texto.')],
  'depois': [],
  'expl': 'Quando um modelo personalizado de reconhecimento de fala (Custom Speech) expira no Azure Speech, o serviço é projetado para preservar a continuidade operacional: as '
          'solicitações de reconhecimento de fala passam a fazer fallback para o modelo base mais recente disponível para a mesma localidade (locale), evitando interrupção '
          'imediata com erros 4xx ou a continuidade indefinida em um modelo sem suporte.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/speech-service/model-lifecycle'],
  'tipo': 'unica',
  'ops': [('As solicitações de reconhecimento de fala retornarão um erro 4xx até que um novo modelo personalizado seja implantado.', False, ''),
          ('As solicitações de reconhecimento de fala continuarão usando o modelo personalizado expirado até que ele seja removido manualmente.', False, ''),
          ('As solicitações de reconhecimento de fala farão fallback para o modelo base mais recente da mesma localidade (locale).', True, ''),
          ('O modelo personalizado será excluído automaticamente quando expirar.', False, '')]},
 {'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'Qual função de controle de acesso baseado em função (RBAC) você deve atribuir aos desenvolvedores?',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém uma implantação de modelo.'),
            ('p', 'Você tem uma aplicação que chama a implantação usando a API v1 do Azure OpenAI e DefaultAzureCredential.'),
            ('p', 'Os desenvolvedores da sua empresa recebem erros HTTP 403 ao enviar solicitações de inferência, mesmo após executarem az login.'),
            ('p', 'Você precisa garantir que os desenvolvedores possam executar inferência de modelos. A solução deve seguir o princípio do privilégio mínimo.')],
  'depois': [],
  'expl': 'A função Cognitive Services OpenAI User concede exatamente as permissões de plano de dados necessárias para enviar chamadas de inferência a implantações de modelos do '
          'Azure OpenAI via autenticação do Microsoft Entra, seguindo o princípio do privilégio mínimo. A função Contributor concede permissões amplas de gerenciamento de '
          'recursos (excessivas), Cognitive Services User é mais genérica para múltiplos serviços de IA, e Cognitive Services Data Reader não fornece permissões completas de '
          'execução de inferência na API do Azure OpenAI.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/openai/how-to/role-based-access-control'],
  'tipo': 'unica',
  'ops': [('Cognitive Services User', False, ''), ('Cognitive Services OpenAI User', True, ''), ('Contributor', False, ''), ('Cognitive Services Data Reader', False, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'O que você deve adicionar?',
  'antes': [('p',
             'Você tem um projeto do Microsoft Foundry que contém um agente. O agente possui uma ferramenta de Model Context Protocol (MCP) que consulta uma base de conhecimento '
             'armazenada no Azure AI Search.'),
            ('p',
             'Algumas execuções do agente retornam respostas diretamente do modelo base sem invocar a base de conhecimento, resultando em respostas sem citações fundamentadas.'),
            ('p', 'Você recebe o seguinte trecho de código que executa o agente:'),
            ('codigo', 'run = project_client.agents.runs.create_and_process(\n    thread_id=thread.id,\n    agent_id=agent.id\n)'),
            ('p', 'Você precisa adicionar o parâmetro tool_choice correto ao código para forçar deterministicamente o agente a invocar a ferramenta MCP em cada execução.')],
  'depois': [],
  'expl': 'Definir tool_choice="required" instrui deterministicamente o orquestrador a exigir que o modelo invoque uma ou mais ferramentas configuradas antes de produzir a '
          'resposta final. Como o agente conta com a ferramenta MCP para consultar a base de conhecimento, isso impede que ele responda diretamente com o modelo base sem '
          'fundamentação. A opção "auto" é o comportamento padrão (não determinístico), e as opções com "type": "knowledge_base" ou "type": "mcp" não correspondem à sintaxe '
          'válida para forçar a execução dessa ferramenta nesse parâmetro.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/how-to/tools/model-context-protocol'],
  'tipo': 'unica',
  'ops': [('tool_choice="required"', True, ''),
          ('tool_choice="auto"', False, ''),
          ('tool_choice={"type": "knowledge_base"}', False, ''),
          ('tool_choice={"type": "mcp"}', False, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'Quais sinais de observabilidade você deve usar para cada problema? Associe os sinais de observabilidade apropriados aos problemas corretos. Cada sinal pode ser '
              'usado uma vez, mais de uma vez ou não ser usado.',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente de suporte ao cliente fundamentado em documentação interna.'),
            ('p', 'Após uma atualização recente, os usuários relatam os seguintes problemas:'),
            ('lista', ['Algumas respostas não têm suporte nos documentos recuperados.', 'Um pequeno número de respostas é sinalizado por violações de política.']),
            ('p', 'Você precisa avaliar cada problema.')],
  'depois': [],
  'expl': 'As métricas de avaliação de fundamentação (Groundedness evaluation metrics) medem o quanto as afirmações geradas pelo modelo estão efetivamente apoiadas nos documentos '
          'recuperados, identificando alucinações e respostas sem suporte. Já as métricas de risco e segurança (Risk and safety metrics) avaliam conformidade com diretrizes de '
          'conteúdo (como ódio, violência, automutilação e ataques de prompt), identificando violações de política. Latência e uso de tokens monitoram desempenho e custo, não '
          'qualidade factual ou segurança.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/evaluation-metrics-built-in'],
  'tipo': 'arrastar',
  'alvos': [('Respostas sem suporte nos documentos recuperados', 'Métricas de avaliação de fundamentação (Groundedness evaluation metrics)', ''),
            ('Violações de política', 'Métricas de risco e segurança (Risk and safety metrics)', '')],
  'pecas': ['Métricas de avaliação de fundamentação (Groundedness evaluation metrics)',
            'Rastreamentos de detalhamento de latência (Latency breakdown traces)',
            'Métricas de risco e segurança (Risk and safety metrics)',
            'Análise de uso de tokens (Token usage analytics)']},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'O que você deve configurar na especificação OpenAPI?',
  'antes': [('p',
             'Você tem um projeto do Microsoft Foundry chamado Project1 que contém um agente. O agente utiliza uma especificação OpenAPI 3.0 para chamar um serviço externo de '
             'previsão do tempo.'),
            ('p', 'O serviço de previsão do tempo exige que uma chave seja enviada em um cabeçalho HTTP. O valor da chave está armazenado como uma conexão no Project1.'),
            ('p', 'Você precisa garantir que o valor da chave armazenado na conexão seja incluído automaticamente sempre que a ferramenta OpenAPI for invocada.')],
  'depois': [],
  'expl': 'Configurar um esquema de segurança de chave de API (API key security scheme) na seção securitySchemes da especificação OpenAPI 3.0 define de forma padronizada o nome '
          'do cabeçalho HTTP onde a chave deve ser enviada, permitindo que o Microsoft Foundry injete automaticamente o valor armazenado na conexão do projeto em todas as '
          'invocações da ferramenta. Definir parâmetros de cabeçalho por operação gera redundância e não vincula automaticamente a autenticação da conexão; o esquema Bearer não '
          'atende a APIs que exigem chave de API no cabeçalho; e uma conexão adicional do Azure Key Vault não faz parte da especificação OpenAPI.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/how-to/tools/openapi-specified-tools'],
  'tipo': 'unica',
  'ops': [('Um parâmetro de cabeçalho definido para cada operação', False, ''),
          ('Uma conexão do Azure Key Vault', False, ''),
          ('Um esquema de segurança de chave de API (API key security scheme)', True, ''),
          ('Um esquema de segurança de token Bearer (Bearer token security scheme)', False, '')]},
 {'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'O que você deve fazer?',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que atende a um aplicativo de chat de alto volume.'),
            ('p', 'A maioria das solicitações consiste em perguntas frequentes (FAQs) simples, mas algumas exigem raciocínio avançado.'),
            ('p', 'Você precisa reduzir custos e latência para consultas comuns, sem degradar a qualidade das respostas para perguntas complexas.')],
  'depois': [],
  'expl': 'Uma cascata de modelos (model cascade) direciona consultas simples e frequentes (FAQs) para modelos menores, mais rápidos e econômicos, enquanto encaminha solicitações '
          'que exigem raciocínio avançado para modelos mais capazes. Isso reduz custos e latência no grande volume de consultas comuns sem comprometer a qualidade das perguntas '
          'complexas. Rotear tudo para um modelo menor degrada respostas complexas; rotear tudo para o modelo mais capaz eleva custos e latência; e aumentar max_tokens pode '
          'aumentar ainda mais o custo e a latência.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/models-overview'],
  'tipo': 'unica',
  'ops': [('Rotear todas as solicitações para um modelo menor.', False, ''),
          ('Usar uma cascata de modelos (model cascade) que roteia as solicitações para modelos diferentes.', True, ''),
          ('Aumentar o valor do parâmetro max_tokens para todas as solicitações.', False, ''),
          ('Rotear todas as solicitações para o modelo mais capaz.', False, '')]},
 {'assunto': 'Planejar e gerenciar uma solução de IA no Azure',
  'pergunta': 'O que você deve fazer? Para responder, selecione as opções apropriadas na área de resposta.',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente interno de perguntas e respostas (Q&A).'),
            ('p', 'Os usuários relatam os seguintes problemas ao fazer perguntas ao agente:'),
            ('lista',
             ['Um aumento na seguinte resposta: "Nenhuma informação relevante encontrada".', 'Erros periódicos HTTP 429 (limite de taxa excedido) durante horários de pico.']),
            ('p', 'Você precisa identificar se cada problema é causado por indisponibilidade do modelo, limites de recursos ou falhas de inferência.')],
  'depois': [],
  'expl': 'As métricas Model Availability Rate e Provisioned Utilization permitem diagnosticar diretamente se há indisponibilidade do modelo no serviço ou saturação de '
          'capacidade/limites de recursos que causam erros HTTP 429 (Too Many Requests) nos horários de pico. Para investigar falhas de inferência e entender o aumento das '
          'respostas "Nenhuma informação relevante encontrada", a categoria de log de diagnóstico RequestResponse registra os detalhes das solicitações e respostas da API '
          '(incluindo códigos de status e payloads) em um workspace do Log Analytics.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/openai/how-to/monitor-openai'],
  'tipo': 'listas',
  'itens': [('Métricas a habilitar (Metrics to enable)',
             ['Model Availability Rate e Provisioned Utilization',
              'Apenas Tokens Cache Match Rate',
              'Apenas Total Requests filtrado para o código de status 200',
              'Time To Response e Total Tokens'],
             0,
             ''),
            ('Log de diagnóstico a coletar (Diagnostic log to collect)', ['AllMetrics', 'audit', 'RequestResponse', 'trace'], 2, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'Qual recurso de observabilidade você deve usar?',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente de alto tráfego.'),
            ('p', 'Após uma atualização recente, os custos operacionais aumentaram significativamente.'),
            ('p', 'O monitoramento confirma que o volume de tráfego de usuários para o agente permaneceu inalterado.'),
            ('p',
             'Você suspeita que alterações nas características das solicitações ou respostas estejam causando o aumento. Você precisa identificar se os custos adicionais são '
             'impulsionados pelo tamanho da entrada do modelo, pelo tamanho da saída do modelo ou pela expansão do uso de ferramentas.')],
  'depois': [],
  'expl': 'A cobrança de modelos generativos está diretamente vinculada ao consumo de tokens de entrada (prompts, contexto e retornos de ferramentas) e de saída (respostas '
          'geradas). Com o volume de usuários constante, analisar o uso de tokens (token usage) permite identificar exatamente se o aumento de custo decorre de entradas maiores, '
          'saídas mais longas ou chamadas extras de ferramentas. Latência, métricas de avaliação e taxa de sucesso não discriminam os direcionadores de consumo e faturamento.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/concepts/observability'],
  'tipo': 'unica',
  'ops': [('Latência (latency)', False, ''),
          ('Métricas de avaliação (evaluation metrics)', False, ''),
          ('Taxa de sucesso de execução (run success rate)', False, ''),
          ('Uso de tokens (token usage)', True, '')]},
 {'assunto': 'Implementar soluções generativas e agênticas',
  'pergunta': 'O que você deve fazer? Para responder, selecione as opções apropriadas na área de resposta.',
  'antes': [('p', 'Você tem um projeto do Microsoft Foundry que contém um agente.'),
            ('p',
             'O agente utiliza ferramentas para recuperar conteúdo interno e chamar APIs externas, e está configurado para permitir que o modelo decida quando chamar as '
             'ferramentas.'),
            ('p', 'Você precisa publicar o agente para um fluxo de trabalho de conformidade. A solução deve atender aos seguintes requisitos:'),
            ('lista',
             ['Cada execução do fluxo de trabalho deve incluir uma etapa de recuperação antes de gerar uma resposta.',
              'As chamadas de ferramentas devem autenticar-se usando a própria identidade do agente publicado.',
              'O acesso às ferramentas deve usar uma identidade isolada de outros recursos do projeto.',
              'O acesso às ferramentas deve oferecer suporte ao rastreamento de auditoria.'])],
  'depois': [],
  'expl': 'Definir tool_choice como required obriga deterministicamente o modelo a invocar a ferramenta de recuperação em todas as execuções antes de gerar a resposta (em vez de '
          'decidir livremente como ocorre com auto, ou desabilitar ferramentas como ocorre com none).\n'
          '\n'
          'Para atender aos requisitos de isolamento e rastreamento de auditoria em conformidade, a autenticação da ferramenta deve usar uma identidade de agente distinta '
          'vinculada ao aplicativo cliente, evitando o compartilhamento de credenciais com outros recursos do projeto e eliminando o risco crítico de expor chaves de API em '
          'prompts.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/agents/concepts/agent-identity'],
  'tipo': 'listas',
  'itens': [('Definir tool_choice como', ['auto', 'none', 'required'], 2, ''),
            ('Configurar a ferramenta para autenticar por meio de',
             ['Armazenamento de chaves de API nos prompts',
              'Uso da identidade compartilhada de agente do projeto',
              'Uso de uma identidade de agente distinta vinculada ao aplicativo cliente'],
             2,
             '')]}]
