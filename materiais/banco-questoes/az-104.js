export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Sua empresa possui vários departamentos. Cada departamento tem diversas máquinas virtuais (VMs).\nA empresa possui uma assinatura do Azure que contém um grupo de recursos chamado RG1. Todas as VMs estão localizadas em RG1.\nVocê precisa associar cada VM ao seu respectivo departamento.\nO que você deve fazer?",
    "opcoes": [
      "Criar Grupos de Gerenciamento do Azure para cada departamento.",
      "Criar um grupo de recursos para cada departamento.",
      "Atribuir marcas (tags) às máquinas virtuais.",
      "Modificar as configurações das máquinas virtuais."
    ],
    "resposta": 2,
    "explicacao": "A atribuição de marcas (tags) permite organizar recursos do Azure de forma lógica com pares de nome e valor — como \"Departamento: Financeiro\" — sem precisar mover os recursos de grupo de recursos. Isso facilita a filtragem, o gerenciamento e o controle de custos por departamento. Grupos de gerenciamento organizam assinaturas, não VMs individuais; criar novos grupos de recursos não é necessário apenas para categorização lógica; e as configurações da VM não oferecem associação direta por departamento para governança.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/management/tag-resources",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 02
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui um locatário do Microsoft Entra ID.\nVocê deseja implementar uma política de Acesso Condicional do Microsoft Entra. A política deve ser configurada para exigir que os membros da função Administradores Globais utilizem Autenticação Multifator (MFA) e um dispositivo ingressado no Microsoft Entra ao se conectarem ao Microsoft Entra ID a partir de locais não confiáveis.\n\nSolução: Você acessa a página de autenticação multifator para alterar as configurações do usuário.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Alterar as configurações de usuário na página de autenticação multifator permite habilitar ou gerenciar a MFA por usuário, mas não possibilita direcionar especificamente membros da função Administradores Globais com base em condições como locais não confiáveis nem exigir um dispositivo ingressado no Microsoft Entra. Para atender a todos os requisitos, é necessário configurar uma política de Acesso Condicional com controles de concessão (Grant).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/overview",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 03
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui um locatário do Microsoft Entra ID.\nVocê deseja implementar uma política de Acesso Condicional do Microsoft Entra. A política deve ser configurada para exigir que os membros da função Administradores Globais utilizem Autenticação Multifator (MFA) e um dispositivo ingressado no Microsoft Entra ao se conectarem ao Microsoft Entra ID a partir de locais não confiáveis.\n\nSolução: Você acessa o portal do Azure para alterar o controle de sessão (Session) da política de Acesso Condicional do Microsoft Entra.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Os controles de sessão (Session) em uma política de Acesso Condicional restringem experiências dentro de aplicativos na nuvem (como frequência de entrada, sessão persistente do navegador ou controle de aplicativos do Microsoft Defender for Cloud Apps). Eles não impõem requisitos de autenticação como MFA ou dispositivo ingressado no Microsoft Entra, que são configurados nos controles de concessão (Grant).",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/concept-conditional-access-session",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 04
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui um locatário do Microsoft Entra ID.\nVocê deseja implementar uma política de Acesso Condicional do Microsoft Entra. A política deve ser configurada para exigir que os membros da função Administradores Globais utilizem Autenticação Multifator (MFA) e um dispositivo ingressado no Microsoft Entra ao se conectarem ao Microsoft Entra ID a partir de locais não confiáveis.\n\nSolução: Você acessa o portal do Azure para alterar o controle de concessão (Grant) da política de Acesso Condicional do Microsoft Entra.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Em uma política de Acesso Condicional do Microsoft Entra, os controles de concessão (Grant) determinam as condições exigidas para conceder ou bloquear o acesso, incluindo a obrigatoriedade de Autenticação Multifator (MFA) e o uso de um dispositivo ingressado ou em conformidade. Ao selecionar ambos os requisitos com a opção de exigir todos os controles selecionados, o objetivo é plenamente atendido.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/conditional-access/concept-conditional-access-grant",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 05
  {
    "tipo": "unica",
    "texto": "Você está planejando implantar uma máquina virtual com Ubuntu Server na assinatura do Azure da sua empresa.\nVocê precisa implementar uma implantação personalizada que inclua a adição de uma autoridade de certificação (CA) raiz confiável específica.\nQual comando ou cmdlet você deve usar para criar a máquina virtual?",
    "opcoes": [
      "O cmdlet New-AzureRmVm.",
      "O cmdlet New-AzVM.",
      "O cmdlet Create-AzVM.",
      "O comando az vm create."
    ],
    "resposta": 3,
    "explicacao": "O comando az vm create da CLI do Azure permite implantar uma VM Linux passando um arquivo de configuração cloud-init por meio do parâmetro --custom-data. Com o cloud-init (utilizando o módulo ca-certs), é possível adicionar automaticamente uma autoridade de certificação raiz confiável durante o provisionamento inicial do Ubuntu Server. O cmdlet Create-AzVM não existe, New-AzureRmVm pertence ao módulo legado AzureRM e New-AzVM não é a abordagem direta esperada com cloud-init nesse cenário.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/linux/tutorial-automate-vm-deployment",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 06
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa utiliza Autenticação Multifator (MFA) quando os usuários estão fora do escritório, com o modelo de uso configurado como Por Autenticação (Per Authentication).\nApós a aquisição de uma empresa menor e a adição dos novos funcionários ao Microsoft Entra ID, você é informado de que esses funcionários também deverão utilizar MFA. Para isso, o modelo de uso deve ser definido como Por Usuário Habilitado (Per Enabled User).\n\nSolução: Você reconfigura o modelo de uso existente por meio do portal do Azure.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não é possível alterar o modelo de uso de um provedor de Autenticação Multifator já existente diretamente no portal do Azure. Além disso, os provedores de MFA autônomos foram descontinuados em favor do licenciamento integrado do Microsoft Entra ID (como Microsoft Entra ID P1/P2). Portanto, tentar reconfigurar o modelo existente pelo portal não atende ao objetivo.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 07
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nA solução do Azure da sua empresa utiliza Autenticação Multifator (MFA) quando os usuários estão fora do escritório, com o modelo de uso configurado como Por Autenticação (Per Authentication).\nApós a aquisição de uma empresa menor e a adição dos novos funcionários ao Microsoft Entra ID, você é informado de que esses funcionários também deverão utilizar MFA. Para isso, o modelo de uso deve ser definido como Por Usuário Habilitado (Per Enabled User).\n\nSolução: Você reconfigura o modelo de uso existente por meio da CLI do Azure.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Assim como no portal do Azure, não é possível modificar o modelo de uso de um provedor de MFA já existente utilizando a CLI do Azure. A alteração entre os modelos Por Autenticação e Por Usuário Habilitado não é suportada em provedores existentes.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 08
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nA solução do Azure da sua empresa utiliza Autenticação Multifator (MFA) quando os usuários estão fora do escritório, com o modelo de uso configurado como Por Autenticação (Per Authentication).\nApós a aquisição de uma empresa menor e a adição dos novos funcionários ao Microsoft Entra ID, você é informado de que esses funcionários também deverão utilizar MFA. Para isso, o modelo de uso deve ser definido como Por Usuário Habilitado (Per Enabled User).\n\nSolução: Você cria um novo provedor de Autenticação Multifator usando um backup dos dados do provedor de Autenticação Multifator existente.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Não é mais possível criar novos provedores de Autenticação Multifator autônomos nem migrar backups entre provedores para alterar o modelo de cobrança. A Microsoft descontinuou a criação de novos provedores de autenticação MFA, consolidando o recurso nas licenças do Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/authentication/concept-mfa-howitworks",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 09
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui um locatário do Microsoft Entra ID chamado weyland.com configurado para coexistência híbrida com o domínio Active Directory local.\nVocê tem um servidor chamado DirSync1 configurado como servidor de sincronização de diretório.\nVocê cria uma nova conta de usuário no Active Directory local e precisa replicar as informações desse usuário para o Microsoft Entra ID imediatamente.\n\nSolução: Você executa o cmdlet do PowerShell Start-ADSyncSyncCycle -PolicyType Initial.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "O parâmetro -PolicyType Initial inicia um ciclo de sincronização completa (full sync) de todos os objetos do diretório, o que consome significativamente mais tempo e recursos. Para replicar imediatamente apenas uma nova conta ou alteração recente do Active Directory local para o Microsoft Entra ID, deve-se executar uma sincronização diferencial com o comando Start-ADSyncSyncCycle -PolicyType Delta.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 10
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui um locatário do Microsoft Entra ID chamado weyland.com configurado para coexistência híbrida com o domínio Active Directory local.\nVocê tem um servidor chamado DirSync1 configurado como servidor de sincronização de diretório.\nVocê cria uma nova conta de usuário no Active Directory local e precisa replicar as informações desse usuário para o Microsoft Entra ID imediatamente.\n\nSolução: Você usa o console Sites e Serviços do Active Directory para forçar a replicação do Catálogo Global em um controlador de domínio.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Forçar a replicação do Catálogo Global por meio de Sites e Serviços do Active Directory sincroniza alterações apenas entre controladores de domínio locais, sem acionar a sincronização com a nuvem. Para replicar o novo usuário imediatamente para o Microsoft Entra ID, é necessário iniciar manualmente um ciclo de sincronização diferencial (Start-ADSyncSyncCycle -PolicyType Delta) no servidor de sincronização do Microsoft Entra Connect.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 11
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui um locatário do Microsoft Entra ID chamado weyland.com configurado para coexistência híbrida com o domínio Active Directory local.\nVocê tem um servidor chamado DirSync1 configurado como servidor de sincronização de diretório.\nVocê cria uma nova conta de usuário no Active Directory local e precisa replicar as informações desse usuário para o Microsoft Entra ID imediatamente.\n\nSolução: Você reinicia o serviço NetLogon em um controlador de domínio.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Reiniciar o serviço NetLogon em um controlador de domínio lida com autenticação e registro de registros DNS locais, não disparando a sincronização de identidades com o Microsoft Entra ID. Para sincronizar o novo usuário imediatamente, deve-se executar o cmdlet Start-ADSyncSyncCycle -PolicyType Delta no servidor do Microsoft Entra Connect.",
    "link": "https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler",
    "dominio": "Gerenciar identidades e governança do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 12
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Microsoft Azure e datacenters em Los Angeles e Nova York configurados como sites com clustering geográfico para resiliência.\nVocê precisa recomendar uma opção de redundância de Armazenamento do Azure que atenda aos seguintes requisitos:\n• Os dados devem ser armazenados em vários nós.\n• Os dados devem ser armazenados em nós em localizações geográficas separadas.\n• Os dados devem poder ser lidos tanto no local secundário quanto no local primário.\n\nQual opção de redundância de Armazenamento do Azure você deve recomendar?",
    "opcoes": [
      "Armazenamento com redundância geográfica (GRS)",
      "Armazenamento com redundância geográfica com acesso de leitura (RA-GRS)",
      "Armazenamento com redundância de zona (ZRS)",
      "Armazenamento com redundância local (LRS)"
    ],
    "resposta": 1,
    "explicacao": "O Armazenamento com redundância geográfica com acesso de leitura (RA-GRS) replica os dados em vários nós na região primária e de forma assíncrona para uma região secundária geograficamente distante, além de fornecer acesso somente leitura aos dados no local secundário mesmo sem failover. O GRS replica para outra região, mas não permite leitura na região secundária sem failover; já o LRS e o ZRS mantêm os dados em uma única região.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/storage-redundancy",
    "dominio": "Implementar e gerenciar o armazenamento",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 13
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui uma assinatura do Azure que inclui uma conta de armazenamento, um grupo de recursos, um contêiner de blobs e um compartilhamento de arquivos.\nUm colega chamado Jon Ross utiliza um único modelo do Azure Resource Manager (ARM) para implantar uma máquina virtual e uma conta de Armazenamento do Azure adicional.\nVocê deseja revisar o modelo ARM que foi usado por Jon Ross.\n\nSolução: Você acessa a folha (blade) da Máquina Virtual.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "A folha (blade) da Máquina Virtual exibe apenas as propriedades, o status e as configurações da própria VM, não o histórico de implantações nem o modelo ARM original utilizado para criar múltiplos recursos. Para revisar o modelo usado na implantação, você deve acessar a seção Implantações dentro da folha do Grupo de Recursos onde os recursos foram implantados.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/export-template-portal",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 14
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui uma assinatura do Azure que inclui uma conta de armazenamento, um grupo de recursos, um contêiner de blobs e um compartilhamento de arquivos.\nUm colega chamado Jon Ross utiliza um único modelo do Azure Resource Manager (ARM) para implantar uma máquina virtual e uma conta de Armazenamento do Azure adicional.\nVocê deseja revisar o modelo ARM que foi usado por Jon Ross.\n\nSolução: Você acessa a folha (blade) do Grupo de Recursos.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Na folha do Grupo de Recursos, a opção Implantações exibe o histórico completo das implantações realizadas naquele grupo. Ao selecionar a implantação correspondente e clicar em Modelo (View template), é possível visualizar exatamente o modelo ARM e os parâmetros utilizados por Jon Ross.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/export-template-portal",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 15
  {
    "tipo": "unica",
    "texto": "Observação: esta questão faz parte de uma série que apresenta o mesmo cenário. Cada questão da série contém uma solução exclusiva que pode atender aos objetivos definidos.\n\nSua empresa possui uma assinatura do Azure que inclui uma conta de armazenamento, um grupo de recursos, um contêiner de blobs e um compartilhamento de arquivos.\nUm colega chamado Jon Ross utiliza um único modelo do Azure Resource Manager (ARM) para implantar uma máquina virtual e uma conta de Armazenamento do Azure adicional.\nVocê deseja revisar o modelo ARM que foi usado por Jon Ross.\n\nSolução: Você acessa a folha (blade) do Contêiner.\n\nA solução atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "A folha do Contêiner exibe apenas os blobs armazenados naquele contêiner da conta de armazenamento e suas configurações de acesso, não fornecendo acesso ao histórico de implantações do Azure Resource Manager. O modelo ARM utilizado deve ser consultado em Implantações na folha do Grupo de Recursos.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/export-template-portal",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 16
  {
    "tipo": "unica",
    "texto": "Sua empresa possui três máquinas virtuais (VMs) incluídas em um conjunto de disponibilidade (availability set).\nVocê tenta redimensionar uma das VMs, mas recebe uma mensagem de falha de alocação. É indispensável que a VM seja redimensionada.\nQual ação você deve executar?",
    "opcoes": [
      "Parar (desalocar) apenas uma das VMs.",
      "Parar (desalocar) duas das VMs.",
      "Parar (desalocar) todas as três VMs.",
      "Remover a VM necessária do conjunto de disponibilidade."
    ],
    "resposta": 2,
    "explicacao": "Quando ocorre uma falha de alocação ao redimensionar uma VM em um conjunto de disponibilidade, isso significa que o cluster de hardware físico atual que hospeda o conjunto não suporta o novo tamanho desejado. Como todas as VMs em execução de um conjunto de disponibilidade precisam permanecer no mesmo cluster físico, você deve parar (desalocar) todas as VMs do conjunto, alterar o tamanho da VM necessária e iniciá-las novamente para que sejam alocadas em um cluster compatível. Além disso, não é possível remover uma VM de um conjunto de disponibilidade sem recriá-la.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/sizes/resize-vm",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 17
  {
    "tipo": "unica",
    "texto": "Você possui uma máquina virtual (VM) do Azure com um único disco de dados e foi incumbido de anexar esse disco de dados a outra VM do Azure.\nVocê precisa garantir que sua estratégia mantenha as máquinas virtuais offline pelo menor tempo possível.\nQual ação você deve executar PRIMEIRO?",
    "opcoes": [
      "Parar a VM que contém o disco de dados.",
      "Parar a VM à qual o disco de dados deve ser anexado.",
      "Desanexar (detach) o disco de dados.",
      "Excluir a VM que contém o disco de dados."
    ],
    "resposta": 2,
    "explicacao": "O Azure permite desanexar (detach) um disco de dados de uma VM em execução e anexá-lo (hot-add) a outra VM em execução sem precisar parar, desalocar ou excluir nenhuma das máquinas virtuais. Desanexar o disco de dados primeiro (após encerrar processos que estejam usando o volume no sistema operacional) garante o menor tempo de inatividade possível.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/detach-disk",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 18
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Azure.\nVocê precisa implantar várias máquinas virtuais (VMs) do Azure usando modelos do Azure Resource Manager (ARM) e foi informado de que as VMs serão incluídas em um único conjunto de disponibilidade (availability set).\nVocê deve garantir que o modelo ARM configurado permita que o maior número possível de VMs permaneça acessível em caso de falha de hardware (fabric) ou manutenção.\nQual valor você deve configurar para a propriedade platformFaultDomainCount?",
    "opcoes": [
      "10",
      "30",
      "Valor mínimo (Min Value)",
      "Valor máximo (Max Value)"
    ],
    "resposta": 3,
    "explicacao": "A propriedade platformFaultDomainCount define o número de domínios de falha (grupos de hardware físico com fonte de energia e switch de rede compartilhados) em um conjunto de disponibilidade. Para maximizar a resiliência contra falhas de hardware e manter o maior número possível de VMs acessíveis, deve-se configurar o valor máximo suportado pela região (2 ou 3 domínios de falha para conjuntos gerenciados). Os valores 10 e 30 excedem o limite máximo suportado pelo Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/availability-set-overview",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 19
  {
    "tipo": "unica",
    "texto": "Sua empresa possui uma assinatura do Azure.\nVocê precisa implantar várias máquinas virtuais (VMs) do Azure usando modelos do Azure Resource Manager (ARM) e foi informado de que as VMs serão incluídas em um único conjunto de disponibilidade (availability set).\nVocê deve garantir que o modelo ARM configurado permita que o maior número possível de VMs permaneça acessível em caso de falha de hardware (fabric) ou manutenção.\nQual valor você deve configurar para a propriedade platformUpdateDomainCount?",
    "opcoes": [
      "10",
      "20",
      "30",
      "40"
    ],
    "resposta": 1,
    "explicacao": "Os domínios de atualização (update domains) agrupam VMs e hardware subjacente que podem ser reiniciados simultaneamente durante manutenções planejadas da plataforma Azure. Em implantações do Azure Resource Manager, um conjunto de disponibilidade suporta no máximo 20 domínios de atualização (o padrão é 5). Configurar platformUpdateDomainCount como 20 distribui as VMs no maior número possível de grupos, minimizando o impacto de reinicializações simultâneas.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-machines/availability-set-overview",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  },

  // Questao 20
  {
    "tipo": "dragdrop",
    "texto": "Você baixou um modelo do Azure Resource Manager (ARM) para implantar diversas máquinas virtuais (VMs). O modelo ARM foi baseado em uma VM existente, mas precisa ser adaptado para referenciar uma senha administrativa.\nVocê precisa garantir que a senha não seja armazenada em texto sem formatação.\nQuais dois componentes você deve criar para atingir esse objetivo? Arraste as opções corretas para a área de resposta.",
    "itens": [
      { "label": "Um Azure Key Vault" },
      { "label": "Uma conta de Armazenamento do Azure" },
      { "label": "Microsoft Entra ID Protection" },
      { "label": "Uma política de acesso" },
      { "label": "Uma Política do Azure (Azure Policy)" },
      { "label": "Uma política de backup" }
    ],
    "grupos": [
      "1",
      "2"
    ],
    "respostas": {
      "1": ["Um Azure Key Vault"],
      "2": ["Uma política de acesso"]
    },
    "explicacao": "Para referenciar uma senha administrativa em um modelo ARM sem expô-la em texto sem formatação, você deve armazenar a senha como um segredo em um Azure Key Vault e habilitar o acesso do Azure Resource Manager (por meio de uma política de acesso no cofre ou permissão equivalente) para recuperar segredos durante a implantação de modelos. Contas de armazenamento, Microsoft Entra ID Protection, Azure Policy e políticas de backup não gerenciam segredos para referência direta em parâmetros seguros de modelos ARM.",
    "link": "https://learn.microsoft.com/pt-br/azure/azure-resource-manager/templates/key-vault-parameter",
    "dominio": "Implantar e gerenciar recursos de computação do Azure",
    "simulado": "az104-2026-bloco01"
  }
];