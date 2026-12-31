export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Sua empresa planeja criar uma solução de IA generativa baseada em dados internos.\nVocê recomenda usar o Microsoft Foundry como ponto de partida para desenvolver e gerenciar a solução.\nQual é um benefício principal de usar o Microsoft Foundry para esse projeto?",
    "opcoes": [
      "Fornece uma plataforma escalável para desenvolver e implantar soluções de IA generativa.",
      "Elimina a necessidade de selecionar ou configurar o modelo de IA subjacente.",
      "Permite que usuários de negócios criem soluções de IA generativa.",
      "Oferece uma plataforma low-code para desenvolver soluções de IA generativa."
    ],
    "resposta": 0,
    "explicacao": "O Microsoft Foundry (também conhecido como Azure AI Foundry) é uma plataforma unificada projetada para gerenciar todo o ciclo de vida de soluções de IA generativa em escala corporativa, aproveitando a infraestrutura do Azure com catálogo de modelos, fluxos de prompt e observabilidade integrados. Ele não elimina a seleção ou configuração de modelos — pelo contrário, oferece um catálogo para comparar, ajustar e escolher o melhor modelo para o cenário. Além disso, é voltado principalmente para desenvolvedores e equipes técnicas (pro-code), enquanto soluções low-code ou voltadas a usuários de negócios pertencem a ferramentas como o Microsoft Copilot Studio e o Power Platform.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/what-is-azure-ai-foundry",
    "dominio": "Descrever as plataformas e soluções de IA da Microsoft",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 02
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "O Microsoft Foundry ajuda as organizações a criar e gerenciar com segurança soluções de IA generativa em um ambiente governado.",
      "O Microsoft Foundry fornece escalabilidade integrada para permitir que as organizações expandam cargas de trabalho de IA conforme o uso aumenta.",
      "O Microsoft Foundry pode ser usado para tarefas de reconhecimento de imagem e visão computacional."
    ],
    "respostas": [true, true, true],
    "explicacao": "Todas as afirmações são verdadeiras. Primeiro, o Microsoft Foundry (Azure AI Foundry) oferece recursos empresariais de segurança, governança e conformidade, como controle de acesso baseado em função (RBAC), isolamento de rede e ferramentas de IA responsável. Segundo, por ser executado sobre a infraestrutura de nuvem do Azure, fornece escalabilidade elástica e recursos gerenciados que acompanham o crescimento da demanda. Terceiro, seu catálogo de modelos inclui modelos multimodais e de visão computacional (como modelos da família GPT com visão, Phi-vision e serviços de Azure AI Vision) capazes de executar tarefas de reconhecimento de imagem.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/what-is-azure-ai-foundry",
    "dominio": "Descrever as plataformas e soluções de IA da Microsoft",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 03
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: Você usa <combobox> para treinar um modelo que preverá a demanda de produtos com base em dados históricos de vendas.",
    "opcoes": [
      "Escolha uma opção",
      "o Azure Machine Learning",
      "o Azure AI Search",
      "o Azure OpenAI",
      "o Microsoft Foundry"
    ],
    "resposta": 1,
    "explicacao": "O Azure Machine Learning é o serviço indicado para treinar, validar, implantar e monitorar modelos personalizados de aprendizado de máquina, incluindo modelos de regressão e previsão de séries temporais (como previsão de demanda sobre dados tabulares históricos de vendas). O Azure AI Search é um serviço de busca e indexação (vetorial e textual), não de treinamento de modelos preditivos. O Azure OpenAI foca em modelos de linguagem grandes (LLMs) e geração de conteúdo, enquanto o Microsoft Foundry é voltado principalmente à criação e governança de soluções de IA generativa e agentes.",
    "link": "https://learn.microsoft.com/pt-br/azure/machine-learning/overview-what-is-azure-machine-learning",
    "dominio": "Descrever as plataformas e soluções de IA da Microsoft",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 04
  {
    "tipo": "unica",
    "texto": "Qual requisito de negócios está mais intimamente relacionado à ancoragem (grounding) de um modelo de IA generativa?",
    "opcoes": [
      "oferecer suporte a vários idiomas",
      "medir o número de interações de usuários por dia",
      "permitir que os usuários interajam usando consultas em linguagem natural",
      "garantir que fontes de dados verificadas da empresa sejam usadas para a geração de respostas"
    ],
    "resposta": 3,
    "explicacao": "A ancoragem (grounding) consiste em vincular as respostas de um modelo de IA generativa a fontes de dados verificadas, confiáveis e atualizadas da organização, reduzindo alucinações e aumentando a precisão factual. O suporte a vários idiomas refere-se à capacidade multilíngue do modelo, a medição de interações diárias é uma métrica operacional de uso e a interação por linguagem natural trata apenas da usabilidade da interface, sem garantir a veracidade das fontes utilizadas.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/use-your-data",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 05
  {
    "tipo": "unica",
    "texto": "Você precisa criar um modelo personalizado do Azure Machine Learning. Os dados usados para treinar o modelo são consistentes e uniformes.\nO que você deve fazer primeiro?",
    "opcoes": [
      "Preparar os dados de treinamento.",
      "Avaliar o modelo.",
      "Treinar o modelo.",
      "Ajustar hiperparâmetros.",
      "Implantar o modelo."
    ],
    "resposta": 0,
    "explicacao": "Mesmo quando os dados são consistentes e uniformes, preparar os dados de treinamento é sempre a primeira etapa obrigatória no fluxo de trabalho do Azure Machine Learning. Essa fase inclui validação de valores ausentes, formatação adequada ao algoritmo, engenharia de recursos e divisão entre conjuntos de treinamento e validação. Somente após a preparação dos dados é possível treinar o modelo, avaliar seu desempenho, ajustar hiperparâmetros e, por fim, implantá-lo em produção.",
    "link": "https://learn.microsoft.com/pt-br/azure/machine-learning/how-to-prepare-data",
    "dominio": "Descrever as plataformas e soluções de IA da Microsoft",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 06
  {
    "tipo": "unica",
    "texto": "Sua empresa usa um modelo de IA generativa sem raciocínio (non-reasoning) para criar conteúdo textual.\nVocê descobre que as respostas do modelo são inconsistentes e NÃO atendem às expectativas.\nVocê precisa melhorar os prompts.\nO que você deve fazer? Mais de uma opção de resposta pode atingir o objetivo. Selecione a MELHOR resposta.",
    "opcoes": [
      "Fornecer aos prompts exemplos extensos da saída esperada.",
      "Adicionar o contexto, as fontes e as expectativas aos prompts.",
      "Usar termos técnicos nos prompts para aprimorar a compreensão da IA.",
      "Adicionar apenas um único requisito conciso aos prompts."
    ],
    "resposta": 1,
    "explicacao": "Adicionar contexto, fontes de referência e expectativas claras (como tom, formato e público-alvo) reduz a ambiguidade e orienta diretamente o modelo a gerar saídas consistentes e alinhadas ao objetivo de negócios. Embora exemplos possam ajudar em alguns casos, exemplos extensos tornam o prompt excessivamente longo e podem limitar a generalização. Inserir jargões técnicos sem necessidade pode confundir o modelo, e incluir apenas um requisito conciso deixa lacunas que levam a respostas genéricas.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 07
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Um modelo de IA generativa garante respostas factualmente precisas se o modelo for treinado em um grande conjunto de dados.",
      "A filtragem de conteúdo e as salvaguardas de IA responsável ajudam um modelo de IA generativa a gerar conteúdo seguro e inofensivo.",
      "Um modelo de IA generativa sempre produz resultados justos e imparciais quando os dados de treinamento foram devidamente preparados e revisados quanto à equidade."
    ],
    "respostas": [false, true, false],
    "explicacao": "A primeira afirmação é falsa porque modelos de IA generativa geram saídas de forma probabilística e podem produzir alucinações ou informações desatualizadas mesmo quando treinados em grandes volumes de dados. A segunda afirmação é verdadeira, pois mecanismos de IA responsável — como filtros de conteúdo, detecção de toxicidade e proteções de prompt — atuam para bloquear conteúdos prejudiciais ou ofensivos. A terceira afirmação é falsa porque vieses sutis ainda podem surgir durante o treinamento ou a inferência; práticas de IA responsável mitigam o viés, mas não garantem eliminação total.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/content-safety/overview",
    "dominio": "Descrever a adoção de IA, governança e IA responsável",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 08
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: Uma solução de IA <combobox> reconhece padrões em conjuntos de dados grandes e complexos para criar conteúdo novo e original.",
    "opcoes": [
      "Escolha uma opção",
      "prescritiva",
      "preditiva",
      "generativa"
    ],
    "resposta": 3,
    "explicacao": "A IA generativa caracteriza-se por aprender padrões em grandes conjuntos de dados para produzir conteúdo novo e original, como texto, imagens, áudio, código ou vídeo. Em contraste, a IA preditiva utiliza dados históricos para estimar resultados ou tendências futuras, enquanto a análise prescritiva recomenda ações específicas para otimizar decisões.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 09
  {
    "tipo": "unica",
    "texto": "Sua empresa planeja usar IA generativa para ajudar gerentes de projetos e engenheiros a trabalhar com plantas de construção armazenadas como arquivos PDF.\nVocê precisa recomendar uma solução de IA generativa que atenda aos seguintes requisitos de negócios:\n• Processe imagens e texto\n• Resuma o projeto de uma edificação\n• Responda às perguntas dos usuários sobre o projeto de uma edificação\n• Extraia informações das plantas, como a localização dos sistemas elétricos, de aquecimento e hidráulicos\nO que você deve recomendar?",
    "opcoes": [
      "uma solução multimodal",
      "uma solução de reconhecimento óptico de caracteres (OCR)",
      "uma solução de preenchimento de texto (text completion)",
      "uma solução de resumo de documentos"
    ],
    "resposta": 0,
    "explicacao": "Uma solução multimodal é capaz de processar simultaneamente diferentes tipos de entrada — como imagens (desenhos técnicos e diagramas das plantas) e texto (legendas e anotações) — para interpretar o layout visual, responder a perguntas, resumir o projeto e identificar a localização de sistemas prediais. O OCR apenas extrai texto de imagens sem interpretar desenhos ou responder perguntas; soluções apenas de preenchimento de texto não enxergam elementos visuais; e o resumo tradicional de documentos foca apenas na condensação de texto.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/models",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 10
  {
    "tipo": "unica",
    "texto": "Em qual cenário o Azure Machine Learning tem maior probabilidade de gerar valor estratégico para uma organização?",
    "opcoes": [
      "Usar dados históricos de vendas para prever a demanda entre categorias de produtos.",
      "Digitalizar um processo baseado em papel para reduzir erros.",
      "Inserir feedback de clientes em uma planilha para entender o sentimento.",
      "Enviar e-mails personalizados aos clientes com base na localização do cliente."
    ],
    "resposta": 0,
    "explicacao": "Prever a demanda por categoria de produto a partir de dados históricos de vendas é um caso de uso clássico e estratégico do Azure Machine Learning, que fornece pipelines de aprendizado de máquina automatizado (AutoML), modelos de séries temporais, controle de versões e implantação escalável para apoiar planejamento de estoque e receita. Digitalizar processos em papel envolve automação ou serviços como o Azure AI Document Intelligence; inserir dados manualmente em planilhas não explora modelagem preditiva; e enviar e-mails por localização pode ser resolvido com regras simples de segmentação.",
    "link": "https://learn.microsoft.com/pt-br/azure/machine-learning/how-to-auto-train-forecast",
    "dominio": "Descrever as plataformas e soluções de IA da Microsoft",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 11
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: O principal objetivo da IA generativa é <combobox>",
    "opcoes": [
      "Escolha uma opção",
      "analisar tendências e classificar fontes de dados.",
      "criar novo conteúdo, como texto, imagens ou código.",
      "fazer previsões com base em dados históricos."
    ],
    "resposta": 2,
    "explicacao": "O objetivo central da IA generativa é gerar novos conteúdos originais — como textos, imagens, código ou áudio — com base nos padrões aprendidos durante o treinamento. Analisar tendências e classificar fontes de dados corresponde a tarefas analíticas ou de classificação tradicional, enquanto fazer previsões sobre dados históricos é o foco principal da IA preditiva e do aprendizado de máquina supervisionado.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 12
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: Usar dados de ancoragem (grounding) de alta qualidade em uma solução de IA generativa <combobox>",
    "opcoes": [
      "Escolha uma opção",
      "garante que todas as respostas sejam factualmente precisas.",
      "aumenta o desempenho de um modelo de IA.",
      "melhora a precisão e a confiabilidade das previsões e saídas da IA.",
      "aumenta a quantidade de armazenamento necessária para hospedar um modelo de IA."
    ],
    "resposta": 3,
    "explicacao": "Dados de ancoragem (grounding) de alta qualidade fornecem ao modelo uma base confiável e verificável em tempo de execução, reduzindo alucinações e melhorando a precisão e a confiabilidade das respostas. No entanto, isso não garante 100% de exatidão factual em todos os casos, não aumenta a velocidade de processamento (pode até adicionar pequena latência ao enviar mais contexto) e não altera o tamanho de armazenamento necessário para hospedar os pesos do modelo base.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/use-your-data",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 13
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: A engenharia de prompt (prompt engineering) é o processo de <combobox>",
    "opcoes": [
      "Escolha uma opção",
      "integrar ferramentas alimentadas por IA em fluxos de trabalho empresariais.",
      "identificar e corrigir erros em conteúdo gerado por IA.",
      "projetar, desenvolver e treinar modelos de IA generativa para produzir conteúdo contextualmente relevante.",
      "elaborar instruções claras para orientar soluções de IA generativa na geração de conteúdo adequado ao contexto."
    ],
    "resposta": 4,
    "explicacao": "A engenharia de prompt consiste em projetar e refinar instruções, contexto e critérios enviados a um modelo de IA generativa para obter respostas precisas, úteis e adequadas ao contexto. Ela atua durante a inferência e não se confunde com integração de sistemas em fluxos de trabalho, revisão/moderação posterior das saídas ou treinamento e desenvolvimento da arquitetura interna do modelo.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 14
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: Quando um modelo de IA generativa produz uma saída que parece realista, mas contém informações incorretas, o comportamento é conhecido como <combobox>",
    "opcoes": [
      "Escolha uma opção",
      "vazamento de dados (data leakage).",
      "imprecisão do modelo (model inaccuracy).",
      "dependência excessiva (overreliance).",
      "injeção de prompt (prompt injection)."
    ],
    "resposta": 2,
    "explicacao": "Quando um modelo de IA generativa gera respostas convincentes e bem formuladas, porém factualmente incorretas ou fabricadas (alucinações), esse comportamento é classificado como imprecisão do modelo (model inaccuracy). Vazamento de dados refere-se à exposição indevida de informações confidenciais; dependência excessiva é o comportamento humano de confiar cegamente na IA sem verificação; e injeção de prompt é um ataque malicioso que manipula as instruções do modelo.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-foundry/responsible-ai/openai/overview",
    "dominio": "Descrever a adoção de IA, governança e IA responsável",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 15
  {
    "tipo": "unica",
    "texto": "Sua empresa usa uma solução de IA generativa.\nVocê precisa melhorar a qualidade das respostas usando ancoragem (grounding).\nQual afirmação descreve com precisão como a ancoragem melhora a precisão e a relevância?",
    "opcoes": [
      "referencia um conjunto diversificado de pessoas, disciplinas e perspectivas",
      "explica como e por que os modelos de IA geram conteúdo",
      "ancora as respostas em fontes de dados específicas",
      "especifica os pontos fortes e fracos do modelo de IA"
    ],
    "resposta": 2,
    "explicacao": "A ancoragem (grounding) melhora a precisão e a relevância ao vincular a geração de respostas a fontes de dados específicas e verificáveis (como bases de conhecimento internas, documentos corporativos ou bancos de dados), reduzindo a chance de informações inventadas. Referenciar perspectivas diversas relaciona-se à mitigação de vieses, explicar o funcionamento do modelo refere-se à interpretabilidade e listar forças e limitações relaciona-se à transparência.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/use-your-data",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você planeja se reunir com um grupo de partes interessadas (stakeholders) para discutir como a IA generativa pode beneficiar sua empresa.\nVocê precisa fornecer às partes interessadas uma descrição relevante de IA generativa durante a reunião.\nQual descrição você deve usar?",
    "opcoes": [
      "A IA generativa é projetada para gerar respostas com base nos prompts em linguagem natural de um usuário.",
      "A IA generativa é projetada para traduzir documentos para outros idiomas.",
      "A IA generativa é projetada para prever tendências futuras com base em dados históricos.",
      "A IA generativa é projetada para recomendar produtos com base no comportamento do usuário."
    ],
    "resposta": 0,
    "explicacao": "A descrição mais adequada para stakeholders destaca a capacidade central da IA generativa de criar respostas e novos conteúdos a partir de prompts em linguagem natural fornecidos pelo usuário. Embora também possa traduzir textos, a tradução é uma tarefa específica (tradicionalmente atendida por modelos de tradução automática). Prever tendências futuras descreve a IA preditiva, e recomendar itens com base em comportamento refere-se a sistemas de recomendação.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 17
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Uma solução de IA generativa é adequada para prever tendências de vendas do próximo trimestre.",
      "Uma solução de IA generativa pode resumir documentos de políticas extensos.",
      "Uma solução de IA generativa pode criar descrições de produtos a partir de especificações de produtos."
    ],
    "respostas": [false, true, true],
    "explicacao": "A primeira afirmação é falsa porque prever tendências numéricas de vendas é uma tarefa de análise preditiva e previsão de séries temporais, mais bem atendida por modelos tradicionais de aprendizado de máquina (como no Azure Machine Learning). A segunda afirmação é verdadeira, pois resumir documentos longos — como políticas, contratos e relatórios — é um dos casos de uso mais comuns da IA generativa. A terceira afirmação também é verdadeira, visto que modelos generativos transformam especificações estruturadas em descrições de produtos em linguagem natural.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 18
  {
    "tipo": "unica",
    "texto": "Qual afirmação descreve com precisão a diferença entre um modelo de IA generativa pré-treinado (pretrained) e um modelo de IA generativa com ajuste fino (fine-tuned)?",
    "opcoes": [
      "Um modelo pré-treinado requer dados rotulados, enquanto um modelo com ajuste fino não requer.",
      "Um modelo pré-treinado é mais rápido de treinar do que um modelo com ajuste fino porque o modelo pré-treinado usa menos parâmetros.",
      "Um modelo pré-treinado é treinado em conjuntos de dados amplos, enquanto um modelo com ajuste fino é adaptado para ter um bom desempenho em um conjunto de dados mais restrito e específico de um domínio.",
      "Um modelo pré-treinado é otimizado para uma tarefa específica, enquanto um modelo com ajuste fino é projetado para uso geral."
    ],
    "resposta": 2,
    "explicacao": "Um modelo pré-treinado (modelo base) passa por treinamento inicial em grandes volumes de dados amplos e variados para adquirir compreensão geral da linguagem. Já o ajuste fino (fine-tuning) parte desse modelo pré-treinado e realiza treinamento adicional com um conjunto de dados menor e especializado, adaptando o comportamento do modelo a um domínio, estilo ou tarefa específica. As demais opções invertem os papéis ou afirmam incorretamente que o pré-treinamento é mais rápido ou exige necessariamente dados rotulados.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/how-to/fine-tuning",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 19
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A Geração Aumentada por Recuperação (RAG) requer o ajuste fino (fine-tuning) do modelo.",
      "A Geração Aumentada por Recuperação (RAG) é útil quando você precisa de uma solução de IA generativa capaz de acessar informações atuais e verificáveis.",
      "A Geração Aumentada por Recuperação (RAG) permite obter respostas mais relevantes com base nos documentos da sua organização sem retreinar o modelo base."
    ],
    "respostas": [false, true, true],
    "explicacao": "A primeira afirmação é falsa porque o padrão de Geração Aumentada por Recuperação (RAG) não exige ajuste fino nem alteração dos pesos do modelo; ele injeta informações recuperadas no prompt em tempo de execução. A segunda afirmação é verdadeira, pois a RAG supera o limite de corte do conhecimento do LLM ao consultar fontes externas atualizadas e verificáveis. A terceira afirmação também é verdadeira, já que permite gerar respostas contextualizadas com base em documentos internos da empresa sem o custo de retreinar o modelo base.",
    "link": "https://learn.microsoft.com/pt-br/azure/search/retrieval-augmented-generation-overview",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 20
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A falta de confiança na segurança e na precisão das soluções de IA é uma barreira comum à adoção de IA.",
      "Os esforços de adoção de IA frequentemente falham quando as organizações ignoram a importância de dados de alta qualidade.",
      "A adoção de IA é mais bem-sucedida quando implementada com partes interessadas (stakeholders) de negócios e conformidade."
    ],
    "respostas": [true, true, true],
    "explicacao": "Todas as afirmações são verdadeiras. A desconfiança em relação à privacidade, à segurança e à precisão das saídas é um dos principais obstáculos para que usuários e líderes adotem soluções de IA. Da mesma forma, dados incompletos, desatualizados ou enviesados comprometem diretamente os resultados e levam projetos de IA ao fracasso. Por fim, iniciativas de adoção têm muito mais sucesso quando envolvem desde o início áreas de negócios (garantindo valor prático) e de conformidade/jurídico (garantindo governança, ética e aderência regulatória).",
    "link": "https://learn.microsoft.com/pt-br/azure/cloud-adoption-framework/scenarios/ai/strategy",
    "dominio": "Descrever a adoção de IA, governança e IA responsável",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 21
  {
    "tipo": "unica",
    "texto": "Sua empresa cria um modelo personalizado do Azure Machine Learning que usa um assistente de IA generativa.\nO modelo inicialmente entrega ótimos resultados. No entanto, seis meses depois, as previsões do modelo tornam-se visivelmente menos precisas.\nQual é uma possível causa do problema?",
    "opcoes": [
      "O modelo requer recursos de computação adicionais.",
      "Os dados de entrada mudaram ao longo do tempo.",
      "O modelo foi treinado incorretamente."
    ],
    "resposta": 1,
    "explicacao": "A degradação gradual da precisão após um período inicial de bom desempenho é tipicamente causada por mudanças na distribuição dos dados de entrada ao longo do tempo — fenômeno conhecido como desvio de dados (data drift) ou desvio de conceito (concept drift). Falta de recursos de computação pode afetar a latência ou a taxa de transferência, mas não reduz a precisão estatística das previsões. Se o modelo tivesse sido treinado incorretamente, a baixa precisão teria sido percebida logo após a implantação.",
    "link": "https://learn.microsoft.com/pt-br/azure/machine-learning/how-to-monitor-model-performance",
    "dominio": "Descrever as plataformas e soluções de IA da Microsoft",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 22
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A IA generativa pode ser usada na automação de fluxos de trabalho complexos.",
      "A IA generativa pode ser usada para gerar novo conteúdo, como texto, imagens e música.",
      "A IA generativa é a mais adequada para realizar cálculos matemáticos e resolver equações."
    ],
    "respostas": [true, true, false],
    "explicacao": "A primeira afirmação é verdadeira porque modelos de IA generativa podem interpretar entradas não estruturadas, tomar decisões de roteamento e orquestrar ações em fluxos de trabalho complexos (inclusive via agentes). A segunda afirmação é verdadeira, pois a criação de conteúdo original em texto, imagem, áudio e música é o propósito central da IA generativa. A terceira afirmação é falsa porque LLMs operam de forma probabilística, prevendo tokens em vez de executar aritmética determinística exata; cálculos matemáticos complexos são mais bem atendidos por software determinístico, calculadoras ou interpretadores de código.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 23
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Arquiteturas de Geração Aumentada por Recuperação (RAG) exigem que um modelo de linguagem grande (LLM) seja retreinado em dados proprietários.",
      "A Geração Aumentada por Recuperação (RAG) ancora um modelo de linguagem para produzir respostas mais factuais e relevantes ao contexto.",
      "A Geração Aumentada por Recuperação (RAG) recupera informações de fontes de conhecimento externas em tempo de execução em vez de depender exclusivamente do conhecimento de um modelo de IA generativa."
    ],
    "respostas": [false, true, true],
    "explicacao": "A primeira afirmação é falsa, pois uma das principais vantagens da arquitetura RAG é justamente utilizar dados proprietários sem precisar retreinar ou fazer ajuste fino no LLM. A segunda afirmação é verdadeira porque a RAG ancora o modelo em fatos recuperados de fontes confiáveis, reduzindo alucinações e aumentando a relevância contextual. A terceira afirmação também é verdadeira: no momento da consulta (em tempo de execução), o sistema busca trechos relevantes em repositórios externos e os envia como contexto ao modelo.",
    "link": "https://learn.microsoft.com/pt-br/azure/search/retrieval-augmented-generation-overview",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 24
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Um gerador de texto para imagem (text-to-image) pode ser usado para traduzir conteúdo para outros idiomas.",
      "Um modelo de análise preditiva pode gerar novo conteúdo de marketing para os anúncios on-line de uma empresa.",
      "Um chatbot de IA generativa pode envolver os clientes em conversas personalizadas e recomendar produtos."
    ],
    "respostas": [false, false, true],
    "explicacao": "A primeira afirmação é falsa porque geradores de texto para imagem são projetados para criar conteúdo visual a partir de descrições textuais, não para traduzir idiomas (tarefa de processamento de linguagem natural e tradução automática). A segunda afirmação é falsa porque modelos de análise preditiva projetam resultados e tendências a partir de dados históricos, mas não criam textos ou peças criativas de marketing — função da IA generativa. A terceira afirmação é verdadeira, pois chatbots baseados em IA generativa conseguem manter diálogos contextualizados, personalizar o atendimento e sugerir produtos adequados.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você tem um modelo de linguagem grande (LLM) que foi pré-treinado usando dados públicos.\nVocê deseja que o LLM gere respostas que incorporem conteúdo proprietário atualizado com frequência, como documentos internos e bases de conhecimento.\nVocê precisa recomendar uma solução para garantir que o LLM use as informações mais atuais sem retreinar o modelo.\nO que você deve incluir na recomendação?",
    "opcoes": [
      "Geração Aumentada por Recuperação (RAG)",
      "engenharia de prompt (prompt engineering)",
      "filtragem de conteúdo (content filtering)",
      "ajuste fino de modelo (model fine-tuning)"
    ],
    "resposta": 0,
    "explicacao": "A Geração Aumentada por Recuperação (RAG) é a solução ideal para combinar um LLM pré-treinado com conteúdo proprietário que muda com frequência, pois recupera em tempo real os trechos mais recentes de um índice ou repositório externo (como o Azure AI Search) sem exigir retreinamento. A engenharia de prompt orienta o formato e o comportamento da resposta, mas não gerencia recuperação dinâmica de grandes bases atualizadas; a filtragem de conteúdo atua na segurança e moderação; e o ajuste fino requer retreinar o modelo sempre que os dados mudam.",
    "link": "https://learn.microsoft.com/pt-br/azure/search/retrieval-augmented-generation-overview",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 26
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A engenharia de prompt altera a forma como um modelo de IA generativa foi treinado.",
      "A engenharia de prompt concentra-se em projetar instruções claras, concisas e ricas em contexto.",
      "A engenharia de prompt eficaz envolve maximizar o número de tokens usados em cada solicitação."
    ],
    "respostas": [false, true, false],
    "explicacao": "A primeira afirmação é falsa porque a engenharia de prompt ocorre durante a inferência (uso do modelo) e não modifica os pesos nem o processo de treinamento do modelo. A segunda afirmação é verdadeira, já que o foco da engenharia de prompt é formular instruções claras, objetivas e com o contexto adequado para guiar a geração. A terceira afirmação é falsa porque maximizar tokens gera ruído, aumenta custos e latência e pode prejudicar a qualidade da resposta; a boa prática é fornecer apenas o contexto relevante de forma otimizada.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 27
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: A engenharia de prompt eficaz aumenta <combobox>",
    "opcoes": [
      "Escolha uma opção",
      "a capacidade de armazenamento necessária para dados de IA.",
      "o tempo de treinamento necessário para modelos de IA generativa.",
      "a precisão e a relevância das respostas geradas por IA."
    ],
    "resposta": 3,
    "explicacao": "A engenharia de prompt eficaz melhora diretamente a precisão e a relevância das saídas geradas pela IA ao fornecer instruções claras, contexto apropriado e critérios de resposta. Como atua apenas no momento da inferência, ela não altera a capacidade de armazenamento exigida para os dados do modelo nem o tempo de treinamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 28
  {
    "tipo": "simnao",
    "texto": "Para cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A engenharia de prompt envolve especificar diretrizes que ajudam um modelo de IA generativa a gerar respostas úteis e precisas.",
      "A instrução é a parte do prompt que inclui exemplos para mostrar à IA como deve ser sua resposta.",
      "O contexto é a parte do prompt que ajuda um modelo de IA generativa a entender quais informações usar ao gerar uma resposta."
    ],
    "respostas": [true, true, true],
    "explicacao": "A primeira afirmação é verdadeira porque a engenharia de prompt define regras, formatos e diretrizes que orientam o modelo a entregar respostas úteis e alinhadas ao objetivo. A segunda afirmação considera que o bloco de instruções pode incorporar exemplos demonstrativos (few-shot) do formato esperado para a saída. A terceira afirmação é verdadeira porque o contexto fornece as informações de referência e o cenário em que o modelo deve se basear para formular a resposta.",
    "link": "https://learn.microsoft.com/pt-br/azure/ai-services/openai/concepts/prompt-engineering",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 29
  {
    "tipo": "unica",
    "texto": "Sua empresa planeja usar IA generativa para ajudar a criar um site que exibirá vários produtos existentes.\nQual recurso melhor descreve um benefício do uso de IA generativa para esse projeto? Mais de uma opção de resposta pode atingir o objetivo. Selecione a MELHOR resposta.",
    "opcoes": [
      "criar descrições de produtos com base nas especificações dos produtos",
      "projetar um novo produto com base nos requisitos dos clientes",
      "traduzir descrições de produtos para um idioma diferente",
      "analisar vendas de produtos para identificar padrões e tendências"
    ],
    "resposta": 0,
    "explicacao": "Como o objetivo do site é exibir produtos já existentes, o maior benefício direto da IA generativa é transformar especificações técnicas estruturadas em descrições de produtos atraentes e prontas para publicação em escala. Projetar um novo produto não atende ao requisito de exibir itens existentes; traduzir descrições é um benefício secundário que também pode ser atendido por serviços dedicados de tradução automática (como o Azure AI Translator); e analisar vendas para identificar padrões pertence à análise preditiva e ao Business Intelligence.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  },

  // Questao 30
  {
    "tipo": "combobox",
    "texto": "Selecione a resposta que completa a frase corretamente: A principal diferença entre a IA generativa e a IA preditiva é que a IA generativa <combobox>",
    "opcoes": [
      "Escolha uma opção",
      "usa um conjunto de dados menor.",
      "produz resultados mais precisos.",
      "pode produzir conteúdo novo e original."
    ],
    "resposta": 3,
    "explicacao": "A diferença fundamental entre os dois tipos de IA está no propósito: a IA generativa cria conteúdo novo e original (como textos, imagens, código ou áudio), enquanto a IA preditiva analisa dados históricos para prever resultados, classificar registros ou estimar tendências futuras. A IA generativa geralmente requer conjuntos de dados massivos (não menores), e a precisão depende da qualidade dos dados e da adequação ao caso de uso, não do fato de ser generativa.",
    "link": "https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/",
    "dominio": "Descrever os conceitos e recursos fundamentais de IA",
    "simulado": "ab731-2026-bloco01"
  }
];