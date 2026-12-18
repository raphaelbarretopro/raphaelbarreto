# Simulado grátis da AB-731, gerado por ferramentas/importa_bloco.py a partir de ab-731.js (questões 1,2,3,5,6,7,8,9,10,11,12,13,16,17,18,20,21,23,29,30)
# Não edite à mão: corrija o bloco e importe de novo.
CODIGO = 'AB-731'
QUESTOES = [{'assunto': 'Identificar oportunidades nos apps e serviços de IA da Microsoft',
  'pergunta': 'Qual é um benefício principal de usar o Microsoft Foundry para esse projeto?',
  'antes': [('p', 'Sua empresa planeja criar uma solução de IA generativa baseada em dados internos.'),
            ('p', 'Você recomenda usar o Microsoft Foundry como ponto de partida para desenvolver e gerenciar a solução.')],
  'depois': [],
  'expl': 'O Microsoft Foundry (também conhecido como Azure AI Foundry) é uma plataforma unificada projetada para gerenciar todo o ciclo de vida de soluções de IA generativa em '
          'escala corporativa, aproveitando a infraestrutura do Azure com catálogo de modelos, fluxos de prompt e observabilidade integrados. Ele não elimina a seleção ou '
          'configuração de modelos — pelo contrário, oferece um catálogo para comparar, ajustar e escolher o melhor modelo para o cenário. Além disso, é voltado principalmente '
          'para desenvolvedores e equipes técnicas (pro-code), enquanto soluções low-code ou voltadas a usuários de negócios pertencem a ferramentas como o Microsoft Copilot '
          'Studio e o Power Platform.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/what-is-azure-ai-foundry'],
  'tipo': 'unica',
  'ops': [('Fornece uma plataforma escalável para desenvolver e implantar soluções de IA generativa.', True, ''),
          ('Elimina a necessidade de selecionar ou configurar o modelo de IA subjacente.', False, ''),
          ('Permite que usuários de negócios criem soluções de IA generativa.', False, ''),
          ('Oferece uma plataforma low-code para desenvolver soluções de IA generativa.', False, '')]},
 {'assunto': 'Identificar oportunidades nos apps e serviços de IA da Microsoft',
  'pergunta': 'Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.',
  'antes': [],
  'depois': [],
  'expl': 'Todas as afirmações são verdadeiras. Primeiro, o Microsoft Foundry (Azure AI Foundry) oferece recursos empresariais de segurança, governança e conformidade, como '
          'controle de acesso baseado em função (RBAC), isolamento de rede e ferramentas de IA responsável. Segundo, por ser executado sobre a infraestrutura de nuvem do Azure, '
          'fornece escalabilidade elástica e recursos gerenciados que acompanham o crescimento da demanda. Terceiro, seu catálogo de modelos inclui modelos multimodais e de visão '
          'computacional (como modelos da família GPT com visão, Phi-vision e serviços de Azure AI Vision) capazes de executar tarefas de reconhecimento de imagem.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-foundry/what-is-azure-ai-foundry'],
  'tipo': 'simnao',
  'itens': [('O Microsoft Foundry ajuda as organizações a criar e gerenciar com segurança soluções de IA generativa em um ambiente governado.', True, ''),
            ('O Microsoft Foundry fornece escalabilidade integrada para permitir que as organizações expandam cargas de trabalho de IA conforme o uso aumenta.', True, ''),
            ('O Microsoft Foundry pode ser usado para tarefas de reconhecimento de imagem e visão computacional.', True, '')]},
 {'assunto': 'Identificar oportunidades nos apps e serviços de IA da Microsoft',
  'pergunta': 'Complete a frase corretamente.',
  'antes': [],
  'depois': [],
  'expl': 'O Azure Machine Learning é o serviço indicado para treinar, validar, implantar e monitorar modelos personalizados de aprendizado de máquina, incluindo modelos de '
          'regressão e previsão de séries temporais (como previsão de demanda sobre dados tabulares históricos de vendas). O Azure AI Search é um serviço de busca e indexação '
          '(vetorial e textual), não de treinamento de modelos preditivos. O Azure OpenAI foca em modelos de linguagem grandes (LLMs) e geração de conteúdo, enquanto o Microsoft '
          'Foundry é voltado principalmente à criação e governança de soluções de IA generativa e agentes.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/machine-learning/overview-what-is-azure-machine-learning'],
  'frase': 'Você usa ___ para treinar um modelo que preverá a demanda de produtos com base em dados históricos de vendas.',
  'tipo': 'lista',
  'ops': ['o Azure Machine Learning', 'o Azure AI Search', 'o Azure OpenAI', 'o Microsoft Foundry'],
  'certa': 0,
  'porques': ['', '', '', '']},
 {'assunto': 'Identificar oportunidades nos apps e serviços de IA da Microsoft',
  'pergunta': 'O que você deve fazer primeiro?',
  'antes': [('p', 'Você precisa criar um modelo personalizado do Azure Machine Learning. Os dados usados para treinar o modelo são consistentes e uniformes.')],
  'depois': [],
  'expl': 'Mesmo quando os dados são consistentes e uniformes, preparar os dados de treinamento é sempre a primeira etapa obrigatória no fluxo de trabalho do Azure Machine '
          'Learning. Essa fase inclui validação de valores ausentes, formatação adequada ao algoritmo, engenharia de recursos e divisão entre conjuntos de treinamento e '
          'validação. Somente após a preparação dos dados é possível treinar o modelo, avaliar seu desempenho, ajustar hiperparâmetros e, por fim, implantá-lo em produção.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/machine-learning/how-to-prepare-data'],
  'tipo': 'unica',
  'ops': [('Preparar os dados de treinamento.', True, ''),
          ('Avaliar o modelo.', False, ''),
          ('Treinar o modelo.', False, ''),
          ('Ajustar hiperparâmetros.', False, ''),
          ('Implantar o modelo.', False, '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'O que você deve fazer? Mais de uma opção de resposta pode atingir o objetivo. Selecione a MELHOR resposta.',
  'antes': [('p', 'Sua empresa usa um modelo de IA generativa sem raciocínio (non-reasoning) para criar conteúdo textual.'),
            ('p', 'Você descobre que as respostas do modelo são inconsistentes e NÃO atendem às expectativas.'),
            ('p', 'Você precisa melhorar os prompts.')],
  'depois': [],
  'expl': 'Adicionar contexto, fontes de referência e expectativas claras (como tom, formato e público-alvo) reduz a ambiguidade e orienta diretamente o modelo a gerar saídas '
          'consistentes e alinhadas ao objetivo de negócios. Embora exemplos possam ajudar em alguns casos, exemplos extensos tornam o prompt excessivamente longo e podem limitar '
          'a generalização. Inserir jargões técnicos sem necessidade pode confundir o modelo, e incluir apenas um requisito conciso deixa lacunas que levam a respostas genéricas.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering'],
  'tipo': 'unica',
  'ops': [('Fornecer aos prompts exemplos extensos da saída esperada.', False, ''),
          ('Adicionar o contexto, as fontes e as expectativas aos prompts.', True, ''),
          ('Usar termos técnicos nos prompts para aprimorar a compreensão da IA.', False, ''),
          ('Adicionar apenas um único requisito conciso aos prompts.', False, '')]},
 {'assunto': 'Definir a estratégia de implementação e adoção',
  'pergunta': 'Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.',
  'antes': [],
  'depois': [],
  'expl': 'A primeira afirmação é falsa porque modelos de IA generativa geram saídas de forma probabilística e podem produzir alucinações ou informações desatualizadas mesmo '
          'quando treinados em grandes volumes de dados. A segunda afirmação é verdadeira, pois mecanismos de IA responsável — como filtros de conteúdo, detecção de toxicidade e '
          'proteções de prompt — atuam para bloquear conteúdos prejudiciais ou ofensivos. A terceira afirmação é falsa porque vieses sutis ainda podem surgir durante o '
          'treinamento ou a inferência; práticas de IA responsável mitigam o viés, mas não garantem eliminação total.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/content-safety/overview'],
  'tipo': 'simnao',
  'itens': [('Um modelo de IA generativa garante respostas factualmente precisas se o modelo for treinado em um grande conjunto de dados.', False, ''),
            ('A filtragem de conteúdo e as salvaguardas de IA responsável ajudam um modelo de IA generativa a gerar conteúdo seguro e inofensivo.', True, ''),
            ('Um modelo de IA generativa sempre produz resultados justos e imparciais quando os dados de treinamento foram devidamente preparados e revisados quanto à equidade.',
             False,
             '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Complete a frase corretamente.',
  'antes': [],
  'depois': [],
  'expl': 'A IA generativa caracteriza-se por aprender padrões em grandes conjuntos de dados para produzir conteúdo novo e original, como texto, imagens, áudio, código ou vídeo. '
          'Em contraste, a IA preditiva utiliza dados históricos para estimar resultados ou tendências futuras, enquanto a análise prescritiva recomenda ações específicas para '
          'otimizar decisões.',
  'fonte': ['https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/'],
  'frase': 'Uma solução de IA ___ reconhece padrões em conjuntos de dados grandes e complexos para criar conteúdo novo e original.',
  'tipo': 'lista',
  'ops': ['prescritiva', 'preditiva', 'generativa'],
  'certa': 2,
  'porques': ['', '', '']},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'O que você deve recomendar?',
  'antes': [('p', 'Sua empresa planeja usar IA generativa para ajudar gerentes de projetos e engenheiros a trabalhar com plantas de construção armazenadas como arquivos PDF.'),
            ('p', 'Você precisa recomendar uma solução de IA generativa que atenda aos seguintes requisitos de negócios:'),
            ('lista',
             ['Processe imagens e texto',
              'Resuma o projeto de uma edificação',
              'Responda às perguntas dos usuários sobre o projeto de uma edificação',
              'Extraia informações das plantas, como a localização dos sistemas elétricos, de aquecimento e hidráulicos'])],
  'depois': [],
  'expl': 'Uma solução multimodal é capaz de processar simultaneamente diferentes tipos de entrada — como imagens (desenhos técnicos e diagramas das plantas) e texto (legendas e '
          'anotações) — para interpretar o layout visual, responder a perguntas, resumir o projeto e identificar a localização de sistemas prediais. O OCR apenas extrai texto de '
          'imagens sem interpretar desenhos ou responder perguntas; soluções apenas de preenchimento de texto não enxergam elementos visuais; e o resumo tradicional de documentos '
          'foca apenas na condensação de texto.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/models'],
  'tipo': 'unica',
  'ops': [('uma solução multimodal', True, ''),
          ('uma solução de reconhecimento óptico de caracteres (OCR)', False, ''),
          ('uma solução de preenchimento de texto (text completion)', False, ''),
          ('uma solução de resumo de documentos', False, '')]},
 {'assunto': 'Identificar oportunidades nos apps e serviços de IA da Microsoft',
  'pergunta': 'Em qual cenário o Azure Machine Learning tem maior probabilidade de gerar valor estratégico para uma organização?',
  'antes': [],
  'depois': [],
  'expl': 'Prever a demanda por categoria de produto a partir de dados históricos de vendas é um caso de uso clássico e estratégico do Azure Machine Learning, que fornece '
          'pipelines de aprendizado de máquina automatizado (AutoML), modelos de séries temporais, controle de versões e implantação escalável para apoiar planejamento de estoque '
          'e receita. Digitalizar processos em papel envolve automação ou serviços como o Azure AI Document Intelligence; inserir dados manualmente em planilhas não explora '
          'modelagem preditiva; e enviar e-mails por localização pode ser resolvido com regras simples de segmentação.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/machine-learning/how-to-auto-train-forecast'],
  'tipo': 'unica',
  'ops': [('Usar dados históricos de vendas para prever a demanda entre categorias de produtos.', True, ''),
          ('Digitalizar um processo baseado em papel para reduzir erros.', False, ''),
          ('Inserir feedback de clientes em uma planilha para entender o sentimento.', False, ''),
          ('Enviar e-mails personalizados aos clientes com base na localização do cliente.', False, '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Complete a frase corretamente.',
  'antes': [],
  'depois': [],
  'expl': 'O objetivo central da IA generativa é gerar novos conteúdos originais — como textos, imagens, código ou áudio — com base nos padrões aprendidos durante o treinamento. '
          'Analisar tendências e classificar fontes de dados corresponde a tarefas analíticas ou de classificação tradicional, enquanto fazer previsões sobre dados históricos é o '
          'foco principal da IA preditiva e do aprendizado de máquina supervisionado.',
  'fonte': ['https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/'],
  'frase': 'O principal objetivo da IA generativa é ___',
  'tipo': 'lista',
  'ops': ['analisar tendências e classificar fontes de dados.', 'criar novo conteúdo, como texto, imagens ou código.', 'fazer previsões com base em dados históricos.'],
  'certa': 1,
  'porques': ['', '', '']},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Complete a frase corretamente.',
  'antes': [],
  'depois': [],
  'expl': 'Dados de ancoragem (grounding) de alta qualidade fornecem ao modelo uma base confiável e verificável em tempo de execução, reduzindo alucinações e melhorando a '
          'precisão e a confiabilidade das respostas. No entanto, isso não garante 100% de exatidão factual em todos os casos, não aumenta a velocidade de processamento (pode até '
          'adicionar pequena latência ao enviar mais contexto) e não altera o tamanho de armazenamento necessário para hospedar os pesos do modelo base.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/use-your-data'],
  'frase': 'Usar dados de ancoragem (grounding) de alta qualidade em uma solução de IA generativa ___',
  'tipo': 'lista',
  'ops': ['garante que todas as respostas sejam factualmente precisas.',
          'aumenta o desempenho de um modelo de IA.',
          'melhora a precisão e a confiabilidade das previsões e saídas da IA.',
          'aumenta a quantidade de armazenamento necessária para hospedar um modelo de IA.'],
  'certa': 2,
  'porques': ['', '', '', '']},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Complete a frase corretamente.',
  'antes': [],
  'depois': [],
  'expl': 'A engenharia de prompt consiste em projetar e refinar instruções, contexto e critérios enviados a um modelo de IA generativa para obter respostas precisas, úteis e '
          'adequadas ao contexto. Ela atua durante a inferência e não se confunde com integração de sistemas em fluxos de trabalho, revisão/moderação posterior das saídas ou '
          'treinamento e desenvolvimento da arquitetura interna do modelo.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering'],
  'frase': 'A engenharia de prompt (prompt engineering) é o processo de ___',
  'tipo': 'lista',
  'ops': ['integrar ferramentas alimentadas por IA em fluxos de trabalho empresariais.',
          'identificar e corrigir erros em conteúdo gerado por IA.',
          'projetar, desenvolver e treinar modelos de IA generativa para produzir conteúdo contextualmente relevante.',
          'elaborar instruções claras para orientar soluções de IA generativa na geração de conteúdo adequado ao contexto.'],
  'certa': 3,
  'porques': ['', '', '', '']},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Qual descrição você deve usar?',
  'antes': [('p', 'Você planeja se reunir com um grupo de partes interessadas (stakeholders) para discutir como a IA generativa pode beneficiar sua empresa.'),
            ('p', 'Você precisa fornecer às partes interessadas uma descrição relevante de IA generativa durante a reunião.')],
  'depois': [],
  'expl': 'A descrição mais adequada para stakeholders destaca a capacidade central da IA generativa de criar respostas e novos conteúdos a partir de prompts em linguagem natural '
          'fornecidos pelo usuário. Embora também possa traduzir textos, a tradução é uma tarefa específica (tradicionalmente atendida por modelos de tradução automática). Prever '
          'tendências futuras descreve a IA preditiva, e recomendar itens com base em comportamento refere-se a sistemas de recomendação.',
  'fonte': ['https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/'],
  'tipo': 'unica',
  'ops': [('A IA generativa é projetada para gerar respostas com base nos prompts em linguagem natural de um usuário.', True, ''),
          ('A IA generativa é projetada para traduzir documentos para outros idiomas.', False, ''),
          ('A IA generativa é projetada para prever tendências futuras com base em dados históricos.', False, ''),
          ('A IA generativa é projetada para recomendar produtos com base no comportamento do usuário.', False, '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.',
  'antes': [],
  'depois': [],
  'expl': 'A primeira afirmação é falsa porque prever tendências numéricas de vendas é uma tarefa de análise preditiva e previsão de séries temporais, mais bem atendida por '
          'modelos tradicionais de aprendizado de máquina (como no Azure Machine Learning). A segunda afirmação é verdadeira, pois resumir documentos longos — como políticas, '
          'contratos e relatórios — é um dos casos de uso mais comuns da IA generativa. A terceira afirmação também é verdadeira, visto que modelos generativos transformam '
          'especificações estruturadas em descrições de produtos em linguagem natural.',
  'fonte': ['https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/'],
  'tipo': 'simnao',
  'itens': [('Uma solução de IA generativa é adequada para prever tendências de vendas do próximo trimestre.', False, ''),
            ('Uma solução de IA generativa pode resumir documentos de políticas extensos.', True, ''),
            ('Uma solução de IA generativa pode criar descrições de produtos a partir de especificações de produtos.', True, '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Qual afirmação descreve com precisão a diferença entre um modelo de IA generativa pré-treinado (pretrained) e um modelo de IA generativa com ajuste fino '
              '(fine-tuned)?',
  'antes': [],
  'depois': [],
  'expl': 'Um modelo pré-treinado (modelo base) passa por treinamento inicial em grandes volumes de dados amplos e variados para adquirir compreensão geral da linguagem. Já o '
          'ajuste fino (fine-tuning) parte desse modelo pré-treinado e realiza treinamento adicional com um conjunto de dados menor e especializado, adaptando o comportamento do '
          'modelo a um domínio, estilo ou tarefa específica. As demais opções invertem os papéis ou afirmam incorretamente que o pré-treinamento é mais rápido ou exige '
          'necessariamente dados rotulados.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/ai-services/openai/how-to/fine-tuning'],
  'tipo': 'unica',
  'ops': [('Um modelo pré-treinado requer dados rotulados, enquanto um modelo com ajuste fino não requer.', False, ''),
          ('Um modelo pré-treinado é mais rápido de treinar do que um modelo com ajuste fino porque o modelo pré-treinado usa menos parâmetros.', False, ''),
          ('Um modelo pré-treinado é treinado em conjuntos de dados amplos, enquanto um modelo com ajuste fino é adaptado para ter um bom desempenho em um conjunto de dados mais '
           'restrito e específico de um domínio.',
           True,
           ''),
          ('Um modelo pré-treinado é otimizado para uma tarefa específica, enquanto um modelo com ajuste fino é projetado para uso geral.', False, '')]},
 {'assunto': 'Definir a estratégia de implementação e adoção',
  'pergunta': 'Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.',
  'antes': [],
  'depois': [],
  'expl': 'Todas as afirmações são verdadeiras. A desconfiança em relação à privacidade, à segurança e à precisão das saídas é um dos principais obstáculos para que usuários e '
          'líderes adotem soluções de IA. Da mesma forma, dados incompletos, desatualizados ou enviesados comprometem diretamente os resultados e levam projetos de IA ao '
          'fracasso. Por fim, iniciativas de adoção têm muito mais sucesso quando envolvem desde o início áreas de negócios (garantindo valor prático) e de conformidade/jurídico '
          '(garantindo governança, ética e aderência regulatória).',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/scenarios/ai/strategy'],
  'tipo': 'simnao',
  'itens': [('A falta de confiança na segurança e na precisão das soluções de IA é uma barreira comum à adoção de IA.', True, ''),
            ('Os esforços de adoção de IA frequentemente falham quando as organizações ignoram a importância de dados de alta qualidade.', True, ''),
            ('A adoção de IA é mais bem-sucedida quando implementada com partes interessadas (stakeholders) de negócios e conformidade.', True, '')]},
 {'assunto': 'Identificar oportunidades nos apps e serviços de IA da Microsoft',
  'pergunta': 'Qual é uma possível causa do problema?',
  'antes': [('p', 'Sua empresa cria um modelo personalizado do Azure Machine Learning que usa um assistente de IA generativa.'),
            ('p', 'O modelo inicialmente entrega ótimos resultados. No entanto, seis meses depois, as previsões do modelo tornam-se visivelmente menos precisas.')],
  'depois': [],
  'expl': 'A degradação gradual da precisão após um período inicial de bom desempenho é tipicamente causada por mudanças na distribuição dos dados de entrada ao longo do tempo — '
          'fenômeno conhecido como desvio de dados (data drift) ou desvio de conceito (concept drift). Falta de recursos de computação pode afetar a latência ou a taxa de '
          'transferência, mas não reduz a precisão estatística das previsões. Se o modelo tivesse sido treinado incorretamente, a baixa precisão teria sido percebida logo após a '
          'implantação.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/machine-learning/how-to-monitor-model-performance'],
  'tipo': 'unica',
  'ops': [('O modelo requer recursos de computação adicionais.', False, ''),
          ('Os dados de entrada mudaram ao longo do tempo.', True, ''),
          ('O modelo foi treinado incorretamente.', False, '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.',
  'antes': [],
  'depois': [],
  'expl': 'A primeira afirmação é falsa, pois uma das principais vantagens da arquitetura RAG é justamente utilizar dados proprietários sem precisar retreinar ou fazer ajuste '
          'fino no LLM. A segunda afirmação é verdadeira porque a RAG ancora o modelo em fatos recuperados de fontes confiáveis, reduzindo alucinações e aumentando a relevância '
          'contextual. A terceira afirmação também é verdadeira: no momento da consulta (em tempo de execução), o sistema busca trechos relevantes em repositórios externos e os '
          'envia como contexto ao modelo.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/search/retrieval-augmented-generation-overview'],
  'tipo': 'simnao',
  'itens': [('Arquiteturas de Geração Aumentada por Recuperação (RAG) exigem que um modelo de linguagem grande (LLM) seja retreinado em dados proprietários.', False, ''),
            ('A Geração Aumentada por Recuperação (RAG) ancora um modelo de linguagem para produzir respostas mais factuais e relevantes ao contexto.', True, ''),
            ('A Geração Aumentada por Recuperação (RAG) recupera informações de fontes de conhecimento externas em tempo de execução em vez de depender exclusivamente do '
             'conhecimento de um modelo de IA generativa.',
             True,
             '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Qual recurso melhor descreve um benefício do uso de IA generativa para esse projeto? Mais de uma opção de resposta pode atingir o objetivo. Selecione a MELHOR '
              'resposta.',
  'antes': [('p', 'Sua empresa planeja usar IA generativa para ajudar a criar um site que exibirá vários produtos existentes.')],
  'depois': [],
  'expl': 'Como o objetivo do site é exibir produtos já existentes, o maior benefício direto da IA generativa é transformar especificações técnicas estruturadas em descrições de '
          'produtos atraentes e prontas para publicação em escala. Projetar um novo produto não atende ao requisito de exibir itens existentes; traduzir descrições é um benefício '
          'secundário que também pode ser atendido por serviços dedicados de tradução automática (como o Azure AI Translator); e analisar vendas para identificar padrões pertence '
          'à análise preditiva e ao Business Intelligence.',
  'fonte': ['https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/'],
  'tipo': 'unica',
  'ops': [('criar descrições de produtos com base nas especificações dos produtos', True, ''),
          ('projetar um novo produto com base nos requisitos dos clientes', False, ''),
          ('traduzir descrições de produtos para um idioma diferente', False, ''),
          ('analisar vendas de produtos para identificar padrões e tendências', False, '')]},
 {'assunto': 'Identificar o valor de negócio da IA generativa',
  'pergunta': 'Complete a frase corretamente.',
  'antes': [],
  'depois': [],
  'expl': 'A diferença fundamental entre os dois tipos de IA está no propósito: a IA generativa cria conteúdo novo e original (como textos, imagens, código ou áudio), enquanto a '
          'IA preditiva analisa dados históricos para prever resultados, classificar registros ou estimar tendências futuras. A IA generativa geralmente requer conjuntos de dados '
          'massivos (não menores), e a precisão depende da qualidade dos dados e da adequação ao caso de uso, não do fato de ser generativa.',
  'fonte': ['https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/'],
  'frase': 'A principal diferença entre a IA generativa e a IA preditiva é que a IA generativa ___',
  'tipo': 'lista',
  'ops': ['usa um conjunto de dados menor.', 'produz resultados mais precisos.', 'pode produzir conteúdo novo e original.'],
  'certa': 2,
  'porques': ['', '', '']}]
