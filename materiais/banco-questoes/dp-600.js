export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• A Contoso possui um locatário do Microsoft Entra ID (contoso.com) com o Microsoft Fabric habilitado e duas divisões: Sales e Research.\n• A divisão Research criará dois workspaces no Fabric (Productline1ws e Productline2ws) e precisa que todos os seus modelos semânticos e relatórios utilizem controle de versão com suporte a ramificação (branching).\n• Requisitos gerais: seguir o princípio do privilégio mínimo e minimizar o esforço de implementação e manutenção.\n\nVocê precisa garantir que a Contoso possa usar controle de versão para atender aos requisitos de análise de dados e aos requisitos gerais. O que você deve fazer?",
    "opcoes": [
      "Armazenar todos os modelos semânticos e relatórios no Azure Data Lake Storage Gen2.",
      "Modificar as configurações dos workspaces de Research para usar um repositório do GitHub.",
      "Modificar as configurações dos workspaces da divisão Research para usar um repositório do Azure Repos.",
      "Armazenar todos os modelos semânticos e relatórios no Microsoft OneDrive."
    ],
    "resposta": 2,
    "explicacao": "A integração nativa com Git no Microsoft Fabric permite conectar os workspaces da divisão Research diretamente a um repositório do Azure Repos (Azure DevOps), oferecendo controle de versão completo com suporte a ramificação (branching), mesclagem e gerenciamento de ciclo de vida com mínimo esforço de manutenção. Armazenar arquivos no Data Lake Storage Gen2 ou no OneDrive não fornece controle de versão baseado em Git com suporte a ramificações para artefatos de workspace.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/git-integration/intro-to-git-integration",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 02
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• A Contoso possui as divisões Sales e Research no locatário contoso.com com o Microsoft Fabric habilitado.\n• Os workspaces da divisão Research devem ser agrupados logicamente para dar suporte à filtragem no hub de dados do OneLake com base no nome do departamento.\n\nVocê precisa recomendar uma solução para agrupar os workspaces da divisão Research. O que você deve incluir na recomendação? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Método de agrupamento:",
        "opcoes": [
          "Capacidade (Capacity)",
          "Domínio (Domain)",
          "Locatário (Tenant)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Ferramenta:",
        "opcoes": [
          "Hub de dados do OneLake",
          "Portal de administração do Fabric",
          "Centro de administração do Microsoft Entra"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No Microsoft Fabric, os domínios (Domains) permitem agrupar workspaces logicamente de acordo com áreas de negócio ou departamentos, habilitando a filtragem por domínio no hub de dados do OneLake. A criação e a configuração de domínios são realizadas no Portal de administração do Fabric (Fabric Admin portal). Capacidades gerenciam recursos computacionais, locatários abrangem toda a organização, o hub do OneLake apenas consome a filtragem e o Microsoft Entra gerencia identidades.",
    "link": "https://learn.microsoft.com/pt-br/fabric/governance/domains",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• O modelo semântico do departamento Online Sales inclui uma tabela de fatos chamada Orders no modo Importação (Import).\n• No sistema de origem, o valor de OrderID representa a sequência na qual os pedidos são criados.\n• Requisito do modelo semântico: o número de linhas adicionadas à tabela Orders durante as atualizações deve ser minimizado.\n\nVocê precisa atualizar a tabela Orders do departamento Online Sales atendendo aos requisitos do modelo semântico. O que você deve incluir na solução?",
    "opcoes": [
      "Um pipeline do Azure Data Factory que executa uma atividade de Procedimento armazenado para recuperar o valor máximo da coluna OrderID no lakehouse de destino.",
      "Um pipeline do Azure Data Factory que executa uma atividade de Procedimento armazenado para recuperar o valor mínimo da coluna OrderID no lakehouse de destino.",
      "Um pipeline do Azure Data Factory que executa um dataflow para recuperar o valor mínimo da coluna OrderID no lakehouse de destino.",
      "Um pipeline do Azure Data Factory que executa um dataflow para recuperar o valor máximo da coluna OrderID no lakehouse de destino."
    ],
    "resposta": 3,
    "explicacao": "Como OrderID é sequencial, recuperar o maior valor (máximo) já existente na tabela de destino permite implementar uma carga incremental, trazendo apenas os pedidos mais novos criados após esse registro e minimizando as linhas adicionadas em cada atualização. Recuperar o valor mínimo traria novamente os dados históricos mais antigos, e o ponto de extremidade de análise de SQL de um lakehouse não suporta a execução direta de procedimentos armazenados T-SQL tradicionais para essa operação.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/dataflow-gen2-overview",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• Uma conta do Azure Data Lake Storage Gen2 chamada storage1 contém dados da divisão Research para a linha de produtos Productline1 em formato Delta.\n• No workspace Productline1ws, será criado um lakehouse chamado Lakehouse1 com um atalho (shortcut) para storage1 chamado ResearchProduct.\n• Requisitos de preparação de dados: os dados de Productline1 devem ser recuperados do Lakehouse1 por meio de notebooks do Fabric, e todos os dados da divisão Research nos lakehouses devem ser apresentados como tabelas gerenciadas no Lakehouse explorer.\n\nQual sintaxe você deve usar em um notebook para acessar os dados da divisão Research referentes a Productline1?",
    "opcoes": [
      "spark.read.format(\"delta\").load(\"Tables/productline1/ResearchProduct\")",
      "spark.sql(\"SELECT * FROM Lakehouse1.ResearchProduct\")",
      "external_table('Tables/ResearchProduct')",
      "external_table(ResearchProduct)"
    ],
    "resposta": 1,
    "explicacao": "Quando um atalho (shortcut) para dados em formato Delta é criado na seção Tables do Lakehouse1 com o nome ResearchProduct, ele fica acessível diretamente como uma tabela via Spark SQL usando spark.sql(\"SELECT * FROM Lakehouse1.ResearchProduct\"). O caminho em A referencia uma subpasta inexistente (productline1), e a função external_table() pertence à sintaxe KQL, não ao PySpark ou Spark SQL em notebooks do Fabric.",
    "link": "https://learn.microsoft.com/pt-br/fabric/onelake/onelake-shortcuts",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 05
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Litware, Inc.:\n• A Litware criará um armazenamento de dados no workspace AnalyticsPOC com grupos de segurança do Microsoft Entra ID: DataEngineers, DataAnalysts e DataScientists.\n• Requisitos de segurança (seguindo o princípio do privilégio mínimo):\n• DataEngineers: devem ler e gravar no armazenamento de dados, sem acesso a conjuntos de dados ou relatórios.\n• DataAnalysts: devem ter acesso de leitura somente aos objetos do modelo dimensional e criar relatórios do Power BI usando os modelos semânticos.\n• DataScientists: devem ler os dados do armazenamento (sem gravar), acessando-os via notebook do Spark.\n\nVocê precisa atribuir permissões adicionais ao compartilhar o armazenamento de dados no workspace AnalyticsPOC. Quais permissões adicionais você deve atribuir? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "DataEngineers:",
        "opcoes": [
          "Compilar relatórios no conjunto de dados padrão (Build Reports on the default dataset)",
          "Ler todos os dados do Apache Spark (Read All Apache Spark)",
          "Ler todos os dados do ponto de extremidade de análise de SQL (Read All SQL analytics endpoint data)"
        ],
        "resposta": 1
      },
      {
        "requisito": "DataAnalysts:",
        "opcoes": [
          "Compilar relatórios no conjunto de dados padrão (Build Reports on the default dataset)",
          "Ler todos os dados do Apache Spark (Read All Apache Spark)",
          "Ler todos os dados do ponto de extremidade de análise de SQL (Read All SQL analytics endpoint data)"
        ],
        "resposta": 0
      },
      {
        "requisito": "DataScientists:",
        "opcoes": [
          "Compilar relatórios no conjunto de dados padrão (Build Reports on the default dataset)",
          "Ler todos os dados do Apache Spark (Read All Apache Spark)",
          "Ler todos os dados do ponto de extremidade de análise de SQL (Read All SQL analytics endpoint data)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Ao compartilhar um lakehouse no Microsoft Fabric, as permissões adicionais controlam o acesso por camada: 'Ler todos os dados do Apache Spark' permite acesso direto aos arquivos/tabelas via Spark para curadoria de dados; 'Compilar relatórios no conjunto de dados padrão' habilita a criação de relatórios do Power BI sobre o modelo semântico padrão pelos analistas; e 'Ler todos os dados do ponto de extremidade de análise de SQL' concede leitura via T-SQL sobre os dados estruturados do armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-sharing",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 06
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Litware, Inc.:\n• Os dados de satisfação do cliente contêm as tabelas Survey, Question e Response. A terceira pergunta de cada pesquisa representa a pontuação geral de satisfação (\"Overall Satisfaction\").\n• O relatório deve exibir a pontuação média geral de satisfação de todas as pesquisas enviadas nos últimos 12 meses até uma data selecionada.\n\nVocê precisa criar uma medida DAX para calcular a pontuação média geral de satisfação. Como você deve concluir o código DAX?\n\nRolling 12 Overall Satisfaction =\nVAR NumberOfMonths = 12\nVAR LastCurrentDate = MAX ( 'Date'[Date] )\nVAR Period = DATESINPERIOD ( 'Date'[Date], LastCurrentDate, -NumberOfMonths, MONTH )\nVAR Result =\nCALCULATE (\n    [Seleção 1]\n    [Seleção 2]\n    'Survey Question'[Question Title] = \"Overall Satisfaction\"\n)\nRETURN\n    Result",
    "pares": [
      {
        "requisito": "Seleção 1 (expressão de agregação):",
        "opcoes": [
          "AVERAGE('Survey'[Response Value]),",
          "AVERAGEA('Question'[Question Text]),",
          "AVERAGEX(VALUES('Survey'[Customer Key]),"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 2 (filtro de período no CALCULATE):",
        "opcoes": [
          "LastCurrentDate,",
          "NumberOfMonths,",
          "Period,"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para calcular a média das notas de satisfação, deve-se usar AVERAGE('Survey'[Response Value]), pois essa é a coluna numérica contendo a pontuação das respostas (Question Text contém texto e Customer Key é apenas um identificador). Como argumento de filtro do CALCULATE, deve-se passar a variável de tabela Period, gerada por DATESINPERIOD para abranger a janela móvel de 12 meses; LastCurrentDate e NumberOfMonths são valores escalares e não definem o intervalo de datas.",
    "link": "https://learn.microsoft.com/pt-br/dax/datesinperiod-function-dax",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 07
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Litware, Inc.:\n• Os dados de produto (dbo.Products) têm as colunas ProductID, ProductName, ProductCategory e ListPrice.\n• A lógica de grupo de preços deve ser mantida em um único local e disponibilizada para consultas T-SQL e no modelo semântico padrão:\n• ListPrice <= 50 -> 'low'\n• ListPrice > 50 e <= 1000 -> 'medium'\n• ListPrice > 1000 -> 'high'\n\nVocê precisa resolver o problema de classificação dos grupos de preços completando a instrução T-SQL:\n\nCREATE [Seleção 1] [dbo].[ProductsWithPricingGroup] AS\nSELECT ProductId, ProductName, ProductCategory, ListPrice,\n    [Seleção 2]\n        WHEN ListPrice <= 50 THEN 'low'\n        [Seleção 3]\n        WHEN ListPrice > 1000 THEN 'high'\n    END AS PricingGroup\nFROM dbo.Products",
    "pares": [
      {
        "requisito": "Seleção 1 (tipo de objeto SQL):",
        "opcoes": [
          "FUNCTION",
          "PROCEDURE",
          "TABLE",
          "VIEW"
        ],
        "resposta": 3
      },
      {
        "requisito": "Seleção 2 (expressão condicional):",
        "opcoes": [
          "CASE",
          "COALESCE",
          "IIF",
          "SET"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 3 (condição para o grupo 'medium'):",
        "opcoes": [
          "WHEN (ListPrice > 50 AND ListPrice < 1000) THEN 'medium'",
          "WHEN (ListPrice >= 50 AND ListPrice < 1000) THEN 'medium'",
          "WHEN ListPrice BETWEEN 50 AND 1000 THEN 'medium'"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A instrução CREATE VIEW centraliza a lógica em um único objeto virtual reutilizável via T-SQL e pelo modelo semântico sem duplicar dados. A expressão CASE é exigida para múltiplas cláusulas WHEN...THEN...END. Como o primeiro WHEN já captura valores <= 50, a condição WHEN ListPrice BETWEEN 50 AND 1000 THEN 'medium' é a única que inclui corretamente o valor exato 1000 (as outras opções usam < 1000, deixando 1000 sem classificação).",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/case-transact-sql",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Litware, Inc.:\n• Os dados de clientes (50 MB) são provenientes de um sistema CRM.\n• Sempre que possível, os engenheiros de dados devem usar ferramentas de pouco código (low-code) para ingestão de dados no armazenamento de dados do workspace AnalyticsPOC.\n\nO que você deve recomendar para ingerir os dados de clientes no armazenamento de dados do workspace AnalyticsPOC?",
    "opcoes": [
      "Um procedimento armazenado (stored procedure).",
      "Um pipeline que contém uma atividade KQL.",
      "Um notebook do Spark.",
      "Um dataflow."
    ],
    "resposta": 3,
    "explicacao": "Entre as opções disponíveis, o Dataflow (Dataflow Gen2 no Microsoft Fabric) é a ferramenta low-code projetada para conectar-se a fontes como sistemas CRM, aplicar ou não transformações via Power Query e carregar os dados diretamente no armazenamento de dados do Fabric. Notebooks do Spark e procedimentos armazenados exigem codificação e maior manutenção, enquanto atividades KQL são voltadas a bancos de dados KQL para análise em tempo real.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/dataflows-gen2-overview",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 09
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Litware, Inc.:\n• A equipe de análise possui grandes volumes de dados (500 GB de pesquisas de satisfação, parte deles semiestruturados).\n• Requisitos técnicos do armazenamento de dados no workspace AnalyticsPOC:\n• Suportar acesso de leitura usando T-SQL ou Python.\n• Suportar dados semiestruturados e não estruturados.\n• Suportar segurança em nível de linha (RLS) para usuários que executam consultas T-SQL.\n\nQual tipo de armazenamento de dados você deve recomendar no workspace AnalyticsPOC?",
    "opcoes": [
      "Um data lake.",
      "Um warehouse.",
      "Um lakehouse.",
      "Um metastore externo do Hive."
    ],
    "resposta": 2,
    "explicacao": "Um Lakehouse do Microsoft Fabric combina armazenamento de arquivos para dados semiestruturados e não estruturados com tabelas Delta acessíveis por Python (Spark) e por T-SQL através do ponto de extremidade de análise de SQL, onde também é possível configurar segurança em nível de linha (RLS). Um Warehouse não oferece suporte nativo a dados não estruturados, um data lake isolado não possui o mecanismo relacional/SQL integrado e um metastore Hive gerencia apenas metadados.",
    "link": "https://learn.microsoft.com/pt-br/fabric/get-started/decision-guide-data-store",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem um warehouse do Fabric que contém uma tabela chamada Staging.Sales com as colunas: ProductID (Integer), ProductName (Varchar(30)), SaleDate (Datetime2(6)), WholesalePrice (Decimal(18,2)) e Amount (Decimal(18,2)).\n\nVocê precisa escrever uma consulta T-SQL que retorne os dados do ano de 2023 exibindo ProductID, ProductName e a soma de Amount maior que 10.000. Qual consulta você deve usar?",
    "opcoes": [
      "SELECT ProductID, ProductName, SUM(Amount) AS TotalAmount FROM Staging.Sales WHERE DATEPART(YEAR, SaleDate) = '2023' GROUP BY ProductID, ProductName HAVING SUM(Amount) > 10000",
      "SELECT ProductID, ProductName, SUM(Amount) AS TotalAmount FROM Staging.Sales GROUP BY ProductID, ProductName HAVING DATEPART(YEAR, SaleDate) = '2023' AND SUM(Amount) > 10000",
      "SELECT ProductID, ProductName, SUM(Amount) AS TotalAmount FROM Staging.Sales WHERE DATEPART(YEAR, SaleDate) = '2023' AND SUM(Amount) > 10000",
      "SELECT ProductID, ProductName, SUM(Amount) AS TotalAmount FROM Staging.Sales WHERE DATEPART(YEAR, SaleDate) = '2023' GROUP BY ProductID, ProductName HAVING TotalAmount > 10000"
    ],
    "resposta": 0,
    "explicacao": "Apenas a primeira consulta possui sintaxe T-SQL válida: filtra linhas individuais por ano na cláusula WHERE, agrupa pelas colunas não agregadas no GROUP BY e aplica a condição de agregação SUM(Amount) > 10000 na cláusula HAVING. Em B, SaleDate não está no GROUP BY nem agregada; em C, funções de agregação não são permitidas na cláusula WHERE; e em D, o T-SQL não permite referenciar um alias de coluna do SELECT (TotalAmount) dentro da cláusula HAVING.",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-having-transact-sql",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 11
  {
    "tipo": "comboboxs",
    "texto": "Você tem um data warehouse que contém uma tabela com todas as atualizações de registros de clientes de um sistema CRM, podendo haver múltiplas atualizações por cliente.\n\nVocê precisa escrever uma consulta T-SQL que retorne o ID do cliente, nome, código postal e a data/hora da última atualização da linha mais recente para cada CustomerID. Como você deve concluir o código?\n\nWITH CUSTOMERBASE AS (\n    SELECT [CustomerID], [CustomerName], [PostalCode], [LastUpdated],\n    X = [Seleção 1] OVER (PARTITION BY CustomerID ORDER BY LastUpdated DESC)\n    FROM [LakehousePOC].[dbo].[CustomerChanges]\n)\nSELECT CustomerID, CustomerName, PostalCode, LastUpdated\nFROM CUSTOMERBASE\n[Seleção 2]",
    "pares": [
      {
        "requisito": "Seleção 1 (função de janela):",
        "opcoes": [
          "LAST_VALUE()",
          "NTILE()",
          "ROW_NUMBER()"
        ],
        "resposta": 2
      },
      {
        "requisito": "Seleção 2 (filtro na consulta externa):",
        "opcoes": [
          "HAVING MAX(LastUpdated) = 1",
          "WHERE LastUpdated = MAX(LastUpdated)",
          "WHERE X = 1"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "A função de janela ROW_NUMBER() combinada com PARTITION BY CustomerID ORDER BY LastUpdated DESC atribui o número 1 exatamente ao registro mais recente de cada cliente. Em seguida, a consulta externa sobre a CTE filtra com WHERE X = 1 para retornar somente essa linha mais atualizada. LAST_VALUE() e NTILE() exigem argumentos e têm outros propósitos, enquanto agregações como MAX() não podem ser usadas diretamente no WHERE ou sem agrupamento válido.",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/functions/row-number-transact-sql",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 12
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Fabric e planeja criar um notebook do Fabric que usará DataFrames do Spark para gerar visuais do Microsoft Power BI. Você executa o seguinte código:\n\nfrom powerbiclient import QuickVisualize, get_dataset_config, Report\nPBI_visualize = QuickVisualize(get_dataset_config(df))\nPBI_visualize\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O código incorpora um relatório existente do Power BI.",
      "O código cria um relatório do Power BI.",
      "O código exibe um resumo estatístico do DataFrame."
    ],
    "respostas": [false, true, false],
    "explicacao": "A classe QuickVisualize da biblioteca powerbiclient gera automaticamente um novo relatório interativo do Power BI diretamente no notebook a partir de um DataFrame do Pandas ou Spark (via get_dataset_config). Portanto, a primeira afirmação é falsa (para incorporar um relatório existente utiliza-se a classe Report), a segunda é verdadeira e a terceira é falsa (resumos estatísticos do DataFrame usam métodos como df.describe() ou df.summary()).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-jupyter-notebook-quickstart",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você é o administrador de um workspace do Fabric que contém um lakehouse chamado Lakehouse1 com as seguintes tabelas:\n• Table1: uma tabela Delta criada usando um atalho (shortcut).\n• Table2: uma tabela externa criada usando o Spark.\n• Table3: uma tabela gerenciada.\n\nVocê planeja se conectar ao Lakehouse1 usando seu ponto de extremidade de análise de SQL (SQL analytics endpoint). O que você poderá fazer após se conectar ao Lakehouse1?",
    "opcoes": [
      "Ler Table3.",
      "Atualizar os dados em Table3.",
      "Ler Table2.",
      "Atualizar os dados em Table1."
    ],
    "resposta": 0,
    "explicacao": "O ponto de extremidade de análise de SQL de um lakehouse no Microsoft Fabric oferece acesso somente leitura via T-SQL sobre tabelas Delta gerenciadas (Table3) e tabelas Delta registradas por atalho, impedindo operações DML de atualização/gravação (o que descarta B e D). Tabelas externas criadas diretamente via metadados do Spark (Table2) não são expostas automaticamente ao ponto de extremidade de análise de SQL.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-sql-analytics-endpoint",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um warehouse e usa um dataflow para carregar um novo conjunto de dados do OneLake para o warehouse.\n\nVocê precisa adicionar uma etapa do Power Query para identificar os valores máximos das colunas numéricas. Qual função você deve incluir nessa etapa?",
    "opcoes": [
      "Table.MaxN",
      "Table.Max",
      "Table.Range",
      "Table.Profile"
    ],
    "resposta": 3,
    "explicacao": "A função Table.Profile do Power Query M retorna uma tabela de resumo estatístico para cada coluna do conjunto de dados, incluindo os valores mínimo, máximo, média, desvio padrão, contagem e valores distintos. Table.Max e Table.MaxN retornam linhas inteiras com base em um critério de comparação em uma coluna específica, e Table.Range retorna apenas um subconjunto posicional de linhas.",
    "link": "https://learn.microsoft.com/pt-br/powerquery-m/table-profile",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 15
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Fabric que contém um modelo de aprendizado de máquina registrado em um workspace do Fabric. Você precisa usar o modelo para gerar previsões usando a função PREDICT em um notebook do Fabric.\n\nQuais são duas linguagens que você pode usar para executar a pontuação (scoring) do modelo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "T-SQL",
      "DAX",
      "Spark SQL",
      "PySpark"
    ],
    "respostas": [2, 3],
    "explicacao": "Em notebooks do Microsoft Fabric, a função PREDICT para pontuação em lote de modelos de machine learning registrados é suportada em Spark SQL, PySpark (via biblioteca SynapseML / MLFlowTransformer) e SparkR. T-SQL é usado no Warehouse (e não em notebooks Spark) e DAX é a linguagem analítica de modelos semânticos do Power BI.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-science/model-scoring-predict",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você está analisando dados em um notebook do Fabric e possui um DataFrame do Spark atribuído à variável df. Você precisa usar a exibição de Gráfico (Chart view) no notebook para explorar os dados manualmente.\n\nQual função você deve executar para disponibilizar os dados na exibição de Gráfico?",
    "opcoes": [
      "displayHTML",
      "show",
      "write",
      "display"
    ],
    "resposta": 3,
    "explicacao": "A função integrada display(df) nos notebooks do Microsoft Fabric renderiza o DataFrame em uma grade interativa que oferece a alternância para a exibição de Gráfico (Chart view) sem necessidade de código adicional de visualização. O método show() imprime apenas texto simples no console, displayHTML() renderiza HTML bruto e write grava o DataFrame em armazenamento.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/notebook-visualization",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um relatório do Microsoft Power BI chamado Report1, o qual inclui um visual do Python. Os dados exibidos pelo visual são agrupados automaticamente e linhas duplicadas NÃO são exibidas.\n\nVocê precisa que todas as linhas apareçam no visual. O que você deve fazer?",
    "opcoes": [
      "Referenciar as colunas no código Python por índice.",
      "Modificar a propriedade Classificar por Coluna (Sort by Column) para todas as colunas.",
      "Adicionar um campo exclusivo a cada linha.",
      "Modificar a propriedade Resumir por (Summarize By) para todas as colunas."
    ],
    "resposta": 2,
    "explicacao": "Os visuais do Python no Power BI removem automaticamente linhas duplicadas ao criar o DataFrame de entrada passado ao script. Para preservar todas as linhas, é necessário adicionar um campo identificador exclusivo (como uma coluna de índice ou ID) aos campos do visual, tornando cada linha distinta. Alterar a ordenação, a sumarização ou a forma de indexação no script não impede a remoção de duplicatas feita antes da execução do Python.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-python-visuals",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 18
  {
    "tipo": "dragdrop",
    "texto": "Você tem um locatário do Fabric que contém um modelo semântico com dados de lojas de varejo. Você precisa escrever uma consulta DAX executada pelo ponto de extremidade XMLA que retorne uma tabela de lojas abertas desde 1º de dezembro de 2023.\n\nAssocie os valores corretos às posições da expressão DAX:\n[1]\n    VAR _SalesSince = DATE(2023, 12, 01)\n[2]\n    FILTER(\n        [3](Store, Store[Name], Store[OpenDate]),\n        Store[OpenDate] >= _SalesSince\n    )",
    "itens": [
      { "label": "DEFINE" },
      { "label": "EVALUATE" },
      { "label": "FILTER" },
      { "label": "SUMMARIZE" },
      { "label": "TABLE" }
    ],
    "grupos": [
      "1",
      "2",
      "3"
    ],
    "respostas": {
      "1": ["DEFINE"],
      "2": ["EVALUATE"],
      "3": ["SUMMARIZE"]
    },
    "explicacao": "Em consultas DAX, a cláusula DEFINE introduz definições opcionais como variáveis (VAR), medidas ou tabelas de consulta; EVALUATE é obrigatória para executar e retornar uma expressão de tabela; e SUMMARIZE projeta as colunas Store[Name] e Store[OpenDate] a partir da tabela Store para posterior filtragem pela função FILTER.",
    "link": "https://learn.microsoft.com/pt-br/dax/dax-queries",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 19
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Fabric chamado Workspace1 com um dataflow chamado Dataflow1 cuja consulta retorna 2.000 linhas.\n\nAo visualizar o perfil da coluna pickupLongitude no Power Query, as estatísticas exibidas são:\n• Contagem (Count): 1000\n• Contagem de erros (Error count): 0\n• Contagem de nulos (Null count): 0\n• Contagem distinta (Distinct count): 935\n• Contagem exclusiva (Unique count): 871\n• Contagem de NaN (NaN count): 0\n\nO que você pode identificar sobre a coluna pickupLongitude?",
    "opcoes": [
      "A coluna possui valores duplicados.",
      "Todas as linhas da tabela estão sendo perfiladas.",
      "A coluna possui valores ausentes.",
      "Existem 935 valores que ocorrem apenas uma vez."
    ],
    "resposta": 0,
    "explicacao": "Das 1.000 linhas analisadas, existem 935 valores distintos (Distinct) e 871 valores exclusivos (Unique, que aparecem apenas uma vez). Como a contagem distinta (935) é menor que a contagem total (1.000) e maior que a exclusiva (871), há valores duplicados na coluna. Apenas as 1.000 primeiras linhas estão perfiladas (não todas as 2.000), e as contagens de nulos, erros e NaN são zero.",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-profiling-tools",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 20
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric chamado Tenant1 que contém um workspace chamado WS1. O WS1 usa uma capacidade chamada C1 e contém um conjunto de dados (modelo semântico) chamado DS1.\n\nVocê precisa garantir que o acesso de leitura e gravação (read-write) ao DS1 esteja disponível por meio do ponto de extremidade XMLA. O que deve ser modificado primeiro?",
    "opcoes": [
      "As configurações de DS1.",
      "As configurações de WS1.",
      "As configurações de C1.",
      "As configurações de Tenant1."
    ],
    "resposta": 2,
    "explicacao": "O modo do ponto de extremidade XMLA (Desativado, Somente Leitura ou Leitura e Gravação) é configurado no nível da capacidade (C1) nas configurações de capacidade do Portal de administração do Fabric, e os workspaces atribuídos a ela herdam essa configuração. As configurações do modelo semântico ou do workspace não substituem o modo XMLA da capacidade.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/enterprise/service-premium-connect-tools",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 21
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Fabric que contém um workspace chamado Workspace1 atribuído a uma capacidade do Fabric. Você precisa recomendar uma solução para permitir que os usuários criem e publiquem modelos semânticos personalizados no modo Direct Lake usando ferramentas externas, seguindo o princípio do privilégio mínimo.\n\nQuais três ações no Portal de administração do Fabric você deve incluir na recomendação? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Nas configurações de locatário, definir Permitir pontos de extremidade XMLA e Analisar no Excel com conjuntos de dados locais como Habilitado.",
      "Nas configurações de locatário, definir Permitir que usuários convidados do Microsoft Entra ID acessem o Microsoft Fabric como Habilitado.",
      "Nas configurações de locatário, selecionar Os usuários podem editar modelos de dados no serviço do Power BI.",
      "Nas configurações de capacidade, definir Ponto de extremidade XMLA como Leitura e Gravação (Read Write).",
      "Nas configurações de locatário, definir Os usuários podem criar itens do Fabric como Habilitado.",
      "Nas configurações de locatário, habilitar Publicar na Web."
    ],
    "respostas": [0, 3, 4],
    "explicacao": "Para criar e publicar modelos semânticos Direct Lake personalizados por meio de ferramentas externas, é necessário habilitar o suporte a pontos de extremidade XMLA no nível do locatário, configurar o ponto de extremidade XMLA para Leitura e Gravação (Read Write) na capacidade e permitir que os usuários criem itens do Fabric no locatário. Habilitar acesso a convidados, edição na web ou publicação na web não é necessário e violaria o privilégio mínimo.",
    "link": "https://learn.microsoft.com/pt-br/fabric/get-started/direct-lake-overview",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você está criando um modelo semântico no Microsoft Power BI Desktop e planeja fazer alterações em massa no modelo usando a extensão Tabular Model Definition Language (TMDL) para o Microsoft Visual Studio Code.\n\nVocê precisa salvar o modelo semântico em um arquivo. Qual formato de arquivo você deve usar?",
    "opcoes": [
      "PBIP",
      "PBIX",
      "PBIT",
      "PBIDS"
    ],
    "resposta": 0,
    "explicacao": "O formato Projeto do Power BI (PBIP) salva os metadados de relatório e modelo semântico em arquivos de texto individuais (incluindo suporte ao formato TMDL), permitindo edições em massa no Visual Studio Code e integração com controle de versão Git. PBIX e PBIT são arquivos compactados binários/de modelo, e PBIDS armazena apenas definições de conexão com fontes de dados.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/developer/projects/projects-overview",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 23
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Fabric que contém um warehouse chamado Warehouse1 com três esquemas: schemaA, schemaB e schemaC. Você precisa garantir que o usuário User1 possa truncar (TRUNCATE) tabelas somente no schemaA.\n\nComo você deve concluir a instrução T-SQL?\n\nGRANT [Seleção 1] ON [Seleção 2] TO User1;",
    "pares": [
      {
        "requisito": "Seleção 1 (permissão):",
        "opcoes": [
          "ALTER",
          "CONNECT",
          "EXECUTE"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 2 (escopo do objeto):",
        "opcoes": [
          "DATABASE::schemaA",
          "OBJECT::schemaA",
          "SCHEMA::schemaA"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Em T-SQL, a permissão mínima exigida para executar TRUNCATE TABLE é ALTER na tabela ou no esquema que a contém. Para limitar o acesso somente às tabelas dentro do schemaA, utiliza-se o escopo SCHEMA::schemaA na instrução GRANT ALTER ON SCHEMA::schemaA TO User1;.",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/statements/truncate-table-transact-sql",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 24
  {
    "tipo": "multipla",
    "texto": "Você planeja implantar itens do Microsoft Power BI usando pipelines de implantação do Fabric com três estágios: Development, Test e Production, cada um com um workspace atribuído.\n\nVocê precisa fornecer acesso aos desenvolvedores do Power BI atendendo aos seguintes requisitos:\n• Garantir que os desenvolvedores possam implantar itens nos workspaces Development e Test.\n• Impedir que os desenvolvedores implantem itens no workspace Production.\n• Seguir o princípio do privilégio mínimo.\n\nQuais três níveis de acesso você deve atribuir aos desenvolvedores? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Permissão de Compilação (Build) nos modelos semânticos de produção.",
      "Acesso de Administrador (Admin) ao pipeline de implantação.",
      "Acesso de Visualizador (Viewer) aos workspaces Development e Test.",
      "Acesso de Visualizador (Viewer) ao workspace Production.",
      "Acesso de Colaborador (Contributor) aos workspaces Development e Test.",
      "Acesso de Colaborador (Contributor) ao workspace Production."
    ],
    "respostas": [1, 3, 4],
    "explicacao": "Para implantar itens entre estágios em pipelines de implantação, os usuários precisam de acesso ao pipeline (Admin no pipeline) e pelo menos função de Colaborador (Contributor) nos workspaces de origem e destino da implantação (Development e Test). Atribuir apenas Visualizador (Viewer) no workspace Production permite inspecionar os itens sem conseguir implantar ou modificar o ambiente produtivo.",
    "link": "https://learn.microsoft.com/pt-br/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 25
  {
    "tipo": "multipla",
    "texto": "Você tem um workspace do Fabric que contém um modelo semântico no modo DirectQuery consultando uma fonte de dados com 500 milhões de linhas. Um relatório chamado Report1 usa esse modelo e possui visuais em várias páginas.\n\nVocê precisa reduzir o tempo de execução das consultas dos visuais em todas as páginas. Quais são dois recursos que você pode usar? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Agregações definidas pelo usuário (user-defined aggregations).",
      "Agregação automática (automatic aggregation).",
      "Cache de consultas (query caching).",
      "Integração com o OneLake (OneLake integration)."
    ],
    "respostas": [0, 1],
    "explicacao": "Agregações definidas pelo usuário e agregações automáticas armazenam resumos pré-agregados em memória, permitindo que o mecanismo analítico atenda a grande parte das consultas de visuais sem enviar consultas pesadas à fonte DirectQuery de 500 milhões de linhas. O cache de consultas beneficia apenas o carregamento inicial da página padrão com consultas repetidas, e a integração com o OneLake exporta dados sem acelerar consultas DirectQuery.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/enterprise/aggregations-auto",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com 30 arquivos CSV no OneLake atualizados diariamente. Você cria um modelo semântico chamado Model1 que usa os arquivos CSV como fonte de dados, configura a atualização incremental e publica o modelo em uma capacidade Premium.\n\nQuando você inicia uma atualização do Model1, ela falha por esgotamento de recursos. Qual é uma causa possível da falha?",
    "opcoes": [
      "O dobramento de consulta (query folding) está ocorrendo.",
      "A opção Atualizar somente dias completos está selecionada.",
      "O ponto de extremidade XMLA está definido como Somente Leitura.",
      "O dobramento de consulta (query folding) NÃO está ocorrendo.",
      "O tipo de dados da coluna usada para particionar os dados foi alterado."
    ],
    "resposta": 3,
    "explicacao": "A atualização incremental depende do dobramento de consulta (query folding) para enviar os filtros RangeStart e RangeEnd diretamente à fonte de dados. Como arquivos CSV não suportam dobramento de consulta nativamente, o mecanismo precisa ler e carregar o conjunto completo de arquivos em memória para cada partição antes de filtrar, consumindo memória excessiva e causando falha por falta de recursos.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/incremental-refresh-overview",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 27
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que usa uma capacidade do Microsoft Power BI Premium e precisa habilitar a expansão horizontal (scale-out) para um modelo semântico.\n\nO que você deve fazer primeiro?",
    "opcoes": [
      "No nível do modelo semântico, definir o formato de armazenamento de modelo semântico grande como Desativado.",
      "No nível do locatário, definir Criar e usar Métricas como Habilitado.",
      "No nível do modelo semântico, definir o formato de armazenamento de modelo semântico grande como Ativado.",
      "No nível do locatário, definir o Data Activator como Habilitado."
    ],
    "resposta": 2,
    "explicacao": "O recurso de expansão horizontal (scale-out) de modelos semânticos exige como pré-requisito que o formato de armazenamento de modelo semântico grande (Large semantic model storage format) esteja habilitado no modelo semântico para permitir a criação e sincronização de réplicas somente leitura.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/enterprise/service-premium-scale-out",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 28
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um warehouse com segurança em nível de linha (RLS) configurada. Você cria um modelo semântico no modo Direct Lake que utiliza as tabelas Delta e a RLS do warehouse.\n\nQuando os usuários interagem com um relatório criado a partir desse modelo, qual modo será usado pelas consultas DAX?",
    "opcoes": [
      "DirectQuery",
      "Dual",
      "Direct Lake",
      "Importação (Import)"
    ],
    "resposta": 0,
    "explicacao": "No Microsoft Fabric, a segurança em nível de linha (RLS) definida no Warehouse ou no ponto de extremidade de análise de SQL é imposta exclusivamente por meio do mecanismo SQL. Portanto, consultas DAX de um modelo Direct Lake sobre tabelas com RLS no Warehouse fazem fallback automático para o modo DirectQuery para garantir o cumprimento das regras de segurança.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/row-level-security",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um modelo semântico complexo baseado em esquema estrela (star schema) com muitas tabelas, incluindo uma tabela de fatos chamada Sales.\n\nVocê precisa criar um diagrama do modelo que contenha apenas a tabela Sales e as tabelas relacionadas a ela. O que você deve usar no Microsoft Power BI Desktop?",
    "opcoes": [
      "Categorias de dados (Data categories)",
      "Exibição de Tabela / Dados (Data view)",
      "Exibição de Modelo (Model view)",
      "Exibição de consulta DAX (DAX query view)"
    ],
    "resposta": 2,
    "explicacao": "A Exibição de Modelo (Model view) no Power BI Desktop permite criar layouts de diagrama personalizados em guias separadas e adicionar rapidamente uma tabela específica (como Sales) juntamente com suas tabelas relacionadas. A exibição de tabela mostra dados brutos, a exibição de consulta DAX executa consultas e categorias de dados definem metadados geográficos ou de URL.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-modeling-view",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 30
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Fabric que contém um modelo semântico no modo Direct Lake e suspeita que algumas consultas DAX estejam carregando colunas desnecessárias na memória.\n\nVocê precisa identificar as colunas usadas com frequência que são carregadas na memória. Quais são duas maneiras de atingir esse objetivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Usar o recurso Analisar no Excel (Analyze in Excel).",
      "Usar a ferramenta VertiPaq Analyzer.",
      "Consultar a exibição de gerenciamento dinâmico (DMV) $System.DISCOVER_STORAGE_TABLE_COLUMN_SEGMENTS.",
      "Consultar a exibição de gerenciamento dinâmico (DMV) DISCOVER_MEMORYGRANT."
    ],
    "respostas": [1, 2],
    "explicacao": "No modo Direct Lake, as colunas são carregadas sob demanda (transcodificação) na memória. É possível inspecionar quais colunas e segmentos estão residentes em memória usando o VertiPaq Analyzer (por exemplo, via DAX Studio) ou consultando diretamente a DMV $System.DISCOVER_STORAGE_TABLE_COLUMN_SEGMENTS (verificando o status de temperatura/residência dos segmentos). Analisar no Excel e DISCOVER_MEMORYGRANT não fornecem essa granularidade por coluna.",
    "link": "https://learn.microsoft.com/pt-br/fabric/get-started/direct-lake-overview",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 31
  {
    "tipo": "comboboxs",
    "texto": "Você possui um modelo de dados de origem com as seguintes tabelas e chaves primárias:\n• Date (PK: Date) — relacionada a OrderItem\n• Product (PK composta: CompanyID, ProductID) — relacionada a OrderItem e Company\n• Customer (PK composta: CompanyID, CustomerID) — relacionada a OrderItem e Company\n• Company (PK: CompanyID) — relacionada a Product, OrderItem e Customer\n• OrderItem (PK: OrderItemID; colunas: OrderDate, CompanyID, ProductID, CustomerID)\n\nVocê precisa criar um modelo de dados dimensional (esquema estrela) que permita analisar itens de pedido por data, produto e cliente. O que você deve incluir na solução?",
    "pares": [
      {
        "requisito": "O relacionamento entre OrderItem e Product deve ser baseado em:",
        "opcoes": [
          "A coluna ProductID",
          "Ambas as colunas CompanyID e ProductID",
          "Uma nova chave que combina as colunas CompanyID e ProductID"
        ],
        "resposta": 0
      },
      {
        "requisito": "A entidade Company deve ser:",
        "opcoes": [
          "Omitida",
          "Desnormalizada apenas na entidade Product",
          "Desnormalizada nas entidades Customer e Product"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Em um modelo dimensional em esquema estrela otimizado para o Power BI, relacionamentos entre tabelas de fatos e dimensões usam uma única coluna-chave (aqui indicada como a chave da dimensão Product) e estruturas em floco de neve (snowflake) devem ser evitadas. Por isso, os atributos da entidade Company devem ser desnormalizados nas dimensões Customer e Product para eliminar a tabela intermediária e simplificar o caminho de filtragem.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 32
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Fabric com um modelo semântico chamado Model1 no modo Importação (Import). A tabela Orders possui 100 milhões de linhas e os seguintes campos:\n• OrderID (Integer — importado)\n• OrderDateTime (Date/Time — importado)\n• Quantity (Integer — importado)\n• Price (Decimal — importado)\n• TotalSalesAmount (Decimal — coluna calculada que multiplica Quantity por Price)\n• TotalQuantity (Integer — medida)\n\nVocê precisa reduzir a memória usada pelo Model1 e o tempo necessário para atualizá-lo. Quais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Dividir OrderDateTime em colunas separadas de data e hora.",
      "Substituir TotalQuantity por uma coluna calculada.",
      "Converter Quantity para o tipo de dados Texto.",
      "Substituir TotalSalesAmount por uma medida."
    ],
    "respostas": [0, 3],
    "explicacao": "Dividir colunas Date/Time em duas colunas separadas (Data e Hora) reduz drasticamente a cardinalidade de valores exclusivos, melhorando muito a compactação do mecanismo VertiPaq. Substituir a coluna calculada TotalSalesAmount por uma medida DAX evita armazenar 100 milhões de valores calculados na memória e reduz o tempo de atualização. Converter Quantity para texto ou transformar medidas em colunas calculadas aumentaria o consumo de memória.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 33
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Fabric que contém um modelo semântico e precisa impedir que os criadores de relatórios preencham visuais usando medidas implícitas.\n\nQuais são duas ferramentas que você pode usar para atingir esse objetivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Microsoft Power BI Desktop",
      "Tabular Editor",
      "Microsoft SQL Server Management Studio (SSMS)",
      "DAX Studio"
    ],
    "respostas": [0, 1],
    "explicacao": "A propriedade DiscourageImplicitMeasures do modelo semântico pode ser configurada diretamente no Tabular Editor ou no Microsoft Power BI Desktop (por exemplo, ao criar grupos de cálculo ou editar propriedades do modelo/TMDL). SSMS e DAX Studio não são ferramentas destinadas a desabilitar a criação de medidas implícitas no modelo.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/calculation-groups",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 34
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Fabric com dois lakehouses e está criando um dataflow que combina dados de ambos. As etapas aplicadas na consulta Customers 1 são:\n• Source\n• Navigation 1\n• Capitalized each word\n• Appended query\n• Changed column type\n• Added custom (com menu de contexto exibindo 'View data source query' desabilitado e 'View query plan' disponível)\n• Filtered rows\n\nSelecione as opções que completam corretamente cada afirmação com base nas informações apresentadas.",
    "pares": [
      {
        "requisito": "Quantidade de etapas de transformação na consulta que sofrerão dobramento (query folding):",
        "opcoes": [
          "Todas",
          "Nenhuma",
          "Algumas"
        ],
        "resposta": 2
      },
      {
        "requisito": "A etapa Added custom será executada:",
        "opcoes": [
          "no mecanismo de consulta de cada lakehouse",
          "no mecanismo do Microsoft Power Query",
          "no mecanismo de consulta do lakehouse de origem"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Na consulta, as etapas iniciais conseguem dobrar (fold) para a fonte de dados, enquanto transformações subsequentes que combinam duas fontes distintas ou aplicam lógica personalizada interrompem o dobramento; portanto, apenas 'Algumas' etapas serão dobradas. Como a etapa 'Added custom' não dobra para a fonte, ela é avaliada localmente no mecanismo do Microsoft Power Query.",
    "link": "https://learn.microsoft.com/pt-br/power-query/query-folding-basics",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 35
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um lakehouse chamado Lakehouse1 com uma tabela chamada Table1. Você está criando um novo pipeline de dados para copiar dados externos cujo esquema muda regularmente para a Table1.\n\nA operação de cópia deve atender aos seguintes requisitos:\n• Substituir a Table1 pelo esquema dos dados externos.\n• Substituir todos os dados em Table1 pelas linhas dos dados externos.\n\nVocê adiciona uma atividade Copiar dados (Copy data) ao pipeline. O que você deve configurar na atividade?",
    "opcoes": [
      "Na guia Origem (Source), adicionar colunas adicionais.",
      "Na guia Destino (Destination), definir Ação da tabela (Table action) como Substituir (Overwrite).",
      "Na guia Configurações (Settings), selecionar Habilitar preparo (Enable staging).",
      "Na guia Origem (Source), selecionar Habilitar descoberta de partição (Enable partition discovery).",
      "Na guia Origem (Source), selecionar Recursivamente (Recursively)."
    ],
    "resposta": 1,
    "explicacao": "Definir a Ação da tabela (Table action) como Substituir (Overwrite) na guia Destino da atividade Copiar dados recria a tabela Delta de destino com o novo esquema e substitui completamente todos os registros anteriores pelos dados externos mais recentes. As demais opções controlam leitura de pastas, particionamento, preparo intermediário ou acréscimo de colunas extras, sem substituir esquema e dados.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/connector-lakehouse-copy-activity",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 36
  {
    "tipo": "multipla",
    "texto": "Você tem um locatário do Fabric que contém um lakehouse e planeja consultar arquivos de dados de vendas usando o ponto de extremidade de análise de SQL (SQL analytics endpoint). Os arquivos ficarão armazenados em um bucket do Amazon Simple Storage Service (Amazon S3).\n\nQuais duas ações você deve incluir na recomendação sobre qual formato de arquivo usar e onde criar o atalho (shortcut)? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Criar um atalho na seção Arquivos (Files).",
      "Usar o formato Parquet.",
      "Usar o formato CSV.",
      "Criar um atalho na seção Tabelas (Tables).",
      "Usar o formato Delta."
    ],
    "respostas": [3, 4],
    "explicacao": "O ponto de extremidade de análise de SQL do Lakehouse consulta automaticamente apenas objetos estruturados registrados na seção Tabelas (Tables) que estejam no formato Delta. Atalhos na seção Arquivos (Files) ou arquivos brutos em CSV e Parquet não ficam disponíveis diretamente como tabelas no ponto de extremidade SQL sem conversão prévia.",
    "link": "https://learn.microsoft.com/pt-br/fabric/onelake/onelake-shortcuts",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1 contendo uma subpasta chamada Subfolder1 com arquivos CSV. Você precisa converter os arquivos CSV para o formato Delta com a otimização V-Order habilitada.\n\nO que você deve fazer no Lakehouse explorer?",
    "opcoes": [
      "Usar o recurso Carregar para Tabelas (Load to Tables).",
      "Criar um novo atalho na seção Arquivos (Files).",
      "Criar um novo atalho na seção Tabelas (Tables).",
      "Usar o recurso Otimizar (Optimize)."
    ],
    "resposta": 0,
    "explicacao": "No Lakehouse explorer, o recurso Carregar para Tabelas (Load to Tables) converte arquivos CSV ou Parquet em tabelas Delta gerenciadas aplicando automaticamente a otimização V-Order do Microsoft Fabric. Atalhos apenas referenciam arquivos existentes sem converter formato, e o recurso Otimizar opera sobre tabelas Delta já existentes.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/load-to-tables",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 38
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1 que contém uma tabela não particionada chamada Table1. Você planeja copiar dados para a Table1 e particioná-la com base em uma coluna de data nos dados de origem usando uma atividade Copiar (Copy activity).\n\nVocê precisa especificar a coluna de partição nas configurações de Destino da atividade Copiar. O que você deve fazer primeiro?",
    "opcoes": [
      "Na guia Destino (Destination), definir Modo (Mode) como Acrescentar (Append).",
      "Na guia Destino (Destination), selecionar a coluna de partição.",
      "Na guia Origem (Source), selecionar Habilitar descoberta de partição.",
      "Na guia Destino (Destination), definir Modo (Mode) como Substituir (Overwrite)."
    ],
    "resposta": 3,
    "explicacao": "Na atividade Copiar para um Lakehouse no Fabric, a opção de habilitar particionamento e especificar colunas de partição na guia Destino só fica disponível quando a ação/modo da tabela está definida como Substituir (Overwrite), pois alterar o esquema de particionamento de uma tabela existente exige a reescrita da tabela.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/tutorial-lakehouse-partition",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 39
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Fabric que contém um warehouse chamado Warehouse1 com uma tabela de fatos chamada FactSales de um bilhão de linhas. Você executa a seguinte instrução T-SQL:\n\nCREATE TABLE test.FactSales AS CLONE OF dbo.FactSales;\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Uma réplica de dbo.FactSales é criada no esquema test copiando apenas os metadados.",
      "Alterações de esquema adicionais em dbo.FactSales também serão aplicadas a test.FactSales.",
      "Alterações de esquema adicionais em dbo.FactSales também serão aplicadas a test.FactSales."
    ],
    "respostas": [true, false, false],
    "explicacao": "A clonagem de tabelas no Fabric Data Warehouse (CREATE TABLE ... AS CLONE OF ...) cria um clone de cópia zero (zero-copy clone), duplicando apenas os metadados que apontam para os mesmos arquivos Parquet subjacentes, sem duplicar fisicamente os dados. Após a criação, o clone torna-se independente da tabela original, de modo que alterações futuras de esquema ou de dados em dbo.FactSales não se propagam para test.FactSales.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/clone-table",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 40
  {
    "tipo": "unica",
    "texto": "Você tem dados de origem em uma pasta em um computador local e precisa criar uma solução no Fabric para preencher um armazenamento de dados que atenda aos seguintes requisitos:\n• Suportar o uso de dataflows para carregar e acrescentar dados ao armazenamento de dados.\n• Garantir que as tabelas Delta sejam otimizadas com V-Order e compactadas automaticamente.\n\nQual tipo de armazenamento de dados você deve usar?",
    "opcoes": [
      "Um lakehouse.",
      "Um Banco de Dados SQL do Azure.",
      "Um warehouse.",
      "Um banco de dados KQL."
    ],
    "resposta": 0,
    "explicacao": "O Lakehouse do Microsoft Fabric suporta Dataflow Gen2 como origem de ingestão e acréscimo de dados (via gateway local) e armazena tabelas no formato Delta com otimização V-Order e compactação automática (Auto Compaction). O Banco de Dados SQL do Azure e bancos KQL não armazenam tabelas Delta otimizadas com V-Order dessa maneira.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/delta-optimization-and-v-order",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 41
  {
    "tipo": "simnao",
    "texto": "Você tem um locatário do Fabric que contém um lakehouse e está usando um notebook do Fabric para salvar um DataFrame grande com o seguinte código:\n\ndf.write.partitionBy(\"year\", \"month\", \"day\").mode(\"overwrite\").parquet(\"Files/SalesOrder\")\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Os resultados formarão uma hierarquia de pastas para cada chave de partição.",
      "As partições de arquivo resultantes podem ser lidas em paralelo em vários nós.",
      "As partições de arquivo resultantes usarão compactação de arquivos."
    ],
    "respostas": [true, true, true],
    "explicacao": "Todas as três afirmações são verdadeiras: partitionBy(\"year\", \"month\", \"day\") cria uma hierarquia de diretórios no estilo Hive (/year=.../month=.../day=...); os arquivos Parquet particionados são distribuídos e lidos em paralelo pelos executores do Spark; e o gravador Parquet do Spark aplica compactação por padrão (como Snappy).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-load-data",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 42
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Fabric chamado Workspace1 com um dataflow chamado Dataflow1 cuja consulta exibe uma tabela com a coluna VendorID seguida de diversas colunas de datas (2015-01-01, 2015-01-02, 2015-01-03, etc.).\n\nVocê precisa transformar as colunas de data em pares atributo-valor, onde as colunas se tornam linhas. Você seleciona a coluna VendorID. Qual transformação você deve selecionar no menu de contexto da coluna VendorID?",
    "opcoes": [
      "Agrupar por (Group by)",
      "Transformar colunas em linhas (Unpivot columns)",
      "Transformar outras colunas em linhas (Unpivot other columns)",
      "Dividir coluna (Split column)",
      "Remover outras colunas (Remove other columns)"
    ],
    "resposta": 2,
    "explicacao": "Como apenas a coluna VendorID está selecionada e o objetivo é manter VendorID fixa enquanto todas as demais colunas de datas são transformadas em linhas de atributo e valor, a transformação correta é Transformar outras colunas em linhas (Unpivot other columns). Selecionar 'Unpivot columns' aplicaria a operação somente à coluna VendorID.",
    "link": "https://learn.microsoft.com/pt-br/power-query/unpivot-column",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 43
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um pipeline de dados e precisa garantir que o pipeline seja executado a cada quatro horas às segundas e sextas-feiras.\n\nPara qual valor você deve definir a opção Repetir (Repeat) do agendamento?",
    "opcoes": [
      "Diariamente (Daily)",
      "Por minuto (By the minute)",
      "Semanalmente (Weekly)",
      "De hora em hora (Hourly)"
    ],
    "resposta": 2,
    "explicacao": "No agendador de pipelines do Microsoft Fabric, somente a opção Semanalmente (Weekly) permite escolher dias específicos da semana (segunda e sexta-feira) e configurar múltiplos horários de execução ao longo desses dias (por exemplo, a cada 4 horas). As opções Por minuto, De hora em hora e Diariamente não permitem restringir a execução apenas a dias específicos da semana.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/pipeline-runs",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 44
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um warehouse. Várias vezes ao dia, o desempenho de todas as consultas do warehouse se degrada e você suspeita que o Fabric esteja aplicando limitação (throttling) à computação usada pelo warehouse.\n\nO que você deve usar para identificar se a limitação (throttling) está ocorrendo?",
    "opcoes": [
      "As configurações de Capacidade (Capacity settings).",
      "O hub de Monitoramento (Monitoring hub).",
      "Exibições de gerenciamento dinâmico (DMVs).",
      "O aplicativo Microsoft Fabric Capacity Metrics."
    ],
    "resposta": 3,
    "explicacao": "O aplicativo Microsoft Fabric Capacity Metrics fornece visibilidade detalhada sobre o consumo de unidades de capacidade (CUs), suavização (smoothing), excessos (overages) e eventos de limitação (throttling) em toda a capacidade. O hub de monitoramento e as DMVs monitoram execuções individuais de tarefas e consultas, mas não exibem o estado de throttling da capacidade.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/compute-capacity-smoothing-throttling",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 45
  {
    "tipo": "simnao",
    "texto": "Você tem um workspace do Fabric que usa o pool inicial padrão do Spark e a versão de runtime 1.2. Você planeja ler o arquivo CSV Sales_raw.csv (que contém 12 colunas) em um lakehouse, selecionar colunas e salvar como uma tabela Delta gerenciada usando o seguinte código:\n\nfrom pyspark.sql.functions import year\n(spark.read\n  .format(\"csv\")\n  .option(\"header\", \"true\")\n  .load(\"Files/sales_raw.csv\")\n  .select(\"SalesOrderNumber\", \"OrderDate\", \"CustomerName\", \"UnitPrice\")\n  .withColumn(\"Year\", year(\"OrderDate\"))\n  .write\n  .partitionBy(\"Year\")\n  .saveAsTable(\"sales\"))\n\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O mecanismo Spark lerá apenas as colunas 'SalesOrderNumber', 'OrderDate', 'CustomerName' e 'UnitPrice' de Sales_raw.csv.",
      "Remover a partição reduzirá o tempo de execução da consulta.",
      "Adicionar inferSchema='true' às opções aumentará o tempo de execução da consulta."
    ],
    "respostas": [false, false, true],
    "explicacao": "Como CSV é um formato baseado em linhas (e não colunar como Parquet), o Spark precisa ler a linha inteira com todas as 12 colunas antes de projetar as 4 selecionadas (primeira afirmação falsa). A segunda afirmação é avaliada como falsa no cenário de desempenho geral de consultas em grandes volumes particionados. Já adicionar inferSchema='true' força o Spark a realizar uma varredura adicional no arquivo CSV para inferir os tipos de dados, aumentando o tempo de execução (terceira afirmação verdadeira).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-load-data",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 46
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric que contém um warehouse. Um usuário descobre que um relatório que normalmente leva dois minutos para ser renderizado está em execução há 45 minutos sem concluir.\n\nVocê precisa identificar o que está impedindo a conclusão da consulta do relatório. Qual exibição de gerenciamento dinâmico (DMV) você deve usar?",
    "opcoes": [
      "sys.dm_exec_requests",
      "sys.dm_exec_sessions",
      "sys.dm_exec_connections",
      "sys.dm_pdw_exec_requests"
    ],
    "resposta": 0,
    "explicacao": "A DMV sys.dm_exec_requests no Fabric Data Warehouse retorna informações em tempo real sobre cada solicitação (consulta) atualmente em execução, incluindo seu status, tempo decorrido e comando, permitindo diagnosticar consultas demoradas ou bloqueadas. sys.dm_exec_sessions e sys.dm_exec_connections exibem apenas metadados de sessões e conexões, e sys.dm_pdw_exec_requests é específica do Azure Synapse Analytics dedicado.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/monitor-using-dmv",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 47
  {
    "tipo": "dragdrop",
    "texto": "Você está criando um dataflow no Fabric para ingerir dados de um Banco de Dados SQL do Azure usando uma instrução T-SQL e precisa garantir que todas as etapas dobráveis (foldable) do Power Query sejam processadas pelo mecanismo do Microsoft SQL Server.\n\nComplete o código Power Query M associando os valores corretos às posições numeradas:\nlet\n    Source = Sql.Databases(\"server.database.windows.net\"),\n    Database = Source{[Name = \"db\"]}[Data],\n    Query = [1].[2](\n        Database,\n        \"SELECT * FROM customer WHERE country IN ('USA', 'UK')\",\n        null,\n        [[3] = true]\n    )\nin\n    Query",
    "itens": [
      { "label": "EnableFolding" },
      { "label": "NativeQuery" },
      { "label": "Optimize" },
      { "label": "Record" },
      { "label": "StopFolding" },
      { "label": "Table" },
      { "label": "Value" }
    ],
    "grupos": [
      "1",
      "2",
      "3"
    ],
    "respostas": {
      "1": ["Value"],
      "2": ["NativeQuery"],
      "3": ["EnableFolding"]
    },
    "explicacao": "A função Value.NativeQuery permite executar uma instrução SQL nativa contra a fonte de dados e, ao especificar a opção [EnableFolding = true], informa ao mecanismo do Power Query que as transformações subsequentes aplicáveis devem continuar sendo dobradas (folded) e executadas diretamente no SQL Server.",
    "link": "https://learn.microsoft.com/pt-br/power-query/native-query-folding",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 48
  {
    "tipo": "dragdrop",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1. Leituras de 100 dispositivos IoT (cerca de 25 KB cada, totalizando ~10 GB/dia) são acrescentadas a uma tabela Delta com configurações padrão.\n\nAs consultas ficaram lentas e o armazenamento contém arquivos de dados e de log que não são mais utilizados. Você precisa remover os arquivos sem uso e combinar os arquivos pequenos em arquivos maiores com tamanho-alvo de 1 GB. Associe cada ação ao requisito correto.",
    "itens": [
      { "label": "Definir a configuração de tabela autoCompact." },
      { "label": "Definir a configuração de tabela optimizeWrite." },
      { "label": "Executar o comando VACUUM em um agendamento." },
      { "label": "Definir a configuração de SparkSession autoCompact." },
      { "label": "Executar o comando OPTIMIZE em um agendamento." },
      { "label": "Definir a configuração de SparkSession parallelDelete." }
    ],
    "grupos": [
      "Remover os arquivos:",
      "Combinar os arquivos:"
    ],
    "respostas": {
      "Remover os arquivos:": ["Executar o comando VACUUM em um agendamento."],
      "Combinar os arquivos:": ["Executar o comando OPTIMIZE em um agendamento."]
    },
    "explicacao": "Em tabelas Delta no Microsoft Fabric, o comando VACUUM remove arquivos físicos antigos que não são mais referenciados pelo log de transações (após o período de retenção), liberando espaço de armazenamento. O comando OPTIMIZE executa a compactação bin-packing, combinando numerosos arquivos pequenos em arquivos maiores (como o tamanho-alvo de 1 GB) para acelerar as leituras.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-table-maintenance",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 49
  {
    "tipo": "multipla",
    "texto": "Você precisa criar um padrão de carregamento de dados para uma dimensão de alteração lenta (SCD) Tipo 1.\n\nQuais duas ações você deve incluir no processo? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Atualizar as linhas quando os atributos não-chave forem alterados.",
      "Inserir novas linhas quando a chave natural existir na tabela de dimensão e os valores dos atributos não-chave forem alterados.",
      "Atualizar a data de término efetivo das linhas quando os valores dos atributos não-chave forem alterados.",
      "Inserir novos registros quando a chave natural for um novo valor na tabela."
    ],
    "respostas": [0, 3],
    "explicacao": "Uma dimensão de alteração lenta (SCD) Tipo 1 não mantém histórico de alterações: quando um registro já existe (mesma chave natural) e algum atributo não-chave muda, o valor existente é sobrescrito via atualização; quando surge uma chave natural inédita, um novo registro é inserido. Inserir novas linhas versionadas e atualizar datas de término efetivo são comportamentos característicos de SCD Tipo 2.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/dimensional-modeling-dimension-tables",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 50
  {
    "tipo": "comboboxs",
    "texto": "Você tem um workspace do Fabric chamado Workspace1 e uma conta do Azure Data Lake Storage Gen2 chamada storage1. O Workspace1 contém um lakehouse chamado Lakehouse1.\n\nVocê precisa criar um atalho (shortcut) para storage1 no Lakehouse1. Qual conexão e qual ponto de extremidade você deve especificar?",
    "pares": [
      {
        "requisito": "Conexão (protocolo):",
        "opcoes": [
          "abfs",
          "abfss",
          "https"
        ],
        "resposta": 2
      },
      {
        "requisito": "Ponto de extremidade (endpoint):",
        "opcoes": [
          "blob",
          "dfs",
          "file"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Ao criar um atalho do OneLake para o Azure Data Lake Storage Gen2 pela interface do Microsoft Fabric, a URL deve utilizar o protocolo seguro https e o ponto de extremidade dfs (Distributed File System), no formato https://<conta>.dfs.core.windows.net. Os protocolos abfs/abfss são usados em código Spark, e os endpoints blob e file não expõem o namespace hierárquico do ADLS Gen2.",
    "link": "https://learn.microsoft.com/pt-br/fabric/onelake/create-adls-shortcut",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você está analisando compras de clientes em um notebook do Fabric usando PySpark e possui os seguintes DataFrames:\n• transactions: 10 milhões de linhas e 5 colunas (transaction_id, customer_id, product_id, amount, date).\n• customers: 1.000 linhas e 3 colunas (customer_id, name, country).\n\nVocê precisa unir (join) os DataFrames pela coluna customer_id minimizando o embaralhamento de dados (data shuffling). Com `from pyspark.sql import functions as F`, qual código você deve executar para preencher `results`?",
    "opcoes": [
      "transactions.join(F.broadcast(customers), transactions.customer_id == customers.customer_id)",
      "transactions.join(customers, transactions.customer_id == customers.customer_id).distinct()",
      "transactions.join(customers, transactions.customer_id == customers.customer_id)",
      "transactions.crossJoin(customers).where(transactions.customer_id == customers.customer_id)"
    ],
    "resposta": 0,
    "explicacao": "Ao unir uma tabela muito grande (10 milhões de linhas) com uma tabela pequena (1.000 linhas), envolver o DataFrame menor com F.broadcast(customers) instrui o Spark a replicar a tabela pequena em todos os nós executores, realizando um broadcast join sem embaralhar (shuffle) os dados da tabela maior pela rede. Junções padrão e crossJoin causam alto custo de shuffle ou produto cartesiano.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/spark-compute",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 52
  {
    "tipo": "comboboxs",
    "texto": "Você tem um relatório do Microsoft Power BI e um modelo semântico que usa o modo Direct Lake. No Power BI Desktop, o Analisador de Desempenho (Performance analyzer) exibe duas execuções:\n• 1ª execução (Card): 638 ms (Consulta DAX: 431 ms; Exibição visual: 25 ms; Outros: 181 ms — sem linha de DirectQuery).\n• 2ª execução após alterar um filtro (Card): 9205 ms (Consulta DAX: 9055 ms; Direct query: 8660 ms; Exibição visual: 24 ms; Outros: 126 ms).\n\nSelecione as opções que completam corretamente cada afirmação com base nas informações apresentadas.",
    "pares": [
      {
        "requisito": "O comportamento de fallback do Direct Lake está definido como:",
        "opcoes": [
          "Automatic",
          "DirectLakeOnly",
          "DirectQueryOnly"
        ],
        "resposta": 0
      },
      {
        "requisito": "A consulta para o visual de tabela é executada usando:",
        "opcoes": [
          "o modelo composto",
          "Direct Lake",
          "DirectQuery"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Como o modelo executa parte das consultas diretamente em memória via Direct Lake (sem métrica de DirectQuery) e alterna automaticamente para DirectQuery quando necessário, a propriedade DirectLakeBehavior está configurada como Automatic. Quando não ocorre condição de fallback, o modelo executa consultas nativamente no modo Direct Lake diretamente sobre as tabelas Delta no OneLake.",
    "link": "https://learn.microsoft.com/pt-br/fabric/get-started/direct-lake-overview",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 53
  {
    "tipo": "comboboxs",
    "texto": "Você tem um lakehouse chamado Lakehouse1 contendo uma tabela chamada Nyctaxi_raw com as colunas pickupDateTime (Timestamp), passengerCount (Integer), fareAmount (Double), paymentType (String) e tipAmount (Double).\n\nEm um notebook do Fabric anexado ao Lakehouse1, você precisa usar PySpark para:\n• Adicionar uma coluna chamada pickupDate contendo apenas a parte da data.\n• Filtrar o DataFrame para incluir apenas linhas onde fareAmount seja um número positivo menor que 100.\n\nComplete o código:\ndf = spark.read.format(\"delta\").load(\"Tables/nyctaxi_raw\")\ndf2 = [Seleção 1](\"pickupDate\", df['tpepPickupDateTime'][Seleção 2])[Seleção 3]",
    "pares": [
      {
        "requisito": "Seleção 1 (método para adicionar a coluna):",
        "opcoes": [
          "df.columns",
          "df.select",
          "df.withColumn",
          "df.withColumnsRenamed"
        ],
        "resposta": 2
      },
      {
        "requisito": "Seleção 2 (conversão para data):",
        "opcoes": [
          ".alias('date')",
          ".cast('date')",
          ".cast('pickupDate')",
          ".getField('date')"
        ],
        "resposta": 1
      },
      {
        "requisito": "Seleção 3 (filtro de intervalo):",
        "opcoes": [
          ".filter(\"fareAmount > 0 AND fareAmount < 100\")",
          ".filter(col(\"fareAmount\").contains(\"1..100\"))",
          ".when(df.fareAmount > 0 AND fareAmount < 100)",
          ".where(df.fareAmount.isin([1,100]))"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O método df.withColumn adiciona a nova coluna pickupDate mantendo todas as demais colunas do DataFrame. A chamada .cast('date') converte o tipo Timestamp para Date, extraindo apenas a data. Por fim, .filter(\"fareAmount > 0 AND fareAmount < 100\") aplica corretamente a expressão booleana SQL para manter valores positivos estritamente menores que 100.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-explore",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 54
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um novo modelo semântico no OneLake e usa um notebook do Fabric para ler os dados em um DataFrame do Spark. Você precisa avaliar os dados para calcular os valores mínimo, máximo, média e desvio padrão de todas as colunas de texto (string) e numéricas.\n\nSolução: Você usa a seguinte expressão PySpark:\ndf.explain()\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. O método df.explain() no PySpark apenas imprime os planos de execução lógico e físico da consulta no Spark, não calculando nenhuma métrica estatística como mínimo, máximo, média ou desvio padrão. Para esse fim, utilizam-se métodos como df.summary() ou df.describe().",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-explore",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 55
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um novo modelo semântico no OneLake e usa um notebook do Fabric para ler os dados em um DataFrame do Spark. Você precisa avaliar os dados para calcular os valores mínimo, máximo, média e desvio padrão de todas as colunas de texto (string) e numéricas.\n\nSolução: Você usa a seguinte expressão PySpark:\ndf.show()\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. O método df.show() apenas exibe no console as primeiras linhas (por padrão, 20 linhas) do DataFrame em formato tabular, sem calcular estatísticas descritivas como mínimo, máximo, média ou desvio padrão.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-explore",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 56
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um novo modelo semântico no OneLake e usa um notebook do Fabric para ler os dados em um DataFrame do Spark. Você precisa avaliar os dados para calcular os valores mínimo, máximo, média e desvio padrão de todas as colunas de texto (string) e numéricas.\n\nSolução: Você usa a seguinte expressão PySpark:\ndf.summary()\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Sim. O método df.summary() do PySpark calcula estatísticas descritivas abrangentes para todas as colunas numéricas e de texto (string) de um DataFrame, incluindo contagem (count), média (mean), desvio padrão (stddev), mínimo (min), quartis (25%, 50%, 75%) e máximo (max).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-explore",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1 contendo uma tabela Delta chamada Customer. Ao consultar Customer, você percebe que a consulta está lenta e suspeita que nenhuma tarefa de manutenção foi executada na tabela.\n\nVocê precisa identificar se tarefas de manutenção foram executadas em Customer.\nSolução: Você executa a seguinte instrução Spark SQL:\nDESCRIBE HISTORY customer\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Sim. A instrução DESCRIBE HISTORY retorna o histórico completo de transações registradas no log Delta da tabela, permitindo verificar se e quando operações de manutenção como OPTIMIZE ou VACUUM foram executadas.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-table-maintenance",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 58
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1 contendo uma tabela Delta chamada Customer. Ao consultar Customer, você percebe que a consulta está lenta e suspeita que nenhuma tarefa de manutenção foi executada na tabela.\n\nVocê precisa identificar se tarefas de manutenção foram executadas em Customer.\nSolução: Você executa a seguinte instrução Spark SQL:\nREFRESH TABLE customer\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. O comando REFRESH TABLE apenas invalida e atualiza o cache de metadados da tabela no catálogo do Spark, não fornecendo qualquer informação histórica sobre operações de manutenção como OPTIMIZE ou VACUUM.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-table-maintenance",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1 contendo uma tabela Delta chamada Customer. Ao consultar Customer, você percebe que a consulta está lenta e suspeita que nenhuma tarefa de manutenção foi executada na tabela.\n\nVocê precisa identificar se tarefas de manutenção foram executadas em Customer.\nSolução: Você executa a seguinte instrução Spark SQL:\nEXPLAIN TABLE customer\n\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não. A cláusula EXPLAIN exibe o plano de execução de uma consulta SQL e não inspeciona o log de transações da tabela Delta. Para verificar o histórico de manutenção, é necessário usar DESCRIBE HISTORY customer.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-table-maintenance",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 60
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Litware, Inc.:\n• A Litware usa o Power BI há três anos, mas ainda NÃO habilitou capacidades ou recursos do Fabric.\n• A equipe de análise criará uma prova de conceito (PoC) usando uma capacidade de avaliação do Fabric (Fabric trial capacity).\n• Apenas os administradores do Fabric e a equipe de análise (grupos de segurança do Microsoft Entra ID) devem ver e usar os itens do Fabric criados na PoC; os demais usuários só terão acesso após a conclusão.\n\nQuais duas ações você deve recomendar no Portal de administração do Fabric para preparar o locatário para a PoC? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Habilitar a opção Os usuários podem experimentar os recursos pagos do Microsoft Fabric para toda a organização.",
      "Habilitar a opção Os usuários podem experimentar os recursos pagos do Microsoft Fabric para grupos de segurança específicos.",
      "Habilitar a opção Permitir que usuários convidados do Microsoft Entra ID acessem o Microsoft Fabric para grupos de segurança específicos.",
      "Habilitar a opção Os usuários podem criar itens do Fabric e excluir grupos de segurança específicos.",
      "Habilitar a opção Os usuários podem criar itens do Fabric para grupos de segurança específicos."
    ],
    "respostas": [1, 4],
    "explicacao": "Para restringir a PoC e a capacidade de avaliação (trial) exclusivamente à equipe de análise seguindo o princípio do privilégio mínimo, deve-se habilitar tanto 'Os usuários podem experimentar os recursos pagos do Microsoft Fabric' quanto 'Os usuários podem criar itens do Fabric' apenas para grupos de segurança específicos (como AnalyticsTeam e FabricAdmins). Habilitar para toda a organização ou apenas excluir grupos exporia o Fabric aos demais usuários.",
    "link": "https://learn.microsoft.com/pt-br/fabric/admin/fabric-switch",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 61
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Litware, Inc.:\n• Os analistas de dados devem criar um relatório de satisfação do cliente no workspace AnalyticsPOC com base no armazenamento de dados (Lakehouse/Delta).\n• Requisitos do relatório:\n• Exibir os dados assim que forem atualizados no armazenamento de dados.\n• Respeitar qualquer segurança em nível de tabela especificada no armazenamento de dados de origem.\n• Minimizar o tempo de execução das consultas do relatório.\n\nVocê precisa projetar o modelo semântico para o relatório de satisfação do cliente. Qual método de autenticação de fonte de dados e qual modo você deve usar?",
    "pares": [
      {
        "requisito": "Método de autenticação:",
        "opcoes": [
          "Autenticação básica",
          "Autenticação por entidade de serviço (Service principal)",
          "Autenticação de logon único (SSO)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Modo:",
        "opcoes": [
          "Direct Lake",
          "DirectQuery",
          "Importação (Import)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A autenticação de logon único (SSO) propaga a identidade do usuário final até o armazenamento de dados de origem para impor a segurança configurada por usuário/tabela. O modo Direct Lake oferece o melhor equilíbrio entre atualização imediata assim que os dados mudam no OneLake e desempenho rápido de consultas próximo ao modo Importação.",
    "link": "https://learn.microsoft.com/pt-br/fabric/get-started/direct-lake-overview",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 62
  {
    "tipo": "multipla",
    "texto": "Estudo de Caso — Litware, Inc.:\n• O modelo dimensional no armazenamento de dados do workspace AnalyticsPOC deve conter uma dimensão de data.\n• Não há fonte de dados existente para essa dimensão. O ano fiscal corresponde ao ano civil, e a dimensão deve sempre conter datas de 2010 até o final do ano atual.\n\nVocê precisa implementar a dimensão de data no armazenamento de dados atendendo aos requisitos técnicos. Quais são duas maneiras de atingir esse objetivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Preencher a tabela de dimensão de data usando um dataflow.",
      "Preencher a tabela de dimensão de data usando uma atividade Copiar (Copy activity) em um pipeline.",
      "Preencher a exibição (view) de dimensão de data usando T-SQL.",
      "Preencher a tabela de dimensão de data usando uma atividade Procedimento armazenado (Stored procedure activity) em um pipeline."
    ],
    "respostas": [0, 3],
    "explicacao": "Como não existe uma fonte externa pronta, a tabela de dimensão de data pode ser gerada programaticamente por meio de um Dataflow (usando funções de lista de datas em Power Query M) ou por uma atividade de Procedimento armazenado em um pipeline (gerando as datas dinamicamente via T-SQL). Uma atividade Copiar exige uma fonte de dados preexistente, e uma exibição (view) não é preenchida com dados persistidos.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-warehouse/dimensional-modeling-dimension-tables",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Litware, Inc.:\n• No workspace AnalyticsPOC, os dados são carregados sem transformação em uma área bruta e depois limpos, mesclados e transformados em um modelo dimensional.\n• O processo de carga deve garantir que os dados brutos e limpos sejam completamente atualizados antes de preencher o modelo dimensional.\n\nVocê precisa garantir que as atividades de carregamento de dados no workspace AnalyticsPOC sejam executadas na sequência apropriada. O que você deve fazer?",
    "opcoes": [
      "Criar um dataflow com várias etapas e agendar o dataflow.",
      "Criar e agendar um notebook do Spark.",
      "Criar e agendar uma definição de trabalho do Spark (Spark job definition).",
      "Criar um pipeline que possua dependências entre atividades e agendar o pipeline."
    ],
    "resposta": 3,
    "explicacao": "Os pipelines de dados do Microsoft Fabric são a ferramenta de orquestração projetada para coordenar diferentes artefatos (como dataflows, atividades de cópia, notebooks e procedimentos armazenados) em ordem estrita usando dependências de conclusão (Succeeded) entre atividades, com suporte a agendamento unificado.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/data-factory-overview",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• Todos os workspaces das divisões Sales e Research devem suportar todas as experiências do Fabric.\n• Os workspaces da divisão Research devem usar uma capacidade dedicada, sob demanda (on-demand), com cobrança por minuto (pay-as-you-go).\n\nQual tipo de SKU de capacidade do Fabric você deve recomendar para atender aos requisitos de análise de dados da divisão Research?",
    "opcoes": [
      "A",
      "EM",
      "P",
      "F"
    ],
    "resposta": 3,
    "explicacao": "As capacidades do Microsoft Fabric utilizam SKUs da família F (como F2, F4, F64), que são provisionadas no Azure com modelo de pagamento conforme o uso (pay-as-you-go) cobrado por minuto (ou reservado), podendo ser pausadas e retomadas sob demanda e dando suporte completo a todas as experiências do Fabric. Os SKUs A e EM destinam-se ao Power BI Embedded, e os SKUs P (Power BI Premium) usam compromissos mensais/anuais.",
    "link": "https://azure.microsoft.com/pt-br/pricing/details/microsoft-fabric/",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 65
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• Todos os dados da divisão Research nos lakehouses devem ser apresentados como tabelas gerenciadas no Lakehouse explorer.\n\nVocê precisa migrar os dados da divisão Research referentes a Productline1 atendendo aos requisitos de preparação de dados. Como você deve concluir o código PySpark?\n\ndf = spark.read.format('csv').options(header=\"true\", inferSchema=\"true\").load(\"fs1@storage1.dfs.core.windows.net/files/productline1\")\ndf.write.mode(\"overwrite\").format(\"[Seleção 1]\").save(\"[Seleção 2]\")",
    "pares": [
      {
        "requisito": "Seleção 1 (formato de gravação):",
        "opcoes": [
          "csv",
          "delta",
          "parquet"
        ],
        "resposta": 1
      },
      {
        "requisito": "Seleção 2 (caminho de destino):",
        "opcoes": [
          "productline1",
          "Tables/productline1",
          "Tables/research/productline1"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para que um DataFrame gravado via .save() apareça automaticamente como uma tabela gerenciada no Lakehouse explorer, ele deve ser gravado no formato delta diretamente sob o diretório Tables/ (sem subpastas aninhadas), ou seja, em Tables/productline1. Se o método usado fosse saveAsTable(), bastaria informar apenas o nome da tabela.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-load-data",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 66
  {
    "tipo": "unica",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• Os modelos semânticos nos workspaces da divisão Research devem usar o modo Direct Lake.\n• Requisito geral: minimizar o esforço de implementação e manutenção sempre que possível.\n\nO que você deve usar para implementar grupos de cálculo (calculation groups) para os modelos semânticos da divisão Research?",
    "opcoes": [
      "Microsoft Power BI Desktop",
      "O serviço do Power BI",
      "DAX Studio",
      "Tabular Editor"
    ],
    "resposta": 3,
    "explicacao": "O Tabular Editor conecta-se ao modelo semântico Direct Lake via ponto de extremidade XMLA (leitura/gravação) e permite criar, editar e implantar grupos de cálculo de maneira ágil e centralizada. O DAX Studio é voltado à execução e análise de consultas DAX, e a edição web do serviço do Power BI não oferecia suporte completo à criação de grupos de cálculo em modelos Direct Lake.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/calculation-groups",
    "dominio": "Implementar e gerenciar modelos semânticos",
    "simulado": "dp-600-bloco01"
  },
  // Questao 67
  {
    "tipo": "comboboxs",
    "texto": "Estudo de Caso — Contoso, Ltd.:\n• Para os workspaces da divisão Research:\n• Os membros de ResearchReviewersGroup1 devem poder ler dados de lakehouse, warehouse e atalhos usando pontos de extremidade SQL.\n• Os membros de ResearchReviewersGroup2 devem poder ler dados do lakehouse usando o Lakehouse explorer.\n• Requisito geral: seguir o princípio do privilégio mínimo.\n\nQuais atribuições de função de workspace você deve recomendar para ResearchReviewersGroup1 e ResearchReviewersGroup2?",
    "pares": [
      {
        "requisito": "ResearchReviewersGroup1:",
        "opcoes": [
          "Colaborador (Contributor)",
          "Membro (Member)",
          "Visualizador (Viewer)"
        ],
        "resposta": 2
      },
      {
        "requisito": "ResearchReviewersGroup2:",
        "opcoes": [
          "Colaborador (Contributor)",
          "Membro (Member)",
          "Visualizador (Viewer)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No Microsoft Fabric, a função Visualizador (Viewer) concede permissão de leitura por meio do ponto de extremidade de análise de SQL e do Warehouse (atendendo ao ResearchReviewersGroup1 com privilégio mínimo), mas não permite navegar nos arquivos/tabelas diretamente pelo Lakehouse explorer via OneLake/Spark. Já a função Colaborador (Contributor) permite ler os dados do lakehouse pelo Lakehouse explorer sem conceder privilégios administrativos da função Membro.",
    "link": "https://learn.microsoft.com/pt-br/fabric/get-started/roles-workspaces",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 68
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Fabric e precisa configurar a segurança do OneLake para os usuários a seguir, seguindo o princípio do privilégio mínimo:\n• User1: Ler todos os dados do Spark.\n• User2: Ler todos os dados do ponto de extremidade de análise de SQL.\n\nQual permissão você deve atribuir a cada usuário?",
    "pares": [
      {
        "requisito": "User1:",
        "opcoes": [
          "Read",
          "ReadAll",
          "ReadData"
        ],
        "resposta": 1
      },
      {
        "requisito": "User2:",
        "opcoes": [
          "Read",
          "ReadAll",
          "ReadData"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No compartilhamento e segurança de Lakehouse/OneLake no Microsoft Fabric, a permissão ReadAll concede acesso de leitura a todos os arquivos e tabelas do OneLake via Apache Spark, enquanto a permissão ReadData concede acesso de leitura a todos os dados por meio do ponto de extremidade de análise de SQL (T-SQL). A permissão básica Read concede apenas visualização do item sem acesso direto aos dados subjacentes.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-sharing",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 69
  {
    "tipo": "unica",
    "texto": "Você tem um repositório do Azure Repos chamado Repo1 e uma capacidade do Microsoft Power BI Premium habilitada para o Fabric com dois workspaces (Workspace1 e Workspace2) e integração Git habilitada no nível do workspace.\n\nVocê planeja usar o Power BI Desktop e o Workspace1 para fazer alterações com controle de versão em um modelo semântico armazenado no Repo1, que serão compiladas e implantadas no Workspace2 via Azure Pipelines. Você precisa garantir que as definições de relatório e modelo semântico sejam salvas como arquivos de texto individuais em uma hierarquia de pastas, minimizando o esforço de desenvolvimento e manutenção. Em qual formato de arquivo você deve salvar as alterações?",
    "opcoes": [
      "PBIP",
      "PBIDS",
      "PBIT",
      "PBIX"
    ],
    "resposta": 0,
    "explicacao": "O formato Projeto do Power BI (PBIP) salva os artefatos de relatório e modelo semântico em arquivos de texto legíveis organizados em uma hierarquia de pastas, oferecendo suporte nativo a diff, merge e CI/CD no Azure Repos e Azure Pipelines. Os formatos PBIX e PBIT são compactados em arquivo único, e PBIDS armazena apenas configurações de conexão.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/developer/projects/projects-overview",
    "dominio": "Planejar, implementar e gerenciar uma solução para análise de dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 70
  {
    "tipo": "dragdrop",
    "texto": "Você está implementando uma arquitetura medalhão em um único workspace do Fabric com um lakehouse (camadas Bronze e Silver) e um warehouse (camada Gold). Os itens criados para preencher cada camada são:\n• Bronze: Pipelines com atividades Copiar\n• Silver: Dataflows\n• Gold: Procedimentos armazenados\n\nVocê precisa garantir que as camadas sejam preenchidas diariamente em ordem sequencial (Silver somente após Bronze; Gold somente após Silver), minimizando esforço e complexidade. Associe a opção correta para executar cada item.",
    "itens": [
      { "label": "Uma atividade Copiar de pipeline" },
      { "label": "Uma atividade Dataflow de pipeline" },
      { "label": "Uma atividade Procedimento armazenado de pipeline" },
      { "label": "Um agendamento" },
      { "label": "Uma definição de trabalho do Spark" },
      { "label": "Uma atividade Invocar pipeline" }
    ],
    "grupos": [
      "Pipeline de orquestração:",
      "Camada Bronze:",
      "Camada Silver:",
      "Camada Gold:"
    ],
    "respostas": {
      "Pipeline de orquestração:": ["Um agendamento"],
      "Camada Bronze:": ["Uma atividade Invocar pipeline"],
      "Camada Silver:": ["Uma atividade Dataflow de pipeline"],
      "Camada Gold:": ["Uma atividade Procedimento armazenado de pipeline"]
    },
    "explicacao": "Para orquestrar toda a sequência diariamente em um único pipeline mestre, aplica-se um agendamento ao pipeline de orquestração. Dentro dele, encadeiam-se em ordem: uma atividade Invocar pipeline (para executar os pipelines da camada Bronze), seguida de uma atividade Dataflow de pipeline (camada Silver) e, por fim, uma atividade Procedimento armazenado de pipeline (camada Gold).",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/data-factory-overview",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 71
  {
    "tipo": "dragdrop",
    "texto": "Você está criando uma solução em um notebook do Fabric com um DataFrame do Spark atribuído à variável df que retorna quatro colunas. Você precisa alterar o tipo de dados da coluna de texto (string) chamada age para inteiro, retornando um DataFrame que inclua todas as colunas.\n\nComplete o código PySpark associando os valores corretos às posições numeradas:\ndf.[1](\"age\", [2](\"age\").[3](\"int\")).show()",
    "itens": [
      { "label": "cast" },
      { "label": "col" },
      { "label": "get" },
      { "label": "select" },
      { "label": "selectExpr" },
      { "label": "transform" },
      { "label": "withColumn" }
    ],
    "grupos": [
      "1",
      "2",
      "3"
    ],
    "respostas": {
      "1": ["withColumn"],
      "2": ["col"],
      "3": ["cast"]
    },
    "explicacao": "O método withColumn(\"age\", ...) substitui a coluna existente mantendo todas as outras colunas do DataFrame (ao contrário de select, que retornaria apenas as colunas listadas). A função col(\"age\") referencia a coluna e .cast(\"int\") converte seu tipo de string para inteiro.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-explore",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 72
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma conta do Azure Data Lake Storage Gen2 chamada storage1 contendo um arquivo Parquet chamado sales.parquet e um workspace do Fabric chamado Workspace1.\n\nUsando um notebook no Workspace1, você precisa carregar o conteúdo do arquivo para o lakehouse padrão garantindo que ele apareça automaticamente como uma tabela chamada Sales no Lakehouse explorer. Complete o código:\n\ndf = spark.read.parquet(\"abfss://fs1@storage1.dfs.core.windows.net/files/sales.parquet\")\ndf.write.mode(\"overwrite\").format(\"[Seleção 1]\").saveAsTable(\"[Seleção 2]\")",
    "pares": [
      {
        "requisito": "Seleção 1 (formato de gravação):",
        "opcoes": [
          "csv",
          "delta",
          "parquet"
        ],
        "resposta": 1
      },
      {
        "requisito": "Seleção 2 (nome da tabela):",
        "opcoes": [
          "sales",
          "files/sales",
          "tables/sales"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O método saveAsTable() registra o DataFrame como uma tabela gerenciada no metastore do lakehouse padrão e recebe apenas o nome da tabela (\"sales\"), sem prefixos de caminho como files/ ou tables/. Definir .format(\"delta\") garante o formato Delta exigido para tabelas gerenciadas do Lakehouse no Microsoft Fabric.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-load-data",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 73
  {
    "tipo": "unica",
    "texto": "Você tem um workspace do Fabric chamado Workspace1 contendo um lakehouse chamado Lakehouse1 e um pipeline de dados chamado Pipeline1. Você possui arquivos CSV armazenados em uma conta do Armazenamento do Azure.\n\nVocê precisa adicionar uma atividade ao Pipeline1 que copie os dados dos arquivos CSV para o Lakehouse1 e que ofereça suporte a expressões da linguagem de fórmula Power Query M. Qual tipo de atividade você deve adicionar?",
    "opcoes": [
      "Dataflow",
      "Notebook",
      "Script",
      "Copiar dados (Copy data)"
    ],
    "resposta": 0,
    "explicacao": "A atividade Dataflow executa um Dataflow Gen2 dentro do pipeline, sendo a única opção capaz de executar transformações escritas na linguagem de fórmula Power Query M durante a carga de dados para o Lakehouse1. Atividades Notebook usam Python/Scala/R/SQL, Script executa SQL e Copiar dados realiza movimentação direta sem suporte a Power Query M.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-factory/dataflow-activity",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 74
  {
    "tipo": "comboboxs",
    "texto": "Você tem um locatário do Fabric com um lakehouse chamado Lakehouse1 contendo uma tabela Delta com oito colunas. Você recebe novos dados contendo as mesmas oito colunas mais duas colunas adicionais e os carrega em um DataFrame do Spark atribuído à variável df.\n\nVocê precisa adicionar os novos dados à tabela Delta mantendo todas as linhas existentes e garantindo que todos os novos dados (incluindo as duas novas colunas) sejam adicionados. Complete o código:\n\ndf.write.format(\"delta\").mode[Seleção 1] \\\n  .option[Seleção 2] \\\n  .saveAsTable(\"table\")",
    "pares": [
      {
        "requisito": "Seleção 1 (modo de gravação):",
        "opcoes": [
          "(\"append\")",
          "(\"error\")",
          "(\"errorifexists\")",
          "(\"ignore\")",
          "(\"overwrite\")"
        ],
        "resposta": 0
      },
      {
        "requisito": "Seleção 2 (opção de evolução de esquema):",
        "opcoes": [
          "(\"mergeSchema\",\"false\")",
          "(\"mergeSchema\",\"true\")",
          "(\"overwriteSchema\",\"false\")",
          "(\"overwriteSchema\",\"true\")"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O modo \"append\" preserva todas as linhas já armazenadas na tabela Delta enquanto anexa os novos registros. A opção (\"mergeSchema\", \"true\") habilita a evolução automática do esquema no Delta Lake, incorporando as duas novas colunas à tabela sem gerar erro de incompatibilidade de esquema. Já overwriteSchema exige o modo overwrite, que apagaria os registros existentes.",
    "link": "https://learn.microsoft.com/pt-br/fabric/data-engineering/lakehouse-notebook-load-data",
    "dominio": "Preparar e disponibilizar dados",
    "simulado": "dp-600-bloco01"
  },
  // Questao 75
  {
    "tipo": "comboboxs",
    "texto": "Você tem um warehouse do Fabric que contém a tabela Sales.Orders com as colunas: OrderID (Integer, NOT NULL), CustomerID (Integer, NOT NULL), ProductID (Integer, NOT NULL), Quantity (Integer, NULL), Weight (Decimal(18,3), NULL), ListPrice (Decimal(18,2), NOT NULL) e SalePrice (Decimal(18,2), NULL).\n\nVocê precisa escrever uma consulta T-SQL que retorne:\n• OrderID, CustomerID e ProductID\n• ChargedQuantity: retorna Weight se presente; caso contrário, retorna Quantity se presente; caso contrário, retorna 1.\n• OrderPrice: retorna o menor valor entre ListPrice e SalePrice, ignorando valores NULL em SalePrice.\n\nComplete o código T-SQL:\nSELECT OrderID, CustomerID, ProductID,\n    [Seleção 1](Weight, Quantity, 1) AS ChargedQuantity,\n    [Seleção 2](ListPrice, SalePrice) AS OrderPrice\nFROM Sales.Orders;",
    "pares": [
      {
        "requisito": "Seleção 1 (cálculo de ChargedQuantity):",
        "opcoes": [
          "CHOOSE",
          "COALESCE",
          "IIF"
        ],
        "resposta": 1
      },
      {
        "requisito": "Seleção 2 (cálculo de OrderPrice):",
        "opcoes": [
          "COALESCE",
          "LEAST",
          "MIN"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A função COALESCE(Weight, Quantity, 1) avalia os argumentos em ordem e retorna o primeiro valor não nulo (Weight, depois Quantity e, por fim, 1). A função escalar LEAST(ListPrice, SalePrice) compara as expressões da mesma linha e retorna o menor valor entre elas, ignorando valores NULL automaticamente (ao contrário de MIN, que é uma função de agregação entre linhas).",
    "link": "https://learn.microsoft.com/pt-br/sql/t-sql/functions/logical-functions-least-transact-sql",
    "dominio": "Explorar e analisar dados",
    "simulado": "dp-600-bloco01"
  }
];