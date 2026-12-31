export const questoes = [
  // Questao 01
  {
    "tipo": "comboboxs",
    "texto": "Você planeja criar um modelo do Power BI composto pelas tabelas Date, Customer, Sales e SalesAggregate, em que Date e Customer têm relacionamentos um-para-muitos (1:*) tanto com Sales quanto com SalesAggregate.\nOs dados possuem os seguintes requisitos de atualização:\n• Customer deve ser atualizada diariamente.\n• Date deve ser atualizada uma vez a cada três anos.\n• Sales deve ser atualizada em tempo quase real.\n• SalesAggregate deve ser atualizada uma vez por semana.\nVocê precisa selecionar os modos de armazenamento para as tabelas, minimizando o tempo de carregamento dos visuais e atendendo aos requisitos de atualização. Qual modo de armazenamento você deve selecionar para cada tabela?",
    "pares": [
      {
        "requisito": "Customer:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 1
      },
      {
        "requisito": "Date:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 1
      },
      {
        "requisito": "Sales:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 0
      },
      {
        "requisito": "SalesAggregate:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 2
      }
    ],
    "explicacao": "A tabela Sales precisa de dados em tempo quase real, portanto deve usar DirectQuery. SalesAggregate é atualizada semanalmente e requer alto desempenho, sendo ideal o modo Importar (Import). Como Customer e Date são dimensões relacionadas tanto a uma tabela fato DirectQuery (Sales) quanto a uma tabela fato Import (SalesAggregate), configurá-las no modo Duplo (Dual) permite que o Power BI use cache em memória ou consulte a origem conforme o contexto, evitando relacionamentos limitados e otimizando o desempenho.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-storage-mode",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você tem um aplicativo de gerenciamento de projetos totalmente hospedado no Microsoft Teams, desenvolvido usando o Microsoft Power Apps.\nVocê precisa criar um relatório do Power BI que se conecte a esse aplicativo de gerenciamento de projetos.\nQual conector você deve selecionar?",
    "opcoes": [
      "Microsoft Teams Personal Analytics",
      "Banco de dados SQL Server",
      "Dataverse",
      "Fluxos de dados (Dataflows)"
    ],
    "resposta": 2,
    "explicacao": "Aplicativos desenvolvidos no Power Apps dentro do Microsoft Teams armazenam seus dados no Microsoft Dataverse (Dataverse for Teams). Portanto, o conector Dataverse é o indicado para conectar o Power BI diretamente aos dados do aplicativo.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-data-sources",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 03
  {
    "tipo": "unica",
    "texto": "Para o departamento de vendas da sua empresa, você publica um relatório do Power BI que importa dados de um arquivo do Microsoft Excel localizado em uma pasta do Microsoft SharePoint.\nO modelo de dados contém várias medidas.\nVocê precisa criar um novo relatório do Power BI a partir dos dados existentes. A solução deve minimizar o esforço de desenvolvimento.\nQual tipo de fonte de dados você deve usar?",
    "opcoes": [
      "Modelo semântico do Power BI (conjunto de dados do Power BI)",
      "Uma pasta do SharePoint",
      "Fluxos de dados do Power BI (Power BI dataflows)",
      "Uma pasta de trabalho do Excel"
    ],
    "resposta": 0,
    "explicacao": "Como o relatório já foi publicado com um modelo contendo medidas prontas, conectar-se diretamente ao modelo semântico do Power BI (conjunto de dados publicado) permite reutilizar todas as tabelas, relacionamentos e medidas DAX existentes sem recriar o modelo do zero.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-report-lifecycle-datasets",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você importa duas tabelas do Microsoft Excel chamadas Customer e Address no Power Query.\nCustomer contém as colunas: Customer ID, Customer Name, Phone, Email Address e Address ID.\nAddress contém as colunas: Address ID, Address Line 1, Address Line 2, City, State/Region, Country e Postal Code.\nCada Customer ID representa um cliente único na tabela Customer, e cada Address ID representa um endereço único na tabela Address.\nVocê precisa criar uma consulta que tenha uma linha por cliente, contendo City, State/Region e Country de cada cliente.\nO que você deve fazer?",
    "opcoes": [
      "Mesclar (Merge) as tabelas Customer e Address.",
      "Agrupar as tabelas Customer e Address pela coluna Address ID.",
      "Transpor as tabelas Customer e Address.",
      "Acrescentar (Append) as tabelas Customer e Address."
    ],
    "resposta": 0,
    "explicacao": "A operação Mesclar consultas (Merge) equivale a um JOIN em SQL, combinando colunas de duas tabelas com base em uma coluna correspondente (Address ID). Acrescentar (Append) empilha linhas (UNION), enquanto Agrupar e Transpor não combinam atributos de tabelas distintas.",
    "link": "https://learn.microsoft.com/pt-br/power-query/merge-queries-overview",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 05
  {
    "tipo": "comboboxs",
    "texto": "Você tem dois bancos de dados SQL do Azure (Azure SQL Database) que contêm as mesmas tabelas e colunas. Para cada banco de dados, você cria uma consulta que recupera dados de uma tabela chamada Customer.\nVocê precisa combinar as tabelas Customer em uma única tabela. A solução deve minimizar o tamanho do modelo de dados e oferecer suporte à atualização agendada no serviço do Power BI.\nO que você deve fazer? Selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Opção para combinar as tabelas Customer:",
        "opcoes": [
          "Acrescentar Consultas (Append Queries)",
          "Acrescentar Consultas como Novas (Append Queries as New)",
          "Mesclar Consultas (Merge Queries)",
          "Mesclar Consultas como Novas (Merge Queries as New)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Ação a executar nas duas consultas originais dos bancos de dados SQL:",
        "opcoes": [
          "Excluir as consultas",
          "Desabilitar a inclusão da consulta na atualização do relatório",
          "Desabilitar o carregamento da consulta no modelo de dados (Habilitar carga)",
          "Duplicar as consultas"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Como ambas as tabelas têm a mesma estrutura e você deseja empilhar os registros em uma tabela unificada preservando as consultas intermediárias, deve-se usar Acrescentar Consultas como Novas (Append Queries as New). Para minimizar o tamanho do modelo sem perder a atualização agendada, desabilita-se o carregamento (Enable load) das duas consultas de origem, impedindo que sejam duplicadas na memória enquanto continuam alimentando a consulta combinada durante a atualização.",
    "link": "https://learn.microsoft.com/pt-br/power-query/append-queries",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 06
  {
    "tipo": "dragdrop",
    "texto": "No Power Query Editor, você tem três consultas chamadas ProductCategory, ProductSubCategory e Product.\nTodo Product possui uma ProductSubCategory.\nNem toda ProductSubCategory possui uma ProductCategory pai.\nVocê precisa mesclar as três consultas em uma única consulta garantindo o melhor desempenho no Power Query.\nAssocie o tipo de junção (Join Kind) adequado a cada par de tabelas. Cada tipo pode ser usado uma vez, mais de uma vez ou não ser usado.",
    "itens": [
      { "label": "Externa Completa (Full outer)" },
      { "label": "Interna (Inner)" },
      { "label": "Antiesquerda (Left anti)" },
      { "label": "Externa Esquerda (Left outer)" },
      { "label": "Antidireita (Right anti)" },
      { "label": "Externa Direita (Right outer)" }
    ],
    "grupos": [
      "Tabela Esquerda: Product | Tabela Direita: ProductSubCategory",
      "Tabela Esquerda: ProductSubCategory | Tabela Direita: ProductCategory"
    ],
    "respostas": {
      "Tabela Esquerda: Product | Tabela Direita: ProductSubCategory": ["Interna (Inner)"],
      "Tabela Esquerda: ProductSubCategory | Tabela Direita: ProductCategory": ["Externa Esquerda (Left outer)"]
    },
    "explicacao": "Como todo produto possui uma subcategoria correspondente, a junção Interna (Inner) entre Product e ProductSubCategory traz todas as correspondências com melhor desempenho. Já entre ProductSubCategory e ProductCategory, como nem toda subcategoria tem uma categoria pai, deve-se usar Externa Esquerda (Left outer) para manter todas as subcategorias mesmo quando não houver correspondência na tabela da direita.",
    "link": "https://learn.microsoft.com/pt-br/power-query/merge-queries-inner",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 07
  {
    "tipo": "unica",
    "texto": "Você está criando um relatório do Power BI que usa dados de um banco de dados SQL do Azure chamado erp1 e importa as seguintes tabelas:\n• Products: contém o catálogo de produtos.\n• Orders: contém informações de alto nível sobre os pedidos.\n• Order Line Items: contém ID do produto, quantidade e detalhes de preço de um pedido.\nVocê precisa realizar as seguintes análises:\n• Pedidos vendidos ao longo do tempo incluindo uma medida do valor total do pedido.\n• Pedidos por atributos dos produtos vendidos.\nA solução deve minimizar o tempo de atualização ao interagir com os visuais no relatório.\nO que você deve fazer primeiro?",
    "opcoes": [
      "No Power Query, mesclar a consulta Order Line Items com a consulta Products.",
      "Criar uma coluna calculada que adiciona uma lista de categorias de produtos à tabela Orders usando uma função DAX.",
      "Calcular a contagem de pedidos por produto usando uma função DAX.",
      "No Power Query, mesclar a consulta Orders com a consulta Order Line Items."
    ],
    "resposta": 3,
    "explicacao": "Em modelos cabeçalho/detalhe (Header/Detail), como Orders e Order Line Items, a prática recomendada de esquema estrela (star schema) é desnormalizar o cabeçalho na tabela de detalhes no Power Query. Mesclar Orders em Order Line Items cria uma única tabela fato otimizada que se relaciona diretamente com a dimensão Products e com uma tabela de datas, reduzindo junções em tempo de execução e acelerando os visuais.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Você tem um site do Microsoft SharePoint Online que contém várias bibliotecas de documentos.\nUma das bibliotecas contém relatórios de manufatura salvos como arquivos do Microsoft Excel, todos com a mesma estrutura de dados.\nVocê precisa usar o Power BI Desktop para carregar apenas os relatórios de manufatura em uma tabela para análise.\nO que você deve fazer?",
    "opcoes": [
      "Obter dados de uma Pasta do SharePoint (SharePoint folder), inserir a URL do site, selecionar Transformar Dados (Transform) e filtrar pelo caminho da pasta da biblioteca de relatórios de manufatura.",
      "Obter dados de uma Lista do SharePoint (SharePoint list), inserir a URL do site, selecionar Combinar e Transformar e filtrar pelo caminho da pasta da biblioteca de relatórios de manufatura.",
      "Obter dados de uma Pasta do SharePoint (SharePoint folder), inserir a URL do site e selecionar Combinar e Carregar (Combine & Load).",
      "Obter dados de uma Lista do SharePoint (SharePoint list), inserir a URL do site e selecionar Combinar e Carregar (Combine & Load)."
    ],
    "resposta": 0,
    "explicacao": "Para importar arquivos armazenados em bibliotecas de documentos do SharePoint, deve-se usar o conector Pasta do SharePoint (SharePoint folder), e não Lista do SharePoint. Como o site possui várias bibliotecas, é necessário selecionar Transformar Dados (Transform) antes de combinar, permitindo filtrar apenas os arquivos pertencentes à pasta de relatórios de manufatura.",
    "link": "https://learn.microsoft.com/pt-br/power-query/connectors/sharepoint-folder",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 09
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma pasta de trabalho do Microsoft Excel com duas planilhas: Sheet1 (contendo Table1 com a coluna Products: abc, def, ghi, jkl, mno) e Sheet2 (contendo Table2 com a coluna Products: abc, xyz, tuv, mno, pqr, stu).\nVocê precisa usar o Power Query Editor para combinar os produtos de Table1 e Table2 em uma única tabela de uma coluna sem valores duplicados.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "No Power Query Editor, remover erros da tabela." },
      { "label": "No Power Query Editor, selecionar Table1 e selecionar Remover Duplicadas (Remove duplicates)." },
      { "label": "No Power Query Editor, mesclar Table1 e Table2." },
      { "label": "No Power BI Desktop, importar os dados do Excel e selecionar Table1 e Table2." },
      { "label": "No Power Query Editor, acrescentar (append) Table2 a Table1." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["No Power BI Desktop, importar os dados do Excel e selecionar Table1 e Table2."],
      "2": ["No Power Query Editor, acrescentar (append) Table2 a Table1."],
      "3": ["No Power Query Editor, selecionar Table1 e selecionar Remover Duplicadas (Remove duplicates)."]
    },
    "explicacao": "Primeiro, importam-se Table1 e Table2 do Excel no Power BI Desktop. Em seguida, no Power Query Editor, usa-se Acrescentar (Append) para empilhar as linhas de Table2 em Table1. Por fim, seleciona-se Table1 e aplica-se Remover Duplicadas para garantir uma lista exclusiva de produtos.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-shape-and-combine-data",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 10
  {
    "tipo": "unica",
    "texto": "Você tem um arquivo CSV que contém reclamações de usuários com uma coluna chamada Logged, que armazena a data e a hora de cada ocorrência no formato: 2018-12-31 at 08:59.\nVocê precisa analisar as reclamações por data de registro e usar a hierarquia de data interna do Power BI.\nO que você deve fazer?",
    "opcoes": [
      "Aplicar uma transformação para extrair os últimos 11 caracteres da coluna Logged e definir o tipo de dados da nova coluna como Data.",
      "Alterar diretamente o tipo de dados da coluna Logged para Data.",
      "Dividir a coluna Logged usando \"at\" como delimitador.",
      "Aplicar uma transformação para extrair os primeiros 11 caracteres da coluna Logged."
    ],
    "resposta": 2,
    "explicacao": "Dividir a coluna Logged pelo delimitador \"at\" separa a data no padrão ISO (2018-12-31) da hora (08:59), permitindo que o Power Query converta a coluna de data para o tipo Data e habilite automaticamente a hierarquia de datas interna. Alterar o tipo diretamente gera erro devido ao texto \"at\", e extrair os últimos 11 caracteres captura o horário, não a data.",
    "link": "https://learn.microsoft.com/pt-br/power-query/split-columns-delimiter",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 11
  {
    "tipo": "multipla",
    "texto": "Você tem um arquivo do Microsoft Excel armazenado em uma pasta do Microsoft OneDrive que deve ser importado para um modelo semântico do Power BI.\nVocê precisa garantir que o modelo semântico possa ser atualizado no serviço do Power BI (powerbi.com).\nQuais dois conectores podem ser usados para se conectar ao arquivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Pasta de Trabalho do Excel (Excel Workbook)",
      "Texto/CSV (Text/CSV)",
      "Pasta (Folder)",
      "Pasta do SharePoint (SharePoint folder)",
      "Web"
    ],
    "respostas": [3, 4],
    "explicacao": "Para atualizar arquivos do Excel armazenados no OneDrive diretamente na nuvem sem exigir um gateway local, é possível usar o conector Web (apontando para a URL do arquivo no OneDrive/SharePoint) ou o conector Pasta do SharePoint (já que o OneDrive for Business é baseado no SharePoint Online). Os conectores Pasta de Trabalho do Excel e Pasta exigem caminhos locais e gateway.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-use-onedrive-business-links",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 12
  {
    "tipo": "comboboxs",
    "texto": "Você está criando o perfil de dados (data profiling) no Power Query Editor.\nNa tabela Reports, a coluna de texto State apresenta as seguintes métricas de qualidade e distribuição:\n• Válido (Valid): 96%\n• Erro (Error): 0%\n• Vazio (Empty): 4%\n• 69 distintos (distinct), 4 exclusivos (unique)\nSelecione as opções corretas para completar cada afirmação com base nessas informações.",
    "pares": [
      {
        "requisito": "Existem [opção] valores diferentes em State, incluindo nulos.",
        "opcoes": ["4", "65", "69", "73"],
        "resposta": 2
      },
      {
        "requisito": "Existem [opção] valores não nulos que ocorrem apenas uma vez em State.",
        "opcoes": ["4", "65", "69", "73"],
        "resposta": 0
      }
    ],
    "explicacao": "Na Distribuição de Coluna do Power Query, \"distintos\" (distinct) informa o total de valores diferentes encontrados na coluna (incluindo nulos), que é 69. Já \"exclusivos\" (unique) indica quantos valores aparecem exatamente uma única vez na coluna, que é 4.",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-profiling-tools",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 13
  {
    "tipo": "comboboxs",
    "texto": "Você tem dois arquivos CSV chamados Products e Categories.\nProducts contém: ProductID, ProductName, SupplierID, CategoryID.\nCategories contém: CategoryID, CategoryName, Category Description.\nNo Power BI Desktop, você importa os arquivos no Power Query Editor e precisa criar um modelo semântico contendo uma única tabela chamada Product com todas essas colunas (ProductID, ProductName, SupplierID, CategoryID, CategoryName e Category Description).\nComo você deve combinar as consultas e o que deve fazer na consulta Categories?",
    "pares": [
      {
        "requisito": "Combine as consultas executando uma operação de:",
        "opcoes": ["Acrescentar (Append)", "Mesclar (Merge)", "Transpor (Transpose)"],
        "resposta": 1
      },
      {
        "requisito": "Na consulta Categories:",
        "opcoes": [
          "Excluir a consulta.",
          "Desabilitar o carregamento da consulta (Disable the query load).",
          "Excluir a consulta da atualização do relatório."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para adicionar colunas de Categories à consulta Products usando CategoryID como chave, realiza-se uma operação de Mesclar (Merge). Para que apenas a tabela Product exista no modelo semântico sem quebrar a dependência durante a atualização, desabilita-se o carregamento da consulta intermediária Categories.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-shape-and-combine-data",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 14
  {
    "tipo": "unica",
    "texto": "Você tem um banco de dados SQL do Azure que contém transações de vendas atualizadas com frequência.\nVocê precisa gerar relatórios a partir desses dados para detectar transações fraudulentas. Os dados devem ficar visíveis em até cinco minutos após uma atualização.\nComo você deve configurar a conexão de dados?",
    "opcoes": [
      "Adicionar uma instrução SQL.",
      "Definir a configuração Tempo limite do comando em minutos.",
      "Definir o modo de conectividade de dados como Importar (Import).",
      "Definir o modo de conectividade de dados como DirectQuery."
    ],
    "resposta": 3,
    "explicacao": "O modo DirectQuery não copia os dados para o modelo; em vez disso, consulta a origem diretamente sempre que os usuários interagem com os visuais, garantindo visibilidade em tempo quase real (muito abaixo do requisito de cinco minutos). O modo Importar depende de atualizações agendadas com limites de frequência.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-use-directquery",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 15
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma pasta que contém 100 arquivos CSV.\nVocê precisa disponibilizar apenas os metadados dos arquivos como um único modelo semântico no Power BI. A solução NÃO deve armazenar os dados internos dos arquivos CSV.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "No Power BI Desktop, selecionar Obter Dados e escolher Pasta (Folder)." },
      { "label": "No Power Query Editor, expandir a coluna Attributes." },
      { "label": "No Power Query Editor, remover a coluna Content." },
      { "label": "No Power Query Editor, remover a coluna Attributes." },
      { "label": "No Power BI Desktop, selecionar Obter Dados e escolher Texto/CSV." },
      { "label": "No Power Query Editor, combinar a coluna Content." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["No Power BI Desktop, selecionar Obter Dados e escolher Pasta (Folder)."],
      "2": ["No Power Query Editor, remover a coluna Content."],
      "3": ["No Power Query Editor, expandir a coluna Attributes."]
    },
    "explicacao": "Primeiro, conecta-se à pasta usando o conector Pasta (Folder), que retorna a lista de arquivos com metadados e a coluna binária Content. Em seguida, remove-se a coluna Content para não armazenar o conteúdo dos CSVs. Por fim, expande-se a coluna Attributes para expor os metadados detalhados de cada arquivo como colunas utilizáveis.",
    "link": "https://learn.microsoft.com/pt-br/power-query/connectors/folder",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Um desenvolvedor de BI cria um fluxo de dados (dataflow) no Power BI que usa DirectQuery para acessar tabelas de um SQL Server local, com o Mecanismo de Computação Aprimorado ativado.\nVocê precisa usar esse fluxo de dados em um relatório atendendo aos seguintes requisitos:\n• Minimizar operações de processamento online.\n• Minimizar tempos de cálculo e renderização dos visuais.\n• Incluir dados do ano atual até o dia anterior (inclusive).\nO que você deve fazer?",
    "opcoes": [
      "Criar uma conexão de fluxos de dados com o modo DirectQuery selecionado.",
      "Criar uma conexão de fluxos de dados com o modo DirectQuery selecionado e configurar uma conexão de gateway para o modelo semântico.",
      "Criar uma conexão de fluxos de dados com o modo Importar (Import) selecionado e agendar uma atualização diária.",
      "Criar uma conexão de fluxos de dados com o modo Importar (Import) selecionado e criar uma solução no Microsoft Power Automate para atualizar os dados a cada hora."
    ],
    "resposta": 2,
    "explicacao": "Como os dados precisam cobrir apenas até o dia anterior, uma atualização diária atende perfeitamente à latência exigida. Usar o modo Importar (Import) armazena os dados em memória no mecanismo VertiPaq, minimizando tanto o processamento online quanto os tempos de cálculo e renderização dos visuais.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/dataflows/dataflows-directquery",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 17
  {
    "tipo": "dragdrop",
    "texto": "Você publica um modelo semântico que contém dados de um banco de dados Microsoft SQL Server local (on-premises) e precisa atualizá-lo diariamente.\nVocê precisa garantir que o serviço do Power BI consiga se conectar ao banco de dados e atualizar o modelo semântico.\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Adicionar o proprietário do modelo semântico à fonte de dados." },
      { "label": "Configurar um gateway de dados local (on-premises data gateway)." },
      { "label": "Configurar um gateway de dados de rede virtual." },
      { "label": "Adicionar uma fonte de dados." },
      { "label": "Configurar uma atualização agendada." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Configurar um gateway de dados local (on-premises data gateway)."],
      "2": ["Adicionar uma fonte de dados."],
      "3": ["Adicionar o proprietário do modelo semântico à fonte de dados."],
      "4": ["Configurar uma atualização agendada."]
    },
    "explicacao": "Para atualizar um SQL Server local no serviço do Power BI, primeiro instala-se e configura-se um gateway de dados local. Em seguida, adiciona-se a fonte de dados SQL Server ao gateway, concede-se permissão adicionando o proprietário do modelo semântico à fonte de dados e, por fim, configura-se a atualização agendada nas configurações do modelo.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/service-gateway-onprem",
    "dominio": "Gerenciar e proteger o Power BI",
    "simulado": "pl-300-bloco01"
  },
  // Questao 18
  {
    "tipo": "unica",
    "texto": "Você tenta conectar o Power BI Desktop a um banco de dados Cassandra.\nNa lista de conectores de Obter Dados, você descobre que não há um conector específico para o banco de dados Cassandra.\nVocê precisa selecionar um conector alternativo que permita estabelecer a conexão.\nQual tipo de conector você deve escolher?",
    "opcoes": [
      "Banco de dados Microsoft SQL Server",
      "ODBC",
      "OLE DB",
      "OData"
    ],
    "resposta": 1,
    "explicacao": "O conector ODBC genérico permite que o Power BI Desktop se conecte a bancos de dados de terceiros sem conector nativo (como Apache Cassandra) usando um driver ODBC instalado e um DSN ou cadeia de conexão.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-connect-using-generic-interfaces",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 19
  {
    "tipo": "dragdrop",
    "texto": "Você recebe dados anuais de vendas em uma planilha do Microsoft Excel com as colunas: Month, MonthNumber, 2019, 2020 e 2021 (com os valores mensais de vendas distribuídos nas colunas dos anos).\nVocê precisa criar um relatório que:\n• Visualize o valor de vendas (Sales) ao longo de anos e meses.\n• Adicione uma segmentação de dados (slicer) para o mês.\n• Adicione uma segmentação de dados (slicer) para o ano.\nQuais três ações você deve executar em sequência no Power Query Editor?",
    "itens": [
      { "label": "Selecionar as colunas Month e MonthNumber." },
      { "label": "Selecionar Transformar Outras Colunas em Linhas (Unpivot other columns)." },
      { "label": "Renomear a coluna Attribute como Year e a coluna Value como Sales." },
      { "label": "Selecionar as colunas 2019, 2020 e 2021." },
      { "label": "Selecionar Transpor (Transpose)." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Selecionar as colunas Month e MonthNumber."],
      "2": ["Selecionar Transformar Outras Colunas em Linhas (Unpivot other columns)."],
      "3": ["Renomear a coluna Attribute como Year e a coluna Value como Sales."]
    },
    "explicacao": "Selecionar Month e MonthNumber e aplicar Transformar Outras Colunas em Linhas (Unpivot other columns) converte todas as colunas de anos (inclusive anos futuros que surgirem) em pares de Attribute e Value. Em seguida, renomear Attribute para Year e Value para Sales produz uma tabela normalizada ideal para visuais e segmentações por mês e ano.",
    "link": "https://learn.microsoft.com/pt-br/power-query/unpivot-column",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 20
  {
    "tipo": "comboboxs",
    "texto": "Você usa o Power BI Desktop para se conectar a um banco de dados SQL do Azure (servidor mydb.database.windows.net, banco db1, modo Importar). Nas opções avançadas:\n• Tempo limite do comando em minutos (opcional): deixado em branco.\n• Instrução SQL: deixada em branco.\n• Incluir colunas de relacionamento: marcada.\n• Navegar usando hierarquia completa: desmarcada.\n• Habilitar suporte a Failover do SQL Server: desmarcada.\nComplete cada afirmação com base nessa configuração.",
    "pares": [
      {
        "requisito": "O tempo limite padrão para a conexão do Power BI Desktop com o banco de dados será:",
        "opcoes": ["ilimitado", "um minuto", "10 minutos"],
        "resposta": 2
      },
      {
        "requisito": "O Navegador (Navigator) exibirá:",
        "opcoes": [
          "todas as tabelas",
          "apenas tabelas que contêm dados",
          "apenas tabelas que contêm hierarquias"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "No conector do SQL Server / Azure SQL no Power BI Desktop, o tempo limite padrão do comando quando deixado em branco é de 10 minutos. Quando a opção \"Navegar usando hierarquia completa\" está desmarcada, o Navegador exibe apenas as tabelas cujas linhas e colunas contêm dados.",
    "link": "https://learn.microsoft.com/pt-br/power-query/connectors/azure-sql-database",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 21
  {
    "tipo": "comboboxs",
    "texto": "Você possui três bancos de dados SQL do Azure:\n• db-powerbi-dev (Desenvolvimento) — dev.database.windows.net\n• db-powerbi-uat (Teste) — uat.database.windows.net\n• db-powerbi-prod (Produção) — prod.database.windows.net\nVocê planeja criar um único arquivo PBIX que consuma dados do banco correspondente a cada estágio do ciclo de vida de desenvolvimento, sem usar pipelines de implantação do Power BI e minimizando o esforço administrativo.\nSelecione as opções apropriadas para a configuração de parâmetros.",
    "pares": [
      {
        "requisito": "Criar:",
        "opcoes": ["Um parâmetro", "Dois parâmetros", "Três parâmetros"],
        "resposta": 0
      },
      {
        "requisito": "Tipo do parâmetro:",
        "opcoes": ["Texto (Text)", "Verdadeiro/Falso (True/False)", "Número decimal (Decimal number)"],
        "resposta": 0
      }
    ],
    "explicacao": "Um único parâmetro do tipo Texto (por exemplo, representando o estágio do ambiente como \"dev\", \"uat\" ou \"prod\") pode ser usado no Power Query para compor dinamicamente tanto o nome do banco (`\"db-powerbi-\" & Ambiente`) quanto a URL do servidor (`Ambiente & \".database.windows.net\"`), minimizando o esforço administrativo de alterar múltiplos parâmetros ao mudar de ambiente.",
    "link": "https://learn.microsoft.com/pt-br/power-query/power-query-query-parameters",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 22
  {
    "tipo": "multipla",
    "texto": "Você está criando uma consulta para ser usada como dimensão Country em um esquema estrela (star schema). Os dados de origem contêm as colunas Country e City, com várias cidades para o mesmo país (por exemplo, USA com Seattle, New York e Denver; Brazil com Rio e Sao Paulo).\nVocê precisa criar a dimensão contendo uma lista de países exclusivos.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Excluir a coluna Country.",
      "Remover duplicadas da tabela inteira.",
      "Remover duplicadas da coluna City.",
      "Excluir a coluna City.",
      "Remover duplicadas da coluna Country."
    ],
    "respostas": [3, 4],
    "explicacao": "Para criar uma tabela de dimensão no grão de país (uma linha por país), primeiro é necessário excluir a coluna City (que aumenta a granularidade) e remover os valores duplicados da coluna Country. Remover duplicadas da tabela inteira mantendo City não eliminaria os países repetidos.",
    "link": "https://learn.microsoft.com/pt-br/power-query/working-with-duplicates",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 23
  {
    "tipo": "dragdrop",
    "texto": "No Power Query Editor, você visualiza uma consulta com as colunas SKU (texto), price (número) e discount (tipo qualquer/texto-número), na qual 63% dos valores de discount exibem \"Error\" e os demais contêm decimais como 0.08, 0.03, 0.06 e 0.05.\nVocê precisa limpar e transformar a consulta de modo que todas as linhas sejam mantidas e os erros na coluna discount sejam substituídos por 0.05, minimizando o esforço administrativo.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Selecionar a coluna discount." },
      { "label": "Selecionar a coluna price." },
      { "label": "Para a coluna discount, alterar o Tipo de Dados para Número Decimal." },
      { "label": "Para a coluna discount, alterar o Tipo de Dados para Número Inteiro." },
      { "label": "Selecionar Substituir Erros (Replace Errors) para substituir cada valor de erro por 0.05." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Selecionar a coluna discount."],
      "2": ["Selecionar Substituir Erros (Replace Errors) para substituir cada valor de erro por 0.05."],
      "3": ["Para a coluna discount, alterar o Tipo de Dados para Número Decimal."]
    },
    "explicacao": "Primeiro seleciona-se a coluna discount. Em seguida, aplica-se Substituir Erros (Replace Errors) informando 0.05, mantendo todas as linhas sem perdê-las. Por fim, define-se o tipo de dados da coluna como Número Decimal para suportar valores fracionários nas análises.",
    "link": "https://learn.microsoft.com/pt-br/power-query/dealing-with-errors",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 24
  {
    "tipo": "comboboxs",
    "texto": "Ao tentar criar uma coluna personalizada no Power Query Editor, você recebe a seguinte mensagem de erro:\nExpression.Error: We cannot apply operator & to types Text and Number.\nDetails: Operator=&, Left=A, Right=1\nSelecione as opções que completam corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "O erro é causado por:",
        "opcoes": [
          "valores de erro nos dados de origem",
          "tipos de dados incompatíveis (mismatched data types)",
          "valores nulos (NULL)"
        ],
        "resposta": 1
      },
      {
        "requisito": "O resultado desejado da coluna personalizada é:",
        "opcoes": ["1A", "A&1", "A1"],
        "resposta": 2
      }
    ],
    "explicacao": "Na linguagem M do Power Query, o operador de concatenação `&` exige que ambos os operandos sejam do tipo Texto. Tentar concatenar Texto (`\"A\"`) com Número (`1`) gera erro por tipos de dados incompatíveis. O objetivo da expressão `\"A\" & 1` é concatenar os valores para obter `\"A1\"` (o que requer converter o número com `Text.From`).",
    "link": "https://learn.microsoft.com/pt-br/power-query/handling-data-source-errors",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 25
  {
    "tipo": "multipla",
    "texto": "No Power Query Editor, você tenta executar uma consulta e recebe a mensagem de erro:\nDataSource.Error: Could not find file.\nQuais são duas causas possíveis para esse erro? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Você não tem permissões para acessar o arquivo.",
      "Um nível de privacidade incorreto foi usado para a fonte de dados.",
      "O arquivo está bloqueado (locked).",
      "O arquivo referenciado foi movido para um novo local."
    ],
    "respostas": [0, 3],
    "explicacao": "O erro \"Could not find file\" ocorre quando o Power Query não consegue localizar ou ler o caminho especificado — tipicamente porque o arquivo foi movido/renomeado ou porque a conta usada não tem permissão de acesso ao diretório ou arquivo. Nível de privacidade gera erro de firewall de fórmula, e arquivo bloqueado retorna erro de compartilhamento/uso por outro processo.",
    "link": "https://learn.microsoft.com/pt-br/power-query/dealing-with-errors",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 26
  {
    "tipo": "unica",
    "texto": "Você tem uma planilha do Microsoft Excel com as colunas SKU, price e discount, contendo vários erros de fórmula na coluna discount (#DIV/0!, #NAME?, #N/A, #NULL!, #NUM!, #REF!, #VALUE!).\nVocê precisa usar o Power Query para limpar e transformar os dados atendendo aos requisitos:\n• Se a coluna discount retornar um erro, um desconto de 0.05 deve ser usado.\n• Todas as linhas de dados devem ser mantidas.\n• O esforço administrativo deve ser minimizado.\nO que você deve fazer no Power Query Editor?",
    "opcoes": [
      "Selecionar Substituir Erros (Replace Errors).",
      "Editar a consulta no grupo Erros de Consulta (Query Errors).",
      "Selecionar Remover Erros (Remove Errors).",
      "Selecionar Manter Erros (Keep Errors)."
    ],
    "resposta": 0,
    "explicacao": "Substituir Erros (Replace Errors) substitui todos os erros da coluna selecionada pelo valor especificado (0.05) preservando todas as linhas da tabela com mínimo esforço. Remover Erros descartaria linhas e Manter Erros deixaria apenas as linhas com erro.",
    "link": "https://learn.microsoft.com/pt-br/power-query/dealing-with-errors",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 27
  {
    "tipo": "unica",
    "texto": "Você tem um arquivo CSV que contém reclamações de usuários com uma coluna chamada Logged, cujo formato é: 2018-12-31 at 08:59.\nVocê precisa analisar as reclamações pela data de registro e usar uma hierarquia de data interna.\nO que você deve fazer?",
    "opcoes": [
      "Aplicar a função Analisar (Parse) das opções de transformação de dados à coluna Logged.",
      "Alterar o tipo de dados da coluna Logged para Data.",
      "Dividir a coluna Logged usando \"at\" como delimitador.",
      "Criar uma coluna de exemplos que comece com 2018-12-31."
    ],
    "resposta": 2,
    "explicacao": "Dividir a coluna Logged pelo delimitador \"at\" isola de forma determinística a data no formato ISO (2018-12-31) e a hora (08:59), permitindo definir o tipo como Data e habilitar a hierarquia de datas interna do Power BI. Alterar o tipo diretamente ou usar Parse falha devido ao texto não padrão \"at\".",
    "link": "https://learn.microsoft.com/pt-br/power-query/split-columns-delimiter",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 28
  {
    "tipo": "dragdrop",
    "texto": "Você tem duas pastas de trabalho do Microsoft Excel em uma pasta do Microsoft OneDrive, cada uma contendo uma tabela chamada Sales com a mesma estrutura.\nVocê planeja usar o Power BI para combinar ambas as tabelas Sales em uma única tabela e criar visuais com base nela. A solução deve garantir que você possa publicar um relatório e um modelo semântico (conjunto de dados) separados.\nQual modo de armazenamento/conexão você deve usar para o arquivo de relatório e para o arquivo de modelo semântico?",
    "itens": [
      { "label": "DirectQuery" },
      { "label": "Importar (Import)" },
      { "label": "Conexão Dinâmica (LiveConnect)" },
      { "label": "Push" }
    ],
    "grupos": [
      "Arquivo de relatório (Report file):",
      "Arquivo de modelo semântico (Dataset file):"
    ],
    "respostas": {
      "Arquivo de relatório (Report file):": ["Conexão Dinâmica (LiveConnect)"],
      "Arquivo de modelo semântico (Dataset file):": ["Importar (Import)"]
    },
    "explicacao": "Arquivos do Excel não oferecem suporte ao modo DirectQuery; portanto, o arquivo do modelo semântico deve usar o modo Importar (Import) para combinar e carregar as tabelas Sales. Para manter o relatório separado (thin report), o arquivo de relatório conecta-se ao modelo semântico publicado usando Conexão Dinâmica (LiveConnect).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-report-lifecycle-datasets",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você usa o Power Query para importar duas tabelas chamadas Order Header e Order Details de um banco de dados SQL do Azure. A tabela Order Header se relaciona com Order Details por meio da coluna Order ID presente em ambas.\nVocê precisa combinar as tabelas em uma única consulta que contenha as colunas exclusivas de cada tabela.\nO que você deve selecionar no Power Query Editor?",
    "opcoes": [
      "Mesclar consultas (Merge queries)",
      "Combinar arquivos (Combine files)",
      "Acrescentar consultas (Append queries)"
    ],
    "resposta": 0,
    "explicacao": "Mesclar consultas (Merge queries) realiza uma junção (JOIN) baseada na coluna comum Order ID, permitindo expandir e reunir as colunas distintas de Order Header e Order Details em uma única consulta.",
    "link": "https://learn.microsoft.com/pt-br/power-query/merge-queries-overview",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você tem um arquivo CSV com reclamações de usuários contendo a coluna Logged no formato: 2018-12-31 at 08:59.\nVocê precisa analisar as reclamações pela data de registro e usar uma hierarquia de data interna.\nO que você deve fazer?",
    "opcoes": [
      "Aplicar uma transformação para extrair os últimos 11 caracteres da coluna Logged e definir o tipo de dados da nova coluna como Data.",
      "Alterar o tipo de dados da coluna Logged para Data.",
      "Dividir a coluna Logged usando \"at\" como delimitador.",
      "Aplicar a função Analisar (Parse) das opções de transformação de Data à coluna Logged."
    ],
    "resposta": 2,
    "explicacao": "Dividir a coluna Logged usando \"at\" como delimitador separa a parte de data (2018-12-31) da parte de hora (08:59), permitindo tipar a data corretamente e habilitar a hierarquia de data interna do Power BI. Os últimos 11 caracteres contêm a hora, e a conversão direta ou Parse não reconhece o texto \"at\".",
    "link": "https://learn.microsoft.com/pt-br/power-query/split-columns-delimiter",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 31
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma pasta que contém 50 arquivos JSON.\nVocê precisa usar o Power BI Desktop para disponibilizar apenas os metadados dos arquivos como um único modelo semântico. A solução NÃO deve armazenar os dados internos dos arquivos JSON.\nQual tipo de fonte de dados você deve usar e qual transformação deve executar?",
    "pares": [
      {
        "requisito": "Tipo de fonte de dados:",
        "opcoes": ["Pasta (Folder)", "JSON", "Texto/CSV (Text/CSV)"],
        "resposta": 0
      },
      {
        "requisito": "Transformação:",
        "opcoes": [
          "Combinar os arquivos da coluna Content.",
          "Excluir a coluna Attributes.",
          "Excluir a coluna Content.",
          "Expandir a coluna Attributes."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O conector Pasta (Folder) lista todos os arquivos do diretório com seus respectivos metadados. Para garantir que o conteúdo dos arquivos JSON não seja armazenado no modelo semântico, deve-se excluir a coluna Content.",
    "link": "https://learn.microsoft.com/pt-br/power-query/connectors/folder",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 32
  {
    "tipo": "multipla",
    "texto": "Você tem um arquivo PBIX que importa dados de uma fonte do Microsoft Excel armazenada em um compartilhamento de arquivos em uma rede local.\nVocê é notificado de que a fonte de dados do Excel foi movida para um novo local e precisa atualizar o arquivo PBIX para apontar para esse novo caminho.\nQuais são três maneiras de atingir esse objetivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Nas configurações do modelo semântico no serviço do Power BI, configurar as credenciais da fonte de dados.",
      "Em Configurações da fonte de dados (Data source settings) no Power BI Desktop, configurar o caminho do arquivo.",
      "Em Arquivo Atual (Current File) no Power BI Desktop, configurar as opções de Carregamento de Dados.",
      "No Power Query Editor, usar a barra de fórmulas para configurar o caminho do arquivo na etapa aplicada.",
      "No Editor Avançado (Advanced Editor) do Power Query Editor, configurar o caminho do arquivo no código M."
    ],
    "respostas": [1, 3, 4],
    "explicacao": "Para alterar o caminho de um arquivo Excel em um PBIX, você pode editar o caminho diretamente em Configurações da fonte de dados (Data source settings), modificá-lo na barra de fórmulas da etapa Fonte (Source) no Power Query Editor ou alterá-lo no código M pelo Editor Avançado. Credenciais no serviço e configurações de Carregamento de Dados não mudam o caminho do arquivo.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-data-sources",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 33
  {
    "tipo": "comboboxs",
    "texto": "Você tem um modelo semântico do Power BI que contém duas fontes de dados:\n• Dados de avaliação de funcionários (Employee review data): contém informações confidenciais e NÃO deve ser dobrada (folded) em nenhuma outra fonte de dados.\n• Oportunidades de vendas (Sales opportunities): contém informações menos confidenciais e deve ficar disponível apenas internamente.\nQual nível de privacidade você deve configurar para cada fonte de dados?",
    "pares": [
      {
        "requisito": "Dados de avaliação de funcionários (Employee review data):",
        "opcoes": ["Nenhum (None)", "Organizacional (Organizational)", "Privado (Private)", "Público (Public)"],
        "resposta": 2
      },
      {
        "requisito": "Oportunidades de vendas (Sales opportunities):",
        "opcoes": ["Nenhum (None)", "Organizacional (Organizational)", "Privado (Private)", "Público (Public)"],
        "resposta": 1
      }
    ],
    "explicacao": "O nível de privacidade Privado (Private) isola completamente a fonte de dados de todas as outras, impedindo o dobramento (folding) de dados sensíveis para fora dela. O nível Organizacional (Organizational) restringe a visibilidade a fontes internas confiáveis da organização, impedindo vazamento para fontes públicas.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/enterprise/desktop-privacy-levels",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você planeja usar o Power BI Desktop para criar um dashboard de rastreamento de bugs que extrairá dados do Analytics no Azure DevOps.\nNo Power BI Desktop, você precisa configurar um conector de dados para se autenticar no Azure DevOps atendendo aos seguintes requisitos:\n• Usar exibições de análise (Analytics views).\n• Filtrar dados na nuvem.\nQual conector você deve usar?",
    "opcoes": [
      "Consultas OData (OData queries)",
      "Azure DevOps (somente Boards)",
      "Azure DevOps Server (somente Boards)",
      "Feed OData (OData Feed)"
    ],
    "resposta": 1,
    "explicacao": "O conector Azure DevOps (somente Boards) foi projetado especificamente para se conectar às Exibições de Análise (Analytics views) do Azure DevOps Services na nuvem, permitindo pré-filtrar os dados no servidor antes da importação no Power BI. O conector Azure DevOps Server é destinado a implantações locais, e o Feed OData não utiliza Analytics views.",
    "link": "https://learn.microsoft.com/pt-br/azure/devops/report/powerbi/data-connector-connect",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 35
  {
    "tipo": "comboboxs",
    "texto": "No Power Query Editor, você visualiza uma tabela com cabeçalhos genéricos (Column1 a Column4), na qual as linhas 1 e 2 estão em branco e a linha 3 contém os nomes reais das colunas (metric_order, metric, actual, goal), seguidos pelos dados a partir da linha 4.\nVocê confirma que os dados sempre começarão na linha 3 e que a linha 3 sempre conterá os nomes das colunas.\nComo você deve modelar a consulta?",
    "pares": [
      {
        "requisito": "Para configurar a consulta para iniciar na linha 3, selecione:",
        "opcoes": [
          "Manter linhas superiores (Keep top rows)",
          "Remover erros (Remove errors)",
          "Remover linhas superiores (Remove top rows)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para usar os valores da linha 3 como nomes das colunas, selecione:",
        "opcoes": [
          "Renomear (Rename)",
          "Substituir valores (Replace values)",
          "Usar a primeira linha como cabeçalho (Use first row as headers)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Primeiro, aplica-se Remover linhas superiores (Remove top rows) informando 2 linhas para descartar as duas linhas vazias e trazer a linha 3 para o topo. Em seguida, usa-se Usar a primeira linha como cabeçalho (Use first row as headers) para promover os nomes das colunas.",
    "link": "https://learn.microsoft.com/pt-br/power-query/table-promote-demote-headers",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você tem uma fonte de dados com uma coluna que contém dados com diferenciação entre maiúsculas e minúsculas (case sensitive).\nVocê tem um modelo semântico do Power BI no modo DirectQuery. Ao conectar-se ao modelo, descobre que ele contém valores indefinidos e erros.\nVocê precisa resolver o problema.\nSolução: Você converte implicitamente os valores para o tipo necessário.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Converter implicitamente tipos de dados não resolve divergências de diferenciação entre maiúsculas e minúsculas entre a fonte de dados e o Power BI (que não diferencia maiúsculas de minúsculas no mecanismo analítico). É necessário normalizar o uso de maiúsculas/minúsculas na consulta ou na origem.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-directquery-about",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 37
  {
    "tipo": "unica",
    "texto": "Você tem uma fonte de dados com uma coluna que contém dados com diferenciação entre maiúsculas e minúsculas (case sensitive).\nVocê tem um modelo semântico do Power BI no modo DirectQuery. Ao conectar-se ao modelo, descobre que ele contém valores indefinidos e erros.\nVocê precisa resolver o problema.\nSolução: Você altera o modo do modelo semântico.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Alterar o modo do modelo semântico (por exemplo, de DirectQuery para Importar) não elimina por si só conflitos decorrentes de valores que diferem apenas por maiúsculas e minúsculas na fonte de dados, pois o mecanismo VertiPaq também não diferencia maiúsculas de minúsculas.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-directquery-about",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 38
  {
    "tipo": "unica",
    "texto": "Você tem uma fonte de dados com uma coluna que contém dados com diferenciação entre maiúsculas e minúsculas (case sensitive).\nVocê tem um modelo semântico do Power BI no modo DirectQuery. Ao conectar-se ao modelo, descobre que ele contém valores indefinidos e erros.\nVocê precisa resolver o problema.\nSolução: Você normaliza o uso de maiúsculas e minúsculas na consulta de origem ou no Power Query Editor.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Normalizar a capitalização (por exemplo, convertendo para minúsculas ou maiúsculas via SQL LOWER()/UPPER() ou transformação do Power Query) elimina inconsistências entre fontes sensíveis a maiúsculas/minúsculas e o mecanismo analítico do Power BI, resolvendo os erros e valores indefinidos.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-directquery-about",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você tem uma fonte de dados com uma coluna que contém dados com diferenciação entre maiúsculas e minúsculas (case sensitive).\nVocê tem um modelo semântico do Power BI no modo DirectQuery. Ao conectar-se ao modelo, descobre que ele contém valores indefinidos e erros.\nVocê precisa resolver o problema.\nSolução: Você adiciona uma chave de índice e normaliza o uso de maiúsculas e minúsculas na fonte de dados.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "Adicionar uma chave de índice diretamente na fonte de dados não é necessário nem suficiente para corrigir valores indefinidos e erros causados por incompatibilidades de consulta no modelo DirectQuery quando as transformações adequadas não são tratadas na consulta ou no Power Query.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-directquery-about",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 40
  {
    "tipo": "multipla",
    "texto": "Você tem um arquivo do Microsoft Excel em uma pasta do Microsoft OneDrive que precisa ser importado para um modelo semântico do Power BI.\nVocê precisa garantir que o modelo semântico possa ser atualizado no PowerBI.com.\nQuais dois conectores você pode usar para se conectar ao arquivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Web",
      "Pasta de Trabalho do Excel (Excel Workbook)",
      "Pasta (Folder)",
      "Texto/CSV (Text/CSV)",
      "Pasta do SharePoint (SharePoint folder)"
    ],
    "respostas": [0, 4],
    "explicacao": "Os conectores Web e Pasta do SharePoint permitem conectar-se diretamente a arquivos hospedados no OneDrive for Business com suporte à atualização agendada na nuvem no serviço do Power BI, sem necessidade de gateway local.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-use-onedrive-business-links",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 41
  {
    "tipo": "unica",
    "texto": "No Power Query Editor, você visualiza uma coluna do tipo Data chamada Date com 100% de valores válidos (por exemplo, 01-01-2014, 01-06-2014, 01-12-2014).\nVocê precisa alterar a coluna Date para que ela contenha apenas o ano, minimizando o esforço administrativo.\nO que você deve fazer?",
    "opcoes": [
      "Dividir a coluna por delimitador.",
      "Dividir a coluna por número de caracteres.",
      "Extrair o texto após o delimitador.",
      "Transformar a coluna para conter apenas o ano."
    ],
    "resposta": 3,
    "explicacao": "Como a coluna já está tipada como Data, usar a transformação nativa Transformar > Data > Ano > Ano (Transform > Date > Year > Year) substitui os valores diretamente pelo ano em um único clique, sem criar colunas extras nem depender de formatos textuais de delimitador.",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-types",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 42
  {
    "tipo": "comboboxs",
    "texto": "Você está projetando o modelo de dados em esquema estrela (star schema) para um modelo semântico do Power BI com as seguintes tabelas:\n• Date: uma linha por dia dos últimos cinco anos; Date é o identificador exclusivo.\n• Patient: uma linha por paciente, com patient key (identificador exclusivo), patient source ID, nome, data de nascimento, gênero e endereço.\n• Test: uma linha por exame, com test key (identificador exclusivo), test source ID, tipo e nome.\n• Test Result: uma linha por exame administrado, com data do exame, test key, patient key, valor do resultado e comentários.\nIdentifique a tabela fato e a chave substituta (surrogate key) da tabela Patient.",
    "pares": [
      {
        "requisito": "Tabela fato (Fact table):",
        "opcoes": ["Date", "Patient", "Test", "Test Result"],
        "resposta": 3
      },
      {
        "requisito": "Chave substituta (Surrogate key):",
        "opcoes": ["Date of birth", "Last name", "Patient key", "Patient source ID"],
        "resposta": 2
      }
    ],
    "explicacao": "Test Result é a tabela fato, pois armazena os eventos mensuráveis (exames administrados e resultados) e as chaves estrangeiras das dimensões. Na dimensão Patient, Patient key é a chave substituta (gerada no data warehouse para identificar unicamente cada linha), enquanto Patient source ID é a chave natural (business key) do sistema de origem.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 43
  {
    "tipo": "unica",
    "texto": "Você usa o Power BI Desktop para importar duas tabelas chamadas Customer (Customer Name, Customer ID, Website) e Contacts (Contact ID, Contact Email, Contact Name, Customer Name).\nUm formulário de contato baseado na Web é usado para preencher a tabela Contacts, e os dados não são higienizados (podem conter variações ou erros de digitação).\nVocê precisa criar uma mesclagem (merge) entre as tabelas Customer e Contacts.\nO que você deve fazer?",
    "opcoes": [
      "Desabilitar a correspondência difusa (fuzzy matching).",
      "Habilitar a correspondência difusa (fuzzy matching).",
      "Definir o Tipo de Junção (Join Kind) como Externa Esquerda (Left Outer)."
    ],
    "resposta": 1,
    "explicacao": "Habilitar a correspondência difusa (fuzzy matching) na operação de mesclagem permite que o Power Query relacione nomes de clientes com pequenas diferenças ortográficas, espaços extras ou variações de digitação comuns em formulários web não higienizados.",
    "link": "https://learn.microsoft.com/pt-br/power-query/merge-queries-fuzzy-match",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "No Power Query Editor do Power BI Desktop, você visualiza uma tabela com as colunas:\n• _id (123): 1, 1, 1\n• date (texto): 2024-02-07, 2024-02-07, 2024-02-07\n• data.Entries.menuAmount (data): 01/01/1900, 02/01/1900, Error\nSelecione a opção que completa corretamente cada afirmação com base nessas informações.",
    "pares": [
      {
        "requisito": "Antes de transformar a coluna date para exibir apenas o dia, você deve:",
        "opcoes": [
          "alterar o tipo de dados.",
          "usar o comando Analisar (Parse) na coluna.",
          "usar o comando Substituir Valores na coluna."
        ],
        "resposta": 0
      },
      {
        "requisito": "Para corrigir o erro exibido na coluna data.Entries.menuAmount, você deve:",
        "opcoes": [
          "alterar o tipo de dados.",
          "renomear a coluna.",
          "usar Formatação Condicional."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Para aplicar transformações de data (como extrair o dia) na coluna date, ela precisa primeiro ter seu tipo de dados alterado para Data. Já na coluna data.Entries.menuAmount, os valores numéricos foram interpretados incorretamente como Data (gerando datas como 01/01/1900 e Error), o que se resolve alterando o tipo de dados para numérico/decimal.",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-types",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 45
  {
    "tipo": "comboboxs",
    "texto": "Você tem um modelo semântico do Power BI chamado Model1 que contém uma tabela Sales com 10 milhões de registros e as colunas: PurchaseID (Text), CustomerID (Text), PurchaseDateTime (Date/Time/Timezone), Region (Text) e TotalAmount (Decimal number).\nO relatório relacionado exibe apenas as vendas semanais por região.\nVocê precisa minimizar o tamanho do Model1. Como deve modificar as colunas CustomerID e PurchaseDateTime?",
    "pares": [
      {
        "requisito": "CustomerID:",
        "opcoes": [
          "Alterar o tipo de dados para Binário.",
          "Remover quaisquer valores duplicados.",
          "Remover a coluna."
        ],
        "resposta": 2
      },
      {
        "requisito": "PurchaseDateTime:",
        "opcoes": [
          "Alterar o tipo de dados para Duração.",
          "Remover a coluna.",
          "Dividir a coluna em colunas separadas de data e hora."
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Como o relatório analisa apenas vendas semanais por região, CustomerID não é usada e possui alta cardinalidade, devendo ser removida para economizar memória. Já PurchaseDateTime tem altíssima cardinalidade por combinar data, hora e fuso horário; dividi-la em colunas separadas de data e hora reduz drasticamente a cardinalidade e melhora a compactação do mecanismo VertiPaq (permitindo ainda descartar a hora se não for necessária).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 46
  {
    "tipo": "unica",
    "texto": "Você tem um relatório do Microsoft Power BI Desktop chamado Report1 que usa um banco de dados SQL do Azure como fonte de dados.\nUm usuário chamado User1 planeja criar um relatório usando a mesma fonte de dados de Report1.\nVocê precisa simplificar a conexão com a fonte de dados para User1.\nQual tipo de arquivo você deve criar?",
    "opcoes": ["PBIDS", "XLSX", "PBIT", "PBIX"],
    "resposta": 0,
    "explicacao": "Arquivos .pbids (Power BI Data Source) armazenam exclusivamente as informações de conexão da fonte de dados. Quando User1 abre o arquivo .pbids, o Power BI Desktop inicia e solicita autenticação diretamente naquela fonte, simplificando o início da criação de relatórios.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-data-sources#using-pbids-files-to-get-data",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 47
  {
    "tipo": "comboboxs",
    "texto": "Você tem um modelo semântico do Power BI e descobre que ele contém valores exibidos como erros.\nVocê precisa usar recursos de perfil de dados (data profiling) no Power Query para visualizar os dados e identificar os problemas.\nO que você deve selecionar para obter visibilidade sobre a quantidade de erros no modelo e o que deve selecionar para resolver os erros?",
    "pares": [
      {
        "requisito": "Para obter visibilidade (insight), selecione:",
        "opcoes": [
          "Distribuição de coluna (Column distribution)",
          "Qualidade da coluna (Column quality)",
          "Barra de fórmulas (Formula Bar)",
          "Monoespaçado (Monospaced)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para resolver os erros, selecione:",
        "opcoes": [
          "Manter Erros (Keep Errors)",
          "Remover Duplicadas (Remove Duplicates)",
          "Remover Vazios (Remove Empty)",
          "Substituir Erros (Replace Errors)"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "A opção Qualidade da coluna (Column quality) exibe os percentuais de valores Válidos, com Erro e Vazios no topo de cada coluna no Power Query Editor. Para tratar os valores de erro sem excluir dados válidos ou tentar remover vazios, deve-se utilizar Substituir Erros (Replace Errors).",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-profiling-tools",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 48
  {
    "tipo": "unica",
    "texto": "Você planeja criar um modelo semântico do Power BI chamado Model1 que conterá dados de um banco de dados SQL do Azure chamado DB1.\nModel1 deve exibir os dados atualizados em até dois minutos após os dados serem atualizados em DB1.\nQual modo de conectividade você deve escolher para a conexão com DB1?",
    "opcoes": [
      "DirectQuery",
      "Conexão dinâmica (live connection)",
      "Importar (import)"
    ],
    "resposta": 0,
    "explicacao": "O modo DirectQuery consulta o banco de dados SQL do Azure diretamente a cada interação no relatório, garantindo dados em tempo quase real (atendendo ao requisito de dois minutos). A conexão dinâmica aplica-se apenas a modelos do Analysis Services ou modelos semânticos do Power BI, e o modo Importar não suporta atualizações a cada dois minutos.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-use-directquery",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 49
  {
    "tipo": "multipla",
    "texto": "Você precisa criar um modelo semântico no Power BI Desktop que atenda aos seguintes requisitos:\n• O modelo deve conter uma tabela Orders com uma linha por pedido, trazendo o valor total por pedido.\n• Os pedidos devem ser filtrados pelo valor de CustomerID selecionado.\n• Os usuários devem selecionar o valor de CustomerID em uma lista.\n• A lista de clientes deve vir de uma fonte OData.\nQuais três objetos você deve criar no Power Query Editor? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Uma consulta Orders com um filtro em CustomerID.",
      "Uma consulta Customers com um filtro em CustomerID.",
      "Uma consulta Orders com uma única coluna contendo uma lista de clientes.",
      "Uma consulta Customers com uma única coluna contendo uma lista de IDs de clientes.",
      "Um parâmetro para CustomerID que usa uma consulta para preencher os valores sugeridos.",
      "Um parâmetro para CustomerID que usa valores inseridos manualmente para preencher os valores sugeridos."
    ],
    "respostas": [0, 3, 4],
    "explicacao": "Para permitir que os usuários escolham um CustomerID vindo da fonte OData e filtrem os pedidos, é necessário: criar uma consulta Customers convertida em lista (uma única coluna de IDs), criar um parâmetro CustomerID populado dinamicamente por essa consulta (Valores sugeridos: Consulta) e filtrar a consulta Orders usando esse parâmetro.",
    "link": "https://learn.microsoft.com/pt-br/power-query/power-query-query-parameters",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 50
  {
    "tipo": "unica",
    "texto": "Você usa o Power BI Desktop para criar um relatório chamado RPT1 que carrega dados de um arquivo do Microsoft Excel chamado File1 localizado em um compartilhamento de rede.\nFile1 é movido para uma pasta diferente. Ao abrir RPT1 no Power BI Desktop, você percebe que o relatório exibe dados desatualizados.\nO que você deve fazer para garantir que os dados de File1 sejam atualizados corretamente?",
    "opcoes": [
      "Alterar a fonte de dados (Change the data source).",
      "Limpar as permissões de File1.",
      "Exportar um arquivo PBIDS.",
      "Modificar as permissões de File1."
    ],
    "resposta": 0,
    "explicacao": "Como o arquivo Excel foi movido para outro diretório, o caminho salvo na consulta não existe mais. É necessário abrir Configurações da fonte de dados e selecionar Alterar fonte (Change Source) para apontar para o novo caminho do arquivo.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-data-sources",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 51
  {
    "tipo": "comboboxs",
    "texto": "No Power Query Editor, você analisa uma consulta de clientes com 18.484 linhas e as seguintes métricas:\n• Customer Key: 18.484 distintos, 18.484 exclusivos.\n• Customer ID: 18.484 distintos, 18.484 exclusivos.\n• Customer Name: 18.400 distintos, 18.317 exclusivos.\n• Phone: contém números no formato \"1 (11) 500 555-0169\" e também \"717-555-0164\" (com 12 caracteres incluindo hífens/espaços para os 10 dígitos locais).\nSelecione as opções que completam corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Alguns valores na coluna [opção] são repetidos.",
        "opcoes": ["Customer ID", "Customer Key", "Customer Name"],
        "resposta": 2
      },
      {
        "requisito": "Para padronizar os valores na coluna Phone para 10 dígitos e excluir os códigos de discagem do país:",
        "opcoes": [
          "extrair o texto após o delimitador \")\"",
          "extrair os últimos 12 caracteres",
          "dividir a coluna na ocorrência mais à direita de \")\""
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Customer Key e Customer ID têm o mesmo número de valores distintos e exclusivos (18.484), indicando ausência de repetições. Já Customer Name tem 18.400 distintos e 18.317 exclusivos, comprovando valores repetidos. Na coluna Phone, extrair ou dividir após \")\" deixaria um espaço em branco inicial nos números internacionais e falharia nos números que não possuem \")\"; extrair os últimos 12 caracteres captura exatamente os 10 dígitos com seus dois separadores em ambos os formatos.",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-profiling-tools",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 52
  {
    "tipo": "unica",
    "texto": "Você tem um relatório do Power BI contendo as dimensões Product (10 linhas), Sales person (5 linhas), Calendar (tabela calculada), Customer (25 linhas) e a tabela fato Invoice com 12 milhões de linhas dos últimos três meses.\nNos últimos três dias, a atualização falhou com o erro: \"Você atingiu a alocação máxima de memória permitida para sua camada. Considere atualizar para uma camada com mais memória disponível.\"\nVocê precisa resolver o erro e garantir que os tempos de resposta das consultas sejam minimizados para os usuários finais.\nO que você deve fazer?",
    "opcoes": [
      "Mesclar as tabelas Sales person e Invoice com base na coluna SalesPersonId.",
      "Alterar a tabela Invoice para DirectQuery e ler todos os dados ao vivo da origem, mantendo apenas as dimensões em modo Importar.",
      "Reduzir o tamanho da tabela Invoice resumindo as vendas por Product, Sales person, Calendar e Customer.",
      "Alterar a tabela Invoice para uma tabela híbrida/composta que contém dados históricos como DirectQuery e dados recentes (hot data) como Importar, particionando a tabela."
    ],
    "resposta": 3,
    "explicacao": "Configurar uma tabela híbrida (particionamento com atualização incremental e partições DirectQuery para dados históricos e Importar para dados recentes/mais acessados) reduz drasticamente o consumo de memória durante a atualização enquanto preserva tempos de resposta rápidos para consultas sobre dados recentes.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/incremental-refresh-overview",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 53
  {
    "tipo": "multipla",
    "texto": "Você tem uma tabela chamada DIMCountries contendo a coluna Country com valores como: Afghanistan, afghanistan, Albania, Algeria, American Samoa, Andorra, andorra, Antarctica e Argentina.\nVocê planeja usar DIMCountries como uma dimensão em um relatório e precisa garantir que cada país apareça apenas uma vez na coluna Country.\nQuais duas ações você deve executar na coluna Country? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Alterar a Categoria de Dados para País.",
      "Remover valores duplicados.",
      "Aplicar a transformação Limpar (Clean).",
      "Substituir os campos vazios.",
      "Aplicar a transformação Colocar Cada Palavra em Maiúscula (Capitalize Each Word)."
    ],
    "respostas": [1, 4],
    "explicacao": "O Power Query diferencia maiúsculas de minúsculas (case sensitive), tratando \"Afghanistan\" e \"afghanistan\" como distintos. Aplicar Colocar Cada Palavra em Maiúscula padroniza o texto, e em seguida Remover valores duplicados garante que cada país apareça uma única vez.",
    "link": "https://learn.microsoft.com/pt-br/power-query/working-with-duplicates",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 54
  {
    "tipo": "comboboxs",
    "texto": "Você planeja usar o Power Query Editor para obter dados de uma API que retorna uma resposta em JSON. Você possui um nome de usuário e uma senha para se autenticar na API.\nQual fonte de dados e qual método de autenticação você deve usar?",
    "pares": [
      {
        "requisito": "Fonte de dados (Data source):",
        "opcoes": ["Fluxos de dados (Dataflows)", "JSON", "OData", "Web"],
        "resposta": 3
      },
      {
        "requisito": "Autenticação (Authentication):",
        "opcoes": [
          "Anônimo (Anonymous)",
          "Básico (Basic)",
          "Conta organizacional (Organizational account)",
          "API Web (Web API)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para consumir uma API HTTP/REST que retorna JSON, utiliza-se o conector Web no Power BI (o conector JSON é para arquivos locais). Como as credenciais fornecidas são um par de nome de usuário e senha, o método de autenticação correspondente é Básico (Basic).",
    "link": "https://learn.microsoft.com/pt-br/power-query/connectors/web/web",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 55
  {
    "tipo": "comboboxs",
    "texto": "No Power Query Editor, você cria uma consulta Products que retorna as colunas ProductCategory e ProductIDList (por exemplo, Bikes com \"1,2,3,5,7\" e Components com \"4,6,8,10\").\nVocê precisa moldar os dados para exibir uma única combinação de ProductCategory e ProductID em cada linha.\nComo você deve configurar a coluna ProductIDList?",
    "pares": [
      {
        "requisito": "Dividir coluna (Split column):",
        "opcoes": [
          "Por delimitador (By delimiter)",
          "Por posições (By positions)",
          "Por número de caracteres (By number of characters)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Opções avançadas (Advanced options):",
        "opcoes": [
          "Definir Dividir em como Colunas.",
          "Definir Dividir em como Linhas.",
          "Definir Caractere de aspas como Nenhum.",
          "Definir Número de colunas para dividir como 5."
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Os IDs são separados por vírgula e têm comprimentos variados, exigindo a divisão Por delimitador (vírgula). Nas opções avançadas, selecionar Dividir em Linhas gera uma nova linha para cada ProductID mantendo a respectiva ProductCategory associada.",
    "link": "https://learn.microsoft.com/pt-br/power-query/split-columns-delimiter",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 56
  {
    "tipo": "comboboxs",
    "texto": "Você planeja criar um modelo semântico Model1 a partir de um banco de dados SQL do Azure com as tabelas:\n• DimCustomer: 500.000 linhas, alterada 1 vez por dia.\n• DimDate: 3.653 linhas, nunca alterada (já criada no modo Importar).\n• DimProduct: 10.000 linhas, alterada 1 vez por dia (já criada no modo Importar).\n• FactSales: 500.000.000 linhas, alterada 1 vez por minuto (relacionada a DimCustomer, DimDate e DimProduct).\n• FactMarketingEmail: 10.000 linhas, alterada 1 vez por dia (relacionada a DimCustomer e DimDate).\nOs dados de FactSales devem estar disponíveis em até cinco minutos após surgirem na origem, e o tempo de resposta das consultas deve ser minimizado.\nQual modo de armazenamento você deve configurar para cada tabela restante?",
    "pares": [
      {
        "requisito": "DimCustomer:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 1
      },
      {
        "requisito": "FactSales:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 0
      },
      {
        "requisito": "FactMarketingEmail:",
        "opcoes": ["DirectQuery", "Duplo (Dual)", "Importar (Import)"],
        "resposta": 2
      }
    ],
    "explicacao": "FactSales exige dados com latência máxima de 5 minutos e possui 500 milhões de linhas, requerendo DirectQuery. FactMarketingEmail é pequena (10 mil linhas) e muda apenas uma vez ao dia, portanto deve usar Importar para máximo desempenho. Como DimCustomer se relaciona tanto com FactSales (DirectQuery) quanto com FactMarketingEmail (Importar), configurá-la como Duplo (Dual) otimiza as consultas em ambos os contextos.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-storage-mode",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você usa o Power BI Desktop para importar duas tabelas: Customer (Customer_Name, Customer ID, Website) e Contacts (Contact ID, Contact Email, Contact Name, Customer Name).\nUm formulário de contato baseado na Web preenche a tabela Contacts e os dados não são higienizados.\nVocê precisa criar uma mesclagem (merge) entre as tabelas Customer e Contacts.\nO que você deve fazer?",
    "opcoes": [
      "Definir o Tipo de Junção (Join Kind) como Externa Completa (Full Outer).",
      "Desabilitar a correspondência difusa (fuzzy matching).",
      "Definir o Tipo de Junção (Join Kind) como Externa Esquerda (Left Outer).",
      "Habilitar a correspondência difusa (fuzzy matching)."
    ],
    "resposta": 3,
    "explicacao": "Como a junção depende do nome do cliente proveniente de um formulário web não higienizado, habilitar a correspondência difusa (fuzzy matching) permite associar registros semelhantes mesmo com erros de digitação ou pequenas variações de escrita.",
    "link": "https://learn.microsoft.com/pt-br/power-query/merge-queries-fuzzy-match",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 58
  {
    "tipo": "unica",
    "texto": "Você tem um modelo semântico do Power BI que importa dados de um banco de dados Microsoft SQL Server e de um banco de dados Oracle, implantado no serviço do Power BI. Parâmetros já são utilizados para a fonte de dados SQL Server.\nVocê precisa habilitar a parametrização para a fonte de dados Oracle, garantindo comportamento consistente e minimizando alterações no modelo existente.\nO que você deve fazer?",
    "opcoes": [
      "No Power BI Desktop, modificar a fonte de dados Oracle para usar um parâmetro e republicar o modelo no serviço do Power BI.",
      "No serviço do Power BI, modificar os parâmetros da fonte de dados SQL Server.",
      "No serviço do Power BI, criar um novo modelo semântico usando o modelo existente como fonte de dados e parametrizar o novo modelo.",
      "No serviço do Power BI, definir um valor de parâmetro para o modelo."
    ],
    "resposta": 0,
    "explicacao": "Não é possível criar ou vincular novos parâmetros de consulta diretamente pelo serviço do Power BI. É necessário modificar a fonte de dados Oracle no Power BI Desktop (Power Query) para referenciar um parâmetro e então republicar o modelo no serviço.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/service-parameters",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Você tem um arquivo do Power BI Desktop chamado File1 com quatro consultas: Query1, Query2, Query3 e Query4. Query1 conecta-se a um serviço web de terceiros chamado Web1 e tem a opção Habilitar carga (Enable load) desabilitada.\nQuery2, Query3 e Query4 referenciam Query1 e aplicam transformações distintas antes de carregar no modelo semântico Model1.\nAo atualizar Model1, solicitações separadas são enviadas ao Web1 para Query2, Query3 e Query4.\nVocê precisa reduzir o número de vezes que os dados de Web1 são recuperados durante uma atualização, garantindo que todas as tabelas em Model1 sejam atualizadas.\nO que você deve fazer?",
    "opcoes": [
      "Em File1, desmarcar Permitir que a visualização de dados seja baixada em segundo plano.",
      "Em Query1, configurar Table.Buffer.",
      "Converter Query1 em um fluxo de dados do Power BI (Power BI dataflow).",
      "Converter Query1 em um fluxo do Microsoft Power Automate."
    ],
    "resposta": 2,
    "explicacao": "No Power Query, cada consulta carregada que referencia outra consulta reexecuta toda a cadeia de origem de forma independente, e `Table.Buffer` não compartilha cache entre consultas distintas. Converter Query1 em um fluxo de dados do Power BI (dataflow) materializa os dados de Web1 em uma única chamada e permite que Query2, Query3 e Query4 leiam dessa camada intermediária.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/dataflows/dataflows-introduction-self-service",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 60
  {
    "tipo": "unica",
    "texto": "Você tem um arquivo CSV com reclamações de usuários contendo a coluna Logged no formato: 2018-12-31 at 08:59.\nVocê precisa analisar as reclamações pela data de registro e usar uma hierarquia de data interna.\nO que você deve fazer?",
    "opcoes": [
      "Adicionar uma coluna condicional que retorne 2018 se a coluna Logged começar com 2018 e definir o tipo de dados como Número Inteiro.",
      "Dividir a coluna Logged usando \"at\" como delimitador.",
      "Aplicar uma transformação para extrair os últimos 11 caracteres da coluna Logged e definir o tipo de dados como Data.",
      "Criar uma coluna de exemplos que comece com 2018-12-31."
    ],
    "resposta": 1,
    "explicacao": "Dividir a coluna Logged pelo delimitador \"at\" separa de maneira confiável a data (2018-12-31) da hora (08:59), permitindo a detecção automática do tipo Data e o uso da hierarquia de data interna (Ano, Trimestre, Mês, Dia).",
    "link": "https://learn.microsoft.com/pt-br/power-query/split-columns-delimiter",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 61
  {
    "tipo": "simnao",
    "texto": "Você tem um modelo do Power BI Desktop no Power Query chamado Model1 com as seguintes consultas:\n• Products: conecta-se aos dados de origem de produtos.\n• Sales: conecta-se aos dados de origem de vendas que mudam diariamente.\n• MergedSales: criada pela mesclagem de Sales com Products.\n• DateLookup: contém períodos fiscais inseridos manualmente que nunca mudam.\nPara cada afirmação a seguir, selecione Sim se for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Desmarcar Habilitar carga (Enable load) para Sales e Products mantém MergedSales carregada no Model1 e disponível para atualização agendada, enquanto impede que Sales e Products sejam carregadas no Model1.",
      "Desmarcar Incluir na atualização do relatório (Include in report refresh) para DateLookup mantém DateLookup carregada no Model1 enquanto minimiza atividades desnecessárias de atualização para períodos fiscais estáticos.",
      "Desmarcar Incluir na atualização do relatório (Include in report refresh) para Products permite que MergedSales inclua valores atuais de produtos para cada transação de venda carregada durante a atualização agendada."
    ],
    "respostas": [true, true, false],
    "explicacao": "1) Verdadeiro: desmarcar Habilitar carga nas consultas intermediárias Sales e Products evita que elas ocupem memória no modelo, mas MergedSales continua avaliando ambas durante a atualização. 2) Verdadeiro: desmarcar Incluir na atualização do relatório em DateLookup preserva os dados já carregados no modelo e evita atualizações desnecessárias de tabelas estáticas. 3) Falso: desmarcar Incluir na atualização do relatório em Products não é o mecanismo que garante dados atualizados em MergedSales (e, se Products tiver a carga desabilitada, essa opção fica indisponível).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/connect-data/refresh-include-in-report-refresh",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 62
  {
    "tipo": "unica",
    "texto": "Você está criando um relatório no Power BI Desktop e carrega uma extração de dados que inclui um campo de texto livre chamado col1.\nVocê precisa analisar a distribuição de frequência dos comprimentos de cadeia de caracteres em col1. A solução não deve afetar o tamanho do modelo.\nO que você deve fazer?",
    "opcoes": [
      "No relatório, adicionar uma coluna calculada em DAX que calcule o comprimento de col1.",
      "No relatório, adicionar uma medida/função DAX que calcule o comprimento médio de col1.",
      "No Power Query Editor, adicionar uma coluna que calcule o comprimento de col1.",
      "No Power Query Editor, alterar a distribuição do Perfil da coluna (Column profile) para agrupar por comprimento (Text length) em col1."
    ],
    "resposta": 3,
    "explicacao": "O recurso Perfil da coluna (Column profile) no Power Query Editor permite agrupar a distribuição de valores por Comprimento do texto (Text length) apenas durante a visualização de perfil, sem adicionar colunas físicas nem aumentar o tamanho do modelo. Colunas calculadas no DAX ou no Power Query aumentam o modelo, e a média não mostra a distribuição de frequência.",
    "link": "https://learn.microsoft.com/pt-br/power-query/data-profiling-tools",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 63
  {
    "tipo": "unica",
    "texto": "Você tem uma coleção de relatórios para o departamento de RH da sua empresa cujos modelos semânticos usam segurança em nível de linha (RLS). A empresa tem várias regiões de vendas e cada região tem um gerente de RH.\nVocê precisa garantir que os gerentes de RH interajam apenas com os dados de sua região e sejam impedidos de alterar o layout dos relatórios.\nComo você deve provisionar o acesso aos relatórios para os gerentes de RH?",
    "opcoes": [
      "Publicar os relatórios em um aplicativo (app) do Power BI e conceder permissão de acesso aos gerentes de RH.",
      "Criar um novo workspace, copiar os modelos semânticos e relatórios e adicionar os gerentes de RH como Membros do workspace.",
      "Publicar os relatórios em um workspace diferente daquele que hospeda os modelos semânticos.",
      "Adicionar os gerentes de RH como Membros do workspace existente que hospeda os relatórios e modelos semânticos."
    ],
    "resposta": 0,
    "explicacao": "Publicar os relatórios em um aplicativo (app) do Power BI oferece acesso somente leitura aos consumidores (impedindo edições no layout) e aplica corretamente as regras de RLS. Adicionar usuários como Membros do workspace concede permissão de edição e faz com que a RLS seja ignorada.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-create-distribute-apps",
    "dominio": "Gerenciar e proteger o Power BI",
    "simulado": "pl-300-bloco01"
  },
  // Questao 64
  {
    "tipo": "unica",
    "texto": "Você precisa conceder a um usuário a capacidade de adicionar membros a um workspace do Power BI. A solução deve seguir o princípio do privilégio mínimo (least privilege).\nQual função você deve atribuir ao usuário?",
    "opcoes": [
      "Visualizador (Viewer)",
      "Administrador (Admin)",
      "Colaborador (Contributor)",
      "Membro (Member)"
    ],
    "resposta": 3,
    "explicacao": "A função Membro (Member) é a função com menor privilégio que permite adicionar outros membros ou usuários com permissões inferiores ao workspace. Visualizador e Colaborador não podem gerenciar membros, e Administrador concede privilégios excessivos (como excluir o workspace ou adicionar outros administradores).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-roles-new-workspaces",
    "dominio": "Gerenciar e proteger o Power BI",
    "simulado": "pl-300-bloco01"
  },
  // Questao 65
  {
    "tipo": "multipla",
    "texto": "Você tem uma consulta do Power BI chamada Sales que importa as colunas: ID, Sale_Date (data e hora da venda), Customer_ID, Delivery_Time (horas decimais), Status (apenas os valores Finished e Canceled) e Canceled_Date (data e hora do cancelamento).\nOs usuários utilizam apenas a parte de data do campo Sale_Date, e somente linhas com Status igual a Finished são usadas na análise.\nVocê precisa reduzir os tempos de carregamento da consulta sem afetar a análise.\nQuais duas ações atingem esse objetivo? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Remover as linhas em que Sales[Status] tenha o valor Canceled.",
      "Remover a coluna Sales[Sale_Date].",
      "Alterar o tipo de dados de Sales[Delivery_Time] para Inteiro.",
      "Dividir Sales[Sale_Date] em colunas separadas de data e hora.",
      "Remover a coluna Sales[Canceled_Date]."
    ],
    "respostas": [0, 4],
    "explicacao": "Filtrar e remover as linhas com Status igual a Canceled reduz o volume de registros carregados sem impactar a análise (que usa apenas pedidos Finished). Remover Sales[Canceled_Date] elimina uma coluna inutilizada, reduzindo o tamanho e o tempo de carregamento do modelo. Remover Sale_Date quebraria a análise, e alterar Delivery_Time para inteiro causaria perda de precisão.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 66
  {
    "tipo": "unica",
    "texto": "Você cria um relatório para analisar transações de clientes de um banco de dados que contém duas tabelas:\n• Customer: CustomerID (chave primária), Name, State, Email.\n• Transaction: TransactionID (chave primária), CustomerID (chave estrangeira), Date, Amount.\nVocê importa as tabelas. Qual relacionamento você deve usar para vincular as tabelas?",
    "opcoes": [
      "Um-para-muitos (1:*) de Transaction para Customer",
      "Um-para-um (1:1) entre Customer e Transaction",
      "Muitos-para-muitos (*:*) entre Customer e Transaction",
      "Um-para-muitos (1:*) de Customer para Transaction"
    ],
    "resposta": 3,
    "explicacao": "Cada cliente (CustomerID único na tabela dimensão Customer) pode realizar múltiplas transações (CustomerID repetido na tabela fato Transaction), caracterizando um relacionamento um-para-muitos (1:*) de Customer para Transaction.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-create-and-manage-relationships",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 67
  {
    "tipo": "unica",
    "texto": "Você tem um conector personalizado que retorna ID, From, To, Subject, Body e Has Attachments para cada e-mail enviado no último ano, totalizando mais de 10 milhões de registros.\nVocê cria um relatório para analisar as redes internas de funcionários com base em para quem eles enviam e-mails.\nVocê precisa impedir que os destinatários do relatório leiam o conteúdo dos e-mails analisados e minimizar o tamanho do modelo.\nO que você deve fazer?",
    "opcoes": [
      "Na exibição de Modelo, definir as colunas Subject e Body como Ocultas (Hidden).",
      "Remover as colunas Subject e Body durante a importação.",
      "Implementar segurança em nível de linha (RLS) para que os destinatários vejam apenas os resultados baseados nos e-mails que enviaram."
    ],
    "resposta": 1,
    "explicacao": "Remover as colunas Subject e Body no Power Query durante a importação atende simultaneamente aos dois requisitos: impede completamente o acesso ao conteúdo dos e-mails (já que esses dados nunca entram no modelo) e reduz drasticamente o tamanho do modelo ao eliminar colunas de texto extenso em 10 milhões de linhas.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 68
  {
    "tipo": "comboboxs",
    "texto": "Você cria um modelo semântico do Power BI que contém a tabela Business Unit com as colunas: Cost Center, Headcount, ID e Name.\nVocê precisa disponibilizar essa tabela como um tipo de dados organizacional no Microsoft Excel.\nComo você deve configurar as propriedades da tabela?",
    "pares": [
      {
        "requisito": "Rótulo de linha (Row label):",
        "opcoes": ["Cost Center", "Headcount", "ID", "Name"],
        "resposta": 3
      },
      {
        "requisito": "Coluna de chave (Key column):",
        "opcoes": ["Cost Center", "Headcount", "ID", "Name"],
        "resposta": 2
      },
      {
        "requisito": "É uma tabela em destaque (Is featured table):",
        "opcoes": ["Não", "Sim"],
        "resposta": 1
      }
    ],
    "explicacao": "Para expor uma tabela do Power BI como tipo de dados organizacional na Galeria de Tipos de Dados do Excel, deve-se habilitar a propriedade É uma tabela em destaque (Is featured table = Sim), definir o Rótulo de linha (Row label) como o campo descritivo amigável (Name) e definir a Coluna de chave (Key column) como o identificador exclusivo de cada linha (ID).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-create-excel-featured-tables",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 69
  {
    "tipo": "multipla",
    "texto": "Você tem um modelo do Power BI com as tabelas Country (Country_Id, Country_Name, Manager, Manager_Email), Calendar (Date, Month Name, Year), Purchase (Country_Id, Purchase Date, Purchase ID, Total Value) e Purchase Detail (Item Name, Purchase ID, Quantity, Unit Price).\nCountry (1) filtra Purchase (*), Calendar (1) filtra Purchase (*), e Purchase (1) possui relacionamento bidirecional com Purchase Detail (*).\nUm gerente pode representar apenas um único país. Você precisa usar segurança em nível de linha (RLS) para que os gerentes vejam apenas os dados do seu respectivo país, minimizando o número de funções RLS.\nQuais duas ações você deve executar?",
    "opcoes": [
      "Criar uma única função que filtre Country[Manager_Email] usando a função DAX USERNAME.",
      "Criar uma única função que filtre Country[Manager_Email] usando a função DAX USEROBJECTID.",
      "Para o relacionamento entre Purchase Detail e Purchase, selecionar Aplicar filtro de segurança em ambas as direções.",
      "Criar uma função para cada país.",
      "Para o relacionamento entre Purchase e Purchase Detail, alterar a Direção do filtro cruzado para Única."
    ],
    "respostas": [0, 2],
    "explicacao": "Usar uma única função RLS dinâmica filtrando `Country[Manager_Email] = USERNAME()` (que no serviço do Power BI retorna o UPN/e-mail do usuário conectado) minimiza o número de funções em vez de criar uma por país. Além disso, habilitar \"Aplicar filtro de segurança em ambas as direções\" no relacionamento bidirecional entre Purchase e Purchase Detail garante a propagação completa da segurança no relacionamento bidirecional.",
    "link": "https://learn.microsoft.com/pt-br/fabric/security/service-admin-row-level-security",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 70
  {
    "tipo": "comboboxs",
    "texto": "Você tem um modelo semântico importado do Power BI no qual uma tabela central Employee se relaciona em relacionamentos um-para-muitos (1:*) com oito tabelas periféricas (SeparationReason, Ethnicity, Date, PayType, BU, AgeGroup, Gender e FP), sendo que todos os relacionamentos estão configurados com filtro cruzado bidirecional.\nComplete cada afirmação com base nesse modelo.",
    "pares": [
      {
        "requisito": "Alterar a configuração [opção] dos relacionamentos melhorará o desempenho das consultas de relatório.",
        "opcoes": [
          "Cardinalidade (Cardinality)",
          "Direção do filtro cruzado (Cross filter direction)",
          "Assumir Integridade Referencial (Assume Referential Integrity)"
        ],
        "resposta": 1
      },
      {
        "requisito": "O modelo de dados está organizado em um(a):",
        "opcoes": [
          "esquema estrela (star schema)",
          "esquema floco de neve (snowflake schema)",
          "tabela desnormalizada (denormalized table)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Alterar a Direção do filtro cruzado de bidirecional para única (das dimensões para a fato) reduz a sobrecarga de avaliação do mecanismo e melhora o desempenho das consultas (Assumir Integridade Referencial aplica-se apenas a DirectQuery). Como uma tabela fato central (Employee) se conecta diretamente a todas as dimensões ao redor sem níveis intermediários, trata-se de um esquema estrela (star schema).",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 71
  {
    "tipo": "comboboxs",
    "texto": "Você tem um modelo do Power BI que contém uma tabela Sales e uma tabela de datas relacionada chamada Date. Sales contém uma medida chamada Total Sales.\nVocê precisa criar a medida `Sales Previous Year` que calcula o total de vendas do mês equivalente do ano anterior.\nComplete a expressão DAX: `Sales Previous Year = <Bloco 1>([Total Sales], <Bloco 2>(<Bloco 3>))`",
    "pares": [
      {
        "requisito": "Bloco 1:",
        "opcoes": ["CALCULATE", "EVALUATE", "SUM", "SUMX"],
        "resposta": 0
      },
      {
        "requisito": "Bloco 2:",
        "opcoes": ["DATESMTD", "PARALLELPERIOD", "SAMEPERIODLASTYEAR", "TOTALMTD"],
        "resposta": 2
      },
      {
        "requisito": "Bloco 3:",
        "opcoes": ["[Date]", "'Date'[Date]", "'Date'[Month]"],
        "resposta": 1
      }
    ],
    "explicacao": "A expressão correta é `CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))`. `CALCULATE` modifica o contexto de filtro da medida `[Total Sales]`, e `SAMEPERIODLASTYEAR` desloca o período atual exatamente um ano para trás recebendo como argumento a coluna de datas `'Date'[Date]`.",
    "link": "https://learn.microsoft.com/pt-br/dax/sameperiodlastyear-function-dax",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 72
  {
    "tipo": "dragdrop",
    "texto": "Você planeja criar um relatório que exibirá dados de vendas do último ano para várias regiões.\nVocê precisa restringir o acesso a linhas individuais dos dados por região usando funções de segurança (RLS).\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Publicar o relatório." },
      { "label": "Atribuir usuários à função." },
      { "label": "Adicionar um filtro ao relatório." },
      { "label": "Criar uma definição de função (role definition)." },
      { "label": "Importar os dados para o Power BI Desktop." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Importar os dados para o Power BI Desktop."],
      "2": ["Criar uma definição de função (role definition)."],
      "3": ["Publicar o relatório."],
      "4": ["Atribuir usuários à função."]
    },
    "explicacao": "No fluxo padrão de RLS do Power BI, primeiro importam-se os dados no Power BI Desktop e criam-se as definições de funções (regras DAX) na guia Modelagem. Somente após publicar o relatório no serviço do Power BI é possível acessar as opções de Segurança do modelo semântico para atribuir usuários ou grupos do Microsoft Entra ID às funções.",
    "link": "https://learn.microsoft.com/pt-br/fabric/security/service-admin-row-level-security",
    "dominio": "Gerenciar e proteger o Power BI",
    "simulado": "pl-300-bloco01"
  },
  // Questao 73
  {
    "tipo": "dragdrop",
    "texto": "Você cria um modelo de dados no Power BI considerado complexo demais pelos desenvolvedores, contendo quatro tabelas:\n• Sales_Region (region_id, name)\n• Region_Manager (region_id, manager_id)\n• Sales_Manager (sales_manager_id, name, region_id)\n• Manager (manager_id, name)\nRelacionamentos: 1:1 entre Sales_Region e Region_Manager; há mais registros em Manager do que em Region_Manager (mas todo registro de Region_Manager tem correspondência em Manager); há mais registros em Sales_Manager do que em Sales_Region (mas todo registro de Sales_Region tem correspondência em Sales_Manager).\nVocê precisa desnormalizar o modelo em uma única tabela, incluindo apenas gerentes associados a uma região de vendas.\nQuais três ações você deve executar em sequência?",
    "itens": [
      { "label": "Mesclar [Region_Manager] e [Manager] usando uma junção interna (inner join)." },
      { "label": "Mesclar [Sales_Manager] e [Sales_Region] usando uma junção esquerda (left join)." },
      { "label": "Mesclar [Sales_Region] e [Sales_Manager] usando uma junção interna (inner join)." },
      { "label": "Mesclar [Sales_Region] e [Sales_Manager] usando uma junção interna como uma nova consulta chamada [Sales_Region_and_Manager]." },
      { "label": "Mesclar [Sales_Region] e [Region_Manager] usando uma junção direita como uma nova consulta chamada [Sales_Region_and_Region_Manager]." },
      { "label": "Mesclar [Sales_Region] e [Region_Manager] usando uma junção interna (inner join)." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Mesclar [Region_Manager] e [Manager] usando uma junção interna (inner join)."],
      "2": ["Mesclar [Sales_Region] e [Sales_Manager] usando uma junção interna (inner join)."],
      "3": ["Mesclar [Sales_Region] e [Region_Manager] usando uma junção interna (inner join)."]
    },
    "explicacao": "Como o objetivo é manter apenas os gerentes associados a uma região de vendas e consolidar tudo na consulta Sales_Region, todas as combinações devem usar junção interna (inner join): primeiro traz-se o nome do gerente de Manager para Region_Manager, mescla-se Sales_Region com Sales_Manager e, por fim, mescla-se Sales_Region com Region_Manager.",
    "link": "https://learn.microsoft.com/pt-br/power-query/merge-queries-inner",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 74
  {
    "tipo": "unica",
    "texto": "Você tem um relatório do Microsoft Power BI com arquivo PBIX de 550 MB acessado em capacidade compartilhada no powerbi.com, usando um modelo semântico importado com uma tabela fato de 12 milhões de linhas atualizada duas vezes ao dia.\nO relatório tem uma única página que contém 15 visuais do AppSource e 10 visuais padrão.\nOs usuários relatam lentidão no carregamento e na interação com os visuais.\nQual solução você deve recomendar para melhorar o desempenho do relatório?",
    "opcoes": [
      "Alterar quaisquer medidas DAX para usar funções iteradoras.",
      "Habilitar interações visuais.",
      "Substituir os visuais padrão por visuais do AppSource.",
      "Dividir os visuais em várias páginas."
    ],
    "resposta": 3,
    "explicacao": "Cada visual em uma página envia consultas ao modelo e consome recursos de renderização no navegador. Ter 25 visuais em uma única página (muitos deles visuais personalizados do AppSource) degrada severamente o desempenho. Dividir os visuais em múltiplas páginas reduz o número de consultas simultâneas e acelera o carregamento.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/power-bi-optimization",
    "dominio": "Visualizar e analisar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 75
  {
    "tipo": "simnao",
    "texto": "Você está criando um modelo de dados importado no Microsoft Power BI para realizar análise de cesta de compras (basket analysis), cujo objetivo é identificar quais produtos costumam ser comprados juntos na mesma transação entre e dentro de territórios de vendas.\nA tabela fato Sales contém as colunas: SalesRowID, ProductKey, OrderDateKey (YYYYMMDD), OrderDate (Datetime), CustomerKey, SalesTerritoryKey, SalesOrderNumber, SalesOrderLineNumber, OrderQuantity, LineTotal, TaxAmt, Freight, LastModified e AuditID. As tabelas de dimensão relacionadas já foram importadas.\nAvalie como otimizar o modelo. Para cada afirmação a seguir, selecione Sim se for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "As colunas SalesRowID e AuditID podem ser removidas do modelo sem prejudicar os objetivos da análise.",
      "Ambas as colunas OrderDateKey e OrderDate são necessárias para realizar a análise de cesta de compras.",
      "A coluna TaxAmt deve manter o número atual de casas decimais para realizar a análise de cesta de compras."
    ],
    "respostas": [true, false, false],
    "explicacao": "1) Verdadeiro: SalesRowID (ID técnico de linha de alta cardinalidade) e AuditID (ID de carga ETL) não agregam valor à análise de cesta e desperdiçam memória, podendo ser removidas. 2) Falso: não é necessário manter ambas as colunas de data na tabela fato — manter apenas OrderDateKey para o relacionamento com a dimensão Date já é suficiente. 3) Falso: o valor de imposto (TaxAmt) não é necessário para identificar quais produtos são comprados juntos na mesma transação.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction",
    "dominio": "Modelar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 76
  {
    "tipo": "unica",
    "texto": "Você tem um modelo de dados do Microsoft Power BI com três tabelas: Orders, Date e City, com relacionamentos um-para-muitos de Date para Orders e de City para Orders.\nO modelo contém duas funções de segurança em nível de linha (RLS):\n• Role1: `City[State Province] = \"Kentucky\"`\n• Role2: `Date[Calendar Year] = 2020`\nSe um usuário for membro tanto de Role1 quanto de Role2, quais dados ele verá em um relatório que usa esse modelo?",
    "opcoes": [
      "O usuário verá os dados cujo valor de State Province seja Kentucky OU cujo Calendar Year seja 2020.",
      "O usuário receberá um erro e não conseguirá ver os dados no relatório.",
      "O usuário verá apenas os dados cujo valor de State Province seja Kentucky.",
      "O usuário verá apenas os dados cujo valor de State Province seja Kentucky E cujo Calendar Year seja 2020."
    ],
    "resposta": 0,
    "explicacao": "No Power BI, quando um usuário pertence a múltiplas funções de RLS, as regras são aditivas (operador lógico OU / união dos filtros), e não restritivas (E). Assim, o usuário verá todas as linhas referentes a Kentucky ou ao ano de 2020.",
    "link": "https://learn.microsoft.com/pt-br/power-bi/guidance/rls-guidance",
    "dominio": "Gerenciar e proteger o Power BI",
    "simulado": "pl-300-bloco01"
  },
  // Questao 77
  {
    "tipo": "unica",
    "texto": "Você está modelando dados no Microsoft Power BI. Parte do modelo é uma grande tabela do Microsoft SQL Server chamada Order com mais de 100 milhões de registros.\nDurante o processo de desenvolvimento, você precisa importar apenas uma amostra dos dados da tabela Order.\nSolução: No Power Query Editor, você importa a tabela e depois adiciona uma etapa de filtro à consulta.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "No gabarito padrão dessa série de questões, considera-se que importar a tabela inteira antes de filtrar carregaria o volume completo na etapa inicial, sendo preferível restringir o conjunto de registros diretamente na origem por meio de uma cláusula WHERE na instrução SQL nativa.",
    "link": "https://learn.microsoft.com/pt-br/power-query/native-database-query",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 78
  {
    "tipo": "unica",
    "texto": "Você está modelando dados no Microsoft Power BI. Parte do modelo é uma grande tabela do Microsoft SQL Server chamada Order com mais de 100 milhões de registros.\nDurante o processo de desenvolvimento, você precisa importar apenas uma amostra dos dados da tabela Order.\nSolução: Você escreve uma expressão DAX que usa a função FILTER.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 1,
    "explicacao": "O DAX atua apenas sobre dados que já foram importados para o modelo semântico em memória; ele não reduz nem filtra a quantidade de registros trazidos do SQL Server durante a importação. Para importar uma amostra, a filtragem deve ocorrer na consulta à fonte de dados (como uma cláusula WHERE em SQL).",
    "link": "https://learn.microsoft.com/pt-br/power-query/native-database-query",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 79
  {
    "tipo": "unica",
    "texto": "Você está modelando dados no Microsoft Power BI. Parte do modelo é uma grande tabela do Microsoft SQL Server chamada Order com mais de 100 milhões de registros.\nDurante o processo de desenvolvimento, você precisa importar apenas uma amostra dos dados da tabela Order.\nSolução: Você adiciona uma cláusula WHERE à instrução SQL.\nIsso atende ao objetivo?",
    "opcoes": ["Sim", "Não"],
    "resposta": 0,
    "explicacao": "Adicionar uma cláusula WHERE na instrução SQL nativa nas opções avançadas do conector do SQL Server filtra os registros diretamente no banco de dados antes da transferência, garantindo que apenas a amostra desejada seja importada para o Power BI Desktop durante o desenvolvimento.",
    "link": "https://learn.microsoft.com/pt-br/power-query/native-database-query",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  },
  // Questao 80
  {
    "tipo": "dragdrop",
    "texto": "Você está preparando um relatório financeiro no Power BI a partir de uma planilha do Excel no Power Query Editor com cabeçalhos genéricos (Column1 a Column6):\n• Linha 1: Measure, 2016, 2017, 2018, 2019, 2020\n• Linha 2: Revenue, 0.5, 0.6, 0.55, 0.61, 0.42\n• Linha 3: Overheads, 0.11, 0.3304, 0.1670, 0.3601, 0.1831\n• Linha 4: Cost of Goods, 0.2043, 0.1658, 0.25, 0.17, 0.1090\nVocê precisa preparar os dados para dar suporte a visualizações que incluam todas as medidas ao longo do tempo e cálculos ano a ano (year-over-year).\nQuais quatro ações você deve executar em sequência?",
    "itens": [
      { "label": "Usar cabeçalhos como a primeira linha." },
      { "label": "Renomear a coluna Measure como Year." },
      { "label": "Renomear a coluna Attribute como Year." },
      { "label": "Usar a primeira linha como cabeçalho." },
      { "label": "Transpor a tabela." },
      { "label": "Transformar todas as colunas em linhas, exceto Measure (Unpivot all the columns other than Measure)." },
      { "label": "Alterar o tipo de dados da coluna Year para Data (Date)." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Usar a primeira linha como cabeçalho."],
      "2": ["Transformar todas as colunas em linhas, exceto Measure (Unpivot all the columns other than Measure)."],
      "3": ["Renomear a coluna Attribute como Year."],
      "4": ["Alterar o tipo de dados da coluna Year para Data (Date)."]
    },
    "explicacao": "Primeiro promove-se a primeira linha a cabeçalho para expor Measure e os anos (2016–2020). Em seguida, aplica-se Unpivot nas colunas exceto Measure para transformar os anos em linhas, renomeia-se Attribute para Year e converte-se a coluna Year para o tipo Data para habilitar análises temporais.",
    "link": "https://learn.microsoft.com/pt-br/power-query/unpivot-column",
    "dominio": "Preparar os dados",
    "simulado": "pl-300-bloco01"
  }
];