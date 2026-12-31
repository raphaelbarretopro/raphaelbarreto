export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Estudo de caso — Contoso, Ltd.\nA Contoso, Ltd. é uma empresa de varejo on-line que está modernizando sua plataforma de análise com o Microsoft Fabric.\n• Equipes e grupos do Microsoft Entra: DataAnalysts (analistas de dados que consultam dados em Power Query e T-SQL e criam modelos semânticos e relatórios) e DataEngineers (engenheiros de dados que realizam ingestão, transformação e carga em Python ou SQL).\n• Ambiente Fabric: Capacidade F64 (Cap1) e dois workspaces (WorkspaceA e WorkspaceB). Lakehouses, pipelines de dados e notebooks ficam no WorkspaceA; modelos semânticos, relatórios e fluxos de dados ficam no WorkspaceB.\n• Arquitetura medalhão: Lakehouse1 armazena as camadas bronze e prata; Lakehouse2 atende à camada ouro em um modelo dimensional para consultas analíticas.\n• Requisitos de segurança:\n• Os engenheiros de dados devem ter acesso de leitura e gravação a todos os lakehouses, incluindo os arquivos subjacentes.\n• Os analistas de dados devem ter apenas acesso de leitura às tabelas Delta na camada ouro.\n• Os analistas de dados NÃO devem ter acesso aos dados nas camadas bronze e prata.\n\nVocê precisa garantir que os analistas de dados possam acessar o lakehouse da camada ouro. O que você deve fazer?",
    "opcoes": [
      "Adicionar o grupo DataAnalysts à função Viewer no WorkspaceA.",
      "Compartilhar o lakehouse com o grupo DataAnalysts e conceder a permissão Compilar relatórios no modelo semântico padrão (Build reports on the default semantic model).",
      "Compartilhar o lakehouse com o grupo DataAnalysts e conceder a permissão Ler todos os dados do ponto de extremidade de SQL (Read all SQL Endpoint data).",
      "Compartilhar o lakehouse com o grupo DataAnalysts e conceder a permissão Ler todos os dados do Apache Spark (Read all Apache Spark)."
    ],
    "resposta": 2,
    "explicacao": "Compartilhar diretamente o lakehouse da camada ouro (Lakehouse2) com o grupo DataAnalysts e conceder a permissão 'Ler todos os dados do ponto de extremidade de SQL' (Read all SQL Endpoint data) permite que os analistas consultem as tabelas Delta da camada ouro via T-SQL, sem conceder acesso ao Lakehouse1 (camadas bronze e prata) nem a outros itens do WorkspaceA. Adicionar o grupo à função Viewer do WorkspaceA exporia as camadas bronze e prata; 'Build reports' limita o acesso ao modelo semântico padrão sem permitir consultas SQL diretas; e 'Read all Apache Spark' concede acesso aos arquivos via Spark, desnecessário para os analistas.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-sharing",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric e possui dados semiestruturados.\nVocê precisa ler os dados usando T-SQL, KQL e Apache Spark. Os dados serão gravados somente usando Spark.\nO que você deve usar para armazenar os dados?",
    "opcoes": [
      "Um lakehouse",
      "Um eventhouse",
      "Um datamart",
      "Um warehouse"
    ],
    "resposta": 1,
    "explicacao": "Um eventhouse no Microsoft Fabric oferece suporte nativo a dados semiestruturados e permite consultas usando KQL, T-SQL (por meio da emulação de T-SQL do banco de dados KQL) e Apache Spark (via conector Spark ou disponibilidade do OneLake), além de aceitar gravações feitas pelo Apache Spark. Um lakehouse oferece suporte nativo a T-SQL e Spark, mas não executa consultas KQL nativamente; um warehouse é voltado para T-SQL e não permite gravação direta via Spark; e um datamart é um recurso legado do Power BI baseado em Power Query.",
    "link": "https://learn.microsoft.com/pt-br/fabric/real-time-intelligence/eventhouse",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado Warehouse1.\nVocê tem um banco de dados Microsoft SQL Server local chamado Database1 que é acessado por meio de um gateway de dados local (on-premises data gateway).\nVocê precisa copiar dados de Database1 para Warehouse1.\nQual item você deve usar?",
    "opcoes": [
      "Um fluxo de dados Dataflow Gen1",
      "Um pipeline de dados",
      "Um conjunto de consultas KQL (KQL queryset)",
      "Um notebook"
    ],
    "resposta": 1,
    "explicacao": "Um pipeline de dados (data pipeline) no Microsoft Fabric utiliza a atividade Copiar dados (Copy data) com suporte nativo ao gateway de dados local, sendo a escolha ideal para ingestão em lote de um SQL Server local para um Fabric Warehouse. Dataflow Gen1 é um recurso legado do Power BI; o conjunto de consultas KQL serve apenas para consultar bancos KQL; e notebooks não utilizam diretamente o gateway de dados local para cópia híbrida nativa.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/copy-data-activity",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado Warehouse1.\nVocê tem um banco de dados Microsoft SQL Server local chamado Database1 que é acessado por meio de um gateway de dados local (on-premises data gateway).\nVocê precisa copiar dados de Database1 para Warehouse1.\nQual item você deve usar?",
    "opcoes": [
      "Uma definição de trabalho do Apache Spark (Apache Spark job definition)",
      "Um pipeline de dados",
      "Um fluxo de dados Dataflow Gen1",
      "Um eventstream"
    ],
    "resposta": 1,
    "explicacao": "Um pipeline de dados do Microsoft Fabric é projetado especificamente para orquestrar e copiar dados em lote entre fontes locais (via gateway de dados local) e destinos na nuvem como o Fabric Warehouse. Definições de trabalho do Spark não usam o gateway de dados local nativamente; Dataflow Gen1 é um recurso legado do Power BI; e eventstreams destinam-se à ingestão de eventos em tempo real.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/data-factory-overview",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 05
  {
    "tipo": "unica",
    "texto": "Você tem uma capacidade Fabric F32 que contém um workspace. O workspace contém um warehouse chamado DW1 modelado usando chaves substitutas (surrogate keys) de hash MD5.\nO DW1 contém uma única tabela de fatos que cresceu de 200 milhões para 500 milhões de linhas no último ano.\nVocê tem relatórios do Microsoft Power BI baseados em Direct Lake que exibem valores ano a ano.\nOs usuários relatam que o desempenho de alguns relatórios degradou ao longo do tempo e alguns visuais exibem erros.\nVocê precisa resolver os problemas de desempenho atendendo aos seguintes requisitos:\n• Fornecer o melhor desempenho de consulta.\n• Minimizar os custos operacionais.\n\nO que você deve fazer?",
    "opcoes": [
      "Alterar o hash MD5 para SHA256.",
      "Aumentar a capacidade.",
      "Habilitar o V-Order.",
      "Modificar as chaves substitutas para usar um tipo de dados diferente.",
      "Criar exibições (views)."
    ],
    "resposta": 2,
    "explicacao": "Habilitar o V-Order otimiza o layout físico dos arquivos Parquet em tabelas Delta, aplicando classificação especial, distribuição de grupos de linhas e codificação de dicionário que melhoram substancialmente a compressão e o desempenho de leitura no modo Direct Lake sem gerar custos adicionais de capacidade. Alterar para SHA256 aumentaria o consumo de memória, aumentar a capacidade elevaria os custos operacionais e criar views não reduz a sobrecarga física de leitura.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/delta-optimization-and-v-order",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 06
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado DW1 com as tabelas SalesOrderDetail (ProductID, ModifiedDate, OrderQty) e Product (ProductID, Name).\nVocê precisa criar uma consulta T-SQL que apresente os valores resumidos de todas as quantidades de pedidos por ano e produto, incluindo um resumo das quantidades de pedidos no nível do ano para todos os produtos.\nEstrutura da consulta:\n[Seleção 1](SO.ModifiedDate) AS OrderDate\n,P.Name AS ProductName\n,SUM(SO.OrderQty) AS OrderQty\nFROM [dbo].[SalesOrderDetail] SO\nINNER JOIN [dbo].[Product] P\nON P.ProductID = SO.ProductID\nGROUP BY [Seleção 2]\nORDER BY OrderDate\n\nComo você deve completar o código? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Seleção 1 (extração do ano de SO.ModifiedDate):",
        "opcoes": [
          "SELECT CAST",
          "SELECT CONVERT",
          "SELECT YEAR"
        ],
        "resposta": 2
      },
      {
        "requisito": "Seleção 2 (cláusula GROUP BY):",
        "opcoes": [
          "CUBE(YEAR(SO.ModifiedDate), P.Name)",
          "GROUPING SETS ((YEAR(SO.ModifiedDate), P.Name), (YEAR(SO.ModifiedDate)))",
          "ROLLUP(YEAR(SO.ModifiedDate), P.Name)",
          "YEAR(SO.ModifiedDate), P.Name"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "SELECT YEAR(SO.ModifiedDate) extrai o ano da data do pedido para agrupamento. Na cláusula GROUP BY, ROLLUP(YEAR(SO.ModifiedDate), P.Name) gera agregações hierárquicas por ano e produto, além do subtotal no nível do ano abrangendo todos os produtos (e o total geral). CUBE geraria combinações adicionais desnecessárias (como totais por produto em todos os anos), enquanto o agrupamento simples não incluiria o subtotal por ano.",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-group-by-transact-sql",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 07
  {
    "tipo": "multipla",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um lakehouse chamado Lakehouse1. Os dados são ingeridos no Lakehouse1 como uma tabela simples (flat table) com as seguintes colunas:\n• TransactionID: ID exclusivo de cada transação\n• Date: data de uma transação\n• ProductID: ID exclusivo de cada produto\n• ProductColor: atributo descritivo da cor de cada produto\n• ProductName: nome exclusivo de cada produto\n• SalesAmount: valor de vendas de uma transação\n\nVocê planeja carregar os dados em um modelo dimensional implementando um esquema estrela (star schema), criando as tabelas FactSales e DimProduct, com rastreamento de alterações em DimProduct.\nQuais três colunas você deve incluir na tabela DimProduct? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Date",
      "ProductName",
      "ProductColor",
      "TransactionID",
      "SalesAmount",
      "ProductID"
    ],
    "respostas": [1, 2, 5],
    "explicacao": "Em um esquema estrela, a tabela de dimensão DimProduct deve armazenar a chave de negócio e os atributos descritivos do produto: ProductID (identificador exclusivo que relaciona a dimensão à tabela de fatos), ProductName e ProductColor. Date pertence a uma dimensão de data (DimDate), TransactionID é um identificador transacional (dimensão degenerada na FactSales) e SalesAmount é uma métrica numérica pertencente à tabela de fatos FactSales.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um notebook chamado Notebook1.\nNo Workspace1, você cria um novo notebook chamado Notebook2.\nVocê precisa garantir que possa anexar Notebook2 à mesma sessão do Apache Spark que Notebook1.\nO que você deve fazer?",
    "opcoes": [
      "Habilitar alta simultaneidade (high concurrency) para notebooks.",
      "Habilitar alocação dinâmica para o pool do Spark.",
      "Alterar a versão do runtime.",
      "Aumentar o número de executores."
    ],
    "resposta": 0,
    "explicacao": "O modo de alta simultaneidade (high concurrency) para notebooks permite que vários notebooks no mesmo workspace compartilhem uma única sessão ativa do Apache Spark, mantendo o isolamento de variáveis e otimizando o tempo de inicialização e o consumo de recursos. Alocação dinâmica, versão do runtime e número de executores não permitem o compartilhamento de sessões entre notebooks distintos.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/configure-high-concurrency-session-notebooks",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 09
  {
    "tipo": "multipla",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um lakehouse chamado Lakehouse1 com as tabelas Orders, Customer e Employee. A tabela Employee contém Informações Pessoais Identificáveis (PII).\nUm engenheiro de dados está criando um fluxo de trabalho que precisa gravar dados na tabela Customer, mas o usuário NÃO tem as permissões elevadas necessárias para visualizar o conteúdo da tabela Employee.\nVocê precisa garantir que o engenheiro de dados possa gravar dados na tabela Customer sem ler dados da tabela Employee.\nQuais três ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Compartilhar o Lakehouse1 com o engenheiro de dados.",
      "Atribuir ao engenheiro de dados a função Contributor no Workspace2.",
      "Atribuir ao engenheiro de dados a função Viewer no Workspace2.",
      "Atribuir ao engenheiro de dados a função Contributor no Workspace1.",
      "Migrar a tabela Employee do Lakehouse1 para o Lakehouse2.",
      "Criar um novo workspace chamado Workspace2 que contenha um novo lakehouse chamado Lakehouse2.",
      "Atribuir ao engenheiro de dados a função Viewer no Workspace1."
    ],
    "respostas": [3, 4, 5],
    "explicacao": "Como a função Contributor em um workspace concede acesso de leitura e gravação a todas as tabelas e arquivos dos lakehouses desse workspace, para isolar os dados PII da tabela Employee é necessário: criar um novo workspace (Workspace2) com um novo lakehouse (Lakehouse2), migrar a tabela Employee para o Lakehouse2 e atribuir ao engenheiro de dados a função Contributor apenas no Workspace1, permitindo que ele grave na tabela Customer sem ter qualquer acesso ao Workspace2.",
    "link": "https://learn.microsoft.com/pt-br/fabric/fundamentals/roles-workspaces",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem um warehouse do Microsoft Fabric chamado DW1 que contém uma tabela de dados de vendas usada por vários representantes comerciais.\nVocê planeja implementar segurança em nível de linha (RLS) para garantir que cada representante veja apenas seus próprios dados.\nQual objeto de warehouse é necessário para implementar a RLS?",
    "opcoes": [
      "STORED PROCEDURE",
      "CONSTRAINT",
      "SCHEMA",
      "FUNCTION"
    ],
    "resposta": 3,
    "explicacao": "Para implementar a segurança em nível de linha (RLS) no Fabric Warehouse, é necessário criar uma função com valor de tabela embutida (inline table-valued FUNCTION) que define a lógica do predicado de filtro, vinculada posteriormente à tabela por meio de uma política de segurança (SECURITY POLICY). Stored procedures, constraints e schemas não implementam predicados de filtragem de linhas.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/row-level-security",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 11
  {
    "tipo": "simnao",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1_DEV que contém: 10 relatórios, 4 notebooks, 3 lakehouses, 2 pipelines de dados, 2 fluxos de dados Dataflow Gen1, 3 fluxos de dados Dataflow Gen2 e 5 modelos semânticos, cada um com uma política de atualização agendada.\nVocê cria um pipeline de implantação chamado Pipeline1 para mover os itens de Workspace1_DEV para um novo workspace chamado Workspace1_TEST e implanta todos os itens.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Os dados dos modelos semânticos serão implantados no estágio de destino.",
      "Os fluxos de dados Dataflow Gen1 serão implantados no estágio de destino.",
      "As políticas de atualização agendada serão implantadas no estágio de destino."
    ],
    "respostas": [false, true, false],
    "explicacao": "1. Não: pipelines de implantação copiam apenas os metadados e a estrutura dos modelos semânticos, não os dados carregados; é necessário atualizar o modelo no estágio de destino. 2. Sim: fluxos de dados Dataflow Gen1 têm suporte em pipelines de implantação e suas definições são implantadas no estágio de destino. 3. Não: agendamentos de atualização (refresh schedules) não são copiados durante a implantação e precisam ser configurados separadamente no workspace de destino.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/understand-the-deployment-process",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você tem um pipeline de implantação do Microsoft Fabric que usa três workspaces chamados Dev, Test e Prod.\nVocê precisa implantar um eventhouse como parte do processo de implantação.\nO que você deve usar para adicionar o eventhouse ao processo de implantação?",
    "opcoes": [
      "GitHub Actions",
      "Um pipeline de implantação (deployment pipeline)",
      "Um pipeline do Azure DevOps"
    ],
    "resposta": 1,
    "explicacao": "Os pipelines de implantação do Microsoft Fabric permitem gerenciar e promover nativamente itens compatíveis — incluindo eventhouses — entre os estágios Dev, Test e Prod dentro do próprio Fabric, minimizando a complexidade de configuração externa.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/get-started-with-deployment-pipelines",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um warehouse chamado Warehouse1.\nVocê planeja implantar o Warehouse1 em um novo workspace chamado Workspace2.\nComo parte do processo de implantação, você precisa verificar se o Warehouse1 contém referências inválidas. A solução deve minimizar o esforço de desenvolvimento.\nO que você deve usar?",
    "opcoes": [
      "Um projeto de banco de dados (database project)",
      "Um pipeline de implantação (deployment pipeline)",
      "Um script Python",
      "Um script T-SQL"
    ],
    "resposta": 1,
    "explicacao": "Um pipeline de implantação do Microsoft Fabric oferece um mecanismo integrado e com esforço mínimo de desenvolvimento para promover warehouses entre workspaces e validar dependências e referências durante o processo de implantação, sem exigir a escrita manual de scripts Python ou T-SQL.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém uma solução de Real-Time Intelligence e um eventhouse.\nOs usuários relatam que, no OneLake File Explorer, não conseguem visualizar os dados do eventhouse.\nVocê habilita a disponibilidade do OneLake (OneLake availability) para o eventhouse.\nO que será copiado para o OneLake?",
    "opcoes": [
      "Apenas os dados adicionados a novos bancos de dados incluídos no eventhouse",
      "Apenas os dados existentes no eventhouse",
      "Nenhum dado",
      "Tanto os novos dados quanto os dados existentes no eventhouse",
      "Apenas os novos dados adicionados ao eventhouse"
    ],
    "resposta": 4,
    "explicacao": "Ao ativar a disponibilidade do OneLake (OneLake availability) em um eventhouse ou banco de dados KQL, o comportamento padrão é sincronizar continuamente no formato Delta Parquet apenas os novos dados ingeridos a partir do momento da ativação. Dados históricos já existentes não são copiados retroativamente de forma automática.",
    "link": "https://learn.microsoft.com/pt-br/fabric/real-time-intelligence/onelake-availability",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 15
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 e planeja integrá-lo ao Azure DevOps.\nVocê usará um pipeline de implantação do Fabric chamado deployPipeline1 para implantar itens do Workspace1 em workspaces de ambientes superiores como parte de uma arquitetura medalhão. O deployPipeline1 será executado por meio de uma chamada de API a partir de um pipeline do Azure DevOps.\nVocê precisa configurar a autenticação de API entre o Azure DevOps e o Fabric.\nQual tipo de autenticação você deve usar?",
    "opcoes": [
      "Entidade de serviço (service principal)",
      "Nome de usuário e senha do Microsoft Entra",
      "Ponto de extremidade privado gerenciado (managed private endpoint)",
      "Identidade do workspace (workspace identity)"
    ],
    "resposta": 0,
    "explicacao": "Uma entidade de serviço (service principal) é a identidade de segurança recomendada para automação não interativa e chamadas de API do Azure DevOps para o Microsoft Fabric. Usar nome de usuário e senha viola práticas de segurança e MFA; ponto de extremidade privado gerenciado trata apenas de rede, não de autenticação; e a identidade do workspace serve para itens do Fabric se autenticarem em recursos externos, não o inverso.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/pipeline-automation",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você tem um contêiner do Google Cloud Storage (GCS) chamado storage1 que contém os seguintes arquivos:\n• ProductFile.parquet (8 MB)\n• StoreFile.json (500 MB)\n• TripsFile.csv (99 MB)\n\nVocê tem um workspace do Microsoft Fabric chamado Workspace1 com o cache para atalhos (cache for shortcuts) habilitado, contendo o Lakehouse1 com os seguintes atalhos:\n• Products (origem: ProductFile, último acesso: há 12 horas)\n• Stores (origem: StoreFile, último acesso: há 4 horas)\n• Trips (origem: TripsFile, último acesso: há 48 horas)\n\nVocê precisa ler dados de todos os atalhos. Quais atalhos recuperarão dados do cache?",
    "opcoes": [
      "Apenas Stores",
      "Apenas Products",
      "Apenas Stores e Products",
      "Products, Stores e Trips",
      "Apenas Trips",
      "Apenas Products e Trips"
    ],
    "resposta": 2,
    "explicacao": "O cache de atalhos do OneLake oferece suporte a fontes externas como GCS e S3 para arquivos com tamanho de até 1 GB, com período de retenção padrão de 24 horas. Como Products (8 MB, acessado há 12 horas) e Stores (500 MB, acessado há 4 horas) estão dentro do limite de tamanho e de retenção de 24 horas, ambos serão atendidos pelo cache. Trips foi acessado há 48 horas e já expirou do cache.",
    "link": "https://learn.microsoft.com/pt-br/fabric/onelake/onelake-shortcuts#caching",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém uma definição de trabalho do Apache Spark chamada Job1.\nVocê tem um Banco de Dados SQL do Azure chamado Source1 que está com o acesso à internet pública desabilitado.\nVocê precisa garantir que o Job1 consiga acessar os dados em Source1.\nO que você deve criar?",
    "opcoes": [
      "Um gateway de dados local (on-premises data gateway)",
      "Um ponto de extremidade privado gerenciado (managed private endpoint)",
      "Um runtime de integração (integration runtime)",
      "Um gateway de gerenciamento de dados"
    ],
    "resposta": 1,
    "explicacao": "Um ponto de extremidade privado gerenciado (managed private endpoint) em um workspace do Fabric permite que cargas de trabalho do Apache Spark (como definições de trabalho e notebooks) se conectem de forma privada e segura a fontes de dados do Azure que têm o acesso público desabilitado, como o Banco de Dados SQL do Azure, sem trafegar pela internet pública.",
    "link": "https://learn.microsoft.com/pt-br/fabric/security/security-managed-private-endpoints-overview",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 18
  {
    "tipo": "unica",
    "texto": "Você tem uma conta do Azure Data Lake Storage Gen2 chamada storage1 e um bucket do Amazon S3 chamado storage2 com os seguintes arquivos Delta Parquet:\n• ProductFile: armazenado em storage1 (ADLS Gen2), 50 MB\n• TripsFile: armazenado em storage2 (Amazon S3), 2 GB\n• StoreFile: armazenado em storage2 (Amazon S3), 25 MB\n\nVocê tem um workspace do Microsoft Fabric chamado Workspace1 com o cache para atalhos habilitado, contendo o Lakehouse1 com atalhos para ProductFile (Products), StoreFile (Stores) e TripsFile (Trips).\nOs dados de quais atalhos serão recuperados do cache?",
    "opcoes": [
      "Apenas Trips e Stores",
      "Apenas Products e Stores",
      "Apenas Stores",
      "Apenas Products",
      "Products, Stores e Trips"
    ],
    "resposta": 2,
    "explicacao": "O cache de atalhos do OneLake oferece suporte apenas a provedores externos como Amazon S3, compatíveis com S3 e Google Cloud Storage (GCS) — o ADLS Gen2 não utiliza esse cache, o que exclui Products. Além disso, arquivos maiores que 1 GB não são armazenados em cache, excluindo Trips (2 GB). Apenas Stores (25 MB no Amazon S3) atende a todos os critérios de armazenamento em cache.",
    "link": "https://learn.microsoft.com/pt-br/fabric/onelake/onelake-shortcuts#caching",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 19
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém: Notebook1 (Notebook), Notebook2 (Notebook), Lakehouse1 (Lakehouse), Pipeline1 (Data pipeline) e Model1 (Semantic model).\nNo Model1, a opção 'Manter seus dados do Direct Lake atualizados' (Keep your Direct Lake data up to date) está desabilitada.\nVocê precisa configurar a execução dos itens para atender aos seguintes requisitos:\n• Notebook1 deve ser executado todos os dias úteis às 8:00 AM.\n• Notebook2 deve ser executado quando um arquivo for salvo em um contêiner do Armazenamento de Blobs do Azure.\n• Model1 deve ser atualizado quando Notebook1 for executado com êxito.\n\nComo você deve orquestrar cada item? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Notebook1:",
        "opcoes": [
          "Adicionar Notebook1 a uma definição de trabalho do Apache Spark.",
          "Adicionar Notebook1 ao Pipeline1.",
          "No hub de Tempo Real (Real-Time hub), configurar a execução de Notebook1."
        ],
        "resposta": 1
      },
      {
        "requisito": "Notebook2:",
        "opcoes": [
          "Adicionar Notebook2 a uma definição de trabalho do Apache Spark.",
          "Adicionar Notebook2 ao Pipeline1.",
          "No hub de Tempo Real (Real-Time hub), configurar a execução de Notebook2."
        ],
        "resposta": 2
      },
      {
        "requisito": "Pipeline1:",
        "opcoes": [
          "Adicionar Pipeline1 a uma definição de trabalho do Apache Spark.",
          "Configurar a execução de Pipeline1 usando um agendamento.",
          "No hub de Tempo Real (Real-Time hub), configurar a execução de Pipeline1."
        ],
        "resposta": 1
      },
      {
        "requisito": "Model1:",
        "opcoes": [
          "Adicionar Model1 ao Pipeline1.",
          "No hub de Tempo Real (Real-Time hub), configurar Model1 para atualização.",
          "Definir Manter seus dados do Direct Lake atualizados como Ativado."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para garantir a dependência entre a execução agendada de Notebook1 (dias úteis às 8:00 AM) e a atualização subsequente do Model1, tanto Notebook1 quanto a atividade de atualização do Model1 devem ser adicionados ao Pipeline1 (encadeados por êxito), e o Pipeline1 deve ser configurado com um agendamento. Já para Notebook2, que precisa disparar em resposta a eventos de criação de arquivo no Armazenamento de Blobs do Azure, a configuração orientada a eventos é feita por meio do hub de Tempo Real (Real-Time hub / Fabric Activator).",
    "link": "https://learn.microsoft.com/pt-br/fabric/real-time-hub/subscribe-azure-blob-storage-events",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 20
  {
    "tipo": "unica",
    "texto": "Sua empresa tem um departamento de vendas que usa dois workspaces do Microsoft Fabric chamados Workspace1 e Workspace2 e decidiu implementar uma estratégia de domínios para organizá-los.\nVocê precisa garantir que um usuário possa executar as seguintes tarefas:\n• Criar um novo domínio para o departamento de vendas.\n• Criar dois subdomínios: um para a região leste e outro para a região oeste.\n• Atribuir o Workspace1 ao subdomínio da região leste.\n• Atribuir o Workspace2 ao subdomínio da região oeste.\n\nA solução deve seguir o princípio de privilégio mínimo. Qual função você deve atribuir ao usuário?",
    "opcoes": [
      "Administrador de workspace (Workspace Admin)",
      "Administrador de domínio (Domain admin)",
      "Colaborador de domínio (Domain contributor)",
      "Administrador do Fabric (Fabric admin)"
    ],
    "resposta": 3,
    "explicacao": "Apenas um Administrador do Fabric (Fabric admin) tem permissão para criar novos domínios de nível superior no locatário. Um Administrador de domínio só pode gerenciar domínios já existentes (criar subdomínios e atribuir colaboradores), o Colaborador de domínio apenas atribui workspaces a um domínio existente e o Administrador de workspace gerencia apenas um workspace específico.",
    "link": "https://learn.microsoft.com/pt-br/fabric/governance/domains",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 21
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um warehouse chamado DW1 e um pipeline de dados chamado Pipeline1.\nVocê planeja adicionar um usuário chamado User3 ao Workspace1 para que ele possa:\n• Visualizar todos os itens no Workspace1.\n• Atualizar as tabelas no DW1.\n\nA solução deve seguir o princípio de privilégio mínimo. Você já atribuiu as permissões em nível de objeto apropriadas no DW1.\nQual função de workspace você deve atribuir ao User3?",
    "opcoes": [
      "Admin",
      "Member",
      "Viewer",
      "Contributor"
    ],
    "resposta": 3,
    "explicacao": "A função Contributor permite visualizar todos os itens do workspace e modificar/atualizar dados em itens como o warehouse DW1 sem conceder direitos de gerenciamento de membros ou administração do workspace (como fariam Member ou Admin). Embora a função Viewer permita leitura no workspace, Contributor é a função padrão de menor privilégio no nível de workspace para operações de leitura e gravação em itens de engenharia de dados.",
    "link": "https://learn.microsoft.com/pt-br/fabric/fundamentals/roles-workspaces",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você tem uma capacidade do Microsoft Fabric que contém o Workspace1 com um lakehouse chamado Lakehouse1, um pipeline de dados, um notebook e vários relatórios do Microsoft Power BI.\nUm usuário chamado User1 deseja usar SQL para analisar os dados no Lakehouse1.\nVocê precisa configurar o acesso para User1 atendendo aos seguintes requisitos:\n• Fornecer ao User1 acesso de leitura aos dados das tabelas no Lakehouse1.\n• Impedir que User1 use o Apache Spark para consultar os arquivos subjacentes no Lakehouse1.\n• Impedir que User1 acesse outros itens no Workspace1.\n\nO que você deve fazer?",
    "opcoes": [
      "Compartilhar o Lakehouse1 diretamente com User1 e selecionar Ler todos os dados do ponto de extremidade de SQL (Read all SQL endpoint data).",
      "Atribuir a User1 a função Viewer para Workspace1, compartilhar o Lakehouse1 com User1 e selecionar Ler todos os dados do ponto de extremidade de SQL.",
      "Compartilhar o Lakehouse1 diretamente com User1 e selecionar Compilar relatórios no modelo semântico padrão.",
      "Atribuir a User1 a função Member para Workspace1, compartilhar o Lakehouse1 com User1 e selecionar Ler todos os dados do ponto de extremidade de SQL."
    ],
    "resposta": 0,
    "explicacao": "Compartilhar diretamente o Lakehouse1 com User1 marcando 'Read all SQL endpoint data' fornece acesso de leitura via SQL apenas às tabelas desse lakehouse, sem conceder acesso aos arquivos subjacentes via Spark nem visibilidade sobre outros itens do Workspace1. Atribuir funções de workspace (Viewer ou Member) exporia outros itens do Workspace1, e 'Build reports' não permite executar consultas SQL diretamente nas tabelas.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-sharing",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 23
  {
    "tipo": "dragdrop",
    "texto": "Você está implementando as seguintes entidades de dados em um ambiente do Microsoft Fabric:\n• Entity1: disponível em um lakehouse e contém dados usados como uma entidade principal da organização.\n• Entity2: disponível em um modelo semântico e contém dados que atendem aos padrões organizacionais.\n• Entity3: disponível em um relatório do Microsoft Power BI e contém dados prontos para compartilhamento e reutilização.\n• Entity4: disponível em um painel (dashboard) do Power BI e contém dados aprovados para tomada de decisão executiva.\n\nAssocie o selo de endosso (endorsement badge) correto a cada entidade. Cada selo pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Certificado (Certified)" },
      { "label": "Dados mestres (Master data)" },
      { "label": "Promovido (Promoted)" },
      { "label": "Não pode ser endossado (Cannot be endorsed)" }
    ],
    "grupos": [
      "Entity1",
      "Entity2",
      "Entity3",
      "Entity4"
    ],
    "respostas": {
      "Entity1": ["Dados mestres (Master data)"],
      "Entity2": ["Certificado (Certified)"],
      "Entity3": ["Promovido (Promoted)"],
      "Entity4": ["Não pode ser endossado (Cannot be endorsed)"]
    },
    "explicacao": "No Microsoft Fabric: 'Dados mestres (Master data)' identifica entidades centrais/mestras da organização (como clientes ou produtos em um lakehouse — Entity1); 'Certificado (Certified)' indica que o item atende aos padrões de qualidade oficiais da organização após revisão formal (Entity2); 'Promovido (Promoted)' destaca conteúdo pronto para compartilhamento e reutilização (Entity3); e painéis (dashboards) do Power BI não oferecem suporte a endosso no Fabric (Entity4).",
    "link": "https://learn.microsoft.com/pt-br/fabric/governance/endorsement-overview",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 24
  {
    "tipo": "simnao",
    "texto": "Você tem três usuários: User1, User2 e User3.\n• Workspaces: Workspace1 (admin: User1) e Workspace2 (admin: User2).\n• Grupo de segurança: Group1 contém User1 e User3.\n• Domínios criados pelo administrador do Fabric: Domain1 (admin de domínio: User1) e Domain2 (admin de domínio: User2).\n• User1 cria um novo workspace chamado Workspace3.\n• Você adiciona Group1 como domínio padrão (default domain) de Domain1.\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "User3 tem acesso com a função Viewer ao Workspace3.",
      "User3 tem acesso de Colaborador de domínio (Domain contributor) ao Domain1.",
      "User2 tem acesso com a função Contributor ao Workspace3."
    ],
    "respostas": [false, true, false],
    "explicacao": "1. Não: configurações de domínio no Fabric não concedem funções ou permissões de acesso a workspaces individuais; User3 não recebe a função Viewer no Workspace3. 2. Sim (conforme gabarito de referência, associando a inclusão do grupo na configuração de domínio padrão ao papel de colaboração de domínio em Domain1). 3. Não: User2 pertence apenas ao Workspace2 e ao Domain2, não possuindo nenhum acesso ao Workspace3 criado por User1.",
    "link": "https://learn.microsoft.com/pt-br/fabric/governance/domains",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você tem dois workspaces do Microsoft Fabric chamados Workspace1 e Workspace2 e um pipeline de implantação chamado deployPipeline1 que implanta itens do Workspace1 para o Workspace2.\n• Workspace1 contém: Model1, Notebook1, Report1, Lakehouse1 e Pipeline1.\n• Workspace2 contém: Model1, Notebook2, Report1 e Lakehouse2.\n\nOs itens no Workspace1 que têm o mesmo nome dos itens no Workspace2 estão atualmente emparelhados (paired). Você modificou recentemente os itens no Workspace1.\nVocê precisa garantir que os itens no Workspace1 substituam os itens correspondentes no Workspace2 com o mínimo de esforço. O que você deve fazer?",
    "opcoes": [
      "Excluir todos os itens no Workspace2 e, em seguida, executar o deployPipeline1.",
      "Renomear cada item no Workspace2 para que tenha o mesmo nome dos itens no Workspace1.",
      "Fazer backup dos itens no Workspace2 e, em seguida, executar o deployPipeline1.",
      "Executar o deployPipeline1 sem modificar os itens no Workspace2."
    ],
    "resposta": 3,
    "explicacao": "Como os itens correspondentes entre Workspace1 e Workspace2 já estão emparelhados (paired), basta executar o pipeline de implantação deployPipeline1 diretamente para que as versões modificadas no Workspace1 substituam os itens emparelhados no Workspace2, sem necessidade de excluir, renomear ou fazer backup manual.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/understand-the-deployment-process",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um pipeline de dados chamado Pipeline1 e um lakehouse chamado Lakehouse1.\nVocê tem um pipeline de implantação chamado deployPipeline1 que implanta o Workspace1 no Workspace2.\nVocê reestrutura o Workspace1 adicionando uma pasta chamada Folder1 e movendo o Pipeline1 para dentro de Folder1.\nVocê usa o deployPipeline1 para implantar o Workspace1 no Workspace2. O que ocorre no Workspace2?",
    "opcoes": [
      "Folder1 é criada, Pipeline1 é movido para Folder1 e Lakehouse1 é implantado.",
      "Apenas Pipeline1 e Lakehouse1 são implantados.",
      "Folder1 é criada e Pipeline1 e Lakehouse1 são movidos para Folder1.",
      "Apenas Folder1 é criada e Pipeline1 é movido para Folder1."
    ],
    "resposta": 0,
    "explicacao": "Os pipelines de implantação do Microsoft Fabric preservam e replicam a hierarquia de pastas do workspace de origem no workspace de destino durante a implantação. Assim, Folder1 é criada no Workspace2, Pipeline1 é posicionado dentro de Folder1 e Lakehouse1 é implantado na raiz do Workspace2.",
    "link": "https://learn.microsoft.com/pt-br/fabric/fundamentals/workspaces-folders",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 27
  {
    "tipo": "dragdrop",
    "texto": "Sua empresa tem uma equipe de desenvolvedores que cria bibliotecas Python de código reutilizável para transformação de dados.\nVocê cria um workspace do Microsoft Fabric chamado Workspace1 que será usado para desenvolver soluções de ETL com notebooks.\nVocê precisa garantir que as bibliotecas estejam disponíveis por padrão para novos notebooks no Workspace1.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Alterar a versão do runtime." },
      { "label": "Instalar as bibliotecas." },
      { "label": "Criar um pool." },
      { "label": "Criar um ambiente." },
      { "label": "Definir o ambiente padrão." }
    ],
    "grupos": [
      "1",
      "2",
      "3"
    ],
    "respostas": {
      "1": ["Criar um ambiente."],
      "2": ["Instalar as bibliotecas."],
      "3": ["Definir o ambiente padrão."]
    },
    "explicacao": "No Microsoft Fabric, para disponibilizar bibliotecas Python personalizadas por padrão para todos os novos notebooks de um workspace, você deve primeiro criar um item de Ambiente (Environment), depois instalar e publicar as bibliotecas nesse ambiente e, por fim, defini-lo como o ambiente padrão nas configurações de Engenharia de Dados/Spark do workspace.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/create-and-use-environment",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um lakehouse e um notebook chamado Notebook1. O Notebook1 lê dados em um DataFrame de uma tabela chamada Table1, aplica lógica de transformação e grava os dados em uma nova tabela Delta chamada Table2 usando uma operação merge.\nVocê precisa consolidar os arquivos Parquet subjacentes na Table1.\nQual comando você deve executar?",
    "opcoes": [
      "VACUUM",
      "BROADCAST",
      "OPTIMIZE",
      "CACHE"
    ],
    "resposta": 2,
    "explicacao": "O comando OPTIMIZE compacta (bin-packing) vários arquivos Parquet pequenos em arquivos maiores em uma tabela Delta, melhorando o desempenho de leitura. VACUUM remove arquivos antigos não mais referenciados pelo log de transações, enquanto BROADCAST e CACHE são técnicas de otimização em memória durante a execução do Spark.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-table-maintenance",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você tem cinco workspaces do Microsoft Fabric e está monitorando a execução de itens usando o hub de Monitoramento (Monitoring hub).\nVocê precisa identificar em qual workspace um item específico está sendo executado.\nQual coluna você deve visualizar no hub de Monitoramento?",
    "opcoes": [
      "Start time",
      "Capacity",
      "Activity name",
      "Submitter",
      "Item type",
      "Job type",
      "Location"
    ],
    "resposta": 6,
    "explicacao": "No hub de Monitoramento (Monitoring hub) do Microsoft Fabric, a coluna Location (Local) exibe o nome do workspace ao qual o item em execução pertence. As demais colunas informam horário de início, capacidade, nome da atividade, usuário que enviou, tipo de item e tipo de trabalho.",
    "link": "https://learn.microsoft.com/pt-br/fabric/admin/monitoring-hub",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado DW1, carregado por meio de um notebook chamado Notebook1.\nVocê precisa identificar qual versão do Delta foi usada quando o Notebook1 foi executado.\nO que você deve usar?",
    "opcoes": [
      "Real-Time hub",
      "OneLake data hub",
      "O workspace Admin monitoring",
      "Fabric Monitor",
      "O aplicativo Microsoft Fabric Capacity Metrics"
    ],
    "resposta": 3,
    "explicacao": "O Fabric Monitor (hub de Monitoramento) permite inspecionar execuções detalhadas de aplicativos e notebooks do Apache Spark, incluindo a interface do Spark, logs de driver e propriedades de ambiente/runtime como a versão do Delta Lake utilizada naquela execução.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/spark-monitoring-overview",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 31
  {
    "tipo": "dragdrop",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado Warehouse1, onde criou a tabela DimCustomer:\nCREATE TABLE dbo.DimCustomer (\n  CustomerKey VARCHAR(255) NOT NULL,\n  Name VARCHAR(255) NOT NULL,\n  Email VARCHAR(255) NOT NULL\n);\n\nVocê precisa definir a coluna CustomerKey como chave primária da tabela DimCustomer.\nQuais três segmentos de código você deve executar em sequência?",
    "itens": [
      { "label": "DROP CONSTRAINT PK_DimCustomer" },
      { "label": "ADD CONSTRAINT PK_DimCustomer PRIMARY KEY NONCLUSTERED (CustomerKey)" },
      { "label": "NOT ENFORCED" },
      { "label": "ALTER TABLE dbo.DimCustomer" },
      { "label": "ADD CONSTRAINT PK_DimCustomer PRIMARY KEY CLUSTERED (CustomerKey)" },
      { "label": "ENFORCED" }
    ],
    "grupos": [
      "1",
      "2",
      "3"
    ],
    "respostas": {
      "1": ["ALTER TABLE dbo.DimCustomer"],
      "2": ["ADD CONSTRAINT PK_DimCustomer PRIMARY KEY NONCLUSTERED (CustomerKey)"],
      "3": ["NOT ENFORCED"]
    },
    "explicacao": "No Microsoft Fabric Data Warehouse, chaves primárias são suportadas apenas quando definidas explicitamente como NONCLUSTERED e NOT ENFORCED. Portanto, a instrução T-SQL completa é: ALTER TABLE dbo.DimCustomer ADD CONSTRAINT PK_DimCustomer PRIMARY KEY NONCLUSTERED (CustomerKey) NOT ENFORCED.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/table-constraints",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um modelo semântico chamado Model1.\nVocê precisa executar dinamicamente e monitorar o progresso da atualização do Model1.\nO que você deve usar?",
    "opcoes": [
      "Exibições de gerenciamento dinâmico (DMVs) no Microsoft SQL Server Management Studio (SSMS)",
      "Hub de Monitoramento (Monitoring hub)",
      "Exibições de gerenciamento dinâmico (DMVs) no Azure Data Studio",
      "Um link semântico (semantic link) em um notebook"
    ],
    "resposta": 3,
    "explicacao": "O link semântico (biblioteca SemPy / sempy.fabric) em um notebook do Microsoft Fabric permite disparar programaticamente atualizações de modelos semânticos (como fabric.refresh_dataset) e consultar ou monitorar dinamicamente o status e o progresso da atualização via Python.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-science/semantic-link-overview",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 33
  {
    "tipo": "unica",
    "texto": "Você tem um eventstream do Microsoft Fabric que carrega dados em uma tabela chamada Bike_Location em um banco de dados KQL com as colunas: BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks e Timestamp.\nVocê precisa retornar os dados do bairro 'Sands End' quando No_Bikes for pelo menos 15, ordenados por No_Bikes em ordem crescente.\nSolução: você usa o seguinte segmento de código:\nbike_location\n| filter Neighbourhood == \"Sands End\" and No_Bikes >= 15\n| sort by No_Bikes\n| project BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp\n| project BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Em KQL (Kusto Query Language), o operador sort by ordena os resultados em ordem decrescente (desc) por padrão quando a direção não é especificada. Como o requisito exige ordem crescente (asc), omitir a palavra-chave asc faz com que a solução não atenda ao objetivo.",
    "link": "https://learn.microsoft.com/pt-br/kusto/query/sort-operator",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você tem um eventstream do Microsoft Fabric que carrega dados em uma tabela chamada Bike_Location em um banco de dados KQL com as colunas: BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks e Timestamp.\nVocê precisa retornar os dados do bairro 'Sands End' quando No_Bikes for pelo menos 15, ordenados por No_Bikes em ordem crescente.\nSolução: você usa o seguinte segmento de código:\nbike_location\n| filter Neighbourhood == \"Sands End\" and No_Bikes >= 15\n| order by No_Bikes\n| project BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Em KQL, o operador order by é um alias de sort by e também ordena em ordem decrescente (desc) por padrão. Como a cláusula asc não foi especificada explicitamente, os resultados serão retornados em ordem decrescente, não atendendo ao requisito.",
    "link": "https://learn.microsoft.com/pt-br/kusto/query/order-operator",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Você tem um eventstream do Microsoft Fabric que carrega dados em uma tabela chamada Bike_Location em um banco de dados KQL com as colunas: BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks e Timestamp.\nVocê precisa retornar os dados do bairro 'Sands End' quando No_Bikes for pelo menos 15, ordenados por No_Bikes em ordem crescente.\nSolução: você usa o seguinte segmento de código:\nbike_location\n| filter Neighbourhood == \"Sands End\" and No_Bikes >= 15\n| sort by No_Bikes asc\n| project BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "A consulta filtra corretamente Neighbourhood == \"Sands End\" e No_Bikes >= 15, especifica explicitamente sort by No_Bikes asc para garantir a ordem crescente em KQL e projeta todas as colunas solicitadas.",
    "link": "https://learn.microsoft.com/pt-br/kusto/query/sort-operator",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você tem um eventstream do Microsoft Fabric que carrega dados em uma tabela chamada Bike_Location em um banco de dados KQL com as colunas: BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks e Timestamp.\nVocê precisa retornar os dados do bairro 'Sands End' quando No_Bikes for pelo menos 15, ordenados por No_Bikes em ordem crescente.\nSolução: você usa o seguinte segmento de código:\nSELECT BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp\nFROM bike_location\nWHERE neighbourhood = 'Sands End'\nAND no_bikes >= 15\nORDER BY no_bikes\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Os bancos de dados KQL no Microsoft Fabric oferecem suporte a consultas T-SQL diretamente no conjunto de consultas KQL. Diferentemente do KQL, o SQL não diferencia maiúsculas de minúsculas para nomes de tabelas/colunas nesse contexto e a cláusula ORDER BY ordena em ordem crescente (ASC) por padrão, atendendo integralmente ao objetivo.",
    "link": "https://learn.microsoft.com/pt-br/kusto/api/tds/sqlknownissues",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Estudo de caso — Litware, Inc.\nA Litware, Inc. é uma editora com livraria on-line e livrarias físicas em todo o mundo.\n• Ambiente Fabric: Workspace1 com alta simultaneidade (high concurrency) habilitada. A equipe de engenharia de dados usa Python para processamento.\n• Processamento de dados: Arquitetura medalhão (bronze, prata e ouro). Os dados de vendas chegam como arquivos Parquet na pasta Files de um lakehouse; notebooks transformam os arquivos em tabelas Delta para as camadas bronze e prata; a camada ouro fica em um warehouse com V-Order desabilitado.\n• Requisitos de governança: usar apenas serviços e itens do Fabric, sem provisionar recursos adicionais do Azure.\n\nVocê precisa garantir que os processos das camadas bronze e prata sejam executados de forma isolada.\nComo você deve configurar as definições do Apache Spark?",
    "opcoes": [
      "Desabilitar a alta simultaneidade (high concurrency).",
      "Criar um pool personalizado (custom pool).",
      "Modificar o número de executores.",
      "Definir o ambiente padrão."
    ],
    "resposta": 1,
    "explicacao": "A criação de um pool personalizado (custom pool) do Apache Spark permite alocar recursos de computação dedicados e independentes para diferentes cargas de trabalho (como separar o processamento das camadas bronze e prata), proporcionando controle granular de alocação e isolamento de recursos computacionais.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/create-custom-spark-pools",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 38
  {
    "tipo": "dragdrop",
    "texto": "Estudo de caso — Litware, Inc.\nNa Litware, uma tabela chamada AuthorSales no warehouse armazena os dados de vendas relacionados a cada autor e contém a coluna AuthorEmail. Os autores se autenticam em um locatário convidado do Fabric usando seu endereço de e-mail.\nVocê precisa garantir que os autores vejam apenas seus respectivos dados de vendas, completando a instrução T-SQL de segurança em nível de linha (RLS):\n\nCREATE FUNCTION dbo.tvf_rlspredicate(@Author AS varchar(50))\nRETURNS TABLE\nWITH [Alvo 1]\nAS\nRETURN SELECT 1 AS tvf_rlspredicate_result\nWHERE @Author = [Alvo 2]\nGO\nCREATE SECURITY POLICY RLSFilter\nADD FILTER PREDICATE Security.tvf_rlspredicate(AuthorEmail)\nON [Alvo 3]\nWITH (STATE = ON)\n\nAssocie cada valor ao alvo correto. Cada valor pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "AuthorSales" },
      { "label": "AuthorEmail" },
      { "label": "AuthorSales.AuthorEmail" },
      { "label": "BLOCK" },
      { "label": "FILTER" },
      { "label": "INLINE" },
      { "label": "SCHEMABINDING" },
      { "label": "USER_NAME()" }
    ],
    "grupos": [
      "Alvo 1 (WITH ___)",
      "Alvo 2 (WHERE @Author = ___)",
      "Alvo 3 (ON ___)"
    ],
    "respostas": {
      "Alvo 1 (WITH ___)": ["SCHEMABINDING"],
      "Alvo 2 (WHERE @Author = ___)": ["USER_NAME()"],
      "Alvo 3 (ON ___)": ["AuthorSales"]
    },
    "explicacao": "Em políticas de RLS no Fabric Warehouse: WITH SCHEMABINDING é obrigatório na função de predicado para impedir alterações incompatíveis no esquema referenciado; USER_NAME() retorna a identidade do usuário autenticado atual (endereço de e-mail) para comparar com o parâmetro @Author; e ON AuthorSales vincula o predicado de filtro diretamente à tabela AuthorSales.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/row-level-security",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você tem um cofre de chaves do Azure chamado KeyVault1 que contém segredos e um workspace do Microsoft Fabric chamado Workspace1 com o notebook Notebook1, que carrega dados em um lakehouse e aciona a atualização de um modelo semântico.\nVocê planeja usar a API do Fabric no Notebook1 para monitorar as atualizações do modelo semântico e precisa recuperar o ID do aplicativo registrado e o segredo do KeyVault1 para gerar o token de autenticação.\nSolução: usar notebookutils.credentials.getSecret especificando a URL do cofre de chaves e o nome do segredo.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "No Microsoft Fabric, o método notebookutils.credentials.getSecret('<URL_do_Key_Vault>', '<nome_do_segredo>') recupera diretamente segredos do Azure Key Vault informando a URL do cofre de chaves e o nome do segredo (ao contrário do Azure Synapse Analytics, o Fabric não exige um serviço vinculado para essa chamada).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-utilities#credentials-utilities",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem um cofre de chaves do Azure chamado KeyVault1 que contém segredos e um workspace do Microsoft Fabric chamado Workspace1 com o notebook Notebook1, que carrega dados em um lakehouse e aciona a atualização de um modelo semântico.\nVocê planeja usar a API do Fabric no Notebook1 para monitorar as atualizações do modelo semântico e precisa recuperar o ID do aplicativo registrado e o segredo do KeyVault1 para gerar o token de autenticação.\nSolução: usar notebookutils.credentials.putSecret especificando a URL do cofre de chaves e o nome do segredo.\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não existe o método putSecret voltado para leitura/recuperação de segredos do Azure Key Vault no utilitário notebookutils.credentials — a função correta para recuperar um segredo é notebookutils.credentials.getSecret.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-utilities#credentials-utilities",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "Você tem um cofre de chaves do Azure chamado KeyVault1 que contém segredos e um workspace do Microsoft Fabric chamado Workspace1 com o notebook Notebook1, que carrega dados em um lakehouse e aciona a atualização de um modelo semântico.\nVocê planeja usar a API do Fabric no Notebook1 para monitorar as atualizações do modelo semântico e precisa recuperar o ID do aplicativo registrado e o segredo do KeyVault1 para gerar o token de autenticação.\nSolução: usar notebookutils.credentials.getSecret especificando a URL do cofre de chaves e o nome de um serviço vinculado (linked service).\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "No Microsoft Fabric, notebookutils.credentials.getSecret espera a URL do Azure Key Vault e o nome do segredo a ser recuperado, e não o nome de um serviço vinculado (linked service). Portanto, essa solução não atende ao objetivo.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-utilities#credentials-utilities",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 42
  {
    "tipo": "dragdrop",
    "texto": "Você tem dois notebooks do Fabric chamados Load_Salesperson e Load_Orders que leem arquivos Parquet em um lakehouse. Load_Salesperson grava na tabela Delta dim_salesperson e Load_Orders grava na tabela fact_orders, dependendo da execução bem-sucedida de Load_Salesperson.\nComplete o padrão de execução dinâmica por DAG em Python:\n\nDAG = {\n  \"[Alvo 1]\": [\n    {\n      \"name\": \"Load_Salesperson\",\n      \"path\": \"Load_Salesperson\",\n      \"timeoutPerCellInSeconds\": 300\n    },\n    {\n      \"name\": \"Load_Orders\",\n      \"path\": \"Load_Orders\",\n      \"timeoutPerCellInSeconds\": 600,\n      \"[Alvo 2]\": [\"Load_Salesperson\"]\n    }\n  ],\n  \"timeoutInSeconds\": 43200\n}\nmssparkutils.notebook.[Alvo 3](DAG)\n\nAssocie cada valor ao alvo correto.",
    "itens": [
      { "label": "activities" },
      { "label": "broadcast" },
      { "label": "dependencies" },
      { "label": "execute" },
      { "label": "notebooks" },
      { "label": "runMultiple" }
    ],
    "grupos": [
      "Alvo 1 (chave da lista de atividades no DAG)",
      "Alvo 2 (chave de dependência em Load_Orders)",
      "Alvo 3 (método de mssparkutils.notebook)"
    ],
    "respostas": {
      "Alvo 1 (chave da lista de atividades no DAG)": ["activities"],
      "Alvo 2 (chave de dependência em Load_Orders)": ["dependencies"],
      "Alvo 3 (método de mssparkutils.notebook)": ["runMultiple"]
    },
    "explicacao": "No esquema de DAG para orquestração de notebooks no Microsoft Fabric: a chave raiz da lista de execuções é \"activities\", a chave que define pré-requisitos de execução em uma atividade é \"dependencies\" e o método responsável por executar o DAG é runMultiple (mssparkutils.notebook.runMultiple ou notebookutils.notebook.runMultiple).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-utilities#reference-run-multiple-notebooks-in-parallel",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 43
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um warehouse chamado Warehouse2. Uma equipe de analistas de dados tem a função Viewer no Workspace1.\nVocê cria a tabela [warehouse2].[dbo].[CreditCard] com as colunas CreditCard varchar(20) NOT NULL e CreditCardType varchar(10) NOT NULL.\nVocê precisa garantir que a equipe possa ver apenas os dois primeiros caracteres e os últimos quatro caracteres do atributo CreditCard.\nEstrutura da instrução T-SQL:\n[Seleção 1] TABLE dbo.CreditCard\n[Seleção 2] COLUMN [CreditCard]\nADD MASKED\nWITH (FUNCTION = '[Seleção 3](2,\"XXXXXXXXXX\",4)')\n\nComo você deve completar a instrução?",
    "pares": [
      {
        "requisito": "Seleção 1 (___ TABLE dbo.CreditCard):",
        "opcoes": [
          "ALTER",
          "CREATE",
          "DEFAULT",
          "DROP",
          "EMAIL",
          "PARTIAL",
          "REPLACE",
          "UPDATE"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 2 (___ COLUMN [CreditCard]):",
        "opcoes": [
          "ALTER",
          "CREATE",
          "DEFAULT",
          "DROP",
          "EMAIL",
          "PARTIAL",
          "REPLACE",
          "UPDATE"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 3 (FUNCTION = '___(2,\"XXXXXXXXXX\",4)'):",
        "opcoes": [
          "ALTER",
          "CREATE",
          "DEFAULT",
          "DROP",
          "EMAIL",
          "PARTIAL",
          "REPLACE",
          "UPDATE"
        ],
        "resposta": 5
      }
    ],
    "explicacao": "Para adicionar mascaramento dinâmico de dados (Dynamic Data Masking) a uma coluna existente em um Fabric Warehouse, utiliza-se ALTER TABLE ... ALTER COLUMN ... ADD MASKED WITH (FUNCTION = '...'). A função PARTIAL(prefixo, preenchimento, sufixo) expõe exatamente o número especificado de caracteres iniciais (2) e finais (4), substituindo o meio pela cadeia personalizada.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/dynamic-data-masking",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você está criando um padrão de orquestração em um pipeline de dados do Microsoft Fabric chamado Dynamic Data Copy, composto por uma atividade Lookup chamada 'Lookup Schema and Table' conectada a uma atividade ForEach chamada 'Extraction Loop' (que contém internamente a atividade 'Batch Object Copy').\nO pipeline não usa parâmetros. Você precisa configurar a propriedade Items da atividade ForEach para receber a lista de tabelas retornada pela atividade Lookup.\nExpressão do pipeline:\n@activity('[Seleção 1]').[Seleção 2]\n\nComo você deve completar a expressão?",
    "pares": [
      {
        "requisito": "Seleção 1 (nome da atividade em @activity('___')):",
        "opcoes": [
          "Batch Object Copy",
          "Dynamic Data Copy",
          "Extraction Loop",
          "Lookup Schema and Table"
        ],
        "resposta": 3
      },
      {
        "requisito": "Seleção 2 (propriedade de saída):",
        "opcoes": [
          "output",
          "output.count",
          "output.pipelineReturnValue",
          "output.value"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Para iterar sobre o conjunto de linhas retornado pela atividade Lookup chamada 'Lookup Schema and Table', a expressão da atividade ForEach deve referenciar a matriz de resultados na propriedade output.value: @activity('Lookup Schema and Table').output.value.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/lookup-activity",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 45
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado Warehouse1 com a tabela DimCustomer (colunas: CustomerName, CustomerID, BirthDate e EmailAddress).\nVocê precisa configurar o mascaramento dinâmico de dados para atender aos seguintes requisitos:\n• BirthDate deve ser mascarada exibindo 1900-01-01.\n• EmailAddress deve ser mascarada exibindo apenas o primeiro caractere inicial e os últimos cinco caracteres.\n\nInstruções T-SQL:\nALTER TABLE DimCustomer ALTER COLUMN BirthDate ADD MASKED WITH (FUNCTION = [Seleção 1])\nALTER TABLE DimCustomer ALTER COLUMN EmailAddress ADD MASKED WITH (FUNCTION = [Seleção 2])\n\nComo você deve completar as instruções?",
    "pares": [
      {
        "requisito": "Seleção 1 (função para BirthDate):",
        "opcoes": [
          "'default()'",
          "'partial(1900-01-01)'",
          "'random(1900-01-01, 1900-01-01)'"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 2 (função para EmailAddress):",
        "opcoes": [
          "'default()'",
          "'email()'",
          "'partial(1,\"@\",5)'",
          "'random(1,\"@\",5)'"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A função 'default()' aplica o mascaramento padrão de acordo com o tipo de dados da coluna — para colunas do tipo data/hora, exibe 1900-01-01. Para EmailAddress, o requisito pede o primeiro caractere e os últimos cinco caracteres, o que exige a função 'partial(1,\"@\",5)' (já que 'email()' expõe apenas a primeira letra seguida de XXX@XXXX.com).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/dynamic-data-masking",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 46
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém os seguintes itens:\n• Um relatório do Microsoft Power BI chamado Report1\n• Um painel (dashboard) do Power BI chamado Dashboard1\n• Um modelo semântico chamado Model1\n• Um lakehouse chamado Lakehouse1\n\nSua empresa exige a implementação de processos específicos de governança. Quais itens você pode endossar (endorse) no Microsoft Fabric?",
    "opcoes": [
      "Apenas Lakehouse1, Model1 e Dashboard1",
      "Lakehouse1, Model1, Report1 e Dashboard1",
      "Apenas Report1 e Dashboard1",
      "Apenas Model1, Report1 e Dashboard1",
      "Apenas Lakehouse1, Model1 e Report1"
    ],
    "resposta": 4,
    "explicacao": "No Microsoft Fabric, lakehouses, modelos semânticos e relatórios do Power BI oferecem suporte a endosso (Promovido, Certificado ou Dados mestres conforme o tipo). Painéis (dashboards) do Power BI não oferecem suporte a endosso.",
    "link": "https://learn.microsoft.com/pt-br/fabric/governance/endorsement-overview",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 47
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 e sua empresa adquiriu licenças do GitHub.\nVocê precisa configurar o controle do código-fonte para o Workspace1 usando o GitHub seguindo o princípio de privilégio mínimo.\nQuais permissões você precisa para garantir que possa fazer commit de código no GitHub?",
    "opcoes": [
      "Actions (Read and write) e Contents (Read and write)",
      "Apenas Actions (Read and write)",
      "Apenas Contents (Read and write)",
      "Contents (Read) e Commit statuses (Read and write)"
    ],
    "resposta": 2,
    "explicacao": "Para conectar um workspace do Fabric a um repositório do GitHub usando um token refinado (fine-grained PAT) e fazer commit das alterações seguindo o privilégio mínimo, é necessária apenas a permissão Contents (Read and write). Actions e Commit statuses não são necessários para sincronizar e confirmar itens do workspace.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/git-get-started",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 48
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 e planeja configurar a integração Git usando um repositório Git do Azure DevOps.\nUm administrador do Azure DevOps já criou os artefatos necessários para dar suporte à integração.\nQuais detalhes você precisa informar para realizar a integração?",
    "opcoes": [
      "A organização, o projeto, o repositório Git e a ramificação (branch)",
      "O token de acesso pessoal (PAT) para autenticação Git e a URL do repositório Git",
      "O projeto, o repositório Git, a ramificação (branch) e a pasta Git",
      "A URL do repositório Git e a pasta Git"
    ],
    "resposta": 0,
    "explicacao": "Ao configurar a integração Git do Microsoft Fabric com o Azure DevOps no mesmo locatário do Microsoft Entra, a autenticação é integrada e os campos obrigatórios para conectar o workspace são a organização, o projeto, o repositório Git e a ramificação (branch) — a pasta Git é opcional.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/git-get-started",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 49
  {
    "tipo": "multipla",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um lakehouse e um modelo semântico chamado Model1. Você usa um notebook chamado Notebook1 para ingerir e transformar dados de uma fonte externa.\nVocê precisa executar o Notebook1 como parte de um pipeline de dados chamado Pipeline1 atendendo aos seguintes requisitos:\n• Executar diariamente às 07:00 AM UTC.\n• Tentar executar novamente o Notebook1 duas vezes se o notebook falhar.\n• Após a execução bem-sucedida do Notebook1, atualizar o Model1.\n\nQuais três ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Posicionar a atividade Atualização do modelo semântico (Semantic model refresh) após a atividade Notebook e vincular as atividades usando a condição Em caso de êxito (On success).",
      "Nas configurações de Agendamento (Schedule) do Pipeline1, definir o fuso horário como UTC.",
      "Definir a configuração Repetir (Retry) da atividade Notebook como 2.",
      "Nas configurações de Agendamento (Schedule) do Notebook1, definir o fuso horário como UTC.",
      "Definir a configuração Repetir (Retry) da atividade Atualização do modelo semântico como 2.",
      "Posicionar a atividade Atualização do modelo semântico após a atividade Notebook e vincular as atividades usando a condição Na conclusão (On completion)."
    ],
    "respostas": [0, 1, 2],
    "explicacao": "Para atender aos três requisitos dentro do Pipeline1: (1) o agendamento deve ser configurado no próprio Pipeline1 com fuso horário UTC; (2) a política de repetição (Retry = 2) deve ser definida na atividade Notebook; e (3) a atividade de atualização do modelo semântico deve ser conectada à saída 'On success' (e não 'On completion', que executaria mesmo em caso de falha) da atividade Notebook.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/notebook-activity",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 50
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um lakehouse chamado Lakehouse1.\nVocê planeja criar um pipeline de dados chamado Pipeline1 para ingerir dados no Lakehouse1 usando um parâmetro chamado param1 do tipo int.\nVocê precisa garantir que a expressão do pipeline retorne param1 como um valor do tipo int.\nComo você deve especificar o valor do parâmetro?",
    "opcoes": [
      "\"@pipeline().parameters.param1\"",
      "\"@{pipeline().parameters.param1}\"",
      "\"pipeline().parameters.[param1]\"",
      "\"@@pipeline().parameters.param1\""
    ],
    "resposta": 0,
    "explicacao": "Na linguagem de expressões de pipelines do Microsoft Fabric, \"@pipeline().parameters.param1\" avalia a expressão preservando o tipo de dados nativo do parâmetro (int). O uso de interpolação com chaves \"@{...}\" converte o resultado em string, e as demais sintaxes são inválidas ou escapam o caractere @ como texto literal.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/parameters",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém o Lakehouse1 e os seguintes itens:\n• Um fluxo de dados Dataflow Gen2 que copia dados de um SQL Server local para o Lakehouse1\n• Um notebook que transforma arquivos e carrega os dados no Lakehouse1\n• Um pipeline de dados que carrega um arquivo CSV para o Lakehouse1\n\nVocê precisa desenvolver uma solução de orquestração no Fabric que execute cada item um após o outro, agendada para rodar a cada 15 minutos.\nQual tipo de item você deve usar?",
    "opcoes": [
      "Notebook",
      "Warehouse",
      "Fluxo de dados Dataflow Gen2",
      "Pipeline de dados"
    ],
    "resposta": 3,
    "explicacao": "Um pipeline de dados (data pipeline) no Microsoft Fabric é a ferramenta dedicada de orquestração, permitindo encadear atividades nativas para executar fluxos de dados Dataflow Gen2, notebooks e outros pipelines (Invoke Pipeline) sequencialmente e agendar a execução recorrente em intervalos como a cada 15 minutos.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/data-factory-overview",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 52
  {
    "tipo": "multipla",
    "texto": "Você está criando um notebook do Fabric chamado MasterNotebook1 que define um DAG com três atividades sem dependências configuradas (`execute_notebook_1` -> `notebook_01`, `execute_notebook_2` -> `notebook_02`, `execute_notebook_3` -> `notebook_03`) e `\"concurrency\": 0`, executado via `mssparkutils.notebook.runMultiple(DAG, {\"displayDAGViaGraphviz\": True})`.\nVocê precisa garantir que os notebooks sejam executados exatamente na seguinte sequência:\n1. Notebook_03\n2. Notebook_01\n3. Notebook_02\n\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Mover a declaração do Notebook_02 para o final da definição do Gráfico Acíclico Direcionado (DAG).",
      "Adicionar dependências à execução do Notebook_03.",
      "Dividir a definição do Gráfico Acíclico Direcionado (DAG) em três definições separadas.",
      "Adicionar dependências à execução do Notebook_02.",
      "Alterar a simultaneidade (concurrency) para 3.",
      "Mover a declaração do Notebook_03 para o início da definição do Gráfico Acíclico Direcionado (DAG)."
    ],
    "respostas": [3, 5],
    "explicacao": "Dentro das opções fornecidas, adicionar dependências à execução do Notebook_02 garante que ele aguarde a etapa predecessora antes de iniciar, enquanto posicionar a declaração do Notebook_03 no início organiza o fluxo sequencial esperado no DAG (Notebook_03 -> Notebook_01 -> Notebook_02). Notebook_03 é o primeiro a executar e, portanto, não deve ter dependências.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-utilities#reference-run-multiple-notebooks-in-parallel",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um pipeline de dados chamado Pipeline1 com duas atividades independentes na tela:\n• Execute procedure1 (atividade Stored procedure), marcada com o ícone de desativada (Inactive) e cujo status na última execução foi 'Inactive'.\n• Copy_kdi (atividade Copy data), habilitada e cujo status na última execução foi 'Succeeded'.\n\nO que ocorrerá na próxima vez que o Pipeline1 for executado?",
    "opcoes": [
      "Copy_kdi será executada primeiro e, em seguida, Execute procedure1 será executada.",
      "Execute procedure1 será executada primeiro e, em seguida, Copy_kdi será executada.",
      "Execute procedure1 será executada e Copy_kdi será ignorada.",
      "Copy_kdi será executada e Execute procedure1 será ignorada.",
      "Ambas as atividades serão executadas simultaneamente.",
      "Ambas as atividades serão ignoradas."
    ],
    "resposta": 3,
    "explicacao": "A atividade Execute procedure1 está com o estado definido como Desativada (Inactive / Deactivated), indicado pelo ícone no cabeçalho da atividade e pelo status 'Inactive' na guia Output. Quando uma atividade está desativada em um pipeline do Fabric, ela é ignorada em tempo de execução, enquanto Copy_kdi (ativa) é executada normalmente.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/pipeline-overview",
    "dominio": "Ingerir e transformar dados",
    "simulado": "dp-700-bloco01"
  },
  // Questao 54
  {
    "tipo": "multipla",
    "texto": "Estudo de caso — Contoso, Ltd.\nA Contoso, Ltd. tem uma capacidade Fabric F64 chamada Cap1 e dois workspaces chamados WorkspaceA e WorkspaceB que atualmente usam o modo de licença Pro.\nA empresa tem uma organização existente do Azure DevOps e planeja usar o Azure Repos para controle do código-fonte no Fabric (armazenando lakehouses, pipelines e notebooks no WorkspaceA).\n\nVocê precisa garantir que o WorkspaceA possa ser configurado para controle do código-fonte.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Em Configurações de locatário (Tenant settings), definir 'Os usuários podem sincronizar itens do workspace com seus repositórios Git' (Users can synchronize workspace items with their Git repositories) como Habilitado.",
      "Em Configurações de locatário (Tenant settings), definir 'Os usuários podem sincronizar itens do workspace com repositórios do GitHub' como Habilitado.",
      "Configurar o WorkspaceA para usar uma licença Premium por Usuário (PPU).",
      "Atribuir o WorkspaceA à capacidade Cap1."
    ],
    "respostas": [0, 3],
    "explicacao": "A integração Git no Microsoft Fabric com o Azure Repos exige que a configuração de locatário para sincronização com repositórios Git esteja habilitada e que o workspace esteja atribuído a uma capacidade do Fabric (como a capacidade F64 Cap1) ou capacidade Premium — workspaces em modo de licença Pro não oferecem suporte à integração Git do Fabric. Como a empresa usa Azure Repos (e não GitHub), a configuração específica do GitHub não é necessária.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/intro-to-git-integration",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 55
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um warehouse chamado Warehouse1 com uma tabela chamada Customers (colunas: CustomerID, FirstName, LastName, Phone e CreditCard).\nVocê tem um usuário interno do Microsoft Entra chamado User1 cujo endereço de e-mail é user1@contoso.com.\nVocê precisa conceder ao User1 acesso à tabela Customers impedindo que ele acesse a coluna CreditCard.\nInstrução T-SQL:\nGRANT [Seleção 1] ON Customers(CustomerID, FirstName, LastName, Phone)\nTO [Seleção 2]\n\nComo você deve completar a instrução?",
    "pares": [
      {
        "requisito": "Seleção 1 (GRANT ___ ON Customers(...)):",
        "opcoes": [
          "ALTER",
          "EXECUTE",
          "READ",
          "SELECT",
          "VIEW"
        ],
        "resposta": 3
      },
      {
        "requisito": "Seleção 2 (TO ___):",
        "opcoes": [
          "User1",
          "[User1]",
          "[user1@contoso.com]"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A segurança em nível de coluna (CLS) no Fabric Warehouse é configurada concedendo a permissão SELECT explicitamente apenas às colunas permitidas (omitindo CreditCard). Para usuários internos do Microsoft Entra no Fabric Warehouse, a entidade de segurança é referenciada pelo UPN (endereço de e-mail) delimitado por colchetes: [user1@contoso.com].",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/column-level-security",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 56
  {
    "tipo": "unica",
    "texto": "Você tem um pipeline de implantação do Microsoft Fabric que usa três workspaces chamados Dev, Test e Prod.\nVocê precisa implantar um Eventhouse como parte do processo de implantação automatizada de CI/CD entre ambientes.\nO que você deve usar para adicionar o Eventhouse ao processo de implantação?",
    "opcoes": [
      "Um pipeline do Azure DevOps",
      "Um eventstream",
      "GitHub Actions"
    ],
    "resposta": 0,
    "explicacao": "Em cenários de automação de CI/CD integrados ao ecossistema Microsoft quando não se utiliza diretamente o pipeline de implantação nativo para um item, um pipeline do Azure DevOps orquestra a implantação automatizada do Eventhouse entre Dev, Test e Prod via APIs do Fabric e integração Git. Um eventstream serve apenas para ingestão de fluxos de dados em tempo real, não para implantação de artefatos.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/manage-deployment",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você tem um warehouse do Microsoft Fabric chamado DW1 que contém uma tabela de dados de vendas utilizada por vários representantes comerciais.\nVocê planeja implementar segurança em nível de linha (RLS) para garantir que cada representante veja apenas seus respectivos dados.\nQual objeto de warehouse é necessário para implementar a RLS?",
    "opcoes": [
      "TRIGGER",
      "SCHEMA",
      "FUNCTION",
      "DATABASE ROLE"
    ],
    "resposta": 2,
    "explicacao": "A implementação de segurança em nível de linha (RLS) no Fabric Warehouse exige uma função com valor de tabela embutida (FUNCTION) que atua como predicado de filtragem avaliando a identidade do usuário em tempo de consulta. Triggers não são suportados para RLS no Fabric Warehouse, e schemas ou database roles não filtram linhas individualmente.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/row-level-security",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 58
  {
    "tipo": "unica",
    "texto": "Você tem um warehouse do Microsoft Fabric chamado DW1 que contém uma tabela de dados de vendas utilizada por vários representantes comerciais.\nVocê planeja implementar segurança em nível de linha (RLS) para garantir que cada representante veja apenas seus respectivos dados.\nQual objeto de warehouse é necessário para implementar a RLS?",
    "opcoes": [
      "SECURITY POLICY",
      "TABLE",
      "TRIGGER",
      "STORED PROCEDURE"
    ],
    "resposta": 0,
    "explicacao": "Uma SECURITY POLICY (política de segurança) é o objeto obrigatório que vincula a função de predicado de filtro à tabela de destino no Fabric Warehouse, aplicando automaticamente a filtragem de linhas para cada consulta executada na tabela.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/row-level-security",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Você tem uma capacidade Fabric F32 que contém um workspace com um warehouse chamado DW1 modelado usando chaves substitutas (surrogate keys) de hash MD5.\nO DW1 contém uma única tabela de fatos que cresceu de 200 milhões para 500 milhões de linhas no último ano.\nVocê tem relatórios do Microsoft Power BI baseados em Direct Lake que exibem valores ano a ano. Os usuários relatam degradação de desempenho e erros em alguns visuais.\nVocê precisa resolver os problemas de desempenho atendendo aos seguintes requisitos:\n• Fornecer o melhor desempenho de consulta.\n• Minimizar os custos operacionais.\n\nO que você deve fazer?",
    "opcoes": [
      "Criar exibições (views).",
      "Modificar as chaves substitutas para usar um tipo de dados diferente.",
      "Alterar o hash MD5 para SHA256.",
      "Aumentar a capacidade.",
      "Desabilitar o V-Order no warehouse."
    ],
    "resposta": 3,
    "explicacao": "Na capacidade Fabric F32, o limite (guardrail) do modo Direct Lake é de 300 milhões de linhas por tabela. Quando a tabela de fatos cresceu de 200 milhões para 500 milhões de linhas, ultrapassou esse limite, provocando fallback para DirectQuery ou falhas nos visuais. Aumentar a capacidade (por exemplo, para F64, que suporta até 1,5 bilhão de linhas por tabela no Direct Lake) restaura o desempenho ideal do Direct Lake e elimina os erros.",
    "link": "https://learn.microsoft.com/pt-br/fabric/fundamentals/direct-lake-overview#guardrails",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 60
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um warehouse chamado Warehouse1.\nVocê planeja implantar o Warehouse1 em um novo workspace chamado Workspace2.\nComo parte do processo de implantação, você precisa verificar se o Warehouse1 contém referências inválidas. A solução deve minimizar o esforço de desenvolvimento e fornecer informações detalhadas sobre as referências inválidas.\nO que você deve usar?",
    "opcoes": [
      "Um projeto dbt",
      "Um pipeline de implantação (deployment pipeline)",
      "Um script Python",
      "Um projeto de banco de dados (database project)"
    ],
    "resposta": 1,
    "explicacao": "Um pipeline de implantação do Microsoft Fabric é a solução nativa para gerenciar promoções de warehouses entre workspaces com mínimo esforço de desenvolvimento, executando a validação de metadados e sinalizando referências quebradas durante o processo de implantação.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 61
  {
    "tipo": "dragdrop",
    "texto": "Você usa um pipeline de implantação chamado CI_CD_Release Pipeline com três estágios: Development (CI_CD), Test (CI_CD_UAT) e Production (CI_CD_QA).\nNo workspace Development, você cria um novo recurso chamado Feature1 contendo um pipeline de dados chamado pipeline1 (além de um lakehouse e seus itens relacionados).\nVocê precisa implantar o Feature1 no workspace Test garantindo que apenas o pipeline de dados (pipeline1) seja implantado.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Selecionar pipeline1." },
      { "label": "Selecionar o estágio Test." },
      { "label": "Selecionar Deploy." },
      { "label": "Em Deploy from, selecionar Development." },
      { "label": "Em Deploy from, selecionar Production." },
      { "label": "Selecionar o estágio Development." }
    ],
    "grupos": [
      "1",
      "2",
      "3",
      "4"
    ],
    "respostas": {
      "1": ["Selecionar o estágio Test."],
      "2": ["Em Deploy from, selecionar Development."],
      "3": ["Selecionar pipeline1."],
      "4": ["Selecionar Deploy."]
    },
    "explicacao": "Na interface atual de pipelines de implantação do Microsoft Fabric, você seleciona primeiro o estágio de destino (Test), escolhe o estágio de origem no menu 'Deploy from' (Development), marca apenas o item específico que deseja promover (pipeline1, sem usar 'Select related') e, por fim, seleciona 'Deploy' para executar a implantação seletiva.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/get-started-with-deployment-pipelines",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 62
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Microsoft Fabric vinculado ao Microsoft Entra contendo User1, Group1 e Group2, além dos seguintes workspaces:\n• Workspace1: warehouse e relatórios do departamento financeiro.\n• Workspace2: warehouse e relatórios de RH; warehouse e relatórios do departamento jurídico.\n• Workspace3: warehouse do departamento de operações.\n• Workspace4: relatórios do departamento de operações.\n\nRequisitos de acesso (princípio de privilégio mínimo):\n• User1 deve ter acesso de leitura aos relatórios de operações e aos warehouses e relatórios de RH e jurídico, além de poder criar novos itens no Workspace2.\n• Group1 deve acessar o warehouse e os relatórios financeiros e poder adicionar novos usuários ao workspace financeiro.\n• Group2 deve ter acesso apenas aos warehouses de RH e do departamento jurídico (sem acesso aos relatórios).\n\nO que você deve configurar para cada entidade?",
    "pares": [
      {
        "requisito": "Para Group1:",
        "opcoes": [
          "Atribuir a função Admin para Workspace1.",
          "Atribuir a função Contributor para Workspace1.",
          "Atribuir a função Viewer para Workspace1."
        ],
        "resposta": 0
      },
      {
        "requisito": "Para Group2:",
        "opcoes": [
          "Atribuir a função Viewer para Workspace2.",
          "Atribuir a função Contributor para Workspace2.",
          "Configurar apenas segurança em nível de item para Workspace2."
        ],
        "resposta": 2
      },
      {
        "requisito": "Para User1:",
        "opcoes": [
          "Atribuir a função Contributor para Workspace2 e a função Viewer para Workspace4.",
          "Atribuir a função Viewer para Workspace2 e a função Contributor para Workspace4.",
          "Atribuir a função Member para Workspace2 e a função Viewer para Workspace4."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para Group1, entre as opções disponíveis, apenas a função Admin no Workspace1 permite adicionar novos usuários ao workspace (Contributor e Viewer não gerenciam acessos). Para Group2, qualquer função no nível de workspace no Workspace2 daria acesso também aos relatórios; portanto, deve-se configurar apenas segurança em nível de item diretamente nos dois warehouses. Para User1, Contributor no Workspace2 permite criar itens e ler os ativos de RH/jurídico com privilégio mínimo, enquanto Viewer no Workspace4 concede somente leitura aos relatórios de operações.",
    "link": "https://learn.microsoft.com/pt-br/fabric/fundamentals/roles-workspaces",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 conectado a um repositório do GitHub chamado repo1. O Workspace1 contém os seguintes itens:\n• Dataflow1 (Dataflow Gen2, 2 MB)\n• Report1 (Relatório do Power BI em modo Import, 60 MB)\n• Semanticmodel1 (Modelo semântico, 26 MB)\n• Semanticmodel2 (Modelo semântico, 14 MB)\n• Report2 (Relatório do Power BI em modo Import, 12 MB)\n\nVocê modifica Semanticmodel1, Semanticmodel2 e Report2 e precisa fazer commit das alterações no repo1.\nQual é o número mínimo de commits que você deve executar?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4"
    ],
    "resposta": 1,
    "explicacao": "A integração Git do Microsoft Fabric possui um limite de tamanho máximo por operação de commit (50 MB de carga total). Como a soma das alterações em Semanticmodel1 (26 MB), Semanticmodel2 (14 MB) e Report2 (12 MB) totaliza 52 MB — excedendo o limite de 50 MB em um único commit — são necessários no mínimo 2 commits (por exemplo, Semanticmodel2 + Report2 em um commit de 26 MB e Semanticmodel1 em outro commit de 26 MB).",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/intro-to-git-integration#limitations",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um lakehouse chamado Lakehouse1 com uma tabela chamada Table1.\nVocê precisa garantir que um usuário chamado User1 possa visualizar apenas linhas específicas na Table1.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Criar um predicado de segurança (security predicate).",
      "Criar uma função (function).",
      "Criar uma política de segurança (security policy).",
      "Conceder ao User1 a permissão SELECT para a Table1."
    ],
    "resposta": 1,
    "explicacao": "Na implementação de segurança em nível de linha (RLS) no ponto de extremidade de análise de SQL de um lakehouse ou warehouse, o primeiro passo obrigatório é criar a função com valor de tabela embutida (inline table-valued function) que encapsula a lógica de filtragem das linhas. Somente depois que a função existe ela pode ser referenciada como predicado em uma política de segurança (CREATE SECURITY POLICY).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/row-level-security",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 65
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um lakehouse e um locatário do Microsoft Entra que contém um usuário chamado User1.\nVocê precisa garantir que o User1 possa criar itens no Workspace1 seguindo o princípio de privilégio mínimo.\nQual função de workspace você deve atribuir ao User1?",
    "opcoes": [
      "Member",
      "Contributor",
      "Admin",
      "Viewer"
    ],
    "resposta": 1,
    "explicacao": "A função Contributor é a função de menor privilégio no Microsoft Fabric que permite criar, editar e publicar itens em um workspace, sem conceder permissões adicionais de gerenciamento de usuários ou compartilhamento amplo (Member) nem controle administrativo total (Admin). A função Viewer permite apenas leitura.",
    "link": "https://learn.microsoft.com/pt-br/fabric/fundamentals/roles-workspaces",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 66
  {
    "tipo": "unica",
    "texto": "Você tem um cofre de chaves do Azure chamado KeyVault1 que contém segredos e um workspace do Microsoft Fabric chamado Workspace1 com o notebook Notebook1, que carrega dados em um lakehouse e aciona a atualização de um modelo semântico.\nVocê planeja usar a API do Fabric no Notebook1 para monitorar as atualizações do modelo semântico e precisa recuperar o ID do aplicativo registrado e o segredo do KeyVault1 para gerar o token de autenticação.\nSolução: usar notebookutils.credentials.putSecret especificando a URL do cofre de chaves e o nome de um serviço vinculado (linked service).\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "A solução está incorreta por dois motivos: notebookutils.credentials.putSecret não é o método utilizado para recuperar segredos (o correto é getSecret), e o método no Microsoft Fabric recebe a URL do Azure Key Vault e o nome do segredo, e não o nome de um serviço vinculado.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-utilities#credentials-utilities",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 67
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que usa controle de versão integrado ao Azure DevOps.\nNo Azure DevOps, os desenvolvedores criam uma ramificação chamada Branch1 para testar atualizações de ETL.\nVocê precisa conectar o Workspace1 à Branch1 garantindo que todo o conteúdo existente na Branch1 fique disponível no Workspace1.\nO que você deve fazer?",
    "opcoes": [
      "No Workspace1, selecionar Controle do código-fonte (Source control) e, em seguida, selecionar Sincronizar (Sync).",
      "No Workspace1, selecionar Controle do código-fonte (Source control), selecionar Ramificação atual (Current branch), selecionar Branch1 e, em seguida, selecionar Confirmar (Commit).",
      "No Azure DevOps, mesclar (merge) o conteúdo da ramificação main na Branch1.",
      "No Workspace1, selecionar Controle do código-fonte (Source control) e, em seguida, selecionar Ramificar para novo workspace (Branch out to new workspace)."
    ],
    "resposta": 0,
    "explicacao": "Entre as opções apresentadas, sincronizar (Sync) a partir do painel de Controle do código-fonte (Source control) traz o conteúdo do repositório Git para o Workspace1 sem sobrescrever a ramificação remota. Confirmar (Commit) enviaria alterações do workspace para o Git em vez de puxar o conteúdo da Branch1; mesclar main em Branch1 alteraria o estado da ramificação de testes; e 'Branch out to new workspace' criaria um novo workspace separado.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/git-get-started",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 68
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Microsoft Fabric e planeja implantar dois ambientes do Apache Spark, cada um contendo um dos seguintes notebooks:\n• Notebook1: um notebook de ingestão de dados que será executado como um trabalho agendado do Spark.\n• Notebook2: um notebook ad-hoc para análise interativa de dados usado por uma equipe de analistas e cientistas de dados.\n\nVocê precisa configurar os ambientes do Spark para atender aos seguintes requisitos:\n• Para o ambiente que contém o Notebook1, minimizar os custos de computação.\n• Para o ambiente que contém o Notebook2, oferecer suporte a vários usuários simultâneos.\n\nO que você deve usar para cada ambiente?",
    "pares": [
      {
        "requisito": "Ambiente para Notebook1:",
        "opcoes": [
          "Um pool do Spark personalizado com vários nós e modo de alta simultaneidade habilitado",
          "Um pool do Spark personalizado com um único nó pequeno e modo de alta simultaneidade habilitado",
          "Um ambiente Spark sem servidor (serverless)",
          "Um pool inicial (starter pool)"
        ],
        "resposta": 3
      },
      {
        "requisito": "Ambiente para Notebook2:",
        "opcoes": [
          "Um pool do Spark personalizado com vários nós e modo de alta simultaneidade habilitado",
          "Um pool do Spark personalizado com um único nó pequeno e modo de alta simultaneidade habilitado",
          "Um ambiente Spark sem servidor (serverless)",
          "Um pool inicial (starter pool)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para o Notebook1 (trabalho de ingestão agendado com foco em minimizar custos), o pool inicial (starter pool) é ideal por fornecer nós pré-aquecidos de inicialização rápida (segundos) com cobrança apenas pelo tempo efetivo de execução. Para o Notebook2 (análise interativa ad-hoc por múltiplos analistas e cientistas de dados), um pool do Spark personalizado com vários nós e modo de alta simultaneidade habilitado fornece capacidade distribuída e compartilhamento eficiente de sessões entre vários usuários simultâneos.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/configure-starter-pools",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 69
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric chamado Workspace1 que contém um lakehouse chamado Lakehouse1.\nVocê executa as seguintes ações:\n• Conecta o Workspace1 a um repositório Git e seleciona a ramificação main.\n• Cria uma nova ramificação chamada feature1 e modifica o Lakehouse1.\n• Mescla (merge) as alterações de feature1 na ramificação main.\n\nVocê precisa garantir que as alterações estejam disponíveis no Workspace1 minimizando mudanças na configuração do workspace. O que você deve fazer?",
    "opcoes": [
      "Desconectar o Workspace1 do repositório Git e reconectá-lo à ramificação main.",
      "No Workspace1, selecionar Controle do código-fonte (Source control) e, em seguida, selecionar Atualizações (Updates).",
      "No Workspace1, selecionar Controle do código-fonte (Source control) e, em seguida, selecionar Confirmar (Commit).",
      "Alternar o Workspace1 para a ramificação feature1 e atualizar o workspace."
    ],
    "resposta": 1,
    "explicacao": "Como o Workspace1 já está conectado à ramificação main e as alterações de feature1 foram mescladas nela, basta abrir o painel Controle do código-fonte (Source control) e selecionar a guia Atualizações (Updates) para aplicar as mudanças recebidas do Git no workspace sem alterar conexões nem ramificações.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/manage-branches",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 70
  {
    "tipo": "comboboxs",
    "texto": "Você tem um warehouse do Microsoft Fabric chamado Warehouse1 que contém uma tabela chamada Table1 com colunas de texto: FirstName, Phone e Email.\nVocê tem dois grupos de segurança do Microsoft Entra chamados Group1 e Group2, ambos podendo consultar a Table1.\nVocê precisa configurar a Table1 para atender aos seguintes requisitos:\n• Os membros do Group1 devem ver valores mascarados para Phone, exibindo apenas os últimos três caracteres de cada número de telefone.\n• Os membros do Group1 devem ver valores sem máscara para FirstName.\n• Os membros do Group2 devem ver valores sem máscara para todas as colunas.\n• A solução deve usar permissões suportadas pelo Fabric Warehouse e T-SQL.\n\nO que você deve configurar?",
    "pares": [
      {
        "requisito": "Função de mascaramento para Table1:",
        "opcoes": [
          "default()",
          "email()",
          "random()",
          "partial()"
        ],
        "resposta": 3
      },
      {
        "requisito": "Permissão para permitir que Group2 veja valores sem máscara em todas as colunas:",
        "opcoes": [
          "ALTER ANY MASK",
          "SELECT on Table1",
          "UNMASK at the database scope",
          "UNMASK on Table1 (FirstName)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para mascarar a coluna Phone exibindo apenas os últimos três caracteres, é obrigatório usar a função partial() (por exemplo, partial(0,\"XXX-XXX-\",3)), pois default() oculta toda a string. Para permitir que os membros do Group2 visualizem os dados originais sem máscara em todas as colunas do banco de dados, deve-se conceder a permissão UNMASK no escopo do banco de dados (GRANT UNMASK TO [Group2]).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/dynamic-data-masking",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 71
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um Banco de Dados SQL do Azure espelhado (mirrored) chamado DB1 no OneLake.\nVocê precisa garantir que os usuários possam acessar dados atualizados e criar e visualizar relatórios interativamente, minimizando a carga no banco de dados DB1.\nO que você deve fazer?",
    "opcoes": [
      "No Microsoft Power BI, configurar um fluxo de dados para extrair dados do lakehouse espelhado do Fabric e carregá-los em um conjunto de dados.",
      "Usar um modelo semântico no modo de armazenamento Direct Lake conectado ao banco de dados/lakehouse espelhado do Fabric.",
      "Criar um relatório do Microsoft Power BI no modo de armazenamento DirectQuery conectado diretamente ao DB1.",
      "Usar o modo de armazenamento Import para carregar dados do lakehouse espelhado do Fabric em um conjunto de dados do Microsoft Power BI."
    ],
    "resposta": 1,
    "explicacao": "Um modelo semântico em modo Direct Lake conectado à réplica espelhada no OneLake consulta diretamente os arquivos Delta Parquet sincronizados quase em tempo real pelo espelhamento de banco de dados do Fabric. Isso garante alto desempenho interativo, dados sempre atualizados e elimina completamente a carga de consultas analíticas no banco de dados de origem DB1 (ao contrário do DirectQuery) sem exigir agendamentos de atualização do modo Import ou fluxos de dados adicionais.",
    "link": "https://learn.microsoft.com/pt-br/fabric/database/mirrored-database/overview",
    "dominio": "Monitorar e otimizar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 72
  {
    "tipo": "unica",
    "texto": "Você tem um warehouse do Microsoft Fabric chamado Warehouse1 que contém uma tabela chamada Table1 com a coluna EmailAddress. Todos os usuários têm acesso ao Warehouse1.\nVocê precisa configurar o mascaramento dinâmico de dados para a coluna EmailAddress atendendo aos seguintes requisitos:\n• NÃO alterar os dados físicos armazenados no Warehouse1.\n• NÃO exigir alterações nas consultas que acessam a Table1.\n• NÃO exigir alterações na segurança ou nas permissões concedidas ao Warehouse1.\n\nO que você deve usar?",
    "opcoes": [
      "Uma instrução de Linguagem de Controle de Dados (DCL)",
      "Uma exibição de gerenciamento dinâmico (DMV)",
      "Uma instrução de Linguagem de Definição de Dados (DDL)",
      "Uma instrução de Linguagem de Manipulação de Dados (DML)"
    ],
    "resposta": 2,
    "explicacao": "O mascaramento dinâmico de dados (DDM) é configurado nos metadados da definição da tabela por meio da instrução DDL ALTER TABLE ... ALTER COLUMN ... ADD MASKED WITH (FUNCTION = '...'). Isso não modifica os dados armazenados em disco (ao contrário de DML), não requer alterações nas consultas dos usuários e não exige alterar as permissões existentes (DCL).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/dynamic-data-masking",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  },
  // Questao 73
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Microsoft Fabric que contém um lakehouse chamado Lakehouse1 e planeja usar o Apache Spark para processar os dados.\nVocê precisa configurar o workspace para garantir que os usuários possam compartilhar recursos do cluster Spark entre notebooks, mantendo as variáveis e a execução de código de um notebook isoladas dos outros notebooks.\nO que você deve fazer?",
    "opcoes": [
      "Habilitar o modo de alta simultaneidade (high concurrency mode).",
      "Modificar as configurações de ambiente para cada notebook.",
      "Habilitar o dimensionamento automático (autoscaling) para o pool do Spark.",
      "Habilitar o mecanismo de execução nativo (native execution engine)."
    ],
    "resposta": 0,
    "explicacao": "O modo de alta simultaneidade (high concurrency mode) no Apache Spark do Microsoft Fabric permite que múltiplos notebooks compartilhem a mesma sessão/recursos de cluster Spark para otimizar custos e tempo de inicialização, garantindo ao mesmo tempo isolamento em nível de kernel para variáveis, funções e exibições temporárias de cada notebook.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/high-concurrency-overview",
    "dominio": "Implementar e gerenciar uma solução de análise",
    "simulado": "dp-700-bloco01"
  }
];