"""Páginas de concurso: /concursos/, /concursos/<concurso>/ e uma página por cargo, com a análise do edital e o painel de estudos.
O conteúdo programático é o texto oficial, em ferramentas/editais/<arquivo>.json. A análise (textos abaixo) é nossa.
Para um concurso novo: gere o JSON a partir do PDF oficial, preencha um dicionário como BCB e inclua em CONCURSOS."""
import hashlib, json, os, re
from urllib.parse import urlencode
from html import escape as e

from temas import BANCAS, assuntos_do_topico
from referencias import refs_do_topico
from resumos import resumos_do_topico
from edital_anpd import ANPD
from edital_dpu import DPU

AQUI = os.path.dirname(os.path.abspath(__file__))

# Análise de cada disciplina: o que a prova pede, por onde começar e o erro comum.
A = {
 "Língua Portuguesa": dict(pede="Interpretar textos e reconhecer o efeito de cada troca de palavra, pontuação ou ordem. A gramática aparece a serviço do sentido.",
   comece="Interpretação e coesão (itens 1 e 4). Depois, pontuação, concordância, regência e crase. Deixe a reescrita (item 6) para o fim, porque ela junta tudo.",
   cuidado="Estudar só regra decorada. O item 6 inteiro é sobre reescrever sem mudar o sentido."),
 "Língua Inglesa": dict(pede="Só leitura. O edital não pede redação nem áudio, e a gramática entra apenas no que ajuda a entender o texto.",
   comece="Ler um texto curto por dia sobre economia ou tecnologia, separando ideia principal, detalhe e conclusão que se pode tirar.",
   cuidado="Traduzir palavra por palavra. O item 1.3 cobra o que está implícito, e o 1.4, a comparação entre dois textos."),
 "Raciocínio Lógico Matemático": dict(pede="Lógica de proposições e problemas de situação, somados a uma revisão da matemática básica.",
   comece="Conectivos, equivalências e negações. Em seguida, contagem, probabilidade e porcentagem.",
   cuidado="Tentar cobrir a lista inteira por igual. Ela é longa para 6 questões: resolva exercícios de cada tipo e aprofunde só onde errar."),
 "Legislação e Ética": dict(pede="Princípios da Administração, deveres do servidor e três leis: 8.429/1992, 12.846/2013 e 8.112/1990.",
   comece="As três leis, no texto atualizado do site do Planalto. Os itens 1 a 4 ficam fáceis depois delas.",
   cuidado="Usar material antigo da Lei de Improbidade. Ela mudou bastante em 2021, com a Lei nº 14.230, e hoje exige intenção (dolo)."),
 "Fundamentos, arquitetura, modelagem e bancos de dados": dict(pede="A base de tudo: conceitos de dados, metadados, modelagem relacional e dimensional, bancos NoSQL e SQL.",
   comece="Modelo entidade-relacionamento e normalização. Depois SQL com junções, agregação e funções de janela. Feche com fatos, dimensões e arquiteturas (data warehouse, data lake e lakehouse).",
   cuidado="Saber SQL no trabalho e não treinar no papel. Atenção a valores nulos, à ordem de execução e à diferença entre WHERE e HAVING."),
 "Programação e engenharia de software aplicada a dados": dict(pede="Lógica e algoritmos, Python, R, Git, testes, Docker e Kubernetes, em apenas 6 questões.",
   comece="Lógica, estruturas de dados e Python com pandas. Depois Git, que é rápido de aprender.",
   cuidado="Aprender R do zero antes do resto. Reconheça para que serve cada pacote citado e volte a ele se sobrar tempo."),
 "Engenharia, integração e processamento de dados": dict(pede="Como o dado sai da origem e chega pronto: ETL e ELT, filas, Spark, observabilidade e nuvem.",
   comece="ETL e ELT, processamento em lote e em tempo real. Depois Kafka, Airflow e Spark, sempre pela função de cada um.",
   cuidado="Confundir as ferramentas. Airflow organiza a ordem das tarefas, Kafka transporta eventos e Spark processa grandes volumes."),
 "Probabilidade, estatística, econometria e inferência": dict(pede="A parte mais pesada do cargo: da estatística descritiva até inferência causal e valores extremos.",
   comece="Descritiva, probabilidade e distribuições. Depois intervalo de confiança, teste de hipóteses e regressão. O restante só faz sentido com essa base.",
   cuidado="Deixar para o fim. São 10 questões, sem calculadora (item 12.11), e parte da matéria leva semanas para firmar. O edital repete o bloco de probabilidade: marque uma vez e siga."),
 "Análise, inteligência de negócios e visualização de dados": dict(pede="Analisar, escolher o gráfico certo, montar indicadores e conhecer Power BI com DAX.",
   comece="Análise exploratória e escolha de gráficos. Depois modelagem e medidas no Power BI.",
   cuidado="Achar que é só bom senso. Diferencie eficácia, eficiência e efetividade, e medida de coluna calculada."),
 "Aprendizado de máquina, ciência de dados e inteligência artificial": dict(pede="Dos modelos clássicos até LLM, RAG e agentes. É a lista mais extensa do cargo para 8 questões.",
   comece="Tipos de aprendizado, treino e teste, sobreajuste e métricas. Só depois redes neurais, linguagem natural e IA generativa.",
   cuidado="Pular as métricas para chegar logo na IA generativa. Precisão, revocação e F1 servem de base para o resto."),
 "Qualidade, governança, privacidade, segurança, ética e IA responsável": dict(pede="Qualidade de dados, papéis de governança, LGPD, segurança e uso responsável de IA.",
   comece="LGPD no texto da lei. Depois dimensões da qualidade e papéis (data owner, data steward e custodiante).",
   cuidado="Trocar anonimização por pseudonimização. Na segunda, a pessoa ainda pode ser identificada com uma informação adicional."),
 "Inteligência de decisão, setor público e contexto institucional": dict(pede="Transformar problema em pergunta, comparar cenários e avaliar políticas públicas, com gestão de projetos e de processos.",
   comece="Projetos, processos e planejamento estratégico, que são conhecidos de quem trabalha com TI. Depois análise de cenários e otimização.",
   cuidado="Desprezar por parecer teórica. É uma boa candidata a tema de discursiva, porque pede argumentação."),
 "Gestão de ameaças, vulnerabilidades e riscos cibernéticos": dict(pede="O caminho completo do risco: identificar, classificar, tratar, medir e aceitar o que sobra.",
   comece="Diferença entre ameaça, vulnerabilidade, impacto e risco. Depois as opções de tratamento e o risco residual.",
   cuidado="Priorizar só pela gravidade técnica. O item 1.7 fala em riscos institucionais: conta também o impacto no negócio."),
 "Defesa cibernética, inteligência de ameaças e resposta a incidentes": dict(pede="Como um centro de operações de segurança funciona e responde a um ataque.",
   comece="Etapas da resposta a incidentes (item 2.10) e as siglas do item 2.8. Depois MITRE ATT&CK e inteligência de ameaças.",
   cuidado="Misturar SIEM, SOAR, EDR, XDR e NDR. Faça uma tabela com o que cada um observa e o que ele faz."),
 "Segurança de aplicações, desenvolvimento seguro e inteligência artificial": dict(pede="Segurança dentro do desenvolvimento e riscos próprios da IA. O edital cita SonarQube, GitHub Enterprise e CodeQL.",
   comece="DevSecOps e análise estática (SAST). Depois as ameaças a sistemas de IA, como injeção de prompt e vazamento de dados.",
   cuidado="Estudar só a teoria de desenvolvimento seguro. Quatro dos nove itens tratam de inteligência artificial."),
 "Segurança de nuvem, contêineres e ambientes de orquestração": dict(pede="Responsabilidade compartilhada, identidade na nuvem, contêineres, Kubernetes e OpenShift.",
   comece="Modelos de nuvem e quem responde por quê (item 4.5). Depois contêineres e Kubernetes: imagens, segredos e políticas de rede.",
   cuidado="Achar que o provedor cuida de tudo. Dados, acessos e configuração costumam ficar com o cliente."),
 "Segurança de redes, identidades e sistemas operacionais": dict(pede="A lista com mais itens do cargo: redes, Active Directory, Zero Trust, Windows e Red Hat.",
   comece="Segmentação, firewall e proxy. Depois Active Directory e Zero Trust, que aparecem com detalhe no edital.",
   cuidado="Estudar cada produto por inteiro. O foco é proteção: endurecimento (hardening), atualização, privilégio e auditoria."),
 "Criptografia, proteção de chaves e gestão de acessos privilegiados": dict(pede="Criptografia pós-quântica, módulos HSM e gestão de acessos privilegiados (PAM).",
   comece="Revise criptografia simétrica, assimétrica e hash, mesmo sem estarem listadas: a pós-quântica depende delas. Depois HSM e PAM.",
   cuidado="Usar material tradicional de criptografia. Quatro dos onze itens são sobre computação quântica, tema ausente em muitas apostilas."),
 "Arquitetura, planejamento e avaliação de controles de segurança": dict(pede="Escolher, medir e melhorar controles, e manter o negócio de pé quando algo falha.",
   comece="Controles preventivos, detectivos e responsivos. Depois continuidade: BIA, RTO, RPO e backup.",
   cuidado="Inverter RTO e RPO. RTO é o tempo para voltar; RPO é quanto de dado se aceita perder."),
 "Governança, normas e maturidade em privacidade e segurança da informação": dict(pede="O PPSI, programa do governo federal para privacidade e segurança, e as normas federais da área.",
   comece="O material oficial do PPSI no portal gov.br. Ele responde sozinho a boa parte dos 7 itens.",
   cuidado="Pular por ser desconhecido. São 6 questões em uma lista curta: cada item daqui vale mais do que a média."),
 "Raciocínio Lógico Matemático/tec": dict(pede="Lógica e, principalmente, matemática financeira: 6 dos 12 itens tratam de juros, descontos, amortização e investimentos.",
   comece="Lógica proposicional e porcentagem. Depois juros simples e compostos, SAC e Price.",
   cuidado="Estudar só lógica. Metade da lista é financeira, e a prova não permite calculadora (item 12.11)."),
 "Letramento em Tecnologia": dict(pede="A informática desta prova. São três blocos: banco de dados, segurança da informação e inteligência artificial.",
   comece="Segurança da informação, que é a mais próxima do dia a dia. Depois inteligência artificial e, por fim, banco de dados com SQL básico.",
   cuidado="Estudar Windows, Word e Excel. Esses programas não aparecem no conteúdo programático deste edital."),
 "Cidadania": dict(pede="Ética no serviço público e três normas: Decreto nº 1.171/1994, Lei nº 8.112/1990 e Lei nº 8.429/1992.",
   comece="Código de Ética (Decreto 1.171), que é curto. Depois o regime disciplinar da Lei 8.112.",
   cuidado="Estudar a Lei 8.112 duas vezes. Ela volta em Direito Administrativo: estude uma vez e marque nos dois lugares."),
 "Noções de Direito Constitucional e Administrativo": dict(pede="Constituição na parte de direitos, servidores e Poderes, e a Lei nº 8.112/1990 quase inteira.",
   comece="Lei 8.112, pelos artigos indicados no próprio edital. Depois os direitos fundamentais e a parte de Administração Pública da Constituição.",
   cuidado="Ler a lei sem recorte. O edital diz quais artigos estudar: aproveite."),
 "Gestão Pública": dict(pede="Estado e governo, organização, atendimento, comunicação, conflitos e governança.",
   comece="Descentralização e desconcentração, governança e atendimento ao cidadão.",
   cuidado="Trocar descentralização por desconcentração. Na primeira surge outra pessoa jurídica; na segunda, só a divisão interna."),
 "Gestão de Pessoas": dict(pede="Modelos de administração e as rotinas de recursos humanos.",
   comece="Os três modelos (patrimonialista, burocrático e nova gestão pública). Depois seleção, desempenho e treinamento.",
   cuidado="Confundir recrutamento com seleção. Recrutar é atrair candidatos; selecionar é escolher."),
 "Gestão Logística e Patrimonial": dict(pede="Compras, estoques, armazenagem, patrimônio e documentos.",
   comece="Estoque de segurança, ponto de pedido e curva ABC. Depois compras e patrimônio.",
   cuidado="Usar a lei antiga de licitações. A Lei nº 14.133/2021, citada em Orçamento, é a que vale hoje."),
 "Gestão Orçamentária e Financeira": dict(pede="A lista mais longa do cargo: orçamento, execução da despesa, contratos, contabilidade pública e responsabilidade fiscal.",
   comece="PPA, LDO e LOA. Depois empenho, liquidação e pagamento, e restos a pagar.",
   cuidado="Tentar esgotar a lista. São 8 questões para mais de 60 tópicos: garanta o ciclo do orçamento e as fases da despesa primeiro."),
 "Segurança Institucional": dict(pede="Riscos, continuidade, fraudes, inteligência e comportamento seguro. Um dos cinco itens é segurança da informação.",
   comece="Segurança da informação, aproveitando o que você estudou em Letramento em Tecnologia. Depois riscos e continuidade.",
   cuidado="Deixar para o fim. São 8 questões com peso 1,2 em só cinco itens, a melhor relação entre pontos e tópicos do cargo."),
}

OFICIAL = "https://conhecimento.fgv.br/concursos/bcb26"
PDF = "https://conhecimento.fgv.br/sites/default/files/concursos/"
AUD_COMUM = [
 ("Errar não tira ponto", "O edital não prevê desconto por resposta errada (itens 10.1 e 10.3). Não deixe nenhuma questão em branco."),
 ("A praça é definitiva", "Você escolhe a cidade da vaga na inscrição e concorre só ali. Não há aproveitamento em outra praça (3.8.4) nem pedido de remoção para outra praça durante o estágio probatório (3.8.3)."),
 ("Experiência vale até 5 pontos, mas só depois da graduação", "É 1 ponto por ano completo na área do perfil (13.18 e 13.20.1). Comece já a pedir as declarações: a carteira de trabalho sozinha não basta (13.19)."),
 ("Só o maior título acadêmico conta", "Doutorado vale 5, mestrado vale 3 e especialização vale 1. Eles não se somam entre si (13.10)."),
 ("Relógio e lápis eliminam", "São proibidos na prova, junto com borracha, calculadora e boné (12.11 e 12.12). Treine a noção de tempo sem relógio."),
]
AUD_FASES = [("Prova objetiva", "8h às 13h", "90 questões de múltipla escolha, com 5 alternativas"), ("Prova discursiva", "16h às 20h", "2 questões de até 30 linhas, 20 pontos cada"), ("Títulos", "até 10 pontos", "só para quem passar na discursiva"), ("Vida pregressa e curso", "eliminatórios", "curso de 92 horas em 12 dias")]
AUD_DISC = dict(titulo="A discursiva vale 40 dos 140 pontos", texto="São duas questões sobre conhecimentos especializados, e é preciso tirar pelo menos 10 pontos <b>em cada uma</b>. Uma questão ruim elimina, mesmo com a outra perfeita (11.9).",
  passos=["A partir da quarta semana, escreva uma resposta de 30 linhas por semana, à mão e com caneta.", "Use uma estrutura fixa: conceito, aplicação ao caso, riscos e conclusão.", "Escolha temas das disciplinas com mais questões e peça que alguém leia.", "Fugir do assunto ou copiar o enunciado reduz a nota (11.7.2)."])
AUD = dict(edital="Edital nº 01/2026", pdf=PDF + "edital-auditor_bcn-2026.pdf", escolaridade="Nível superior em qualquer área", salario="R$ 20.000,00", taxa="R$ 100,00", jornada="40 horas por semana",
  antes="Analista", corte=dict(g=15, e=30), peso=1, extra="Discursiva (40) e títulos (10)", total=140, fases=AUD_FASES, disc=AUD_DISC)

BCB = dict(
 slug="banco-central", nome="Banco Central", curto="Bacen", banca="FGV", orgao="Banco Central", bancas_antes="Cebraspe e Cesgranrio", arquivo="banco_central.json", oficial=OFICIAL, publicado="28/12/2026", conferido="30/12/2026",
 abre="2027-01-04T16:00:00-03:00", fecha="2027-02-04T18:00:00-03:00", prova="2027-04-11", prova_txt="11/04/2027 (data provável)",
 # Datas: quando e texto (página); titulo, ini, fim e nota (Google Agenda). Prazo com hora vira evento que TERMINA na hora limite; só com dia vira dia inteiro.
 # Horas de Brasília. cargos=[ids] quando a data não vale para todos. Conferir no edital e atualizar a cada retificação.
 datas=[
  dict(quando="04/01/2027, 16h", texto="Abrem as inscrições e os pedidos de isenção", titulo="Abertura das inscrições e da isenção", ini="2027-01-04T16:00", fim="2027-01-04T17:00", nota="As inscrições abrem às 16h e vão até 04/02/2027, às 18h. O pedido de isenção da taxa também abre às 16h, mas termina em 06/01/2027, às 18h."),
  dict(quando="06/01/2027, 18h", texto="Termina o prazo para pedir isenção da taxa. São só três dias", titulo="Último dia para pedir isenção da taxa (até 18h)", ini="2027-01-06T17:00", fim="2027-01-06T18:00", nota="O pedido de isenção termina às 18h. Vale para inscritos no CadÚnico com renda de até meio salário mínimo por pessoa e para doadores de medula óssea (item 5.1). Separe os documentos antes."),
  dict(quando="04/02/2027, 18h", texto="Encerram as inscrições", titulo="Último dia de inscrição (até 18h)", ini="2027-02-04T17:00", fim="2027-02-04T18:00", nota="As inscrições encerram às 18h. Evite deixar para a última hora. Depois de se inscrever, gere a GRU: ela vence em 05/02/2027."),
  dict(quando="05/02/2027", texto="Último dia para pagar a taxa (GRU)", titulo="Último dia para pagar a taxa (GRU)", ini="2027-02-05", fim="2027-02-06", nota="Taxa: R$ 100,00 para Auditor e R$ 70,00 para Técnico. Pague dentro do horário do seu banco. Pagamento depois deste dia não vale."),
  dict(quando="05/04/2027", texto="Divulgação dos locais de prova, a partir deste dia", titulo="Consultar o local de prova", ini="2027-04-05", fim="2027-04-06", nota="Os locais saem a partir deste dia, no site da FGV. Consulte o endereço e planeje o caminho."),
  dict(quando="11/04/2027, 8h às 13h", texto="Prova objetiva de Auditor (data provável)", titulo="Prova objetiva de Auditor", ini="2027-04-11T08:00", fim="2027-04-11T13:00", cargos=["inteligencia", "ciber"], nota="Data provável, segundo o edital: confirme antes. Os portões fecham às 7h30. Chegue às 6h30, com documento e caneta. A discursiva é no mesmo dia, das 16h às 20h."),
  dict(quando="11/04/2027, 16h às 20h", texto="Prova discursiva de Auditor (data provável)", titulo="Prova discursiva de Auditor", ini="2027-04-11T16:00", fim="2027-04-11T20:00", cargos=["inteligencia", "ciber"], nota="Data provável, segundo o edital: confirme antes. Os portões fecham às 15h30. São 2 questões de até 30 linhas."),
  dict(quando="11/04/2027, 8h às 13h30", texto="Prova objetiva e redação de Técnico, no mesmo turno (data provável)", titulo="Prova objetiva e redação de Técnico", ini="2027-04-11T08:00", fim="2027-04-11T13:30", cargos=["tecnico"], nota="Data provável, segundo o edital: confirme antes. Os portões fecham às 7h30. Chegue às 6h30, com documento e caneta. São 80 questões e 1 redação."),
 ],
 inscricoes="04/01 a 04/02/2027", local_prova="Ver o local no site da FGV, a partir de 05/04/2027", autor="do Banco Central, publicado pela FGV", vinculo="o Banco Central ou com a FGV",
 nota_datas="A isenção vale para inscritos no CadÚnico com renda de até meio salário mínimo por pessoa e para doadores de medula óssea (item 5.1).", nota_vagas="11.10.1",
 plano=("até 28/02", "de 01/03 a 28/03", "de 29/03 a 10/04"),
 combina=[("Você gosta de dados, estatística e IA", 0, "Inteligência de Dados"), ("Você vem de infraestrutura, redes ou segurança", 1, "Segurança Cibernética"), ("Você tem nível médio ou prefere a área administrativa", 2, "Técnico")],
 nota_combina="As provas de Auditor e de Técnico são na mesma manhã, 11/04/2027. Não dá para fazer as duas.", editais=[(0, "nº 01/2026 (Auditor)"), (2, "nº 02/2026 (Técnico)")],
 seo_cargos="Inteligência de Dados, Segurança Cibernética e Técnico",
 fora="O edital de Auditor também tem os perfis Supervisão (37 vagas) e Política Econômica (10 vagas). Eles não têm disciplina de TI nem de informática, por isso não entraram nesta análise.",
 cargos=[
  dict(AUD, id="inteligencia", slug="inteligencia-de-dados", nome="Auditor: Inteligência de Dados", curto="Inteligência de Dados", tipo="ti", grupos=[("geral", "Conhecimentos gerais", "g"), ("inteligencia", "Conhecimentos específicos", "e")],
   vagas=[("Brasília", 26, 16, 75), ("São Paulo", 7, 4, 20), ("Rio de Janeiro", 5, 3, 75)],
   resumo="Para quem trabalha com dados, BI, estatística ou inteligência artificial. É o único perfil de TI com vagas fora de Brasília.",
   leitura=[("Estatística decide mais do que programação", "Probabilidade e estatística têm 10 questões, contra 6 de programação. Quem vem do desenvolvimento precisa inverter a prioridade do dia a dia."),
            ("No Rio, a discursiva pesa ainda mais", "Serão corrigidas até 75 discursivas de ampla concorrência para 3 vagas. Em Brasília são 75 para 16, e em São Paulo, 20 para 4 (3.1 e 11.10)."),
            ("Passar do corte não basta", "O mínimo é acertar 15 gerais e 30 específicas (10.11). Só que a discursiva é corrigida apenas até o limite de cada praça, então mire bem acima.")] + AUD_COMUM),
  dict(AUD, id="ciber", slug="seguranca-cibernetica", nome="Auditor: Segurança Cibernética", curto="Segurança Cibernética", tipo="ti", grupos=[("geral", "Conhecimentos gerais", "g"), ("ciber", "Conhecimentos específicos", "e")],
   vagas=[("Brasília", 15, 10, 50)],
   resumo="Para quem trabalha com segurança, infraestrutura, redes ou nuvem. Todas as vagas são em Brasília.",
   leitura=[("Pontos bem divididos: não existe matéria descartável", "Seis disciplinas têm 8 questões e duas têm 6. Ir muito mal em uma delas pesa quase o mesmo que em qualquer outra."),
            ("O edital cita produtos pelo nome", "Entra ID, OpenShift, Active Directory, Windows 11, Red Hat, SonarQube e CodeQL. Conheça a função e a proteção de cada um."),
            ("Temas novos ocupam bastante espaço", "Computação quântica, segurança de IA e governança com o PPSI somam 15 dos 82 itens específicos. Muito material antigo não cobre isso."),
            ("Passar do corte não basta", "O mínimo é acertar 15 gerais e 30 específicas (10.11). Serão corrigidas até 50 discursivas de ampla concorrência para 10 vagas (3.1 e 11.10).")] + AUD_COMUM),
  dict(id="tecnico", slug="tecnico", gerais=4, corrige="Redações", nome="Técnico: Suporte Técnico Administrativo", curto="Técnico", antes="Técnico", tipo="info", grupos=[("tecnico", "", "")],
   edital="Edital nº 02/2026", pdf=PDF + "edital-tecnico_bcn-2026.pdf", escolaridade="Nível médio", salario="R$ 8.300,00", taxa="R$ 70,00", jornada="40 horas por semana",
   corte=dict(g=15, e=25), peso=1.2, extra="Redação (60)", total=150, vagas=[("Lotação nacional", 50, 31, 155)],
   fases=[("Prova objetiva e redação", "8h às 13h30", "80 questões e 1 redação, no mesmo turno"), ("Peso das questões", "1 e 1,2", "gerais valem 1 ponto; específicas valem 1,2"), ("Redação", "até 60 pontos", "de 20 a 30 linhas"), ("Vida pregressa", "eliminatória", "análise de documentos e antecedentes")],
   disc=dict(titulo="A redação vale 60 dos 150 pontos", texto="É 40% da nota em uma única folha. Abaixo de 30 pontos, você está eliminado (11.9). O tema sai do conteúdo programático do próprio cargo (11.7).",
    passos=["Escreva uma redação de 20 a 30 linhas por semana desde o começo, à mão e com caneta.", "Conteúdo e organização valem 42 pontos; gramática vale 18 (11.6). Comece pelos argumentos.", "Cada erro de norma culta tira 1,2 ponto, e cada palavra mal escolhida tira 0,6.", "Na prova, reserve cerca de 1h15 para a redação. Sobram pouco mais de 3 minutos por questão."]),
   resumo="Para quem tem nível médio e quer uma vaga federal. A informática tem 10 questões e se chama Letramento em Tecnologia.",
   leitura=[("A redação é a maior prova do concurso", "Vale o mesmo que as 50 questões específicas juntas: 60 pontos. Quem deixa para treinar no fim perde a maior fatia da nota."),
            ("A informática mudou de cara", "Não há Windows, Word nem Excel no conteúdo. São banco de dados, segurança da informação e inteligência artificial, em 10 das 30 questões gerais."),
            ("Tecnologia ajuda em dois lugares", "Segurança da informação cai em Letramento em Tecnologia e volta em Segurança Institucional (item 5), onde cada questão vale 1,2."),
            ("Você não escolhe a cidade", "A lotação pode ser em qualquer unidade do Banco Central, conforme a necessidade do serviço (3.8.1). O edital lista dez cidades no Anexo IV."),
            ("Errar não tira ponto", "O edital não prevê desconto por resposta errada (10.1 e 10.3). Não deixe nenhuma questão em branco."),
            ("Passar do corte não basta", "O mínimo é acertar 15 gerais e 25 específicas (10.11). Serão corrigidas até 155 redações de ampla concorrência para 31 vagas (3.1 e 11.10)."),
            ("Relógio e lápis eliminam", "São proibidos na prova, junto com borracha, calculadora e boné (12.11 e 12.12). Treine a noção de tempo sem relógio.")]),
 ])
# Concurso com pronto=False só aparece na prévia (RASCUNHO=1 python3 ferramentas/gerar.py, sempre em uma cópia da pasta)
RASCUNHO = bool(os.environ.get("RASCUNHO"))
CONCURSOS = [c for c in (BCB, ANPD, DPU) if c.get("pronto", True) or RASCUNHO]
EM_PREPARO = []  # dict(nome, texto, link): concurso com edital publicado e página ainda em construção

# Totais de questões, gravados por gera_carga.py (pasta privada). A página corrige com o número do momento
CONTAGEM = json.load(open(os.path.join(AQUI, "contagem.json"), encoding="utf-8")) if os.path.exists(os.path.join(AQUI, "contagem.json")) else dict(total=0, reais=0, ineditas=0, cargos={})

def _id(disciplina, t): return hashlib.md5((disciplina + "|" + t["p"] + "|" + t["t"]).encode()).hexdigest()[:8]

def disciplinas(c, cargo):
    """Disciplinas do cargo, com a análise e os tópicos. O id do tópico sai do texto: a mesma matéria em dois cargos conta uma vez só."""
    d = json.load(open(os.path.join(AQUI, "editais", c["arquivo"]), encoding="utf-8")); r = []
    for chave, _, mod in cargo["grupos"]:
        for i, x in enumerate(d[chave]):
            m = mod or ("g" if i < cargo["gerais"] else "e")
            an = c["analise"][x["nome"]] if x["nome"] in c.get("analise", {}) else A.get(x["nome"] + "/tec") if chave == "tecnico" and x["nome"] + "/tec" in A else A[x["nome"]]
            r.append(dict(nome=x["nome"], q=x.get("q"), mod=m, an=an, topicos=[dict(t, id=_id(x["nome"], t)) for t in x["topicos"]]))
    # Liga cada tópico aos assuntos do banco de questões. Sem ligação, a geração para: complete o catálogo em temas.py
    for x in r:
        for t in x["topicos"]:
            t["a"] = assuntos_do_topico(x["nome"], t["t"], t["p"])
            t["f"], t["r"] = refs_do_topico(t["t"], t["a"]), [(r["slug"], r["nome"]) for r in resumos_do_topico(t["t"], t["a"])]
            if RASCUNHO or x["mod"] in cargo.get("preparo", ()): continue   # grupo ainda em preparação: a página avisa, e a geração não para
            assert t["r"], f"Tópico sem infográfico (crie em ferramentas/infograficos/): {x['nome']} | {t['t'][:120]} | assuntos: {t['a']}"
            assert t["a"], f"Tópico sem assunto em temas.py: {x['nome']} | {t['t'][:120]}"
    # Edital que não divide as questões por disciplina: a divisão abaixo é estimativa nossa, só para o cronograma e o painel. Metade igual para todas, metade pela quantidade de tópicos
    for m, total in (cargo.get("itens") or {}).items():
        g = [x for x in r if x["mod"] == m]; tam = (lambda x: sum(len(subitens(t["t"])) for t in x["topicos"])) if cargo.get("sub") else (lambda x: len(x["topicos"])); nt = sum(tam(x) for x in g)
        for x in g: x["q"] = round(total * (.5 / len(g) + .5 * tam(x) / nt), 2)
    vistos = {}
    for x in r:
        for t in x["topicos"]:
            vistos[t["id"]] = vistos.get(t["id"], 0) + 1
            if vistos[t["id"]] > 1: t["id"] += str(vistos[t["id"]])
    return r

# ---------------------------------------------------------------- páginas
def num(x): return f"{x:g}".replace(".", ",")
def url(c, cargo=None): return f"/concursos/{c['slug']}/" + (f"{cargo['slug']}/" if cargo else "")
def _peso(cargo, d): return cargo["valor"] if "valor" in cargo else cargo["peso"] if d["mod"] == "e" else 1   # valor: pontos por item, igual em toda a prova
def subitens(t):
    """Separa "2. Tema. 2.1 Parte. 2.2 Outra" em linhas, para o tópico longo ficar legível. O texto não muda."""
    return [x.strip() for x in re.split(r"(?<![\d.º°])(?=\d{1,2}(?:\.\d{1,2}){1,2}\.? [A-ZÀ-Ú“])", t) if x.strip()]

def _topico(t, ias, ifo, ire, sub=False):
    txt, forte = e(t["t"]), ""
    cab, sep, resto = t["t"].partition(": ")
    if sub:
        a, *b = subitens(t["t"]); forte, txt = f"<b>{e(a)}</b>", "".join(f' <span class="ed-si">{e(x)}</span>' for x in b)
    elif sep and len(cab) < 90: forte, txt = f"<b>{e(cab)}:</b> ", e(resto)
    return f"""<li class="ed-t" data-t="{t['id']}" data-a="{','.join(str(ias[a]) for a in t['a'])}"{_ids("f", ifo, t["f"])}{_ids("r", ire, t["r"])}><label><input type="checkbox"><span>{f'<i>{t["n"]}</i> ' if t['n'] else ''}{forte}{txt}</span></label><div class="ed-ac"></div></li>"""

def _ids(nome, indice, itens): return f' data-{nome}="{",".join(str(indice.setdefault(x, len(indice))) for x in itens)}"' if itens else ""

def _disciplina(c, cargo, d, i, ias, ifo, ire):
    an, n, pts = d["an"], len(d["topicos"]), d["q"] * _peso(cargo, d)
    conta = f"{n} tópicos" if cargo.get("itens") else f"{d['q']} questões · {num(pts)} pontos · {n} tópicos"
    itens, pai = "", None
    for t in d["topicos"]:
        if t["p"] != pai:
            pai = t["p"]
            if pai: itens += f'<li class="ed-sub">{e(pai)}</li>'
        itens += _topico(t, ias, ifo, ire, cargo.get("sub"))
    return f"""<details class="ed-d" data-d="{i}" id="d{i + 1}"><summary><span class="ed-dn"><b>{e(d['nome'])}</b><small>{conta}</small></span><span class="ed-dp" data-dp>0%</span><span class="ed-barra" aria-hidden="true"><i></i></span></summary>
        <div class="ed-an"><p><b>O que a prova pede</b>{e(an['pede'])}</p><p><b>Por onde começar</b>{e(an['comece'])}</p><p><b>Cuidado</b>{e(an['cuidado'])}</p></div>
        <ul class="ed-l">{itens}</ul></details>"""

def link_agenda(c, d, pagina):
    """Google Agenda já preenchido. O candidato confere e salva na conta dele: o site não acessa a agenda."""
    junta = lambda x: x.replace("-", "").replace(":", "") + ("00" if "T" in x else "")
    prova = d["titulo"].startswith("Prova")
    nota = d["nota"] + (" Horário de Brasília." if "T" in d["ini"] else "") + f"\n\nPágina oficial: {c['oficial']}\nAnálise do edital e painel de estudos: https://raphaelbarreto.com.br{pagina}\n\nDatas do edital, conferidas em {c['conferido']}. Podem mudar por retificação."
    q = dict(action="TEMPLATE", text=f"{c['nome']}: {d['titulo']}", dates=junta(d["ini"]) + "/" + junta(d["fim"]), ctz="America/Sao_Paulo", details=nota)
    if prova: q["location"] = c["local_prova"]
    return "https://calendar.google.com/calendar/render?" + urlencode(q)

def bloco_datas(c, cargo=None):
    itens = ""
    for d in c["datas"]:
        if cargo and cargo["id"] not in d.get("cargos", [cargo["id"]]): continue
        fim = d["fim"] + (":00" if "T" in d["fim"] else "T00:00:00") + "-03:00"
        itens += (f'<li data-fim="{fim}"><b>{e(d["quando"])}</b><span>{e(d["texto"])}</span>'
                  f'<a class="ag" href="{e(link_agenda(c, d, url(c, cargo) if cargo else url(c)))}" target="_blank" rel="noopener nofollow" aria-label="Adicionar ao Google Agenda: {e(d["titulo"])} (abre em outra aba)">'
                  '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>Google Agenda</a></li>')
    return f"""<section class="ed-sec" id="datas"><h2>Datas para não perder</h2><p>O botão abre o Google Agenda com tudo preenchido. Antes de salvar, mude a notificação para <b>1 dia antes</b>: o padrão do Google costuma ser de poucos minutos.</p><ul class="ed-datas">{itens}</ul>
        <p class="ed-nota">Horários de Brasília: se o seu fuso é outro, o Google Agenda converte sozinho. {e(c["nota_datas"])} Se o edital for retificado, o evento salvo não muda sozinho.</p></section>"""

def corpo_cargo(c, cargo):
    assert c["banca"] in BANCAS, f"Banca {c['banca']} não está em BANCAS (temas.py)"
    ds = disciplinas(c, cargo); maior = max(d["q"] * _peso(cargo, d) for d in ds); ntop = sum(len(d["topicos"]) for d in ds)
    objetiva = round(sum(d["q"] * _peso(cargo, d) for d in ds), 1); nq = round(sum(d["q"] for d in ds)); itens, ce = cargo.get("itens"), cargo.get("ce")
    todos = sorted({a for d in ds for t in d["topicos"] for a in t["a"]}); ias = {a: i for i, a in enumerate(todos)}
    dados = dict(id=cargo["id"], url=f"{c['slug']}/{cargo['slug']}", nome=f"{c['curto']}, {cargo['curto']}", banca=c["banca"], orgao=c["orgao"], antes=cargo["antes"], a=todos, prova=c["prova"], corte=cargo["corte"], peso=cargo["peso"], objetiva=objetiva,
                 d=[dict(n=d["nome"], q=d["q"], m=d["mod"]) for d in ds])
    g = c.get("artigo", "a")   # a FGV, o Cebraspe
    if g == "o": dados["no"] = 1
    if ce: dados.update(ce=1, rot=cargo.get("rot") or dict(g="Básicos", e="Específicos"))   # certo ou errado, com um erro anulando um acerto
    if "valor" in cargo: dados.update(v=cargo["valor"], blocos=[b[0] for b in cargo["blocos"]])   # prova em grupos, com o mesmo valor por item
    ifo, ire = {}, {}   # fontes e resumos da página: cada tópico guarda só os números
    vagas = "".join(f"<tr><td>{e(v[0])}</td><td>{v[1]}</td><td>{v[2]}</td><td>{v[3]}</td></tr>" for v in cargo["vagas"])
    ordem = sorted(ds, key=lambda d: -d["q"] * _peso(cargo, d))
    pontos = "".join(f'<li><a href="#d{ds.index(d) + 1}">{e(d["nome"])}</a><span class="ed-barra" aria-hidden="true"><i style="width:{d["q"] * _peso(cargo, d) / maior * 100:.0f}%"></i></span><b>{num(d["q"] * _peso(cargo, d))} pts</b></li>' for d in ordem)
    blocos = ""
    for mod, rot, *txt in cargo.get("blocos") or (("g", "Conhecimentos básicos" if ce else "Conhecimentos gerais"), ("e", "Conhecimentos específicos")):
        x = [(i, d) for i, d in enumerate(ds) if d["mod"] == mod]
        minimo = f'{itens[mod]} itens, mínimo de {cargo["corte"][mod]} pontos' if itens else f'{sum(d["q"] for _, d in x)} questões, mínimo de {cargo["corte"][mod]} acertos'
        if txt: minimo = txt[0] + (". Questões e infográficos deste grupo estão em preparação" if mod in cargo.get("preparo", ()) else "")
        blocos += f'<h3 class="ed-mod">{rot} <small>{minimo}</small></h3>' + "".join(_disciplina(c, cargo, d, i, ias, ifo, ire) for i, d in x)
    dados["f"] = [dict(n=n, u=u) for n, u, _ in ifo]; dados["r"] = [dict(s=s, n=n) for s, n in ire]
    nf, nr = sum(bool(t["f"]) for d in ds for t in d["topicos"]), sum(bool(t["r"]) for d in ds for t in d["topicos"])
    if itens:   # pontos por parte da prova: por disciplina o edital não informa
        pmax = max(p for _, p in cargo["partes"])
        pontos = "".join(f'<li><span>{e(n)}</span><span class="ed-barra" aria-hidden="true"><i style="width:{p / pmax * 100:.0f}%"></i></span><b>{num(p)} pts</b></li>' for n, p in cargo["partes"])
    onde = cargo["onde"] if itens else f"A nota final soma {cargo['total']} pontos: prova objetiva ({num(objetiva)}), {cargo['extra'][0].lower() + cargo['extra'][1:]}. Nas {nq} questões objetivas, os pontos se dividem assim:"
    ant = f"""<li><b data-na>…</b><strong>Provas anteriores deste cargo</strong><span>Questões reais de {e(cargo['antes'])} {c.get('de', 'do')} {e(c['nome'])}, {"feitas pela mesma banca desta prova" if c['bancas_antes'] == c['banca'] else "feitas por outras bancas: " + e(c['bancas_antes'])}.</span><a href="/questoes/?edital={c['slug']}/{cargo['slug']}&amp;orgao={c['orgao'].replace(' ', '+')}&amp;origem=prova">Resolver →</a></li>""" if cargo["antes"] else f"""<li><b data-na>…</b><strong>Provas anteriores deste cargo</strong><span>{e(c['sem_antes'])}</span></li>"""
    pendente = bool(cargo.get("preparo"))
    outros = "".join(f'<a class="olink" href="{url(c, k)}"><b>{e(k["nome"])}</b><span>Ver a análise →</span></a>' for k in c["cargos"] if k is not cargo)
    return f"""
  <main id="topo">
    <section class="hero hero-guide">
      <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><a href="/concursos/">Editais</a><span>/</span><a href="{url(c)}">{e(c['nome'])}</a><span>/</span><b>{e(cargo['curto'])}</b></nav>
      <h1>{e(c['nome'])}: <span class="grad">{e(cargo['curto'])}</span></h1>
      <p class="lead">{e(cargo['resumo'])}</p>
      <div class="ed-cont" id="edCont"><p class="tt"><b data-n>…</b><span>questões para estudar<br>{e(cargo['nome'])}</span></p>
        <span class="ed-barra" aria-hidden="true"><i></i></span><p data-fez>Contando as questões deste cargo…</p>
        <ul><li><b data-nb>…</b><strong>Concursos anteriores d{g} {c['banca']}</strong><span>Questões reais da banca desta prova, nos assuntos deste edital.</span><a href="/questoes/?edital={c['slug']}/{cargo['slug']}&amp;banca={c['banca']}&amp;origem=prova">Resolver →</a></li>
          {ant}
          <li><b data-ni>…</b><strong>Criadas por nós</strong><span>Inéditas, com base na estrutura e no estilo que {g} {c['banca']} usa para cobrar cada tópico.</span><a href="/questoes/?edital={c['slug']}/{cargo['slug']}&amp;banca={c['banca']}&amp;origem=inedita">Resolver →</a></li></ul></div>
      <div class="cta-row"><a class="btn btn-primary" href="#cronograma">Criar meu cronograma</a><a class="btn btn-ghost" href="#painel">Abrir meu painel</a><a class="btn btn-ghost" href="#analise">Ler a análise</a></div>
    </section>
    <div class="ed-w">
      <section id="painel" class="ed-cx" aria-label="Meu painel"><div class="ed-tit"><h2>Meu painel</h2><p>Marque o que estudou e resolva as questões de cada tópico. Acertos e erros entram aqui sozinhos.</p></div>
        <div id="edPainel"><p>Carregando seu painel…</p></div></section>

      <section id="cronograma" class="ed-cx" aria-label="Meu cronograma"><div class="ed-tit"><h2>Meu cronograma</h2><p>Um plano de estudos feito para as suas horas e os seus dias.</p></div>
        <div id="edCrono"><p>Carregando…</p></div></section>

      <section id="analise" class="ed-sec"><h2>O edital em um minuto</h2>
        <dl class="ed-fatos">
          <div><dt>Salário inicial</dt><dd>{cargo['salario']}</dd></div><div><dt>Exige</dt><dd>{e(cargo['escolaridade'])}</dd></div>
          <div><dt>Inscrições</dt><dd>{c['inscricoes']}</dd></div><div><dt>Taxa</dt><dd>{cargo['taxa']}</dd></div>
          <div><dt>Prova</dt><dd>{c['prova_txt']}</dd></div><div><dt>Banca</dt><dd>{c['banca']}</dd></div>
        </dl>
        <div class="ed-fases">{''.join(f'<div><b>{e(a)}</b><span>{e(b)}</span><small>{e(t)}</small></div>' for a, b, t in cargo['fases'])}</div>
        <div class="table-wrap"><table class="tbl"><thead><tr><th>Onde</th><th>Vagas</th><th>Ampla concorrência</th><th>{cargo.get('corrige', 'Discursivas')} corrigidas (ampla)</th></tr></thead><tbody>{vagas}</tbody></table></div>
        <p class="ed-nota">{e(cargo['nota_reserva']) if 'nota_reserva' in cargo else f"As demais vagas são reservadas (pessoas com deficiência, pretas e pardas, indígenas e quilombolas), cada grupo com a sua lista de correção. O número corrigido pode aumentar por empate e pela regra de equilíbrio entre mulheres e homens ({c['nota_vagas']})."}</p></section>

      {bloco_datas(c, cargo)}

      <section class="ed-sec"><h2>O que muda a sua estratégia</h2><p>Lemos o edital inteiro. Isto é o que costuma passar despercebido. Os números entre parênteses são os itens do edital.</p>
        <ol class="ed-ins">{''.join(f'<li><h3>{e(a)}</h3><p>{e(b)}</p></li>' for a, b in cargo['leitura'])}</ol></section>

      <section class="ed-sec"><h2>Onde estão os pontos</h2><p>{onde}</p>
        <ul class="ed-pts">{pontos}</ul>{f'<p class="ed-nota">{e(cargo["nota_pontos"])}</p>' if itens else ''}</section>

      <section class="ed-sec" id="edital"><h2>Edital completo, com análise</h2><p>São {ntop} tópicos com o texto oficial do conteúdo programático. Abra uma disciplina, leia a análise e marque cada tópico estudado. Conforme você responde às questões, a barra do tópico, a da disciplina e a do edital vão enchendo.</p>
        <ul class="ed-leg"><li><b>Resolver</b> abre as questões do tópico.</li><li><b>Ler na fonte</b> abre a lei ou o documento oficial. Está em {nf} tópicos, onde existe fonte aberta ou obra de referência.</li><li><b>Infográfico</b> abre o resumo visual do assunto. {f"Está em {nr} tópicos por enquanto." if pendente else f"Está em todos os {nr} tópicos."}</li></ul>
        <div class="ed-banca"><p><b>Questões da banca: {c['banca']}</b><span>Só entram aqui provas reais d{g} {c['banca']} e inéditas escritas no padrão del{'e' if g == 'o' else 'a'}.</span></p>
          <div class="ed-origem" role="group" aria-label="Tipo de questão"><button type="button" data-o="" aria-pressed="true">Todas</button><button type="button" data-o="prova" aria-pressed="false">Provas reais</button><button type="button" data-o="inedita" aria-pressed="false">Inéditas</button></div></div>
        <div class="ed-filtro" role="group" aria-label="Mostrar tópicos"><button type="button" data-f="" aria-pressed="true">Todos</button><button type="button" data-f="falta" aria-pressed="false">Falta estudar</button><button type="button" data-f="revisar" aria-pressed="false">Revisar hoje</button><button type="button" data-f="fraco" aria-pressed="false">Errei mais</button></div>
        <p class="ed-vazio" hidden>Nenhum tópico neste filtro.</p>
        {blocos}
        <p class="ed-nota">O banco cresce aos poucos. Questões novas d{g} {c['banca']} aparecem sozinhas nos tópicos que cobram o assunto. A mesma questão pode valer para mais de um tópico, mas conta uma vez só no total.</p></section>

      <section class="ed-sec"><h2>{e(cargo['disc']['titulo'])}</h2><p>{cargo['disc']['texto']}</p><ol class="ed-ps">{''.join(f'<li>{e(x)}</li>' for x in cargo['disc']['passos'])}</ol></section>

      <section class="ed-sec"><h2>Plano até a prova</h2>
        <ol class="ed-plano">
          <li><b>1. Base, {c['plano'][0]}</b><p>Estude primeiro as disciplinas com mais pontos. Teoria curta e questões no mesmo dia. Marque o tópico e deixe o painel agendar a revisão.</p></li>
          <li><b>2. Questões, {c['plano'][1]}</b><p>Inverta: comece pelas questões e volte à teoria só no que errou. Um simulado por semana, no horário da prova.</p></li>
          <li><b>3. Reta final, {c['plano'][2]}</b><p>Nada de matéria nova. Revise o que está em “Errei mais”, releia as leis e treine a escrita.</p></li>
        </ol><p class="ed-nota">É uma sugestão deste site, para quem começa agora. Ajuste ao seu tempo.</p></section>

      {f'''<section class="ed-sec"><h2>Compare com os outros cargos</h2><div class="ed-links">{outros}</div>
        <p class="ed-nota">Quando a mesma matéria aparece com o mesmo texto em outro cargo, o que você marcou aqui já aparece lá.</p></section>''' if outros else ""}

      <section class="ed-sec ed-fonte"><h2>De onde vem</h2>
        <p>Conteúdo programático: texto do <a href="{cargo['pdf']}" target="_blank" rel="noopener">{cargo['edital']}, {c['autor']}</a> em {c['publicado']}. Conferido em {c['conferido']}. A divisão em tópicos, a análise, o plano e os infográficos são deste site. As fontes de “Ler na fonte” foram escolhidas por nós: o edital não traz bibliografia.</p>
        <p>Editais podem ser retificados. Confirme na <a href="{c['oficial']}" target="_blank" rel="noopener">página oficial do concurso</a> antes de se inscrever. Nenhuma análise garante aprovação. Achou um erro? <a href="https://www.instagram.com/raphaelbarretopro/" target="_blank" rel="noopener">Fale comigo no Instagram</a>.</p></section>
    </div>
    <script type="application/json" id="edDados">{json.dumps(dados, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")}</script>
  </main>"""

def dados_cargo(c, cargo):
    """Tópicos na ordem do edital, para a página de questões seguir de um para o outro. Vai para site/assets/editais/."""
    ds = disciplinas(c, cargo); todos = sorted({a for d in ds for t in d["topicos"] for a in t["a"]}); ia = {a: i for i, a in enumerate(todos)}
    return dict(id=cargo["id"], nome=f"{c['curto']}, {cargo['curto']}", orgao=c["orgao"], antes=cargo["antes"], a=todos, d=[d["nome"] for d in ds],
                t=[[t["id"], i, t["t"], [ia[a] for a in t["a"]]] for i, d in enumerate(ds) for t in d["topicos"]])

def corpo_concurso(c):
    cards = ""
    for k in c["cargos"]:
        n = sum(len(d["topicos"]) for d in disciplinas(c, k)); v = sum(x[1] for x in k["vagas"])
        info = k["etiqueta"] if "etiqueta" in k else "Área de TI" if k["tipo"] == "ti" else "Tem informática na prova"
        cards += f"""<article class="card"><div class="card-top"><span class="tag">{info}</span></div><h3>{e(k['nome'])}</h3><p class="desc">{e(k['resumo'])}</p>
          <dl class="cc-dados"><div><dt>Vagas</dt><dd>{v}</dd></div><div><dt>Salário inicial</dt><dd>{k['salario']}</dd></div><div><dt>Exige</dt><dd>{e(k['escolaridade'])}</dd></div><div><dt>Tópicos no edital</dt><dd>{n}</dd></div></dl><p class="ed-qtd" data-cargo="{c['slug']}--{k['slug']}" data-banca="{c['banca']}"><b data-v>{CONTAGEM["cargos"].get(c["slug"] + "--" + k["slug"], 0)}</b> questões para treinar</p>
          <a class="btn btn-primary" href="{url(c, k)}">Ver análise e estudar →</a></article>"""
    fontes = ("Editais " if len(c["editais"]) > 1 else "Edital ") + " e ".join(f'<a href="{c["cargos"][k]["pdf"]}" target="_blank" rel="noopener">{e(n)}</a>' for k, n in c["editais"])
    return f"""
  <main id="topo">
    <section class="hero hero-guide">
      <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><a href="/concursos/">Editais</a><span>/</span><b>{e(c['nome'])}</b></nav>
      <h1>Concurso <span class="grad">{e(c['nome'])}</span></h1>
      <p class="lead">{e(c.get('lead', 'Análise do edital para quem é de TI e para quem vai encarar a informática da prova. Escolha o cargo, leia a análise e acompanhe seu progresso.'))}</p>
    </section>
    <div class="ed-w">
      <section class="ed-sec"><h2>{"Escolha o seu cargo" if len(c["cargos"]) > 1 else "O cargo"}</h2><div class="ed-cards">{cards}</div><p class="ed-nota">{e(c['fora'])}</p></section>
      {bloco_datas(c)}
      {f'''<section class="ed-sec"><h2>Qual cargo combina com você?</h2><ul class="ed-pq">
        {chr(10).join(f'{"        " if i else ""}<li><b>{e(a)}</b><a href="{url(c, c["cargos"][k])}">{e(n)}</a></li>' for i, (a, k, n) in enumerate(c['combina']))}</ul>
        <p class="ed-nota">{e(c['nota_combina'])}</p></section>''' if c["combina"] else ""}
      <section class="ed-sec ed-fonte"><h2>De onde vem</h2><p>{fontes}, {'publicados' if len(c['editais']) > 1 else 'publicado'} em {c['publicado']} e {'conferidos' if len(c['editais']) > 1 else 'conferido'} em {c['conferido']}. Site independente, sem vínculo com {c['vinculo']}. Confirme tudo na <a href="{c['oficial']}" target="_blank" rel="noopener">página oficial</a>.</p></section>
    </div>
  </main>"""

def corpo_lista():
    prontos = "".join(f"""<article class="card"><div class="card-top"><span class="tag">Análise pronta</span></div><h3>{e(c['nome'])}</h3><p class="desc">{len(c['cargos'])} {'cargos analisados' if len(c['cargos']) > 1 else 'cargo analisado'}: {e(', '.join(k['curto'] for k in c['cargos']))}.</p><a class="btn btn-primary" href="{url(c)}">Abrir →</a></article>""" for c in CONCURSOS)
    prontos += "".join(f"""<article class="card"><div class="card-top"><span class="tag soon">Em preparação</span></div><h3>{e(c['nome'])}</h3><p class="desc">{e(c['texto'])}</p><a class="btn btn-ghost" href="{c['link']}" target="_blank" rel="noopener">Página oficial ↗</a></article>""" for c in EM_PREPARO)
    return f"""
  <main id="topo">
    <section class="hero hero-guide">
      <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><b>Editais</b></nav>
      <h1>Editais <span class="grad">analisados</span></h1>
      <p class="lead">O edital completo, explicado por cargo, com um painel para acompanhar o que você já estudou, o que falta e o que anda errando. Grátis.</p>
    </section>
    <div class="ed-w"><section class="ed-sec"><h2>Concursos</h2><div class="ed-cards">{prontos}</div></section>
      <section class="ed-sec"><h2>O que você encontra em cada página</h2><ul class="ed-ps">
        <li>O que muda a sua estratégia, com o número do item do edital.</li><li>Quantos pontos vale cada disciplina, por onde começar e o erro comum.</li>
        <li>O conteúdo oficial na íntegra, tópico por tópico, para marcar.</li><li>Seu painel: cobertura do edital, acertos, erros, ritmo, revisões e nota estimada contra o corte.</li></ul></section></div>
  </main>"""
