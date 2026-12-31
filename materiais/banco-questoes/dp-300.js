export const questoes = [
  // Questao 01
  {
    "tipo": "multipla",
    "texto": "Você tem 20 bancos de dados do Banco de Dados SQL do Azure provisionados usando o modelo de compra vCore.\nVocê planeja criar um pool elástico do Banco de Dados SQL do Azure e adicionar os 20 bancos de dados.\nQuais três métricas você deve usar para dimensionar o pool elástico a fim de atender às demandas da sua carga de trabalho? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Tamanho total de todos os bancos de dados",
      "Suporte à replicação geográfica",
      "Número de bancos de dados com pico simultâneo * utilização máxima de CPU por banco de dados",
      "Número máximo de sessões simultâneas para todos os bancos de dados",
      "Número total de bancos de dados * utilização média de CPU por banco de dados"
    ],
    "respostas": [0, 2, 4],
    "explicacao": "Para dimensionar corretamente um pool elástico no modelo vCore, é necessário considerar o armazenamento total somado de todos os bancos de dados, o consumo base médio (número total de bancos de dados multiplicado pela utilização média de CPU) e a demanda de pico simultâneo (número de bancos com pico simultâneo multiplicado pelo pico de CPU). O suporte à replicação geográfica diz respeito à recuperação de desastres, e o número máximo de sessões simultâneas não é uma das três métricas principais de dimensionamento de vCores e armazenamento do pool.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/elastic-pool-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 02
  {
    "tipo": "dragdrop",
    "texto": "Você tem o SQL Server 2019 em uma máquina virtual do Azure que contém um banco de dados SSISDB.\nUma falha recente causou a perda do banco de dados master.\nVocê descobre que todos os pacotes do Microsoft SQL Server Integration Services (SSIS) falham ao ser executados na máquina virtual.\nQuais quatro ações você deve executar em sequência para resolver o problema?",
    "itens": [
      { "label": "Adicionar um certificado a um Azure Key Vault" },
      { "label": "Habilitar a Transparent Data Encryption (TDE)" },
      { "label": "Criptografar uma cópia da chave mestra usando a chave mestra de serviço" },
      { "label": "Ativar a propriedade TRUSTWORTHY e a propriedade CLR" },
      { "label": "Anexar o banco de dados SSISDB" },
      { "label": "Abrir a chave mestra do banco de dados SSISDB" }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Anexar o banco de dados SSISDB"],
      "2": ["Ativar a propriedade TRUSTWORTHY e a propriedade CLR"],
      "3": ["Abrir a chave mestra do banco de dados SSISDB"],
      "4": ["Criptografar uma cópia da chave mestra usando a chave mestra de serviço"]
    },
    "explicacao": "Após perder o banco de dados master, é necessário restaurar o funcionamento do catálogo SSISDB seguindo a ordem: primeiro anexar o banco de dados SSISDB; depois ativar as propriedades TRUSTWORTHY e CLR (Common Language Runtime) necessárias ao catálogo; em seguida abrir a chave mestra do banco de dados SSISDB usando a senha original; e, por fim, criptografar novamente uma cópia da chave mestra do banco com a nova chave mestra de serviço (ALTER MASTER KEY ADD ENCRYPTION BY SERVICE MASTER KEY).",
    "link": "https://learn.microsoft.com/pt-br/sql/integration-services/catalog/ssis-catalog",
    "dominio": "Planejar e configurar um ambiente de alta disponibilidade e recuperação de desastres (HA/DR)",
    "simulado": "dp-300-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Você tem um banco de dados do Banco de Dados SQL do Azure que contém uma tabela chamada factSales com as colunas:\n• SalesID (Int)\n• Product (Int)\n• Total Number (Numeric(8,4))\n• Tax Number (Numeric(8,4))\n• SalesRep (Varchar(30))\nA tabela factSales tem 6 bilhões de linhas e é carregada todas as noites por um processo em lote. Você deve fornecer a maior redução de espaço para o banco de dados e maximizar o desempenho.\nQual tipo de compactação fornece a maior redução de espaço para o banco de dados?",
    "opcoes": [
      "Compactação de página (page compression)",
      "Compactação de linha (row compression)",
      "Compactação columnstore (columnstore compression)",
      "Compactação de arquivamento columnstore (columnstore archival compression)"
    ],
    "resposta": 3,
    "explicacao": "Tabelas e índices columnstore já oferecem alta taxa de compactação para grandes volumes analíticos, como tabelas de fatos com bilhões de linhas. A compactação de arquivamento columnstore (COLUMNSTORE_ARCHIVE) aplica um algoritmo adicional sobre a compactação columnstore padrão, proporcionando a maior redução possível no consumo de espaço em disco. As compactações de linha e página aplicam-se a tabelas rowstore e oferecem menor taxa de redução nesse cenário.",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/data-compression/data-compression",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você tem um banco de dados do Microsoft SQL Server 2019 chamado DB1 que usa os seguintes recursos em nível de banco de dados e de instância:\n• Índices columnstore clusterizados (Clustered columnstore indexes)\n• Ajuste automático (Automatic tuning)\n• Controle de alterações (Change tracking)\n• PolyBase\nVocê planeja migrar o DB1 para um Banco de Dados SQL do Azure.\nQual recurso deve ser removido ou substituído antes que o DB1 possa ser migrado?",
    "opcoes": [
      "Índices columnstore clusterizados",
      "PolyBase",
      "Controle de alterações",
      "Ajuste automático"
    ],
    "resposta": 1,
    "explicacao": "O PolyBase (virtualização de dados com consultas externas ao estilo SQL Server local) não tem paridade de suporte completo no Banco de Dados SQL do Azure e precisa ser removido ou substituído antes da migração. Índices columnstore clusterizados, controle de alterações (Change Tracking) e ajuste automático (Automatic Tuning) são totalmente suportados pelo Banco de Dados SQL do Azure.",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/polybase/polybase-versioned-feature-summary",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 05
  {
    "tipo": "unica",
    "texto": "Você tem uma instância do Microsoft SQL Server 2019 em um datacenter local. A instância contém um banco de dados de 4 TB chamado DB1.\nVocê planeja migrar o DB1 para uma Instância Gerenciada de SQL do Azure.\nO que você deve usar para minimizar o tempo de inatividade e a perda de dados durante a migração?",
    "opcoes": [
      "Grupos de disponibilidade distribuídos",
      "Espelhamento de banco de dados",
      "Grupo de disponibilidade Always On",
      "Azure Database Migration Service"
    ],
    "resposta": 3,
    "explicacao": "O Azure Database Migration Service (DMS) permite realizar migrações online de instâncias locais do SQL Server para a Instância Gerenciada de SQL do Azure com tempo de inatividade mínimo (restrito apenas ao momento da transição/cutover) e sem perda de dados. Espelhamento de banco de dados e grupos de disponibilidade Always On tradicionais não são suportados como método direto entre SQL Server local e Instância Gerenciada nesse cenário.",
    "link": "https://learn.microsoft.com/pt-br/azure/dms/dms-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 06
  {
    "tipo": "comboboxs",
    "texto": "Você tem um servidor local do Microsoft SQL Server 2016 chamado Server1 que contém um banco de dados chamado DB1.\nVocê precisa executar uma migração online do DB1 para uma Instância Gerenciada de SQL do Azure usando o Azure Database Migration Service.\nComo você deve configurar o backup do DB1? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tipo de backup:",
        "opcoes": [
          "Somente backups completos e de log",
          "Somente backup completo",
          "Somente backup de log"
        ],
        "resposta": 0
      },
      {
        "requisito": "Opção de backup:",
        "opcoes": [
          "WITH CHECKSUM",
          "WITH NOINIT",
          "WITH UNLOAD"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para migrações online para a Instância Gerenciada de SQL do Azure com o Azure Database Migration Service, é obrigatório fornecer um backup completo inicial seguido por backups de log de transações (em arquivos separados). Além disso, todos os backups devem ser criados com a opção WITH CHECKSUM para que o serviço possa validar a integridade antes da restauração.",
    "link": "https://learn.microsoft.com/pt-br/azure/dms/known-issues-azure-sql-db-managed-instance-online",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 07
  {
    "tipo": "dragdrop",
    "texto": "Você tem um grupo de recursos chamado App1Dev que contém um servidor do Banco de Dados SQL do Azure chamado DevServer1. O DevServer1 contém um banco de dados SQL do Azure chamado DB1. O esquema e as permissões do DB1 estão salvos em um projeto de banco de dados do Microsoft SQL Server Data Tools (SSDT).\nVocê precisa preencher um novo grupo de recursos chamado App1Test com o banco de dados DB1 e um servidor SQL do Azure chamado TestServer1. Os recursos no App1Test devem ter as mesmas configurações que os recursos no App1Dev.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Alterar o administrador do Microsoft Entra ID no TestServer1" },
      { "label": "Alterar o nome do servidor e as variáveis relacionadas nos modelos" },
      { "label": "A partir do projeto de banco de dados, implantar o esquema e as permissões do banco de dados" },
      { "label": "Adicionar endereços IP ao firewall" },
      { "label": "No portal do Azure, exportar os modelos do Azure Resource Manager (ARM)" },
      { "label": "No portal do Azure, implantar os modelos" }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["No portal do Azure, exportar os modelos do Azure Resource Manager (ARM)"],
      "2": ["Alterar o nome do servidor e as variáveis relacionadas nos modelos"],
      "3": ["No portal do Azure, implantar os modelos"],
      "4": ["A partir do projeto de banco de dados, implantar o esquema e as permissões do banco de dados"]
    },
    "explicacao": "Para replicar a infraestrutura com as mesmas configurações e depois aplicar o esquema, você primeiro exporta os modelos ARM do grupo App1Dev no portal do Azure, ajusta o nome do servidor (para TestServer1) e os parâmetros/variáveis necessários, implanta os modelos no grupo App1Test para provisionar o servidor e o banco vazio e, por fim, publica o esquema e as permissões a partir do projeto SSDT.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/single-database-create-arm-template-quickstart",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 08
  {
    "tipo": "comboboxs",
    "texto": "Você tem um pool de SQL dedicado do Azure Synapse Analytics chamado Pool1 e uma conta do Azure Data Lake Storage Gen2 chamada Account1.\nVocê planeja acessar os arquivos na Account1 usando uma tabela externa.\nVocê precisa criar uma fonte de dados no Pool1 que possa ser referenciada ao criar a tabela externa.\nComo você deve completar a instrução Transact-SQL?\n\nCREATE EXTERNAL DATA SOURCE Source1\nWITH (\n  LOCATION = 'https://account1.[Caixa 1].core.windows.net',\n  [Caixa 2]\n)",
    "pares": [
      {
        "requisito": "Caixa 1 (subdomínio do endpoint):",
        "opcoes": [
          "blob",
          "dfs",
          "table"
        ],
        "resposta": 1
      },
      {
        "requisito": "Caixa 2 (parâmetro adicional):",
        "opcoes": [
          "PUSHDOWN = ON",
          "TYPE = BLOB_STORAGE",
          "TYPE = HADOOP"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para contas do Azure Data Lake Storage Gen2 com namespace hierárquico, utiliza-se o endpoint dfs (https://account1.dfs.core.windows.net), enquanto o endpoint blob destina-se ao Armazenamento de Blobs padrão. Em pools de SQL dedicados do Azure Synapse Analytics, fontes de dados externas para tabelas externas baseadas no PolyBase utilizam a cláusula TYPE = HADOOP.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/sql/develop-tables-external-tables",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 09
  {
    "tipo": "comboboxs",
    "texto": "Você planeja desenvolver um conjunto de dados chamado Purchases usando o Azure Databricks. O conjunto de dados conterá as colunas: ProductID, ItemPrice, LineTotal, Quantity, StoreID, Minute, Month, Hour, Year e Day.\nVocê precisa armazenar os dados para dar suporte a pipelines de carga incremental horária que variam para cada StoreID. A solução deve minimizar os custos de armazenamento.\nComo você deve completar o código?\n\ndf.write\n  [Caixa 1][Caixa 2]\n  .mode(\"append\")\n  [Caixa 3]",
    "pares": [
      {
        "requisito": "Caixa 1 (método de gravação):",
        "opcoes": [
          ".bucketBy",
          ".partitionBy",
          ".range",
          ".sortBy"
        ],
        "resposta": 1
      },
      {
        "requisito": "Caixa 2 (colunas de particionamento):",
        "opcoes": [
          "(\"*\")",
          "(\"StoreID\", \"Hour\")",
          "(\"StoreID\", \"Year\", \"Month\", \"Day\", \"Hour\")",
          "(\"Year\", \"Month\", \"Day\", \"Hour\", \"StoreID\")"
        ],
        "resposta": 3
      },
      {
        "requisito": "Caixa 3 (formato de saída):",
        "opcoes": [
          ".csv(\"/Purchases\")",
          ".json(\"/Purchases\")",
          ".parquet(\"/Purchases\")",
          ".saveAsTable(\"/Purchases\")"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O método .partitionBy organiza os dados em pastas hierárquicas por partição, permitindo cargas incrementais horárias eficientes por loja ao usar a hierarquia temporal seguida pela loja (\"Year\", \"Month\", \"Day\", \"Hour\", \"StoreID\"). O formato colunar Parquet (.parquet) oferece compactação muito superior a CSV e JSON, minimizando os custos de armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/databricks/data-engineering/",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você está projetando uma solução de streaming de dados que ingerirá volumes variáveis de dados.\nVocê precisa garantir que possa alterar a contagem de partições após a criação.\nQual serviço você deve usar para ingerir os dados?",
    "opcoes": [
      "Azure Event Hubs Standard",
      "Azure Stream Analytics",
      "Azure Data Factory",
      "Azure Event Hubs Dedicated"
    ],
    "resposta": 3,
    "explicacao": "No Azure Event Hubs Dedicated (bem como na camada Premium), é possível aumentar a contagem de partições de um hub de eventos após a sua criação. Na camada Standard, a contagem de partições é fixa após a criação, enquanto o Azure Stream Analytics é um mecanismo de processamento de fluxo e o Azure Data Factory é focado em orquestração de pipelines em lote.",
    "link": "https://learn.microsoft.com/pt-br/azure/event-hubs/event-hubs-features",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 11
  {
    "tipo": "comboboxs",
    "texto": "Você está criando um banco de dados em um pool de SQL sem servidor (serverless) do Azure Synapse Analytics.\nVocê tem dados armazenados em arquivos Parquet em um contêiner do Azure Data Lake Storage Gen2 com os campos id, address_housenumber, address_line1, applicant_name e applicant2_name.\nVocê precisa criar uma tabela que inclua apenas os campos de endereço.\nComo você deve completar a instrução Transact-SQL?\n\n[Caixa 1] applications\nWITH (\n  LOCATION = 'applications/',\n  DATA_SOURCE = applications_ds,\n  FILE_FORMAT = applications_file_format\n)\nAS\nSELECT id, [address_housenumber] AS addressnumber, [address_line1] AS addressline1\nFROM [Caixa 2](\n  BULK 'https://contoso1.dfs.core.windows.net/applications/year=*/*.parquet',\n  FORMAT = 'PARQUET'\n) AS [r]\nGO",
    "pares": [
      {
        "requisito": "Caixa 1 (instrução DDL):",
        "opcoes": [
          "CREATE EXTERNAL TABLE",
          "CREATE TABLE",
          "CREATE VIEW"
        ],
        "resposta": 0
      },
      {
        "requisito": "Caixa 2 (função de leitura):",
        "opcoes": [
          "CROSS APPLY",
          "OPENJSON",
          "OPENROWSET"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No pool de SQL sem servidor do Azure Synapse Analytics, utiliza-se o comando CETAS (CREATE EXTERNAL TABLE AS SELECT) para materializar resultados de consultas diretamente em arquivos externos no Data Lake e registrá-los como tabela externa. A função OPENROWSET com o parâmetro BULK é usada na cláusula FROM para ler os arquivos Parquet diretamente do Azure Data Lake Storage Gen2.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/sql/develop-tables-cetas",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 12
  {
    "tipo": "unica",
    "texto": "Você tem um pool do Apache Spark do Azure Synapse Analytics chamado Pool1.\nVocê planeja carregar arquivos JSON de um contêiner do Azure Data Lake Storage Gen2 nas tabelas do Pool1. A estrutura e os tipos de dados variam conforme o arquivo.\nVocê precisa carregar os arquivos nas tabelas mantendo os tipos de dados de origem.\nO que você deve fazer?",
    "opcoes": [
      "Carregar os dados usando PySpark.",
      "Carregar os dados usando o comando Transact-SQL OPENROWSET em um pool de SQL sem servidor do Azure Synapse Analytics.",
      "Usar uma atividade Get Metadata no Azure Data Factory.",
      "Usar uma transformação Conditional Split em um fluxo de dados do Azure Synapse."
    ],
    "resposta": 0,
    "explicacao": "O PySpark no pool do Apache Spark permite ler arquivos JSON com inferência de esquema dinâmica e mesclagem de esquemas, preservando os tipos de dados de origem ao gravar diretamente nas tabelas do pool do Spark. O pool de SQL sem servidor não grava diretamente em tabelas gerenciadas do Spark dessa forma, Get Metadata apenas obtém metadados de arquivos e Conditional Split apenas roteia fluxos de linhas.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/spark/apache-spark-development-using-notebooks",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você está projetando uma tabela de dimensão de data em um pool de SQL dedicado do Azure Synapse Analytics. A tabela de dimensão de data será usada por todas as tabelas de fatos.\nQual tipo de distribuição você deve recomendar para minimizar a movimentação de dados?",
    "opcoes": [
      "HASH",
      "REPLICATE",
      "ROUND_ROBIN"
    ],
    "resposta": 1,
    "explicacao": "A distribuição REPLICATE armazena em cache uma cópia completa da tabela em cada nó de computação do pool de SQL dedicado. Como tabelas de dimensão de data são pequenas (geralmente muito menores que 2 GB) e são frequentemente unidas a todas as tabelas de fatos, a replicação elimina a movimentação (shuffling) de dados entre nós durante as junções, otimizando o desempenho das consultas.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/sql-data-warehouse/design-guidance-replicated-tables",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 14
  {
    "tipo": "comboboxs",
    "texto": "De um sistema de análise de sites, você recebe extrações de dados sobre interações de usuários (downloads, cliques, envios de formulários e reproduções de vídeo) com as colunas: Date, EventCategory, EventAction, EventLabel, ChannelGrouping, TotalEvents, UniqueEvents e SessionsWithEvents.\nVocê precisa projetar um esquema em estrela (star schema) contendo quatro tabelas, incluindo uma dimensão de data.\nA qual tabela você deve adicionar cada coluna?",
    "pares": [
      {
        "requisito": "EventCategory:",
        "opcoes": [
          "DimChannel",
          "DimDate",
          "DimEvent",
          "FactEvents"
        ],
        "resposta": 2
      },
      {
        "requisito": "ChannelGrouping:",
        "opcoes": [
          "DimChannel",
          "DimDate",
          "DimEvent",
          "FactEvents"
        ],
        "resposta": 0
      },
      {
        "requisito": "TotalEvents:",
        "opcoes": [
          "DimChannel",
          "DimDate",
          "DimEvent",
          "FactEvents"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Em um esquema em estrela, tabelas de dimensão armazenam atributos descritivos das entidades de negócio, enquanto tabelas de fatos armazenam métricas numéricas mensuráveis e chaves estrangeiras. Portanto, EventCategory pertence à dimensão DimEvent, ChannelGrouping pertence à dimensão DimChannel e a métrica agregável TotalEvents pertence à tabela de fatos FactEvents.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 15
  {
    "tipo": "dragdrop",
    "texto": "Você planeja criar uma tabela [dbo].[FactSales] em um pool de SQL dedicado do Azure Synapse Analytics com as colunas ProductKey, OrderDateKey, CustomerKey, SalesOrderNumber, OrderQuantity e UnitPrice.\nOs dados serão retidos por cinco anos e, uma vez por ano, dados com mais de cinco anos serão excluídos.\nVocê precisa garantir que os dados sejam distribuídos uniformemente entre as partições e minimizar o tempo necessário para excluir dados antigos.\nAssocie os valores corretos às cláusulas da instrução CREATE TABLE:\n\nWITH (\n  CLUSTERED COLUMNSTORE INDEX,\n  DISTRIBUTION = [Grupo 1] ([ProductKey]),\n  PARTITION ([Grupo 2] RANGE RIGHT FOR VALUES (20170101, 20180101, 20190101, 20200101, 20210101))\n)",
    "itens": [
      { "label": "CustomerKey" },
      { "label": "HASH" },
      { "label": "ROUND_ROBIN" },
      { "label": "REPLICATE" },
      { "label": "OrderDateKey" },
      { "label": "SalesOrderNumber" }
    ],
    "grupos": [
      "Cláusula DISTRIBUTION =",
      "Coluna da cláusula PARTITION"
    ],
    "respostas": {
      "Cláusula DISTRIBUTION =": ["HASH"],
      "Coluna da cláusula PARTITION": ["OrderDateKey"]
    },
    "explicacao": "A distribuição HASH com uma coluna de chave (como ProductKey) distribui uniformemente os dados de uma tabela de fatos grande entre as 60 distribuições do pool de SQL dedicado. O particionamento pela coluna de data OrderDateKey (no formato YYYYMMDD) permite excluir dados antigos de forma quase instantânea por meio da alternância de partições (partition switching), uma operação somente de metadados.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/sql-data-warehouse/sql-data-warehouse-tables-partition",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Azure Synapse Analytics chamado WS1 que contém um pool do Apache Spark chamado Pool1.\nVocê planeja criar um banco de dados chamado DB1 no Pool1.\nVocê precisa garantir que, quando tabelas forem criadas no DB1, elas fiquem disponíveis automaticamente como tabelas externas para o pool de SQL sem servidor interno.\nQual formato você deve usar para as tabelas no DB1?",
    "opcoes": [
      "JSON",
      "CSV",
      "Parquet",
      "ORC"
    ],
    "resposta": 2,
    "explicacao": "O pool de SQL sem servidor do Azure Synapse Analytics sincroniza automaticamente os metadados de bancos de dados do Apache Spark para tabelas externas baseadas nos formatos Parquet e Delta armazenadas no Azure Storage. Assim, tabelas em formato Parquet criadas no Spark tornam-se consultáveis automaticamente via T-SQL no pool de SQL sem servidor, mesmo quando o pool do Spark estiver pausado.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/metadata/table",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você está projetando uma solução de detecção de anomalias para dados de streaming provenientes de um Hub IoT do Azure. A solução deve atender aos seguintes requisitos:\n• Enviar a saída para o Azure Synapse.\n• Identificar picos e quedas em dados de séries temporais.\n• Minimizar o esforço de desenvolvimento e configuração.\nQual serviço você deve incluir na solução?",
    "opcoes": [
      "Banco de Dados SQL do Azure",
      "Azure Databricks",
      "Azure Stream Analytics"
    ],
    "resposta": 2,
    "explicacao": "O Azure Stream Analytics possui funções internas de aprendizado de máquina para detecção de anomalias em séries temporais (como AnomalyDetection_SpikeAndDip), permitindo identificar picos e quedas com consultas SQL simples e enviar a saída nativamente para o Azure Synapse Analytics com esforço mínimo de configuração e código.",
    "link": "https://learn.microsoft.com/pt-br/azure/stream-analytics/stream-analytics-machine-learning-anomaly-detection",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 18
  {
    "tipo": "unica",
    "texto": "Você está criando um novo notebook no Azure Databricks que usará R como linguagem principal, mas também oferecerá suporte a Scala e SQL.\nQual comando você deve usar para alternar entre linguagens em uma célula?",
    "opcoes": [
      "\\\\[<language>]",
      "%<language>",
      "//[<language>]",
      "@<language>"
    ],
    "resposta": 1,
    "explicacao": "Nos notebooks do Azure Databricks, você pode substituir a linguagem padrão em uma célula específica utilizando comandos mágicos (magic commands) iniciados pelo símbolo de porcentagem, como %python, %r, %scala e %sql na primeira linha da célula.",
    "link": "https://learn.microsoft.com/pt-br/azure/databricks/notebooks/notebooks-code",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 19
  {
    "tipo": "dragdrop",
    "texto": "Você está criando uma solução gerenciada de data warehouse no Microsoft Azure.\nVocê deve usar o PolyBase para recuperar dados do Armazenamento de Blobs do Azure no formato Parquet e carregá-los em uma tabela grande chamada FactSalesOrderDetails.\nVocê precisa configurar o Azure Synapse Analytics para receber os dados.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Criar uma fonte de dados externa para o Armazenamento de Blobs do Azure." },
      { "label": "Criar uma chave mestra no banco de dados." },
      { "label": "Habilitar a Transparent Data Encryption." },
      { "label": "Criar a tabela externa FactSalesOrderDetails." },
      { "label": "Carregar os dados em uma tabela de preparo (staging)." },
      { "label": "Criar um formato de arquivo externo para mapear os arquivos Parquet." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Criar uma chave mestra no banco de dados."],
      "2": ["Criar uma fonte de dados externa para o Armazenamento de Blobs do Azure."],
      "3": ["Criar um formato de arquivo externo para mapear os arquivos Parquet."],
      "4": ["Criar a tabela externa FactSalesOrderDetails."]
    },
    "explicacao": "Para configurar uma tabela externa via PolyBase no Azure Synapse Analytics apontando para o Armazenamento de Blobs do Azure: primeiro cria-se a chave mestra do banco de dados (necessária para proteger credenciais com escopo de banco de dados); em seguida cria-se a fonte de dados externa (CREATE EXTERNAL DATA SOURCE); depois define-se o formato de arquivo externo para Parquet (CREATE EXTERNAL FILE FORMAT); e, por último, cria-se a tabela externa (CREATE EXTERNAL TABLE) referenciando a fonte e o formato.",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/polybase/polybase-configure-azure-blob-storage",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Você configura o controle de versão para uma instância do Azure Data Factory com os seguintes parâmetros:\n• Repository type: Azure DevOps Git\n• Azure DevOps Account: CONTOSO\n• Project name: Data\n• Repository name: dwh_batchetl\n• Collaboration branch: main\n• Publish branch: adf_publish\n• Root folder: /\nSelecione as opções que completam corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Os modelos do Azure Resource Manager (ARM) para os ativos de pipeline são armazenados em:",
        "opcoes": [
          "adf_publish",
          "main",
          "Parameterization template"
        ],
        "resposta": 0
      },
      {
        "requisito": "Um modelo ARM do Data Factory chamado contososales pode ser encontrado em:",
        "opcoes": [
          "/contososales",
          "/dwh_batchetl/adf_publish/contososales",
          "/main"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No Azure Data Factory integrado ao Git, quando você publica alterações a partir do branch de colaboração (main), os modelos ARM gerados são salvos automaticamente no branch de publicação configurado (adf_publish por padrão). Assim, um modelo pertencente à fábrica contososales dentro do repositório dwh_batchetl estará localizado sob o caminho /dwh_batchetl/adf_publish/contososales.",
    "link": "https://learn.microsoft.com/pt-br/azure/data-factory/source-control",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 21
  {
    "tipo": "unica",
    "texto": "Você planeja criar uma solução de Structured Streaming no Azure Databricks. A solução contará novos eventos em intervalos de cinco minutos e relatará apenas os eventos que chegarem durante o intervalo.\nA saída será enviada para uma tabela Delta Lake.\nQual modo de saída (output mode) você deve usar?",
    "opcoes": [
      "complete",
      "append",
      "update"
    ],
    "resposta": 0,
    "explicacao": "No modo complete (completo), toda a tabela de resultados agregados é regravada a cada gatilho/lote no destino, substituindo o conteúdo anterior da tabela Delta Lake para refletir o resultado da agregação. O modo append apenas acrescenta novas linhas sem atualizar agregações já emitidas, enquanto o modo update emite somente as linhas modificadas desde o último gatilho.",
    "link": "https://learn.microsoft.com/pt-br/azure/databricks/structured-streaming/delta-lake",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 22
  {
    "tipo": "comboboxs",
    "texto": "Você está realizando uma análise exploratória de dados de tarifas de ônibus em uma conta do Azure Data Lake Storage Gen2 usando um pool de SQL sem servidor do Azure Synapse Analytics com a seguinte consulta Transact-SQL:\n\nSELECT payment_type, SUM(fare_amount) AS fare_total\nFROM OPENROWSET(\n  BULK 'csv/busfare/tripdata_2020*.csv',\n  DATA_SOURCE = 'BusData',\n  FORMAT = 'CSV', PARSER_VERSION = '2.0',\n  FIRSTROW = 2\n)\nWITH (\n  payment_type INT 10,\n  fare_amount FLOAT 11\n) AS nyc\nGROUP BY payment_type\nORDER BY payment_type;\n\nSelecione as opções que completam corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Os resultados da consulta incluem apenas [escolha a opção] na pasta csv/busfare:",
        "opcoes": [
          "arquivos CSV na subpasta tripdata_2020",
          "arquivos cujos nomes começam com \"tripdata_2020\"",
          "arquivos CSV cujos nomes contêm \"tripdata_202\"",
          "arquivos CSV cujos nomes começam com \"tripdata_2020\""
        ],
        "resposta": 3
      },
      {
        "requisito": "A consulta pressupõe que a primeira linha em um arquivo CSV é uma linha:",
        "opcoes": [
          "de cabeçalho",
          "de dados",
          "vazia"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O curinga 'csv/busfare/tripdata_2020*.csv' seleciona exclusivamente arquivos com extensão .csv dentro da pasta csv/busfare cujos nomes começam com \"tripdata_2020\". O parâmetro FIRSTROW = 2 indica ao mecanismo para iniciar a leitura na segunda linha, ignorando a primeira linha do arquivo, pois assume-se que ela contém o cabeçalho das colunas.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/sql/query-single-csv-file",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 23
  {
    "tipo": "unica",
    "texto": "Você tem um pool de SQL no Azure Synapse que contém uma tabela chamada dbo.Customers. A tabela contém uma coluna chamada Email.\nVocê precisa impedir que usuários não administrativos vejam os endereços de e-mail completos na coluna Email. Os usuários devem ver valores no formato aXXX@XXXX.com.\nO que você deve fazer?",
    "opcoes": [
      "No portal do Azure, definir uma máscara (mask) na coluna Email.",
      "No portal do Azure, definir uma classificação de confidencialidade como Confidencial para a coluna Email.",
      "No Microsoft SQL Server Management Studio, definir uma máscara de e-mail na coluna Email.",
      "No Microsoft SQL Server Management Studio, conceder permissão SELECT aos usuários para todas as colunas da tabela dbo.Customers, exceto Email."
    ],
    "resposta": 0,
    "explicacao": "O mascaramento dinâmico de dados (Dynamic Data Masking) oculta dados confidenciais para usuários sem privilégios exibindo o formato de e-mail mascarado (aXXX@XXXX.com), e pode ser configurado diretamente no portal do Azure na seção Dynamic Data Masking do pool de SQL. A classificação de confidencialidade apenas rotula metadados sem mascarar valores, e remover o acesso SELECT impediria os usuários de consultar a coluna.",
    "link": "https://learn.microsoft.com/pt-br/azure/synapse-analytics/sql-data-warehouse/sql-data-warehouse-dynamic-data-masking",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 24
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Azure Databricks chamado workspace1 na camada de preço Standard. O workspace1 contém um cluster all-purpose chamado cluster1.\nVocê precisa reduzir o tempo necessário para o cluster1 iniciar e escalar horizontalmente (scale up). A solução deve minimizar os custos.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Atualizar o workspace1 para a camada de preço Premium.",
      "Configurar um script de inicialização (init script) global para o workspace1.",
      "Criar um pool no workspace1.",
      "Criar uma política de cluster (cluster policy) no workspace1."
    ],
    "resposta": 2,
    "explicacao": "Os Pools do Azure Databricks mantêm um conjunto de instâncias de máquinas virtuais ociosas e prontas para uso, reduzindo significativamente o tempo de inicialização e escalonamento automático dos clusters sem cobrar DBUs do Databricks pelas instâncias enquanto estão ociosas no pool (apenas o custo das VMs do Azure), o que atende ao requisito de rapidez minimizando custos.",
    "link": "https://learn.microsoft.com/pt-br/azure/databricks/compute/pool/",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário.\nVocê tem um pool de SQL dedicado do Azure Synapse Analytics que contém uma tabela chamada Table1. Arquivos são ingeridos e carregados em um contêiner do Azure Data Lake Storage Gen2 chamado container1.\nVocê planeja inserir dados dos arquivos na Table1 e transformar os dados. Cada linha nos arquivos produzirá uma linha na camada de serviço da Table1.\nVocê precisa garantir que, quando os arquivos de origem forem carregados no container1, o DateTime seja armazenado como uma coluna adicional na Table1.\nSolução: Em um pipeline do Azure Synapse Analytics, você usa uma atividade Get Metadata que recupera o DateTime dos arquivos.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Sim. A atividade Get Metadata em um pipeline do Azure Synapse Analytics (ou Azure Data Factory) permite recuperar metadados dos arquivos no Data Lake Storage Gen2, como a propriedade lastModified (data e hora do arquivo), e passar esse valor para atividades subsequentes (como Copy Data ou Data Flow) para gravá-lo como uma coluna adicional na Table1.",
    "link": "https://learn.microsoft.com/pt-br/azure/data-factory/control-flow-get-metadata-activity",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário.\nVocê tem um pool de SQL dedicado do Azure Synapse Analytics que contém uma tabela chamada Table1. Arquivos são ingeridos e carregados em um contêiner do Azure Data Lake Storage Gen2 chamado container1.\nVocê planeja inserir dados dos arquivos na Table1 e transformar os dados. Cada linha nos arquivos produzirá uma linha na camada de serviço da Table1.\nVocê precisa garantir que, quando os arquivos de origem forem carregados no container1, o DateTime seja armazenado como uma coluna adicional na Table1.\nSolução: Você usa um pool de SQL sem servidor do Azure Synapse Analytics para criar uma tabela externa que possui uma coluna DateTime adicional.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Criar uma tabela externa em um pool de SQL sem servidor com uma coluna DateTime adicional não obtém automaticamente a data/hora de carregamento dos arquivos nem insere esses dados transformados na Table1 do pool de SQL dedicado. Para recuperar o carimbo de data/hora do arquivo durante a ingestão, deve-se usar uma atividade Get Metadata em um pipeline do Synapse.",
    "link": "https://learn.microsoft.com/pt-br/azure/data-factory/control-flow-get-metadata-activity",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 27
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série que apresenta o mesmo cenário.\nVocê tem um pool de SQL dedicado do Azure Synapse Analytics que contém uma tabela chamada Table1. Arquivos são ingeridos e carregados em um contêiner do Azure Data Lake Storage Gen2 chamado container1.\nVocê planeja inserir dados dos arquivos na Table1 e transformar os dados. Cada linha nos arquivos produzirá uma linha na camada de serviço da Table1.\nVocê precisa garantir que, quando os arquivos de origem forem carregados no container1, o DateTime seja armazenado como uma coluna adicional na Table1.\nSolução: Você usa um pool de SQL dedicado para criar uma tabela externa que possui uma coluna DateTime adicional.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. Uma tabela externa em um pool de SQL dedicado mapeia diretamente as colunas presentes nos arquivos de origem e não captura automaticamente os metadados de data e hora de carregamento do arquivo no Data Lake. A abordagem correta envolve usar uma atividade Get Metadata em um pipeline do Azure Synapse Analytics.",
    "link": "https://learn.microsoft.com/pt-br/azure/data-factory/control-flow-get-metadata-activity",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 28
  {
    "tipo": "comboboxs",
    "texto": "Você está provisionando um Banco de Dados SQL do Azure na camada de computação sem servidor (serverless) no portal do Azure com a seguinte configuração:\n• Hardware: Gen5 - General Purpose (GP_S_Gen5_6)\n• Max vCores: 6 vCores | Min vCores: 0.75 vCores\n• Enable auto-pause: Desmarcado (desabilitado), embora o campo de atraso exiba 4 horas\n• Data max size: 800 GB\nSelecione as opções que completam corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Após quatro horas de inatividade, o banco de dados requer [escolha a opção] para retomar operações para novas atividades:",
        "opcoes": [
          "nenhum tempo extra",
          "até 10 minutos",
          "até um minuto"
        ],
        "resposta": 0
      },
      {
        "requisito": "A configuração do banco de dados reduz o custo de padrões de uso:",
        "opcoes": [
          "intermitentes e imprevisíveis",
          "regulares e altos",
          "constantes e baixos"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Como a caixa de seleção \"Enable auto-pause\" está desmarcada na configuração exibida, o banco de dados não entra em pausa após quatro horas de inatividade, portanto não requer nenhum tempo extra para retomar operações (se estivesse habilitada, levaria até cerca de 1 minuto). A camada de computação sem servidor (serverless) com escalonamento automático de vCores e cobrança por segundo foi projetada especificamente para reduzir custos em cargas de trabalho com padrões de uso intermitentes e imprevisíveis.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/serverless-tier-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você planeja implantar um aplicativo que inclui um Banco de Dados SQL do Azure e um aplicativo Web do Azure. O aplicativo tem os seguintes requisitos:\n• O aplicativo Web deve ser hospedado em uma rede virtual (VNet) do Azure.\n• O Banco de Dados SQL do Azure deve receber um endereço IP privado.\n• O Banco de Dados SQL do Azure deve permitir conexões apenas de uma rede virtual específica.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Azure Private Link",
      "Um grupo de segurança de rede (NSG)",
      "Um firewall em nível de banco de dados",
      "Um firewall em nível de servidor"
    ],
    "resposta": 0,
    "explicacao": "O Azure Private Link permite criar um ponto de extremidade privado (private endpoint) que atribui um endereço IP privado dentro de uma rede virtual e sub-rede específicas ao servidor lógico do Banco de Dados SQL do Azure, garantindo tráfego privado pelo backbone da Microsoft e restringindo conexões à rede virtual desejada. Regras de firewall e NSGs não atribuem um IP privado ao serviço PaaS.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/private-endpoint-overview",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você está planejando uma solução que usará o Banco de Dados SQL do Azure. O uso da solução terá pico de 1º de outubro a 1º de janeiro de cada ano.\nDurante o pico de uso, o banco de dados exigirá:\n• 24 núcleos (cores)\n• 500 GB de armazenamento\n• 124 GB de memória\n• Mais de 50.000 IOPS\nDurante os períodos fora de pico, a camada de serviço do Banco de Dados SQL do Azure será definida como Standard.\nQual camada de serviço você deve usar durante o pico de uso?",
    "opcoes": [
      "Comercialmente Crítico (Business Critical)",
      "Premium",
      "Hiperescala (Hyperscale)"
    ],
    "resposta": 0,
    "explicacao": "A camada Comercialmente Crítico (Business Critical) no modelo vCore oferece SSD local com latência ultrabaixa, alta taxa de IOPS (facilmente acima de 50.000 IOPS com 24 vCores) e memória suficiente (mais de 124 GB em hardware Gen5/Premium), além de permitir alternar de volta para a camada Standard (DTU) fora dos períodos de pico. A camada Hiperescala (Hyperscale) possui restrições de reversão (janela limitada de dias), inviabilizando a alternância sazonal anual.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/service-tiers-sql-database-vcore",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 31
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure.\nVocê precisa implantar um recurso do SQL do Azure que dê suporte a consultas entre bancos de dados (cross-database queries) usando um modelo do Azure Resource Manager (ARM).\nComo você deve completar o modelo ARM?\n\n\"resources\": [{\n  \"type\": [Caixa 1],\n  \"name\": \"[parameters('targetName')]\",\n  \"location\": \"[parameters('location')]\",\n  \"sku\": { \"name\": \"[parameters('skuName')]\" },\n  \"dependsOn\": [\n    [Caixa 2]\n  ],\n  \"properties\": {\n    \"administratorLogin\": \"[parameters('administratorLogin')]\",\n    \"subnetId\": \"[resourceId('Microsoft.Network/virtualNetworks/subnets', parameters('virtualNetworkName'), parameters('subnetName'))]\"\n  }\n}]",
    "pares": [
      {
        "requisito": "Caixa 1 (tipo de recurso):",
        "opcoes": [
          "\"Microsoft.Sql/servers\"",
          "\"Microsoft.Sql/servers/databases\"",
          "\"Microsoft.Sql/managedInstances\""
        ],
        "resposta": 2
      },
      {
        "requisito": "Caixa 2 (dependência):",
        "opcoes": [
          "\"[parameters('targetName')]\"",
          "\"[parameters('virtualNetworkName')]\"",
          "\"[variables('networkSecurityGroupName')]\""
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A Instância Gerenciada de SQL do Azure (Microsoft.Sql/managedInstances) oferece suporte nativo a consultas entre bancos de dados usando nomes de três partes e exige implantação em uma sub-rede dedicada de uma rede virtual (evidenciado pela propriedade subnetId no modelo). Portanto, o recurso depende da existência prévia da rede virtual referenciada por parameters('virtualNetworkName').",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/create-template-quickstart",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 32
  {
    "tipo": "simnao",
    "texto": "Você tem o seguinte modelo do Azure Resource Manager (ARM):\n• Recurso pai: \"type\": \"Microsoft.Sql/servers\", \"version\": \"12.0\"\n• Recurso filho: \"type\": \"Microsoft.Sql/servers/databases\", \"sku\": { \"name\": \"Standard\", \"tier\": \"Standard\", \"capacity\": 10 }\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O modelo implanta um Banco de Dados SQL do Azure sem servidor (serverless).",
      "O modelo implanta um banco de dados em uma Instância Gerenciada de SQL do Azure.",
      "A camada de preço da implantação do banco de dados é baseada em DTUs."
    ],
    "respostas": [false, false, true],
    "explicacao": "Afirmação 1 (Não): A camada de computação sem servidor (serverless) existe apenas no modelo de compra vCore (por exemplo, GP_S_Gen5), não na camada Standard. Afirmação 2 (Não): O tipo de recurso Microsoft.Sql/servers/databases implanta um banco de dados único em um servidor lógico do Banco de Dados SQL do Azure, não em uma Instância Gerenciada (Microsoft.Sql/managedInstances). Afirmação 3 (Sim): As camadas Basic, Standard e Premium (com capacity: 10 representando 10 DTUs) pertencem ao modelo de compra baseado em DTUs.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/purchasing-models",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 33
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma instância local do Microsoft SQL Server 2019 que hospeda um banco de dados chamado DB1.\nVocê planeja executar uma migração online do DB1 para uma Instância Gerenciada de SQL do Azure usando o Azure Database Migration Service.\nVocê precisa criar um backup do DB1 que seja acessível ao Azure Database Migration Service.\nO que você deve executar para o backup e onde deve armazená-lo?",
    "pares": [
      {
        "requisito": "Executar:",
        "opcoes": [
          "Um backup completo e um backup de log anexados ao mesmo arquivo usando a opção WITH CHECKSUM",
          "Um backup completo e um backup de log em arquivos separados usando a opção WITH CHECKSUM",
          "Um backup completo e um backup de log em arquivos separados usando a opção WITH FILE_SNAPSHOT"
        ],
        "resposta": 1
      },
      {
        "requisito": "Armazenar o backup em:",
        "opcoes": [
          "Um cofre dos Serviços de Recuperação (Recovery Services vault)",
          "Uma conta de Armazenamento de Blobs do Azure",
          "Um compartilhamento de arquivos SMB"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para migrações online do SQL Server local para a Instância Gerenciada de SQL do Azure com o Azure Database Migration Service, é necessário gerar o backup completo e os backups de log de transações em arquivos separados utilizando a opção WITH CHECKSUM. Esses arquivos devem ser disponibilizados em um compartilhamento de rede SMB acessível pelo serviço (que transfere os backups para o Armazenamento do Azure durante o processo).",
    "link": "https://learn.microsoft.com/pt-br/azure/dms/tutorial-sql-server-managed-instance-online",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 34
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure.\nVocê planeja implantar um Banco de Dados SQL do Azure usando um modelo do Azure Resource Manager (ARM).\nComo você deve completar o modelo?\n\n\"resources\": [{\n  \"type\": [Caixa 1],\n  \"apiVersion\": \"2020-02-02-preview\",\n  \"name\": \"[parameters('name')]\",\n  \"location\": \"[parameters('location')]\",\n  \"resources\": [{\n    \"type\": \"databases\",\n    \"apiVersion\": \"2020-02-02-preview\",\n    [Caixa 2]\n      \"[resourceId('Microsoft.Sql/servers', concat(parameters('name')))]\"\n    ]\n  }]\n}]",
    "pares": [
      {
        "requisito": "Caixa 1 (tipo do recurso pai):",
        "opcoes": [
          "\"Microsoft.Sql/servers\"",
          "\"Microsoft.SqlVirtualMachines/sqlVirtualMachines\"",
          "\"Microsoft.Synapse/workspaces/sqlDatabases\""
        ],
        "resposta": 0
      },
      {
        "requisito": "Caixa 2 (bloco de dependência do banco de dados):",
        "opcoes": [
          "\"dependsOn\": [",
          "\"properties\": [",
          "\"tags\": ["
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para implantar um Banco de Dados SQL do Azure via modelo ARM, o recurso pai é o servidor lógico do tipo \"Microsoft.Sql/servers\". O recurso filho \"databases\" precisa garantir que o servidor lógico seja criado antes dele, declarando essa dependência na matriz \"dependsOn\" com o resourceId do servidor.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/single-database-create-arm-template-quickstart",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Você tem um servidor local do Microsoft SQL Server 2019 que hospeda um banco de dados chamado DB1.\nVocê tem uma assinatura do Azure que contém uma Instância Gerenciada de SQL do Azure chamada SQLMI1 e uma rede virtual chamada VNET1. O SQLMI1 reside na VNET1.\nA rede local se conecta à VNET1 usando uma conexão do ExpressRoute.\nVocê planeja migrar o DB1 para o SQLMI1 usando o Azure Database Migration Service.\nVocê precisa configurar a VNET1 para dar suporte à migração.\nO que você deve fazer?",
    "opcoes": [
      "Configurar pontos de extremidade de serviço (service endpoints).",
      "Configurar emparelhamento de rede virtual (virtual network peering).",
      "Implantar um Firewall do Azure.",
      "Configurar grupos de segurança de rede (NSGs)."
    ],
    "resposta": 0,
    "explicacao": "Ao provisionar o Azure Database Migration Service em uma rede virtual conectada via ExpressRoute com emparelhamento da Microsoft (ou sem conectividade direta à internet), é necessário habilitar pontos de extremidade de serviço (service endpoints) na sub-rede — especificamente para SQL, Armazenamento (Storage) e Service Bus — para que o serviço possa se comunicar com os recursos de destino e dependências do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/dms/tutorial-sql-server-to-managed-instance",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você tem um Microsoft SQL Server local que usa os recursos FileTables e Filestream.\nVocê planeja migrar para o SQL do Azure.\nQual serviço você deve usar?",
    "opcoes": [
      "Banco de Dados SQL do Azure",
      "SQL Server em uma Máquina Virtual do Azure",
      "Instância Gerenciada de SQL do Azure",
      "Banco de Dados do Azure para MySQL"
    ],
    "resposta": 1,
    "explicacao": "Os recursos FILESTREAM e FileTable exigem acesso direto ao sistema de arquivos NTFS do sistema operacional e não são suportados no Banco de Dados SQL do Azure nem na Instância Gerenciada de SQL do Azure. Quando há dependência estrita desses recursos, o destino adequado é o SQL Server em Máquinas Virtuais do Azure (IaaS).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/migration-guides/database/sql-server-to-sql-database-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Você precisa migrar um banco de dados local do Microsoft SQL Server para o Banco de Dados SQL do Azure. A solução deve minimizar o tempo de inatividade.\nO que você deve fazer?",
    "opcoes": [
      "Configurar envio de logs de transações (Transaction Log Shipping).",
      "Implementar grupos de disponibilidade Always On.",
      "Configurar replicação transacional (transactional replication).",
      "Importar um arquivo BACPAC."
    ],
    "resposta": 2,
    "explicacao": "A replicação transacional permite replicar alterações quase em tempo real de um SQL Server local (publicador) para o Banco de Dados SQL do Azure (assinante), mantendo o banco de origem online durante a migração e reduzindo drasticamente o tempo de inatividade. A importação de BACPAC exige janela de inatividade para consistência, e o envio de logs e grupos Always On tradicionais não são suportados para migração direta ao Banco de Dados SQL do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/replication-with-sql-database",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 38
  {
    "tipo": "unica",
    "texto": "Você tem um Banco de Dados SQL do Azure chamado DB1.\nVocê tem uma tabela chamada Table1 que possui 20 colunas do tipo CHAR(400). A compactação de linha (row compression) está habilitada para a Table1.\nDurante uma auditoria do banco de dados, você descobre que nenhum dos campos contém mais de 150 caracteres.\nVocê precisa garantir que possa aplicar a compactação de página (page compression) à Table1.\nO que você deve fazer?",
    "opcoes": [
      "Configurar as colunas como esparsas (sparse).",
      "Alterar o tipo de coluna para NVARCHAR(MAX).",
      "Alterar o tipo de coluna para VARCHAR(MAX).",
      "Alterar o tipo de coluna para VARCHAR(200)."
    ],
    "resposta": 3,
    "explicacao": "Com 20 colunas CHAR(400), o tamanho máximo definido de linha atinge 8.000 bytes (muito próximo ao limite de 8.060 bytes por página), o que impede a aplicação bem-sucedida da compactação de página devido à sobrecarga interna necessária. Alterar o tipo das colunas para VARCHAR(200) acomoda todos os dados existentes (máximo de 150 caracteres) e reduz o tamanho máximo da linha para bem abaixo do limite da página, viabilizando a compactação de página. Tipos MAX são armazenados fora da linha (LOB) e não se beneficiam da compactação de página padrão.",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/data-compression/page-compression-implementation",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você tem um Microsoft SQL Server local chamado SQL1 que hospeda cinco bancos de dados.\nVocê precisa migrar os bancos de dados para uma Instância Gerenciada de SQL do Azure. A solução deve minimizar o tempo de inatividade e evitar a perda de dados.\nO que você deve usar?",
    "opcoes": [
      "Grupos de disponibilidade Always On",
      "Backup e Restauração (Backup and Restore)",
      "Envio de logs (log shipping)",
      "Assistente de Migração de Dados (Database Migration Assistant)"
    ],
    "resposta": 1,
    "explicacao": "Entre as opções apresentadas, o método baseado em Backup e Restauração (nativo via URL no Armazenamento de Blobs do Azure ou orquestrado por serviços como Log Replay Service) é o mecanismo nativamente suportado para restaurar bancos de dados locais na Instância Gerenciada de SQL do Azure. O Database Migration Assistant (DMA) não oferece suporte à migração de dados para a Instância Gerenciada, e o envio de logs tradicional e grupos Always On locais isolados não são diretamente suportados nesse formato.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/migration-guides/managed-instance/sql-server-to-managed-instance-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que contém um Banco de Dados SQL do Azure. O banco de dados contém uma tabela chamada table1 que usa columnstores particionados.\nVocê precisa configurar a table1 para atender aos seguintes requisitos:\n• Cada partição deve ser compactada.\n• A taxa de compactação deve ser maximizada.\n• Você deve poder indexar os dados compactados.\nO que você deve usar?",
    "opcoes": [
      "Compactação de página (page compression)",
      "Compactação columnstore (columnstore compression)",
      "Compactação GZIP",
      "Compactação de arquivamento columnstore (columnstore archival compression)"
    ],
    "resposta": 1,
    "explicacao": "A compactação columnstore padrão oferece alta taxa de compactação para tabelas columnstore particionadas mantendo desempenho otimizado para consultas e operações de índice em dados ativos. A compactação de página destina-se a tabelas rowstore, GZIP não é um método de compactação de tabela do SQL Server e a compactação de arquivamento columnstore é voltada para dados frios raramente acessados.",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/data-compression/data-compression",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure vinculada a um locatário do Microsoft Entra ID. A assinatura contém 10 máquinas virtuais que executam o Windows Server 2019 e hospedam instâncias do Microsoft SQL Server 2019.\nVocê precisa garantir que possa gerenciar as instâncias do SQL Server usando uma única conta de usuário.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Habilitar uma identidade gerenciada atribuída pelo usuário em cada máquina virtual.",
      "Implantar um domínio do Microsoft Entra Domain Services e ingressar as máquinas virtuais no domínio.",
      "Habilitar uma identidade gerenciada atribuída pelo sistema em cada máquina virtual.",
      "Ingressar as máquinas virtuais no locatário do Microsoft Entra ID."
    ],
    "resposta": 1,
    "explicacao": "Para administrar várias instâncias do SQL Server 2019 em VMs Windows Server do Azure de forma centralizada com Autenticação do Windows usando uma única conta, as VMs precisam ingressar em um domínio Active Directory (como o Microsoft Entra Domain Services). O ingresso direto no Microsoft Entra ID não oferece suporte à autenticação Kerberos/Windows clássica para o SQL Server 2019 em VMs, e identidades gerenciadas servem para recursos do Azure autenticarem-se em outros serviços.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/domain-services/overview",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 42
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Azure.\nVocê planeja implantar uma nova máquina virtual do Azure que hospedará uma instância do Microsoft SQL Server.\nVocê precisa configurar os discos na máquina virtual para atender aos seguintes requisitos:\n• Minimizar a latência para logs de transações.\n• Minimizar o impacto na taxa de transferência de E/S (IO throughput) da máquina virtual.\nQual tipo de disco você deve usar para cada carga de trabalho?",
    "itens": [
      { "label": "Local (SSD temporário)" },
      { "label": "SSD Premium" },
      { "label": "HDD Padrão" },
      { "label": "SSD Padrão" },
      { "label": "Disco Ultra (Ultra Disk)" }
    ],
    "grupos": [
      "TempDB",
      "Logs de transações"
    ],
    "respostas": {
      "TempDB": ["Local (SSD temporário)"],
      "Logs de transações": ["Disco Ultra (Ultra Disk)"]
    },
    "explicacao": "De acordo com as práticas recomendadas para o SQL Server em Máquinas Virtuais do Azure, o TempDB deve ser colocado no disco SSD local temporário (D:) sempre que disponível, pois ele não consome o limite de taxa de transferência de E/S de discos remotos da VM e oferece latência mínima. Para logs de transações com requisito de latência extremamente baixa e alta taxa de gravação, o Disco Ultra (Ultra Disk) oferece latência abaixo de milissegundo com IOPS e taxa de transferência configuráveis.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/virtual-machines/windows/performance-guidelines-best-practices-storage",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 43
  {
    "tipo": "multipla",
    "texto": "Você tem um pool elástico do Banco de Dados SQL do Azure que contém 10 bancos de dados.\nVocê recebe o seguinte alerta:\n\"Msg 1132, Level 16, State 1, Line 1 — The elastic pool has reached its storage limit. The storage used for the elastic pool cannot exceed (76800) MBs.\"\nVocê precisa resolver o alerta minimizando o esforço administrativo.\nQuais três ações você pode executar? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Aumentar o armazenamento máximo do pool elástico.",
      "Excluir dados de um banco de dados.",
      "Remover um banco de dados do pool.",
      "Habilitar a compactação de dados.",
      "Reduzir (shrink) bancos de dados individuais."
    ],
    "respostas": [0, 2, 4],
    "explicacao": "Para resolver o erro 1132 de limite de armazenamento em um pool elástico com menor esforço administrativo, você pode aumentar o limite máximo de armazenamento do pool, mover um banco de dados para fora do pool (liberando o espaço alocado por ele) ou executar o comando de redução (DBCC SHRINKDATABASE) em bancos individuais que possuam espaço livre alocado não utilizado. Apenas excluir dados ou habilitar compactação não reduz imediatamente o espaço de arquivo alocado sem uma operação posterior de redução (shrink).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/file-space-manage",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 44
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure.\nVocê precisa implantar um novo Banco de Dados SQL do Azure usando a CLI do Azure (Azure Command-Line Interface).\nQuais três parâmetros são obrigatórios no comando `az sql db create`?",
    "opcoes": [
      "--name, --edition e --capacity",
      "--name, --tier e --min-capacity",
      "--name, --resource-group e --server",
      "--name, --license-type e --capacity"
    ],
    "resposta": 2,
    "explicacao": "Ao criar um Banco de Dados SQL do Azure via CLI do Azure (`az sql db create`), os três parâmetros estritamente obrigatórios são o nome do banco de dados (`--name`), o grupo de recursos (`--resource-group`) e o servidor lógico do SQL do Azure (`--server`). Parâmetros como `--edition`, `--tier`, `--capacity` e `--license-type` são opcionais e assumem valores padrão caso sejam omitidos.",
    "link": "https://learn.microsoft.com/pt-br/cli/azure/sql/db",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 45
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure.\nVocê planeja migrar 10 instâncias locais do Microsoft SQL Server para o Azure.\nVocê precisa garantir que o ambiente migrado possa ser gerenciado usando administração multisservidor e dê suporte a trabalhos mestre/destino (MSX/TSX). A solução deve minimizar o esforço administrativo.\nQuais opções de implantação do SQL você deve selecionar como servidor mestre (MSX) e servidor de destino (TSX)?",
    "pares": [
      {
        "requisito": "MSX (Servidor Mestre):",
        "opcoes": [
          "Banco de Dados SQL do Azure",
          "Instâncias Gerenciadas de SQL do Azure",
          "Máquinas Virtuais SQL (SQL Server em VMs do Azure)"
        ],
        "resposta": 2
      },
      {
        "requisito": "TSX (Servidor de Destino):",
        "opcoes": [
          "Banco de Dados SQL do Azure",
          "Instâncias Gerenciadas de SQL do Azure",
          "Máquinas Virtuais SQL (SQL Server em VMs do Azure)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A administração multisservidor com trabalhos mestre/destino (MSX/TSX) do SQL Server Agent não é suportada no Banco de Dados SQL do Azure nem na Instância Gerenciada de SQL do Azure (onde recomenda-se o uso de Trabalhos Elásticos). Apenas o SQL Server em Máquinas Virtuais do Azure oferece suporte completo às funções MSX e TSX.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/transact-sql-tsql-differences-sql-server",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 46
  {
    "tipo": "unica",
    "texto": "Você tem duas instâncias locais do Microsoft SQL Server 2019 chamadas SQL1 e SQL2.\nVocê precisa migrar os bancos de dados hospedados no SQL1 para o Azure. A solução deve atender aos seguintes requisitos:\n• O serviço que hospeda os bancos de dados migrados deve poder se comunicar com o SQL2 usando conexões de servidor vinculado (linked server).\n• O esforço administrativo deve ser minimizado.\nO que você deve usar para hospedar os bancos de dados?",
    "opcoes": [
      "Um único Banco de Dados SQL do Azure",
      "SQL Server em Máquinas Virtuais do Azure",
      "Instância Gerenciada de SQL do Azure",
      "Um pool elástico do Banco de Dados SQL do Azure"
    ],
    "resposta": 2,
    "explicacao": "A Instância Gerenciada de SQL do Azure oferece suporte nativo a servidores vinculados (linked servers) para comunicação com instâncias do SQL Server locais ou no Azure, enquanto reduz drasticamente o esforço administrativo por ser um serviço totalmente gerenciado (PaaS). O Banco de Dados SQL do Azure (único ou em pool elástico) não oferece suporte a servidores vinculados, e o SQL Server em VMs exigiria maior esforço de administração de SO e patches.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/transact-sql-tsql-differences-sql-server",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 47
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma instância local do Microsoft SQL Server 2016 que hospeda um banco de dados chamado db1. Você tem uma assinatura do Azure que contém uma Instância Gerenciada de SQL do Azure chamada MI1.\nVocê planeja executar uma migração online do db1 para o MI1 usando o Azure Database Migration Service.\nVocê precisa criar os backups para a migração. A solução deve minimizar o número de arquivos de backup criados.\nQual tipo de backup você deve criar e como deve armazenar os backups?",
    "pares": [
      {
        "requisito": "Tipo de backup:",
        "opcoes": [
          "Somente completo (Full only)",
          "Completo e diferencial (Full and differential)",
          "Completo e de log de transações (Full and transaction log)",
          "Somente log de transações (Transaction log only)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para armazenar os backups:",
        "opcoes": [
          "Anexar todos os backups em um único arquivo.",
          "Anexar cada backup a um arquivo separado.",
          "Gravar cada backup em um arquivo separado."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para migrações online para a Instância Gerenciada de SQL do Azure por meio do Azure Database Migration Service, é necessário usar um backup completo inicial acompanhado por backups de log de transações (backups diferenciais não são suportados para migração online via DMS). Além disso, o DMS exige que cada backup seja gravado em um arquivo separado (sem anexação de múltiplos conjuntos de backup no mesmo arquivo).",
    "link": "https://learn.microsoft.com/pt-br/azure/dms/tutorial-sql-server-managed-instance-online",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 48
  {
    "tipo": "unica",
    "texto": "Você tem uma instância do SQL Server em Máquinas Virtuais do Azure chamada SQLVM1 que foi implantada usando uma imagem do SQL Server 2019 Enterprise do Azure Marketplace.\nVocê precisa alterar a instância do Microsoft SQL Server na SQLVM1 para a edição Standard garantindo a conformidade de licenciamento.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Na Central de Instalação do SQL Server na SQLVM1, executar o assistente de Atualização de Edição (Edition Upgrade).",
      "Na SQLVM1, desinstalar a instância do SQL Server.",
      "Na Central de Instalação do SQL Server na SQLVM1, executar o assistente de Reparo (Repair).",
      "No portal do Azure, reconfigurar a SQLVM1."
    ],
    "resposta": 1,
    "explicacao": "O SQL Server não oferece suporte ao downgrade in-loco de uma edição superior (Enterprise) para uma edição inferior (Standard) por meio do assistente de Atualização de Edição. Para fazer o downgrade corretamente e manter a conformidade de licenciamento, é necessário primeiro desinstalar a instância Enterprise (preservando os bancos de dados), instalar a edição Standard e, em seguida, atualizar os metadados de edição na extensão do Agente IaaS do SQL no portal do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/virtual-machines/windows/licensing-model-azure-hybrid-benefit-ahb-change",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 49
  {
    "tipo": "unica",
    "texto": "Sua rede local contém um servidor Microsoft SQL Server 2016 que hospeda um banco de dados chamado db1.\nVocê tem uma assinatura do Azure e planeja migrar o db1 para uma Instância Gerenciada de SQL do Azure.\nVocê precisa criar a Instância Gerenciada de SQL minimizando a latência de disco da instância.\nQual camada de serviço você deve usar?",
    "opcoes": [
      "Comercialmente Crítico (Business Critical)",
      "Hiperescala (Hyperscale)",
      "Uso Geral (General Purpose)",
      "Premium"
    ],
    "resposta": 0,
    "explicacao": "Na Instância Gerenciada de SQL do Azure, a camada Comercialmente Crítico (Business Critical) utiliza armazenamento SSD local diretamente anexado aos nós de computação, proporcionando a menor latência de disco (tipicamente de 1 a 2 ms). A camada Uso Geral utiliza Armazenamento Premium remoto do Azure com maior latência, e as camadas Hiperescala e Premium não se aplicam à Instância Gerenciada.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/service-tiers-sql-managed-instance",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 50
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure.\nVocê precisa implantar um Banco de Dados SQL do Azure que atenda aos seguintes requisitos:\n• Escalar dinamicamente os recursos de CPU.\n• Garantir que o banco de dados possa ser pausado para reduzir custos.\nO que você deve usar?",
    "opcoes": [
      "A camada de serviço Comercialmente Crítico (Business Critical)",
      "A camada de computação sem servidor (serverless)",
      "Um pool elástico",
      "A camada de serviço Uso Geral (General Purpose) provisionada"
    ],
    "resposta": 1,
    "explicacao": "A camada de computação sem servidor (serverless) do Banco de Dados SQL do Azure escala automaticamente os recursos de computação (vCores) conforme a demanda da carga de trabalho e oferece pausa automática durante períodos de inatividade, cobrando apenas pelo armazenamento enquanto o banco permanece pausado.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/serverless-tier-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 51
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure.\nVocê precisa implantar uma Instância Gerenciada de SQL do Azure que atenda aos seguintes requisitos:\n• Otimizar a latência.\n• Maximizar a proporção de memória por vCore.\nQual camada de serviço e qual geração de hardware você deve usar?",
    "pares": [
      {
        "requisito": "Camada de serviço:",
        "opcoes": [
          "Comercialmente Crítico (Business Critical)",
          "Uso Geral (General Purpose)",
          "Hiperescala (Hyperscale)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Geração de hardware:",
        "opcoes": [
          "Série Premium (Premium-series)",
          "Série Padrão (Standard-series Gen 5)",
          "Série Premium – otimizada para memória (Premium-series - memory optimized)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A camada Comercialmente Crítico (Business Critical) minimiza a latência utilizando discos SSD locais ultrarrápidos. A geração de hardware Série Premium otimizada para memória (Premium-series - memory optimized) oferece a maior proporção de memória por vCore disponível na Instância Gerenciada (13,6 GB por vCore, contra 7 GB na Série Premium padrão e 5,1 GB na Série Padrão Gen5).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/resource-limits",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 52
  {
    "tipo": "unica",
    "texto": "Você tem um servidor Microsoft SQL Server 2017.\nVocê precisa migrar o servidor para o Azure atendendo aos seguintes requisitos:\n• Garantir que a versão mais recente do SQL Server seja usada.\n• Dar suporte ao serviço SQL Server Agent.\n• Minimizar o esforço administrativo.\nO que você deve usar?",
    "opcoes": [
      "Um pool elástico do Banco de Dados SQL do Azure",
      "Banco de Dados SQL do Azure",
      "SQL Server em Máquinas Virtuais do Azure",
      "Instância Gerenciada de SQL do Azure"
    ],
    "resposta": 3,
    "explicacao": "A Instância Gerenciada de SQL do Azure é um serviço PaaS sempre atualizado com a versão mais recente do mecanismo do SQL Server (sem necessidade de gerenciamento manual de atualizações ou patches) e inclui suporte nativo ao SQL Server Agent. O Banco de Dados SQL do Azure não possui SQL Server Agent nativo, e o SQL Server em VMs demanda maior esforço administrativo de atualização de versão e manutenção.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/sql-managed-instance-paas-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 53
  {
    "tipo": "comboboxs",
    "texto": "Você tem um servidor Microsoft SQL Server 2017 que hospeda cinco bancos de dados.\nVocê planeja migrar os bancos de dados para o Azure e precisa recomendar uma solução que atenda aos seguintes requisitos:\n• Escala automaticamente a computação com base na demanda da carga de trabalho.\n• Fornece cobrança por segundo.\nO que você deve incluir na recomendação?",
    "pares": [
      {
        "requisito": "Serviço do Azure:",
        "opcoes": [
          "Um único Banco de Dados SQL do Azure na camada de computação provisionada",
          "Um único Banco de Dados SQL do Azure na camada de computação sem servidor (serverless)",
          "Um pool elástico do Banco de Dados SQL do Azure",
          "Instância Gerenciada de SQL do Azure"
        ],
        "resposta": 1
      },
      {
        "requisito": "Camada de serviço:",
        "opcoes": [
          "Básico (Basic)",
          "Uso Geral (General Purpose)",
          "Padrão (Standard)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O escalonamento automático de computação com cobrança por segundo de vCore usado é exclusivo da camada de computação sem servidor (serverless) para bancos de dados únicos do Banco de Dados SQL do Azure. Entre as camadas listadas, a computação sem servidor está disponível na camada Uso Geral (General Purpose) do modelo vCore (além de Hiperescala, que não consta nas opções).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/serverless-tier-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Você tem um banco de dados local do Microsoft SQL Server 2019 chamado SQL1 que usa replicação de mesclagem (merge replication).\nVocê precisa migrar o SQL1 para o Azure.\nQual serviço você deve usar?",
    "opcoes": [
      "Azure SQL Edge",
      "Banco de Dados SQL do Azure",
      "SQL Server em Máquinas Virtuais do Azure",
      "Instância Gerenciada de SQL do Azure"
    ],
    "resposta": 2,
    "explicacao": "A replicação de mesclagem (merge replication) não é suportada no Banco de Dados SQL do Azure nem na Instância Gerenciada de SQL do Azure (que suportam apenas replicação transacional e de instantâneo). Para manter a replicação de mesclagem, é necessário migrar para o SQL Server em Máquinas Virtuais do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/replication-transactional-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 55
  {
    "tipo": "unica",
    "texto": "Você tem um datacenter local que contém um banco de dados do Microsoft SQL Server 2019 de 2 TB chamado DB1.\nVocê precisa recomendar uma solução para migrar o DB1 para uma Instância Gerenciada de SQL do Azure. A solução deve minimizar o tempo de inatividade e o esforço administrativo.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Serviço de Reprodução de Logs (Log Replay Service - LRS)",
      "Envio de logs (log shipping)",
      "Replicação transacional",
      "SQL Data Sync"
    ],
    "resposta": 0,
    "explicacao": "O Serviço de Reprodução de Logs (LRS) é um serviço gratuito da Microsoft baseado na tecnologia de envio de logs do SQL Server que automatiza a migração contínua de backups (completo, diferenciais e logs de transações) do Armazenamento de Blobs do Azure para a Instância Gerenciada de SQL do Azure, minimizando tanto o tempo de inatividade quanto o esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/log-replay-service-migrate",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 56
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure.\nVocê planeja implantar uma instância do SQL Server em Máquinas Virtuais do Azure que dê suporte ao Acelerador de Gravação (Write Accelerator).\nQual série de máquinas virtuais você deve usar?",
    "opcoes": [
      "Série E (E-series)",
      "Série G (G-series)",
      "Série H (H-series)",
      "Série M (M-series)"
    ],
    "resposta": 3,
    "explicacao": "O Acelerador de Gravação (Write Accelerator) do Azure, projetado para reduzir drasticamente a latência de gravação em discos SSD Premium usados por logs de transações do SQL Server, está disponível exclusivamente em máquinas virtuais da série M (M-series e Mv2-series).",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/how-to-enable-write-accelerator",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você tem uma instância local do Microsoft SQL Server 2019 que hospeda um banco de dados chamado DB1.\nVocê tem uma assinatura do Azure que contém um Banco de Dados SQL do Azure chamado SQLDB1.\nVocê precisa replicar o DB1 para o SQLDB1.\nQual tipo de replicação você deve usar?",
    "opcoes": [
      "Transacional (transactional)",
      "Ponto a ponto (peer-to-peer)",
      "De instantâneo (snapshot)",
      "De mesclagem (merge)"
    ],
    "resposta": 0,
    "explicacao": "Para replicar continuamente dados de uma instância local do SQL Server para o Banco de Dados SQL do Azure, o método recomendado e suportado é a replicação transacional (transactional replication), onde o SQL Server local atua como publicador e o Banco de Dados SQL do Azure atua como assinante por push.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/replication-with-sql-database",
    "dominio": "Planejar e configurar um ambiente de alta disponibilidade e recuperação de desastres (HA/DR)",
    "simulado": "dp-300-bloco01"
  },
  // Questao 58
  {
    "tipo": "comboboxs",
    "texto": "Você tem dois servidores locais que executam o Windows Server 2019 e hospedam um grupo de disponibilidade Always On do Microsoft SQL Server 2017 chamado AG1. O AG1 contém um único banco de dados chamado DB1.\nVocê tem uma assinatura do Azure que contém uma máquina virtual chamada VM1 que executa Linux.\nVocê precisa migrar o DB1 para uma instância do SQL Server 2019 na VM1 minimizando o tempo de inatividade durante a migração.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "Para se preparar para a migração:",
        "opcoes": [
          "Adicionar uma réplica secundária ao AG1.",
          "Criar um grupo de disponibilidade Always On do SQL Server 2019 na VM1.",
          "Atualizar os servidores SQL locais para o SQL Server 2019."
        ],
        "resposta": 0
      },
      {
        "requisito": "Para executar a migração, use:",
        "opcoes": [
          "Um grupo de disponibilidade distribuído (distributed availability group)",
          "Azure Migrate",
          "Envio de logs (log shipping)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A preparação de um cenário de migração de grupos de disponibilidade Always On envolve estender ou preparar a sincronização de réplicas secundárias para minimizar a janela de corte, combinando ferramentas de avaliação/migração como o Azure Migrate (observando-se que, em migrações entre sistemas operacionais distintos como Windows para Linux e versões diferentes de SQL Server, a prática técnica padrão da Microsoft recomenda criar um novo AG na VM1 e interligá-los via Grupo de Disponibilidade Distribuído).",
    "link": "https://learn.microsoft.com/pt-br/sql/database-engine/availability-groups/windows/distributed-availability-groups",
    "dominio": "Planejar e configurar um ambiente de alta disponibilidade e recuperação de desastres (HA/DR)",
    "simulado": "dp-300-bloco01"
  },
  // Questao 59
  {
    "tipo": "dragdrop",
    "texto": "Você tem um Banco de Dados SQL do Azure chamado DB1.\nVocê precisa criar uma tabela particionada no DB1.\nQuais três objetos você deve criar em sequência?",
    "itens": [
      { "label": "Um esquema de partição (partition scheme)" },
      { "label": "Um índice alinhado (aligned index)" },
      { "label": "Um grupo de arquivos (filegroup)" },
      { "label": "Uma tabela" },
      { "label": "Uma função de partição (partition function)" }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Uma função de partição (partition function)"],
      "2": ["Um esquema de partição (partition scheme)"],
      "3": ["Uma tabela"]
    },
    "explicacao": "No Banco de Dados SQL do Azure, todas as partições são mapeadas para o grupo de arquivos PRIMARY (não é possível criar filegroups personalizados). A ordem obrigatória para criar uma tabela particionada é: primeiro criar a função de partição (definindo os limites dos intervalos), depois criar o esquema de partição (mapeando as partições da função para o filegroup PRIMARY) e, por fim, criar a tabela aplicando o esquema de partição.",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/partitions/create-partitioned-tables-and-indexes",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 60
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Azure que contém uma instância do SQL Server em Máquinas Virtuais do Azure chamada SQLVM1 e uma máquina virtual chamada Server1 que executa o Windows Server. Tanto a SQLVM1 quanto o Server1 estão ingressados em um domínio do Active Directory Domain Services (AD DS). O Server1 hospeda um compartilhamento de arquivos chamado Share1.\nVocê precisa garantir que uma etapa de trabalho (job step) do SQL Server Agent na SQLVM1 possa acessar os arquivos no Share1 usando o princípio de privilégio mínimo.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Atribuir o proxy à etapa do trabalho." },
      { "label": "Criar um logon (login)." },
      { "label": "Criar um usuário de banco de dados." },
      { "label": "Criar uma credencial (credential)." },
      { "label": "Criar um proxy." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Criar uma credencial (credential)."],
      "2": ["Criar um proxy."],
      "3": ["Atribuir o proxy à etapa do trabalho."]
    },
    "explicacao": "Para permitir que uma etapa de trabalho do SQL Server Agent acesse recursos externos (como um compartilhamento de rede) com privilégio mínimo sem conceder permissões elevadas à conta de serviço do Agent: primeiro cria-se uma credencial vinculada à conta de domínio com acesso ao Share1; depois cria-se um proxy do SQL Server Agent associado a essa credencial e ao subsistema necessário (como PowerShell ou CmdExec); por fim, configura-se a etapa do trabalho para executar usando esse proxy.",
    "link": "https://learn.microsoft.com/pt-br/sql/ssms/agent/create-a-sql-server-agent-proxy",
    "dominio": "Configurar e gerenciar a automação de tarefas",
    "simulado": "dp-300-bloco01"
  },
  // Questao 61
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure.\nVocê precisa implantar uma instância do SQL Server em Máquinas Virtuais do Azure atendendo aos seguintes requisitos:\n• Deve haver suporte para configuração personalizada de desempenho, como IOPS, capacidade e taxa de transferência (throughput).\n• Os custos devem ser minimizados.\nQual tipo de disco você deve incluir na solução?",
    "opcoes": [
      "SSD Premium v2",
      "SSD Premium",
      "SSD Padrão",
      "SSD Ultra (Ultra Disk)"
    ],
    "resposta": 0,
    "explicacao": "O SSD Premium v2 permite configurar de forma independente capacidade, IOPS e taxa de transferência (throughput) de acordo com a necessidade da carga de trabalho do SQL Server, entregando excelente relação custo-benefício (menor custo do que o Ultra Disk para a maioria dos cenários de banco de dados). O SSD Premium padrão acopla IOPS e throughput ao tamanho do disco.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/disks-types",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 62
  {
    "tipo": "multipla",
    "texto": "Você tem um datacenter local que contém um banco de dados do Microsoft SQL Server de 14 TB.\nVocê planeja criar uma Instância Gerenciada de SQL do Azure e migrar o banco de dados local para a nova instância.\nQuais três camadas de serviço/hardware dão suporte à Instância Gerenciada de SQL para esse tamanho de banco de dados? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Uso Geral Série Padrão (General Purpose Standard)",
      "Comercialmente Crítico Série Premium Otimizada para Memória (Business Critical Memory Optimized Premium)",
      "Uso Geral Série Premium (General Purpose Premium)",
      "Comercialmente Crítico Série Premium (Business Critical Premium)",
      "Comercialmente Crítico Série Padrão (Business Critical Standard)"
    ],
    "respostas": [0, 1, 2],
    "explicacao": "Na Instância Gerenciada de SQL do Azure, a camada Uso Geral (tanto na Série Padrão Gen5 quanto na Série Premium) oferece suporte a até 16 TB de armazenamento, comportando facilmente um banco de dados de 14 TB. Na camada Comercialmente Crítico, a Série Padrão Gen5 é limitada a 4 TB, enquanto a Série Premium Otimizada para Memória oferece suporte de até 16 TB para instâncias com contagem adequada de vCores.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/resource-limits",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 63
  {
    "tipo": "comboboxs",
    "texto": "Você precisa configurar o banco de dados db1 do Banco de Dados SQL do Azure para pausar automaticamente após uma hora de inatividade usando o portal do Azure.\nSelecione as configurações corretas que devem ser aplicadas na página Computação + armazenamento do db1.",
    "pares": [
      {
        "requisito": "Camada de computação (Compute tier):",
        "opcoes": [
          "Provisionada (Provisioned)",
          "Sem servidor (Serverless)",
          "Pool elástico"
        ],
        "resposta": 1
      },
      {
        "requisito": "Atraso de pausa automática (Auto-pause delay):",
        "opcoes": [
          "Desabilitado",
          "1 hora (60 minutos)",
          "24 horas"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A pausa automática está disponível exclusivamente na camada de computação sem servidor (Serverless) do Banco de Dados SQL do Azure. Após alternar o db1 para Serverless em Computação + armazenamento, deve-se habilitar a opção de pausa automática (Auto-pause) e definir o atraso de pausa automática (Auto-pause delay) para 1 hora.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/serverless-tier-overview",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 64
  {
    "tipo": "combobox",
    "texto": "Você precisa garantir que quaisquer aprimoramentos feitos no Otimizador de Consultas (Query Optimizer) por meio de patches estejam disponíveis para os bancos de dados db1 e db2 no servidor sql12345678.\nSelecione a cláusula que completa corretamente a instrução Transact-SQL a ser executada em cada banco de dados: ALTER DATABASE SCOPED CONFIGURATION <combobox>;",
    "opcoes": [
      "Escolha uma opção",
      "SET QUERY_OPTIMIZER_HOTFIXES = ON",
      "SET MAXDOP = 0",
      "SET LEGACY_CARDINALITY_ESTIMATION = ON",
      "SET PARAMETER_SNIFFING = OFF"
    ],
    "resposta": 1,
    "explicacao": "Por padrão, o SQL Server e o Banco de Dados SQL do Azure aplicam correções do otimizador de consultas apenas até o nível de compatibilidade do banco. Executar ALTER DATABASE SCOPED CONFIGURATION SET QUERY_OPTIMIZER_HOTFIXES = ON em db1 e db2 habilita todos os hotfixes recentes do Query Optimizer no nível de cada banco de dados.",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/statements/alter-database-scoped-configuration-transact-sql",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 65
  {
    "tipo": "dragdrop",
    "texto": "Você planeja criar um runbook de automação que criará usuários de banco de dados no db1 a partir de identidades do Microsoft Entra ID.\nVocê precisa configurar o servidor sql12345678 no portal do Azure para dar suporte à criação desses novos usuários de banco de dados.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Confirmar e selecionar o diretório correto do Microsoft Entra ID no portal do Azure." },
      { "label": "Navegar até o recurso do servidor SQL e selecionar Administrador do Microsoft Entra (Microsoft Entra admin) em Configurações." },
      { "label": "Definir um administrador do Microsoft Entra ID (e conceder permissão de leitura do diretório, se aplicável) e salvar." },
      { "label": "Desabilitar o firewall em nível de servidor." },
      { "label": "Habilitar a Transparent Data Encryption (TDE) com chave gerenciada pelo serviço." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Confirmar e selecionar o diretório correto do Microsoft Entra ID no portal do Azure."],
      "2": ["Navegar até o recurso do servidor SQL e selecionar Administrador do Microsoft Entra (Microsoft Entra admin) em Configurações."],
      "3": ["Definir um administrador do Microsoft Entra ID (e conceder permissão de leitura do diretório, se aplicável) e salvar."]
    },
    "explicacao": "Para permitir a autenticação e a criação de usuários do banco de dados a partir de identidades do Microsoft Entra ID em um servidor lógico ou Instância Gerenciada do SQL do Azure, é necessário primeiro garantir que o diretório correto do Microsoft Entra esteja ativo, abrir a folha Administrador do Microsoft Entra nas configurações do recurso SQL e configurar o administrador do Microsoft Entra ID (e conceder permissões de leitura do diretório no caso de Instância Gerenciada).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/authentication-aad-configure",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 66
  {
    "tipo": "combobox",
    "texto": "Você planeja realizar testes de desempenho no banco de dados db1 e precisa impedir que o db1 reverta automaticamente para o último bom plano de consulta conhecido.\nSelecione a opção que completa corretamente o comando Transact-SQL: ALTER DATABASE db1 SET AUTOMATIC_TUNING (<combobox>);",
    "opcoes": [
      "Escolha uma opção",
      "FORCE_LAST_GOOD_PLAN = OFF",
      "FORCE_LAST_GOOD_PLAN = ON",
      "CREATE_INDEX = OFF",
      "DROP_INDEX = OFF"
    ],
    "resposta": 1,
    "explicacao": "A opção de ajuste automático FORCE_LAST_GOOD_PLAN (correção automática de plano) identifica regressões de plano de execução e força automaticamente o último bom plano conhecido, vindo habilitada por padrão no Banco de Dados SQL do Azure. Para desativar esse comportamento durante testes de desempenho, deve-se executar ALTER DATABASE db1 SET AUTOMATIC_TUNING (FORCE_LAST_GOOD_PLAN = OFF).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/automatic-tuning-overview",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 67
  {
    "tipo": "combobox",
    "texto": "Você tem um aplicativo herdado escrito para o Microsoft SQL Server 2012. Esse aplicativo será o único a acessar o banco de dados db1.\nVocê precisa garantir que o db1 seja compatível com todos os recursos e sintaxes do SQL Server 2012.\nSelecione a configuração correta para completar o comando: ALTER DATABASE db1 SET COMPATIBILITY_LEVEL = <combobox>;",
    "opcoes": [
      "Escolha uma opção",
      "100 (SQL Server 2008)",
      "110 (SQL Server 2012)",
      "130 (SQL Server 2016)",
      "150 (SQL Server 2019)"
    ],
    "resposta": 2,
    "explicacao": "O nível de compatibilidade do banco de dados controla comportamentos de sintaxe e do otimizador de consultas associados a versões específicas do SQL Server. O nível de compatibilidade correspondente ao SQL Server 2012 é o 110, que pode ser definido tanto via T-SQL (ALTER DATABASE db1 SET COMPATIBILITY_LEVEL = 110) quanto pelas Propriedades > Opções do banco no SQL Server Management Studio (SSMS).",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/databases/view-or-change-the-compatibility-level-of-a-database",
    "dominio": "Monitorar, configurar e otimizar recursos de banco de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 68
  {
    "tipo": "comboboxs",
    "texto": "Você precisa adicionar um usuário do Microsoft Entra ID chamado User2-12345678 ao banco de dados db1 no Banco de Dados SQL do Azure. O usuário deve poder ler dados de todas as tabelas do db1 sem poder modificar os dados.\nSelecione as opções corretas para provisionar o usuário e suas permissões no db1.",
    "pares": [
      {
        "requisito": "Cláusula T-SQL para criar o usuário do Microsoft Entra ID no db1:",
        "opcoes": [
          "CREATE USER [User2-12345678] FROM EXTERNAL PROVIDER",
          "CREATE USER [User2-12345678] WITHOUT LOGIN",
          "CREATE USER [User2-12345678] WITH PASSWORD = '...'"
        ],
        "resposta": 0
      },
      {
        "requisito": "Função fixa de banco de dados para leitura em todas as tabelas sem permissão de gravação:",
        "opcoes": [
          "db_datawriter",
          "db_datareader",
          "db_owner"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No Banco de Dados SQL do Azure, usuários independentes baseados em identidades do Microsoft Entra ID são criados com a cláusula FROM EXTERNAL PROVIDER (conectado como administrador do Microsoft Entra). Para conceder acesso somente leitura a todas as tabelas do banco sem permitir modificações, adiciona-se o usuário à função fixa db_datareader (ALTER ROLE db_datareader ADD MEMBER [User2-12345678]).",
    "link": "https://learn.microsoft.com/pt-br/sql/relational-databases/security/authentication-access/create-a-database-user",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 69
  {
    "tipo": "comboboxs",
    "texto": "Você precisa configurar o banco de dados db1 do Banco de Dados SQL do Azure para dar suporte a um mínimo de 1 vCore, um máximo de 4 vCores e um tamanho máximo de banco de dados de até 45 GB.\nSelecione as opções corretas na folha Computação + armazenamento do db1 no portal do Azure.",
    "pares": [
      {
        "requisito": "Camada de computação:",
        "opcoes": [
          "Provisionada (Provisioned)",
          "Sem servidor (Serverless)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Intervalo de vCores (Mínimo / Máximo):",
        "opcoes": [
          "Min vCores: 1 | Max vCores: 4",
          "Min vCores: 0.5 | Max vCores: 2",
          "vCores fixos: 4"
        ],
        "resposta": 0
      },
      {
        "requisito": "Tamanho máximo de dados (Data max size):",
        "opcoes": [
          "32 GB",
          "45 GB",
          "100 GB"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A definição de um limite mínimo e máximo de vCores (1 vCore mínimo e 4 vCores máximo) é um recurso da camada de computação sem servidor (Serverless) no modelo de compra vCore do Banco de Dados SQL do Azure. Nessa mesma tela de configuração (Computação + armazenamento), ajusta-se o controle deslizante de Tamanho máximo de dados para 45 GB.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/service-tiers-sql-database-vcore",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 70
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — ADatum Corporation:\nA ADatum possui um datacenter local conectado à rede virtual Network1 (East US) via VPN Site-to-Site (S2S). Os servidores locais SVR1 e SVR2 (Windows Server 2016, SQL Server 2016 Enterprise) hospedam o grupo de disponibilidade Always On AG1 com os bancos DB1 e DB2, usados pelo aplicativo App1 em servidores híbridos.\nA ADatum planeja implantar uma Instância Gerenciada de SQL do Azure chamada Instance1 na Network1 e migrar DB1 e DB2 para a Instance1 minimizando o tempo de inatividade durante a migração, minimizando custos e esforço administrativo.\nQual serviço de migração e qual ponto de extremidade de destino você deve recomendar ao migrar os bancos de dados do SVR1 para a Instance1?",
    "pares": [
      {
        "requisito": "Serviço de migração:",
        "opcoes": [
          "Serviço de Reprodução de Logs (LRS)",
          "Link da Instância Gerenciada (Managed Instance link)",
          "SQL Data Sync"
        ],
        "resposta": 1
      },
      {
        "requisito": "Ponto de extremidade de destino:",
        "opcoes": [
          "Um ponto de extremidade privado (private endpoint)",
          "Um ponto de extremidade público (public endpoint)",
          "Um ponto de extremidade local da VNet (VNet-local endpoint)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Link da Instância Gerenciada (Managed Instance link) utiliza a tecnologia de grupos de disponibilidade distribuídos para replicar dados quase em tempo real do SQL Server 2016+ local para a Instância Gerenciada de SQL do Azure, oferecendo o menor tempo de inatividade possível na migração. Como o datacenter já possui conectividade VPN S2S diretamente para a Network1 onde a Instance1 reside, utiliza-se o ponto de extremidade local da VNet (VNet-local endpoint) sem custo adicional de pontos de extremidade privados nem exposição pública.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/managed-instance/managed-instance-link-feature-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 71
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — ADatum Corporation:\nA ADatum planeja migrar os bancos DB1 e DB2 (do servidor local SVR1) para a Instância Gerenciada de SQL do Azure chamada Instance1 na rede virtual Network1 (East US).\nRequisitos de disponibilidade e negócios:\n• Para DB1 e DB2, descarregar cargas de trabalho analíticas para uma réplica de banco de dados somente leitura na mesma região do Azure.\n• Minimizar custos sempre que possível, sem afetar outros requisitos, e minimizar o esforço administrativo.\nQual camada de serviço e qual método você deve recomendar para descarregar as cargas de trabalho analíticas dos bancos migrados do SVR1?",
    "pares": [
      {
        "requisito": "Camada de serviço:",
        "opcoes": [
          "Comercialmente Crítico (Business Critical)",
          "Uso Geral (General Purpose)",
          "Premium"
        ],
        "resposta": 0
      },
      {
        "requisito": "Método:",
        "opcoes": [
          "Um ouvinte somente leitura de grupo de failover",
          "Réplicas secundárias com replicação geográfica",
          "Expansão horizontal de leitura (Read scale-out)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Na Instância Gerenciada de SQL do Azure, a camada Comercialmente Crítico (Business Critical) inclui nativamente o recurso de expansão horizontal de leitura (Read scale-out) sem custo adicional, permitindo direcionar consultas analíticas somente leitura (usando ApplicationIntent=ReadOnly na cadeia de conexão) para uma das réplicas somente leitura internas na mesma região do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/read-scale-out",
    "dominio": "Planejar e configurar um ambiente de alta disponibilidade e recuperação de desastres (HA/DR)",
    "simulado": "dp-300-bloco01"
  },
  // Questao 72
  {
    "tipo": "comboboxs",
    "texto": "Você tem um banco de dados local do Microsoft SQL Server chamado DB1 e uma assinatura do Azure.\nVocê precisa migrar o DB1 para um serviço do SQL do Azure que atenda aos seguintes requisitos:\n• Proteja a confidencialidade de dados confidenciais contra malware e administradores de banco de dados não autorizados com altos privilégios.\n• Dê suporte à correspondência de padrões (pattern matching) para operações de banco de dados no lado do servidor.\n• Use uma tecnologia de criptografia baseada em hardware.\nQual serviço do SQL do Azure e qual serviço de atestado (attestation service) você deve incluir na solução?",
    "pares": [
      {
        "requisito": "Serviço do SQL do Azure:",
        "opcoes": [
          "Instância Gerenciada de SQL do Azure",
          "Banco de Dados SQL do Azure no modelo de compra DTU",
          "Banco de Dados SQL do Azure no modelo de compra vCore"
        ],
        "resposta": 2
      },
      {
        "requisito": "Serviço de atestado (Attestation service):",
        "opcoes": [
          "Serviço Guardião de Host (Host Guardian Service - HGS)",
          "Atestado do Microsoft Azure (Microsoft Azure Attestation)",
          "Sem atestado"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Os requisitos descrevem o recurso Always Encrypted com enclaves seguros baseados em hardware (Intel SGX na série DC), que protege dados confidenciais contra DBAs e malware ao mesmo tempo em que permite operações complexas como correspondência de padrões (LIKE) dentro do enclave seguro. No Azure, esse hardware confidencial está disponível no Banco de Dados SQL do Azure no modelo de compra vCore e utiliza o Atestado do Microsoft Azure (Microsoft Azure Attestation) para verificar a integridade do enclave.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/always-encrypted-enclaves-configure",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 73
  {
    "tipo": "dragdrop",
    "texto": "Você tem duas instâncias locais do Microsoft SQL Server chamadas SQL1 e SQL2 e uma assinatura do Azure.\nVocê precisa sincronizar um subconjunto de tabelas entre os bancos de dados hospedados no SQL1 e no SQL2 usando o SQL Data Sync.\nQuais cinco ações você deve executar em sequência?",
    "itens": [
      { "label": "Implantar um Banco de Dados SQL do Azure." },
      { "label": "Implantar uma Instância Gerenciada de SQL do Azure." },
      { "label": "Criar um grupo de sincronização (sync group)." },
      { "label": "Configurar o grupo de sincronização." },
      { "label": "Sincronizar a configuração do banco de dados de metadados." },
      { "label": "Instalar e configurar o aplicativo Client Sync Agent no SQL1 e no SQL2." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Implantar um Banco de Dados SQL do Azure."],
      "2": ["Criar um grupo de sincronização (sync group)."],
      "3": ["Configurar o grupo de sincronização."],
      "4": ["Instalar e configurar o aplicativo Client Sync Agent no SQL1 e no SQL2."],
      "5": ["Sincronizar a configuração do banco de dados de metadados."]
    },
    "explicacao": "O SQL Data Sync utiliza uma topologia hub-and-spoke onde o banco de dados hub deve ser obrigatoriamente um Banco de Dados SQL do Azure. A sequência correta é: implantar o Banco de Dados SQL do Azure (hub), criar o grupo de sincronização, configurar suas propriedades e bancos membros, instalar e configurar o Client Sync Agent nas instâncias locais SQL1 e SQL2 para conectividade com o hub e, por fim, sincronizar a configuração/esquema do banco de dados de metadados.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/sql-data-sync-data-sync-basics",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 74
  {
    "tipo": "unica",
    "texto": "Você tem uma instância local do Microsoft SQL Server 2022 que hospeda um banco de dados de produção de 60 TB chamado DB1.\nVocê planeja migrar o DB1 para o Azure e precisa recomendar uma solução de hospedagem.\nQual camada de serviço do Banco de Dados SQL do Azure você deve usar para hospedar o DB1?",
    "opcoes": [
      "Hiperescala (Hyperscale)",
      "Comercialmente Crítico (Business Critical)",
      "Uso Geral (General Purpose)"
    ],
    "resposta": 0,
    "explicacao": "A camada de serviço Hiperescala (Hyperscale) do Banco de Dados SQL do Azure suporta bancos de dados de até 100 TB (e superior em configurações atualizadas de até 128 TB), desacoplando armazenamento e computação com backups instantâneos baseados em instantâneos de arquivo. As camadas Uso Geral e Comercialmente Crítico têm limites de armazenamento muito inferiores (até 4 TB).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/service-tier-hyperscale",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 75
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure e planeja provisionar um único Banco de Dados SQL do Azure.\nVocê precisa garantir que o banco de dados dê suporte ao dimensionamento automático (autoscaling) de recursos de computação.\nQual camada de serviço você deve escolher?",
    "opcoes": [
      "Premium",
      "Uso Geral (General Purpose)",
      "Comercialmente Crítico (Business Critical)",
      "Padrão (Standard)"
    ],
    "resposta": 1,
    "explicacao": "O dimensionamento automático (autoscaling) de recursos de computação é fornecido pela camada de computação sem servidor (serverless), que está disponível na camada de serviço Uso Geral (General Purpose) (além de Hiperescala). As camadas DTU (Standard e Premium) e a camada Comercialmente Crítico não oferecem computação sem servidor com autoscaling automático de vCores.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/serverless-tier-overview",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 76
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implantar uma instância do SQL Server em Máquinas Virtuais Linux do Azure. A instância executará o Microsoft SQL Server 2022 e usará a extensão do Agente IaaS do SQL Server para Linux.\nQual sistema operacional Linux você deve implantar e qual benefício a extensão do Agente IaaS do SQL Server fornecerá?",
    "pares": [
      {
        "requisito": "Sistema operacional:",
        "opcoes": [
          "Red Hat Enterprise Linux (RHEL)",
          "SUSE Linux Enterprise Server (SLES)",
          "Ubuntu Linux"
        ],
        "resposta": 0
      },
      {
        "requisito": "Benefício:",
        "opcoes": [
          "Backup automático (Automatic backup)",
          "Aplicação automática de patches (Automatic patching)",
          "Registro de um recurso de máquina virtual SQL no Azure"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O Red Hat Enterprise Linux (RHEL) é uma das distribuições corporativas oficialmente suportadas para o SQL Server 2022 em Máquinas Virtuais do Azure com a extensão do Agente IaaS do SQL Server. A extensão permite gerenciar recursos integrados do SQL Server na VM diretamente pelo portal do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/virtual-machines/linux/sql-agent-extension-manually-register-single-vm",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 77
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma máquina virtual do Azure com capacidade de intermitência (burstable) chamada VM1 que hospeda uma instância do Microsoft SQL Server.\nVocê precisa anexar um Disco Ultra (Ultra Disk) do Azure à VM1 minimizando o tempo de inatividade na VM1.\nEm qual ordem você deve executar as ações?",
    "itens": [
      { "label": "Redimensionar a VM1." },
      { "label": "Definir Habilitar compatibilidade com Disco Ultra (Enable Ultra disk compatibility) como Sim." },
      { "label": "Parar e desalocar a VM1." },
      { "label": "Anexar o Disco Ultra." },
      { "label": "Iniciar a VM1." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Parar e desalocar a VM1."],
      "2": ["Redimensionar a VM1."],
      "3": ["Definir Habilitar compatibilidade com Disco Ultra (Enable Ultra disk compatibility) como Sim."],
      "4": ["Anexar o Disco Ultra."],
      "5": ["Iniciar a VM1."]
    },
    "explicacao": "VMs da série B (burstable) não oferecem suporte a Discos Ultra; portanto, é necessário migrar a VM1 para uma série compatível e habilitar o recurso enquanto ela está desalocada. A ordem correta é: parar e desalocar a VM1, redimensioná-la para um tamanho compatível, habilitar a compatibilidade com Disco Ultra, anexar o Disco Ultra e iniciar a VM1.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/disks-enable-ultra-ssd",
    "dominio": "Planejar e implementar recursos da plataforma de dados",
    "simulado": "dp-300-bloco01"
  },
  // Questao 78
  {
    "tipo": "multipla",
    "texto": "Você tem um novo Banco de Dados SQL do Azure que contém uma coluna armazenando informações confidenciais.\nVocê precisa rastrear cada vez que os valores dessa coluna forem retornados em uma consulta. As informações de rastreamento devem ser armazenadas por 365 dias a partir da data em que a consulta foi executada.\nQuais três ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Ativar a auditoria e gravar os logs de auditoria em uma conta de Armazenamento do Azure.",
      "Adicionar propriedades estendidas à coluna.",
      "Ativar a auditoria e gravar os logs de auditoria em um Hub de Eventos (Event Hub).",
      "Aplicar rótulos de confidencialidade chamados Altamente Confidencial (Highly Confidential) à coluna.",
      "Ativar o Microsoft Defender para SQL."
    ],
    "respostas": [0, 2, 3],
    "explicacao": "Ao aplicar rótulos de confidencialidade (Data Discovery & Classification) na coluna sensível, a Auditoria do SQL do Azure passa a registrar automaticamente o campo data_sensitivity_information nos logs sempre que dados daquela coluna forem retornados por consultas. A gravação dos logs em uma conta de Armazenamento do Azure permite configurar políticas de retenção de 365 dias (e a integração com Event Hubs permite encaminhamento para sistemas SIEM).",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/auditing-overview",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 79
  {
    "tipo": "unica",
    "texto": "Você tem uma máquina virtual do Azure chamada VM1 em uma rede virtual chamada VNet1. O tráfego de saída da VM1 para a internet está bloqueado.\nVocê tem um Banco de Dados SQL do Azure chamado SqlDb1 em um servidor lógico chamado SqlSrv1.\nVocê precisa implementar a conectividade entre a VM1 e o SqlDb1 para atender aos seguintes requisitos:\n• Garantir que todo o tráfego para o ponto de extremidade público do SqlSrv1 seja bloqueado.\n• Minimizar a possibilidade de a VM1 exfiltrar dados armazenados no SqlDb1.\nO que você deve criar na VNet1?",
    "opcoes": [
      "Um gateway de VPN",
      "Um ponto de extremidade de serviço (service endpoint)",
      "Um link privado (private link)",
      "Um gateway do ExpressRoute"
    ],
    "resposta": 2,
    "explicacao": "O Azure Private Link (com um ponto de extremidade privado na VNet1) mapeia a conectividade exclusivamente para o servidor lógico SqlSrv1 específico via endereço IP privado, permitindo desabilitar completamente o acesso ao ponto de extremidade público do SqlSrv1 e mitigando riscos de exfiltração de dados para outros servidores SQL do Azure (o que um ponto de extremidade de serviço isolado não impede sem políticas adicionais).",
    "link": "https://learn.microsoft.com/pt-br/azure/private-link/private-link-overview",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  },
  // Questao 80
  {
    "tipo": "dragdrop",
    "texto": "Você tem um novo Banco de Dados SQL do Azure chamado DB1 em um servidor SQL do Azure chamado AzSQL1.\nO único usuário criado até o momento é o administrador do servidor.\nVocê precisa criar um usuário de banco de dados independente (contained database user) no DB1 que usará o Microsoft Entra ID para autenticação.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Conectar-se ao DB1 usando a conta de administrador do Microsoft Entra ID." },
      { "label": "Criar um usuário usando a cláusula FROM EXTERNAL PROVIDER." },
      { "label": "Conectar-se ao DB1 usando a conta de administrador do servidor." },
      { "label": "Definir o Administrador do Microsoft Entra ID para o AzSQL1." },
      { "label": "No portal do Azure, atribuir a função Colaborador de BD SQL ao usuário." },
      { "label": "Criar um logon (login) no banco de dados master." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Definir o Administrador do Microsoft Entra ID para o AzSQL1."],
      "2": ["Conectar-se ao DB1 usando a conta de administrador do Microsoft Entra ID."],
      "3": ["Criar um usuário usando a cláusula FROM EXTERNAL PROVIDER."]
    },
    "explicacao": "No Banco de Dados SQL do Azure, a conta de administrador SQL local não pode criar usuários do Microsoft Entra ID. Primeiro é necessário configurar um Administrador do Microsoft Entra ID no servidor lógico AzSQL1; em seguida, conectar-se ao banco DB1 autenticando-se com essa conta do Microsoft Entra ID; e, por fim, executar CREATE USER [<identidade>] FROM EXTERNAL PROVIDER diretamente no DB1.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-sql/database/authentication-aad-configure",
    "dominio": "Implementar um ambiente seguro",
    "simulado": "dp-300-bloco01"
  }
];