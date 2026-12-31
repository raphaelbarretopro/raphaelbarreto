export const questoes = [
  // Questao 01
  {
    "tipo": "unica",
    "texto": "Sua empresa possui um único datacenter local em Washington DC. A região do Azure Leste dos EUA (East US) tem um local de emparelhamento em Washington DC.\nA empresa possui recursos do Azure apenas na região Leste dos EUA.\nVocê precisa implementar o ExpressRoute para dar suporte a até 1 Gbps. Você deve usar apenas planos de dados Ilimitados do ExpressRoute. A solução deve minimizar os custos.\nQual tipo de circuito do ExpressRoute você deve criar?",
    "opcoes": [
      "ExpressRoute Local",
      "ExpressRoute Direct",
      "ExpressRoute Premium",
      "ExpressRoute Standard"
    ],
    "resposta": 0,
    "explicacao": "O ExpressRoute Local foi projetado para conectar um datacenter local a regiões do Azure na mesma área metropolitana do local de emparelhamento, incluindo transferência de dados ilimitada a um custo reduzido e suporte a 1 Gbps. As camadas Standard e Premium oferecem conectividade regional ou global desnecessária para este cenário, elevando o custo, enquanto o ExpressRoute Direct destina-se a conexões dedicadas de altíssima largura de banda (10 Gbps ou 100 Gbps).",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-faqs",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 02
  {
    "tipo": "unica",
    "texto": "Você está planejando uma VPN Ponto a Site (P2S) do Azure que usará OpenVPN.\nOs usuários serão autenticados por um domínio do Active Directory local.\nQual serviço adicional você deve implantar para dar suporte à autenticação da VPN?",
    "opcoes": [
      "Um Azure Key Vault",
      "Um servidor RADIUS",
      "Uma autoridade de certificação (CA)",
      "Proxy de Aplicativo do Microsoft Entra"
    ],
    "resposta": 1,
    "explicacao": "Para autenticar clientes VPN P2S usando um domínio do Active Directory local com OpenVPN, o Gateway de VPN do Azure encaminha as credenciais para um servidor RADIUS (como o NPS do Windows Server), que valida o usuário no Active Directory local. O Azure Key Vault gerencia segredos e chaves, uma CA emite certificados digitais e o Proxy de Aplicativo do Microsoft Entra publica aplicativos Web internos, não realizando autenticação de túnel VPN.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-howto-radius-ps",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 03
  {
    "tipo": "multipla",
    "texto": "Você planeja configurar o BGP para uma conexão VPN Site a Site entre um datacenter e o Azure.\nQuais dois recursos do Azure você deve configurar? Cada resposta correta apresenta parte da solução. (Escolha duas.)",
    "opcoes": [
      "Um gateway de rede virtual (virtual network gateway)",
      "Azure Application Gateway",
      "Azure Firewall",
      "Um gateway de rede local (local network gateway)",
      "Azure Front Door"
    ],
    "respostas": [0, 3],
    "explicacao": "Para estabelecer o roteamento dinâmico BGP em uma VPN Site a Site, é necessário habilitar e configurar o BGP no gateway de rede virtual (extremidade do Azure) e configurar o ASN e o endereço IP de emparelhamento BGP no gateway de rede local (que representa o dispositivo VPN local). Application Gateway, Azure Firewall e Front Door não atuam no fechamento de túneis VPN ou emparelhamento BGP de VPN.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-bgp-overview",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 04
  {
    "tipo": "unica",
    "texto": "Você não consegue estabelecer uma conexão VPN Site a Site entre a matriz da sua empresa e uma rede virtual do Azure.\nVocê precisa solucionar o problema que impede o estabelecimento do túnel IPsec.\nQual log de diagnóstico você deve revisar?",
    "opcoes": [
      "IKEDiagnosticLog",
      "RouteDiagnosticLog",
      "GatewayDiagnosticLog",
      "TunnelDiagnosticLog"
    ],
    "resposta": 0,
    "explicacao": "O IKEDiagnosticLog registra detalhes detalhados da negociação IKE (versão, chaves pré-compartilhadas, algoritmos de criptografia/integridade e grupo Diffie-Hellman), sendo o log específico para diagnosticar falhas no estabelecimento do túnel IPsec. O RouteDiagnosticLog trata de alterações de rotas, o GatewayDiagnosticLog traz eventos gerais de status do gateway e o TunnelDiagnosticLog monitora conectividade após o túnel estabelecido.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/troubleshoot-vpn-with-azure-diagnostics",
    "dominio": "Proteger e monitorar redes",
    "simulado": "az-700-bloco01"
  },
  // Questao 05
  {
    "tipo": "multipla",
    "texto": "Você tem uma rede virtual do Azure e um datacenter local.\nVocê está planejando uma conexão VPN Site a Site entre o datacenter e a rede virtual.\nQuais dois recursos você deve incluir no seu plano? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Uma rota definida pelo usuário (UDR)",
      "Um gateway de rede virtual (virtual network gateway)",
      "Azure Firewall",
      "Azure Web Application Firewall (WAF)",
      "Um gateway de dados local (on-premises data gateway)",
      "Um Azure Application Gateway",
      "Um gateway de rede local (local network gateway)"
    ],
    "respostas": [1, 6],
    "explicacao": "Os dois recursos obrigatórios no Azure para criar uma VPN Site a Site são o gateway de rede virtual (que fornece o ponto de extremidade VPN na VNet) e o gateway de rede local (que representa o dispositivo VPN local, seu IP público e os prefixos de rede locais). UDRs, Azure Firewall, WAF, gateway de dados local e Application Gateway não são requisitos para estabelecer a conexão VPN.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/tutorial-site-to-site-portal",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 06
  {
    "tipo": "comboboxs",
    "texto": "Você precisa conectar uma rede local a um ambiente do Azure. A solução deve usar o ExpressRoute e dar suporte ao failover para uma conexão VPN Site a Site em caso de falha do ExpressRoute.\nO que você deve configurar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Tipo de roteamento:",
        "opcoes": [
          "Baseado em política (Policy-based)",
          "Baseado em rota (Route-based)",
          "Roteamento estático (Static routing)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Número de gateways de rede virtual:",
        "opcoes": [
          "1",
          "2",
          "3"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A coexistência entre ExpressRoute e VPN Site a Site exige exatamente 2 gateways de rede virtual na mesma GatewaySubnet: um gateway do tipo ExpressRoute e um gateway de VPN configurado obrigatoriamente com o tipo de roteamento baseado em rota (Route-based). Gateways baseados em política não suportam coexistência com o ExpressRoute.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-howto-coexist-resource-manager",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 07
  {
    "tipo": "unica",
    "texto": "Sua empresa tem uma rede local e três assinaturas do Azure chamadas Subscription1, Subscription2 e Subscription3.\nOs departamentos da empresa usam as assinaturas conforme abaixo:\n• IT e Research: Subscription1\n• Development e Testing: Subscription2\n• Distribution: Subscription3\nTodos os recursos nas assinaturas estão na região Oeste dos EUA (West US) ou Oeste dos EUA 2 (West US 2).\nVocê planeja conectar todas as assinaturas à rede local usando o ExpressRoute.\nQual é o número mínimo de circuitos do ExpressRoute necessários?",
    "opcoes": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "resposta": 0,
    "explicacao": "Um único circuito do ExpressRoute pode ser compartilhado entre até 10 assinaturas do Azure (usando autorizações de circuito) e conectar redes virtuais localizadas na mesma região geopolítica (como West US e West US 2 nos Estados Unidos). Portanto, apenas 1 circuito é suficiente.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-howto-linkvnet-portal-resource-manager",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 08
  {
    "tipo": "unica",
    "texto": "Sua empresa tem escritórios em Nova York e Amsterdã e possui uma assinatura do Azure. Ambos os escritórios se conectam ao Azure por meio de VPN Site a Site.\nO escritório de Amsterdã usa recursos na região Norte da Europa (North Europe) e o escritório de Nova York usa recursos na região Leste dos EUA (East US).\nVocê precisa implementar circuitos do ExpressRoute para conectar cada escritório à região do Azure mais próxima. Após conectados, os computadores locais em Amsterdã devem poder se conectar aos servidores locais em Nova York usando os circuitos do ExpressRoute.\nQual opção do ExpressRoute você deve usar?",
    "opcoes": [
      "ExpressRoute FastPath",
      "ExpressRoute Global Reach",
      "ExpressRoute Direct",
      "ExpressRoute Local"
    ],
    "resposta": 1,
    "explicacao": "O ExpressRoute Global Reach vincula diferentes circuitos do ExpressRoute por meio da rede global da Microsoft para permitir conectividade privada direta entre redes locais geograficamente separadas. O FastPath otimiza o tráfego local para VMs no Azure, o Direct fornece portas dedicadas de 10/100 Gbps e o Local restringe o acesso à mesma área metropolitana.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-global-reach",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 09
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém uma única rede virtual e um gateway de rede virtual.\nVocê precisa garantir que os administradores possam usar conexões VPN Ponto a Site (P2S) para acessar recursos na rede virtual. As conexões devem ser autenticadas pelo Microsoft Entra ID.\nO que você deve configurar? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Configuração do Microsoft Entra ID:",
        "opcoes": [
          "Um pacote de acesso (access package)",
          "Política de Acesso Condicional",
          "Um aplicativo empresarial (enterprise application)",
          "Um certificado VPN"
        ],
        "resposta": 2
      },
      {
        "requisito": "Tipo de túnel VPN P2S:",
        "opcoes": [
          "IKEv2",
          "IKEv2 e SSTP (SSL)",
          "OpenVPN (SSL)",
          "SSTP (SSL)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Para habilitar a autenticação do Microsoft Entra ID em uma VPN Ponto a Site, é obrigatório conceder consentimento de administrador para registrar o aplicativo empresarial \"Azure VPN\" no locatário e configurar o tipo de túnel do gateway como OpenVPN (SSL), pois IKEv2 e SSTP não oferecem suporte à autenticação nativa do Microsoft Entra ID.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/openvpn-azure-ad-tenant",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 10
  {
    "tipo": "simnao",
    "texto": "Você possui uma rede híbrida onde uma rede local se conecta à Vnet1 por meio de uma conexão VPN Site a Site. Há emparelhamento entre Vnet1 e Vnet2 (Peering-Vnet1-Vnet2) e entre Vnet1 e Vnet3 (Peering-Vnet1-Vnet3).\nEm ambos os emparelhamentos, o tráfego para a rede virtual remota e o tráfego encaminhado da rede virtual remota estão definidos como Permitir (Allow), mas a opção \"Gateway de rede virtual ou Servidor de Rotas\" está definida como Nenhuma (None).\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Os recursos na Vnet2 podem se comunicar com os recursos na Vnet1.",
      "Os recursos na Vnet2 podem se comunicar com os recursos na Vnet3.",
      "Os recursos na Vnet2 podem se comunicar com os recursos na rede local."
    ],
    "respostas": [true, false, false],
    "explicacao": "Primeira afirmação (Sim): Vnet1 e Vnet2 possuem emparelhamento bidirecional com tráfego permitido, permitindo comunicação direta. Segunda afirmação (Não): o emparelhamento de rede virtual não é transitivo por padrão, portanto a Vnet2 não alcança a Vnet3 por meio da Vnet1 sem uma NVA/roteador e UDRs. Terceira afirmação (Não): como o trânsito de gateway (gateway transit) e o uso de gateway remoto não foram habilitados, a Vnet2 não pode usar o gateway VPN da Vnet1 para alcançar a rede local.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-peering-gateway-transit",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 11
  {
    "tipo": "simnao",
    "texto": "Você possui cinco redes virtuais no Azure conectadas da seguinte forma:\n• Vnet1 (VM1, GW1) emparelhada com Vnet2 (VM2)\n• GW1 conectada à GW3 (Vnet3, VM3) via VPN Site a Site com BGP\n• GW3 conectada à GW4 (Vnet4, VM4) via VPN Site a Site com BGP\n• Vnet4 emparelhada com Vnet5 (VM5)\nConfigurações de emparelhamento:\n• Vnet1: Tráfego para rede remota = Allow | Usar gateway remoto = None | Permitir trânsito de gateway = Enabled\n• Vnet2: Tráfego para rede remota = Allow | Usar gateway remoto = Enabled | Permitir trânsito de gateway = None\n• Vnet4: Tráfego para rede remota = Allow | Usar gateway remoto = None | Permitir trânsito de gateway = Enabled\n• Vnet5: Tráfego para rede remota = Block | Usar gateway remoto = Enabled | Permitir trânsito de gateway = None\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "VM1 e VM4 podem se comunicar.",
      "VM2 e VM4 podem se comunicar.",
      "VM1 e VM5 podem se comunicar."
    ],
    "respostas": [true, true, false],
    "explicacao": "Primeira afirmação (Sim): o BGP propaga dinamicamente as rotas entre GW1, GW3 e GW4, permitindo comunicação entre VM1 e VM4. Segunda afirmação (Sim): Vnet2 usa o gateway remoto GW1 (trânsito de gateway habilitado na Vnet1), aprendendo via BGP as rotas até a Vnet4. Terceira afirmação (Não): na Vnet5, a configuração de tráfego para a rede virtual remota (Vnet4) está definida como Block, impedindo que o tráfego da VM5 flua para a Vnet4 e alcance o GW4 por padrão.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/virtual-network-manage-peering",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 12
  {
    "tipo": "comboboxs",
    "texto": "Você possui datacenters locais em Nova York e Seattle.\nSua assinatura do Azure contém os seguintes circuitos do ExpressRoute:\n• ERC1: região Leste dos EUA (East US), datacenter Nova York\n• ERC2: região Oeste dos EUA 2 (West US 2), datacenter Seattle\nVocê precisa garantir que todos os dados enviados entre os datacenters sejam roteados pelos circuitos do ExpressRoute. A solução deve minimizar os custos.\nComo você deve configurar a rede? Para responder, selecione as opções apropriadas na área de resposta.",
    "pares": [
      {
        "requisito": "Configuração do ExpressRoute:",
        "opcoes": [
          "Direct",
          "FastPath",
          "Global Reach",
          "Premium"
        ],
        "resposta": 2
      },
      {
        "requisito": "Emparelhamento (Peering):",
        "opcoes": [
          "Microsoft",
          "Privado (Private)",
          "Público (Public)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O ExpressRoute Global Reach permite vincular circuitos do ExpressRoute para criar uma rede privada entre dois datacenters locais usando o backbone global da Microsoft, operando obrigatoriamente sobre o emparelhamento privado do Azure (Private peering). O SKU Premium não é necessário aqui pois ambos os circuitos estão na mesma região geopolítica (EUA).",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-global-reach",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 13
  {
    "tipo": "unica",
    "texto": "Você tem uma rede virtual do Azure chamada Vnet1 e uma rede local que utiliza dispositivos VPN baseados em política (policy-based).\nNa Vnet1, você implanta um gateway de rede virtual chamado GW1 com SKU VpnGw1 e roteamento baseado em rota (route-based).\nNa configuração da conexão VPN Site a Site do GW1, a política IPsec/IKE está como Default e \"Usar seletor de tráfego baseado em política\" está desabilitado.\nVocê precisa garantir que a rede local possa se conectar ao GW1 baseado em rota.\nO que você deve fazer antes de criar a conexão?",
    "opcoes": [
      "Definir o Modo de Conexão (Connection Mode) como ResponderOnly.",
      "Definir o BGP como Habilitado (Enabled).",
      "Definir Usar Endereço IP Privado do Azure como Habilitado (Enabled).",
      "Definir a política IPsec / IKE como Personalizada (Custom)."
    ],
    "resposta": 3,
    "explicacao": "Para conectar dispositivos VPN locais baseados em política a um gateway de VPN do Azure baseado em rota, é necessário habilitar o seletor de tráfego baseado em política (PolicyBasedTrafficSelectors), o que exige configurar a política IPsec / IKE como Personalizada (Custom). O BGP não é suportado com seletores de tráfego baseados em política.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-connect-multiple-policybased",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 14
  {
    "tipo": "comboboxs",
    "texto": "Sua rede local contém um dispositivo VPN. Sua assinatura do Azure contém uma rede virtual e um gateway de rede virtual.\nVocê precisa criar uma conexão VPN Site a Site com uma política criptográfica personalizada.\nComo você deve completar o script do PowerShell abaixo?\n$policy = <cmdlet 1> -IkeEncryption AES256 -IkeIntegrity SHA384 -DhGroup DHGroup24 -IpsecEncryption AES256 -IpsecIntegrity SHA256 -PfsGroup None -SALifeTimeSeconds 14400 -SADataSizeKilobytes 102400000\n<cmdlet 2> -Name $Connection16 -ResourceGroupName $RG1 -VirtualNetworkGateway1 $vnet1gw -LocalNetworkGateway2 $lng6 -Location $Location1 -ConnectionType IPsec -IpsecPolicies $policy -SharedKey 'AzureA1b2C3'",
    "pares": [
      {
        "requisito": "Primeiro cmdlet (criação da variável $policy):",
        "opcoes": [
          "New-AzIpsecPolicy",
          "New-AzIpsecTrafficSelectorPolicy",
          "New-AzServiceEndpointPolicy",
          "New-AzVpnClientIpsecPolicy"
        ],
        "resposta": 0
      },
      {
        "requisito": "Segundo cmdlet (criação da conexão VPN):",
        "opcoes": [
          "New-AzVirtualHub",
          "New-AzVirtualNetworkGateway",
          "New-AzVirtualNetworkGatewayConnection",
          "New-AzVirtualNetworkGatewayNatRule"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O cmdlet New-AzIpsecPolicy cria o objeto de política criptográfica IPsec/IKE personalizada para conexões Site a Site, e o cmdlet New-AzVirtualNetworkGatewayConnection cria a conexão IPsec entre o gateway de rede virtual e o gateway de rede local aplicando a política definida via parâmetro -IpsecPolicies.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-ipsecikepolicy-rm-powershell",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 15
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma rede virtual do Azure e um datacenter local conectados por meio de um túnel VPN Site a Site.\nVocê precisa garantir que todo o tráfego da rede virtual destinado à internet seja roteado pelo datacenter local.\nComo você deve completar o script do PowerShell para configurar o túnel forçado (forced tunneling)?\n$force1 = <cmdlet 1> -Name \"HQ\" -ResourceGroupName \"ForcedTunneling\"\n$force2 = Get-AzVirtualNetworkGateway -Name \"Gateway1\" -ResourceGroupName \"ForcedTunneling\"\n<cmdlet 2> -GatewayDefaultSite $force1 -VirtualNetworkGateway $force2",
    "pares": [
      {
        "requisito": "Primeiro cmdlet (obter o objeto $force1):",
        "opcoes": [
          "Get-AzLocalNetworkGateway",
          "Get-AzNatGateway",
          "Get-AzNetworkVirtualAppliance",
          "Get-AzVirtualNetworkGateway"
        ],
        "resposta": 0
      },
      {
        "requisito": "Segundo cmdlet (configurar o site padrão do túnel forçado):",
        "opcoes": [
          "Set-AzVirtualNetworkGatewayConnection",
          "Set-AzVirtualNetworkGatewayDefaultSite",
          "Set-AzVirtualNetworkPeering",
          "Set-AzVirtualNetworkSubnetConfig"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para configurar o túnel forçado (forced tunneling) via PowerShell, primeiro recupera-se o gateway de rede local que representa a matriz usando Get-AzLocalNetworkGateway e, em seguida, atribui-se esse gateway como o site padrão do gateway de rede virtual com Set-AzVirtualNetworkGatewayDefaultSite.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-forced-tunneling-rm",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 16
  {
    "tipo": "unica",
    "texto": "Você está planejando uma implantação do Azure que conterá três redes virtuais na região Leste dos EUA (East US):\n• Vnet1: Rede virtual de hub para serviços compartilhados\n• Vnet2: Máquinas virtuais para o departamento de TI\n• Vnet3: Máquinas virtuais para o departamento de pesquisa\nUma VPN Site a Site conectará a Vnet1 à rede local da empresa.\nVocê precisa recomendar uma solução que garanta que as máquinas virtuais em todas as redes virtuais possam se comunicar com a rede local. A solução deve minimizar os custos.\nO que você deve recomendar para a Vnet2 e a Vnet3?",
    "opcoes": [
      "Conexões VPN VNet a VNet",
      "Emparelhamento (peering)",
      "Pontos de extremidade de serviço (service endpoints)",
      "Tabelas de rotas (route tables)"
    ],
    "resposta": 1,
    "explicacao": "Em uma topologia hub-and-spoke, o emparelhamento de rede virtual (VNet peering) com trânsito de gateway permite que as redes spoke (Vnet2 e Vnet3) compartilhem o gateway VPN da Vnet1 para se comunicarem com a rede local sem precisar implantar gateways adicionais, minimizando os custos. Conexões VPN VNet a VNet exigiriam gateways em todas as redes virtuais.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/networking/architecture/hub-spoke",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 17
  {
    "tipo": "unica",
    "texto": "Sua empresa tem um escritório em Nova York e uma assinatura do Azure que contém quatro redes virtuais:\n• Vnet1: Leste dos EUA (East US)\n• Vnet2: Norte da Europa (North Europe)\n• Vnet3: Oeste dos EUA (West US)\n• Vnet4: Oeste da Europa (West Europe)\nVocê precisa conectar as redes virtuais ao escritório usando o ExpressRoute atendendo aos requisitos:\n• A conexão deve ter até 1 Gbps de largura de banda.\n• O escritório deve ter acesso a todas as redes virtuais.\n• Os custos devem ser minimizados.\nQuantos circuitos do ExpressRoute devem ser provisionados e qual SKU você deve habilitar?",
    "opcoes": [
      "Um circuito ExpressRoute Premium",
      "Dois circuitos ExpressRoute Premium",
      "Quatro circuitos ExpressRoute Standard",
      "Um circuito ExpressRoute Standard"
    ],
    "resposta": 0,
    "explicacao": "Como as redes virtuais abrangem diferentes regiões geopolíticas (América do Norte e Europa), o SKU ExpressRoute Standard não consegue alcançar todas elas com um único circuito. O complemento ExpressRoute Premium habilita conectividade global para todas as regiões do Azure por meio de um único circuito (com suporte a 1 Gbps), minimizando os custos em comparação com múltiplos circuitos.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-faqs",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 18
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que contém uma rede virtual.\nVocê planeja implantar um gateway de VPN do Azure e 90 conexões VPN Site a Site. A solução deve atender aos seguintes requisitos:\n• Garantir que as conexões VPN Site a Site permaneçam disponíveis caso um datacenter do Azure falhe.\n• Minimizar custos.\nQual SKU de gateway você deve especificar?",
    "opcoes": [
      "VpnGw1AZ",
      "VpnGw2AZ",
      "VpnGw4AZ",
      "VpnGw5AZ"
    ],
    "resposta": 2,
    "explicacao": "Os SKUs VpnGw1AZ, VpnGw2AZ e VpnGw3AZ suportam no máximo 30 túneis Site a Site. Para suportar 90 túneis com redundância de zona (proteção contra falha de datacenter, indicada pelo sufixo AZ), é necessário usar VpnGw4AZ ou VpnGw5AZ (que suportam até 100 túneis). O VpnGw4AZ atende ao requisito com menor custo.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpngateways",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 19
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure com os seguintes recursos:\n• Vnet1: Rede virtual na região Leste dos EUA (East US)\n• LB1: Balanceador de carga (SKU Basic)\n• VM1 e VM2: Máquinas virtuais conectadas à Vnet1 e membros do pool de back-end do LB1\nVocê cria uma rede virtual chamada Vnet2 na região Oeste dos EUA (West US) e planeja habilitar o emparelhamento entre Vnet1 e Vnet2.\nVocê precisa garantir que as máquinas virtuais conectadas à Vnet2 possam se conectar à VM1 e à VM2 por meio do LB1.\nO que você deve fazer?",
    "opcoes": [
      "Nas configurações de Emparelhamento da Vnet2, definir \"Tráfego encaminhado da rede virtual remota\" como Permitir.",
      "Alterar as configurações de IP Flutuante (Floating IP) do LB1.",
      "Nas configurações de Emparelhamento da Vnet1, definir \"Tráfego encaminhado da rede virtual remota\" como Permitir.",
      "Alterar o SKU do LB1."
    ],
    "resposta": 3,
    "explicacao": "O Azure Load Balancer no SKU Basic não suporta acesso por meio de emparelhamento de rede virtual global (entre regiões diferentes, como East US e West US). Para permitir que recursos da Vnet2 acessem o back-end por meio do LB1 através do emparelhamento global, é necessário atualizar o SKU do LB1 para Standard.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/virtual-network-peering-overview",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 20
  {
    "tipo": "dragdrop",
    "texto": "Sua rede local contém um domínio do AD DS chamado contoso.com com uma autoridade de certificação (CA) interna.\nVocê implanta um Azure Application Gateway chamado AppGwy1, configura um ouvinte HTTP e associa uma regra de roteamento a ele.\nVocê precisa configurar o AppGwy1 para realizar autenticação mútua (mTLS) para solicitações de computadores ingressados no domínio para contoso.com.\nQuais quatro ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "No AppGwy1, criar uma configuração de IP de front-end." },
      { "label": "No AppGwy1, criar um perfil SSL." },
      { "label": "No AppGwy1, adicionar um ouvinte HTTP e associá-lo ao perfil SSL." },
      { "label": "No AppGwy1, criar uma regra de roteamento." },
      { "label": "A partir de um computador local, carregar um certificado no AppGwy1." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["No AppGwy1, criar um perfil SSL."],
      "2": ["A partir de um computador local, carregar um certificado no AppGwy1."],
      "3": ["No AppGwy1, adicionar um ouvinte HTTP e associá-lo ao perfil SSL."],
      "4": ["No AppGwy1, criar uma regra de roteamento."]
    },
    "explicacao": "Para configurar a autenticação mútua no Application Gateway, primeiro cria-se um perfil SSL, carrega-se o certificado da CA confiável do cliente a partir do computador local para validação no perfil, adiciona-se um ouvinte HTTPS associado a esse perfil SSL e, por fim, cria-se a regra de roteamento vinculando o ouvinte ao pool de back-end.",
    "link": "https://learn.microsoft.com/pt-br/azure/application-gateway/mutual-authentication-overview",
    "dominio": "Proteger e monitorar redes",
    "simulado": "az-700-bloco01"
  },
  // Questao 21
  {
    "tipo": "comboboxs",
    "texto": "Você está preparando a conexão da sua rede local à VNET4 usando uma VPN Site a Site. O ponto de extremidade local da VPN será criado em um firewall chamado Firewall1 com a seguinte configuração:\n• Intervalo de endereços internos: 10.10.0.0/16\n• Endereço IP interno do Firewall1: 10.10.1.1\n• Endereço IP público do Firewall1: 131.107.50.60\n• BGP NÃO é utilizado.\nVocê precisa criar o objeto no Azure que fornecerá a configuração de endereçamento IP da rede local para a VPN Site a Site (sem criar o gateway de rede virtual).\nQuais configurações você deve definir no portal do Azure?",
    "pares": [
      {
        "requisito": "Recurso do Azure a criar:",
        "opcoes": [
          "Gateway de rede local (Local network gateway)",
          "Gateway NAT (NAT gateway)",
          "Servidor de Rotas do Azure (Azure Route Server)",
          "Tabela de rotas (Route table)"
        ],
        "resposta": 0
      },
      {
        "requisito": "Endereço IP do ponto de extremidade (Endpoint):",
        "opcoes": [
          "10.10.1.1",
          "131.107.50.60",
          "10.10.0.0/16"
        ],
        "resposta": 1
      },
      {
        "requisito": "Espaço de endereço (Address space):",
        "opcoes": [
          "10.10.1.1/32",
          "131.107.50.60/32",
          "10.10.0.0/16"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Gateway de Rede Local (Local Network Gateway) representa a rede e o dispositivo VPN locais no Azure. Ele deve ser configurado com o endereço IP público estático do firewall local (131.107.50.60) como ponto de extremidade e com o intervalo de endereços internos (10.10.0.0/16) como espaço de endereço a ser roteado pelo túnel.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/tutorial-site-to-site-portal",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 22
  {
    "tipo": "unica",
    "texto": "Você possui três redes virtuais no Azure chamadas VNET1, VNET2 e VNET3.\nVocê precisa garantir que os hosts na VNET2 possam acessar hosts tanto na VNET1 quanto na VNET3, mas impedir que os hosts na VNET1 e na VNET3 se comuniquem entre si por meio da VNET2.\nQual configuração você deve implementar no portal do Azure?",
    "opcoes": [
      "Criar emparelhamentos de rede virtual da VNET2 para a VNET1 e da VNET2 para a VNET3 usando as configurações padrão.",
      "Criar emparelhamentos em malha completa (full mesh) entre VNET1, VNET2 e VNET3.",
      "Criar emparelhamentos da VNET2 para VNET1 e VNET3 e implantar uma NVA com UDRs na VNET2 encaminhando tráfego entre VNET1 e VNET3.",
      "Criar um gateway de VPN em cada rede virtual e habilitar BGP em todas as conexões."
    ],
    "resposta": 0,
    "explicacao": "O emparelhamento de rede virtual no Azure não é transitivo por padrão. Ao configurar a VNET2 como hub com emparelhamentos diretos para a VNET1 e para a VNET3 (mantendo as configurações padrão), os hosts da VNET2 acessam ambas as redes, enquanto VNET1 e VNET3 permanecem isoladas entre si.",
    "link": "https://learn.microsoft.com/pt-br/azure/architecture/networking/architecture/hub-spoke",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 23
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém um gateway de rede virtual chamado VNetGwy1, com endereço IP público 20.25.32.214.\nVocê precisa consultar a investigação de integridade (health probe) do VNetGwy1.\nComo você deve completar o URI `<protocolo>://20.25.32.214:<porta>/healthprobe`?",
    "pares": [
      {
        "requisito": "Protocolo:",
        "opcoes": [
          "http",
          "https",
          "snmp"
        ],
        "resposta": 1
      },
      {
        "requisito": "Porta:",
        "opcoes": [
          "80",
          "443",
          "8081"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "Os gateways de VPN do Azure expõem um ponto de extremidade de investigação de integridade acessível via protocolo HTTPS na porta TCP 8081 no formato https://<IP_Publico>:8081/healthprobe, que retorna HTTP 200 OK quando o gateway está íntegro.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-troubleshoot-site-to-site-cannot-connect",
    "dominio": "Proteger e monitorar redes",
    "simulado": "az-700-bloco01"
  },
  // Questao 24
  {
    "tipo": "comboboxs",
    "texto": "Você tem um datacenter local e uma assinatura do Azure que contém 10 máquinas virtuais e uma rede virtual chamada VNet1 na região Leste dos EUA (East US). As máquinas virtuais são conectadas à VNet1 e replicadas em três zonas de disponibilidade.\nVocê precisa conectar o datacenter à VNet1 usando o ExpressRoute atendendo aos requisitos:\n• Manter a conectividade com as máquinas virtuais se duas zonas de disponibilidade falharem.\n• Dar suporte a conexões de 1000 Mbps.\n• Minimizar os custos.\nO que você deve incluir na solução?",
    "pares": [
      {
        "requisito": "Número mínimo de circuitos ExpressRoute:",
        "opcoes": [
          "Um circuito ExpressRoute Standard",
          "Um circuito ExpressRoute Premium",
          "Dois circuitos ExpressRoute Standard",
          "Dois circuitos ExpressRoute Premium",
          "Três circuitos ExpressRoute Standard",
          "Três circuitos ExpressRoute Premium"
        ],
        "resposta": 0
      },
      {
        "requisito": "Número mínimo de gateways ExpressRoute:",
        "opcoes": [
          "Um gateway ExpressRoute do SKU ErGw1AZ",
          "Um gateway ExpressRoute do SKU High performance",
          "Dois gateways ExpressRoute do SKU ErGw1AZ",
          "Dois gateways ExpressRoute do SKU High performance",
          "Três gateways ExpressRoute do SKU ErGw1AZ",
          "Três gateways ExpressRoute do SKU High performance"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Um único circuito ExpressRoute Standard (que possui dois links redundantes por padrão) atende à conexão regional com menor custo, e um único gateway de rede virtual no SKU ErGw1AZ é implantado com redundância entre as três zonas de disponibilidade da região, suportando 1000 Mbps (1 Gbps) e mantendo a conectividade mesmo na falha de duas zonas.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-about-virtual-network-gateways",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 25
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que contém uma rede virtual chamada VNet1 e as seguintes máquinas virtuais conectadas a ela:\n• VM1 (10.1.1.11): HTTPS (porta TCP 443)\n• VM2 (10.1.1.21): SMTP (porta TCP 25)\n• VM3 (10.1.1.31): SFTP (porta TCP 22)\nVocê precisa garantir que os aplicativos hospedados nas máquinas virtuais possam ser acessados pela internet compartilhando um único endereço IP público.\nO que você deve usar?",
    "opcoes": [
      "Um balanceador de carga interno (internal load balancer)",
      "Azure Application Gateway",
      "Um gateway NAT (NAT gateway)",
      "Um balanceador de carga público (public load balancer)"
    ],
    "resposta": 3,
    "explicacao": "O Balanceador de Carga Público (camada 4) pode usar um único endereço IP público de front-end e encaminhar diferentes portas TCP (443, 25 e 22) para VMs específicas usando regras NAT de entrada ou regras de balanceamento. O Application Gateway opera apenas em camada 7 (HTTP/HTTPS), o balanceador interno não possui IP público e o NAT Gateway atende apenas conexões de saída.",
    "link": "https://learn.microsoft.com/pt-br/azure/load-balancer/load-balancer-overview",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 26
  {
    "tipo": "multipla",
    "texto": "Estudo de caso — Litware, Inc.\nA Litware possui um datacenter principal em Boston e 20 filiais conectadas via VPN Site a Site à Vnet1 (192.168.0.0/20, contendo GatewaySubnet e VPNGW1) na região East US. A assinatura também contém Vnet2 (192.168.16.0/20) e Vnet3 (192.168.32.0/20), ambas com emparelhamento bidirecional com a Vnet1. Atualmente, Vnet2 e Vnet3 não conseguem se comunicar diretamente.\nRequisitos: o tráfego entre Vnet2 e Vnet3 deve ser roteado por meio da Vnet1, minimizando custos sempre que possível.\nVocê precisa conectar a Vnet2 e a Vnet3 atendendo aos requisitos de rede virtual e de negócios.\nQuais duas ações você deve incluir na solução? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "No emparelhamento da Vnet1, selecionar Permitir para \"Tráfego encaminhado da rede virtual remota\".",
      "Nos emparelhamentos da Vnet2 e da Vnet3, selecionar Permitir para \"Tráfego encaminhado da rede virtual remota\".",
      "No emparelhamento da Vnet1, selecionar \"Usar o gateway ou o Servidor de Rotas da rede virtual remota\".",
      "No emparelhamento da Vnet1, selecionar Permitir para \"Tráfego para a rede virtual remota\".",
      "Nos emparelhamentos da Vnet2 e da Vnet3, selecionar \"Usar o gateway ou o Servidor de Rotas da rede virtual remota\"."
    ],
    "respostas": [1, 4],
    "explicacao": "Para permitir que o tráfego das redes spoke (Vnet2 e Vnet3) transite pelo hub (Vnet1), é necessário habilitar nos emparelhamentos da Vnet2 e da Vnet3 a permissão de tráfego encaminhado da rede virtual remota (para aceitar pacotes originados fora da Vnet1) e a opção de usar o gateway remoto da Vnet1.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/virtual-network-manage-peering",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 27
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure e planeja usar a WAN Virtual do Azure (Azure Virtual WAN).\nVocê precisa implantar um hub de WAN virtual que atenda aos seguintes requisitos:\n• Dê suporte a 4 Gbps de tráfego VPN Site a Site (S2S)\n• Dê suporte a 8 Gbps de tráfego do ExpressRoute\n• Minimize os custos\nQuantas unidades de escala (scale units) você deve configurar?",
    "pares": [
      {
        "requisito": "Para o gateway de VPN S2S:",
        "opcoes": [
          "2",
          "4",
          "8",
          "16"
        ],
        "resposta": 2
      },
      {
        "requisito": "Para o gateway do ExpressRoute:",
        "opcoes": [
          "2",
          "4",
          "8",
          "16"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Na WAN Virtual do Azure, cada unidade de escala de gateway VPN S2S fornece 500 Mbps de taxa de transferência agregada (logo, 4 Gbps exigem 8 unidades de escala), enquanto cada unidade de escala de gateway ExpressRoute fornece 2 Gbps (logo, 8 Gbps exigem 4 unidades de escala).",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/virtual-wan-about",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 28
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma rede local e uma assinatura do Azure que contém uma rede virtual chamada VNet1 com um gateway do ExpressRoute.\nVocê precisa conectar a VNet1 à rede local usando um circuito do ExpressRoute.\nQuais quatro ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Configurar o emparelhamento público do Azure." },
      { "label": "Criar uma conexão da VNet1 com o circuito ExpressRoute." },
      { "label": "Criar o circuito ExpressRoute." },
      { "label": "Configurar o emparelhamento privado do Azure." },
      { "label": "Enviar uma chave de serviço (service key) ao provedor de conectividade." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Criar o circuito ExpressRoute."],
      "2": ["Enviar uma chave de serviço (service key) ao provedor de conectividade."],
      "3": ["Configurar o emparelhamento privado do Azure."],
      "4": ["Criar uma conexão da VNet1 com o circuito ExpressRoute."]
    },
    "explicacao": "O fluxo de provisionamento do ExpressRoute inicia-se criando o circuito no Azure (o que gera a chave de serviço), enviando a chave ao provedor para habilitar o circuito, configurando o emparelhamento privado do Azure (Private peering) para acesso às VNets e, por fim, vinculando a VNet1 ao circuito por meio de uma conexão. O emparelhamento público foi preterido e não é usado para conectar VNets.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-howto-circuit-portal-resource-manager",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 29
  {
    "tipo": "unica",
    "texto": "Você tem três redes locais e uma assinatura do Azure que contém uma WAN Virtual do Azure na camada Basic. A WAN virtual contém um único hub virtual e um gateway de rede virtual limitado à taxa de transferência de 1 Gbps.\nAs redes locais conectam-se à WAN virtual por meio de conexões VPN Site a Site (S2S).\nVocê precisa aumentar a taxa de transferência da WAN virtual para 3 Gbps. A solução deve minimizar o esforço administrativo.\nO que você deve fazer?",
    "opcoes": [
      "Atualizar a WAN virtual para o SKU Standard.",
      "Adicionar um gateway de VPN adicional à assinatura do Azure.",
      "Criar um hub virtual adicional.",
      "Aumentar o número de unidades de escala (scale units) do gateway."
    ],
    "resposta": 3,
    "explicacao": "A taxa de transferência de um gateway VPN em um hub da WAN Virtual (inclusive na camada Basic para VPN Site a Site) é controlada pelo número de unidades de escala (500 Mbps cada). Aumentar as unidades de escala diretamente eleva a largura de banda para 3 Gbps ou mais com esforço administrativo mínimo, sem precisar criar novos hubs ou gateways.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/virtual-wan-site-to-site-portal",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 30
  {
    "tipo": "unica",
    "texto": "Você possui 10 redes locais conectadas por uma solução SD-WAN (Software-Defined Wide Area Network) de terceiros e uma assinatura do Azure com cinco redes virtuais.\nVocê planeja conectar as redes virtuais do Azure e as redes locais usando uma WAN Virtual do Azure com um único hub virtual.\nVocê precisa garantir que a WAN Virtual do Azure possa atuar como um nó na solução SD-WAN de terceiros.\nO que você deve incluir na solução?",
    "opcoes": [
      "Um gateway do ExpressRoute da WAN Virtual do Azure",
      "Uma Solução de Virtualização de Rede (NVA)",
      "Um gateway Site a Site (gateway de VPN)",
      "Um gateway Ponto a Site (gateway de VPN de usuário)"
    ],
    "resposta": 1,
    "explicacao": "A WAN Virtual do Azure permite implantar uma Solução de Virtualização de Rede (NVA) gerenciada de parceiros SD-WAN diretamente no hub virtual, permitindo que o hub participe nativamente como um nó na malha SD-WAN de terceiros. Gateways nativos de VPN ou ExpressRoute não executam protocolos proprietários de SD-WAN.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/about-nva-hub",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 31
  {
    "tipo": "comboboxs",
    "texto": "Você possui os seguintes recursos na região Oeste da Europa (West Europe):\n• Sub1 (Assinatura): contém VNet1, Gateway1 (ExpressRoute) e Circuit1 (circuito ExpressRoute vinculado à VNet1)\n• Sub2 (Assinatura): contém VNet2 e Gateway2 (ExpressRoute)\nVocê precisa vincular a VNet2 ao Circuit1.\nO que você deve criar em cada assinatura?",
    "pares": [
      {
        "requisito": "Na Sub1:",
        "opcoes": [
          "Um novo circuito ExpressRoute",
          "Uma conexão de circuito ExpressRoute",
          "Uma autorização de conexão de circuito ExpressRoute"
        ],
        "resposta": 2
      },
      {
        "requisito": "Na Sub2:",
        "opcoes": [
          "Um novo circuito ExpressRoute",
          "Uma conexão de circuito ExpressRoute",
          "Uma autorização de conexão de circuito ExpressRoute"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para conectar uma rede virtual em outra assinatura a um circuito ExpressRoute existente, o proprietário do circuito (Sub1) gera uma autorização de conexão (que fornece uma chave de autorização e o ID do recurso) e o administrador da outra assinatura (Sub2) cria uma conexão de circuito ExpressRoute utilizando essa chave.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-howto-linkvnet-portal-resource-manager",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 32
  {
    "tipo": "unica",
    "texto": "Você tem um datacenter local e uma assinatura do Azure e planeja implementar o ExpressRoute FastPath.\nVocê precisa criar um gateway do ExpressRoute. A solução deve minimizar o tempo de inatividade caso um único datacenter do Azure falhe.\nQual SKU você deve usar?",
    "opcoes": [
      "ErGw1AZ",
      "High performance",
      "Ultra performance",
      "ErGw3AZ",
      "ErGw2AZ"
    ],
    "resposta": 3,
    "explicacao": "O ExpressRoute FastPath requer os SKUs Ultra Performance ou ErGw3AZ. Como a solução também precisa proteger contra a falha de um único datacenter do Azure (redundância de zona), o SKU ErGw3AZ é a escolha correta. High Performance e Ultra Performance não possuem redundância de zona, enquanto ErGw1AZ e ErGw2AZ não suportam FastPath em todos os cenários tradicionais exigidos pela prova.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/about-fastpath",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 33
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure com os seguintes recursos:\n• VWAN1 (WAN Virtual Standard) e Hub1 (hub da VWAN1)\n• VNet1 e VNet2 conectadas ao Hub1\n• VNet3 emparelhada com a VNet2\n• NVA1 (VM com solução de roteamento implantada na VNet2)\nVocê estabelece emparelhamento BGP entre a NVA1 e o Hub1.\nVocê precisa implementar conectividade de trânsito entre a VNet1 e a VNet3 por meio do Hub1 usando o emparelhamento BGP, minimizando os custos.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "No Hub1, propagar rotas das conexões para VNet1 e VNet2 para:",
        "opcoes": [
          "Uma tabela de rotas personalizada e associar as rotas à defaultRouteTable",
          "Uma tabela de rotas personalizada e associar as rotas à mesma tabela de rotas personalizada",
          "A defaultRouteTable e associar as rotas à defaultRouteTable"
        ],
        "resposta": 2
      },
      {
        "requisito": "Na VNet3, implementar:",
        "opcoes": [
          "Azure Route Server em uma sub-rede dedicada",
          "Gateway de VPN do Azure em uma sub-rede dedicada",
          "Rotas definidas pelo usuário (User-defined routes)"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "No Hub1, associar e propagar as conexões da VNet1 e da VNet2 na defaultRouteTable permite que as rotas aprendidas via BGP da NVA1 (incluindo o prefixo da VNet3) sejam propagadas automaticamente para a VNet1. Na VNet3, basta configurar rotas definidas pelo usuário (UDRs) apontando o tráfego destinado à VNet1 para a NVA1, evitando o custo de um Route Server ou Gateway de VPN adicional.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/scenario-bgp-peering-hub",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 34
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que contém um gateway ExpressRoute Standard chamado GW1.\nVocê precisa atualizar o GW1 para dar suporte ao ExpressRoute FastPath. A solução deve minimizar o tempo de inatividade.\nQual SKU você deve usar?",
    "opcoes": [
      "Ultra performance",
      "ErGw3AZ",
      "ErGw2AZ",
      "High performance"
    ],
    "resposta": 0,
    "explicacao": "Um gateway ExpressRoute Standard (sem redundância de zona) não pode ser atualizado in-loco para um SKU com redundância de zona (como ErGw3AZ), o que exigiria excluir e recriar o gateway causando longo tempo de inatividade. Já a atualização de Standard para Ultra performance ocorre in-loco com tempo de inatividade mínimo e habilita o suporte ao ExpressRoute FastPath.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-about-virtual-network-gateways",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 35
  {
    "tipo": "comboboxs",
    "texto": "Sua rede local usa o intervalo de endereços IP de 10.1.0.0 a 10.1.255.255 (10.1.0.0/16).\nVocê planeja implantar uma nova rede virtual chamada VNet1, uma conexão VPN Site a Site entre a VNet1 e a rede local e uma GatewaySubnet na VNet1 para um gateway de rede virtual baseado em rota.\nVocê precisa recomendar as máscaras de sub-rede para atender aos requisitos:\n• Maximizar o número de endereços IP disponíveis na VNet1 (sem sobreposição com a rede local).\n• Minimizar o número de endereços IP disponíveis na GatewaySubnet.\nQuais espaços de endereço você deve atribuir?",
    "pares": [
      {
        "requisito": "VNet1:",
        "opcoes": [
          "10.0.0.0/8",
          "10.0.0.0/16",
          "10.0.0.0/24",
          "10.0.0.0/27"
        ],
        "resposta": 1
      },
      {
        "requisito": "GatewaySubnet:",
        "opcoes": [
          "10.0.0.0/16",
          "10.0.0.0/24",
          "10.0.0.0/27",
          "10.0.0.0/29"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O intervalo 10.0.0.0/8 se sobreporia à rede local 10.1.0.0/16; portanto, 10.0.0.0/16 é o maior espaço disponível sem conflito para a VNet1. Para a GatewaySubnet, a Microsoft recomenda o prefixo /27 (10.0.0.0/27) como tamanho mínimo recomendado para acomodar com segurança gateways baseados em rota, redundância e manutenção futura.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 36
  {
    "tipo": "unica",
    "texto": "Você possui dois servidores Web hospedados em provedores de serviços separados em Nova York (ny.contoso.com) e na Califórnia (ca.contoso.com).\nVocê precisa implementar uma solução no Azure para rotear os usuários ao servidor que apresentar a menor latência de rede.\nQual serviço e método de roteamento do Azure você deve configurar?",
    "opcoes": [
      "Azure Front Door com roteamento baseado em latência apontando para ny.contoso.com e ca.contoso.com como origens no pool de back-end.",
      "Azure Load Balancer Standard com regras de balanceamento baseadas em afinidade de sessão.",
      "Azure Application Gateway com roteamento baseado em caminho de URL.",
      "Azure Virtual WAN com tabela de rotas personalizada."
    ],
    "resposta": 0,
    "explicacao": "O Azure Front Door utiliza a arquitetura Anycast global da Microsoft e o roteamento baseado em menor latência como método padrão, encaminhando automaticamente os usuários finais para a origem (ny.contoso.com ou ca.contoso.com) com menor tempo de resposta. Load Balancer e Application Gateway são serviços regionais e a Virtual WAN destina-se à conectividade de ramificações e VNets.",
    "link": "https://learn.microsoft.com/pt-br/azure/frontdoor/routing-methods",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 37
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém uma rede virtual chamada VNet1.\nVocê precisa implementar conectividade híbrida entre uma rede local e a VNet1 atendendo aos requisitos:\n• Todo o tráfego entre locais deve atravessar um circuito do ExpressRoute.\n• Todo o tráfego entre locais deve ser criptografado usando uma VPN Site a Site (S2S).\nO que você deve incluir na solução?",
    "pares": [
      {
        "requisito": "Tipo de emparelhamento do ExpressRoute:",
        "opcoes": [
          "Microsoft",
          "Privado (Private)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Prefixos a anunciar para as conexões ExpressRoute e VPN:",
        "opcoes": [
          "Um prefixo menos específico para a sessão BGP da VPN do que para a sessão BGP do ExpressRoute",
          "Um prefixo mais específico para a sessão BGP da VPN do que para a sessão BGP do ExpressRoute",
          "O mesmo prefixo para ambas as conexões"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Para criptografar o tráfego sobre o ExpressRoute usando uma VPN Site a Site com endereço IP privado, utiliza-se o emparelhamento privado do ExpressRoute e anunciam-se prefixos mais específicos na sessão BGP da VPN do que na sessão BGP do ExpressRoute, garantindo que o roteamento prefira o túnel IPsec criptografado pelo critério de correspondência de prefixo mais longo.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/site-to-site-vpn-private-peering",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 38
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém as seguintes redes virtuais:\n• VNet1: emparelhada com VNet2, com \"Permitir trânsito de gateway\" habilitado, contendo um gateway VPN do Azure chamado VGW1 com BGP desabilitado.\n• VNet2: emparelhada com VNet1, com \"Usar gateway remoto\" habilitado.\n• VNet3: conectada à VNet1 por meio de uma conexão VPN Site a Site (S2S).\nVocê possui dispositivos com Windows ou macOS que se conectam ao VGW1 usando o protocolo OpenVPN.\nQuais redes virtuais cada dispositivo pode acessar?",
    "pares": [
      {
        "requisito": "Windows:",
        "opcoes": [
          "Apenas VNet1",
          "Apenas VNet1 e VNet2",
          "Apenas VNet1 e VNet3",
          "VNet1, VNet2 e VNet3"
        ],
        "resposta": 3
      },
      {
        "requisito": "macOS:",
        "opcoes": [
          "Apenas VNet1",
          "Apenas VNet1 e VNet2",
          "Apenas VNet1 e VNet3",
          "VNet1, VNet2 e VNet3"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Clientes OpenVPN (no Windows e no macOS, usando o Cliente VPN do Azure) recebem as rotas da VNet1 e da VNet2 emparelhada com trânsito de gateway, podendo ainda alcançar a VNet3 quando o roteamento das conexões S2S está corretamente configurado para propagação aos clientes P2S, oferecendo o mesmo escopo de conectividade em ambos os sistemas operacionais.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 39
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure com os seguintes recursos na Vnet1:\n• Subnet1: contém VM1 com endereço IP público SKU Basic\n• Subnet2: contém VM2 com endereço IP público SKU Standard\n• GatewaySubnet: sub-rede de gateway na Vnet1\nVocê planeja implantar um gateway NAT de Rede Virtual do Azure chamado Gateway1 atendendo aos requisitos:\n• VM1 e VM2 devem acessar a internet usando seus próprios endereços IP públicos.\n• O esforço administrativo deve ser minimizado.\nQual é o número mínimo de sub-redes que a Vnet1 deve ter para que você possa implantar o Gateway1?",
    "opcoes": [
      "2",
      "3",
      "4",
      "5"
    ],
    "resposta": 1,
    "explicacao": "Um Gateway NAT não pode ser associado à GatewaySubnet nem a uma sub-rede que contenha recursos com IP público SKU Basic (como a Subnet1 com a VM1). Entretanto, ele pode ser associado à Subnet2, pois a VM2 possui IP público SKU Standard e, no Azure, o IP público no nível da instância tem precedência sobre o Gateway NAT para tráfego de saída. Assim, não é necessário criar uma quarta sub-rede, bastando as 3 sub-redes existentes.",
    "link": "https://learn.microsoft.com/pt-br/azure/nat-gateway/nat-gateway-resource",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 40
  {
    "tipo": "dragdrop",
    "texto": "Você tem 100 servidores locais com endereços IP no espaço 10.0.0.0/24.\nSua assinatura do Azure contém uma rede virtual chamada VNet1 com espaço de endereço 10.0.0.0/22, um gateway de VPN chamado VGW1 (SKU VpnGw1) e 100 máquinas virtuais.\nVocê precisa garantir que as máquinas virtuais do Azure e os servidores locais possam se comunicar usando o VGW1, minimizando o esforço administrativo.\nQuais quatro ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "No VGW1, adicionar regras NAT." },
      { "label": "Redimensionar o VGW1." },
      { "label": "Configurar uma rede estendida do Azure." },
      { "label": "No VGW1, adicionar uma conexão." },
      { "label": "Redimensionar a VNet1." },
      { "label": "No VGW1, criar um gateway local." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["Redimensionar o VGW1."],
      "2": ["No VGW1, adicionar regras NAT."],
      "3": ["No VGW1, criar um gateway local."],
      "4": ["No VGW1, adicionar uma conexão."]
    },
    "explicacao": "Como o espaço local (10.0.0.0/24) se sobrepõe ao da VNet1 (10.0.0.0/22), a solução de menor esforço administrativo é usar regras NAT no Gateway de VPN, evitando reendereçar 100 servidores ou a VNet1. Primeiro redimensiona-se o VGW1 (pois o SKU VpnGw1 não suporta NAT; exige-se VpnGw2 ou superior), adicionam-se as regras NAT (IngressSNAT/EgressSNAT), cria-se o gateway de rede local e, por fim, cria-se a conexão associando as regras NAT.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/nat-overview",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 41
  {
    "tipo": "dragdrop",
    "texto": "Você tem um computador chamado CLIENT1 com Windows 11 e o Cliente VPN do Azure instalado, além de um gateway de rede virtual chamado VPNGW1.\nVocê precisa garantir que possa conectar o CLIENT1 ao VPNGW1 com suporte à autenticação do Microsoft Entra.\nQuais quatro ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "No portal do Azure, autorizar o aplicativo Azure VPN." },
      { "label": "No CLIENT1, importar o arquivo Azurevpnconfig.xml." },
      { "label": "No portal do Azure, configurar o tipo de túnel e o tipo de autenticação para o VPNGW1." },
      { "label": "No portal do Azure, baixar o pacote de configuração de perfil do Cliente VPN do Azure para o CLIENT1." },
      { "label": "No CLIENT1, importar o arquivo Vpnconfig.ovpn." },
      { "label": "Adicionar o arquivo PFX ao repositório de certificados Pessoal do CLIENT1." }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["No portal do Azure, autorizar o aplicativo Azure VPN."],
      "2": ["No portal do Azure, configurar o tipo de túnel e o tipo de autenticação para o VPNGW1."],
      "3": ["No portal do Azure, baixar o pacote de configuração de perfil do Cliente VPN do Azure para o CLIENT1."],
      "4": ["No CLIENT1, importar o arquivo Azurevpnconfig.xml."]
    },
    "explicacao": "Para configurar o Cliente VPN do Azure com autenticação do Microsoft Entra, primeiro autoriza-se o aplicativo empresarial Azure VPN no locatário, depois configura-se o túnel OpenVPN e a autenticação do Microsoft Entra no VPNGW1, baixa-se o pacote de perfil do cliente e, por fim, importa-se o arquivo Azurevpnconfig.xml no Cliente VPN do Azure no CLIENT1.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/openvpn-azure-ad-client",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 42
  {
    "tipo": "comboboxs",
    "texto": "Você tem um servidor local chamado Server1 que executa o Windows Server com a função de Servidor DNS instalada.\nSua assinatura do Azure contém duas redes virtuais emparelhadas: VNet1 e VNet2. A VNet1 contém uma instância do Azure Firewall chamada FW1 e está conectada à rede local por ExpressRoute. A rede local não é acessível diretamente a partir da VNet2.\nVocê precisa garantir que as máquinas virtuais na VNet2 usem o Server1 para resolução de nomes, minimizando o esforço administrativo.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "Na VNet1, configurar:",
        "opcoes": [
          "Um servidor DNS personalizado",
          "Uma regra DNAT para o FW1",
          "Um proxy DNS para o FW1"
        ],
        "resposta": 0
      },
      {
        "requisito": "Na VNet2, definir o DNS como:",
        "opcoes": [
          "O endereço IP do Server1",
          "O endereço IP privado do FW1",
          "O endereço IP público do FW1"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Como a VNet2 não possui roteamento direto para a rede local, configura-se o endereço IP privado do FW1 como servidor DNS na VNet2 para que o firewall encaminhe as consultas DNS ao servidor DNS personalizado (Server1) acessível pela VNet1 via ExpressRoute, atuando como intermediário de resolução sem exigir reestruturação do roteamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/dns-settings",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 43
  {
    "tipo": "comboboxs",
    "texto": "Você cria um circuito do ExpressRoute chamado ERC1 que já está habilitado pelo seu provedor de conectividade.\nVocê precisa garantir que as rotas do Backup do Azure (Azure Backup) e do Azure Cosmos DB sejam anunciadas para a rede local por meio do ERC1.\nA solução deve minimizar o esforço administrativo.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "No circuito ExpressRoute, configurar:",
        "opcoes": [
          "Emparelhamento privado do Azure (Azure private peering)",
          "Emparelhamento da Microsoft (Microsoft peering)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Associar o circuito ExpressRoute a:",
        "opcoes": [
          "Um filtro de rota e uma única regra de filtro",
          "Um filtro de rota e duas regras de filtro",
          "Dois filtros de rota e uma única regra de filtro"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Serviços públicos do Azure como Azure Backup e Azure Cosmos DB exigem o emparelhamento da Microsoft (Microsoft peering) no ExpressRoute. Para selecionar quais serviços serão anunciados via BGP, associa-se um filtro de rota (route filter) ao circuito; no Azure, um filtro de rota suporta apenas uma única regra do tipo Allow, dentro da qual se selecionam múltiplas comunidades BGP (Azure Backup e Cosmos DB).",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/how-to-routefilter-portal",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 44
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implementar uma WAN Virtual do Azure chamada VWAN1 com um hub chamado Hub1 e as seguintes redes virtuais:\n• VNet1 (10.1.0.0/24): conectada diretamente ao Hub1 pela conexão Conn1\n• VNet2 (10.2.0.0/24): conectada diretamente ao Hub1 pela conexão Conn2, hospedando a NVA2 no endereço IP 10.2.0.5\n• VNet3 (10.2.3.0/24): conectada à VNet2 por meio do emparelhamento Peering1\nVocê precisa garantir que os hosts na VNet1 possam se comunicar com os hosts na VNet3.\nComo você deve configurar as tabelas de rotas da VWAN1?",
    "pares": [
      {
        "requisito": "Tabela de rotas padrão (Default route table):",
        "opcoes": [
          "Do destino 10.2.0.0/16 para o próximo salto Conn2",
          "Do destino 10.2.3.0/24 para o próximo salto 10.2.0.5",
          "Do destino eastusconn para o próximo salto 10.2.0.0/16"
        ],
        "resposta": 0
      },
      {
        "requisito": "Tabela de rotas da conexão (estática para NVA):",
        "opcoes": [
          "Do destino 10.2.0.0/16 para o próximo salto Conn2",
          "Do destino 10.2.3.0/24 para o próximo salto 10.2.0.5",
          "Do destino eastusconn para o próximo salto 10.2.0.0/16"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "Na WAN Virtual do Azure, para rotear tráfego de uma VNet conectada (VNet1) até uma VNet indireta (VNet3) atrás de uma NVA na VNet2, adiciona-se uma rota estática na tabela de rotas padrão do hub apontando o bloco super-rede 10.2.0.0/16 para a conexão Conn2, e uma rota estática na configuração da conexão apontando o destino 10.2.3.0/24 para o endereço IP privado da NVA2 (10.2.0.5).",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/scenario-route-through-nva",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 45
  {
    "tipo": "comboboxs",
    "texto": "Você possui 50 redes locais, cada uma contendo um servidor que executa o Windows Server.\nSua assinatura do Azure contém uma rede virtual chamada VNet1 com um servidor de banco de dados chamado DB1.\nVocê planeja implantar um aplicativo chamado App1 nos servidores locais que se conectará ao DB1 usando o Adaptador de Rede do Azure (Azure Network Adapter).\nO que você deve usar para dar suporte às conexões do Adaptador de Rede do Azure com a VNet1?",
    "pares": [
      {
        "requisito": "Para conexões de entrada na assinatura:",
        "opcoes": [
          "Azure Application Gateway",
          "Um balanceador de carga externo do Azure",
          "Azure NAT Gateway",
          "Gateway de VPN do Azure (Azure VPN Gateway)"
        ],
        "resposta": 3
      },
      {
        "requisito": "Para conexões entre os servidores locais e a VNet1:",
        "opcoes": [
          "Circuitos do ExpressRoute",
          "VPN Ponto a Site (P2S)",
          "VPN Site a Site (S2S)"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "O Adaptador de Rede do Azure (configurado pelo Windows Admin Center) conecta servidores Windows locais individuais a uma rede virtual do Azure criando automaticamente uma conexão VPN Ponto a Site (P2S) encerrada em um Gateway de VPN do Azure.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/manage/windows-admin-center/azure/use-azure-network-adapter",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 46
  {
    "tipo": "unica",
    "texto": "Você tem uma rede local, uma assinatura do Azure com uma rede virtual e um provedor de serviços do ExpressRoute.\nVocê cria um novo circuito do ExpressRoute e precisa provisioná-lo.\nQual informação você deve fornecer ao provedor de serviços?",
    "opcoes": [
      "A chave pré-compartilhada IKEv2",
      "O certificado",
      "O endereço IP público",
      "A chave de serviço (service key)"
    ],
    "resposta": 3,
    "explicacao": "Ao criar um circuito ExpressRoute no Azure, é gerada uma chave de serviço (s-key) exclusiva que deve ser entregue ao provedor de conectividade para que ele provisione e habilite o circuito na camada física/provedor. Chaves IKEv2 são usadas em VPNs IPsec, não no ExpressRoute.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-howto-circuit-portal-resource-manager",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 47
  {
    "tipo": "unica",
    "texto": "Você tem um servidor local chamado Server1 que executa o Windows Server e uma assinatura do Azure com uma rede virtual chamada VNet1.\nVocê planeja conectar o Server1 à VNet1 usando o Adaptador de Rede do Azure (Azure Network Adapter).\nVocê precisa minimizar o tempo necessário para implantar o adaptador no Server1.\nO que você deve criar primeiro?",
    "opcoes": [
      "Um servidor de rotas (route server)",
      "Um host do Azure Bastion",
      "Um ponto de extremidade privado (private endpoint)",
      "Um gateway de VPN do Azure"
    ],
    "resposta": 3,
    "explicacao": "A implantação de um Gateway de VPN do Azure leva até 45 minutos. Se o gateway já estiver provisionado previamente na VNet1, o assistente do Adaptador de Rede do Azure apenas configura a conexão P2S e o cliente no Server1, reduzindo drasticamente o tempo total de implantação.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/manage/windows-admin-center/azure/use-azure-network-adapter",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 48
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure que contém 500 máquinas virtuais executando Windows 11 ou Linux.\nVocê precisa identificar quais máquinas virtuais Linux estão acessíveis a partir da internet. A solução deve minimizar o esforço administrativo.\nO que você deve usar e o que você deve configurar?",
    "pares": [
      {
        "requisito": "Usar:",
        "opcoes": [
          "Análise de caminho de ataque no Microsoft Defender para Nuvem",
          "Explorador de segurança na nuvem no Microsoft Defender para Nuvem",
          "Gerenciamento de Superfície de Ataque Externa do Microsoft Defender (Defender EASM)"
        ],
        "resposta": 2
      },
      {
        "requisito": "Configurar:",
        "opcoes": [
          "Um grupo de descoberta no Gerenciamento de Superfície de Ataque Externa do Microsoft Defender (Defender EASM)",
          "Verificação sem agente para computadores no Microsoft Defender para Nuvem",
          "Um filtro de inventário no Gerenciamento de Superfície de Ataque Externa do Microsoft Defender (Defender EASM)"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O Microsoft Defender External Attack Surface Management (Defender EASM) descobre e mapeia continuamente ativos voltados para a internet a partir de sementes configuradas em um grupo de descoberta, automatizando a identificação de recursos expostos externamente com mínimo esforço administrativo.",
    "link": "https://learn.microsoft.com/pt-br/azure/external-attack-surface-management/discovering-your-attack-surface",
    "dominio": "Proteger e monitorar redes",
    "simulado": "az-700-bloco01"
  },
  // Questao 49
  {
    "tipo": "unica",
    "texto": "Você tem uma instância do Azure Web Application Firewall (WAF) no Azure Front Door.\nVocê planeja criar uma regra WAF que bloqueará altas taxas de solicitações provenientes de um único endereço IP.\nVocê precisa consultar o Log Analytics para identificar o limite (threshold) ideal para a regra.\nQual tabela você deve consultar no Log Analytics?",
    "opcoes": [
      "AZFWThreatIntel",
      "AzureDiagnostics",
      "SecurityDetection",
      "AGWFirewallLogs"
    ],
    "resposta": 1,
    "explicacao": "Os logs de acesso e de WAF do Azure Front Door são armazenados na tabela AzureDiagnostics no Log Analytics (filtrando por Category == \"FrontDoorAccessLog\" ou \"FrontDoorWebApplicationFirewallLog\"), permitindo analisar o volume de requisições por IP de origem. AZFWThreatIntel é do Azure Firewall, AGWFirewallLogs é do Application Gateway e SecurityDetection pertence ao Defender para Nuvem.",
    "link": "https://learn.microsoft.com/pt-br/azure/web-application-firewall/afds/waf-front-door-monitor",
    "dominio": "Proteger e monitorar redes",
    "simulado": "az-700-bloco01"
  },
  // Questao 50
  {
    "tipo": "dragdrop",
    "texto": "Sua rede local contém duas sub-redes: Subnet1 e Subnet2. A Subnet2 contém um host Hyper-V com duas máquinas virtuais chamadas VM1 e VM2 conectadas à Subnet2.\nVocê tem uma rede virtual do Azure chamada VNet1 com GatewaySubnet e VSubnet1, conectada à rede local por VPN Site a Site.\nVocê planeja migrar a VM1 para a VNet1 mantendo o endereço IP atual da VM1, enquanto a VM2 permanecerá na Subnet2.\nVocê precisa preparar o ambiente (usando Rede Estendida do Azure) para garantir que VM1 e VM2 possam se comunicar após a migração.\nQuais cinco ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Instalar a função de servidor Hyper-V na máquina virtual do Azure." },
      { "label": "Criar comutadores virtuais externos do Hyper-V." },
      { "label": "Estender o espaço de endereço IP da VNet1 para incluir o intervalo de endereços IP da Subnet1." },
      { "label": "Na VNet1, adicionar uma sub-rede chamada VSubnet2 com o mesmo intervalo de endereços da Subnet1." },
      { "label": "Estender o espaço de endereço IP da VNet1 para incluir o intervalo de endereços IP da Subnet2." },
      { "label": "Na VNet1, adicionar uma sub-rede chamada VSubnet2 com o mesmo intervalo de endereços da Subnet2." },
      { "label": "Implantar uma máquina virtual do Azure com Windows Server Azure Edition e duas NICs conectadas à VSubnet1 e à VSubnet2." }
    ],
    "grupos": ["1", "2", "3", "4", "5"],
    "respostas": {
      "1": ["Estender o espaço de endereço IP da VNet1 para incluir o intervalo de endereços IP da Subnet2."],
      "2": ["Na VNet1, adicionar uma sub-rede chamada VSubnet2 com o mesmo intervalo de endereços da Subnet2."],
      "3": ["Implantar uma máquina virtual do Azure com Windows Server Azure Edition e duas NICs conectadas à VSubnet1 e à VSubnet2."],
      "4": ["Instalar a função de servidor Hyper-V na máquina virtual do Azure."],
      "5": ["Criar comutadores virtuais externos do Hyper-V."]
    },
    "explicacao": "Para configurar a Rede Estendida do Azure (Azure Extended Network) para a Subnet2, primeiro estende-se o espaço de endereços da VNet1 para abranger o prefixo da Subnet2, cria-se a sub-rede correspondente (VSubnet2), implanta-se a VM gateway (Windows Server Azure Edition) com duas NICs (VSubnet1 e VSubnet2), instala-se a função Hyper-V nessa VM e criam-se os comutadores virtuais externos necessários para o túnel VXLAN de camada 2.",
    "link": "https://learn.microsoft.com/pt-br/windows-server/manage/windows-admin-center/azure/azure-extended-network",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 51
  {
    "tipo": "unica",
    "texto": "Você tem um datacenter local chamado Site1 que contém um firewall chamado FW1 conectado à internet.\nSua assinatura do Azure contém uma VNet1, uma WAN Virtual Standard chamada VWAN1 e um hub chamado Hub1 contendo um gateway VPN Site a Site.\nVocê planeja conectar o Site1 ao Hub1 usando uma conexão Site a Site.\nO que você deve criar na VWAN1?",
    "opcoes": [
      "Um site VPN (VPN site)",
      "Uma conexão de rede virtual (virtual network connection)",
      "Uma solução de virtualização de rede (NVA)",
      "Uma configuração de VPN de usuário (User VPN configuration)"
    ],
    "resposta": 0,
    "explicacao": "Na WAN Virtual do Azure, um site VPN (VPN site) representa o local físico e o dispositivo VPN local (FW1), armazenando seu endereço IP público, prefixos de rede e informações de BGP. Depois de criado na VWAN1, o site VPN é conectado ao Hub1.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/virtual-wan-site-to-site-portal",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 52
  {
    "tipo": "comboboxs",
    "texto": "Estudo de caso — Proseware, Inc.\nA Proseware possui uma floresta AD DS local sincronizada com o locatário do Microsoft Entra chamado proseware.com. O ambiente do Azure possui HubVNet com um gateway VPN chamado VPNGW1 (VpnGw3, Geração 2).\nRequisito de conectividade: garantir que usuários remotos em dispositivos Windows 11 possam se conectar à HubVNet usando uma VPN Ponto a Site (P2S) e suas credenciais de proseware.com.\nVocê precisa configurar a VPN P2S para atender aos requisitos de conectividade. O que você deve fazer?",
    "pares": [
      {
        "requisito": "Para o VPNGW1, definir o Tipo de túnel como:",
        "opcoes": [
          "IKEv2",
          "OpenVPN (SSL)",
          "SSTP (SSL)"
        ],
        "resposta": 1
      },
      {
        "requisito": "Para proseware.com:",
        "opcoes": [
          "Configurar um aplicativo empresarial (enterprise application).",
          "Criar um registro de aplicativo (app registration).",
          "Provisionar uma identidade gerenciada atribuída pelo usuário."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A autenticação de VPN Ponto a Site com credenciais do Microsoft Entra exige o protocolo de túnel OpenVPN (SSL) no gateway VPN e a autorização/configuração do aplicativo empresarial \"Azure VPN\" no locatário proseware.com.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/openvpn-azure-ad-tenant",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 53
  {
    "tipo": "unica",
    "texto": "Você tem um Azure Application Gateway chamado AppGW1 que balanceia solicitações para um aplicativo Web chamado App1.\nVocê precisa modificar as variáveis de servidor no cabeçalho de resposta do App1.\nO que você deve configurar no AppGW1?",
    "opcoes": [
      "Regras de reescrita de URL (URL rewrite rules)",
      "Regras baseadas em caminho (path-based rules)",
      "Ouvintes (listeners)",
      "Configurações HTTP (HTTP settings)"
    ],
    "resposta": 0,
    "explicacao": "As regras de reescrita (conjuntos de reescrita de cabeçalhos HTTP e URL) no Azure Application Gateway permitem adicionar, remover ou modificar cabeçalhos de solicitação e resposta HTTP, bem como utilizar variáveis de servidor antes de entregar a resposta ao cliente.",
    "link": "https://learn.microsoft.com/pt-br/azure/application-gateway/rewrite-http-headers-url",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 54
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma rede local e uma assinatura do Azure que contém duas redes virtuais emparelhadas: VNet1 e VNet2.\nA rede local é conectada à VNet1 por meio de um circuito ExpressRoute chamado Circuit1.\nVocê precisa recomendar uma solução para melhorar o desempenho de roteamento entre a rede local e as redes virtuais, minimizando os custos.\nQuais configurações você deve recomendar?",
    "pares": [
      {
        "requisito": "Configurar o circuito ExpressRoute para usar:",
        "opcoes": [
          "ExpressRoute FastPath",
          "ExpressRoute Global Reach",
          "ExpressRoute Metro",
          "ExpressRoute Premium"
        ],
        "resposta": 0
      },
      {
        "requisito": "Para as redes virtuais:",
        "opcoes": [
          "Conectar a VNet2 diretamente ao Circuit1.",
          "Remover o emparelhamento entre VNet1 e VNet2.",
          "Atualizar o SKU de cada rede virtual.",
          "Atualizar as tabelas de rotas."
        ],
        "resposta": 0
      }
    ],
    "explicacao": "O ExpressRoute FastPath aprimora o desempenho do caminho de dados enviando o tráfego da rede local diretamente às máquinas virtuais na VNet, ignorando o gateway do ExpressRoute. Para que a VNet2 também se beneficie diretamente do FastPath e do roteamento otimizado pelo Circuit1 sem depender de saltos indiretos, conecta-se a VNet2 diretamente ao circuito. O Global Reach destina-se à comunicação entre dois sites locais, e não entre rede local e VNets.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/about-fastpath",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 55
  {
    "tipo": "unica",
    "texto": "Você tem um datacenter local chamado DC1 que contém dois roteadores.\nSua assinatura do Azure contém a VNet1 e um gateway de rede virtual ExpressRoute com redundância de zona chamado GW1 (SKU ErGw3AZ) anexado à VNet1.\nO DC1 conecta-se à VNet1 por um circuito ExpressRoute Standard chamado Circuit1 cujo tráfego atravessa dois links físicos.\nDurante uma interrupção de link, a conexão leva três minutos para realizar failover.\nVocê precisa garantir que o failover entre os links leve menos de um segundo.\nO que você deve fazer?",
    "opcoes": [
      "Para o Circuit1, selecionar FastPath.",
      "Nos roteadores, configurar a Detecção de Encaminhamento Bidirecional (BFD).",
      "Para o GW1, alterar o SKU para UltraPerformance.",
      "Para o GW1, definir o modo Ativo-Ativo como Habilitado."
    ],
    "resposta": 1,
    "explicacao": "Por padrão, o BGP sobre ExpressRoute usa temporizadores que podem levar até 3 minutos para detectar uma falha de link físico. Configurar o BFD (Bidirectional Forwarding Detection) nos roteadores de borda locais (já habilitado por padrão no lado da Microsoft para emparelhamento privado) reduz a detecção de falha e o failover para menos de um segundo.",
    "link": "https://learn.microsoft.com/pt-br/azure/expressroute/expressroute-bfd",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 56
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa tem uma assinatura do Azure que contém uma rede virtual chamada VNet1 e um gateway de VPN do Azure chamado vGW1.\nA empresa possui 50 usuários com dispositivos Windows 11.\nVocê precisa garantir que os usuários possam estabelecer conexões VPN Ponto a Site (P2S) com o vGW1 autenticando-se apenas com suas credenciais do Microsoft Entra.\nQual tipo de túnel e qual cliente VPN você deve configurar?",
    "pares": [
      {
        "requisito": "Tipo de túnel:",
        "opcoes": [
          "IKEv2",
          "IKEv2 e SSTP",
          "OpenVPN",
          "SSTP"
        ],
        "resposta": 2
      },
      {
        "requisito": "Cliente VPN:",
        "opcoes": [
          "Cliente VPN do Azure (Azure VPN Client)",
          "Cliente VPN nativo",
          "OpenVPN Client 2.x",
          "OpenVPN Client 3.x"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "A autenticação nativa com o Microsoft Entra ID em conexões VPN Ponto a Site exige o tipo de túnel OpenVPN no gateway e o uso do Cliente VPN do Azure (Azure VPN Client) nos dispositivos Windows 11. Clientes nativos do sistema operacional ou OpenVPN de terceiros não suportam autenticação do Microsoft Entra.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/openvpn-azure-ad-client",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 57
  {
    "tipo": "unica",
    "texto": "Você tem uma assinatura do Azure que contém a VNet1 na região Leste dos EUA (East US) e uma conta de armazenamento chamada storage1 na região Oeste dos EUA (West US). A Subnet1 na VNet1 contém várias máquinas virtuais. A conta storage1 possui um firewall que permite tráfego apenas de redes virtuais específicas.\nVocê precisa garantir que as máquinas virtuais possam acessar a storage1 atendendo aos requisitos:\n• Impedir o uso de endereços IP de origem roteáveis na internet para autorizar o tráfego de armazenamento.\n• Limitar o acesso apenas ao tráfego da Subnet1.\n• Minimizar alterações de configuração de DNS.\nO que você deve fazer?",
    "opcoes": [
      "Criar uma política de ponto de extremidade de serviço na Subnet1 e adicionar uma regra de rede virtual para a Subnet1 na storage1.",
      "Habilitar o ponto de extremidade de serviço Microsoft.Storage.Global na Subnet1 e adicionar uma regra de rede virtual para a Subnet1 na storage1.",
      "Criar um ponto de extremidade privado (private endpoint) para a storage1 na Subnet1 e configurar a Subnet1 para usar o ponto de extremidade.",
      "Habilitar o ponto de extremidade de serviço Microsoft.Storage na Subnet1 e adicionar uma regra de rede virtual para a Subnet1 na storage1."
    ],
    "resposta": 2,
    "explicacao": "Um ponto de extremidade privado (Azure Private Endpoint) atribui um endereço IP privado da própria Subnet1 à conta storage1, garantindo que todo o tráfego trafegue de forma estritamente privada pelo backbone da Microsoft sem qualquer endereço IP roteável na internet e integrando-se automaticamente às zonas DNS privadas do Azure.",
    "link": "https://learn.microsoft.com/pt-br/azure/storage/common/storage-private-endpoints",
    "dominio": "Projetar e implementar acesso privado aos serviços do Azure",
    "simulado": "az-700-bloco01"
  },
  // Questao 58
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa tem escritórios em Londres (10.2.0.0/24) e Sydney (10.3.0.0/24).\nSua assinatura do Azure contém:\n• vNet1 (10.1.0.0/24), Endpoint1 (ponto de extremidade privado na vNet1 vinculado ao aplicativo Azure Functions App1)\n• Gateways de rede local London e Sydney e o gateway de rede virtual vNetGW1\nNas Regras NAT do vNetGW1, a tradução de rota BGP está desabilitada e constam as regras estáticas:\n• VNet (EgressSnat): 10.1.0.0/24 -> 192.168.1.0/24\n• London (IngressSnat): 10.2.0.0/24 -> 192.168.25.0/24\n• Sydney (IngressSnat): 10.3.0.0/24 -> 192.168.25.0/24 (0 conexões vinculadas)\nCom base nas informações apresentadas, selecione a opção que completa corretamente cada afirmação.",
    "pares": [
      {
        "requisito": "Os usuários no escritório de Londres [escolha] recursos no escritório de Sydney.",
        "opcoes": [
          "podem se conectar a todos os",
          "podem se conectar apenas a alguns",
          "não podem se conectar a nenhum dos"
        ],
        "resposta": 2
      },
      {
        "requisito": "Os usuários no escritório de Sydney podem acessar o App1 por meio de [escolha].",
        "opcoes": [
          "apenas do Endpoint1",
          "apenas da internet",
          "da internet e do Endpoint1"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "Primeiro, os usuários de Londres não podem se conectar a nenhum recurso de Sydney porque a tradução de rota BGP está desabilitada, a regra NAT de Sydney não está vinculada a nenhuma conexão e ambos os mapeamentos colidem no mesmo prefixo externo (192.168.25.0/24), não havendo trânsito entre os dois sites pelo vNetGW1. Segundo, como o App1 está vinculado a um ponto de extremidade privado (Endpoint1), o acesso público pela internet fica desabilitado por padrão, de modo que os usuários de Sydney (cuja rede 10.3.0.0/24 não se sobrepõe à 10.1.0.0/24 da vNet1) acessam o App1 apenas por meio do Endpoint1.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/nat-overview",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 59
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário.\nVocê tem duas redes virtuais do Azure chamadas Vnet1 e Vnet2 e um dispositivo Windows 10 chamado Client1 que se conecta à Vnet1 usando uma VPN Ponto a Site (P2S) IKEv2.\nVocê implementa o emparelhamento de rede virtual entre Vnet1 e Vnet2. A Vnet1 permite trânsito de gateway e a Vnet2 pode usar o gateway remoto.\nVocê descobre que o Client1 não consegue se comunicar com a Vnet2.\nSolução: Você redefine (reset) o gateway da Vnet1.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Redefinir o gateway da Vnet1 não atualiza a tabela de rotas no cliente VPN Ponto a Site (Client1). Após configurar o emparelhamento e o trânsito de gateway, é necessário baixar e reinstalar o pacote de configuração do cliente VPN no Client1 para que ele receba as rotas da Vnet2.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 60
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário.\nVocê tem duas redes virtuais do Azure chamadas Vnet1 e Vnet2 e um dispositivo Windows 10 chamado Client1 que se conecta à Vnet1 usando uma VPN Ponto a Site (P2S) IKEv2.\nVocê implementa o emparelhamento de rede virtual entre Vnet1 e Vnet2. A Vnet1 permite trânsito de gateway e a Vnet2 pode usar o gateway remoto.\nVocê descobre que o Client1 não consegue se comunicar com a Vnet2.\nSolução: Você habilita o BGP no gateway da Vnet1.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 1,
    "explicacao": "Habilitar o BGP no gateway da Vnet1 não propaga automaticamente as rotas da Vnet2 para clientes P2S IKEv2 que já possuíam um perfil instalado antes do emparelhamento. Para que o Client1 alcance a Vnet2, é necessário baixar e reinstalar o pacote de configuração do cliente VPN.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 61
  {
    "tipo": "comboboxs",
    "texto": "Você possui o seguinte ambiente do Azure:\n• Um Datacenter local conectado via VPN Site a Site ao Gateway de VPN na VNET1 (VM1, Assinatura 1).\n• Emparelhamento bidirecional de VNet com trânsito de gateway habilitado entre VNET1 e VNET2 (VM2, Assinatura 2).\n• Emparelhamento bidirecional de VNet entre VNET2 e VNET3 (VM3, Assinatura 3).\nSelecione a opção que completa corretamente cada afirmação com base nessa topologia.",
    "pares": [
      {
        "requisito": "A VM1 pode se comunicar com:",
        "opcoes": [
          "apenas a VM2",
          "apenas a VM2 e a VM3",
          "apenas o datacenter local e a VM2",
          "apenas o datacenter local, a VM2 e a VM3"
        ],
        "resposta": 2
      },
      {
        "requisito": "A VM2 pode se comunicar com:",
        "opcoes": [
          "apenas a VM1",
          "apenas a VM1 e a VM3",
          "apenas o datacenter local e a VM3",
          "apenas o datacenter local, a VM1 e a VM3"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "A VM1 (na VNET1) se comunica com o datacenter local (via VPN Site a Site) e com a VM2 (via emparelhamento direto), mas não com a VM3 porque o emparelhamento de rede virtual não é transitivo. A VM2 (na VNET2) se comunica com a VM1 e a VM3 por emparelhamentos diretos e também com o datacenter local graças ao trânsito de gateway habilitado entre VNET1 e VNET2.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/virtual-network-peering-overview",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 62
  {
    "tipo": "multipla",
    "texto": "Você planeja implantar uma rede virtual do Azure e precisa projetar as sub-redes.\nQuais três tipos de recursos exigem uma sub-rede dedicada? Cada resposta correta apresenta uma solução completa.",
    "opcoes": [
      "Azure Bastion",
      "Microsoft Entra Domain Services",
      "Azure Private Link",
      "Azure Application Gateway v2",
      "Gateway de VPN (VPN gateway)"
    ],
    "respostas": [0, 3, 4],
    "explicacao": "O Azure Bastion exige a sub-rede dedicada AzureBastionSubnet, o Azure Application Gateway v2 exige uma sub-rede dedicada exclusiva para instâncias do Application Gateway e o Gateway de VPN exige a sub-rede dedicada GatewaySubnet. O Azure Private Link implanta pontos de extremidade privados em sub-redes compartilhadas comuns, e o Microsoft Entra Domain Services requer uma sub-rede própria/isolada recomendada, mas não impõe o mesmo requisito estrito de serviço de infraestrutura de rede que as três opções selecionadas no escopo da prova.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/virtual-networks-overview",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 63
  {
    "tipo": "simnao",
    "texto": "Você tem uma zona DNS privada do Azure chamada contoso.com vinculada às redes virtuais Vnet1 (10.1.0.0/16) e Vnet2 (10.2.0.0/16), ambas com o registro automático (auto-registration) habilitado.\nVocê cria as máquinas virtuais:\n• VM1: 10.1.10.10\n• VM2: 10.2.10.10\n• VM3: 10.2.10.11\nEm seguida, você adiciona manualmente a seguinte entrada na zona contoso.com: Nome: VM1 | Endereço IP: 10.1.10.9.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A VM2 resolverá vm1.contoso.com para 10.1.10.10.",
      "Excluir a VM1 excluirá automaticamente todos os registros da VM1.",
      "Alterar o endereço IP da VM3 atualizará o registro DNS da VM3 automaticamente."
    ],
    "respostas": [false, false, true],
    "explicacao": "Primeira afirmação (Não): o registro manual sobrescreve o registro automático, fazendo vm1.contoso.com resolver para 10.1.10.9. Segunda afirmação (Não): como o registro da VM1 passou a ser gerenciado manualmente, o Azure não o remove automaticamente quando a VM1 é excluída. Terceira afirmação (Sim): a VM3 possui um registro automático gerenciado pela plataforma; portanto, quando seu endereço IP privado é alterado no Azure, o registro A na zona privada é atualizado automaticamente.",
    "link": "https://learn.microsoft.com/pt-br/azure/dns/private-dns-autoregistration",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 64
  {
    "tipo": "comboboxs",
    "texto": "Sua empresa tem uma rede virtual do Azure chamada Vnet1 (192.168.0.0/20) contendo a Subnet1 (192.168.0.0/24). Você adiciona um intervalo de endereços IPv6 com sufixo CIDR /48 à Vnet1.\nVocê precisa permitir que as máquinas virtuais na Subnet1 se comuniquem entre si usando endereços IPv6 atribuídos pela empresa, minimizando o número de endereços IPv4 adicionais.\nO que você deve fazer?",
    "pares": [
      {
        "requisito": "Criar uma sub-rede IPv6 que use um sufixo CIDR de:",
        "opcoes": [
          "/20",
          "/24",
          "/48",
          "/64"
        ],
        "resposta": 3
      },
      {
        "requisito": "Para cada máquina virtual, criar um(a) adicional:",
        "opcoes": [
          "Configuração de IP (IP configuration)",
          "Interface de rede (NIC)",
          "Endereço IPv6 público"
        ],
        "resposta": 0
      }
    ],
    "explicacao": "No Azure, todas as sub-redes IPv6 devem ter obrigatoriamente o tamanho exato de /64. Para habilitar comunicação IPv6 interna entre as VMs sem consumir novos endereços IPv4 (o que ocorreria ao criar novas NICs), adiciona-se uma configuração de IP (IP configuration) IPv6 na interface de rede existente de cada VM.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/ip-services/ipv6-overview",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 65
  {
    "tipo": "comboboxs",
    "texto": "Você planeja implantar a WAN Virtual do Azure (Azure Virtual WAN).\nVocê precisa implantar um hub de WAN virtual que atenda aos seguintes requisitos:\n• Dê suporte a 10 sites que se conectarão ao hub por VPN Site a Site\n• Dê suporte a 8 Gbps de tráfego do ExpressRoute\n• Minimize os custos\nO que você deve configurar?",
    "pares": [
      {
        "requisito": "Tipo de WAN Virtual:",
        "opcoes": [
          "Basic",
          "Standard"
        ],
        "resposta": 1
      },
      {
        "requisito": "Número de unidades de escala (scale units):",
        "opcoes": [
          "2",
          "4",
          "6",
          "8"
        ],
        "resposta": 1
      }
    ],
    "explicacao": "A WAN Virtual Basic suporta apenas VPN Site a Site; como o cenário exige conectividade ExpressRoute, é obrigatório usar a WAN Virtual Standard. Cada unidade de escala do gateway ExpressRoute fornece 2 Gbps de taxa de transferência, portanto 8 Gbps requerem exatamente 4 unidades de escala.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/virtual-wan-about",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 66
  {
    "tipo": "dragdrop",
    "texto": "Você tem uma assinatura do Azure que contém um aplicativo Web chamado WebApp1 na região Oeste dos EUA (West US) e uma rede virtual chamada VNet1 na região Leste dos EUA (East US).\nA VNet1 possui espaço de endereço IPv4 10.3.0.0/16 e uma única sub-rede Subnet1 ocupando todo o intervalo 10.3.0.0/16.\nVocê precisa garantir que possa integrar o WebApp1 à VNet1.\nQuais três ações você deve executar em sequência antes de integrar o WebApp1 e a VNet1?",
    "itens": [
      { "label": "Criar um ponto de extremidade de serviço" },
      { "label": "Implantar um gateway de VPN" },
      { "label": "Adicionar um ponto de extremidade privado" },
      { "label": "Modificar o espaço de endereço da VNet1" },
      { "label": "Configurar uma VPN Ponto a Site (P2S)" }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Modificar o espaço de endereço da VNet1"],
      "2": ["Implantar um gateway de VPN"],
      "3": ["Configurar uma VPN Ponto a Site (P2S)"]
    },
    "explicacao": "Como o WebApp1 (West US) e a VNet1 (East US) estão em regiões diferentes, é necessária a integração de VNet com gateway (gateway-required VNet integration). Como a Subnet1 ocupa todo o bloco 10.3.0.0/16, primeiro amplia-se o espaço de endereço da VNet1 (para criar a GatewaySubnet), depois implanta-se um gateway de VPN e, por fim, configura-se a VPN Ponto a Site (P2S) no gateway.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/overview-vnet-integration",
    "dominio": "Projetar e implementar acesso privado aos serviços do Azure",
    "simulado": "az-700-bloco01"
  },
  // Questao 67
  {
    "tipo": "dragdrop",
    "texto": "Você tem redes virtuais do Azure chamadas Hub1 e Spoke1. A Hub1 se conecta a uma rede local por meio de uma VPN Site a Site.\nVocê está implementando emparelhamento entre Hub1 e Spoke1 para garantir que uma VM conectada à Spoke1 possa se conectar à rede local por meio da Hub1.\nComo você deve completar os comandos do PowerShell abaixo?\n• Comando 1 (Hub1-Spoke1): Add-AzVirtualNetworkPeering -Name \"Hub1-Spoke1\" -VirtualNetwork $hub -RemoteVirtualNetworkId $spoke.Id <Parâmetro 1>\n• Comando 2 (Spoke1-Hub1): Add-AzVirtualNetworkPeering -Name \"Spoke1-Hub1\" -VirtualNetwork $spoke -RemoteVirtualNetworkId $hub.Id <Parâmetro 2>",
    "itens": [
      { "label": "-AllowForwardedTraffic" },
      { "label": "-AllowGatewayTransit" },
      { "label": "-UseRemoteGateways" }
    ],
    "grupos": [
      "Parâmetro do emparelhamento Hub1-Spoke1:",
      "Parâmetro do emparelhamento Spoke1-Hub1:"
    ],
    "respostas": {
      "Parâmetro do emparelhamento Hub1-Spoke1:": ["-AllowGatewayTransit"],
      "Parâmetro do emparelhamento Spoke1-Hub1:": ["-UseRemoteGateways"]
    },
    "explicacao": "Na configuração de trânsito de gateway via PowerShell, o emparelhamento no lado do hub (Hub1-Spoke1) deve incluir -AllowGatewayTransit para compartilhar seu gateway, enquanto o emparelhamento no lado do spoke (Spoke1-Hub1) deve incluir -UseRemoteGateways para utilizar o gateway da Hub1.",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-peering-gateway-transit",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 68
  {
    "tipo": "dragdrop",
    "texto": "Você possui três sites locais, cada um com um dispositivo VPN de terceiros.\nVocê tem uma WAN Virtual do Azure chamada VWAN1 com um hub chamado Hub1 que já conecta dois dos três sites locais por meio de VPN Site a Site.\nVocê precisa conectar o terceiro site aos outros dois usando o Hub1.\nQuais quatro ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Baixar o arquivo de configuração de VPN da VWAN1" },
      { "label": "No Hub1, criar um gateway de VPN" },
      { "label": "No Hub1, criar um site VPN" },
      { "label": "No Hub1, criar uma conexão com o site VPN" },
      { "label": "Configurar o dispositivo VPN" }
    ],
    "grupos": ["1", "2", "3", "4"],
    "respostas": {
      "1": ["No Hub1, criar um site VPN"],
      "2": ["No Hub1, criar uma conexão com o site VPN"],
      "3": ["Baixar o arquivo de configuração de VPN da VWAN1"],
      "4": ["Configurar o dispositivo VPN"]
    },
    "explicacao": "Como o Hub1 já possui um gateway de VPN em uso pelos outros dois sites, não é necessário criar outro gateway. Basta criar o site VPN representando o terceiro local, conectá-lo ao Hub1, baixar o arquivo de configuração gerado pela VWAN1 e aplicar esses parâmetros no dispositivo VPN local.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/virtual-wan-site-to-site-portal",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 69
  {
    "tipo": "comboboxs",
    "texto": "Você está planejando uma solução do Azure que conterá os seguintes recursos em uma única região do Azure:\n• Máquina virtual\n• Serviço de Aplicativo do Azure (Azure App Service)\n• Gateway de rede virtual\n• Instância Gerenciada de SQL do Azure (Azure SQL Managed Instance)\nO Serviço de Aplicativo e a Instância Gerenciada de SQL serão delegados para criar recursos em redes virtuais.\nVocê precisa identificar quantas redes virtuais e sub-redes são necessárias para minimizar custos de transferência de dados entre redes virtuais.",
    "pares": [
      {
        "requisito": "Redes virtuais (Virtual Networks):",
        "opcoes": [
          "1",
          "2",
          "3",
          "4"
        ],
        "resposta": 0
      },
      {
        "requisito": "Sub-redes (Subnets):",
        "opcoes": [
          "1",
          "2",
          "3",
          "4"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Todos os recursos estão na mesma região e podem residir em 1 única rede virtual (eliminando custos de tráfego entre VNets). Porém, são necessárias 4 sub-redes separadas: uma para a máquina virtual, uma sub-rede dedicada delegada ao App Service, uma sub-rede dedicada GatewaySubnet para o gateway de rede virtual e uma sub-rede dedicada delegada à Instância Gerenciada de SQL.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-network/subnet-delegation-overview",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 70
  {
    "tipo": "unica",
    "texto": "Nota: Esta questão faz parte de uma série de questões que apresentam o mesmo cenário.\nVocê tem duas redes virtuais do Azure chamadas Vnet1 e Vnet2 e um dispositivo Windows 10 chamado Client1 que se conecta à Vnet1 usando uma VPN Ponto a Site (P2S) IKEv2.\nVocê implementa o emparelhamento de rede virtual entre Vnet1 e Vnet2. A Vnet1 permite trânsito de gateway e a Vnet2 pode usar o gateway remoto.\nVocê descobre que o Client1 não consegue se comunicar com a Vnet2.\nSolução: Você baixa e reinstala a configuração do cliente VPN.\nIsso atende ao objetivo?",
    "opcoes": [
      "Sim",
      "Não"
    ],
    "resposta": 0,
    "explicacao": "Quando um novo emparelhamento de rede virtual com trânsito de gateway é adicionado após a configuração inicial de uma VPN Ponto a Site, os clientes VPN IKEv2/SSTP precisam baixar e reinstalar o pacote de configuração atualizado para receber as rotas da rede virtual emparelhada (Vnet2).",
    "link": "https://learn.microsoft.com/pt-br/azure/vpn-gateway/vpn-gateway-about-point-to-site-routing",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 71
  {
    "tipo": "multipla",
    "texto": "Você tem uma rede virtual do Azure chamada Vnet1 que hospeda um Azure Firewall chamado FW1 e 150 máquinas virtuais. A Vnet1 está vinculada a uma zona DNS privada chamada contoso.com, onde todas as VMs têm seus nomes registrados.\nA Vnet1 conecta-se a um datacenter local via ExpressRoute.\nVocê precisa garantir que os servidores DNS locais possam resolver os nomes na zona contoso.com.\nQuais duas ações você deve executar? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Modificar as configurações de servidor DNS da Vnet1.",
      "Para o FW1, configurar um servidor DNS personalizado.",
      "Para o FW1, habilitar o proxy DNS.",
      "Nos servidores DNS locais, configurar encaminhadores apontando para o endereço IP de front-end do FW1.",
      "Nos servidores DNS locais, configurar encaminhadores apontando para o serviço DNS fornecido pelo Azure em 168.63.129.16."
    ],
    "respostas": [2, 3],
    "explicacao": "O endereço 168.63.129.16 não é diretamente acessível a partir de redes locais. Ao habilitar o proxy DNS no Azure Firewall (FW1) e configurar encaminhadores condicionais nos servidores DNS locais apontando para o endereço IP privado (front-end) do FW1, o firewall recebe as consultas para contoso.com e as resolve usando o DNS interno do Azure vinculado à zona privada.",
    "link": "https://learn.microsoft.com/pt-br/azure/firewall/dns-settings",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 72
  {
    "tipo": "unica",
    "texto": "Você está planejando o endereçamento IP para as sub-redes em redes virtuais do Azure.\nQual tipo de recurso exige endereços IP nas sub-redes?",
    "opcoes": [
      "Balanceadores de carga internos (internal load balancers)",
      "Conta de armazenamento (storage account)",
      "NAT de Redes Virtuais do Azure (Azure Virtual Network NAT)",
      "Políticas de ponto de extremidade de serviço (service endpoint policies)"
    ],
    "resposta": 0,
    "explicacao": "Um balanceador de carga interno consome um endereço IP privado da sub-rede na qual seu front-end é implantado. Contas de armazenamento (sem ponto de extremidade privado), Gateway NAT (que utiliza IPs públicos ou prefixos de IP públicos) e políticas de ponto de extremidade de serviço não consomem endereços IP privados das sub-redes.",
    "link": "https://learn.microsoft.com/pt-br/azure/load-balancer/load-balancer-overview",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 73
  {
    "tipo": "comboboxs",
    "texto": "Você tem uma assinatura do Azure e os seguintes sites locais:\n• Site 1: 500 usuários | ExpressRoute\n• Site 2: 100 usuários | VPN Site a Site\n• Site 3: 1 usuário | VPN Ponto a Site (P2S)\nVocê está avaliando a WAN Virtual Basic e a WAN Virtual Standard.\nQuais sites podem usar cada tipo de WAN Virtual?",
    "pares": [
      {
        "requisito": "WAN Virtual Basic:",
        "opcoes": [
          "Apenas Site2",
          "Apenas Site3",
          "Apenas Site2 e Site3",
          "Site1, Site2 e Site3"
        ],
        "resposta": 0
      },
      {
        "requisito": "WAN Virtual Standard:",
        "opcoes": [
          "Apenas Site1",
          "Apenas Site1 e Site3",
          "Apenas Site2 e Site3",
          "Site1, Site2 e Site3"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "A WAN Virtual Basic oferece suporte exclusivamente a conexões VPN Site a Site (Site 2). A WAN Virtual Standard oferece suporte completo a ExpressRoute (Site 1), VPN Site a Site (Site 2) e VPN Ponto a Site / Usuário (Site 3), além de trânsito entre hubs e recursos avançados de roteamento.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/virtual-wan-about",
    "dominio": "Projetar, implementar e gerenciar a conectividade híbrida",
    "simulado": "az-700-bloco01"
  },
  // Questao 74
  {
    "tipo": "simnao",
    "texto": "Você tem uma assinatura do Azure com duas redes virtuais chamadas Vnet1 e Vnet2.\nVocê possui duas zonas DNS chamadas fabrikam.com:\n• Zona DNS Pública fabrikam.com: appservice1 (A -> 131.107.1.1), www (CNAME -> appservice1.fabrikam.com)\n• Zona DNS Privada fabrikam.com: appservice1 (A -> 131.107.100.10), server1 (A -> 131.107.100.1), server2 (A -> 131.107.100.2), server3 (A -> 131.107.100.3), www (CNAME -> appservice1.fabrikam.com)\nA zona DNS privada possui vínculo de rede virtual configurado apenas com a Vnet1 (registro automático desabilitado).\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "Consultas para www.fabrikam.com a partir da internet são resolvidas para 131.107.1.1.",
      "Consultas para server1.fabrikam.com podem ser resolvidas a partir da internet.",
      "Consultas para www.fabrikam.com a partir da Vnet2 são resolvidas para 131.107.100.10."
    ],
    "respostas": [true, false, false],
    "explicacao": "Primeira afirmação (Sim): consultas da internet usam a zona DNS pública, onde www é um CNAME para appservice1.fabrikam.com (131.107.1.1). Segunda afirmação (Não): o registro server1 existe apenas na zona DNS privada, não sendo resolúvel pela internet. Terceira afirmação (Não): a zona DNS privada está vinculada apenas à Vnet1; logo, recursos na Vnet2 consultam a zona pública e resolvem para 131.107.1.1.",
    "link": "https://learn.microsoft.com/pt-br/azure/dns/private-dns-scenarios",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 75
  {
    "tipo": "comboboxs",
    "texto": "Você tem duas redes virtuais do Azure (VNet1 e VNet2) em uma região com três zonas de disponibilidade.\nVocê implanta 12 máquinas virtuais em cada rede virtual (quatro VMs por zona), hospedando o App1 na VNet1 e o App2 na VNet2.\nVocê planeja usar o NAT de Rede Virtual do Azure para conectividade de saída de App1 e App2 atendendo aos requisitos:\n• A falha de duas zonas NÃO deve afetar a disponibilidade de App1 ou App2.\n• A falha de duas zonas NÃO deve afetar a conectividade de saída de App1 ou App2.\nQual é o número mínimo de sub-redes e de instâncias de NAT de Rede Virtual necessários?",
    "pares": [
      {
        "requisito": "Número mínimo de sub-redes:",
        "opcoes": [
          "1",
          "2",
          "6",
          "12"
        ],
        "resposta": 2
      },
      {
        "requisito": "Número mínimo de instâncias de NAT de Rede Virtual:",
        "opcoes": [
          "1",
          "2",
          "6",
          "12"
        ],
        "resposta": 2
      }
    ],
    "explicacao": "O Gateway NAT do Azure é um recurso zonal (não possui redundância automática entre zonas) e cada sub-rede pode ser associada a apenas um Gateway NAT. Para sobreviver à falha de duas zonas em uma região de três zonas, cada uma das duas redes virtuais precisa de 3 sub-redes (uma por zona) com 1 Gateway NAT dedicado em cada zona, totalizando 6 sub-redes e 6 instâncias de Gateway NAT.",
    "link": "https://learn.microsoft.com/pt-br/azure/nat-gateway/nat-availability-zones",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  },
  // Questao 76
  {
    "tipo": "comboboxs",
    "texto": "Você possui os seguintes recursos no Azure:\n• Vnet1 (Leste dos EUA / East US): contém Subnet1 e GatewaySubnet\n• Vnet2 (Oeste dos EUA / West US): contém Subnet1 e GatewaySubnet\n• WebApp1 (Leste dos EUA / East US): aplicativo Web do Serviço de Aplicativo do Azure na camada Standard\nVocê precisa garantir que o WebApp1 possa acessar as máquinas virtuais implantadas em Vnet1\\Subnet1 e Vnet2\\Subnet1, minimizando os custos.\nO que você deve criar em cada rede virtual?",
    "pares": [
      {
        "requisito": "Na Vnet1:",
        "opcoes": [
          "Uma sub-rede adicional",
          "Uma conexão de emparelhamento",
          "Um ponto de extremidade privado",
          "Um gateway de VPN"
        ],
        "resposta": 0
      },
      {
        "requisito": "Na Vnet2:",
        "opcoes": [
          "Uma sub-rede adicional",
          "Uma conexão de emparelhamento",
          "Um ponto de extremidade privado",
          "Um gateway de VPN"
        ],
        "resposta": 3
      }
    ],
    "explicacao": "Para conectar o WebApp1 à Vnet1 (na mesma região, East US), usa-se a integração regional de rede virtual, que requer uma sub-rede vazia adicional delegada ao Serviço de Aplicativo. Para conectar diretamente à Vnet2 (em outra região, West US), usa-se a integração de rede virtual com gateway obrigatório (gateway-required VNet integration), que exige um gateway de VPN na Vnet2.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/overview-vnet-integration",
    "dominio": "Projetar e implementar acesso privado aos serviços do Azure",
    "simulado": "az-700-bloco01"
  },
  // Questao 77
  {
    "tipo": "simnao",
    "texto": "Você possui um aplicativo do Serviço de Aplicativo do Azure chamado as12 (Norte da Europa, Plano do Serviço de Aplicativo ASP1 — P1v2:1).\nA integração de VNet está configurada para a Vnet1 (10.100.0.0/16) na sub-rede Subnet2 (10.100.2.0/24). Não há nenhuma conexão de ponto de extremidade privado configurada para o as12.\nPara cada uma das afirmações a seguir, selecione Sim se a afirmação for verdadeira. Caso contrário, selecione Não.",
    "afirmacoes": [
      "A Subnet2 pode conter apenas aplicativos do Serviço de Aplicativo no plano do Serviço de Aplicativo ASP1.",
      "O as12 usará um endereço IP da Subnet2 para comunicações de rede.",
      "Os computadores na Vnet1 se conectarão a um endereço IP privado ao se conectarem ao as12."
    ],
    "respostas": [true, true, false],
    "explicacao": "Primeira afirmação (Sim): uma sub-rede de integração de VNet é delegada exclusivamente a um único plano do Serviço de Aplicativo (ASP1). Segunda afirmação (Sim): na integração regional de VNet, o aplicativo de saída (as12) utiliza endereços IP alocados na Subnet2 para se comunicar com recursos na Vnet1. Terceira afirmação (Não): a integração de VNet trata apenas do tráfego de saída do aplicativo; como não há ponto de extremidade privado configurado, o tráfego de entrada da Vnet1 para o as12 não usa um IP privado.",
    "link": "https://learn.microsoft.com/pt-br/azure/app-service/overview-vnet-integration",
    "dominio": "Projetar e implementar acesso privado aos serviços do Azure",
    "simulado": "az-700-bloco01"
  },
  // Questao 78
  {
    "tipo": "multipla",
    "texto": "Você tem uma topologia hub-and-spoke com vários locais conectados a uma rede virtual de hub no Azure por meio de circuitos ExpressRoute.\nVocê possui um Azure Application Gateway chamado GW1 que fornece um ponto único de entrada a partir da internet.\nVocê planeja migrar a topologia hub-and-spoke para a WAN Virtual do Azure mantendo o ponto único de entrada da internet.\nQuais três alterações você deve incluir na solução? Cada resposta correta apresenta parte da solução.",
    "opcoes": [
      "Adicionar rotas definidas pelo usuário.",
      "Adicionar emparelhamentos de rede virtual.",
      "Substituir as rotas definidas pelo usuário usadas pela topologia atual.",
      "Criar conexões de rede virtual.",
      "Remover os emparelhamentos de rede virtual existentes.",
      "Reimplantar o GW1."
    ],
    "respostas": [2, 3, 4],
    "explicacao": "Ao migrar uma arquitetura hub-and-spoke tradicional para a WAN Virtual do Azure, os emparelhamentos de rede virtual existentes devem ser removidos e substituídos por conexões de rede virtual com o hub virtual, enquanto as antigas UDRs de roteamento interno são substituídas pelo gerenciamento de rotas centralizado do hub da WAN Virtual. O GW1 não precisa ser reimplantado.",
    "link": "https://learn.microsoft.com/pt-br/azure/virtual-wan/migrate-from-hub-spoke-topology",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 79
  {
    "tipo": "unica",
    "texto": "Você tem um aplicativo chamado App1 que escuta solicitações de entrada em um grupo pré-configurado de 50 portas TCP e portas UDP.\nVocê instala o App1 em 10 máquinas virtuais do Azure.\nVocê precisa implementar o balanceamento de carga para o App1 em todas as máquinas virtuais, minimizando o número de regras de balanceamento de carga.\nO que você deve incluir na solução?",
    "opcoes": [
      "Azure Application Gateway v2 com vários ouvintes",
      "Azure Standard Load Balancer com IP Flutuante (Floating IP) habilitado",
      "Azure Standard Load Balancer com portas de alta disponibilidade (HA) habilitadas",
      "Azure Application Gateway v2 com hospedagem de vários sites habilitada"
    ],
    "resposta": 2,
    "explicacao": "O recurso de Portas de Alta Disponibilidade (HA Ports) em um Azure Standard Load Balancer interno permite balancear simultaneamente todo o tráfego TCP e UDP em todas as portas com uma única regra de balanceamento de carga, eliminando a necessidade de criar dezenas de regras individuais. O Application Gateway suporta apenas HTTP/HTTPS.",
    "link": "https://learn.microsoft.com/pt-br/azure/load-balancer/load-balancer-ha-ports-overview",
    "dominio": "Projetar e implementar o roteamento",
    "simulado": "az-700-bloco01"
  },
  // Questao 80
  {
    "tipo": "dragdrop",
    "texto": "Você registra um domínio DNS em um registrador de terceiros e precisa hospedar a zona DNS no Azure.\nQuais três ações você deve executar em sequência? Arraste as ações apropriadas na ordem correta.",
    "itens": [
      { "label": "Criar uma zona DNS pública." },
      { "label": "Criar uma zona DNS privada." },
      { "label": "Identificar os FQDNs dos servidores de nomes (name servers)." },
      { "label": "Modificar os registros NS do domínio." },
      { "label": "Modificar o registro SOA do domínio." }
    ],
    "grupos": ["1", "2", "3"],
    "respostas": {
      "1": ["Criar uma zona DNS pública."],
      "2": ["Identificar os FQDNs dos servidores de nomes (name servers)."],
      "3": ["Modificar os registros NS do domínio."]
    },
    "explicacao": "Para delegar um domínio registrado externamente ao DNS do Azure, primeiro cria-se uma zona DNS pública com o nome do domínio no Azure, depois identificam-se os quatro FQDNs dos servidores de nomes atribuídos pelo Azure DNS e, por fim, atualizam-se os registros NS no painel do registrador de terceiros para apontar para esses servidores.",
    "link": "https://learn.microsoft.com/pt-br/azure/dns/dns-delegate-domain-azure-dns",
    "dominio": "Projetar e implementar a infraestrutura de rede principal",
    "simulado": "az-700-bloco01"
  }
];