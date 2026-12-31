"""Fontes para ler na íntegra, ligadas aos assuntos do catálogo (temas.py).

Regras: só fonte oficial ou documentação do próprio autor. Todo link daqui foi aberto antes de entrar. Sem fonte boa, o tópico fica sem o botão.
F: código -> (nome, endereço, tipo). Tipo: lei, norma, guia ou livro (livro e norma paga ficam sem endereço: só a referência).
R: assunto -> lista de códigos. Para indicar o trecho, use (código, âncora, "o que ler"). A âncora "art9" leva direto ao artigo no site do Planalto.
T: regra para um tópico específico (expressão no texto oficial) -> lista que substitui a do assunto."""
import re
from temas import limpo
P = "https://www.planalto.gov.br/ccivil_03/"
N = "https://csrc.nist.gov/pubs/"
M = "https://learn.microsoft.com/pt-br/"
CONFERIDO = "30/12/2026"
F = {
 "cf": ("Constituição Federal", P + "constituicao/constituicao.htm", "lei"),
 "8112": ("Lei 8.112/1990, regime dos servidores", P + "leis/l8112cons.htm", "lei"),
 "8429": ("Lei 8.429/1992, improbidade", P + "leis/l8429.htm", "lei"),
 "12846": ("Lei 12.846/2013, anticorrupção", P + "_ato2011-2014/2013/lei/l12846.htm", "lei"),
 "11129": ("Decreto 11.129/2022, regulamenta a Lei Anticorrupção", P + "_ato2019-2022/2022/decreto/d11129.htm", "lei"),
 "12813": ("Lei 12.813/2013, conflito de interesses", P + "_ato2011-2014/2013/lei/l12813.htm", "lei"),
 "1171": ("Decreto 1.171/1994, Código de Ética", P + "decreto/d1171.htm", "lei"),
 "9784": ("Lei 9.784/1999, processo administrativo", P + "leis/l9784.htm", "lei"),
 "13709": ("Lei 13.709/2018, LGPD", P + "_ato2015-2018/2018/lei/l13709.htm", "lei"),
 "12965": ("Lei 12.965/2014, Marco Civil da Internet", P + "_ato2011-2014/2014/lei/l12965.htm", "lei"),
 "12737": ("Lei 12.737/2012, crimes cibernéticos", P + "_ato2011-2014/2012/lei/l12737.htm", "lei"),
 "14133": ("Lei 14.133/2021, licitações e contratos", P + "_ato2019-2022/2021/lei/l14133.htm", "lei"),
 "10947": ("Decreto 10.947/2022, plano de contratações anual", P + "_ato2019-2022/2022/decreto/d10947.htm", "lei"),
 "101": ("Lei Complementar 101/2000, responsabilidade fiscal", P + "leis/lcp/lcp101.htm", "lei"),
 "4320": ("Lei 4.320/1964, orçamento e contabilidade pública", P + "leis/l4320.htm", "lei"),
 "93872": ("Decreto 93.872/1986, execução financeira", P + "decreto/d93872.htm", "lei"),
 "10180": ("Lei 10.180/2001, sistemas de orçamento, finanças e controle", P + "leis/leis_2001/l10180.htm", "lei"),
 "179": ("Lei Complementar 179/2021, autonomia do Banco Central", P + "leis/lcp/lcp179.htm", "lei"),
 "200": ("Decreto-Lei 200/1967, organização da Administração Federal", P + "decreto-lei/del0200.htm", "lei"),
 "12527": ("Lei 12.527/2011, acesso à informação", P + "_ato2011-2014/2011/lei/l12527.htm", "lei"),
 "14129": ("Lei 14.129/2021, governo digital", P + "_ato2019-2022/2021/lei/l14129.htm", "lei"),
 "13460": ("Lei 13.460/2017, usuário do serviço público", P + "_ato2015-2018/2017/lei/l13460.htm", "lei"),
 "8159": ("Lei 8.159/1991, arquivos públicos", P + "leis/l8159.htm", "lei"),
 "9203": ("Decreto 9.203/2017, governança pública", P + "_ato2015-2018/2017/decreto/d9203.htm", "lei"),
 "9991": ("Decreto 9.991/2019, desenvolvimento de pessoas", P + "_ato2019-2022/2019/decreto/d9991.htm", "lei"),
 "12572": ("Decreto 12.572/2025, Política Nacional de Segurança da Informação", P + "_ato2023-2026/2025/decreto/d12572.htm", "lei"),
 "12573": ("Decreto 12.573/2025, Estratégia Nacional de Cibersegurança", P + "_ato2023-2026/2025/decreto/d12573.htm", "lei"),
 "mto": ("Manual Técnico de Orçamento, do governo federal", "https://www1.siop.planejamento.gov.br/mto/", "guia"),
 "mcasp": ("MCASP, Manual de Contabilidade Aplicada ao Setor Público, Tesouro Nacional. Confira a edição vigente", "", "livro"),
 "redacao": ("Manual de Redação da Presidência da República, 3ª edição", "https://www.gov.br/pt-br/servicos/consultar-o-manual-de-redacao-da-presidencia-da-republica", "guia"),
 "ppsi": ("Guia do Framework do PPSI 2.0 (PDF)", "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guiafwppsi2-0-v1-2-11062026.pdf", "guia"),
 "ppsinuvem": ("Guia de Segurança para Computação em Nuvem, PPSI 2.0 (PDF)", "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guianuvemppsi2-0-31out-v1-0.pdf", "guia"),
 "cert": ("Cartilha de Segurança para Internet, CERT.br", "https://cartilha.cert.br/fasciculos/", "guia"),
 "iso": ("ISO/IEC 27001 e 27002. Normas pagas, à venda na ABNT", "", "livro"),
 "dama": ("DAMA-DMBOK, 2ª edição. Livro pago", "", "livro"),
 "n30": ("NIST SP 800-30, avaliação de riscos (em inglês)", N + "sp/800/30/r1/final", "norma"),
 "n34": ("NIST SP 800-34, planos de contingência (em inglês)", N + "sp/800/34/r1/upd1/final", "norma"),
 "n61": ("NIST SP 800-61, resposta a incidentes (em inglês)", N + "sp/800/61/r3/final", "norma"),
 "n190": ("NIST SP 800-190, segurança de contêineres (em inglês)", N + "sp/800/190/final", "norma"),
 "n207": ("NIST SP 800-207, Zero Trust (em inglês)", N + "sp/800/207/final", "norma"),
 "n144": ("NIST SP 800-144, segurança em nuvem pública (em inglês)", N + "sp/800/144/final", "norma"),
 "n63": ("NIST SP 800-63-4, identidade digital (em inglês)", N + "sp/800/63/4/final", "norma"),
 "n40": ("NIST SP 800-40, gestão de correções (em inglês)", N + "sp/800/40/r4/final", "norma"),
 "n218": ("NIST SP 800-218, desenvolvimento seguro (em inglês)", N + "sp/800/218/final", "norma"),
 "n204": ("NIST SP 800-204D, segurança em CI/CD (em inglês)", N + "sp/800/204/d/final", "norma"),
 "n53": ("NIST SP 800-53, controles de segurança (em inglês)", N + "sp/800/53/r5/upd1/final", "norma"),
 "n55": ("NIST SP 800-55, medição em segurança (em inglês)", N + "sp/800/55/v1/final", "norma"),
 "n41": ("NIST SP 800-41, firewalls (em inglês)", N + "sp/800/41/r1/final", "norma"),
 "n57": ("NIST SP 800-57, gestão de chaves (em inglês)", N + "sp/800/57/pt1/r5/final", "norma"),
 "n123": ("NIST SP 800-123, segurança de servidores (em inglês)", N + "sp/800/123/final", "norma"),
 "n150": ("NIST SP 800-150, compartilhamento de ameaças (em inglês)", N + "sp/800/150/final", "norma"),
 "n12": ("NIST SP 800-12, introdução à segurança (em inglês)", N + "sp/800/12/r1/final", "norma"),
 "n115": ("NIST SP 800-115, testes de segurança (em inglês)", N + "sp/800/115/final", "norma"),
 "n137": ("NIST SP 800-137, monitoramento contínuo (em inglês)", N + "sp/800/137/final", "norma"),
 "nai": ("NIST AI 100-2, ataques a sistemas de IA (em inglês)", N + "ai/100/2/e2025/final", "norma"),
 "f203": ("NIST FIPS 203, padrão pós-quântico ML-KEM (em inglês)", N + "fips/203/final", "norma"),
 "f140": ("NIST FIPS 140-3, módulos criptográficos (em inglês)", N + "fips/140-3/final", "norma"),
 "mitre": ("MITRE ATT&CK (em inglês)", "https://attack.mitre.org/", "guia"),
 "owasp": ("OWASP Top 10 (em inglês)", "https://owasp.org/projects/top-ten", "guia"),
 "owaspia": ("OWASP Top 10 para LLM (em inglês)", "https://genai.owasp.org/llm-top-10/", "guia"),
 "k8s": ("Kubernetes, documentação de segurança (em inglês)", "https://kubernetes.io/docs/concepts/security/", "guia"),
 "mscomp": ("Microsoft, responsabilidade compartilhada na nuvem", M + "azure/security/fundamentals/shared-responsibility", "guia"),
 "entra": ("Microsoft, o que é o Entra", M + "entra/fundamentals/what-is-entra", "guia"),
 "ad": ("Microsoft, como proteger o Active Directory", M + "windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory", "guia"),
 "win": ("Microsoft, segurança do Windows", M + "windows/security/", "guia"),
 "estrela": ("Microsoft, esquema em estrela", M + "power-bi/guidance/star-schema", "guia"),
 "dax": ("Microsoft, referência de DAX", M + "dax/", "guia"),
 "etl": ("Microsoft, ETL e ELT", M + "azure/architecture/data-guide/relational-data/etl", "guia"),
 "bigdata": ("Microsoft, arquitetura de Big Data", M + "azure/architecture/guide/architecture-styles/big-data", "guia"),
 "pgsql": ("PostgreSQL, a linguagem SQL (em inglês)", "https://www.postgresql.org/docs/current/sql.html", "guia"),
 "pgidx": ("PostgreSQL, índices (em inglês)", "https://www.postgresql.org/docs/current/indexes.html", "guia"),
 "pgmvcc": ("PostgreSQL, concorrência (em inglês)", "https://www.postgresql.org/docs/current/mvcc.html", "guia"),
 "pgcon": ("PostgreSQL, chaves e restrições (em inglês)", "https://www.postgresql.org/docs/current/ddl-constraints.html", "guia"),
 "spark": ("Apache Spark, SQL e DataFrames (em inglês)", "https://spark.apache.org/docs/latest/sql-programming-guide.html", "guia"),
 "airflow": ("Apache Airflow, visão geral (em inglês)", "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/overview.html", "guia"),
 "mlflow": ("MLflow, documentação (em inglês)", "https://mlflow.org/docs/latest/", "guia"),
 "python": ("Python, tutorial oficial em português", "https://docs.python.org/pt-br/3/tutorial/index.html", "guia"),
 "r": ("R, introdução oficial (em inglês)", "https://cran.r-project.org/doc/manuals/r-release/R-intro.html", "guia"),
 "git": ("Livro Pro Git, em português", "https://git-scm.com/book/pt-br/v2", "guia"),
 "skmet": ("scikit-learn, métricas (em inglês)", "https://scikit-learn.org/stable/modules/model_evaluation.html", "guia"),
 "skcv": ("scikit-learn, validação cruzada (em inglês)", "https://scikit-learn.org/stable/modules/cross_validation.html", "guia"),
 "skpre": ("scikit-learn, preparação de dados (em inglês)", "https://scikit-learn.org/stable/modules/preprocessing.html", "guia"),
 "sksup": ("scikit-learn, aprendizado supervisionado (em inglês)", "https://scikit-learn.org/stable/supervised_learning.html", "guia"),
 "skrede": ("scikit-learn, redes neurais (em inglês)", "https://scikit-learn.org/stable/modules/neural_networks_supervised.html", "guia"),
 "skimp": ("scikit-learn, importância de atributos (em inglês)", "https://scikit-learn.org/stable/modules/permutation_importance.html", "guia"),
 "sktxt": ("scikit-learn, atributos de texto (em inglês)", "https://scikit-learn.org/stable/modules/feature_extraction.html", "guia"),
 "nistest": ("NIST, manual de métodos estatísticos (em inglês)", "https://www.itl.nist.gov/div898/handbook/", "guia"),
 "fpp3": ("Forecasting: Principles and Practice, livro aberto (em inglês)", "https://otexts.com/fpp3/", "guia"),
 "bpmn": ("OMG, especificação BPMN 2.0.2 (em inglês)", "https://www.omg.org/spec/BPMN/2.0.2/About-BPMN", "norma"),
 "scrum": ("Guia do Scrum (em inglês)", "https://scrumguides.org/scrum-guide.html", "guia"),
}
def _a(f, n, x): return (f, f"art{n}", x)
R = {
 # língua portuguesa: o manual oficial traz ortografia e gramática
 **{a: ["redacao"] for a in ("Ortografia", "Pontuação", "Concordância", "Regência", "Crase", "Colocação pronominal", "Significação das palavras")},
 # ética e regime do servidor
 "Princípios da Administração": [_a("cf", 37, "art. 37")], "Moralidade e interesse público": [_a("cf", 37, "art. 37"), "1171"], "Conflito de interesses": ["12813"],
 "Deveres e proibições do servidor": [_a("8112", 116, "arts. 116 e 117")], "Responsabilidade do servidor": [_a("8112", 121, "arts. 121 a 126-A")],
 "Processo administrativo disciplinar": [_a("8112", 127, "penalidades, arts. 127 a 142"), _a("8112", 143, "processo, arts. 143 a 182")],
 "Improbidade administrativa": [_a("8429", 9, "atos, arts. 9º a 11"), _a("8429", 12, "sanções, art. 12")], "Lei Anticorrupção": ["12846", "11129"], "Lei 8.112": ["8112"],
 "Ética e moral": ["1171"], "Ética e cidadania": ["1171"], "Código de Ética do servidor": ["1171"],
 # direito
 "Princípios fundamentais da Constituição": [_a("cf", 1, "arts. 1º a 4º")], "Direitos e garantias fundamentais": [_a("cf", 5, "art. 5º"), _a("cf", 6, "direitos sociais, arts. 6º a 11")],
 "Administração Pública na Constituição": [_a("cf", 37, "arts. 37 a 41")], "Poderes da União": [_a("cf", 44, "Legislativo, art. 44"), _a("cf", 76, "Executivo, art. 76"), _a("cf", 92, "Judiciário, art. 92")],
 "Atos administrativos": ["9784"], "Provimento e vacância": [_a("8112", 5, "provimento, art. 5º em diante"), _a("8112", 33, "vacância, arts. 33 a 35")],
 "Direitos e vantagens do servidor": [_a("8112", 40, "arts. 40 a 115")], "Seguridade social do servidor": [_a("8112", 183, "arts. 183 a 231")],
 # gestão
 "Organização do Estado": ["200"], "Descentralização e desconcentração": ["200"], "Agentes públicos": [_a("cf", 37, "arts. 37 a 41"), "8112"], "Atendimento ao cidadão": ["13460"], "Governança pública": ["9203"],
 "Treinamento e desenvolvimento": ["9991"], "Licitações e contratos": ["14133"], "Gestão de documentos": ["8159", "12527"], "Administração pública e governo digital": ["14129", "9203"],
 "BPMN": ["bpmn"], "Métodos ágeis": ["scrum"],
 # orçamento
 "Fundamentos do orçamento": ["4320", "mto"], "Orçamento do Banco Central": ["179"], "PPA, LDO e LOA": [_a("cf", 165, "art. 165"), "mto"], "Princípios e ciclo orçamentário": [_a("cf", 165, "arts. 165 a 169"), _a("4320", 2, "arts. 2º a 8º")],
 "Classificação da despesa": [_a("4320", 12, "arts. 12 a 21"), "mto"], "Créditos adicionais": [_a("4320", 40, "arts. 40 a 46"), _a("cf", 167, "art. 167")], "Programação financeira": ["93872", "10180"],
 "Empenho, liquidação e pagamento": [_a("4320", 58, "arts. 58 a 70"), _a("93872", 22, "art. 22 em diante")], "Restos a pagar": [_a("4320", 36, "arts. 36 e 37"), _a("93872", 67, "art. 67")],
 "Suprimento de fundos": [_a("4320", 68, "arts. 68 e 69"), _a("93872", 45, "art. 45")], "Contabilidade pública": [_a("4320", 83, "arts. 83 a 106"), "mcasp"], "Controle interno e externo": [_a("cf", 70, "arts. 70 a 75"), _a("4320", 75, "arts. 75 a 82")],
 "Transparência": [_a("101", 48, "art. 48"), "12527"], "Lei de Responsabilidade Fiscal": ["101"], "Riscos e conformidade no orçamento": ["9203"],
 # dados
 "Data warehouse e data lake": ["bigdata"], "Modelagem dimensional": ["estrela"], "Transações e concorrência": ["pgmvcc"], "Índices e desempenho": ["pgidx"], "SQL": ["pgsql"], "Chave primária e estrangeira": ["pgcon"],
 "ETL e ELT": ["etl"], "Pipelines e orquestração": ["airflow"], "Big Data": ["spark", "bigdata"], "Computação em nuvem": ["mscomp"], "Python": ["python"], "R para dados": ["r"], "Git": ["git"], "Docker e Kubernetes": ["k8s"], "Power BI e DAX": ["dax", "estrela"],
 "Qualidade de dados": ["dama"], "Governança de dados": ["dama"],
 # estatística
 **{a: ["nistest"] for a in ("Estatística descritiva", "Distribuições de probabilidade", "Estimação e intervalo de confiança", "Teste de hipóteses", "Regressão", "Análise exploratória", "Experimentos e teste A/B")}, "Séries temporais": ["fpp3"],
 # IA
 "Aprendizado de máquina": ["sksup"], "Algoritmos de aprendizado": ["sksup"], "Preparação de dados e atributos": ["skpre"], "Treino, validação e sobreajuste": ["skcv"], "Métricas de modelos": ["skmet"], "Explicabilidade e vieses": ["skimp"], "MLOps": ["mlflow"],
 "Redes neurais": ["skrede"], "Processamento de linguagem natural": ["sktxt"], "Limites da IA generativa": ["owaspia"],
 "LGPD": ["13709"], "Privacidade e anonimização": [_a("13709", 12, "art. 12"), _a("13709", 46, "art. 46")], "Marco Civil da Internet": ["12965"], "Crimes cibernéticos": ["12737"],
 # segurança
 "Confidencialidade, integridade e disponibilidade": ["n12", "iso"], "Autenticação": ["cert", "n63"], "Golpes e malware": ["cert"], "Medidas de proteção": ["cert"], "Gestão de identidades e acessos": ["n63", "entra"],
 "Gestão de vulnerabilidades": ["n40"], "Gestão de riscos de segurança": ["n30"], "Red Team, Blue Team e Purple Team": ["n115"], "Inteligência de ameaças": ["n150"], "MITRE ATT&CK": ["mitre"], "SIEM, SOAR e EDR": ["n137"], "Resposta a incidentes": ["n61"],
 "Desenvolvimento seguro": ["n218"], "Análise de código e SAST": ["owasp"], "Segurança de IA": ["owaspia", "nai"], "Segurança em nuvem": ["ppsinuvem", "n144", "mscomp"], "Segurança de contêineres": ["n190", "k8s"], "Segurança de redes": ["n41"],
 "Active Directory": ["ad"], "Zero Trust": ["n207"], "Segurança de sistemas operacionais": ["n123", "win"], "Criptografia": ["n57"], "Criptografia pós-quântica": ["f203"], "HSM e gestão de chaves": ["f140", "n57"], "Acessos privilegiados (PAM)": ["n53"],
 "Controles de segurança": ["n53", "n55"], "Backup e continuidade": ["n34"], "PPSI": ["ppsi"], "Normas federais de segurança": ["12572", "12573"],
}
T = [
 (r"^disposicoes preliminares \(do art", [_a("8112", 1, "arts. 1º a 4º")]), (r"^provimento \(", [_a("8112", 5, "arts. 5º a 32")]), (r"^vacancia \(", [_a("8112", 33, "arts. 33 a 35")]), (r"^regime disciplinar \(", [_a("8112", 116, "arts. 116 a 142")]),
 (r"^disposicoes gerais \(do art", [_a("8112", 236, "arts. 236 a 242")]), (r"^probidade e integridade", [_a("8429", 1, "art. 1º"), "1171"]), (r"^responsabilidade objetiva", [_a("12846", 1, "arts. 1º a 4º")]), (r"^atos lesivos", [_a("12846", 5, "art. 5º")]),
 (r"^acordo de leniencia", [_a("12846", 16, "arts. 16 e 17"), "11129"]), (r"^lei no 8\.429", ["8429"]), (r"plano de contratacoes anual", [_a("14133", 18, "planejamento, art. 18"), "10947"]), (r"^reajustes", [_a("14133", 124, "alteração, art. 124"), _a("14133", 135, "repactuação, art. 135")]),
 (r"^modalidades de empenho", [_a("4320", 60, "arts. 60 e 61")]), (r"exercicios anteriores", [_a("4320", 37, "art. 37")]), (r"^autonomia administrativa", ["179"]), (r"^auditoria e fiscal", [_a("cf", 70, "arts. 70 a 75")]),
 (r"entra id", ["entra", "n144"]), (r"responsabilidades de seguranca dos provedores", ["mscomp", "n144"]), (r"backup, restauracao", ["n34"]), (r"codeql", ["owasp"]), (r"ci/cd", ["n204"]), (r"windows 11", ["win"]),
 (r"iso/iec 27001", ["iso", "n207", "n63"]),
]
T = [(re.compile(x), v) for x, v in T]

def refs_do_topico(texto, assuntos, maximo=4):
    """Fontes de um tópico: a regra específica, se houver; senão, as dos assuntos. Devolve [(nome, endereço, tipo)]."""
    t = limpo(texto.replace("º", "o")); lista = next((v for x, v in T if x.search(t)), None) or [r for a in assuntos for r in R.get(a, [])]
    r = []
    for x in lista:
        cod, anc, onde = x if isinstance(x, tuple) else (x, "", "")
        nome, end, tipo = F[cod]; item = (nome + (f": {onde}" if onde else ""), end + (f"#{anc}" if anc else ""), tipo)
        if item not in r: r.append(item)
    return r[:maximo]
