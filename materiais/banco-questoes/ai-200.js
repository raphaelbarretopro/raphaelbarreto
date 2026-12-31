export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Você mantém várias versões de uma imagem de contêiner no Azure Container Registry.\nA implantação em produção deve sempre executar exatamente a mesma compilação de imagem, mesmo que as tags sejam alteradas posteriormente.\nVocê precisa garantir uma seleção de imagem previsível e imutável durante a implantação.\nO que você deve fazer?",
    "opcoes": [
      "Marcar a imagem como production e implantá-la usando a tag production.",
      "Agendar recompilações noturnas da imagem.",
      "Configurar a implantação para usar a tag latest.",
      "Identificar a imagem usando seu resumo SHA (SHA digest)."
    ],
    "resposta": 3,
    "explicacao": "O resumo SHA (SHA digest) é um hash criptográfico exclusivo derivado do conteúdo exato do manifesto da imagem, garantindo imutabilidade e previsibilidade mesmo que tags sejam movidas ou sobrescritas. Tags como production ou latest são mutáveis e podem apontar para compilações diferentes ao longo do tempo, enquanto recompilações noturnas não garantem a fixação da compilação exata.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-registry/container-registry-image-tag-version",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Um contêiner em um cluster do Azure Kubernetes Service (AKS) reinicia repetidamente.\nOs eventos do pod mostram falhas de investigação (probe failures), embora as métricas de CPU e memória no nível do nó estejam normais.\nVocê precisa diagnosticar a causa das reinicializações repetidas.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Dimensionar a implantação para mais réplicas.",
      "Diminuir o initialDelaySeconds da investigação de atividade (liveness probe) do contêiner.",
      "Drenar e reiniciar o nó que hospeda o pod.",
      "Inspecionar os eventos do pod e os logs do contêiner."
    ],
    "resposta": 3,
    "explicacao": "A primeira etapa de diagnóstico deve ser coletar evidências sem alterar o estado do cluster, inspecionando os eventos do pod e os logs do contêiner para identificar por que as investigações de integridade estão falhando. Dimensionar réplicas ou drenar o nó não resolve a causa raiz no aplicativo, e reduzir o initialDelaySeconds pode agravar o problema ao encerrar o contêiner antes de sua inicialização.",
    "link": "https://learn.microsoft.com/pt-br/troubleshoot/azure/azure-kubernetes/availability-performance/troubleshoot-pod-startup",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 03
  {
    "tipo": "multipla",
    "texto": "Você desenvolve um serviço de processamento de mensagens implantado nos Aplicativos de Contêiner do Azure (Azure Container Apps). O serviço lê mensagens de uma fila do Azure Service Bus.\nA solução deve minimizar os custos garantindo que NENHUM recurso de computação seja consumido quando a fila estiver vazia.\nVocê precisa configurar o dimensionamento para o serviço.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Aumentar a regra de dimensionamento para permitir a contagem máxima de réplicas em execução.",
      "Configurar a regra de dimensionamento para permitir o encerramento de todas as réplicas ativas.",
      "Configurar uma regra do Kubernetes Event-driven Autoscaler (KEDA) que monitora o tamanho da fila.",
      "Habilitar o dimensionamento por simultaneidade de entrada HTTP."
    ],
    "resposta": undefined,
    "respostas": [1, 2],
    "explicacao": "Para reduzir os custos a zero quando não há mensagens, é necessário permitir o dimensionamento até zero réplicas (encerrando todas as réplicas ativas) e configurar uma regra orientada a eventos do KEDA para monitorar o comprimento da fila do Azure Service Bus. Aumentar o limite máximo não reduz o consumo ocioso, e o dimensionamento HTTP não se aplica a cargas de trabalho acionadas por filas.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/scale-app",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 04
  {
    "tipo": "multipla",
    "texto": "Você configura as Tarefas do ACR (ACR Tasks) para automatizar compilações de imagens.\nAs imagens de contêiner devem ser recompiladas quando:\n• Ocorrerem atualizações no aplicativo.\n• Ocorrerem atualizações na imagem base, como quando a imagem do sistema operacional subjacente é atualizada.\n• Forem necessárias recompilações agendadas regularmente.\nVocê precisa configurar as Tarefas do ACR para dar suporte a recompilações automatizadas de imagens.\nQuais três gatilhos você deve configurar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Gatilho de temporizador (Timer trigger)",
      "Gatilho de commit de código-fonte (Source code commit trigger)",
      "Gatilho de evento de registro (Registry event trigger)",
      "Gatilho de atualização de imagem base (Base image update trigger)",
      "Gatilho de notificação por webhook (Webhook notification trigger)"
    ],
    "respostas": [0, 1, 3],
    "explicacao": "As Tarefas do ACR oferecem três tipos nativos de gatilhos para atender exatamente aos requisitos: gatilho de commit de código-fonte (atualizações do aplicativo), gatilho de atualização de imagem base (patches do sistema operacional ou dependências) e gatilho de temporizador (recompilações agendadas). Eventos de registro e notificações por webhook não são gatilhos nativos de compilação das Tarefas do ACR para esses cenários.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-registry/container-registry-tasks-overview",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 05
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo vários microsserviços para execução nos Aplicativos de Contêiner do Azure (Azure Container Apps).\nOs microsserviços devem permitir acesso HTTPS usando um domínio personalizado.\nVocê precisa configurar o domínio personalizado nos Aplicativos de Contêiner do Azure.\nEm qual ordem você deve executar as ações?",
    "itens": [
      { "label": "Adicionar o nome de domínio personalizado." },
      { "label": "Associar o certificado." },
      { "label": "Habilitar o ingresso (ingress)." },
      { "label": "Validar o nome de domínio personalizado." },
      { "label": "Adicionar registros DNS ao provedor de domínio." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Habilitar o ingresso (ingress)."],
      "2": ["Adicionar o nome de domínio personalizado."],
      "3": ["Adicionar registros DNS ao provedor de domínio."],
      "4": ["Validar o nome de domínio personalizado."],
      "5": ["Associar o certificado."]
    },
    "explicacao": "Primeiro é necessário habilitar o ingresso para expor o aplicativo de contêiner. Em seguida, adiciona-se o domínio personalizado no recurso do Azure para obter os registros DNS necessários (TXT e CNAME/A), configura-se esses registros no provedor DNS, valida-se a propriedade do domínio no Azure e, por fim, associa-se o certificado TLS/SSL ao domínio.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/custom-domains-certificates",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 06
  {
    "tipo": "unica",
    "texto": "Você planeja implantar um aplicativo nos Aplicativos de Contêiner do Azure (Azure Container Apps).\nVocê precisa configurar o aplicativo de contêiner para oferecer suporte à afinidade de sessão (session affinity).\nQual tipo de ingresso (ingress) e modo de revisão você deve atribuir ao aplicativo de contêiner?",
    "opcoes": [
      "Tipo de ingresso TCP e modo de revisão única",
      "Tipo de ingresso TCP e modo de várias revisões",
      "Tipo de ingresso HTTP e modo de várias revisões",
      "Tipo de ingresso HTTP e modo de revisão única"
    ],
    "resposta": 3,
    "explicacao": "A afinidade de sessão (sticky sessions) nos Aplicativos de Contêiner do Azure utiliza cookies gerenciados pelo controlador de ingresso HTTP para rotear solicitações subsequentes de um cliente à mesma réplica, o que exige o tipo de ingresso HTTP (não TCP) e o modo de revisão única para garantir o roteamento consistente do estado de sessão.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/sticky-sessions",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 07
  {
    "tipo": "dragdrop",
    "texto": "Você implanta uma API nos Aplicativos de Contêiner do Azure (Azure Container Apps).\nA solução deve fornecer as seguintes funcionalidades:\n• Dar suporte à ativação simultânea de várias versões do aplicativo.\n• Alocar uma porcentagem específica de solicitações de entrada para uma versão secundária.\nVocê precisa configurar o comportamento das revisões.\nAssocie cada configuração ao requisito correspondente. Cada configuração pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Divisão de tráfego (Traffic splitting)" },
      { "label": "Modo de revisão única (Single revision mode)" },
      { "label": "Isolamento de tráfego (Traffic isolation)" },
      { "label": "Modo de várias revisões (Multiple revision mode)" }
    ],
    "grupos": [
      "Testar uma nova revisão sem afetar o tráfego de produção.",
      "Rotear 20 por cento do tráfego para uma nova revisão."
    ],
    "respostas": {
      "Testar uma nova revisão sem afetar o tráfego de produção.": ["Modo de várias revisões (Multiple revision mode)"],
      "Rotear 20 por cento do tráfego para uma nova revisão.": ["Divisão de tráfego (Traffic splitting)"]
    },
    "explicacao": "O modo de várias revisões permite que mais de uma revisão fique ativa simultaneamente, possibilitando testar uma nova revisão por meio de sua URL ou rótulo dedicado sem direcionar tráfego de produção a ela. A divisão de tráfego permite distribuir pesos percentuais (como 20% para a nova revisão e 80% para a atual) entre revisões ativas.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/traffic-splitting",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 08
  {
    "tipo": "dragdrop",
    "texto": "Você planeja criar uma imagem Docker que executa um aplicativo ASP.NET Core chamado ContosoApp. Você possui um script de configuração chamado setupScript.ps1 e uma série de arquivos do aplicativo, incluindo ContosoApp.dll.\nVocê precisa criar um arquivo Dockerfile que atenda aos seguintes requisitos:\n• Chamar setupScript.ps1 quando o contêiner for compilado.\n• Executar ContosoApp.dll quando o contêiner for iniciado.\nO arquivo Dockerfile deve ser criado na mesma pasta em que ContosoApp.dll e setupScript.ps1 estão armazenados.\nQuais cinco comandos você deve usar na ordem correta?",
    "itens": [
      { "label": "CMD [\"dotnet\", \"ContosoApp.dll\"]" },
      { "label": "COPY . ." },
      { "label": "FROM microsoft/aspnetcore:latest" },
      { "label": "RUN powershell ./setupScript.ps1" },
      { "label": "WORKDIR /apps/ContosoApp" }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["FROM microsoft/aspnetcore:latest"],
      "2": ["WORKDIR /apps/ContosoApp"],
      "3": ["COPY . ."],
      "4": ["RUN powershell ./setupScript.ps1"],
      "5": ["CMD [\"dotnet\", \"ContosoApp.dll\"]"]
    },
    "explicacao": "Um Dockerfile deve começar com FROM para definir a imagem base. Em seguida, WORKDIR define o diretório de trabalho interno, COPY . . copia os arquivos do aplicativo e o script para esse diretório, RUN executa o script PowerShell durante a compilação da imagem e CMD define o comando padrão executado quando o contêiner inicia.",
    "link": "https://learn.microsoft.com/pt-br/dotnet/core/docker/build-container",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 09
  {
    "tipo": "dragdrop",
    "texto": "Você está preparando uma imagem de contêiner para implantação em produção.\nO processo de compilação e implantação da imagem de contêiner deve garantir o seguinte:\n• A imagem tem controle de versão exclusivo.\n• Autenticação segura é usada ao enviar por push a imagem para o Azure Container Registry (ACR).\n• A imagem é armazenada no ACR para implantação.\nAssocie cada ação ao requisito correspondente. Cada ação pode ser usada uma vez, mais de uma vez ou não ser usada.",
    "itens": [
      { "label": "Compilar a imagem localmente." },
      { "label": "Enviar por push (push) a imagem para o ACR." },
      { "label": "Usar uma tag exclusiva para a imagem." },
      { "label": "Autenticar-se no ACR usando o Microsoft Entra ID." }
    ],
    "grupos": [
      "Garantir que a imagem tenha controle de versão.",
      "Permitir o envio seguro (push) para o ACR.",
      "Armazenar a imagem no registro para implantação."
    ],
    "respostas": {
      "Garantir que a imagem tenha controle de versão.": ["Usar uma tag exclusiva para a imagem."],
      "Permitir o envio seguro (push) para o ACR.": ["Autenticar-se no ACR usando o Microsoft Entra ID."],
      "Armazenar a imagem no registro para implantação.": ["Enviar por push (push) a imagem para o ACR."]
    },
    "explicacao": "Usar tags exclusivas (como versão semântica ou ID de build) garante o versionamento da imagem sem sobrescrever artefatos anteriores. Autenticar com o Microsoft Entra ID habilita o controle de acesso baseado em função (RBAC) seguro sem credenciais administrativas fixas, e o envio por push armazena a imagem no repositório central do ACR para implantação.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-registry/container-registry-authentication",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 10
  {
    "tipo": "dragdrop",
    "texto": "Você planeja implantar um aplicativo Web no Azure Kubernetes Service (AKS).\nA solução deve:\n• Escalar horizontalmente (scale out) o aplicativo adicionando mais pods durante picos de uso de CPU.\n• Expor o aplicativo apenas internamente no cluster.\nAssocie cada recurso do Kubernetes ao requisito correspondente. Cada recurso pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Ingress" },
      { "label": "Deployment" },
      { "label": "Serviço ClusterIP" },
      { "label": "VerticalPodAutoscaler" },
      { "label": "HorizontalPodAutoscaler" }
    ],
    "grupos": [
      "Escalar horizontalmente o aplicativo.",
      "Expor o aplicativo apenas internamente."
    ],
    "respostas": {
      "Escalar horizontalmente o aplicativo.": ["HorizontalPodAutoscaler"],
      "Expor o aplicativo apenas internamente.": ["Serviço ClusterIP"]
    },
    "explicacao": "O HorizontalPodAutoscaler (HPA) aumenta ou diminui automaticamente o número de réplicas de pods com base em métricas como uso de CPU. O serviço ClusterIP expõe o aplicativo em um endereço IP interno acessível somente por outras cargas de trabalho dentro do mesmo cluster Kubernetes.",
    "link": "https://learn.microsoft.com/pt-br/azure/aks/concepts-scale",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 11
  {
    "tipo": "multipla",
    "texto": "Você implanta uma nova revisão de um aplicativo nos Aplicativos de Contêiner do Azure (ACA).\nVocê precisa migrar gradualmente o tráfego de produção para a revisão enquanto monitora o desempenho. Além disso, precisa ser capaz de reverter rapidamente (rollback).\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Usar o modo de revisão única.",
      "Reiniciar a revisão.",
      "Habilitar o modo de várias revisões.",
      "Aumentar a contagem de réplicas.",
      "Usar a divisão de tráfego (traffic splitting)."
    ],
    "respostas": [2, 4],
    "explicacao": "Para realizar implantações graduais (canário ou azul-verde) com reversão rápida, é necessário habilitar o modo de várias revisões (mantendo a versão anterior e a nova ativas ao mesmo tempo) e configurar a divisão de tráfego para redirecionar percentuais progressivos de solicitações e reverter imediatamente caso ocorram problemas.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/revisions",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 12
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implantar um aplicativo dos Aplicativos de Contêiner do Azure chamado App1. O App1 usará uma chave de acesso para se conectar a uma API de back-end.\nA solução deve armazenar a chave fora do ambiente do App1 e minimizar os esforços de manutenção.\nVocê precisa configurar o armazenamento seguro de chaves para o App1. Selecione as opções apropriadas para cada requisito.",
    "pares": [
      {
        "requisito": "Fornecer o armazenamento da chave para o App1:",
        "opcoes": [
          "Chave do Azure Key Vault",
          "Segredo do Azure Key Vault",
          "Segredo dos Aplicativos de Contêiner do Azure"
        ],
        "resposta": 1
      },
      {
        "requisito": "Proteger o acesso do App1 ao armazenamento de chaves:",
        "opcoes": [
          "Entidade de serviço (Service principal)",
          "Identidade gerenciada (Managed identity)",
          "Identidade de carga de trabalho (Workload identity)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Chaves de acesso de API são armazenadas como segredos no Azure Key Vault, mantendo-as centralizadas e fora do ambiente do aplicativo de contêiner. A identidade gerenciada permite que o App1 se autentique no Key Vault via Microsoft Entra ID sem precisar gerenciar ou rotacionar credenciais de entidade de serviço.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/manage-secrets",
    "dominio": "Proteger soluções de IA na nuvem com identidades e segredos",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 13
  {
    "tipo": "multipla",
    "texto": "Você tem o código-fonte de um contêiner armazenado em um repositório Git.\nO registro de contêiner deve compilar e armazenar automaticamente uma nova imagem sempre que um desenvolvedor fizer commit de código no repositório Git.\nVocê deve minimizar o uso de infraestrutura de compilação externa.\nVocê precisa configurar o Azure Container Registry (ACR) para gerenciar o processo de compilação de forma nativa e automática.\nQuais dois componentes do ACR você deve usar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Webhook",
      "Tarefa rápida (Quick task)",
      "Regra de cache de artefato (Artifact Cache rule)",
      "Tarefa acionada por código-fonte (Source-triggered task)"
    ],
    "respostas": [0, 3],
    "explicacao": "Uma tarefa acionada por código-fonte (source-triggered task) no ACR compila e armazena imagens nativamente na nuvem sem exigir infraestrutura externa, utilizando um webhook configurado no repositório Git para notificar o ACR automaticamente a cada commit. Tarefas rápidas são execuções sob demanda sem automação de commit, e o cache de artefatos serve para armazenar imagens de registros upstream.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-registry/container-registry-tasks-overview",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 14
  {
    "tipo": "dragdrop",
    "texto": "Você tem um cluster existente do Azure Kubernetes Service (AKS) e uma imagem de contêiner armazenada no Azure Container Registry.\nVocê deve implantar uma nova versão sem interromper o tráfego.\nVocê precisa executar uma atualização sem interrupção (rolling update) usando um arquivo de manifesto.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Aplicar o manifesto atualizado." },
      { "label": "Atualizar a tag da imagem no manifesto de implantação." },
      { "label": "Verificar o status da distribuição (rollout status)." },
      { "label": "Excluir a implantação existente e recriá-la." },
      { "label": "Dimensionar a implantação para zero antes de atualizar." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Atualizar a tag da imagem no manifesto de implantação."],
      "2": ["Aplicar o manifesto atualizado."],
      "3": ["Verificar o status da distribuição (rollout status)."]
    },
    "explicacao": "Para realizar um rolling update declarativo sem tempo de inatividade no AKS, primeiro atualize a tag da imagem no arquivo YAML do manifesto, aplique o manifesto com kubectl apply e verifique o progresso com kubectl rollout status. Excluir a implantação ou escalar para zero causaria interrupção no tráfego.",
    "link": "https://learn.microsoft.com/pt-br/azure/aks/tutorial-kubernetes-app-update",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 15
  {
    "tipo": "dragdrop",
    "texto": "Você está implantando um serviço de IA nos Aplicativos de Contêiner do Azure (ACA).\nO serviço deve recuperar segredos com segurança do Azure Key Vault usando uma identidade gerenciada.\nVocê precisa configurar o acesso seguro.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Conceder a função Usuário de Segredos do Key Vault (Key Vault Secrets User) à identidade gerenciada." },
      { "label": "Configurar uma política de acesso com a permissão de recuperação (recover)." },
      { "label": "Recuperar o segredo usando o SDK." },
      { "label": "Atribuir uma identidade gerenciada atribuída pelo sistema." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Atribuir uma identidade gerenciada atribuída pelo sistema."],
      "2": ["Conceder a função Usuário de Segredos do Key Vault (Key Vault Secrets User) à identidade gerenciada."],
      "3": ["Recuperar o segredo usando o SDK."]
    },
    "explicacao": "Primeiro é necessário habilitar/atribuir a identidade gerenciada ao aplicativo de contêiner para criar sua identidade no Microsoft Entra ID. Em seguida, atribui-se a função RBAC Key Vault Secrets User com o princípio do menor privilégio para leitura de segredos e, por fim, o aplicativo usa o SDK do Azure Key Vault com DefaultAzureCredential para recuperar o segredo.",
    "link": "https://learn.microsoft.com/pt-br/azure/key-vault/general/rbac-guide",
    "dominio": "Proteger soluções de IA na nuvem com identidades e segredos",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 16
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA Fabrikam Inc. moderniza sua plataforma de recomendação de produtos e previsão de demanda com IA no Azure.\n• Arquitetura: API de recomendação em Python nos Aplicativos de Contêiner do Azure (ACA); embeddings armazenados no Banco de Dados do Azure para PostgreSQL com pgvector; cache no Azure Managed Redis; retreinamento em lote no AKS.\n• Requisitos: latência de busca semântica abaixo de 200 ms no pico; indexação vetorial de alta dimensão residente em RAM com filtragem de metadados; ingestão diária contínua de milhões de novos embeddings de transações sem degradar o desempenho.\n\nVocê precisa configurar os recursos de banco de dados da instância do Banco de Dados do Azure para PostgreSQL. Selecione a configuração apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "Atender ao requisito de latência de busca semântica de 200 ms:",
        "opcoes": [
          "Aumentar os vCores de computação.",
          "Aumentar max_connections.",
          "Aumentar a alocação de memória."
        ],
        "resposta": 0
      },
      {
        "requisito": "Otimizar o ambiente para residência em memória do índice pgvector de alta dimensão:",
        "opcoes": [
          "Habilitar réplica de leitura.",
          "Aumentar max_connections.",
          "Aumentar a alocação de memória."
        ],
        "resposta": 2
      },
      {
        "requisito": "Dar suporte à ingestão contínua de embeddings baseados em transações:",
        "opcoes": [
          "Habilitar dimensionamento automático de armazenamento (storage autoscale).",
          "Aumentar os vCores de computação.",
          "Aumentar a retenção de backup."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Os cálculos matemáticos de distância vetorial são intensivos em CPU, portanto aumentar os vCores melhora a taxa de transferência para atingir latência abaixo de 200 ms. Manter índices vetoriais de alta dimensão (como HNSW) em RAM exige maior alocação de memória para evitar paginação em disco. O dimensionamento automático de armazenamento garante capacidade contínua de disco conforme milhões de novos embeddings são ingeridos.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-optimize-performance-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 17
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA Fabrikam Inc. executa cargas de trabalho de retreinamento de modelos em lote no Azure Kubernetes Service (AKS).\n• Requisitos: minimizar custos desalocando recursos em períodos de inatividade e evitando dimensionamento descontrolado; usar Kubernetes Event-driven Autoscaling (KEDA) para que os trabalhos em lote escalem com base no tamanho da fila e ofereçam suporte a dimensionamento até zero (scale-to-zero).\n\nVocê precisa implantar uma carga de trabalho de retreinamento em lote. Selecione as configurações apropriadas de dimensionamento com KEDA no AKS.",
    "pares": [
      {
        "requisito": "Acionar o dimensionamento com base na profundidade da fila:",
        "opcoes": [
          "Dimensionador de utilização de CPU (CPU utilization scaler)",
          "Dimensionador do Azure Service Bus (Azure Service Bus scaler)",
          "Dimensionador de simultaneidade HTTP (HTTP concurrency scaler)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Desalocar instâncias quando a fila de mensagens estiver vazia:",
        "opcoes": [
          "Mínimo de réplicas = 0",
          "Mínimo de réplicas = 1"
        ],
        "resposta": 0
      },
      {
        "requisito": "Evitar dimensionamento em rajada (burst) descontrolado:",
        "opcoes": [
          "Máximo de réplicas = 10",
          "Permitir que o sistema determine o máximo de réplicas"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O dimensionador do Azure Service Bus no KEDA monitora o número de mensagens na fila para acionar o escalonamento. Definir o mínimo de réplicas como 0 habilita o scale-to-zero para economizar custos durante a ociosidade, e definir um limite explícito de máximo de réplicas (como 10) evita custos descontrolados durante picos repentinos.",
    "link": "https://learn.microsoft.com/pt-br/azure/aks/keda-about",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 18
  {
    "tipo": "comboboxs",
    "texto": "Você está desenvolvendo um aplicativo baseado em microsserviços que usa os Aplicativos de Contêiner do Azure (Azure Container Apps).\nTodos os aplicativos devem residir na mesma rede virtual, compartilhar a mesma configuração do Dapr e o mesmo local de registro em log, além de oferecer suporte à configuração da quantidade de memória e recursos de computação disponíveis para os contêineres.\nComplete o comando da CLI do Azure:\naz containerapp [1] [2] -n MyContainerApp -g MyResourceGroup --location eastus2 [3]",
    "pares": [
      {
        "requisito": "1º segmento do comando [1]:",
        "opcoes": [
          "env",
          "create",
          "add-on"
        ],
        "resposta": 0
      },
      {
        "requisito": "2º segmento do comando [2]:",
        "opcoes": [
          "env",
          "create",
          "add-on"
        ],
        "resposta": 1
      },
      {
        "requisito": "3º segmento do comando [3]:",
        "opcoes": [
          "--enable-mtls",
          "--internal-only",
          "--enable-workload-profiles"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Os aplicativos de contêiner que compartilham rede virtual, Dapr e logs residem em um mesmo ambiente criado com az containerapp env create. O parâmetro --enable-workload-profiles habilita perfis de carga de trabalho no ambiente, permitindo configurar computação e memória dedicadas para os contêineres.",
    "link": "https://learn.microsoft.com/pt-br/cli/azure/containerapp/env",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 19
  {
    "tipo": "dragdrop",
    "texto": "Você está projetando uma solução que usará dois aplicativos do Azure Functions: App1 e App2. O App1 é baseado em Windows e será implantado como código. O App2 é baseado em Linux e será implantado como imagem de contêiner. Estimativas mostram que a duração do processamento de solicitações para ambos variará de 1 a 10 minutos.\nVocê planeja implementar App1 e App2 usando planos de hospedagem que atendam aos seguintes requisitos:\n• O processamento das solicitações pode ser concluído dentro do intervalo de tempo estimado.\n• O comportamento de dimensionamento automático é orientado a eventos.\n• O limite superior de dimensionamento é maximizado.\nAssocie o plano de hospedagem apropriado a cada aplicativo. Cada plano pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Premium" },
      { "label": "Dedicado (Dedicated)" },
      { "label": "Consumo (Consumption)" }
    ],
    "grupos": [
      "App1",
      "App2"
    ],
    "respostas": {
      "App1": ["Premium"],
      "App2": ["Premium"]
    },
    "explicacao": "O plano Premium do Azure Functions oferece dimensionamento orientado a eventos, tempos limite estendidos (muito acima de 10 minutos), ausência de cold start e maior limite de escala que o plano Consumo, além de ser o plano orientado a eventos que oferece suporte à implantação de imagens de contêiner personalizadas no Linux (o plano Consumo tradicional não oferece suporte a contêineres personalizados, e o plano Dedicado não possui dimensionamento nativo orientado a eventos).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-functions/functions-scale",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Você está desenvolvendo um aplicativo de microsserviços nos Aplicativos de Contêiner do Azure. A geração de relatórios deve ser executada todos os domingos à meia-noite, minimizar os recursos durante a execução, registrar métricas no mesmo local e usar a mesma rede virtual dos outros contêineres.\nComplete o comando da CLI do Azure:\naz containerapp [1] [2] \\\n  --name ReportGenerationApp \\\n  --resource-group MyResourceGroup \\\n  --environment MyEnvironmentName \\\n  --image myimage:latest \\\n  --trigger-type [3] \\\n  --replica-timeout 5 \\\n  --replica-retry-limit 2 \\\n  --replica-completion-count 1 \\\n  --parallelism 1 \\\n  --cron-expression \"0 0 * * 0\"",
    "pares": [
      {
        "requisito": "1º subcomando [1]:",
        "opcoes": [
          "env",
          "job",
          "create"
        ],
        "resposta": 1
      },
      {
        "requisito": "2º subcomando [2]:",
        "opcoes": [
          "env",
          "job",
          "create"
        ],
        "resposta": 2
      },
      {
        "requisito": "Valor de --trigger-type [3]:",
        "opcoes": [
          "Event",
          "Manual",
          "Schedule"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Trabalhos pontuais ou agendados que terminam após a conclusão utilizam Trabalhos de Aplicativos de Contêiner do Azure (az containerapp job create), que aceitam parâmetros como --trigger-type, --replica-timeout e --cron-expression. Como a execução é agendada por expressão CRON aos domingos à meia-noite, o tipo de gatilho deve ser Schedule.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/jobs",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 21
  {
    "tipo": "dragdrop",
    "texto": "Você possui duas instâncias do Azure Container Registry (ACR): ACR01 e ACR02.\nVocê planeja implementar um aplicativo em contêiner chamado APP1 que usará uma imagem base chamada BASE1. A imagem do APP1 será armazenada no ACR01 e a imagem BASE1 será armazenada no ACR02.\nVocê precisa automatizar a implementação usando uma sequência de cinco comandos da CLI do Azure para garantir que a imagem APP1 no ACR01 seja atualizada automaticamente quando BASE1 for atualizada.\nEm qual ordem você deve organizar os comandos?",
    "itens": [
      { "label": "az role assignment create" },
      { "label": "az acr task create" },
      { "label": "az acr task run" },
      { "label": "az acr build" },
      { "label": "az acr task credential add" }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["az role assignment create"],
      "2": ["az acr task create"],
      "3": ["az acr task credential add"],
      "4": ["az acr build"],
      "5": ["az acr task run"]
    },
    "explicacao": "Primeiro concede-se permissão à identidade gerenciada (az role assignment create) para acessar segredos/registros; em seguida cria-se a tarefa no ACR01 (az acr task create) e adicionam-se as credenciais do registro externo ACR02 à tarefa (az acr task credential add); por fim, compila-se a imagem base (az acr build) e executa-se a tarefa (az acr task run) para validar a compilação automatizada.",
    "link": "https://learn.microsoft.com/pt-br/azure/container-registry/container-registry-tutorial-base-image-update",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 22
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa usa Aplicativos de Contêiner do Azure. Um aplicativo chamado App1 reside no grupo de recursos RG1.\nVocê habilita o modo de várias revisões no App1 e precisa garantir que o tráfego seja roteado para cada revisão.\nComplete o comando da CLI do Azure:\naz [1] [2] traffic set \\\n  --name App1 \\\n  --resource-group RG1 \\\n  --revision-weight <REVISION_1>=80 <REVISION_2>=20",
    "pares": [
      {
        "requisito": "1º segmento do comando [1]:",
        "opcoes": [
          "container",
          "containerapp",
          "network",
          "resource"
        ],
        "resposta": 1
      },
      {
        "requisito": "2º segmento do comando [2]:",
        "opcoes": [
          "app",
          "connection",
          "ingress",
          "revision"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Na CLI do Azure, os comandos para Aplicativos de Contêiner do Azure pertencem ao grupo az containerapp, e a configuração de divisão de pesos de tráfego entre revisões é executada no subgrupo ingress por meio de az containerapp ingress traffic set.",
    "link": "https://learn.microsoft.com/pt-br/cli/azure/containerapp/ingress/traffic",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 23
  {
    "tipo": "dragdrop",
    "texto": "Você cria uma assinatura do Azure e, em seguida, um grupo de recursos do Azure.\nVocê planeja criar uma tarefa em contêiner que será executada em intervalos regulares nos Aplicativos de Contêiner do Azure.\nVocê precisa automatizar a criação da tarefa no grupo de recursos usando comandos da CLI do Azure.\nQuais três comandos você deve organizar em sequência?",
    "itens": [
      { "label": "az containerapp job create" },
      { "label": "az containerapp connected-env create" },
      { "label": "az containerapp registry set" },
      { "label": "az provider register" },
      { "label": "az containerapp env create" },
      { "label": "az containerapp job start" }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["az provider register"],
      "2": ["az containerapp env create"],
      "3": ["az containerapp job create"]
    },
    "explicacao": "Em uma assinatura recém-criada, primeiro é preciso registrar o provedor de recursos Microsoft.App (az provider register). Depois, cria-se o ambiente dos Aplicativos de Contêiner do Azure (az containerapp env create) que hospeda a infraestrutura compartilhada e, por último, cria-se o trabalho agendado (az containerapp job create).",
    "link": "https://learn.microsoft.com/pt-br/azure/container-apps/jobs-get-started-cli",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 24
  {
    "tipo": "comboboxs",
    "texto": "Você tem um Dockerfile que compila uma imagem chamada image1. A imagem e sua imagem base estão em repositórios separados de um Azure Container Registry chamado registry1. O código-fonte de image1 está no repositório GitHub app1 da conta account1.\nVocê planeja atualizar image1 automaticamente sempre que sua imagem base ou a ramificação main do repositório GitHub forem atualizadas.\nComplete o comando da CLI do Azure:\naz [1] task create --registry registry1 --name task1 --image image1:{{.Run.ID}} --arg REGISTRY_NAME=registry1.azurecr.io --[2] https://github.com/account1/app1.git#main --file Dockerfile",
    "pares": [
      {
        "requisito": "1º segmento do comando [1]:",
        "opcoes": [
          "acr",
          "image",
          "automation"
        ],
        "resposta": 0
      },
      {
        "requisito": "2º segmento do comando [2]:",
        "opcoes": [
          "arg",
          "target",
          "context"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O comando az acr task create cria tarefas automatizadas no Azure Container Registry. O parâmetro --context especifica a localização do contexto de código-fonte (URL do repositório GitHub e branch #main) a partir do qual o Dockerfile será compilado.",
    "link": "https://learn.microsoft.com/pt-br/cli/azure/acr/task",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 25
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA Fabrikam Inc. utiliza o Banco de Dados do Azure para PostgreSQL com pgvector para armazenar embeddings e realizar busca por similaridade vetorial combinada com filtragem de metadados.\n• Requisitos: latência de busca semântica abaixo de 200 ms; aplicar índices secundários somente após o carregamento em massa (bulk loading) dos embeddings para maximizar a taxa de transferência de ingestão; realizar cálculos de similaridade apenas em produtos que atendam às restrições obrigatórias de metadados.\n\nVocê precisa implementar o fluxo de trabalho de recuperação semântica para o mecanismo de recomendação.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Aumentar a alocação de memória do Redis para a camada de cache." },
      { "label": "Executar uma busca por similaridade usando uma cláusula WHERE e o operador <=>." },
      { "label": "Definir um esquema de tabela com colunas de vetor e de metadados." },
      { "label": "Criar um índice B-tree nas colunas de vetor de embedding." },
      { "label": "Carregar vetores de embedding e metadados de produtos associados." },
      { "label": "Configurar um índice Hierarchical Navigable Small World (HNSW) nas colunas de vetor de embedding." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Definir um esquema de tabela com colunas de vetor e de metadados."],
      "2": ["Carregar vetores de embedding e metadados de produtos associados."],
      "3": ["Configurar um índice Hierarchical Navigable Small World (HNSW) nas colunas de vetor de embedding."],
      "4": ["Executar uma busca por similaridade usando uma cláusula WHERE e o operador <=>."]
    },
    "explicacao": "Primeiro define-se o esquema da tabela com a coluna vector do pgvector e as colunas de metadados. Em seguida, carrega-se o volume inicial de dados em massa (atendendo ao requisito de indexar somente após o bulk load), cria-se o índice vetorial HNSW para buscas rápidas de vizinhos mais próximos e, por fim, executam-se as consultas filtrando com WHERE e ordenando pela distância de cosseno (<=>). Índices B-tree não são apropriados para colunas vetoriais.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-use-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA plataforma de recomendação armazena embeddings no Banco de Dados do Azure para PostgreSQL com pgvector.\n• Requisitos: latência de busca semântica abaixo de 200 ms; usar filtragem de metadados para reduzir a sobrecarga computacional; cálculos de similaridade vetorial devem ser realizados apenas em produtos que atendam a restrições obrigatórias de metadados.\n\nVocê precisa otimizar as consultas de busca vetorial com base nos requisitos técnicos.\nO que você deve fazer?",
    "opcoes": [
      "Criar um índice B-tree nas colunas de filtro de metadados.",
      "Aumentar o parâmetro max_connections.",
      "Aumentar a configuração shared_buffers.",
      "Criar um índice IVFFlat na coluna de embedding."
    ],
    "resposta": 0,
    "explicacao": "Criar índices B-tree nas colunas de metadados frequentemente filtradas permite ao planejador de consultas do PostgreSQL restringir rapidamente o conjunto de registros elegíveis antes de executar os cálculos de distância vetorial, reduzindo diretamente a sobrecarga de CPU e a latência. Ajustar max_connections ou shared_buffers não otimiza a filtragem seletiva, e IVFFlat sem otimização do filtro de metadados não atende à restrição principal do requisito.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-optimize-performance-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 27
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA API de recomendação em contêiner (ACA) conecta-se ao Banco de Dados do Azure para PostgreSQL.\n• Requisitos: seguir o modelo Zero Trust usando identidades gerenciadas para toda autenticação serviço-a-banco (credenciais em texto simples são proibidas); suportar alta simultaneidade de conexões com latência mínima; proteger a estabilidade do banco durante picos sazonais de tráfego.\n\nVocê precisa otimizar a conectividade segura com o banco de dados a partir da API de recomendação. Selecione a configuração apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "Cumprir a política de autenticação para acesso ao banco de dados:",
        "opcoes": [
          "Usar biblioteca de pool de conexões.",
          "Usar autenticação com identidade gerenciada.",
          "Armazenar credenciais em variáveis de ambiente."
        ],
        "resposta": 1
      },
      {
        "requisito": "Dar suporte a solicitações de alta simultaneidade com latência mínima:",
        "opcoes": [
          "Usar tamanho de pool ilimitado.",
          "Usar uma biblioteca de pool de conexões.",
          "Aumentar o parâmetro max_connections do banco de dados."
        ],
        "resposta": 1
      },
      {
        "requisito": "Proteger a estabilidade do banco de dados durante picos de tráfego:",
        "opcoes": [
          "Configurar o tamanho máximo do pool (maximum pool size).",
          "Habilitar a execução assíncrona de consultas.",
          "Implementar uma política de repetição com espera exponencial."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A identidade gerenciada elimina credenciais estáticas em arquivos ou variáveis de ambiente, atendendo ao modelo Zero Trust. Uma biblioteca de pool de conexões reutiliza conexões existentes para reduzir a latência de handshake em alta simultaneidade, e definir um tamanho máximo de pool impede que picos repentinos esgotem os recursos de conexão do PostgreSQL.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/concepts-pgbouncer",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA API de recomendação em Python nos Aplicativos de Contêiner do Azure realiza consultas de alta simultaneidade ao Banco de Dados do Azure para PostgreSQL.\n• Requisito: as conexões de banco de dados devem suportar alta simultaneidade com latência mínima por meio da otimização de conexões.\n\nVocê precisa melhorar a taxa de transferência (throughput) para solicitações simultâneas do aplicativo ao PostgreSQL.\nO que você deve implementar?",
    "opcoes": [
      "Implementar pool de conexões (connection pooling).",
      "Aumentar shared_buffers.",
      "Habilitar réplicas de leitura.",
      "Aumentar max_connections."
    ],
    "resposta": 0,
    "explicacao": "No PostgreSQL, cada conexão cria um processo separado no sistema operacional com custo relevante de CPU e memória. O pool de conexões (como PgBouncer ou pool no aplicativo) reutiliza conexões abertas, elevando a taxa de transferência e reduzindo a latência em cenários de alta simultaneidade. Apenas aumentar max_connections eleva a contenção de recursos sem resolver a sobrecarga de abertura de conexões.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/concepts-pgbouncer",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 29
  {
    "tipo": "dragdrop",
    "texto": "Estudo de Caso — Fabrikam Inc.\nA API de recomendação usa o Azure Managed Redis como camada de cache.\n• Requisitos: manter recomendações de baixa latência em buscas recorrentes; expirar entradas de cache automaticamente após 10 minutos; implementar mecanismo reativo para invalidar entradas do cache quando houver atualizações de metadados e preços no catálogo.\n\nVocê precisa configurar a integração com o Redis para a API de recomendação. Associe cada configuração ao requisito correspondente.",
    "itens": [
      { "label": "Habilitar persistência RDB do Redis." },
      { "label": "Configurar Tempo de Vida (Time to Live - TTL) em cada chave de cache." },
      { "label": "Publicar eventos de invalidação em um canal do Redis." },
      { "label": "Implementar o padrão cache-aside com carregamento lento (lazy loading)." }
    ],
    "grupos": [
      "Cumprir a política de expiração definida para os resultados de recomendação.",
      "Dar suporte ao requisito de integridade e atualização dos dados para alterações do catálogo.",
      "Atender à meta de latência de busca para solicitações recorrentes de produtos."
    ],
    "respostas": {
      "Cumprir a política de expiração definida para os resultados de recomendação.": ["Configurar Tempo de Vida (Time to Live - TTL) em cada chave de cache."],
      "Dar suporte ao requisito de integridade e atualização dos dados para alterações do catálogo.": ["Publicar eventos de invalidação em um canal do Redis."],
      "Atender à meta de latência de busca para solicitações recorrentes de produtos.": ["Implementar o padrão cache-aside com carregamento lento (lazy loading)."]
    },
    "explicacao": "O TTL garante a expiração automática após 10 minutos. Publicar eventos de invalidação em um canal Pub/Sub do Redis permite que todas as instâncias invalidem imediatamente dados desatualizados após mudanças no catálogo. O padrão cache-aside carrega dados sob demanda no cache, acelerando solicitações recorrentes.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/patterns/cache-aside",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você implanta várias instâncias de um processador de feed de alterações (change feed processor) para lidar com uma alta taxa de ingestão no Azure Cosmos DB for NoSQL.\nCada instância do processador deve processar um subconjunto diferente de partições.\nVocê precisa garantir que a carga de trabalho seja balanceada entre todas as instâncias do processador.\nO que você deve configurar?",
    "opcoes": [
      "Precisão de indexação (indexing precision)",
      "Consistência forte (strong consistency)",
      "Contêiner de concessão (lease container)",
      "Taxa de transferência de dimensionamento automático (autoscale throughput)"
    ],
    "resposta": 2,
    "explicacao": "O contêiner de concessão (lease container) coordena o processamento do feed de alterações entre várias instâncias de trabalho, armazenando o estado (pontos de verificação) e distribuindo dinamicamente as concessões de partições para balancear a carga sem sobreposição.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/change-feed-processor",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 31
  {
    "tipo": "unica",
    "texto": "Um aplicativo executa busca por similaridade em 5 milhões de embeddings armazenados no Banco de Dados do Azure para PostgreSQL com pgvector. As consultas frequentemente filtram por department antes de classificar pela distância de cosseno.\nA latência P95 das consultas de similaridade vetorial excede a meta de SLA. O monitoramento mostra alto uso sustentado de CPU durante a execução das consultas.\nVocê precisa reduzir a latência P95 das consultas de similaridade vetorial filtradas.\nO que você deve fazer?",
    "opcoes": [
      "Criar índices B-tree nas colunas de metadados filtradas com frequência.",
      "Armazenar os embeddings como JSON.",
      "Aumentar a dimensionalidade dos embeddings.",
      "Aumentar o tempo limite da instrução (statement timeout)."
    ],
    "resposta": 0,
    "explicacao": "Criar índices B-tree nas colunas de metadados (como department) reduz drasticamente o número de linhas avaliadas antes do cálculo de distância vetorial, diminuindo o uso de CPU e a latência P95. Armazenar vetores como JSON impede o uso de índices vetoriais nativos, aumentar a dimensionalidade eleva o custo computacional e aumentar o timeout apenas mascara a lentidão.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-optimize-performance-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Você armazena embeddings em uma propriedade chamada embedding em um contêiner do Azure Cosmos DB for NoSQL.\nVocê deve recuperar os cinco documentos mais semelhantes a um embedding de entrada.\nVocê precisa construir a consulta de similaridade.\nO que você deve fazer?",
    "opcoes": [
      "Usar paginação por deslocamento (offset pagination).",
      "Impor consistência forte (strong consistency).",
      "Agrupar pelo valor do embedding (Group by).",
      "Limitar o número de resultados."
    ],
    "resposta": 3,
    "explicacao": "Em consultas de busca vetorial no Azure Cosmos DB for NoSQL usando VectorDistance, é obrigatório limitar os resultados (por exemplo, SELECT TOP 5) junto à cláusula ORDER BY VectorDistance(...) para retornar apenas os documentos mais próximos e otimizar o consumo de RUs. Agrupar por embedding ou usar paginação por deslocamento não resolve a recuperação top-N, e consistência forte não controla o ranking da consulta.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/vector-search",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 33
  {
    "tipo": "unica",
    "texto": "Você está desenvolvendo um aplicativo Java para implantação no Azure. O aplicativo armazena dados confidenciais no Azure Cosmos DB.\nVocê precisa configurar o Always Encrypted para criptografar os dados confidenciais dentro do aplicativo.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Criar uma chave gerenciada pelo cliente (CMK) e armazená-la em uma nova instância do Azure Key Vault.",
      "Criar uma chave de criptografia de dados (DEK) usando o SDK do Azure Cosmos DB e armazená-la no Azure Cosmos DB.",
      "Criar uma identidade gerenciada do Microsoft Entra ID e atribuí-la a uma nova instância do Azure Key Vault.",
      "Criar um novo contêiner para incluir uma política de criptografia com as propriedades JSON a serem criptografadas."
    ],
    "resposta": 0,
    "explicacao": "No Always Encrypted para Azure Cosmos DB, o primeiro passo é estabelecer a chave mestra de criptografia (CMK) armazenada de forma segura no Azure Key Vault. Somente depois que a CMK existe é possível encapsular chaves de criptografia de dados (DEK) e associar a política de criptografia do lado do cliente ao contêiner.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/how-to-always-encrypted",
    "dominio": "Proteger soluções de IA na nuvem com identidades e segredos",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 34
  {
    "tipo": "multipla",
    "texto": "Você está desenvolvendo uma API de busca com IA que armazena em cache resultados de busca semântica no Redis.\nOs resultados da busca devem permanecer em cache por 10 minutos. Se os dados subjacentes forem alterados, as entradas em cache NÃO deverão ser retornadas.\nVocê precisa implementar uma estratégia cache-aside para garantir a consistência dos dados.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Configurar uma notificação de cache para eventos de espaço de chaves (keyspace events).",
      "Excluir as chaves de cache relacionadas quando os dados de origem forem alterados.",
      "Implementar expiração deslizante (sliding expiration) com base no acesso à chave.",
      "Configurar um Tempo de Vida (TTL) de 10 minutos em cada chave."
    ],
    "respostas": [1, 3],
    "explicacao": "Definir um TTL absoluto de 10 minutos garante a duração exata do cache, enquanto excluir proativamente as chaves relacionadas quando a fonte de dados é modificada garante que dados obsoletos nunca sejam retornados. A expiração deslizante estenderia o prazo além de 10 minutos, e notificações de keyspace apenas reagem a eventos do próprio Redis, não às alterações na origem.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/patterns/cache-aside",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Você armazena embeddings no Redis usando chaves no formato doc:{id}. Alguns embeddings são acessados com frequência, enquanto outros raramente são usados.\nVocê precisa implementar uma estratégia de cache que mantenha na memória apenas os embeddings acessados com frequência.\nO que você deve usar?",
    "opcoes": [
      "volatile-ttl",
      "allkeys-lru",
      "Comando EXPIRE",
      "Expiração por janela de tempo (time-window expiration)"
    ],
    "resposta": 1,
    "explicacao": "A política de remoção (eviction policy) allkeys-lru remove automaticamente as chaves menos usadas recentemente em todo o conjunto de chaves quando a memória atinge o limite, mantendo os embeddings frequentemente acessados em memória. O comando EXPIRE e a política volatile-ttl dependem de prazos fixos (TTL), não do padrão de acesso.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-configure",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 36
  {
    "tipo": "multipla",
    "texto": "Você implanta um aplicativo de IA em várias regiões do Azure.\nO aplicativo deve conseguir visualizar gravações em todas as regiões dentro de uma janela de tempo previsível.\nVocê precisa determinar o nível de consistência apropriado.\nQuais são os dois níveis de consistência que você pode usar para atingir a meta? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Sessão (Session)",
      "Forte (Strong)",
      "Obsolescência limitada (Bounded staleness)",
      "Eventual"
    ],
    "respostas": [1, 2],
    "explicacao": "A consistência Forte garante que todas as leituras em qualquer região reflitam imediatamente a gravação confirmada mais recente, e a Obsolescência Limitada garante que as leituras fiquem atrasadas no máximo por um intervalo de tempo ou número de versões configurável e previsível. Sessão aplica-se apenas a uma única sessão de cliente e Eventual não oferece garantia de tempo.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/consistency-levels",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 37
  {
    "tipo": "comboboxs",
    "texto": "Você está desenvolvendo um sistema orientado a eventos que reage a documentos novos ou atualizados no Azure Cosmos DB for NoSQL.\nO aplicativo deve processar documentos novos ou atualizados conforme aparecem no contêiner usando um processador de feed de alterações e manter o estado do processador entre execuções.\nSelecione os componentes apropriados para cada requisito.",
    "pares": [
      {
        "requisito": "Ler alterações do contêiner de origem:",
        "opcoes": [
          "Contêiner de concessão (Lease container)",
          "Contêiner monitorado (Monitored container)",
          "Contêiner vetorial (Vector container)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Armazenar estado de continuação e propriedade das partições:",
        "opcoes": [
          "Contêiner de indexação (Indexing container)",
          "Contêiner de concessão (Lease container)",
          "Contêiner monitorado (Monitored container)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Processar itens novos ou atualizados no modo padrão do feed de alterações:",
        "opcoes": [
          "Modo de verificação completa (Full scan mode)",
          "Modo de versão mais recente (Latest version mode)",
          "Modo de consistência forte (Strong consistency mode)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O contêiner monitorado é a fonte onde ocorrem as inserções e atualizações. O contêiner de concessão armazena os tokens de continuação e coordena a propriedade das partições entre instâncias. O modo de versão mais recente (Latest version mode) é o modo padrão do feed de alterações, retornando inserções e atualizações mais recentes.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/change-feed-processor",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 38
  {
    "tipo": "comboboxs",
    "texto": "Você está desenvolvendo um aplicativo que usa uma API Python para executar consultas de similaridade no Banco de Dados do Azure para PostgreSQL. O aplicativo cria uma nova conexão de banco de dados para cada solicitação.\nDurante picos de tráfego, o aplicativo falha intermitentemente ao abrir novas sessões e os logs indicam que o número máximo de conexões foi atingido.\nVocê precisa configurar a estratégia de pool de conexões para reduzir a sobrecarga de estabelecimento de conexões e maximizar a reutilização em alta simultaneidade. Selecione as opções apropriadas.",
    "pares": [
      {
        "requisito": "Tecnologia de pool de conexões:",
        "opcoes": [
          "PgBouncer",
          "Dimensionamento da camada de computação",
          "Vácuo automático (Automatic vacuum)",
          "Extensão do tempo limite de conexão"
        ],
        "resposta": 0
      },
      {
        "requisito": "Modo de pool (Pooling mode):",
        "opcoes": [
          "Modo de pool de sessão (Session pooling mode)",
          "Modo de conexão direta (Direct connection mode)",
          "Modo de pool de instrução (Statement pooling mode)",
          "Modo de pool de transação (Transaction pooling mode)"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "O PgBouncer é o pooler de conexões integrado ao Banco de Dados do Azure para PostgreSQL — Servidor Flexível. O modo de pool de transação (transaction pooling) maximiza o compartilhamento em cargas de alta simultaneidade, liberando a conexão do servidor imediatamente após o término de cada transação.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/concepts-pgbouncer",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 39
  {
    "tipo": "comboboxs",
    "texto": "Você está desenvolvendo uma solução de Geração Aumentada por Recuperação (RAG) para uma empresa.\nRespostas de IA e vetores de embedding são armazenados em cache no Redis.\nA solução deve atender aos seguintes requisitos:\n• As respostas de IA devem expirar exatamente 24 horas após serem armazenadas em cache.\n• Os embeddings em cache devem refletir sempre os dados de origem atuais.\nSelecione a ação apropriada no Redis para cada requisito.",
    "pares": [
      {
        "requisito": "As respostas de IA devem expirar exatamente 24 horas após serem armazenadas em cache:",
        "opcoes": [
          "Configurar remoção allkeys-lru.",
          "Redefinir a expiração em cada leitura.",
          "Definir um Tempo de Vida (TTL) em cada chave."
        ],
        "resposta": 2
      },
      {
        "requisito": "Os embeddings em cache devem refletir sempre os dados de origem atuais:",
        "opcoes": [
          "Configurar remoção volatile-lru.",
          "Excluir as chaves relacionadas quando o documento for alterado.",
          "Aumentar a alocação máxima de memória."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Definir um TTL fixo de 24 horas (86.400 segundos) garante a expiração exata após o armazenamento, sem prolongar o prazo a cada leitura. Para manter os embeddings atualizados com a origem, deve-se excluir (invalidar) imediatamente as chaves associadas sempre que o documento de origem sofrer alteração.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-best-practices-memory-management",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 40
  {
    "tipo": "comboboxs",
    "texto": "Você está implementando recuperação semântica no Redis.\nA solução deve oferecer suporte a busca por similaridade vetorial de baixa latência por vizinho mais próximo aproximado (ANN) para cargas de trabalho de recuperação de IA em grande escala.\nSelecione as configurações apropriadas do esquema vetorial.",
    "pares": [
      {
        "requisito": "Tipo de campo para o embedding:",
        "opcoes": [
          "Numeric",
          "Tag",
          "Vector"
        ],
        "resposta": 2
      },
      {
        "requisito": "Configuração de índice:",
        "opcoes": [
          "Índice Flat (Flat index)",
          "Índice HNSW (HNSW index)",
          "Índice de metadados (Metadata index)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No mecanismo de busca do Redis, embeddings são definidos com o tipo de campo Vector. Para buscas por vizinho mais próximo aproximado (ANN) de baixa latência em grande escala, o índice HNSW (Hierarchical Navigable Small World) oferece desempenho significativamente superior à busca exata de força bruta do índice Flat.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-tutorial-vector-similarity",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 41
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo um aplicativo .NET que usa o Azure Cosmos DB for NoSQL para armazenar dados por meio do SDK do Azure Cosmos DB for NoSQL.\nO aplicativo deve executar as seguintes tarefas:\n• Inicializar a conexão usando o ponto de extremidade e a chave da conta.\n• Definir a taxa de transferência compartilhada (shared throughput).\n• Executar operações CRUD (criar, ler, atualizar e excluir) em itens armazenados em um contêiner.\nAssocie cada componente do SDK ao requisito correspondente.",
    "itens": [
      { "label": "Database" },
      { "label": "CosmosClient" },
      { "label": "Container" },
      { "label": "Política de indexação (Indexing policy)" }
    ],
    "grupos": [
      "Inicializar a conexão usando o ponto de extremidade e a chave da conta.",
      "Definir a taxa de transferência compartilhada.",
      "Executar operações CRUD de itens."
    ],
    "respostas": {
      "Inicializar a conexão usando o ponto de extremidade e a chave da conta.": ["CosmosClient"],
      "Definir a taxa de transferência compartilhada.": ["Database"],
      "Executar operações CRUD de itens.": ["Container"]
    },
    "explicacao": "O objeto CosmosClient é o ponto de entrada que gerencia a conexão e a autenticação com a conta. A taxa de transferência compartilhada entre vários contêineres é configurada no nível de Database, enquanto as operações CRUD em documentos JSON são executadas pelo objeto Container.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/sdk-dotnet-v3",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 42
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo uma página Web que usa o Azure Cosmos DB para armazenar documentos no formato:\n{ \"name\": \"John\", \"city\": \"Seattle\" }\nVocê cria a seguinte consulta:\nSELECT * FROM People p ORDER BY p.name, p.city DESC\nVocê precisa configurar a política de indexação do Azure Cosmos DB para dar suporte à consulta:\n{\n  \"automatic\": true,\n  \"indexingMode\": \"Consistent\",\n  \"includedPaths\": [ { \"path\": \"/*\" } ],\n  \"excludedPaths\": [],\n  \"[1]\": [\n    [\n      { \"path\": \"/name\", \"order\": \"descending\" },\n      { \"path\": \"/city\", \"order\": \"[2]\" }\n    ]\n  ]\n}\nAssocie o segmento JSON apropriado a cada lacuna ([1] e [2]).",
    "itens": [
      { "label": "orderBy" },
      { "label": "sortOrder" },
      { "label": "ascending" },
      { "label": "descending" },
      { "label": "compositeIndexes" }
    ],
    "grupos": ["1", "2"],
    "respostas": {
      "1": ["compositeIndexes"],
      "2": ["ascending"]
    },
    "explicacao": "Consultas com ORDER BY em várias propriedades exigem um índice composto definido em compositeIndexes. A consulta ordena por p.name ASC (padrão) e p.city DESC. Um índice composto atende à consulta quando possui a mesma sequência de direções ou a sequência exatamente inversa; como /name está definido como descending, /city deve ser ascending.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/index-policy",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 43
  {
    "tipo": "multipla",
    "texto": "Você está projetando uma tabela do Banco de Dados do Azure para PostgreSQL para busca semântica. As consultas filtram frequentemente pela coluna created_at.\nO esquema deve oferecer suporte à busca por similaridade vetorial e à filtragem confiável de datas.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Armazenar created_at como uma cadeia de caracteres de formato livre (free-form string).",
      "Armazenar embeddings em uma coluna pgvector.",
      "Armazenar embeddings em uma coluna varchar.",
      "Usar uma coluna timestamp tipada para created_at."
    ],
    "respostas": [1, 3],
    "explicacao": "A extensão pgvector fornece o tipo de dados vetorial nativo necessário para operadores de distância e índices ANN (HNSW/IVFFlat). Usar uma coluna timestamp tipada para created_at garante integridade temporal, aritmética de datas e uso eficiente de índices B-tree em filtros de intervalo, ao contrário de strings livres.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-use-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você tem um serviço Web de pagamento de entregas de alimentos que usa o Azure Cosmos DB. Você planeja adicionar um recurso de gorjeta (tip) que exige que a propriedade tip no documento esteja presente e contenha um valor numérico, mesmo para clientes antigos que ainda não enviam essa propriedade.\nComplete o pré-gatilho (pre-trigger) em JavaScript:\nfunction ensureTip() {\n  var r = [1]\n  var i = r.getBody();\n  [2]\n    i[\"tip\"] = 0;\n  }\n  [3]\n}",
    "pares": [
      {
        "requisito": "1ª lacuna [1] — Obter a requisição de entrada:",
        "opcoes": [
          "_value();",
          "_.readDocument('item');",
          "getContext().getRequest();",
          "getContext().getResponse();"
        ],
        "resposta": 2
      },
      {
        "requisito": "2ª lacuna [2] — Verificar se tip está ausente ou não numérico:",
        "opcoes": [
          "if (!(\"tip\" in i)) {",
          "if (request.getValue(\"tip\") === null) {",
          "if (isNaN(i[\"tip\"]) || i[\"tip\"] === null) {",
          "if (typeof _.pluck(\"tip\") == 'number') {"
        ],
        "resposta": 2
      },
      {
        "requisito": "3ª lacuna [3] — Aplicar o corpo modificado à requisição:",
        "opcoes": [
          "r.setBody(i);",
          "r.setValue(i);",
          "_.upsertDocument(i);",
          "_.replaceDocument(i);"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Um pré-gatilho intercepta o item antes da gravação usando getContext().getRequest(). A condição isNaN(i[\"tip\"]) || i[\"tip\"] === null valida tanto a ausência da propriedade (isNaN(undefined) é true) quanto valores não numéricos ou nulos, definindo 0 como padrão. Por fim, r.setBody(i) grava o documento atualizado na requisição.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/how-to-write-stored-procedures-triggers-udfs",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 45
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo um aplicativo Python que lê dados do Azure Cosmos DB for NoSQL usando o SDK azure-cosmos.\nVocê precisa se conectar a uma conta existente e executar uma consulta SQL em um contêiner existente.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Inicializar DatabaseProxy." },
      { "label": "Executar a consulta." },
      { "label": "Especificar o nome do banco de dados." },
      { "label": "Obter a referência do contêiner." },
      { "label": "Inicializar CosmosClient." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Inicializar CosmosClient."],
      "2": ["Inicializar DatabaseProxy."],
      "3": ["Obter a referência do contêiner."],
      "4": ["Executar a consulta."]
    },
    "explicacao": "No SDK azure-cosmos para Python, primeiro inicializa-se o objeto CosmosClient com o endpoint e credenciais; em seguida obtém-se o objeto DatabaseProxy (get_database_client), a partir dele obtém-se a referência ao contêiner (ContainerProxy via get_container_client) e, por fim, executa-se a consulta SQL com query_items.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/sdk-python",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 46
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo uma solução para um hospital usando o Azure Cosmos DB for NoSQL com nível de consistência padrão definido como Forte (Strong) e modo de indexação Consistente.\nVocê precisa minimizar a latência e qualquer impacto na disponibilidade substituindo o nível de consistência padrão no nível da consulta para atender aos seguintes cenários:\n• Os detalhes mais recentes do status do paciente devem ser recuperados mesmo se vários usuários em locais diferentes atualizarem o registro.\n• Os dados de monitoramento de saúde do paciente recuperados devem ser a versão atual ou a versão anterior.\n• Após a alta do paciente e a avaliação de todas as cobranças, o registro de faturamento contém as cobranças finais.\nAssocie o nível de consistência apropriado a cada requisito.",
    "itens": [
      { "label": "Forte (Strong)" },
      { "label": "Eventual" },
      { "label": "Obsolescência limitada (Bounded Staleness)" },
      { "label": "Prefixo consistente (Consistent Prefix)" }
    ],
    "grupos": [
      "Retornar o status mais recente do paciente.",
      "Retornar dados de monitoramento de saúde com no máximo uma versão de atraso.",
      "Após a alta do paciente e avaliação de todas as cobranças, recuperar os dados de faturamento corretos com as cobranças finais."
    ],
    "respostas": {
      "Retornar o status mais recente do paciente.": ["Forte (Strong)"],
      "Retornar dados de monitoramento de saúde com no máximo uma versão de atraso.": ["Obsolescência limitada (Bounded Staleness)"],
      "Após a alta do paciente e avaliação de todas as cobranças, recuperar os dados de faturamento corretos com as cobranças finais.": ["Eventual"]
    },
    "explicacao": "A consistência Forte garante sempre a leitura da gravação confirmada mais recente para o status do paciente. A Obsolescência Limitada permite limitar o atraso máximo a um número específico de versões (neste caso, uma versão). Como os dados finais de faturamento não sofrem mais alterações após a alta, a consistência Eventual oferece a menor latência e o menor custo de RUs.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/consistency-levels",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 47
  {
    "tipo": "comboboxs",
    "texto": "Você desenvolve um aplicativo que vende imagens geradas por IA e iniciou uma campanha de marketing que exibe anúncios exclusivos a cada dois dias.\nOs dados de vendas são armazenados no Azure Cosmos DB com a data de cada venda na propriedade whenFinished. O departamento de marketing precisa de uma exibição que mostre o número de vendas de cada anúncio exclusivo.\nComplete a consulta SQL do Azure Cosmos DB:\nSELECT [1], [2]\nFROM c\nGROUP BY [3]",
    "pares": [
      {
        "requisito": "1ª expressão do SELECT [1]:",
        "opcoes": [
          "max(c.whenFinished)",
          "sum(c.whenFinished)",
          "count(c.whenFinished)"
        ],
        "resposta": 2
      },
      {
        "requisito": "2ª expressão do SELECT [2]:",
        "opcoes": [
          "DateTimeBin(c.whenFinished, 'day', 2)",
          "DateTimePart(c.whenFinished, 'day', 2)",
          "DateTimeBin(c.whenFinished, 'hour', 12)",
          "DateTimePart(c.whenFinished, 'hour', 12)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Expressão do GROUP BY [3]:",
        "opcoes": [
          "DateTimeBin(c.whenFinished, 'day', 2)",
          "DateTimePart(c.whenFinished, 'day', 2)",
          "DateTimeBin(c.whenFinished, 'hour', 12)",
          "DateTimePart(c.whenFinished, 'hour', 12)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para contar o total de vendas utiliza-se count(c.whenFinished). Como os anúncios mudam a cada 2 dias, a função DateTimeBin(c.whenFinished, 'day', 2) agrupa os carimbos de data/hora em intervalos de 2 dias, devendo ser repetida exatamente da mesma forma na cláusula GROUP BY.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/query/datetimebin",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 48
  {
    "tipo": "dragdrop",
    "texto": "Você está implementando um sistema de Geração Aumentada por Recuperação (RAG) usando os recursos nativos de busca vetorial do Azure Cosmos DB for NoSQL.\nVocê tem um contêiner chamado Documents que armazena artigos técnicos, cada um contendo uma propriedade chamada embedding.\nAssocie cada configuração ao requisito correspondente para oferecer suporte à recuperação semântica.",
    "itens": [
      { "label": "Configurar um índice vetorial." },
      { "label": "Configurar um índice composto." },
      { "label": "Armazenar os dados como uma matriz numérica (numeric array)." },
      { "label": "Armazenar os dados como uma string codificada em Base64." }
    ],
    "grupos": [
      "Facilitar cálculos matemáticos de distância entre pontos de dados.",
      "Definir o esquema do documento para dados de alta dimensão."
    ],
    "respostas": {
      "Facilitar cálculos matemáticos de distância entre pontos de dados.": ["Configurar um índice vetorial."],
      "Definir o esquema do documento para dados de alta dimensão.": ["Armazenar os dados como uma matriz numérica (numeric array)."]
    },
    "explicacao": "No Azure Cosmos DB for NoSQL, os embeddings de alta dimensão são armazenados no documento JSON como matrizes numéricas (arrays de números de ponto flutuante), e a configuração de uma política e índice vetorial (flat, quantizedFlat ou diskANN) habilita cálculos eficientes de distância matemática (cosseno, euclidiana ou produto escalar).",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/vector-search",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 49
  {
    "tipo": "dragdrop",
    "texto": "Um aplicativo de busca semântica consulta o Banco de Dados do Azure para PostgreSQL em uma tabela com as seguintes colunas:\n• embedding (pgvector)\n• department\n• created_at\nO aplicativo deve retornar os cinco documentos mais semelhantes para um embedding de consulta somente do departamento Finance.\nAssocie cada componente de consulta ao requisito correspondente.",
    "itens": [
      { "label": "WHERE department = 'Finance'" },
      { "label": "WHERE department ILIKE 'fin%'" },
      { "label": "ORDER BY created_at DESC LIMIT 5" },
      { "label": "ORDER BY embedding <=> :query_embedding LIMIT 5" }
    ],
    "grupos": [
      "Filtrar linhas para o departamento Finance.",
      "Classificar por similaridade e retornar os cinco primeiros."
    ],
    "respostas": {
      "Filtrar linhas para o departamento Finance.": ["WHERE department = 'Finance'"],
      "Classificar por similaridade e retornar os cinco primeiros.": ["ORDER BY embedding <=> :query_embedding LIMIT 5"]
    },
    "explicacao": "A cláusula WHERE department = 'Finance' aplica o filtro exato de metadados sem corresponder a outros prefixos indesejados. No pgvector, o operador <=> calcula a distância de cosseno; ordenar de forma crescente com LIMIT 5 retorna os cinco documentos mais próximos semanticamente.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-use-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 50
  {
    "tipo": "unica",
    "texto": "Você desenvolve um aplicativo de IA que armazena documentos de telemetria no Azure Cosmos DB for NoSQL.\nCada documento contém 30 propriedades. As consultas filtram apenas por deviceId e timestamp.\nAs operações de gravação consomem mais Unidades de Solicitação (RUs) do que o esperado.\nVocê precisa reduzir o consumo de RUs nas operações de gravação mantendo o desempenho das consultas.\nO que você deve fazer?",
    "opcoes": [
      "Excluir propriedades não utilizadas da indexação.",
      "Configurar indexação seletiva nas propriedades consultadas.",
      "Migrar para uma chave de partição diferente.",
      "Habilitar consistência forte para todas as solicitações."
    ],
    "resposta": 0,
    "explicacao": "Por padrão, o Azure Cosmos DB indexa todas as propriedades de todos os documentos (/*), gerando sobrecarga de RUs nas gravações. Excluir as 28 propriedades não utilizadas via excludedPaths na política de indexação reduz diretamente o custo de gravação mantendo os índices necessários para deviceId e timestamp.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/index-policy",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 51
  {
    "tipo": "dragdrop",
    "texto": "Um sistema de recomendação armazena 3 milhões de embeddings no Banco de Dados do Azure para PostgreSQL.\nDurante os horários de pico, a latência P95 das consultas de similaridade aumenta e a taxa de acertos de cache (cache hit ratio) cai significativamente. Você suspeita que o conjunto de trabalho do índice vetorial não cabe mais na memória, resultando em mais leituras em disco.\nVocê precisa escalar os recursos do servidor e validar o resultado.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Escalar para uma camada com mais memória por vCore." },
      { "label": "Revisar a pressão de memória e a taxa de acertos de cache durante os horários de pico e compará-las à linha de base." },
      { "label": "Aumentar a dimensionalidade dos embeddings." },
      { "label": "Desabilitar o autovacuum." },
      { "label": "Antes dos horários de pico, executar uma carga de trabalho fixa para capturar a latência P95 de linha de base e capturar EXPLAIN ANALYZE para a consulta vetorial." },
      { "label": "Executar novamente o mesmo benchmark e comparar as latências P95 e P99." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Antes dos horários de pico, executar uma carga de trabalho fixa para capturar a latência P95 de linha de base e capturar EXPLAIN ANALYZE para a consulta vetorial."],
      "2": ["Revisar a pressão de memória e a taxa de acertos de cache durante os horários de pico e compará-las à linha de base."],
      "3": ["Escalar para uma camada com mais memória por vCore."],
      "4": ["Executar novamente o mesmo benchmark e comparar as latências P95 e P99."]
    },
    "explicacao": "Uma validação de desempenho rigorosa começa estabelecendo uma linha de base antes do pico (P95 e EXPLAIN ANALYZE), compara a pressão de memória e a taxa de cache durante o pico para confirmar o gargalo de RAM, aplica o escalonamento vertical para uma camada otimizada para memória e repete exatamente o mesmo benchmark para comprovar a melhoria nas latências P95 e P99.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-optimize-performance-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 52
  {
    "tipo": "unica",
    "texto": "Você está implementando o requisito de expiração para resumos gerados por IA no cache Redis.\nVocê precisa remover (expurgar) os resumos de IA cinco minutos após a criação, independentemente da frequência com que são acessados.\nO que você deve fazer?",
    "opcoes": [
      "Definir maxmemory-policy como allkeys-lru.",
      "Configurar expiração absoluta em cada chave de cache.",
      "Usar o comando PERSIST após cada operação de leitura bem-sucedida.",
      "Implementar expiração deslizante (sliding expiration) em cada chave de cache."
    ],
    "resposta": 1,
    "explicacao": "A expiração absoluta (por exemplo, EXPIRE ou SET com EX 300) atribui um TTL fixo no momento da criação, garantindo que o item seja removido exatamente após 5 minutos independentemente dos acessos. A expiração deslizante reinicia o contador a cada leitura, PERSIST remove o TTL e allkeys-lru só remove chaves quando há pressão de memória.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-best-practices-memory-management",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você otimiza uma API de inferência de IA que usa cache Redis.\nVocê deve reduzir o risco de servir dados desatualizados enquanto minimiza a sobrecarga de gerenciamento de cache.\nVocê precisa implementar a estratégia de cache que atende aos requisitos.\nO que você deve fazer?",
    "opcoes": [
      "Acionar a invalidação quando os dados de origem forem alterados.",
      "Definir a política de remoção (eviction policy) como allkeys-lru.",
      "Aumentar a alocação de memória.",
      "Redefinir a expiração a cada leitura."
    ],
    "resposta": 0,
    "explicacao": "Acionar a invalidação reativamente quando os dados de origem mudam assegura o frescor dos dados com sobrecarga mínima, pois a manutenção ocorre apenas quando há modificação real. Aumentar a memória ou redefinir o TTL em leituras pode manter dados obsoletos por mais tempo, e allkeys-lru gerencia capacidade, não consistência.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/best-practices/caching",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Você está implementando recuperação semântica para um chatbot.\nOs embeddings já estão armazenados no Redis. No entanto, as consultas de similaridade vetorial não retornam correspondências.\nVocê precisa resolver o problema da busca por similaridade vetorial.\nO que você deve fazer?",
    "opcoes": [
      "Configurar um índice secundário somente de metadados.",
      "Habilitar replicação geográfica.",
      "Criar um índice vetorial FLAT no campo embedding.",
      "Definir um Tempo de Vida (TTL) de 24 horas nas chaves de embedding."
    ],
    "resposta": 2,
    "explicacao": "Apenas gravar vetores em chaves Hash ou JSON no Redis não permite consultas de similaridade; é obrigatório criar um índice vetorial (como FLAT ou HNSW) no campo embedding para que o mecanismo de busca possa indexar os vetores e retornar correspondências. Índices apenas de metadados, replicação geográfica ou TTL não habilitam a busca vetorial.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-tutorial-vector-similarity",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 55
  {
    "tipo": "simnao",
    "texto": "Você está criando um recurso de busca semântica para um chatbot e armazena embeddings de documentos no Redis.\nVocê analisa o seguinte código Python:\n01 import numpy as np\n02 from redis import Redis\n03 embedding = np.array([0.12, 0.98, 0.44], dtype=np.float32).tobytes()\n04 r = Redis(\n05   host=\"myredis.redis.cache.windows.net\",\n06   port=6380,\n07   password=\"accesskey\",\n08   ssl=True\n09 )\n10 r.hset(\"doc:1\", mapping={\"embedding\": embedding})\n11 r.expire(\"doc:1\", 600)\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O embedding é armazenado como um campo de hash.",
      "O código habilita a busca por similaridade no campo embedding.",
      "A chave expirará após 10 minutos."
    ],
    "respostas": [true, false, true],
    "explicacao": "Afirmação 1 (Sim): r.hset(\"doc:1\", mapping={\"embedding\": embedding}) armazena o vetor binário como um campo dentro de uma estrutura Hash do Redis. Afirmação 2 (Não): apenas gravar os bytes com hset não habilita busca por similaridade; seria necessário criar um índice vetorial (FT.CREATE / create_index) no campo embedding. Afirmação 3 (Sim): r.expire(\"doc:1\", 600) define um TTL de 600 segundos, equivalente a exatamente 10 minutos.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-tutorial-vector-similarity",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 56
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Proseware Inc.\nA Proseware Inc. desenvolve soluções empresariais de gestão do conhecimento com IA no Azure.\n• Arquitetura: documentos, metadados e embeddings são armazenados no Azure Cosmos DB for NoSQL; o Azure Functions gera embeddings vetoriais para documentos hospedados no Cosmos DB e envia mensagens ao Service Bus para atualizar índices de busca; APIs de back-end em ACA executam busca semântica.\n• Requisitos: embeddings para documentos novos ou atualizados no Azure Cosmos DB for NoSQL devem ser gerados automaticamente; minimizar consumo de RUs e esforços de desenvolvimento.\n\nVocê precisa configurar as atualizações de embeddings vetoriais de acordo com os requisitos. Selecione as configurações apropriadas.",
    "pares": [
      {
        "requisito": "Identificar alterações de documentos que devem acionar a vetorização:",
        "opcoes": [
          "Processador de feed de alterações (Change feed processor)",
          "Verificação completa periódica do contêiner",
          "Consulta SELECT entre partições"
        ],
        "resposta": 0
      },
      {
        "requisito": "Escalar horizontalmente (scale out) o processamento de vetorização:",
        "opcoes": [
          "Contêiner de concessão (Lease container)",
          "Nível de consistência forte",
          "Taxa de transferência de RUs no contêiner"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O processador de feed de alterações escuta inserções e atualizações em tempo quase real sem exigir varreduras completas dispendiosas em RUs. O contêiner de concessão coordena o estado e distribui partições entre várias instâncias de processamento, permitindo escalar horizontalmente a vetorização.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/change-feed-processor",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 57
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Proseware Inc.\nA plataforma de gestão do conhecimento armazena documentos, metadados e embeddings vetoriais no Azure Cosmos DB for NoSQL.\n• Requisito técnico: o consumo de RUs do Azure Cosmos DB for NoSQL deve ser minimizado.\n• Problema conhecido: picos de consumo de RUs durante consultas de similaridade vetorial.\n\nVocê precisa resolver o problema conhecido resultante das consultas de similaridade vetorial.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Adicionar um índice composto nos campos vetoriais e propriedades de metadados do contêiner.",
      "Modificar a precisão de indexação dos campos vetoriais.",
      "Definir o nível de consistência da conta como Forte (Strong).",
      "Alterar o tipo de índice vetorial de flat para quantizedFlat ou diskANN."
    ],
    "respostas": [1, 3],
    "explicacao": "Alterar o índice vetorial de flat (busca exata que consome muitos RUs em grandes volumes) para quantizedFlat ou diskANN reduz drasticamente o custo de RUs nas consultas vetoriais, assim como ajustar a precisão/quantização dos vetores indexados. Consistência Forte aumenta o consumo de RUs, e índices compostos tradicionais não indexam campos vetoriais.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/vector-search",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 58
  {
    "tipo": "comboboxs",
    "texto": "Você tem um aplicativo do Azure Functions usando o plano de hospedagem Consumo com as seguintes funções:\n• f1 — Gatilho HTTP\n• f2 — Gatilho Timer\n• f3 — Gatilho Azure Queues\nVocê planeja habilitar a concorrência dinâmica (dynamic concurrency) no aplicativo, e a empresa exige que cada função compatível tenha seu nível de concorrência gerenciado separadamente.\nSelecione o nome do arquivo de configuração e o nome da função compatível.",
    "pares": [
      {
        "requisito": "Nome do arquivo:",
        "opcoes": [
          "function.json",
          "host.json",
          "local.settings.json"
        ],
        "resposta": 1
      },
      {
        "requisito": "Nome da função:",
        "opcoes": [
          "f1",
          "f2",
          "f3"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A concorrência dinâmica no Azure Functions é habilitada no arquivo host.json por meio de concurrency.dynamicConcurrencyEnabled. Entre os gatilhos listados, apenas o gatilho Azure Queues (f3) oferece suporte à concorrência dinâmica; gatilhos HTTP (f1) e Timer (f2) não são suportados.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-functions/functions-concurrency",
    "dominio": "Implementar soluções de computação em contêineres e sem servidor",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 59
  {
    "tipo": "comboboxs",
    "texto": "Você provisionou uma conta do Azure Cosmos DB for NoSQL chamada account1 com o nível de consistência padrão.\nVocê planeja configurar o nível de consistência por solicitação como prefixo consistente (consistent prefix) para operações de leitura e gravação em account1.\nIdentifique o nível de consistência resultante para operações de leitura e gravação.",
    "pares": [
      {
        "requisito": "Operações de leitura:",
        "opcoes": [
          "strong",
          "session",
          "consistent prefix"
        ],
        "resposta": 2
      },
      {
        "requisito": "Operações de gravação:",
        "opcoes": [
          "strong",
          "session",
          "consistent prefix"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O nível de consistência padrão de uma nova conta do Azure Cosmos DB é Sessão (session). O SDK permite flexibilizar (enfraquecer) o nível de consistência por solicitação apenas em operações de leitura (resultando em consistent prefix), enquanto operações de gravação sempre seguem a consistência padrão da conta (session).",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/consistency-levels",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 60
  {
    "tipo": "simnao",
    "texto": "Você cria um contêiner do Azure Cosmos DB executando o seguinte script PowerShell:\n$resourceGroupName = \"testResourceGroup\"\n$accountName = \"testCosmosAccount\"\n$databaseName = \"testDatabase\"\n$containerName = \"testContainer\"\n$partitionKeyPath = \"/EmployeeId\"\n$autoscaleMaxThroughput = 5000\nNew-AzCosmosDBSqlContainer -ResourceGroupName $resourceGroupName -AccountName $accountName -DatabaseName $databaseName -Name $containerName -PartitionKeyKind Hash -PartitionKeyPath $partitionKeyPath -AutoscaleMaxThroughput $autoscaleMaxThroughput\n\nVocê cria as seguintes consultas direcionadas ao contêiner:\n1) SELECT * FROM c WHERE c.EmployeeId > '12345'\n2) SELECT * FROM c WHERE c.UserId = '12345'\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A taxa de transferência mínima do contêiner é de 400 RU/s.",
      "A primeira instrução de consulta é uma consulta em partição (in-partition).",
      "A segunda instrução de consulta é uma consulta entre partições (cross-partition)."
    ],
    "respostas": [false, false, true],
    "explicacao": "Afirmação 1 (Não): com dimensionamento automático configurado para máximo de 5.000 RU/s, o mínimo é sempre 10% do máximo, ou seja, 500 RU/s (não 400 RU/s). Afirmação 2 (Não): embora filtre pela chave de partição EmployeeId, o uso do operador de intervalo (>) em vez de igualdade (=) faz com que a consulta percorra múltiplas partições. Afirmação 3 (Sim): filtrar por UserId (que não é a chave de partição /EmployeeId) resulta em uma consulta entre partições.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/provision-throughput-autoscale",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 61
  {
    "tipo": "comboboxs",
    "texto": "Você está desenvolvendo um sistema orientado a eventos que reage a documentos novos ou atualizados no Azure Cosmos DB for NoSQL.\nO aplicativo deve processar documentos novos ou atualizados conforme aparecem no contêiner usando um processador de feed de alterações e manter o estado do processador entre execuções.\nSelecione os componentes apropriados para cada requisito.",
    "pares": [
      {
        "requisito": "Ler alterações do contêiner de origem:",
        "opcoes": [
          "Contêiner de concessão (Lease container)",
          "Contêiner monitorado (Monitored container)",
          "Contêiner vetorial (Vector container)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Armazenar estado de continuação e propriedade das partições:",
        "opcoes": [
          "Contêiner de indexação (Indexing container)",
          "Contêiner de concessão (Lease container)",
          "Contêiner monitorado (Monitored container)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Processar itens novos ou atualizados no modo padrão do feed de alterações:",
        "opcoes": [
          "Modo de verificação completa (Full scan mode)",
          "Modo de versão mais recente (Latest version mode)",
          "Modo de consistência forte (Strong consistency mode)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O contêiner monitorado fornece o fluxo de inserções e atualizações, o contêiner de concessão coordena pontos de verificação e propriedade de partições entre instâncias e o modo de versão mais recente é o modo padrão do feed de alterações.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/change-feed-processor",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 62
  {
    "tipo": "multipla",
    "texto": "Você está desenvolvendo uma solução que usará um banco de dados Azure Cosmos DB com várias partições e o SDK mais recente do Azure Cosmos DB.\nA solução deve atender aos seguintes requisitos:\n• Enviar operações de inserção e atualização para uma conta do Armazenamento de Blobs do Azure.\n• Processar alterações em todas as partições imediatamente.\n• Permitir a paralelização do processamento de alterações.\nQuais são duas maneiras possíveis de atingir essa meta? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Criar uma Função do Azure que usa um gatilho para o Azure Cosmos DB e configurá-lo para se conectar ao contêiner.",
      "Criar uma API do Serviço de Aplicativo do Azure e implementar o estimador de feed de alterações (change feed estimator) do SDK, escalando com várias instâncias.",
      "Criar um trabalho em segundo plano no Azure Kubernetes Service (AKS) e implementar o recurso de feed de alterações do SDK.",
      "Criar uma Função do Azure que usa um objeto FeedIterator para processar o feed de alterações pelo modelo pull no contêiner e usar um objeto FeedRange para paralelizar o processamento em várias funções."
    ],
    "respostas": [0, 3],
    "explicacao": "O gatilho do Azure Functions para Azure Cosmos DB implementa nativamente o modelo push baseado no processador de feed de alterações com distribuição automática de partições e integração direta com o Armazenamento de Blobs. Alternativamente, o modelo pull com FeedIterator e FeedRange permite paralelizar explicitamente o consumo por intervalos de chaves de partição. O estimador apenas mede o atraso (lag) sem processar itens.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/change-feed-design-patterns",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 63
  {
    "tipo": "comboboxs",
    "texto": "Uma empresa tem uma conta do Azure Cosmos DB for NoSQL configurada para consistência de sessão. Os dados são gravados em uma única região do Azure e podem ser lidos em três regiões.\nUm aplicativo que acessa os dados usando o SDK tem os seguintes requisitos:\n• As leituras devem retornar a versão confirmada mais recente de um item em qualquer região do Azure.\n• Os itens do contêiner não devem ser excluídos automaticamente.\nSelecione a alteração apropriada para cada requisito.",
    "pares": [
      {
        "requisito": "As leituras devem retornar a versão confirmada mais recente de um item:",
        "opcoes": [
          "Alterar o nível de consistência usando o SDK.",
          "Alterar o nível de consistência padrão na conta.",
          "Configurar o cache integrado na conta.",
          "Configurar a conta para gravar dados em várias regiões do Azure."
        ],
        "resposta": 1
      },
      {
        "requisito": "Os itens não devem ser excluídos automaticamente:",
        "opcoes": [
          "Alterar a propriedade Tempo de Vida (TTL) nos itens para 0.",
          "Alterar a propriedade Tempo de Vida (TTL) nos itens para -1.",
          "Configurar um bloqueio de recurso na conta.",
          "Configurar um bloqueio de recurso no contêiner."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Não é possível fortalecer a consistência via SDK além do padrão da conta; portanto, para garantir consistência Forte em todas as regiões, deve-se alterar o nível de consistência padrão na conta. Para impedir a expiração automática de itens individuais mesmo com TTL habilitado no contêiner, define-se o TTL do item como -1.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/time-to-live",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Você gerencia uma conta do Azure Cosmos DB for NoSQL chamada account1 com nível de consistência de sessão, contendo o banco db1 e o contêiner container1.\nVocê planeja desenvolver o aplicativo App1, em que instâncias individuais executam leituras e gravações, e vários nós precisam participar da mesma sessão.\nVocê precisa obter o token de sessão para compartilhá-lo entre os nós.\nQual objeto você deve usar?",
    "opcoes": [
      "Resposta de documento (Document response)",
      "Política de conexão (Connection policy)",
      "Opções de feed (Feed options)",
      "Opções de solicitação (Request options)"
    ],
    "resposta": 0,
    "explicacao": "Na consistência de sessão, o token de sessão atualizado é retornado nos cabeçalhos do objeto de resposta de documento (Document/Item response) após uma operação de gravação. O aplicativo lê esse token da resposta para compartilhá-lo com outros nós, que então o enviam nas opções de solicitação (Request options) das leituras subsequentes.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/how-to-manage-consistency",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 65
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo um aplicativo .NET que usa o Azure Cosmos DB for NoSQL por meio do SDK do Azure Cosmos DB for NoSQL.\nO aplicativo deve executar as seguintes tarefas:\n• Inicializar a conexão usando o ponto de extremidade e a chave da conta.\n• Definir a taxa de transferência compartilhada.\n• Executar operações CRUD em itens armazenados em um contêiner.\nAssocie cada componente do SDK ao requisito correspondente.",
    "itens": [
      { "label": "Database" },
      { "label": "CosmosClient" },
      { "label": "Container" },
      { "label": "Política de indexação (Indexing policy)" }
    ],
    "grupos": [
      "Inicializar a conexão usando o ponto de extremidade e a chave da conta.",
      "Definir a taxa de transferência compartilhada.",
      "Executar operações CRUD de itens."
    ],
    "respostas": {
      "Inicializar a conexão usando o ponto de extremidade e a chave da conta.": ["CosmosClient"],
      "Definir a taxa de transferência compartilhada.": ["Database"],
      "Executar operações CRUD de itens.": ["Container"]
    },
    "explicacao": "CosmosClient estabelece a conexão e autenticação com a conta, Database permite provisionar taxa de transferência compartilhada entre contêineres e Container executa as operações CRUD nos itens JSON.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/sdk-dotnet-v3",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 66
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo uma página Web que usa o Azure Cosmos DB para armazenar documentos no formato:\n{ \"name\": \"John\", \"city\": \"Seattle\" }\nVocê cria a seguinte consulta:\nSELECT * FROM People p ORDER BY p.name, p.city DESC\nVocê precisa configurar a política de indexação do Azure Cosmos DB para dar suporte à consulta:\n{\n  \"automatic\": true,\n  \"indexingMode\": \"Consistent\",\n  \"includedPaths\": [ { \"path\": \"/*\" } ],\n  \"excludedPaths\": [],\n  \"[1]\": [\n    [\n      { \"path\": \"/name\", \"order\": \"descending\" },\n      { \"path\": \"/city\", \"order\": \"[2]\" }\n    ]\n  ]\n}\nAssocie o segmento JSON apropriado a cada lacuna ([1] e [2]).",
    "itens": [
      { "label": "orderBy" },
      { "label": "sortOrder" },
      { "label": "ascending" },
      { "label": "descending" },
      { "label": "compositeIndexes" }
    ],
    "grupos": ["1", "2"],
    "respostas": {
      "1": ["compositeIndexes"],
      "2": ["ascending"]
    },
    "explicacao": "Ordenações com múltiplas propriedades exigem compositeIndexes. Como a consulta pede p.name ASC e p.city DESC, o índice composto deve usar a mesma ordem (ASC, DESC) ou a ordem exatamente oposta (DESC, ASC); como /name já está como descending, /city deve ser ascending.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/index-policy",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 67
  {
    "tipo": "multipla",
    "texto": "Você está projetando uma tabela do Banco de Dados do Azure para PostgreSQL para busca semântica. As consultas filtram frequentemente pela coluna created_at.\nO esquema deve oferecer suporte à busca por similaridade vetorial e à filtragem confiável de datas.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Armazenar created_at como uma cadeia de caracteres de formato livre (free-form string).",
      "Armazenar embeddings em uma coluna pgvector.",
      "Armazenar embeddings em uma coluna varchar.",
      "Usar uma coluna timestamp tipada para created_at."
    ],
    "respostas": [1, 3],
    "explicacao": "O tipo nativo da extensão pgvector habilita operadores de distância e índices ANN para busca semântica, enquanto uma coluna timestamp tipada garante filtragem de intervalo rápida com índices B-tree e integridade de datas.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-use-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 68
  {
    "tipo": "comboboxs",
    "texto": "Você tem um serviço Web de pagamento de entregas de alimentos que usa o Azure Cosmos DB. Você planeja adicionar um recurso de gorjeta (tip) que exige que a propriedade tip no documento esteja presente e contenha um valor numérico, mesmo para clientes antigos que ainda não enviam essa propriedade.\nComplete o pré-gatilho (pre-trigger) em JavaScript:\nfunction ensureTip() {\n  var r = [1]\n  var i = r.getBody();\n  [2]\n    i[\"tip\"] = 0;\n  }\n  [3]\n}",
    "pares": [
      {
        "requisito": "1ª lacuna [1] — Obter a requisição de entrada:",
        "opcoes": [
          "_value();",
          "_.readDocument('item');",
          "getContext().getRequest();",
          "getContext().getResponse();"
        ],
        "resposta": 2
      },
      {
        "requisito": "2ª lacuna [2] — Verificar se tip está ausente ou não numérico:",
        "opcoes": [
          "if (!(\"tip\" in i)) {",
          "if (request.getValue(\"tip\") === null) {",
          "if (isNaN(i[\"tip\"]) || i[\"tip\"] === null) {",
          "if (typeof _.pluck(\"tip\") == 'number') {"
        ],
        "resposta": 2
      },
      {
        "requisito": "3ª lacuna [3] — Aplicar o corpo modificado à requisição:",
        "opcoes": [
          "r.setBody(i);",
          "r.setValue(i);",
          "_.upsertDocument(i);",
          "_.replaceDocument(i);"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Em um pré-gatilho do Cosmos DB, getContext().getRequest() captura a requisição pendente; isNaN(i[\"tip\"]) || i[\"tip\"] === null trata propriedades ausentes, nulas ou não numéricas; e r.setBody(i) aplica o documento corrigido antes da persistência.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/how-to-write-stored-procedures-triggers-udfs",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 69
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo um aplicativo Python que lê dados do Azure Cosmos DB for NoSQL usando o SDK azure-cosmos.\nVocê precisa se conectar a uma conta existente e executar uma consulta SQL em um contêiner existente.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Inicializar DatabaseProxy." },
      { "label": "Executar a consulta." },
      { "label": "Especificar o nome do banco de dados." },
      { "label": "Obter a referência do contêiner." },
      { "label": "Inicializar CosmosClient." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Inicializar CosmosClient."],
      "2": ["Inicializar DatabaseProxy."],
      "3": ["Obter a referência do contêiner."],
      "4": ["Executar a consulta."]
    },
    "explicacao": "No SDK azure-cosmos para Python, o fluxo segue a hierarquia de objetos: inicializar CosmosClient, obter o DatabaseProxy correspondente ao banco de dados, obter a referência ao contêiner (ContainerProxy) e executar a consulta SQL.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/sdk-python",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 70
  {
    "tipo": "dragdrop",
    "texto": "Você está desenvolvendo uma solução para um hospital usando o Azure Cosmos DB for NoSQL com nível de consistência padrão definido como Forte (Strong) e modo de indexação Consistente.\nVocê precisa minimizar a latência e qualquer impacto na disponibilidade substituindo o nível de consistência padrão no nível da consulta para atender aos seguintes cenários:\n• Os detalhes mais recentes do status do paciente devem ser recuperados mesmo se vários usuários em locais diferentes atualizarem o registro.\n• Os dados de monitoramento de saúde do paciente recuperados devem ser a versão atual ou a versão anterior.\n• Após a alta do paciente e a avaliação de todas as cobranças, o registro de faturamento contém as cobranças finais.\nAssocie o nível de consistência apropriado a cada requisito.",
    "itens": [
      { "label": "Forte (Strong)" },
      { "label": "Eventual" },
      { "label": "Obsolescência limitada (Bounded Staleness)" },
      { "label": "Prefixo consistente (Consistent Prefix)" }
    ],
    "grupos": [
      "Retornar o status mais recente do paciente.",
      "Retornar dados de monitoramento de saúde com no máximo uma versão de atraso.",
      "Após a alta do paciente e avaliação de todas as cobranças, recuperar os dados de faturamento corretos com as cobranças finais."
    ],
    "respostas": {
      "Retornar o status mais recente do paciente.": ["Forte (Strong)"],
      "Retornar dados de monitoramento de saúde com no máximo uma versão de atraso.": ["Obsolescência limitada (Bounded Staleness)"],
      "Após a alta do paciente e avaliação de todas as cobranças, recuperar os dados de faturamento corretos com as cobranças finais.": ["Eventual"]
    },
    "explicacao": "Consistência Forte garante a leitura mais recente confirmada; Obsolescência Limitada restringe o atraso máximo a um limite configurável de versões (como 1 versão); e Eventual oferece menor custo e maior disponibilidade quando os dados de faturamento já estão finalizados.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/consistency-levels",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 71
  {
    "tipo": "comboboxs",
    "texto": "Você desenvolve um aplicativo que vende imagens geradas por IA e iniciou uma campanha de marketing que exibe anúncios exclusivos a cada dois dias.\nOs dados de vendas são armazenados no Azure Cosmos DB com a data de cada venda na propriedade whenFinished. O departamento de marketing precisa de uma exibição que mostre o número de vendas de cada anúncio exclusivo.\nComplete a consulta SQL do Azure Cosmos DB:\nSELECT [1], [2]\nFROM c\nGROUP BY [3]",
    "pares": [
      {
        "requisito": "1ª expressão do SELECT [1]:",
        "opcoes": [
          "max(c.whenFinished)",
          "sum(c.whenFinished)",
          "count(c.whenFinished)"
        ],
        "resposta": 2
      },
      {
        "requisito": "2ª expressão do SELECT [2]:",
        "opcoes": [
          "DateTimeBin(c.whenFinished, 'day', 2)",
          "DateTimePart(c.whenFinished, 'day', 2)",
          "DateTimeBin(c.whenFinished, 'hour', 12)",
          "DateTimePart(c.whenFinished, 'hour', 12)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Expressão do GROUP BY [3]:",
        "opcoes": [
          "DateTimeBin(c.whenFinished, 'day', 2)",
          "DateTimePart(c.whenFinished, 'day', 2)",
          "DateTimeBin(c.whenFinished, 'hour', 12)",
          "DateTimePart(c.whenFinished, 'hour', 12)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "count(c.whenFinished) conta o número de vendas e DateTimeBin(c.whenFinished, 'day', 2) agrupa as datas em blocos de dois dias, devendo aparecer de forma idêntica nas cláusulas SELECT e GROUP BY. DateTimePart aceita apenas dois argumentos e não agrupa intervalos.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/query/datetimebin",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 72
  {
    "tipo": "dragdrop",
    "texto": "Você está implementando um sistema de Geração Aumentada por Recuperação (RAG) usando os recursos nativos de busca vetorial do Azure Cosmos DB for NoSQL.\nVocê tem um contêiner chamado Documents que armazena artigos técnicos, cada um contendo uma propriedade chamada embedding.\nAssocie cada configuração ao requisito correspondente para oferecer suporte à recuperação semântica.",
    "itens": [
      { "label": "Configurar um índice vetorial." },
      { "label": "Configurar um índice composto." },
      { "label": "Armazenar os dados como uma matriz numérica (numeric array)." },
      { "label": "Armazenar os dados como uma string codificada em Base64." }
    ],
    "grupos": [
      "Facilitar cálculos matemáticos de distância entre pontos de dados.",
      "Definir o esquema do documento para dados de alta dimensão."
    ],
    "respostas": {
      "Facilitar cálculos matemáticos de distância entre pontos de dados.": ["Configurar um índice vetorial."],
      "Definir o esquema do documento para dados de alta dimensão.": ["Armazenar os dados como uma matriz numérica (numeric array)."]
    },
    "explicacao": "Configurar um índice vetorial define a métrica de distância e estrutura de busca rápida entre vetores, enquanto armazenar embeddings como matriz numérica no documento JSON permite ao mecanismo analisar e indexar cada dimensão.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/vector-search",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 73
  {
    "tipo": "dragdrop",
    "texto": "Um aplicativo de busca semântica consulta o Banco de Dados do Azure para PostgreSQL em uma tabela com as seguintes colunas:\n• embedding (pgvector)\n• department\n• created_at\nO aplicativo deve retornar os cinco documentos mais semelhantes para um embedding de consulta somente do departamento Finance.\nAssocie cada componente de consulta ao requisito correspondente.",
    "itens": [
      { "label": "WHERE department = 'Finance'" },
      { "label": "WHERE department ILIKE 'fin%'" },
      { "label": "ORDER BY created_at DESC LIMIT 5" },
      { "label": "ORDER BY embedding <=> :query_embedding LIMIT 5" }
    ],
    "grupos": [
      "Filtrar linhas para o departamento Finance.",
      "Classificar por similaridade e retornar os cinco primeiros."
    ],
    "respostas": {
      "Filtrar linhas para o departamento Finance.": ["WHERE department = 'Finance'"],
      "Classificar por similaridade e retornar os cinco primeiros.": ["ORDER BY embedding <=> :query_embedding LIMIT 5"]
    },
    "explicacao": "WHERE department = 'Finance' restringe os candidatos ao departamento exato, e ORDER BY embedding <=> :query_embedding LIMIT 5 classifica pela distância de cosseno no pgvector retornando os cinco registros mais semelhantes.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-use-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 74
  {
    "tipo": "unica",
    "texto": "Você desenvolve um aplicativo de IA que armazena documentos de telemetria no Azure Cosmos DB for NoSQL.\nCada documento contém 30 propriedades. As consultas filtram apenas por deviceId e timestamp.\nAs operações de gravação consomem mais Unidades de Solicitação (RUs) do que o esperado.\nVocê precisa reduzir o consumo de RUs nas operações de gravação mantendo o desempenho das consultas.\nO que você deve fazer?",
    "opcoes": [
      "Excluir propriedades não utilizadas da indexação.",
      "Configurar indexação seletiva nas propriedades consultadas.",
      "Migrar para uma chave de partição diferente.",
      "Habilitar consistência forte para todas as solicitações."
    ],
    "resposta": 0,
    "explicacao": "Como o Azure Cosmos DB indexa todas as propriedades automaticamente por padrão, excluir as 28 propriedades não consultadas na política de indexação (excludedPaths) reduz diretamente o custo em RUs das gravações sem prejudicar as consultas em deviceId e timestamp.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/index-policy",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 75
  {
    "tipo": "dragdrop",
    "texto": "Um sistema de recomendação armazena 3 milhões de embeddings no Banco de Dados do Azure para PostgreSQL.\nDurante os horários de pico, a latência P95 das consultas de similaridade aumenta e a taxa de acertos de cache cai significativamente. Você suspeita que o conjunto de trabalho do índice vetorial não cabe mais na memória, resultando em mais leituras em disco.\nVocê precisa escalar os recursos do servidor e validar o resultado.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Escalar para uma camada com mais memória por vCore." },
      { "label": "Revisar a pressão de memória e a taxa de acertos de cache durante os horários de pico e compará-las à linha de base." },
      { "label": "Aumentar a dimensionalidade dos embeddings." },
      { "label": "Desabilitar o autovacuum." },
      { "label": "Antes dos horários de pico, executar uma carga de trabalho fixa para capturar a latência P95 de linha de base e capturar EXPLAIN ANALYZE para a consulta vetorial." },
      { "label": "Executar novamente o mesmo benchmark e comparar as latências P95 e P99." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Antes dos horários de pico, executar uma carga de trabalho fixa para capturar a latência P95 de linha de base e capturar EXPLAIN ANALYZE para a consulta vetorial."],
      "2": ["Revisar a pressão de memória e a taxa de acertos de cache durante os horários de pico e compará-las à linha de base."],
      "3": ["Escalar para uma camada com mais memória por vCore."],
      "4": ["Executar novamente o mesmo benchmark e comparar as latências P95 e P99."]
    },
    "explicacao": "Primeiro captura-se a linha de base de latência P95 e o plano de execução fora do pico; em seguida confirma-se a pressão de memória e queda de cache hit durante o pico; depois escala-se para uma camada com mais memória por vCore para acomodar o índice em RAM; por fim repete-se o benchmark para validar a melhoria em P95 e P99.",
    "link": "https://learn.microsoft.com/pt-br/azure/postgresql/flexible-server/how-to-optimize-performance-pgvector",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 76
  {
    "tipo": "unica",
    "texto": "Você está implementando o requisito de expiração para resumos gerados por IA no cache Redis.\nVocê precisa remover (expurgar) os resumos de IA cinco minutos após a criação, independentemente da frequência com que são acessados.\nO que você deve fazer?",
    "opcoes": [
      "Definir maxmemory-policy como allkeys-lru.",
      "Configurar expiração absoluta em cada chave de cache.",
      "Usar o comando PERSIST após cada operação de leitura bem-sucedida.",
      "Implementar expiração deslizante (sliding expiration) em cada chave de cache."
    ],
    "resposta": 1,
    "explicacao": "A expiração absoluta atribui um TTL fixo de 5 minutos a partir da criação da chave, garantindo sua remoção independentemente de quantas vezes ela seja lida.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-best-practices-memory-management",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 77
  {
    "tipo": "unica",
    "texto": "Você otimiza uma API de inferência de IA que usa cache Redis.\nVocê deve reduzir o risco de servir dados desatualizados enquanto minimiza a sobrecarga de gerenciamento de cache.\nVocê precisa implementar a estratégia de cache que atende aos requisitos.\nO que você deve fazer?",
    "opcoes": [
      "Acionar a invalidação quando os dados de origem forem alterados.",
      "Definir a política de remoção (eviction policy) como allkeys-lru.",
      "Aumentar a alocação de memória.",
      "Redefinir a expiração a cada leitura."
    ],
    "resposta": 0,
    "explicacao": "Acionar a invalidação imediatamente quando os dados de origem são alterados elimina o risco de servir previsões ou dados obsoletos sem adicionar sobrecarga contínua de monitoramento ou ajuste complexo de TTL.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/best-practices/caching",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 78
  {
    "tipo": "unica",
    "texto": "Você está implementando recuperação semântica para um chatbot.\nOs embeddings já estão armazenados no Redis. No entanto, as consultas de similaridade vetorial não retornam correspondências.\nVocê precisa resolver o problema da busca por similaridade vetorial.\nO que você deve fazer?",
    "opcoes": [
      "Configurar um índice secundário somente de metadados.",
      "Habilitar replicação geográfica.",
      "Criar um índice vetorial FLAT no campo embedding.",
      "Definir um Tempo de Vida (TTL) de 24 horas nas chaves de embedding."
    ],
    "resposta": 2,
    "explicacao": "O mecanismo de busca vetorial do Redis exige a criação explícita de um índice vetorial (como FLAT ou HNSW) no campo embedding para registrar a dimensionalidade e a métrica de distância; sem esse índice, consultas de similaridade vetorial não retornam resultados.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-tutorial-vector-similarity",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 79
  {
    "tipo": "simnao",
    "texto": "Você está criando um recurso de busca semântica para um chatbot e armazena embeddings de documentos no Redis.\nVocê analisa o seguinte código Python:\n01 import numpy as np\n02 from redis import Redis\n03 embedding = np.array([0.12, 0.98, 0.44], dtype=np.float32).tobytes()\n04 r = Redis(\n05   host=\"myredis.redis.cache.windows.net\",\n06   port=6380,\n07   password=\"accesskey\",\n08   ssl=True\n09 )\n10 r.hset(\"doc:1\", mapping={\"embedding\": embedding})\n11 r.expire(\"doc:1\", 600)\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O embedding é armazenado como um campo de hash.",
      "O código habilita a busca por similaridade no campo embedding.",
      "A chave expirará após 10 minutos."
    ],
    "respostas": [true, false, true],
    "explicacao": "Afirmação 1 (Sim): r.hset grava os bytes do vetor em um campo de Hash do Redis. Afirmação 2 (Não): o código não cria nenhum índice vetorial (FT.CREATE / create_index), portanto não habilita busca por similaridade. Afirmação 3 (Sim): r.expire(\"doc:1\", 600) define expiração em 600 segundos (10 minutos).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-cache-for-redis/cache-tutorial-vector-similarity",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  },
  // Questao 80
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Proseware Inc.\nA Proseware Inc. desenvolve soluções empresariais de gestão do conhecimento com IA no Azure.\n• Arquitetura: documentos, metadados e embeddings são armazenados no Azure Cosmos DB for NoSQL; o Azure Functions gera embeddings vetoriais para documentos hospedados no Cosmos DB e envia mensagens ao Service Bus para atualizar índices de busca.\n• Requisitos: embeddings para documentos novos ou atualizados no Azure Cosmos DB for NoSQL devem ser gerados automaticamente; minimizar consumo de RUs e esforços de desenvolvimento.\n\nVocê precisa configurar as atualizações de embeddings vetoriais de acordo com os requisitos. Selecione as configurações apropriadas.",
    "pares": [
      {
        "requisito": "Identificar alterações de documentos que devem acionar a vetorização:",
        "opcoes": [
          "Processador de feed de alterações (Change feed processor)",
          "Verificação completa periódica do contêiner",
          "Consulta SELECT entre partições"
        ],
        "resposta": 0
      },
      {
        "requisito": "Escalar horizontalmente (scale out) o processamento de vetorização:",
        "opcoes": [
          "Contêiner de concessão (Lease container)",
          "Nível de consistência forte",
          "Taxa de transferência de RUs no contêiner"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O processador de feed de alterações detecta documentos inseridos ou atualizados em tempo quase real sem varreduras completas dispendiosas, enquanto o contêiner de concessão coordena a distribuição de partições entre múltiplas instâncias para escalar o processamento horizontalmente.",
    "link": "https://learn.microsoft.com/pt-br/azure/cosmos-db/nosql/change-feed-processor",
    "dominio": "Implementar armazenamento de dados, cache e busca vetorial",
    "simulado": "ai-200-2026-bloco01"
  }
];