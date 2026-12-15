/* Dados fictícios e textos do protótipo */
const ATIVOS={
 VALE3:{n:'Vale S.A',l:'vale',px:24.30,ch:.04},
 ITUB4:{n:'Itaú Unibanco',l:'itub',px:12.30,ch:-1.45},
 KNRI11:{n:'Kinea Renda Imobiliária',px:31.00,ch:-1.45},
 HGLH11:{n:'Pátria Log',px:34.00,ch:1.45},
 BOVA11:{n:'iShares Ibovespa',px:36.00,ch:1.45},
 // sem px: não passam pela boleta; pu é o preço unitário
 TD38:{s:'Tesouro direto 2038',n:'Tesouro Direto',l:'tesouro',pu:30,ch:.08,td:1},
 TP25:{s:'Tesouro Prefixado 2025',n:'Tesouro Direto',l:'tesouro',pu:30,ch:-1.45,td:1},
 BTC:{n:'Bitcoin',l:'btc',pu:340000,ch:.8},
 ETH:{n:'Ethereum',l:'eth',pu:12052,ch:.4},
 BBSE3:{n:'BB Seguridade',l:'bbse',px:31.34,ch:.02},
 OIBR3:{n:'Oi S.A',l:'oi',px:2.30,ch:-2.13},
 VIVA3:{n:'Vivara S.A',l:'viva',px:22.39,ch:-1.45},
 PETR4:{n:'Petrobras',l:'petr',px:37.42,ch:.36},
 YDUQ3:{n:'Yduqs',l:'yduq',px:13.18,ch:-.85},
 JBSS32:{n:'JBS',l:'jbs',px:76.40,ch:.22},
 BBAS3:{n:'Banco do Brasil',l:'bbas',px:27.50,ch:1.12},
 // ETFs das telas temáticas
 HODL11:{n:'Hashdex Bitcoin',l:'btc',px:58.40,ch:1.12,etf:1},HASH11:{n:'Hashdex Nasdaq Crypto',l:'lg_eth',px:61.20,ch:.84,etf:1},BITH11:{n:'Hashdex Bitcoin Full',l:'btc',px:79.10,ch:1.35,etf:1},
 DIVO11:{n:'It Now IDIV',px:92.15,ch:.31,etf:1},NDIV11:{n:'Nu Dividendos',px:11.42,ch:.18,etf:1},NASD11:{n:'Trend Nasdaq 100',px:15.80,ch:-.42,etf:1},TECK11:{n:'It Now NYSE FANG+',px:98.30,ch:.66,etf:1},
 ACWI11:{n:'MSCI ACWI',px:13.05,ch:.12,etf:1},BIEI39:{n:'ICE US Treasury',px:48.70,ch:-.08,etf:1},BSHV39:{n:'ICE Short US Treasury',px:55.20,ch:.02,etf:1},MXRF11:{n:'Maxi Renda',px:9.85,ch:.10},
};
// Cotação de abertura. As ações do mapa de calor oscilam em torno dela, e o preço novo vale no app inteiro
const BASE=Object.fromEntries(Object.entries(ATIVOS).map(([k,a])=>[k,{px:a.px,ch:a.ch}]));
function poeCot(k,px){const b=BASE[k],a=ATIVOS[k];a.px=S.cot[k]=px;a.ch=px===b.px?b.ch:r2((px/b.px*(1+b.ch/100)-1)*100);}
const zeraCot=()=>{for(const k in BASE)Object.assign(ATIVOS[k],BASE[k]);};
// Carteira inicial: [quantidade, preço médio, referência do dia]. Com os R$ 75,00 de estruturados e proventos soma R$ 2.500,00;
// com o saldo de R$ 3.000,00, o patrimônio abre nos R$ 5.500,00 do Figma.
const CUST0={VALE3:[13,23.57],ITUB4:[29,12.2,12.2],KNRI11:[10,30.07],HGLH11:[10,32.98],BOVA11:[10,34.92],TD38:[476.17/30,29.5],TP25:[100.1/30,29.7],BTC:[.0004,330000],ETH:[.0025,11800]};
const cust0=()=>Object.fromEntries(Object.entries(CUST0).map(([k,[q,avg,ref]])=>[k,{q,avg,ref:ref??(ATIVOS[k].px??ATIVOS[k].pu)/(1+ATIVOS[k].ch/100)}]));
const bol0=()=>({st:{k:'VALE3',tabs:['VALE3']},dt:{k:'WDOF26',tabs:['WDOF26']}});
const LISTAS={fav:['BBSE3','VALE3','ITUB4','OIBR3','VIVA3'],up:['BBAS3','BOVA11','HGLH11','VALE3','BBSE3'],down:['OIBR3','VIVA3','ITUB4','KNRI11']};

const estado0=()=>({mode:'st',tab:'inicio',hide:false,cart:'ativos',todos:false,dtTab:'dia',otab:'bolsa',ostatus:'',oq:'',exChip:'longo',exList:'fav',opin:true,skip:false,pts:false,bk:false,per:'h1',gt:'candle',est:{},mp:'petro',cot:{},bol:bol0(),
 conta:3000,aporte:5441.77,cust:cust0(),ovis:{st:'lista',dt:'lista'},cols:{st:null,dt:null},lista:'fav',erros:false,err:{},
 rf:[{id:'r1',n:'CDB Banco Inter - MAI/2027',q:12,val:100,s:'open',h:'17:59:32',taxa:'106% do CDI',venc:'15/05/2027',data:'18/10/2024'},{id:'r2',n:'CDB Banco Sofisa - NOV/2026',q:10,val:100,s:'exec',h:'17:59:32',taxa:'104% do CDI',venc:'16/11/2026',data:'25/04/2025'}],
 st:[{id:1,t:'BBAS3',q:10,f:0,px:27,s:'open',side:'C'},{id:2,t:'OIBR3',q:100,f:0,px:2.3,s:'canc',side:'C'},{id:3,t:'ITUB4',q:29,f:29,px:12.2,s:'exec',side:'C'}],
 dt:[{id:4,t:'WDOF26',q:1,px:533000,s:'open',side:'C'},{id:5,t:'WDOF26',q:1,px:535247.79,s:'exec',side:'C'},{id:6,t:'WINZ26',q:2,px:132450,s:'exec',side:'C'}],
 pos:{WDOF26:{q:1,avg:535247.79,real:0},WINZ26:{q:2,avg:132449.25,real:0}},pxs:{WDOF26:540587.29,WINZ26:132700}});
// Contrato aberto na boleta rápida; S.px é o preço dele
let TK='WDOF26';
// f é o fechamento anterior; marg, a margem por contrato; mul, o valor em reais de cada ponto
const TKS={WDOF26:{px0:540587.29,pp:62.5,of:2.29,mul:.02,marg:150,seed:7,f:540101,ohlc:['539.587','546.192','528.583','540.101']},WINZ26:{px0:132700,pp:5,of:0,mul:.2,marg:100,seed:19,f:132422,ohlc:['132.455','133.120','131.980','132.422']}};
const novoEstado=()=>{zeraCot();const s=estado0();Object.defineProperty(s,'px',{get:()=>s.pxs[TK],set:x=>{s.pxs[TK]=x;}});return s;};
let S=novoEstado(), LANG='en', OID=10;

const EN={'Aberta':'Open','Preço atual':'Current price','Tipo de ordem':'Order type','Quantidade enviada':'Quantity sent','Quantidade executada':'Quantity filled','Preço enviado':'Price sent','Preço médio executado':'Average fill price','Módulo':'Module','Ir para negociação':'Go to trading','Editar ordem':'Edit order','Sim, quero cancelar':'Yes, cancel it','Mini Dólar':'Mini Dollar','Mini Índice':'Mini Index','Detalhes da ordem':'Order details',
'Início':'Home','Explorar':'Explore','Negociar':'Trade','Ordens':'Orders','Banco':'Bank',
'Total investido + Conta Investimento':'Total invested + Investment account','Investir':'Invest','Resgatar':'Withdraw','Rentabilidade • Até hoje':'Return • To date',
'Saldo Conta Investimento':'Investment account balance','Garantia livre':'Free margin','Disponível para negociar':'Available to trade','Minha Carteira':'My portfolio',
'Produtos':'Products','Classe':'Class','Ativos':'Assets','Exibir todos':'View all','Exibir menos':'View less','Para você':'For you','Serviços':'Services','Mostrar mais':'Show more',
'Vantagens para Traders':'Trader benefits','Desbloqueadas a partir de apenas 1 Minicontrato!':'Unlocked from just 1 mini contract!','Conheça o Clube Trader':'Meet Clube Trader',
'Alocar garantias':'Allocate margin','Plataformas':'Platforms','Notas de corretagem':'Brokerage notes','Custódia Remunerada':'Securities lending','Ativos em Subscrição':'Subscription rights',
'Total investido':'Total invested','Ações':'Stocks','Fundos Imobiliários':'Real estate funds','Tesouro Direto':'Treasury bonds','Renda Variável':'Equities','Proventos':'Dividends',
'Set/24':'Sep/24','Dez/24':'Dec/24','Mar/25':'Mar/25','Jun/25':'Jun/25','Set/25':'Sep/25','Qtd':'Qty','Qtd.':'Qty.','de':'of',
'Tesouro direto 2038':'Treasury bond 2038','Tesouro Prefixado 2025':'Fixed-rate Treasury 2025',
'Resultado Total':'Total result','Zerar posições':'Close positions','Minha posição':'My position','Resultado do dia':'Day result','Resultado aberto':'Open result','Finalizada':'Closed',
'Clube Trader':'Clube Trader','Próximo benefício para liberar':'Next benefit to unlock','Contratos operados no mês':'Contracts traded this month','Plataforma Trader':'Trader platform','AIA - Tips no WhatsApp':'AIA - Tips on WhatsApp',
'Você não tem posições abertas em Day Trade':'You have no open Day Trade positions','Ao negociar no modelo de operações Day Trade, seus ativos serão exibidos aqui.':'When you trade in Day Trade mode, your assets will show up here.',
'O que você gostaria de fazer?':'What would you like to do?','Essa ação não poderá ser desfeita.':"This action can't be undone.",'Cancelar todas as ordens':'Cancel all orders','Zerar todas as posições':'Close all positions','Confirmar':'Confirm',
'Posições e ordens zeradas.':'All positions and orders closed.','Posições zeradas.':'All positions closed.','Ordens abertas canceladas.':'Open orders canceled.',
'Swing trade':'Swing trade','Simples':'Simple','Preço':'Price','A mercado':'Market','Quantidade':'Quantity','Valor estimado':'Estimated value','Validade':'Validity','Hoje':'Today',
'Posição':'Position','Ofertas':'Offers','Compra':'Buy','Venda':'Sell','Comprar':'Buy','Vender':'Sell',
'Confirmar ordem de compra':'Confirm purchase order','Confirmar ordem de venda':'Confirm sell order','Preço por ativo':'Price per share','Saldo projetado':'Projected balance','Saldo projetado em até dois dias':'Projected balance within two days',
'Sua ordem foi enviada':'Your order was sent','Próximos passos':'Next steps','Envio':'Sent','Prazo para débito em conta':'Account debit','Prazo para crédito em conta':'Account credit','Em até 2 dias após a execução':'Within 2 days of execution','Enviar outra ordem':'Send another order','Ir para ordens':'Go to orders',
'Valor acima do disponível para negociar.':'Amount is above what is available to trade.','Você não tem essa quantidade para vender.':"You don't hold this quantity to sell.",
'Posição atual':'Current position','Rentabilidade histórica':'Historical return','Resultado diário':'Daily result','Resultado total':'Total result','Valor aplicado':'Amount invested','Preço médio':'Average price','Preço atual':'Current price','Alocação em RV':'Equities allocation','Editar preço médio':'Edit average price','Saiba mais':'Learn more',
'Detalhes de':'Details:','Bolsa':'Stock exchange','Tesouro':'Treasury','Buscar ativo':'Search asset','ordens encontradas':'orders found','ordem encontrada':'order found','Em aberto':'Open','Aberto':'Open','Executada':'Executed','Cancelada':'Canceled','Status':'Status','Todas':'All','Total':'Total',
'Você não tem ordens hoje':'You have no orders today','Quando enviar uma ordem, ela aparecerá aqui. Enquanto isso, explore oportunidades de investimento.':'When you send an order, it will show up here. Meanwhile, explore investment opportunities.','Explorar investimentos':'Explore investments','Você não possui ordens de Tesouro Direto':'You have no Treasury orders','Suas ordens serão exibidas aqui. Explore os nossos produtos e comece a investir.':'Your orders will show up here. Explore our products and start investing.','Você não tem ordens de Day Trade hoje':'You have no Day Trade orders today','Envie uma ordem no modo Day Trade e ela aparecerá aqui.':'Send an order in Day Trade mode and it will show up here.',
'Detalhes da ordem':'Order details','Cancelar ordem':'Cancel order','Ordem cancelada.':'Order canceled.','Fechar':'Close','Hoje, 25/04/25':'Today, 04/25/25',
'Nossos produtos':'Our products','Escolha o melhor investimento para você':'Choose the best investment for you','Bolsa de valores':'Stock exchange','Ações Brasileiras, Fundos de Índice (ETFs), Fundos Imobiliários, etc':'Brazilian stocks, index funds (ETFs), real estate funds and more','Criptoativos':'Digital assets','Oportunidades no mercado digital':'Opportunities in the digital market','Robôs de Trading':'Trading robots','Diversificação, eficiência e velocidade nas operações de forma automatizada':'Diversification, efficiency and speed with automated trading','Clear Invest':'Clear Invest','Praticidade, transparência e inteligência de mercado':'Simplicity, transparency and market intelligence','Click Trade':'Click Trade','As melhores oportunidades de curto prazo indicadas pelos especialistas':'Short-term ideas from our specialists','Títulos públicos para pessoas físicas':'Government bonds for individuals','Boleta Gamer':'Gamer ticket','Uma forma mais simples de operar':'A simpler way to trade','Ativos em subscrição':'Subscription rights','Consulte ofertas de empresas ou fundos disponíveis':'See available company and fund offerings',
'Pesquisar ativo':'Search asset','Recentes':'Recent','Nenhum ativo encontrado':'No asset found','Confira o código e tente de novo.':'Check the ticker and try again.','espaço':'space','concluído':'done','Concluir':'Done',
'Resumo':'Summary','Fechamento anterior':'Previous close','Abertura':'Open','Máxima do dia':'Day high','Mínima do dia':'Day low','Quantidade negociada':'Traded quantity','Volume':'Volume','mi':'M',
'ativos encontrados':'assets found','Ordenar':'Sort','Quanto você deseja resgatar?':'How much would you like to withdraw?','Posição disponível:':'Available position:','O valor mínimo é a partir de R$ 30,00':'The minimum amount is R$ 30,00','O valor disponível é de R$ 100,10':'The available amount is R$ 100,10','Preço unitário':'Unit price','Data do resgate':'Withdrawal date','Continuar para o resumo':'Continue to summary','Você está resgatando':'You are withdrawing','Detalhes do resgate':'Withdrawal details','Rentabilidade':'Return','Vencimento':'Maturity','Data da solicitação':'Request date','Confirmar resgate':'Confirm withdrawal','Seu resgate foi solicitado':'Your withdrawal was requested','Solicitação':'Request','Depósito em conta':'Account deposit','Amanhã, até as 18h':'Tomorrow, by 6 pm','Explorar outros ativos':'Explore other assets',
'ETFs':'ETFs','Ativos digitais':'Digital assets','Renda Fixa':'Fixed income','Investimentos em destaque':'Featured investments','Longo prazo':'Long term','Curto prazo':'Short term','Automático':'Automated','Segurança':'Safety','Foco em longo prazo':'Long-term focus','Foco em curto prazo':'Short-term focus','Robôs de trade':'Trading robots','Segurança em Renda Fixa':'Safety in fixed income','Carteira de crescimento':'Growth portfolio','Companhias com foco em crescimento no longo prazo':'Companies focused on long-term growth','Vale e Itaú':'Vale and Itaú','Combine essas duas ações na mesma carteira':'Combine these two stocks in one portfolio','Começar sem complicação':'Start the simple way','Operações automáticas, com acompanhamento':'Automated trades you can follow','CDB Clear com vencimento':'Clear CDB with maturity','Liquidez diária para a sua reserva':'Daily liquidity for your reserve','Aplicação mínima':'Minimum investment',
'Acompanhe o mercado':'Follow the market','Minhas ações':'My stocks','Maiores altas':'Top gainers','Maiores baixas':'Top losers','ativos':'assets','Favoritos dos analistas':"Analysts' favorites",'Curadoria dos investimentos escolhidos por eles':'Investments selected by them','Escolhas da Pam':"Pam's picks",'Feito com calma, critério e olhar atento':'Made with care, criteria and attention','O Kyn indica':"Kyn's picks",'O que está realmente no radar dele':"What is really on Kyn's radar",'Murilo falou':'Murilo says','Ele olhou, gostou e decidiu compartilhar':'Looked, liked and decided to share','Compartilhe sua opinião':'Share your opinion','Quão satisfeito você está com a área de explorar?':'How satisfied are you with the Explore area?',
'Mini dólar':'Mini dollar','Classificação ouro':'Gold rating','Tendência':'Trend','Taxa de acerto':'Hit rate','Perda máxima':'Maximum loss','Carteira Global ETFs':'Global ETFs portfolio','Invista no mercado global através de ETFs':'Invest in the global market through ETFs','Próxima execução':'Next execution',
'Abr':'Open','Máx':'High','Mín':'Low','Fch':'Close','Rápida':'Quick','Res. Aberto':'Open P&L','Res. Dia':'Day P&L','Distância p/stop':'Distance to stop','Zerar':'Close out','Inverter':'Reverse','Cancelar':'Cancel',
'Executa ou cancela':'Fill or kill','Desativar mensagem de confirmação':'Turn off confirmation message','Confirmar compra de WDOF26':'Confirm purchase of WDOF26','Confirmar venda de WDOF26':'Confirm sale of WDOF26','a':'at','Ordem de WDOF26 enviada.':'WDOF26 order sent.','Ordem de WDOF26 executada.':'WDOF26 order executed.','Ordem de WDOF26 cancelada.':'WDOF26 order canceled.','Acessar':'View','Zerar posição de WDOF26?':'Close out the WDOF26 position?','Inverter posição de WDOF26?':'Reverse the WDOF26 position?','Nova posição':'New position','Posição de WDOF26 zerada.':'WDOF26 position closed.','Posição de WDOF26 invertida.':'WDOF26 position reversed.','Você não tem posição aberta em WDOF26.':'You have no open position in WDOF26.','Você não tem ordens abertas em WDOF26.':'You have no open orders in WDOF26.','Resultado':'Result',
'Esta área não faz parte do protótipo':'This area is not part of the prototype','Opções do protótipo':'Prototype options','Configurar protótipo':'Configure prototype','RLP':'RLP','Idioma':'Language','Mostrar áreas de toque':'Show tap areas','Recomeçar':'Start over',
'Caminhos para experimentar':'Paths to try',
'Trocar para o Day Trade':'Switch to Day Trade','Comprar uma ação':'Buy a stock','Enviar uma ordem no gráfico':'Send an order on the chart','Ver o gráfico inteiro':'See the full chart','Zerar todas as posições':'Close all positions','Resgatar um investimento':'Withdraw an investment',
'Escolha um caminho e siga o anel claro na tela, ou navegue livremente.':'Pick a path and follow the light ring on the screen, or browse freely.','Protótipo de estudo. Saldos, preços, ordens e posições são fictícios e nada é enviado.':'Study prototype. Balances, prices, orders and positions are fictitious and nothing is sent.',
'Ocultar valores':'Hide values','Conversas':'Chat','Contas':'Accounts','Voltar':'Back','Aumentar':'Increase','Diminuir':'Decrease','Editar':'Edit','Gráfico inteiro':'Full chart','Configurações':'Settings','Apagar':'Delete','Limitada':'Limit','Manter':'Keep','Zerar e cancelar':'Close and cancel','Deseja zerar sua posição e cancelar as ordens de WDOF26?':'Close your position and cancel your WDOF26 orders?','Posição de WDOF26 zerada e ordens em aberto canceladas.':'WDOF26 position closed and open orders canceled.','Deseja cancelar sua ordem de WDOF26?':'Cancel your WDOF26 order?','Mais':'More','31/12/2026':'12/31/2026','16/07/2027':'07/16/2027','15/05/2038':'05/15/2038','espaço':'space'
};
const FALTA=new Set();const t=s=>LANG==='en'?(EN[s]||(FALTA.add(s),s)):s;
const fm=(n,d=2)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const brl=n=>(n<0?'-':'')+'R$ '+fm(Math.abs(n));
// Ocultar valores: a moeda segue visível, só o número vira ••••
const v=s=>{if(!S.hide)return s;const m=String(s).match(/US\$|R\$/);return (m?m[0]+' ':'')+'<span class="hid">••••</span>';};
const nome=k=>t(ATIVOS[k]?.s||k);
const posOpen=k=>{const p=S.pos[k];return (S.pxs[k]-p.avg)*p.q*TKS[k].mul;};
const posDia=k=>S.pos[k].real+posOpen(k);
const totalDia=()=>posDia('WDOF26')+posDia('WINZ26');
