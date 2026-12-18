# Simulado grátis da AZ-104, gerado por ferramentas/importa_bloco.py a partir de az-104.js
# Não edite à mão: corrija o bloco e importe de novo.
CODIGO = 'AZ-104'
QUESTOES = [{'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'O que você deve fazer?',
  'antes': [('p', 'Sua empresa possui vários departamentos. Cada departamento tem diversas máquinas virtuais (VMs).'),
            ('p', 'A empresa possui uma assinatura do Azure que contém um grupo de recursos chamado RG1. Todas as VMs estão localizadas em RG1.'),
            ('p', 'Você precisa associar cada VM ao seu respectivo departamento.')],
  'depois': [],
  'expl': 'A atribuição de marcas (tags) permite organizar recursos do Azure de forma lógica com pares de nome e valor — como "Departamento: Financeiro" — sem precisar mover os '
          'recursos de grupo de recursos. Isso facilita a filtragem, o gerenciamento e o controle de custos por departamento. Grupos de gerenciamento organizam assinaturas, não '
          'VMs individuais; criar novos grupos de recursos não é necessário apenas para categorização lógica; e as configurações da VM não oferecem associação direta por '
          'departamento para governança.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/azure-resource-manager/management/tag-resources'],
  'tipo': 'unica',
  'ops': [('Criar Grupos de Gerenciamento do Azure para cada departamento.', False, ''),
          ('Criar um grupo de recursos para cada departamento.', False, ''),
          ('Atribuir marcas (tags) às máquinas virtuais.', True, ''),
          ('Modificar as configurações das máquinas virtuais.', False, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p', 'Sua empresa possui um locatário do Microsoft Entra ID.'),
            ('p',
             'Você deseja implementar uma política de Acesso Condicional do Microsoft Entra. A política deve ser configurada para exigir que os membros da função Administradores '
             'Globais utilizem Autenticação Multifator (MFA) e um dispositivo ingressado no Microsoft Entra ao se conectarem ao Microsoft Entra ID a partir de locais não '
             'confiáveis.'),
            ('p', 'Solução: Você acessa a página de autenticação multifator para alterar as configurações do usuário.')],
  'depois': [],
  'expl': 'Alterar as configurações de usuário na página de autenticação multifator permite habilitar ou gerenciar a MFA por usuário, mas não possibilita direcionar '
          'especificamente membros da função Administradores Globais com base em condições como locais não confiáveis nem exigir um dispositivo ingressado no Microsoft Entra. '
          'Para atender a todos os requisitos, é necessário configurar uma política de Acesso Condicional com controles de concessão (Grant).',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/conditional-access/overview'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p', 'Sua empresa possui um locatário do Microsoft Entra ID.'),
            ('p',
             'Você deseja implementar uma política de Acesso Condicional do Microsoft Entra. A política deve ser configurada para exigir que os membros da função Administradores '
             'Globais utilizem Autenticação Multifator (MFA) e um dispositivo ingressado no Microsoft Entra ao se conectarem ao Microsoft Entra ID a partir de locais não '
             'confiáveis.'),
            ('p', 'Solução: Você acessa o portal do Azure para alterar o controle de sessão (Session) da política de Acesso Condicional do Microsoft Entra.')],
  'depois': [],
  'expl': 'Os controles de sessão (Session) em uma política de Acesso Condicional restringem experiências dentro de aplicativos na nuvem (como frequência de entrada, sessão '
          'persistente do navegador ou controle de aplicativos do Microsoft Defender for Cloud Apps). Eles não impõem requisitos de autenticação como MFA ou dispositivo '
          'ingressado no Microsoft Entra, que são configurados nos controles de concessão (Grant).',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/conditional-access/concept-conditional-access-session'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p', 'Sua empresa possui um locatário do Microsoft Entra ID.'),
            ('p',
             'Você deseja implementar uma política de Acesso Condicional do Microsoft Entra. A política deve ser configurada para exigir que os membros da função Administradores '
             'Globais utilizem Autenticação Multifator (MFA) e um dispositivo ingressado no Microsoft Entra ao se conectarem ao Microsoft Entra ID a partir de locais não '
             'confiáveis.'),
            ('p', 'Solução: Você acessa o portal do Azure para alterar o controle de concessão (Grant) da política de Acesso Condicional do Microsoft Entra.')],
  'depois': [],
  'expl': 'Em uma política de Acesso Condicional do Microsoft Entra, os controles de concessão (Grant) determinam as condições exigidas para conceder ou bloquear o acesso, '
          'incluindo a obrigatoriedade de Autenticação Multifator (MFA) e o uso de um dispositivo ingressado ou em conformidade. Ao selecionar ambos os requisitos com a opção de '
          'exigir todos os controles selecionados, o objetivo é plenamente atendido.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/conditional-access/concept-conditional-access-grant'],
  'tipo': 'unica',
  'ops': [('Sim', True, ''), ('Não', False, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'Qual comando ou cmdlet você deve usar para criar a máquina virtual?',
  'antes': [('p', 'Você está planejando implantar uma máquina virtual com Ubuntu Server na assinatura do Azure da sua empresa.'),
            ('p', 'Você precisa implementar uma implantação personalizada que inclua a adição de uma autoridade de certificação (CA) raiz confiável específica.')],
  'depois': [],
  'expl': 'O comando az vm create da CLI do Azure permite implantar uma VM Linux passando um arquivo de configuração cloud-init por meio do parâmetro --custom-data. Com o '
          'cloud-init (utilizando o módulo ca-certs), é possível adicionar automaticamente uma autoridade de certificação raiz confiável durante o provisionamento inicial do '
          'Ubuntu Server. O cmdlet Create-AzVM não existe, New-AzureRmVm pertence ao módulo legado AzureRM e New-AzVM não é a abordagem direta esperada com cloud-init nesse '
          'cenário.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/virtual-machines/linux/tutorial-automate-vm-deployment'],
  'tipo': 'unica',
  'ops': [('O cmdlet New-AzureRmVm.', False, ''), ('O cmdlet New-AzVM.', False, ''), ('O cmdlet Create-AzVM.', False, ''), ('O comando az vm create.', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p',
             'Sua empresa utiliza Autenticação Multifator (MFA) quando os usuários estão fora do escritório, com o modelo de uso configurado como Por Autenticação (Per '
             'Authentication).'),
            ('p',
             'Após a aquisição de uma empresa menor e a adição dos novos funcionários ao Microsoft Entra ID, você é informado de que esses funcionários também deverão utilizar '
             'MFA. Para isso, o modelo de uso deve ser definido como Por Usuário Habilitado (Per Enabled User).'),
            ('p', 'Solução: Você reconfigura o modelo de uso existente por meio do portal do Azure.')],
  'depois': [],
  'expl': 'Não é possível alterar o modelo de uso de um provedor de Autenticação Multifator já existente diretamente no portal do Azure. Além disso, os provedores de MFA '
          'autônomos foram descontinuados em favor do licenciamento integrado do Microsoft Entra ID (como Microsoft Entra ID P1/P2). Portanto, tentar reconfigurar o modelo '
          'existente pelo portal não atende ao objetivo.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p',
             'A solução do Azure da sua empresa utiliza Autenticação Multifator (MFA) quando os usuários estão fora do escritório, com o modelo de uso configurado como Por '
             'Autenticação (Per Authentication).'),
            ('p',
             'Após a aquisição de uma empresa menor e a adição dos novos funcionários ao Microsoft Entra ID, você é informado de que esses funcionários também deverão utilizar '
             'MFA. Para isso, o modelo de uso deve ser definido como Por Usuário Habilitado (Per Enabled User).'),
            ('p', 'Solução: Você reconfigura o modelo de uso existente por meio da CLI do Azure.')],
  'depois': [],
  'expl': 'Assim como no portal do Azure, não é possível modificar o modelo de uso de um provedor de MFA já existente utilizando a CLI do Azure. A alteração entre os modelos Por '
          'Autenticação e Por Usuário Habilitado não é suportada em provedores existentes.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p',
             'A solução do Azure da sua empresa utiliza Autenticação Multifator (MFA) quando os usuários estão fora do escritório, com o modelo de uso configurado como Por '
             'Autenticação (Per Authentication).'),
            ('p',
             'Após a aquisição de uma empresa menor e a adição dos novos funcionários ao Microsoft Entra ID, você é informado de que esses funcionários também deverão utilizar '
             'MFA. Para isso, o modelo de uso deve ser definido como Por Usuário Habilitado (Per Enabled User).'),
            ('p', 'Solução: Você cria um novo provedor de Autenticação Multifator usando um backup dos dados do provedor de Autenticação Multifator existente.')],
  'depois': [],
  'expl': 'Não é mais possível criar novos provedores de Autenticação Multifator autônomos nem migrar backups entre provedores para alterar o modelo de cobrança. A Microsoft '
          'descontinuou a criação de novos provedores de autenticação MFA, consolidando o recurso nas licenças do Microsoft Entra ID.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p', 'Sua empresa possui um locatário do Microsoft Entra ID chamado weyland.com configurado para coexistência híbrida com o domínio Active Directory local.'),
            ('p', 'Você tem um servidor chamado DirSync1 configurado como servidor de sincronização de diretório.'),
            ('p', 'Você cria uma nova conta de usuário no Active Directory local e precisa replicar as informações desse usuário para o Microsoft Entra ID imediatamente.'),
            ('p', 'Solução: Você executa o cmdlet do PowerShell Start-ADSyncSyncCycle -PolicyType Initial.')],
  'depois': [],
  'expl': 'O parâmetro -PolicyType Initial inicia um ciclo de sincronização completa (full sync) de todos os objetos do diretório, o que consome significativamente mais tempo e '
          'recursos. Para replicar imediatamente apenas uma nova conta ou alteração recente do Active Directory local para o Microsoft Entra ID, deve-se executar uma '
          'sincronização diferencial com o comando Start-ADSyncSyncCycle -PolicyType Delta.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p', 'Sua empresa possui um locatário do Microsoft Entra ID chamado weyland.com configurado para coexistência híbrida com o domínio Active Directory local.'),
            ('p', 'Você tem um servidor chamado DirSync1 configurado como servidor de sincronização de diretório.'),
            ('p', 'Você cria uma nova conta de usuário no Active Directory local e precisa replicar as informações desse usuário para o Microsoft Entra ID imediatamente.'),
            ('p', 'Solução: Você usa o console Sites e Serviços do Active Directory para forçar a replicação do Catálogo Global em um controlador de domínio.')],
  'depois': [],
  'expl': 'Forçar a replicação do Catálogo Global por meio de Sites e Serviços do Active Directory sincroniza alterações apenas entre controladores de domínio locais, sem acionar '
          'a sincronização com a nuvem. Para replicar o novo usuário imediatamente para o Microsoft Entra ID, é necessário iniciar manualmente um ciclo de sincronização '
          'diferencial (Start-ADSyncSyncCycle -PolicyType Delta) no servidor de sincronização do Microsoft Entra Connect.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Gerenciar identidades e governança do Azure',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p', 'Sua empresa possui um locatário do Microsoft Entra ID chamado weyland.com configurado para coexistência híbrida com o domínio Active Directory local.'),
            ('p', 'Você tem um servidor chamado DirSync1 configurado como servidor de sincronização de diretório.'),
            ('p', 'Você cria uma nova conta de usuário no Active Directory local e precisa replicar as informações desse usuário para o Microsoft Entra ID imediatamente.'),
            ('p', 'Solução: Você reinicia o serviço NetLogon em um controlador de domínio.')],
  'depois': [],
  'expl': 'Reiniciar o serviço NetLogon em um controlador de domínio lida com autenticação e registro de registros DNS locais, não disparando a sincronização de identidades com o '
          'Microsoft Entra ID. Para sincronizar o novo usuário imediatamente, deve-se executar o cmdlet Start-ADSyncSyncCycle -PolicyType Delta no servidor do Microsoft Entra '
          'Connect.',
  'fonte': ['https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Implementar e gerenciar armazenamento',
  'pergunta': 'Qual opção de redundância de Armazenamento do Azure você deve recomendar?',
  'antes': [('p',
             'Sua empresa possui uma assinatura do Microsoft Azure e datacenters em Los Angeles e Nova York configurados como sites com clustering geográfico para resiliência.'),
            ('p', 'Você precisa recomendar uma opção de redundância de Armazenamento do Azure que atenda aos seguintes requisitos:'),
            ('lista',
             ['Os dados devem ser armazenados em vários nós.',
              'Os dados devem ser armazenados em nós em localizações geográficas separadas.',
              'Os dados devem poder ser lidos tanto no local secundário quanto no local primário.'])],
  'depois': [],
  'expl': 'O Armazenamento com redundância geográfica com acesso de leitura (RA-GRS) replica os dados em vários nós na região primária e de forma assíncrona para uma região '
          'secundária geograficamente distante, além de fornecer acesso somente leitura aos dados no local secundário mesmo sem failover. O GRS replica para outra região, mas não '
          'permite leitura na região secundária sem failover; já o LRS e o ZRS mantêm os dados em uma única região.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/storage/common/storage-redundancy'],
  'tipo': 'unica',
  'ops': [('Armazenamento com redundância geográfica (GRS)', False, ''),
          ('Armazenamento com redundância geográfica com acesso de leitura (RA-GRS)', True, ''),
          ('Armazenamento com redundância de zona (ZRS)', False, ''),
          ('Armazenamento com redundância local (LRS)', False, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p',
             'Sua empresa possui uma assinatura do Azure que inclui uma conta de armazenamento, um grupo de recursos, um contêiner de blobs e um compartilhamento de arquivos.'),
            ('p',
             'Um colega chamado Jon Ross utiliza um único modelo do Azure Resource Manager (ARM) para implantar uma máquina virtual e uma conta de Armazenamento do Azure '
             'adicional.'),
            ('p', 'Você deseja revisar o modelo ARM que foi usado por Jon Ross.'),
            ('p', 'Solução: Você acessa a folha (blade) da Máquina Virtual.')],
  'depois': [],
  'expl': 'A folha (blade) da Máquina Virtual exibe apenas as propriedades, o status e as configurações da própria VM, não o histórico de implantações nem o modelo ARM original '
          'utilizado para criar múltiplos recursos. Para revisar o modelo usado na implantação, você deve acessar a seção Implantações dentro da folha do Grupo de Recursos onde '
          'os recursos foram implantados.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/export-template-portal'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p',
             'Sua empresa possui uma assinatura do Azure que inclui uma conta de armazenamento, um grupo de recursos, um contêiner de blobs e um compartilhamento de arquivos.'),
            ('p',
             'Um colega chamado Jon Ross utiliza um único modelo do Azure Resource Manager (ARM) para implantar uma máquina virtual e uma conta de Armazenamento do Azure '
             'adicional.'),
            ('p', 'Você deseja revisar o modelo ARM que foi usado por Jon Ross.'),
            ('p', 'Solução: Você acessa a folha (blade) do Grupo de Recursos.')],
  'depois': [],
  'expl': 'Na folha do Grupo de Recursos, a opção Implantações exibe o histórico completo das implantações realizadas naquele grupo. Ao selecionar a implantação correspondente e '
          'clicar em Modelo (View template), é possível visualizar exatamente o modelo ARM e os parâmetros utilizados por Jon Ross.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/export-template-portal'],
  'tipo': 'unica',
  'ops': [('Sim', True, ''), ('Não', False, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'A solução atende ao objetivo?',
  'antes': [('p',
             'Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos '
             'definidos.'),
            ('p',
             'Sua empresa possui uma assinatura do Azure que inclui uma conta de armazenamento, um grupo de recursos, um contêiner de blobs e um compartilhamento de arquivos.'),
            ('p',
             'Um colega chamado Jon Ross utiliza um único modelo do Azure Resource Manager (ARM) para implantar uma máquina virtual e uma conta de Armazenamento do Azure '
             'adicional.'),
            ('p', 'Você deseja revisar o modelo ARM que foi usado por Jon Ross.'),
            ('p', 'Solução: Você acessa a folha (blade) do Contêiner.')],
  'depois': [],
  'expl': 'A folha do Contêiner exibe apenas os blobs armazenados naquele contêiner da conta de armazenamento e suas configurações de acesso, não fornecendo acesso ao histórico '
          'de implantações do Azure Resource Manager. O modelo ARM utilizado deve ser consultado em Implantações na folha do Grupo de Recursos.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/export-template-portal'],
  'tipo': 'unica',
  'ops': [('Sim', False, ''), ('Não', True, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'Qual ação você deve executar?',
  'antes': [('p', 'Sua empresa possui três máquinas virtuais (VMs) incluídas em um conjunto de disponibilidade (availability set).'),
            ('p', 'Você tenta redimensionar uma das VMs, mas recebe uma mensagem de falha de alocação. É indispensável que a VM seja redimensionada.')],
  'depois': [],
  'expl': 'Quando ocorre uma falha de alocação ao redimensionar uma VM em um conjunto de disponibilidade, isso significa que o cluster de hardware físico atual que hospeda o '
          'conjunto não suporta o novo tamanho desejado. Como todas as VMs em execução de um conjunto de disponibilidade precisam permanecer no mesmo cluster físico, você deve '
          'parar (desalocar) todas as VMs do conjunto, alterar o tamanho da VM necessária e iniciá-las novamente para que sejam alocadas em um cluster compatível. Além disso, não '
          'é possível remover uma VM de um conjunto de disponibilidade sem recriá-la.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/virtual-machines/sizes/resize-vm'],
  'tipo': 'unica',
  'ops': [('Parar (desalocar) apenas uma das VMs.', False, ''),
          ('Parar (desalocar) duas das VMs.', False, ''),
          ('Parar (desalocar) todas as três VMs.', True, ''),
          ('Remover a VM necessária do conjunto de disponibilidade.', False, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'Qual ação você deve executar PRIMEIRO?',
  'antes': [('p', 'Você possui uma máquina virtual (VM) do Azure com um único disco de dados e foi incumbido de anexar esse disco de dados a outra VM do Azure.'),
            ('p', 'Você precisa garantir que sua estratégia mantenha as máquinas virtuais offline pelo menor tempo possível.')],
  'depois': [],
  'expl': 'O Azure permite desanexar (detach) um disco de dados de uma VM em execução e anexá-lo (hot-add) a outra VM em execução sem precisar parar, desalocar ou excluir nenhuma '
          'das máquinas virtuais. Desanexar o disco de dados primeiro (após encerrar processos que estejam usando o volume no sistema operacional) garante o menor tempo de '
          'inatividade possível.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/virtual-machines/detach-disk'],
  'tipo': 'unica',
  'ops': [('Parar a VM que contém o disco de dados.', False, ''),
          ('Parar a VM à qual o disco de dados deve ser anexado.', False, ''),
          ('Desanexar (detach) o disco de dados.', True, ''),
          ('Excluir a VM que contém o disco de dados.', False, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'Qual valor você deve configurar para a propriedade platformFaultDomainCount?',
  'antes': [('p', 'Sua empresa possui uma assinatura do Azure.'),
            ('p',
             'Você precisa implantar várias máquinas virtuais (VMs) do Azure usando modelos do Azure Resource Manager (ARM) e foi informado de que as VMs serão incluídas em um '
             'único conjunto de disponibilidade (availability set).'),
            ('p',
             'Você deve garantir que o modelo ARM configurado permita que o maior número possível de VMs permaneça acessível em caso de falha de hardware (fabric) ou '
             'manutenção.')],
  'depois': [],
  'expl': 'A propriedade platformFaultDomainCount define o número de domínios de falha (grupos de hardware físico com fonte de energia e switch de rede compartilhados) em um '
          'conjunto de disponibilidade. Para maximizar a resiliência contra falhas de hardware e manter o maior número possível de VMs acessíveis, deve-se configurar o valor '
          'máximo suportado pela região (2 ou 3 domínios de falha para conjuntos gerenciados). Os valores 10 e 30 excedem o limite máximo suportado pelo Azure.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/virtual-machines/availability-set-overview'],
  'tipo': 'unica',
  'ops': [('10', False, ''), ('30', False, ''), ('Valor mínimo (Min Value)', False, ''), ('Valor máximo (Max Value)', True, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'Qual valor você deve configurar para a propriedade platformUpdateDomainCount?',
  'antes': [('p', 'Sua empresa possui uma assinatura do Azure.'),
            ('p',
             'Você precisa implantar várias máquinas virtuais (VMs) do Azure usando modelos do Azure Resource Manager (ARM) e foi informado de que as VMs serão incluídas em um '
             'único conjunto de disponibilidade (availability set).'),
            ('p',
             'Você deve garantir que o modelo ARM configurado permita que o maior número possível de VMs permaneça acessível em caso de falha de hardware (fabric) ou '
             'manutenção.')],
  'depois': [],
  'expl': 'Os domínios de atualização (update domains) agrupam VMs e hardware subjacente que podem ser reiniciados simultaneamente durante manutenções planejadas da plataforma '
          'Azure. Em implantações do Azure Resource Manager, um conjunto de disponibilidade suporta no máximo 20 domínios de atualização (o padrão é 5). Configurar '
          'platformUpdateDomainCount como 20 distribui as VMs no maior número possível de grupos, minimizando o impacto de reinicializações simultâneas.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/virtual-machines/availability-set-overview'],
  'tipo': 'unica',
  'ops': [('10', False, ''), ('20', True, ''), ('30', False, ''), ('40', False, '')]},
 {'assunto': 'Implantar e gerenciar recursos de computação',
  'pergunta': 'Quais dois componentes você deve criar para atingir esse objetivo? Arraste as opções corretas para a área de resposta.',
  'antes': [('p',
             'Você baixou um modelo do Azure Resource Manager (ARM) para implantar diversas máquinas virtuais (VMs). O modelo ARM foi baseado em uma VM existente, mas precisa ser '
             'adaptado para referenciar uma senha administrativa.'),
            ('p', 'Você precisa garantir que a senha não seja armazenada em texto sem formatação.')],
  'depois': [],
  'expl': 'Para referenciar uma senha administrativa em um modelo ARM sem expô-la em texto sem formatação, você deve armazenar a senha como um segredo em um Azure Key Vault e '
          'habilitar o acesso do Azure Resource Manager (por meio de uma política de acesso no cofre ou permissão equivalente) para recuperar segredos durante a implantação de '
          'modelos. Contas de armazenamento, Microsoft Entra ID Protection, Azure Policy e políticas de backup não gerenciam segredos para referência direta em parâmetros seguros '
          'de modelos ARM.',
  'fonte': ['https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/key-vault-parameter'],
  'tipo': 'arrastar',
  'alvos': [('1', 'Um Azure Key Vault', ''), ('2', 'Uma política de acesso', '')],
  'pecas': ['Um Azure Key Vault',
            'Uma conta de Armazenamento do Azure',
            'Microsoft Entra ID Protection',
            'Uma política de acesso',
            'Uma Política do Azure (Azure Policy)',
            'Uma política de backup']}]
