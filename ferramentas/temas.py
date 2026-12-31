"""Catálogo de temas: a ponte entre o edital e as questões.

Como funciona
1. Cada questão tem UM assunto, que precisa estar neste catálogo (gera_carga.py recusa outro nome).
2. Cada tópico de edital recebe, sozinho, todos os assuntos cujas palavras aparecem no texto oficial.
3. Questão nova com assunto do catálogo entra na hora nos tópicos que cobram aquele assunto, em todos os concursos DA MESMA BANCA.
   Vale para prova real da banca e para inédita escrita no padrão dela.
4. Edital novo: rode gerar.py. Se algum tópico ficar sem assunto, o programa para e mostra qual; acrescente a palavra aqui.

Formato: área -> { assunto: palavras (expressão regular, sem acento e em minúsculas) }. AREA_DA_DISCIPLINA diz onde procurar primeiro."""
import re, unicodedata

# Bancas aceitas e o formato das questões de cada uma. O nome liga a questão ao concurso: escreva sempre igual.
# formatos: "ae" = múltipla escolha; "ce" = certo ou errado. ops = quantidade de alternativas.
# Banca nova: confira o formato em uma prova real e inclua aqui antes de cadastrar questões.
BANCAS = {"FGV": {"ae": 5}, "Cebraspe": {"ce": 2, "ae": 5}, "Cesgranrio": {"ae": 5}}

TEMAS = {
 "portugues": {
  "Interpretação de textos": r"compreensao e interpretacao de textos de|interpretacao de texto", "Tipos e gêneros textuais": r"generos textuais|generos e niveis|tipologia textual",
  "Ortografia": r"ortografi|acentuacao", "Coesão e coerência": r"coesao|referenciacao|coerencia|conector", "Tempos e modos verbais": r"tempos e modos",
  "Classes de palavras": r"classes de palavras", "Orações coordenadas": r"relacoes de coordenacao", "Orações subordinadas": r"relacoes de subordinacao", "Pontuação": r"pontuacao",
  "Concordância": r"concordancia", "Regência": r"regencia", "Crase": r"crase", "Colocação pronominal": r"pronomes atonos|colocacao pronominal",
  "Significação das palavras": r"significacao das palavras|semantica|sinonim", "Reescrita de frases": r"substituicao de palavras|reorganizacao da estrutura|reescrita"},
 "ingles": {
  "Vocabulário e gramática em inglês": r"vocabulario|gramatica", "Ideia principal em inglês": r"ideias principais", "Inferência em textos em inglês": r"inferencia|implicit",
  "Comparação de textos em inglês": r"relacoes entre informacoes|textos distintos", "Leitura em inglês": r"lingua inglesa"},
 "logica": {
  "Proposições compostas": r"proposic|conectivo|tabelas-verdade|tautologia", "Equivalências lógicas": r"equivalencia[s]? (logica|e negacao)|de morgan", "Negação de proposições": r"negacao|quantificador", "Argumentação": r"argumentac|premissas|diagramas logicos",
  "Conjuntos": r"conjuntos", "Porcentagem e juros": r"porcentagem|juros simples", "Proporcionalidade": r"proporcionalidade direta|regra de tres", "Unidades de medida": r"medidas de comprimento",
  "Problemas lógicos": r"relacoes arbitrarias|logica de uma situacao|problemas de logica|raciocinio logico envolvendo|logico-quantitativo", "Sequências lógicas": r"sequencias logicas|raciocinio sequencial",
  "Gráficos e tabelas": r"graficos e tabelas", "Análise combinatória": r"contagem|combinatoria", "Probabilidade básica": r"probabilidade", "Geometria básica": r"geometria|geometricos|plano cartesiano",
  "Estatística básica": r"media, moda|estatistica basica|nocoes de estatistica", "Matrizes e aritmética": r"matriciais|aritmeticos", "Juros e taxas": r"regimes de capitalizacao", "Descontos": r"descontos",
  "Séries de pagamentos": r"series de pagamentos|fluxos de caixa e series", "Amortização SAC e Price": r"amortizacao", "VPL, TIR e payback": r"valor presente liquido", "Inflação e indexação": r"inflacao"},
 "etica": {
  "Princípios da Administração": r"principios constitucionais|principios eticos", "Moralidade e interesse público": r"moralidade|probidade e integridade", "Conflito de interesses": r"conflito de interesses",
  "Deveres e proibições do servidor": r"deveres e vedacoes|deveres e proibicoes|regime disciplinar", "Responsabilidade do servidor": r"responsabilizacao administrativa, civil|responsabilidades",
  "Processo administrativo disciplinar": r"processo administrativo disciplinar|sancoes", "Improbidade administrativa": r"improbidade|8\.429|legislacao em situacoes concretas", "Lei Anticorrupção": r"12\.846|leniencia|responsabilidade objetiva|atos lesivos",
  "Lei 8.112": r"8\.112", "Ética e moral": r"etica e moral|etica, principios|etica e funcao", "Ética e cidadania": r"democracia|cidadania", "Código de Ética do servidor": r"1\.171"},
 "dados": {
  "Dados estruturados": r"dados estruturados|conceitos de dado", "Ciclo de vida dos dados": r"ciclo de vida dos dados", "Metadados e linhagem": r"metadados|linhagem", "Data warehouse e data lake": r"data warehouse|data lake|lakehouse",
  "Modelagem de dados": r"modelagem conceitual|entidade-relacionamento|entidades, atributos|modelagem de dados: conceitos|normalizacao", "Modelagem dimensional": r"modelagem dimensional|esquemas estrela",
  "NoSQL": r"nosql|nao relacionais", "Transações e concorrência": r"\bacid\b|concorrencia, bloqueios", "Índices e desempenho": r"indices e particionamento|otimizacao de consultas",
  "SQL": r"(?<!spark )\bsql\b|manipulacao de dados", "Fundamentos de banco de dados": r"sgbd|tabelas, registros|bancos de dados e sistemas", "Chave primária e estrangeira": r"chaves primarias|integridade referencial",
  "ETL e ELT": r"\betl\b", "Pipelines e orquestração": r"pipelines em lote|airflow|observabilidade", "Mensageria e APIs": r"mensageria|kafka|apis rest", "Big Data": r"big data|hadoop|spark", "Computação em nuvem": r"computacao em nuvem"},
 "programacao": {
  "Algoritmos e estruturas de dados": r"algoritmos|estruturas de dados", "Python": r"python", "R para dados": r"programacao em r\b", "Git": r"\bgit\b", "Testes de software": r"testes unitarios",
  "Docker e Kubernetes": r"docker|kubernetes", "Integração e entrega contínuas": r"entrega continuas",
  "Ciclo de vida de software": r"ciclo de vida de software|processo de software", "Elicitação de requisitos": r"elicitacao|levantamento de requisitos", "Validação de requisitos": r"validacao de requisitos|requisitos funcionais",
  "Prototipação e MVP": r"prototip|\bmvp\b", "Usabilidade": r"usabilidade|experiencia do usuario"},
 "estatistica": {
  "Estatística descritiva": r"estatistica descritiva|medidas de posicao", "Probabilidade": r"probabilidade condicionada", "Distribuições de probabilidade": r"distribuicoes normal|binomial", "Amostragem": r"amostragem",
  "Estimação e intervalo de confiança": r"intervalos de confianca", "Teste de hipóteses": r"testes de hipoteses|p-valor", "Regressão": r"regressao linear simples|econometria aplicada", "Séries temporais": r"series temporais: tendencia|arima",
  "Análise de sobrevivência": r"sobrevivencia", "Inferência causal": r"inferencia causal", "Experimentos e teste A/B": r"testes a/b", "Valores extremos": r"valores extremos"},
 "bi": {
  "Análise exploratória": r"analise exploratoria", "Indicadores e KPIs": r"kpis|indicadores de resultado", "Visualização de dados": r"representacao visual|selecao de graficos", "Conceitos de BI": r"business intelligence", "Power BI e DAX": r"power bi|\bdax\b", "Storytelling com dados": r"storytelling"},
 "ia": {
  "Conceitos de IA": r"conceitos fundamentais de inteligencia artificial|diferencas entre inteligencia artificial|fundamentos de inteligencia artificial|aplicacoes de ia em processos", "Aprendizado de máquina": r"aprendizado supervisionado|machine learning|dados de treinamento",
  "Mineração de dados": r"mineracao de dados|agrupamento, recomendacao", "Preparação de dados e atributos": r"atributos; codificacao|preparacao e divisao", "Algoritmos de aprendizado": r"arvores de decisao|k-means|naive bayes",
  "Treino, validação e sobreajuste": r"validacao cruzada|sobreajuste|validacao e teste", "Métricas de modelos": r"matriz de confusao|revocacao", "Explicabilidade e vieses": r"explicabilidade, inclusive|vieses algoritmicos", "MLOps": r"mlops|drift",
  "Redes neurais": r"redes neurais|deep learning", "Processamento de linguagem natural": r"linguagem natural", "LLM e RAG": r"modelos de linguagem|recuperacao: chunking|\bllms?\b|bancos vetoriais", "Engenharia de prompts e agentes": r"prompts, modelos|engenharia de prompts|agentes de ia",
  "IA multimodal": r"multimodal", "Limites da IA generativa": r"alucinac|supervisao humana", "Ética no uso de IA": r"etica, transparencia"},
 "governanca": {
  "Qualidade de dados": r"dimensoes da qualidade|limpeza, padronizacao", "Governança de dados": r"data owner|dama|modelos operacionais de governanca|gestao de metadados", "Governança de IA": r"governanca de modelos|etica e ia responsavel",
  "LGPD": r"13\.709|dados pessoais|lgpd", "Privacidade e anonimização": r"anonimizacao|privacidade desde a concepcao",
  "Marco Civil da Internet": r"marco civil|12\.965", "Crimes cibernéticos": r"crimes ciberneticos|12\.737"},
 "seguranca": {
  "Confidencialidade, integridade e disponibilidade": r"confidencialidade, integridade|principios da confidencialidade|objetivos da seguranca", "Autenticação": r"autenticacao", "Golpes e malware": r"malware|phishing|ameacas mais comuns|comportamento seguro",
  "Medidas de proteção": r"antivirus|armazenamento, compartilhamento", "Gestão de identidades e acessos": r"identidades e acessos|gestao de privilegios|controle de acesso e gerenciamento|identidades, credenciais|controle de acessos e privilegios",
  "Gestão de vulnerabilidades": r"vulnerabilidades \(gav\)|ameacas e vulnerabilidades\.|superficie de ataque|correcoes de seguranca", "Gestão de riscos de segurança": r"riscos? ciberneticos|riscos residuais|tratamento de riscos|indicadores de risco|riscos institucionais|riscos operacionais aplicados|gestao de riscos de seguranca",
  "Red Team, Blue Team e Purple Team": r"red team|simulacao controlada", "Inteligência de ameaças": r"threat intelligence|comprometimento", "MITRE ATT&CK": r"mitre|tecnicas, taticas", "SIEM, SOAR e EDR": r"\bsiem\b|\bsoc\b|deteccao de ameacas e melhoria", "Resposta a incidentes": r"incidentes ciberneticos|incidentes de seguranca|resposta a incidentes|recorrencia de incidentes",
  "Desenvolvimento seguro": r"devsecops|ciclo de desenvolvimento", "Análise de código e SAST": r"\bsast\b|codeql|vulnerabilidades em aplicacoes", "Segurança de IA": r"(seguranca|ameacas|protecao|controles).*inteligencia artificial",
  "Segurança em nuvem": r"nuvem", "Segurança de contêineres": r"conteineres|cargas de trabalho e aplicacao|tempo de execucao|ci/cd",
  "Segurança de redes": r"segmentacao de redes|firewalls, prox|monitoramento de trafego", "Active Directory": r"active directory", "Zero Trust": r"zero trust", "Segurança de sistemas operacionais": r"red hat enterprise|windows 11|hardening de sistemas|endpoints",
  "Criptografia": r"criptografia, gestao de chaves|firewall, criptografia", "Criptografia pós-quântica": r"quantic", "HSM e gestão de chaves": r"\bhsms?\b|chaves criptograficas", "Acessos privilegiados (PAM)": r"\bpam\b|cofres de senhas|sessoes privilegiadas|menor privilegio",
  "Controles de segurança": r"controles preventivos, detectivos|arquitetura de seguranca|alinhamento dos controles|efetividade dos controles|investimentos em seguranca|indicadores de seguranca|acoes de melhoria|requisitos operacionais",
  "Backup e continuidade": r"continuidade de negocios|\bbia\b|backup|copias de seguranca", "PPSI": r"\bppsi\b|maturidade em privacidade|lacunas|capacidade institucional", "Normas federais de segurança": r"normas e diretrizes federais|iniciativas de seguranca",
  "Fraudes e delitos internos": r"fraudes e delitos", "Inteligência competitiva": r"inteligencia competitiva"},
 "projetos": {
  "Definição de problemas e hipóteses": r"decomposicao de problemas", "Análise de cenários e otimização": r"analise de cenarios|multicriterio", "Avaliação de impacto": r"avaliacao de impacto, prior", "Administração pública e governo digital": r"governo digital",
  "Políticas públicas": r"politicas publicas", "Dados na supervisão e regulação": r"aplicacoes de dados e ia", "Gestão de projetos": r"gestao de projetos", "Planejamento estratégico": r"planejamento estrategico|administracao estrategica",
  "Métodos ágeis": r"metodos ageis|gestao de projetos", "Kanban": r"kanban|gestao de projetos", "Valor agregado": r"valor agregado|gestao de projetos",
  "Conceitos de processos": r"gerenciamento de processos", "BPM": r"\bbpm\b|gerenciamento de processos", "BPMN": r"\bbpmn\b|gerenciamento de processos", "PDCA": r"\bpdca\b|gerenciamento de processos", "Reengenharia e melhoria": r"reengenharia|gerenciamento de processos",
  "ITIL": r"\bitil\b|gerenciamento de servicos", "COBIT": r"\bcobit\b|governanca de ti", "Acordo de nível de serviço": r"acordos? de nivel de servico|\bsla\b"},
 "direito": {
  "Princípios fundamentais da Constituição": r"principios fundamentais", "Direitos e garantias fundamentais": r"direitos e garantias", "Administração Pública na Constituição": r"administracao publica: disposicoes", "Poderes da União": r"poderes da uniao",
  "Atos administrativos": r"atos administrativos", "Lei 8.112": r"disposicoes preliminares|servidor publico|disposicoes gerais \(", "Provimento e vacância": r"provimento|vacancia", "Direitos e vantagens do servidor": r"direitos e vantagens",
  "Deveres e proibições do servidor": r"regime disciplinar", "Seguridade social do servidor": r"seguridade"},
 "gestao": {
  "Estado e governo": r"estado contemporaneo", "Planejamento estratégico": r"administracao estrategica", "Organização do Estado": r"organizacao do estado", "Descentralização e desconcentração": r"descentralizacao;|desconcentracao", "Agentes públicos": r"agentes publicos e a sua",
  "Atendimento ao cidadão": r"atendimento ao cidadao", "Comunicação e trabalho em equipe": r"trabalho em equipe", "Gestão de conflitos": r"gestao de conflitos", "Governança pública": r"governanca na gestao publica"},
 "pessoas": {
  "Modelos de administração pública": r"patrimonialista", "Papel do RH": r"papel da area", "Recrutamento e seleção": r"recrutamento", "Qualidade de vida no trabalho": r"qualidade de vida", "Gestão de desempenho": r"gestao de desempenho", "Gestão por resultados": r"foco em resultados",
  "Treinamento e desenvolvimento": r"treinamento", "Sistemas de informação de RH": r"informacoes de recursos humanos"},
 "logistica": {
  "Recursos materiais e patrimoniais": r"recursos materiais", "Nível de serviço logístico": r"nivel de servico", "Ética na administração de materiais": r"etica na administracao", "Gestão de estoques": r"reposicao de estoques|inventario", "Licitações e contratos": r"licitacao", "Classificação ABC": r"abc",
  "Armazenagem": r"armazenagem", "Gestão patrimonial": r"tombamento", "Gestão de documentos": r"protocolo"},
 "orcamento": {
  "Fundamentos do orçamento": r"fundamentos da gestao orc|orcamento publico como|administracao financeira federal|orcamento-programa|orcamento como instrumento", "Orçamento do Banco Central": r"banco central", "PPA, LDO e LOA": r"plurianual", "Princípios e ciclo orçamentário": r"ciclo orcamentario|avaliacao do orcamento",
  "Classificação da despesa": r"classificacao e estrutura da despesa|obrigatorias e discricionarias", "Créditos adicionais": r"creditos orcamentarios|alteracoes orcamentarias", "Programação financeira": r"programacao financeira|descentralizacao de creditos|cronograma de desembolso|disponibilidade orc",
  "Empenho, liquidação e pagamento": r"empenho|faturas, medicoes|documentos fiscais", "Restos a pagar": r"restos a pagar|exercicios anteriores", "Suprimento de fundos": r"suprimento de fundos", "Licitações e contratos": r"14\.133|contratacoes publicas|contratos administrativos|saldos contratuais|reajustes|alternativas de contratacao|despesas de custeio|servicos continuados",
  "Contabilidade pública": r"contabilidade publica|registros contabeis|sistemas orcamentario|regimes contabeis|variacoes patrimoniais|depreciacao|demonstracoes contabeis|orcamentaria, financeira e patrimonial", "Controle interno e externo": r"monitoramento da execucao|avaliacao da execucao|prestacao de contas e|controle interno|auditoria e fiscal|segregacao|controles internos|procedimentos de controle|inconsistencias",
  "Transparência": r"transparencia e divulgacao", "Lei de Responsabilidade Fiscal": r"101/2000", "Análise de custos": r"custos|economicidade|alocacao de recursos", "Indicadores e revisão do orçamento": r"valores orcados|projecao de despesas|indicadores de desempenho orc|apoio a tomada", "Riscos e conformidade no orçamento": r"riscos orcamentarios|compliance|accountability"},
 # Assuntos que caem em provas anteriores, mas não nos editais já analisados. "(?!)" não casa com nada: só ligam questões, nunca tópicos.
 # Quando um edital novo cobrar um deles, troque pela palavra que aparece no texto oficial.
 "software": {a: r"(?!)" for a in ["Arquitetura de software", "Microsserviços e serverless", "Desenvolvimento web", "Java e C#", "Análise de pontos de função", "Análise e modelagem de software", "Blockchain e DLT"]},
 "infra": {a: r"(?!)" for a in ["Redes de computadores", "Sistemas operacionais", "Arquitetura de computadores", "Armazenamento e RAID", "Virtualização", "Monitoramento e observabilidade", "Portais e colaboração", "Internet e navegadores"]},
}

# (palavras no nome da disciplina, áreas em que procurar). Vale a primeira linha que combinar.
AREA_DA_DISCIPLINA = [
 (r"portugues", ["portugues"]), (r"ingles", ["ingles"]), (r"logic|matematica", ["logica"]), (r"orcament", ["orcamento"]), (r"logistica|patrimonia|materiais", ["logistica"]), (r"gestao de pessoas|recursos humanos", ["pessoas"]),
 (r"gestao publica|administracao geral", ["gestao"]), (r"direito", ["direito"]), (r"etica(?!.*ia)|cidadania|legislacao e", ["etica"]), (r"letramento|informatica|nocoes de tecnologia", ["dados", "ia", "governanca", "seguranca"]),
 (r"seguranca institucional", ["seguranca"]), (r"estatistica", ["estatistica"]), (r"inteligencia de negocios|visualizacao", ["bi", "estatistica"]), (r"aprendizado de maquina", ["ia"]), (r"qualidade, governanca", ["governanca", "seguranca"]),
 (r"inteligencia de decisao|contexto institucional", ["projetos"]), (r"programacao|software", ["programacao"]), (r"bancos? de dados|engenharia.*dados", ["dados"]), (r"seguranca|cibernetic|ameacas|criptografia", ["seguranca", "governanca"]),
]
# Assuntos novos e ligações sob medida, por disciplina (ligacoes.py). O assunto novo não entra nas regras gerais: "(?!)" não casa com nada
from ligacoes import LIGACAO, NOVOS
from mapa_assuntos import NOVOS_DPU, POR_TEXTO   # edital da DPU: ligação feita tópico a tópico
_jeito = {a: x for t in LIGACAO.values() for a, x in t.items()}
for _area, _l in [*NOVOS.items(), *NOVOS_DPU.items()]:
    TEMAS.setdefault(_area, {}).update({a: r"(?!)" for a in _l})
TEMAS["portugues"]["Redação oficial"] = r"redacao oficial|expedientes oficiais|linguagem ao tipo de documento|formato do texto ao genero"
TODOS = {a: re.compile(_jeito.get(a, x) if x == r"(?!)" else x) for t in TEMAS.values() for a, x in t.items()}
_err = [(d, a) for d, t in LIGACAO.items() for a in t if a not in TODOS]; assert not _err, _err

def limpo(s): return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").lower()

def areas(disciplina):
    d = limpo(disciplina)
    return next((a for x, a in AREA_DA_DISCIPLINA if re.search(x, d)), list(TEMAS))

def assuntos_do_topico(disciplina, texto, pai=""):
    """Assuntos do catálogo cobrados por um tópico do edital: primeiro pelo texto do tópico; se não achar, com o título do grupo."""
    if (disciplina, texto) in POR_TEXTO: return POR_TEXTO[disciplina, texto]
    if disciplina in LIGACAO:
        for t in (limpo(texto), limpo(pai + " " + texto)):
            r = [a for a, x in LIGACAO[disciplina].items() if re.search(x, t)]
            if r: return r
        return []
    for t in (limpo(texto), limpo(pai + " " + texto)):
        r = [a for ar in areas(disciplina) for a, x in TEMAS[ar].items() if re.search(x, t)]
        if r: return list(dict.fromkeys(r))
    return []

def sugerir(texto, quantos=5):
    """Assuntos mais prováveis para uma questão, pelo texto dela. É sugestão: quem cadastra confirma."""
    t = limpo(texto); pontos = {a: len(x.findall(t)) for a, x in TODOS.items()}
    return [a for a in sorted(pontos, key=lambda a: -pontos[a]) if pontos[a]][:quantos]

def conferir(questoes):
    """Para a carga se houver assunto fora do catálogo, banca desconhecida ou formato que a banca não usa. Devolve a lista de problemas."""
    r = []
    for q in questoes:
        b = BANCAS.get(q["banca"])
        if b is None: r.append(f"{q['id']}: banca “{q['banca']}” não está em BANCAS (temas.py). Aceitas: {', '.join(BANCAS)}")
        elif q["formato"] not in b: r.append(f"{q['id']}: a {q['banca']} não usa o formato “{q['formato']}”")
        elif len(q["ops"]) != b[q["formato"]]: r.append(f"{q['id']}: a {q['banca']} usa {b[q['formato']]} alternativas neste formato, e a questão tem {len(q['ops'])}")
        todos = [q["assunto"], *q["outros_assuntos"]]
        if len(set(todos)) != len(todos): r.append(f"{q['id']}: assunto repetido")
        for a in todos:
            if a not in TODOS: r.append(f"{q['id']}: assunto “{a}” não está no catálogo (temas.py). Sugestões: {', '.join(sugerir(a + ' ' + q['pergunta'])) or 'nenhuma'}")
        if not q["orgao"] or not q["cargos"]: r.append(f"{q['id']}: falta o órgão ou o cargo")
        if q["nivel"] not in ("medio", "superior"): r.append(f"{q['id']}: nível deve ser medio ou superior")
        if q["situacao"] not in ("valida", "desatualizada", "anulada"): r.append(f"{q['id']}: situação “{q['situacao']}” não existe")
        if (q["certa"] is None) != (q["situacao"] == "anulada"): r.append(f"{q['id']}: só questão anulada fica sem gabarito")
    return r
