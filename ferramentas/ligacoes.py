"""Ligação feita sob medida para disciplinas de um edital: { disciplina: { assunto: palavras do texto oficial } }.
Vem antes das regras gerais de temas.py e não mexe nos concursos já publicados. Use quando o edital novo escreve os assuntos de outro jeito.
Assunto que ainda não existe no catálogo entra em NOVOS, na área certa. temas.py junta tudo."""

NOVOS = {
 "portugues": ["Redação oficial"],
 "administrativo": ["Impedimento e suspeição", "Regime jurídico e princípios administrativos", "Extinção e decadência dos atos", "Poderes administrativos", "Administração direta e indireta", "Controle da Administração",
  "Processo administrativo federal", "Competência administrativa", "Lei de Acesso à Informação", "Dirigentes das agências reguladoras"],
 "regulacao": ["Papel regulador do Estado", "Falhas de mercado", "Teorias da regulação e falhas de governo", "Lei das Agências Reguladoras", "Agências reguladoras", "Governança regulatória", "Estratégias regulatórias",
  "Agenda regulatória", "AIR e ARR", "Regulação responsiva", "Tecnologia na regulação", "LINDB", "Lei da Liberdade Econômica", "Fundamentos de microeconomia", "Estruturas de mercado", "Funções econômicas do governo"],
 "protecao": ["Proteção de dados como direito fundamental", "Princípios da LGPD", "Bases legais da LGPD", "Direitos dos titulares", "Agentes de tratamento e encarregado", "Incidentes com dados pessoais", "Transferência internacional de dados",
  "Fiscalização e sanções da ANPD", "LGPD no poder público", "ECA Digital: princípios e direitos", "ECA Digital: quem deve cumprir", "ECA Digital: deveres de prevenção", "Aferição de idade e supervisão parental", "ECA Digital: transparência e sanções",
  "Decretos das plataformas digitais", "Responsabilidade das plataformas", "ANPD: competências e estrutura"],
 "seguranca": ["ISO 27001 e 27002", "CIS Controls e NIST CSF", "SSO, SAML, OAuth e OIDC", "Biometria", "OSINT e esteganografia", "Evidências digitais e cadeia de custódia", "Firewall, IDS e IPS", "IPsec e VPN", "Segurança do e-mail e do DNS",
  "Segurança de redes sem fio", "Análise de tráfego", "Ataques a redes", "Ataques a aplicações web", "Algoritmos e modos de cifra", "Troca de chaves e Protocolo Signal", "Certificação digital", "Funções hash", "Ataques criptográficos",
  "Tipos de malware", "Análise de malware", "Engenharia reversa"],
 "dados": ["SQLite e bancos embarcados", "Dados abertos", "Geoprocessamento"],
 "ia": ["Agentes de IA e segurança", "Limites do uso de escores"],
 "software": ["Linguagens de programação", "Orientação a objetos", "Compiladores e interpretadores"],
 "infra": ["Sistemas de arquivos", "Recuperação de dados", "Android e iOS", "Equipamentos de rede", "Modelos OSI e TCP/IP", "Protocolos de rede", "Redes sem fio e móveis", "Rede Tor"],
}

LIGACAO = {
 "Ética Pública e Responsabilidade Profissional": {
  "Código de Ética do servidor": r"1\.171", "Ética e moral": r"fundamentos da etica|virtudes profissionais", "Moralidade e interesse público": r"interesse publico, dignidade", "Lei 8.112": r"8\.112",
  "Deveres e proibições do servidor": r"deveres profissionais|imparcialidade, probidade", "Conflito de interesses": r"12\.813", "Impedimento e suspeição": r"impedimento e suspeicao"},
 "Noções de Regulação e Agências Reguladoras": {
  "Papel regulador do Estado": r"pressupostos, objetivos|conceitos de regulacao|regulacao economica e social", "Falhas de mercado": r"externalidades", "Teorias da regulação e falhas de governo": r"falhas de governo", "Lei das Agências Reguladoras": r"13\.848",
  "Governança regulatória": r"governanca regulatoria", "Estratégias regulatórias": r"estrategias regulatorias", "Agenda regulatória": r"agenda regulatoria|planejamento regulatorio", "AIR e ARR": r"resultado regulatorio|planejamento regulatorio",
  "Regulação responsiva": r"responsiva", "Agências reguladoras": r"agencias reguladoras: historico|estrutura juridica|autonomia administrativa", "Tecnologia na regulação": r"atuacao regulatoria|novas tecnologias", "LINDB": r"lindb", "Lei da Liberdade Econômica": r"13\.874"},
 "Noções de Direito Administrativo": {
  "Regime jurídico e princípios administrativos": r"fontes do direito|regime juridico|principios d|principios expressos", "Atos administrativos": r"requisitos, atributos", "Extinção e decadência dos atos": r"extincao do ato|decadencia",
  "Lei 8.112": r"8\.112", "Administração Pública na Constituição": r"disposicoes constitucionais", "Poderes administrativos": r"hierarquico|abuso do poder", "Descentralização e desconcentração": r"desconcentracao",
  "Administração direta e indireta": r"direta e indireta|autarquias", "Controle da Administração": r"controle (exercido|judicial|legislativo)", "Improbidade administrativa": r"improbidade", "Processo administrativo federal": r"9\.784",
  "Competência administrativa": r"exercicio da competencia|delegacao", "Lei de Acesso à Informação": r"12\.527", "Dirigentes das agências reguladoras": r"9\.986|dirigentes"},
 "Proteção de Dados, ECA Digital e Plataformas Digitais": {
  "Proteção de dados como direito fundamental": r"privacidade e protecao|direito fundamental", "LGPD": r"13\.709|conceitos fundamentais", "Privacidade e anonimização": r"anonimizad", "Princípios da LGPD": r"principios da protecao", "Bases legais da LGPD": r"hipoteses legais",
  "Direitos dos titulares": r"direitos dos titulares", "Agentes de tratamento e encarregado": r"agentes de tratamento|encarregado|no 18, de|nº 18, de", "Incidentes com dados pessoais": r"incidentes", "Transferência internacional de dados": r"transferencia internacional",
  "Fiscalização e sanções da ANPD": r"fiscalizacao e sancoes", "LGPD no poder público": r"setor publico", "ECA Digital: princípios e direitos": r"15\.211|protecao integral|melhor interesse|direitos de criancas|tratamento de dados pessoais de criancas",
  "ECA Digital: quem deve cumprir": r"ambito de aplicacao e conceitos: produtos", "ECA Digital: deveres de prevenção": r"deveres de prevencao|jogos eletronicos|violacoes graves", "Aferição de idade e supervisão parental": r"afericao de idade|supervisao parental",
  "ECA Digital: transparência e sanções": r"^transparencia e prestacao|^governanca e sancoes", "Marco Civil da Internet": r"marco civil|provedores de aplicacao", "Decretos das plataformas digitais": r"12\.975|competencias da anpd na|obrigacoes de transparencia",
  "Responsabilidade das plataformas": r"conteudo gerado por terceiros|obrigacoes de transparencia", "ANPD: competências e estrutura": r"competencias e atribuicoes|atuacao regulatoria|regimento interno|competencias da anpd na"},
 # TI
 "Segurança da Informação, Gestão de Riscos e Privacidade": {
  "ISO 27001 e 27002": r"27001", "CIS Controls e NIST CSF": r"cis controls", "Autenticação": r"autenticacao, autorizacao|multiplos fatores", "Gestão de identidades e acessos": r"gestao de identidades|single sign", "SSO, SAML, OAuth e OIDC": r"saml", "Biometria": r"biometria",
  "Desenvolvimento seguro": r"owasp", "Segurança de contêineres": r"conteineres", "Docker e Kubernetes": r"docker", "Inteligência de ameaças": r"inteligencia de ameacas", "OSINT e esteganografia": r"osint", "Evidências digitais e cadeia de custódia": r"custodia"},
 "Segurança de Redes de Computadores e Defesa Cibernética": {
  "Firewall, IDS e IPS": r"firewall", "SIEM, SOAR e EDR": r"siem", "Segurança de redes": r"firewall|segmentacao", "IPsec e VPN": r"ipsec|vpn", "Segurança do e-mail e do DNS": r"dkim", "Segurança de redes sem fio": r"wpa", "Análise de tráfego": r"sniffers",
  "Ataques a redes": r"ddos", "Ataques a aplicações web": r"sql injection", "MITRE ATT&CK": r"mitre", "Inteligência de ameaças": r"mitre", "Normas federais de segurança": r"pnciber|pnsi|e-ciber", "PPSI": r"programa de privacidade"},
 "Criptografia e Tecnologias de Proteção de Dados": {
  "Criptografia": r"simetricos e assimetricos", "Algoritmos e modos de cifra": r"rsa|modos de operacao", "Troca de chaves e Protocolo Signal": r"diffie", "Certificação digital": r"certificacao digital", "Funções hash": r"hashes", "Ataques criptográficos": r"criptoanalise", "Blockchain e DLT": r"blockchain"},
 "Análise de Código Malicioso e Engenharia Reversa de Software": {"Tipos de malware": r"taxonomia", "Golpes e malware": r"taxonomia", "Análise de malware": r"analise dinamica", "Engenharia reversa": r"engenharia reversa"},
 "Bancos de Dados e Engenharia de Dados": {
  "Fundamentos de banco de dados": r"arquitetura, modelos|sgbds", "Modelagem de dados": r"modelos logicos", "SQLite e bancos embarcados": r"sqlite", "SQL": r"\(sql\)", "Transações e concorrência": r"transacoes", "NoSQL": r"nosql", "Modelagem dimensional": r"multidimensionais"},
 "Inteligência Artificial e Aprendizado de Máquina": {
  "Aprendizado de máquina": r"supervisionado", "Algoritmos de aprendizado": r"supervisionado", "Redes neurais": r"redes neurais", "Processamento de linguagem natural": r"linguagem natural", "LLM e RAG": r"llms|generativa", "Limites da IA generativa": r"generativa", "Engenharia de prompts e agentes": r"generativa"},
 "Desenvolvimento Web, APIs e Linguagens de Programação": {
  "Desenvolvimento web": r"html", "Mensageria e APIs": r"apis rest", "Linguagens de programação": r"^linguagens de programacao", "Java e C#": r"java,", "Python": r"python", "Orientação a objetos": r"orientacao a objetos", "Algoritmos e estruturas de dados": r"tipos de dados|controle de fluxo",
  "Compiladores e interpretadores": r"compiladores", "Análise de código e SAST": r"sonarqube"},
 "Sistemas Operacionais, Auditoria e Forense Digital": {
  "Sistemas operacionais": r"kernel|windows, linux", "Sistemas de arquivos": r"^sistemas de arquivos", "Recuperação de dados": r"recuperacao de dados", "Evidências digitais e cadeia de custódia": r"recuperacao de dados", "Segurança de sistemas operacionais": r"windows, linux", "Android e iOS": r"android"},
 "Redes de Computadores e Computação em Nuvem": {
  "Redes de computadores": r"topologias|comutacao", "Equipamentos de rede": r"gateways", "Modelos OSI e TCP/IP": r"modelo osi", "Redes sem fio e móveis": r"802\.11", "Protocolos de rede": r"udp", "Rede Tor": r"redes tor", "Computação em nuvem": r"nuvem|cloud"},
 "Governança de TI e Legislação Aplicada": {"ITIL": r"itil", "Marco Civil da Internet": r"marco civil", "Incidentes com dados pessoais": r"incidente|no 15, de|nº 15, de"},
 # Dados e Regulação
 "Estatística, Programação e Análise de Dados": {
  "Estatística descritiva": r"medidas de posicao", "Análise exploratória": r"exploracao e visualizacao", "Probabilidade": r"probabilidade e distribuicoes", "Distribuições de probabilidade": r"probabilidade e distribuicoes", "Amostragem": r"amostragem|representatividade",
  "Estimação e intervalo de confiança": r"intervalos de confianca", "Teste de hipóteses": r"testes de hipoteses|significancia estatistica", "Regressão": r"correlacao, regressao", "Inferência causal": r"causalidade", "Python": r"python", "Testes de software": r"depuracao", "Preparação de dados e atributos": r"outliers"},
 "Aprendizado de Máquina e Inteligência Artificial": {
  "Aprendizado de máquina": r"supervisionado e nao", "Algoritmos de aprendizado": r"agrupamento, reducao", "Treino, validação e sobreajuste": r"sobreajuste|treino|validacao cruzada|vazamento de informacao|vies e variancia|generalizacao e|comparacao de modelos", "Métricas de modelos": r"sensibilidade|falsos positivos|comparacao de modelos",
  "Explicabilidade e vieses": r"discriminacao|explicabilidade", "Limites do uso de escores": r"escores", "Redes neurais": r"perceptron|retropropagacao|convolucionais|adequacao ao tipo|transferencia de aprendizado", "Processamento de linguagem natural": r"classificacao de textos|embeddings",
  "LLM e RAG": r"embeddings|llms|recuperacao de informacao", "Engenharia de prompts e agentes": r"prompts|agentes de ia", "Limites da IA generativa": r"alucinacoes", "Agentes de IA e segurança": r"agentes de ia|autorizacao, rastreabilidade|instrucoes maliciosas|limites de autonomia", "Segurança de IA": r"instrucoes maliciosas"},
 "Ciência de Dados": {
  "Dados estruturados": r"dado, informacao|dados estruturados", "Dados abertos": r"dados abertos", "Ciclo de vida dos dados": r"^coleta, tratamento", "ETL e ELT": r"^coleta, tratamento|conectores", "Fundamentos de banco de dados": r"bancos de dados relacionais conceitos", "Metadados e linhagem": r"metadados", "Chave primária e estrangeira": r"chaves e relac",
  "Índices e desempenho": r"visoes, indices", "Modelagem de dados": r"modelagem relacional", "Modelagem dimensional": r"multidimensional|modelagem dimensional", "SQL": r"planilhas e sql", "Mineração de dados": r"crisp|regras de associacao|classificacao|agrupamentos|deteccao de anomalias|modelagem preditiva|mineracao de dados regressao",
  "Preparação de dados e atributos": r"pre-processamento", "Análise exploratória": r"analise exploratoria", "Visualização de dados": r"visualizacao|dashboard", "Regressão": r"mineracao de dados regressao", "Algoritmos de aprendizado": r"clusterizacao|principais algoritmos|classificacao", "Métricas de modelos": r"metricas de desempenho", "Aprendizado de máquina": r"aprendizado de maquina",
  "Big Data": r"big data", "Conceitos de BI": r"inteligencia de negocio", "Data warehouse e data lake": r"datawarehouse", "Qualidade de dados": r"qualidade dos dados", "Indicadores e KPIs": r"paineis", "Geoprocessamento": r"geoprocessamento", "Governança de dados": r"governanca de dados"},
 "Economia": {
  "Fundamentos de microeconomia": r"escassez", "Estruturas de mercado": r"estrutura dos mercados", "Falhas de mercado": r"falhas de mercado", "Funções econômicas do governo": r"funcoes do governo|papel do governo", "Papel regulador do Estado": r"estado regulador", "Agências reguladoras": r"criacao das agencias",
  "Teorias da regulação e falhas de governo": r"captura", "Estratégias regulatórias": r"modelos regulatorios"},
 "Regulação": {
  "Teorias da regulação e falhas de governo": r"captura", "Agências reguladoras": r"regulacao e agencias", "Estruturas de mercado": r"formacao de precos", "Papel regulador do Estado": r"desregulamentacao", "Regulação responsiva": r"responsiva", "Estratégias regulatórias": r"por incentivos|para competicao|estrategias regulatorias|sandbox",
  "Agenda regulatória": r"agenda regulatoria", "AIR e ARR": r"10\.411|impacto regulatorio"},
}
