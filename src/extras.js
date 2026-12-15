/* Telas do mapa de cenários: investir, carteira por classe, listas, ETFs temáticos,
   ordens de Renda Fixa e ordens em tabela com colunas personalizáveis */

/* ---------- Ícones extras ---------- */
const sv=b=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
Object.assign(ICONES,{
  reduz:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5.08 2v2.62c0 .25-.21.46-.46.46H2M10.92 2v2.62c0 .25.21.46.46.46H14M5.08 14v-2.62c0-.25-.21-.46-.46-.46H2M10.92 14v-2.62c0-.25.21-.46.46-.46H14" stroke="currentColor" stroke-width=".92"/></svg>',
  tabela:sv('<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 10h17M3.5 14.5h17M9.5 10v9"/>'),
  // Figma 590:501592 (lista), 590:501749 (cartões) e 72:196804 (calendário)
  lista:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 3.5H3.33333V4.5H2V3.5ZM14 4.5H5.33333V3.5H14V4.5ZM2 7.5H3.33333V8.5H2V7.5ZM14 8.5H5.33333V7.5H14V8.5ZM2 11.5H3.33333V12.5H2V11.5ZM14 12.5H5.33333V11.5H14V12.5Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>',
  cartoes:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.5198 3.18282C2.81534 2.89009 3.23451 2.66797 3.69231 2.66797H12.3077C12.7655 2.66797 13.1847 2.89009 13.4802 3.18282C13.7757 3.47554 14 3.89072 14 4.34416V6.78225C14 7.23569 13.7757 7.65087 13.4802 7.9436C13.1847 8.23633 12.7655 8.45845 12.3077 8.45845H3.69231C3.23451 8.45845 2.81534 8.23633 2.5198 7.9436C2.22425 7.65087 2 7.23569 2 6.78225V4.34416C2 3.89072 2.22425 3.47554 2.5198 3.18282ZM3.17251 3.82931C3.00652 3.99373 2.92308 4.18807 2.92308 4.34416V6.78225C2.92308 6.93834 3.00652 7.13269 3.17251 7.2971C3.33851 7.46151 3.53472 7.54416 3.69231 7.54416H12.3077C12.4653 7.54416 12.6615 7.46151 12.8275 7.2971C12.9935 7.13269 13.0769 6.93834 13.0769 6.78225V4.34416C13.0769 4.18807 12.9935 3.99373 12.8275 3.82931C12.6615 3.6649 12.4653 3.58225 12.3077 3.58225H3.69231C3.53472 3.58225 3.33851 3.6649 3.17251 3.82931ZM13.5385 10.8965H2.46154V9.98225H13.5385V10.8965ZM13.5385 13.3346H2.46154V12.4204H13.5385V13.3346Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>',
  cal:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5.07692 3.58905V2.8335H6V3.58905H10V2.8335H10.9231V3.58905H12.3077C12.7655 3.58905 13.1847 3.80932 13.4802 4.09961C13.7757 4.3899 14 4.80161 14 5.25127V12.5046C14 12.9543 13.7757 13.366 13.4802 13.6563C13.1847 13.9466 12.7655 14.1668 12.3077 14.1668H3.69231C3.23451 14.1668 2.81534 13.9466 2.5198 13.6563C2.22425 13.366 2 12.9543 2 12.5046V5.25127C2 4.31823 2.83759 3.58905 3.69231 3.58905H5.07692ZM5.07692 4.49572H3.69231C3.31625 4.49572 2.92308 4.84902 2.92308 5.25127V6.61127H13.0769V5.25127C13.0769 5.09649 12.9935 4.90376 12.8275 4.74072C12.6615 4.57767 12.4653 4.49572 12.3077 4.49572H10.9231V5.25127H10V4.49572H6V5.25127H5.07692V4.49572ZM13.0769 7.51794H2.92308V12.5046C2.92308 12.6594 3.00652 12.8521 3.17251 13.0152C3.33851 13.1782 3.53472 13.2602 3.69231 13.2602H12.3077C12.4653 13.2602 12.6615 13.1782 12.8275 13.0152C12.9935 12.8521 13.0769 12.6594 13.0769 12.5046V7.51794Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>',
  linhag:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2V8.09882V13.52V14H2.48H14V13.04H2.96V8.09882V2H2ZM9.21941 10.6594L13.6994 6.17941L13.0206 5.50059L8.88 9.64118L6.65941 7.42059L6.32 7.08118L5.98059 7.42059L3.42059 9.98059L4.09941 10.6594L6.32 8.43882L8.54059 10.6594L8.88 10.9988L9.21941 10.6594Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>',
  relat:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3.2824 3.2824C3.05047 3.51433 2.92308 3.79846 2.92308 4.04396V11.956C2.92308 12.2039 3.04924 12.4881 3.27835 12.7185C3.50712 12.9486 3.79072 13.0769 4.04396 13.0769H11.956C12.2015 13.0769 12.4857 12.9495 12.7176 12.7176C12.9495 12.4857 13.0769 12.2015 13.0769 11.956V9.23077H14V11.956C14 12.5018 13.7318 13.0088 13.3703 13.3703C13.0088 13.7318 12.5018 14 11.956 14H4.04396C3.49276 14 2.98515 13.7328 2.62382 13.3694C2.26283 13.0064 2 12.4994 2 11.956V4.04396C2 3.49824 2.26821 2.99117 2.62969 2.62969C2.99117 2.26821 3.49824 2 4.04396 2H6.76923V2.92308H4.04396C3.79846 2.92308 3.51433 3.05047 3.2824 3.2824ZM12.4242 2.92308H9.84615V2H13.5385H14V2.46154V6.15385H13.0769V3.57579L8.32636 8.32636L7.67364 7.67364L12.4242 2.92308Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>',
  menosC:sv('<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8"/>'),
  maisC:sv('<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8M12 8v8"/>'),
  arrasta:sv('<path d="M4 8h16M4 12h16M4 16h16"/>'),
  cadeado:sv('<rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" stroke="none"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke-width="2"/>'),
  apaga:sv('<path d="M8.5 5.5H19a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H8.5L3.5 12z"/><path d="M11 9.5l5 5M16 9.5l-5 5"/>'),
  camadas:sv('<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5"/>'),
  ordenar:sv('<path d="M8 5v14M8 19l-3-3M8 19l3-3M16 19V5M16 5l-3 3M16 5l3 3"/>'),
  praFim:sv('<path d="M4.5 12h11.5M11.5 7.5L16 12l-4.5 4.5M19.5 6.5v11"/>').replace('width="24" height="24"','width="16" height="16"'),
  seta2:sv('<path d="M5 12h14M14 7l5 5-5 5"/>'),
  erroC:sv('<circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/>'),
  gostei:ICONES.like||'',
});

/* ---------- Textos em inglês ---------- */
Object.assign(EN,{'Renda variável':'Equities','Renda Fixa':'Fixed Income','Aplicação':'Investment','Executada':'Filled','Cancelada':'Canceled','Em aberto':'Open',
 'Data':'Date','Taxa':'Rate','Vencimento':'Maturity','Valor do investimento':'Investment amount','106% do CDI':'106% of CDI','104% do CDI':'104% of CDI',
 'Assinatura eletrônica':'Electronic signature','Digite sua senha':'Enter your password','Esqueci minha assinatura eletrônica':'I forgot my electronic signature',
 '0 ou 4':'0 or 4','1 ou 5':'1 or 5','2 ou 6':'2 or 6','3 ou 8':'3 or 8','7 ou 9':'7 or 9','Mostrar senha':'Show password',
 'Ocorreu um erro ao cancelar a ordem. Tente novamente.':'Something went wrong canceling the order. Try again.',
 'Ops, a página de detalhes de uma ordem não carregou!':'Oops, the order details page didn’t load!','Ops, algo que não saiu como esperado!':'Oops, something didn’t go as expected!',
 'Parece que houve um problema ao carregar as suas ordens. Vamos tentar de novo?':'There was a problem loading your orders. Shall we try again?','Tentar novamente':'Try again',
 'Você não possui ordens de Renda Fixa':'You have no Fixed Income orders','Suas ordens serão exibidas aqui - explore os nossos produtos e comece a investir.':'Your orders will show here. Explore our products and start investing.',
 'Ver em tabela':'Table view','Ver em lista':'List view','Personalizar colunas':'Customize columns','Ativo':'Asset','Lado':'Side','Tipo':'Type','Qtd. / Lado':'Qty / Side',
 'Exec.':'Filled','Cancel.':'Canceled','Limitada':'Limit','Validade':'Validity','Valor total executado':'Total filled value','Data da ordem':'Order date',
 'Preço limite':'Limit price','Preço disparo':'Trigger price','Preço limite gain':'Gain limit price','Preço disparo gain':'Gain trigger price','Valor estimado':'Estimated value',
 'Preço médio':'Average price','Atualizado em':'Updated at','Qtd. enviada':'Qty sent','Qtd. executada':'Qty filled','Valor total exec.':'Total filled','Preço médio exec.':'Avg. fill price','Limite gain':'Gain limit','Disparo gain':'Gain trigger',
 'Escolha as informações que deseja ver nas colunas da tabela. Arraste para ordenar conforme sua preferência.':'Choose the information you want in the table columns. Drag to reorder as you prefer.',
 'Informações selecionadas':'Selected information','Ativo fica fixo na primeira coluna':'Asset stays fixed in the first column','Informações disponíveis':'Available information',
 'Restaurar configurações':'Restore settings','Salvar':'Save','Cancelar':'Cancel','Alterações salvas.':'Changes saved.','Ocorreu um erro ao salvar as colunas. Tente novamente.':'Something went wrong saving the columns. Try again.',
 'Deseja salvar as alterações?':'Save your changes?','As novas alterações realizadas nessa página ainda não foram salvas.':'The changes you made on this page haven’t been saved yet.',
 'Selecione até 9 colunas para exibir.':'Select up to 9 columns to show.','Selecione ao menos duas colunas para exibir.':'Select at least two columns to show.','Remover':'Remove','Incluir':'Add','Arrastar':'Drag',
 'Simular erros':'Simulate errors','Renda Fixa e colunas da tabela':'Fixed Income and table columns',
 'Ações, FIIS, Opções':'Stocks, REITs, Options','Ativos Digitais':'Digital Assets','Novo':'New','Clear Invest':'Clear Invest','Click Trade':'Click Trade','Robôs de Trading':'Trading Robots','Produtos Estruturados':'Structured Products','Tesouro Direto':'Treasury Direct',
 'Você possui ordens em aberto no valor de':'You have open orders worth','que serão executadas pela Bolsa de Valores':'which will be executed by the Stock Exchange','Acessar ordens':'Go to orders',
 'Classes':'Classes','Renda Variável':'Equities','Proventos':'Earnings','BDRs':'BDRs','Futuros':'Futures','Opções':'Options','Termo':'Forward','Outros':'Others',
 'Minha carteira':'My portfolio','Total em':'Total in','Resultado total':'Total result','Resultado do dia':'Day result','Resultado diário':'Daily result','Valor aplicado':'Amount invested','Ordenar':'Sort',
 'Detalhes':'Details','Avalie sua experiência':'Rate your experience','Com essa página':'With this page','Você não possui BDRs':'You have no BDRs','Ações':'Stocks','Fundos Imobiliários':'Real Estate Funds','ETFs':'ETFs',
 'Minhas listas':'My lists','Selecionar lista':'Select list','Adicionar ativos':'Add assets','Mais opções':'More options','Minhas ações':'My stocks','Maiores altas':'Top gainers','Maiores baixas':'Top losers',
 'Pesquisar ETFs':'Search ETFs','ETFs temáticos':'Thematic ETFs','Temas organizados para você':'Themes organized for you','Mostrar mais':'Show more','ETFs encontrados':'ETFs found','ETF encontrado':'ETF found',
 'Pagadoras de Dividendos de Alta Renda':'High Dividend Payers','Empresas que pagam dividendos relativamente altos':'Companies that pay relatively high dividends',
 'Inteligência Artificial':'Artificial Intelligence','Desenvolvem ou utilizam IA para inovação':'Develop or use AI to innovate',
 'Tecnologia Disruptiva':'Disruptive Technology','Inovações tecnológicas que transformam mercados':'Tech innovations that transform markets',
 'Popular':'Popular','Recomendação':'Recommendation','Última atualização em 02/06/2025':'Last updated on 06/02/2025','Preço-Alvo':'Target price','Potencial':'Upside','Ler relatório completo':'Read full report','Análises':'Analysis','Volume Médio':'Average volume','Linha':'Line','Fechamento Anterior':'Previous close','Gráfico':'Chart','25 Fev, 2025':'Feb 25, 2025','17 Fev, 2025':'Feb 17, 2025','10 Fev, 2025':'Feb 10, 2025','Ações das companhias petrolíferas':'Oil company stocks','Confira aqui os resultados da Petrobras do 4 Trimestre de 2024':'See Petrobras results for the fourth quarter of 2024','Data Expert: Monitor semanal de preço':'Data Expert: Weekly price monitor','Nesse relatório, apresentamos nosso monitor semanal do Preço de paridade de importação de petrobras.':'In this report, we present our weekly monitor of Petrobras import parity prices.','Analistas seguem recomendando compra para Petrobras, mas estão mais divididos com Vale':'Analysts still recommend buying Petrobras, but are more divided on Vale',
 'Sem ordens':'No orders','Quando você envia uma ordem no dia, ela aparecerá por aqui em breve.':'Orders you send during the day will show up here shortly.','Sem posição':'No position','Quando você comprar esse ativo, sua posição aparecerá por aqui.':'When you buy this asset, your position will show up here.','Ver detalhes':'View details',
 'Valor maior que o disponível em carteira para venda. Ao seguir você estará fazendo uma operação vendida.':'Amount above what you hold to sell. If you continue, you will be opening a short position.','Venda maior que sua carteira':'Sale larger than your portfolio','Você vende agora ações emprestadas e compra depois, esperando que o preço caia.':'You sell borrowed shares now and buy them back later, expecting the price to fall.','Ações emprestadas':'Borrowed shares','Posição vendida':'Short position','Valor vendido':'Amount sold','Valor maior que seu saldo. Use suas garantias ou adicione saldo em até 2 dias úteis.':'Amount above your balance. Use your margin or add funds within 2 business days.','Compra acima do saldo disponível':'Purchase above available balance','O valor faltante será cobrado e pode ser adicionado à sua conta em até 2 dias úteis':'The missing amount will be charged and can be added to your account within 2 business days','Entenda este valor':'About this value','Saldo Projetado':'Projected balance','28/04':'04/28','29/04':'04/29','Resultado total em Day Trade':'Total Day Trade result','Compras em aberto':'Open buy orders','Entenda essas informações':'Understand this information','D+1 e D+2':'D+1 and D+2','O dinheiro que já está na sua conta, com as compras, as vendas e o Day Trade que você já encerrou.':'The money already in your account, including purchases, sales and Day Trade positions you have closed.','O que entra ou sai da conta nos próximos dois dias úteis.':'What comes in or goes out over the next two business days.','Posições abertas ainda não contam. Quando você encerra, o resultado vai direto para o saldo da conta.':'Open positions do not count yet. When you close them, the result goes straight to your account balance.','O valor reservado para ordens de compra que ainda não foram executadas.':'The amount held for buy orders that have not been filled yet.','Preço vezes a quantidade':'Price times quantity','Saldo e investimentos, menos a margem em uso':'Balance and investments, minus margin in use','Saldo da conta, menos as ordens em aberto':'Account balance, minus open orders',
 'Garantia livre insuficiente para essa quantidade.':'Not enough free margin for this quantity.','Saldos reiniciados para este caminho':'Balances reset for this path','O que você fizer fica salvo neste navegador.':'What you do is saved in this browser.','Você não tem ativos na carteira':'You have no assets in your portfolio',
 'Voltar ao preço atual':'Back to the current price','mil':'K','Expandir ofertas':'Expand offers','Reduzir ofertas':'Collapse offers','Role para zoom, segure para criar ordem':'Scroll to zoom, hold to create an order','Dois dedos dão zoom, segurar cria uma ordem':'Pinch to zoom, hold to create an order',
 'Stop':'Stop','Preço da ordem':'Order price','Qtd. env.':'Qty sent','Qtd. ex.':'Qty filled','Preço env.':'Price sent','Valor total':'Total value','Reduzir gráfico':'Collapse chart','Produto':'Product','Enviar ordem segurando no gráfico':'Send an order by holding the chart','Segure no gráfico':'Hold on the chart','Em alta':'Trending','Cripto':'Crypto',
 'Esses fundos (ETFs) reúnem empresas que pagam dividendos relativamente altos, com foco em renda recorrente.':'These funds (ETFs) bring together companies that pay relatively high dividends, focused on recurring income.',
 'Esses fundos (ETFs) reúnem empresas que desenvolvem ou utilizam inteligência artificial para inovar.':'These funds (ETFs) bring together companies that develop or use artificial intelligence to innovate.',
 'Esses fundos (ETFs) permitem investir no mercado de criptomoedas de forma mais acessível e segura, sem precisar comprar os ativos diretamente.':'These funds (ETFs) let you invest in the crypto market in a more accessible and safer way, without buying the assets directly.',
 'Maiores Dividend Yield':'Highest Dividend Yield','Aumentou mais em termos de preço':'Rose the most in price','Renda extra com FIIs':'Extra income with REITs','Supere o desempenho do IFIX':'Beat the IFIX performance',
 'Global com ETFs':'Global with ETFs','Acessível de investir no mercado global':'An accessible way into global markets',
});

/* ---------- Investir: lista de produtos em folha ---------- */
const INV=[['acoes','ex_up','Ações, FIIS, Opções'],['etf','ex_bag','ETFs'],['dig','ex_coin','Ativos Digitais',1],['rf','ex_shield','Renda Fixa',1],['td','tesouro','Tesouro Direto'],['ci','wallet','Clear Invest'],['ct','rocket','Click Trade'],['rob','robot','Robôs de Trading'],['estr','camadas','Produtos Estruturados',1]];
const sheetInv=()=>sheet(`<div class="invl">${INV.map(([k,i,n,nv])=>`<button data-a="invIr" data-v="${k}">${ic(i)}<span class="grow">${t(n)}</span>${nv?`<span class="nvo">${t('Novo')}</span>`:''}${ic('chevr')}</button>`).join('')}</div>`);
A.invIr=k=>{if(k==='acoes')closeSheet(()=>A.busca());else if(k==='etf')closeSheet(()=>push('etf'));else dica();};

/* ---------- Início: ordens em aberto ---------- */
function cardAbertas(){const L=S.st.filter(o=>o.s==='open');if(!L.length)return '';const tot=L.reduce((s,o)=>s+o.px*o.q,0);
 return `<div class="crd oab"><p class="s14 lab">${t('Você possui ordens em aberto no valor de')} <b>${v(brl(tot))}</b>, ${t('que serão executadas pela Bolsa de Valores')}</p><div class="ln"></div><button class="kv" data-a="irOrdens"><span>${t('Acessar ordens')}</span>${ic('chevr')}</button></div>`;}

/* ---------- Minha carteira por produto ---------- */
// Aqui entram também as posições vendidas; os totais aplicados somam só o que se tem
const daCart=c=>Object.keys(S.cust).filter(k=>tem(k)&&CLASSE(k)===c),comprado=k=>tem(k)>0;
const CLS={get acoes(){return daCart('acoes');},get fiis(){return daCart('fiis');},get etfs(){return daCart('etfs');},bdrs:[]};
const CLSN={acoes:'Ações',fiis:'Fundos Imobiliários',etfs:'ETFs',bdrs:'BDRs'};
A.meusAtivos=k=>push('meusAtivos',{c:CLS[k]?k:'acoes'});
const resA=k=>{const a=resTot(k),b=resDia(k);return {med:S.cust[k].avg,tot:a.n,totP:a.p,dia:b.n,diaP:b.p};};
const sinalR=(n,c='')=>`<span class="${n<0?'dn':'up'} ${c}"><i class="tri"></i>${v(brl(Math.abs(n)))}</span>`;
V.meusAtivos=p=>{const L=CLS[p.c],ks=Object.keys(CLS);
 const card=k=>{const A_=CLS[k],tot=soma(A_.filter(comprado),valorDe),rt=A_.reduce((s,x)=>s+resA(x).tot,0),rd=A_.reduce((s,x)=>s+resA(x).dia,0);
  return `<div class="mac"><div class="li" style="min-height:40px">${`<span class="logo">${ic('candle')}</span>`}<b style="font-size:16px">${t(CLSN[k])}</b></div><div class="lab" style="margin-top:16px">${t('Total em')} ${t(CLSN[k])}</div><div class="mav">${v(brl(tot))}</div>
  <div style="display:flex;gap:40px;margin-top:12px" class="s14"><span><span class="s12 lab" style="display:block">${t('Resultado total')}</span>${sinalR(rt)}</span><span><span class="s12 lab" style="display:block">${t('Resultado do dia')}</span>${sinalR(rd)}</span></div></div>`;};
 const item=k=>{const a=ATIVOS[k],r=resA(k);return `<div class="mai"><div class="li" style="min-height:40px">${logo(k)}<span class="grow"><b style="font-size:16px">${k}</b><span class="s12 mut">${a.n}${comprado(k)?'':' · '+t('Posição vendida')}</span></span></div>
  ${[['Preço médio',v(brl(r.med))],['Preço atual',v(brl(a.px))],['Resultado diário',sinalR(r.dia,'s12')+` <span class="s12 ${r.dia<0?'dn':'up'}">(${fm(Math.abs(r.diaP))}%)</span>`],['Resultado total',sinalR(r.tot,'s12')+` <span class="s12 ${r.tot<0?'dn':'up'}">(${fm(Math.abs(r.totP))}%)</span>`]].map(([l,x])=>`<div class="kv s14" style="height:28px"><span class="lab">${t(l)}</span><b>${x}</b></div>`).join('')}
  <div class="btns" style="margin-top:12px">${bt('Detalhes','ativo','s sm grow',k)}${bt('Negociar','negociar','p sm grow',k)}</div></div>`;};
 const lista=()=>`<div class="kv s14" style="height:48px;margin-top:8px"><span>${t('Valor aplicado')}</span><b>${v(brl(soma(L.filter(comprado),custo)))}</b></div><div class="ln"></div>
 <div class="kv" style="margin:16px 0"><span class="s12 mut">${L.length} ${t(L.length===1?'ativo':'ativos')}</span><span style="display:flex;gap:12px;align-items:center"><button class="lk" data-a="nd">${t('Ordenar')}${ic('ordenar')}</button>${icb('lista','nd','Ver em lista')}</span></div>
 ${L.length?L.map(item).join(''):`<p class="s14 mut" style="padding:24px 0;text-align:center">${t(p.c==='bdrs'?'Você não possui BDRs':'Você não tem ativos na carteira')}</p>`}`;
 if(p.so)return lista();
 return `${topo(t('Minha carteira'),icb('chat','nd','Conversas'))}<div class="pg sy"><div style="padding:24px 16px 48px">
 <div class="sx bl chips" style="margin-bottom:20px">${ks.map(k=>`<button class="chip big2 ${p.c===k?'on':''}" data-a="maTab" data-v="${k}">${t(CLSN[k])}</button>`).join('')}</div>
 <div class="sx bl mac2" id="macs">${ks.map(card).join('')}</div><div class="dots">${ks.map(k=>`<i class="${p.c===k?'on':''}"></i>`).join('')}</div>
 <div id="mab">${lista()}</div>
 <button class="crd" data-a="nd" style="margin-top:24px"><span class="logo">${ic('like')}</span><span class="grow"><span class="s12 mut" style="display:block">${t('Avalie sua experiência')}</span>${t('Com essa página')}</span>${ic('chevr')}</button></div></div>`;};
// O cartão acompanha o dedo; filtro e marcadores seguem a rolagem e só a lista de baixo é trocada
M.meusAtivos=s=>{const c=$('#macs',s.el),f=$('.chips',s.el),B=$$('.chip',f),P=$$('.dots i',s.el),ks=Object.keys(CLS),i0=ks.indexOf(s.p.c);
 c.scrollLeft=paradas(c)[i0];f.scrollLeft=centro(f,B[i0]);
 pagina(c,i0,i=>{B.forEach((b,j)=>b.classList.toggle('on',i===j));P.forEach((b,j)=>b.classList.toggle('on',i===j));centra(f,B[i]);},
  i=>{if(ks[i]===s.p.c)return;const dir=Math.sign(i-ks.indexOf(s.p.c)),y=$('.pg',s.el),m=$('#mab',s.el);s.p.c=ks[i];
   y.firstElementChild.style.minHeight=y.scrollTop+y.clientHeight+'px';m.innerHTML=V.meusAtivos({c:s.p.c,so:1});
   an(m,[{opacity:0,transform:`translateX(${24*dir}px)`},{opacity:1,transform:'none'}],320);});};
A.maTab=k=>$('#macs',stack.at(-1).el).ir(Object.keys(CLS).indexOf(k));

/* ---------- Minhas listas ---------- */
const LISTN={fav:'Minhas ações',up:'Maiores altas',down:'Maiores baixas'};
A.listas=()=>push('listas');
V.listas=()=>`${topo(t('Minhas listas'))}<div class="pg sy"><div style="padding:24px 16px 48px"><div class="s14 lab" style="margin-bottom:12px">${t('Selecionar lista')}</div>
 <div class="kv" style="margin-bottom:16px"><button class="chip sel" data-a="listaSel">${t(LISTN[S.lista])}${ic('chevd')}</button>${icb('dots','nd','Mais opções')}</div>
 ${LISTAS[S.lista].map(k=>lm(k,'cota')).join('')}
 <button class="crd" data-a="busca" style="margin-top:24px"><span class="logo">${ic('plus')}</span><span class="grow">${t('Adicionar ativos')}</span>${ic('chevr')}</button></div></div>`;
A.listaSel=()=>sheet(`<h3>${t('Selecionar lista')}</h3><div style="margin-top:8px">${Object.keys(LISTN).map(k=>`<button class="kv row" style="width:100%;height:56px" data-a="listaPoe" data-v="${k}" role="radio" aria-checked="${S.lista===k}"><span>${t(LISTN[k])}</span><span class="cb" style="border-radius:50%">${CHK}</span></button>`).join('<div class="ln"></div>')}</div>`);
A.listaPoe=k=>{S.lista=k;closeSheet();atualiza(stack.at(-1));};

/* ---------- ETFs: busca, temas e detalhe ---------- */
const TEMAS={div:{n:'Pagadoras de Dividendos de Alta Renda',d:'Empresas que pagam dividendos relativamente altos',img:'etf_div',tg:'Popular',lg:['itub','bbas','bbse'],x:'Esses fundos (ETFs) reúnem empresas que pagam dividendos relativamente altos, com foco em renda recorrente.',L:['DIVO11','NDIV11','BOVA11']},
 ia:{n:'Inteligência Artificial',d:'Desenvolvem ou utilizam IA para inovação',img:'etf_ia',tg:'Em alta',lg:['lg_xp','lg_nvda','lg_xp'],x:'Esses fundos (ETFs) reúnem empresas que desenvolvem ou utilizam inteligência artificial para inovar.',L:['NASD11','TECK11']},
 tec:{n:'Tecnologia Disruptiva',d:'Inovações tecnológicas que transformam mercados',img:'etf_tec',tg:'Cripto',lg:['lg_eth','lg_xrp','btc'],x:'Esses fundos (ETFs) permitem investir no mercado de criptomoedas de forma mais acessível e segura, sem precisar comprar os ativos diretamente.',L:['HODL11','HASH11','BITH11']}};
const temaC=k=>{const m=TEMAS[k];return `<button class="tema" data-a="etfTema" data-v="${k}" style="background-image:linear-gradient(90deg,#1B1966 30%,rgba(27,25,102,.2) 75%),url(${IMG[m.img]})"><span class="tg2">${t(m.tg)}</span><b>${t(m.n)}</b><span class="s14 lab">${t(m.d)}</span><span class="lgs">${m.lg.map(l=>`<i style="background-image:url(${IMG[l]})"></i>`).join('')}</span></button>`;};
const ETFL=()=>Object.keys(ATIVOS).filter(k=>ATIVOS[k].etf||k==='BOVA11');
A.etf=()=>push('etf');
V.etf=p=>{const q=(p.q||'').trim().toUpperCase(),L=ETFL().filter(k=>(k+ATIVOS[k].n).toUpperCase().includes(q));
 return `${topo(t('Pesquisar ativo'))}<div class="pg"><div style="padding:24px 16px 0"><label class="fld" data-a="foca"><input placeholder="${t('Pesquisar ETFs')}" value="${p.q||''}" aria-label="${t('Pesquisar ETFs')}" inputmode="none" autocomplete="off" spellcheck="false"><button data-a="limpa" aria-label="${t('Apagar')}" style="width:32px;height:40px;display:grid;place-items:center;color:#fff">${ic('close')}</button></label></div>
 <div class="sy" style="position:absolute;inset:64px 0 0"><div style="padding:0 16px 300px" id="ach">${q?(L.length?`<div class="s12 mut" style="margin:16px 0 4px">${L.length} ${t(L.length>1?'ETFs encontrados':'ETF encontrado')}</div>`+L.map(k=>lm(k,'buscaItem')).join(''):`<div style="padding:32px 0;text-align:center"><b>${t('Nenhum ativo encontrado')}</b><p class="s14 mut">${t('Confira o código e tente de novo.')}</p></div>`)
 :`<div class="kv" style="margin:32px 0 16px;align-items:flex-start"><span><h3>${t('ETFs temáticos')}</h3><span class="s14 mut">${t('Temas organizados para você')}</span></span><button class="lk" data-a="etfTemas">${t('Mostrar mais')}${ic('seta2')}</button></div><div style="display:grid;gap:16px">${Object.keys(TEMAS).map(temaC).join('')}</div>`}</div></div></div>`;};
M.etf=s=>{const i=$('input',s.el);i.oninput=()=>{s.p.q=i.value;const y=$('.sy',s.el);y.firstElementChild.outerHTML=$('#ach',cria('etf',s.p).el).outerHTML;y.scrollTop=0;};};
const LCAR=[['Maiores Dividend Yield','Aumentou mais em termos de preço',['DIVO11','NDIV11','BOVA11']],['Renda extra com FIIs','Supere o desempenho do IFIX',['KNRI11','HGLH11','MXRF11']],['Global com ETFs','Acessível de investir no mercado global',['ACWI11','BIEI39','BSHV39']]];
A.etfTemas=()=>{padOff();push('etfTemas');};
V.etfTemas=()=>`<div class="top">${icb('back','back','Voltar')}</div><div class="pg sy"><div style="padding:8px 16px 48px"><div style="font-size:24px;line-height:32px;font-weight:500">${t('ETFs temáticos')}</div><p class="s14 mut" style="margin:4px 0 24px">${t('Temas organizados para você')}</p>
 <div class="sx bl lcar" id="lcar">${LCAR.map(([a,b,L])=>`<div class="lc"><button class="kv" data-a="nd" style="width:100%;text-align:left;align-items:flex-start"><span><b style="font-size:16px;display:block">${t(a)}</b><span class="s12 lab">${t(b)}</span></span>${ic('chevr')}</button><div class="lci">${L.map(k=>`<button class="li" data-a="cota" data-v="${k}">${logo(k)}<span class="grow"><b>${k}</b><span class="s12 mut">${ATIVOS[k].n}</span></span>${ic('chevr')}</button>`).join('')}</div></div>`).join('')}</div>
 <div class="dots">${LCAR.map((x,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>
 <h3 style="margin:32px 0 16px">${t('Temas organizados para você')}</h3><div style="display:grid;gap:16px">${Object.keys(TEMAS).map(temaC).join('')}</div></div></div>`;
M.etfTemas=s=>pagina($('#lcar',s.el),0,i=>$$('.dots i',s.el).forEach((x,j)=>x.classList.toggle('on',i===j)));
A.etfTema=k=>{padOff();push('etfTema',{k},'y');};
V.etfTema=p=>{const m=TEMAS[p.k];return `<div class="etfh" style="background-image:url(${IMG.etf_hero&&p.k==='div'?IMG.etf_hero:IMG[m.img]})"></div><div class="top">${icb('close','back','Fechar','k')}<span class="grow"></span>${icb('chat','nd','Conversas','k')}</div>
 <div class="sy" style="position:absolute;inset:0"><div><div style="height:248px"></div><div class="etfc"><div style="font-size:24px;line-height:32px;font-weight:500">${t(m.n)}</div><p class="s14 lab" style="margin:12px 0 24px">${t(m.x)}</p>
 ${m.L.map(k=>`<button class="li" data-a="buscaItem" data-v="${k}" style="min-height:56px">${logo(k)}<span class="grow"><b>${k}</b><span class="s12 mut" style="text-transform:uppercase">${ATIVOS[k].n}</span></span></button>`).join('')}</div></div></div>`;};

/* ---------- Ordens de Renda Fixa ---------- */
const STRF={open:['b','Aberta'],exec:['g','Executada'],canc:['r','Cancelada']};
const tagRF=o=>`<span class="tag ${STRF[o.s][0]}" style="height:20px;line-height:20px"><u></u>${t(STRF[o.s][1])}</span><span class="tag g" style="height:20px;line-height:20px">${t('Aplicação')}</span>`;
const ordRF=o=>`<button class="ord" data-a="rfDet" data-v="${o.id}"><span class="kv"><span class="s12 mut">${o.h}</span><span style="display:flex;gap:8px">${tagRF(o)}</span></span><span style="display:flex;gap:12px;align-items:center;margin-top:8px"><span class="logo">${ic('ex_shield')}</span><span class="grow"><b class="ell" style="display:block;font-size:16px;line-height:24px">${o.n}</b><span class="s14 mut">${t('Qtd.')} ${o.q}</span></span><b>${v(brl(o.val))}</b></span></button>`;
function listaRF(){const q=(S.oq||'').toUpperCase(),L=S.rf.filter(o=>!q||o.n.toUpperCase().includes(q)),a=L.filter(o=>o.s==='open'),b=L.filter(o=>o.s!=='open');
 return `<div class="mut s14" style="margin:16px 0">${L.length} ${t(L.length===1?'ordem encontrada':'ordens encontradas')}</div>${a.length?`<div class="bandt">${t('Em aberto')}</div>${a.map(ordRF).join('')}`:''}${b.length?`<div class="bandt">${t('Hoje, 25/04/25')}</div>${b.map(ordRF).join('')}`:''}`;}
const erroPg=(h,a)=>`<div class="empty"><span class="logo er">${ic('erroC')}</span><h3>${t(h)}</h3><p class="mut">${t('Parece que houve um problema ao carregar as suas ordens. Vamos tentar de novo?')}</p><div style="display:flex;margin-top:32px">${bt('Tentar novamente',a)}</div></div>`;
function ordensRF(){if(S.err.lista)return erroPg('Ops, algo que não saiu como esperado!','rfDeNovo');
 if(!S.rf.length)return vazio('Você não possui ordens de Renda Fixa','Suas ordens serão exibidas aqui - explore os nossos produtos e comece a investir.',bt('Explorar investimentos','nav','p','explorar'));
 return `<label class="fld" style="margin-top:16px"><input data-q placeholder="${t('Buscar ativo')}" value="${S.oq}" aria-label="${t('Buscar ativo')}" autocomplete="off" spellcheck="false">${ic('search')}</label><div id="olist">${listaRF()}</div>`;}
A.rfDeNovo=(x,b)=>gira(b,800,()=>{S.err.lista=0;raiz().up();});
A.simErros=(x,b)=>{S.erros=!S.erros;S.err=S.erros?{lista:1,det:1,canc:1,col:1}:{};b.setAttribute('aria-checked',S.erros);tudo();};
A.rfDet=id=>push('rfDet',{id});
const rfO=id=>S.rf.find(o=>o.id===id);
V.rfDet=p=>{const o=rfO(p.id),ab=o.s==='open';
 if(S.err.det)return `<div class="bn er"></div><div class="top">${icb('close','back','Fechar','k')}<span class="grow"></span>${icb('chat','nd','Conversas','k')}</div><span class="big" style="background:#5C1414">${ic('erroC','',32)}</span><div style="position:absolute;inset:236px 16px 0"><div style="font-size:20px;line-height:28px;font-weight:500">${t('Ops, a página de detalhes de uma ordem não carregou!')}</div><p class="s14 lab" style="margin-top:8px">${t('Parece que houve um problema ao carregar as suas ordens. Vamos tentar de novo?')}</p></div><div class="ft">${bt('Tentar novamente','rfDetNovo')}</div>`;
 const lin=(a,b,ln)=>`<div class="odr"><span>${t(a)}</span><b>${b}</b></div>${ln?'<div class="ln"></div>':''}`;
 return `<div class="sy od"><div class="bn"></div><span class="big odl"><span class="logo" style="background:var(--card)">${ic('ex_shield','',28)}</span></span>
 <div class="odc"><div class="odn">${o.n}</div><div class="odv">${v(brl(o.val))}</div><div class="odd">${ic('cal')}<span>${dataEN('09:43:27')}</span></div><div class="odt">${tagRF(o)}</div>
 ${[['Data',o.data],['Taxa',t(o.taxa)],['Vencimento',o.venc],['Quantidade enviada',o.q],['Valor do investimento',v(brl(o.val))]].map((x,i,L)=>lin(x[0],x[1],!ab&&i<L.length-1)).join('')}</div><div style="height:${ab?140:40}px"></div></div>
 <div class="top odh">${icb('close','back','Fechar','k')}<b>${t('Detalhes da ordem')}</b></div>
 ${ab?`<div class="ft">${bt('Cancelar ordem','rfCanc','p',o.id)}</div>`:''}`;};
A.rfDetNovo=(x,b)=>gira(b,800,()=>{S.err.det=0;atualiza(stack.at(-1));});
// Assinatura eletrônica: cada tecla vale por dois dígitos; oito toques confirmam
let ASS=null;
A.rfCanc=id=>{ASS={id,n:0,ver:false};sheet(`<div class="ass"><span class="cad">${ic('cadeado')}</span><b style="font-size:16px">${t('Assinatura eletrônica')}</b><span class="s14 lab">${t('Digite sua senha')}</span>
 <div class="pin" role="status"><span class="pts">${'<i></i>'.repeat(8)}</span><button class="vr" data-a="assVer" aria-label="${t('Mostrar senha')}" aria-pressed="false">${ic('eyeoff')}</button></div>
 <div class="kp">${['0 ou 4','1 ou 5','2 ou 6','3 ou 8','7 ou 9'].map(k=>`<button data-a="assTecla" data-v="${k}">${t(k)}</button>`).join('')}<button data-a="assTecla" data-v="<" aria-label="${t('Apagar')}">${ic('apaga')}</button></div>
 <button class="lk" data-a="nd" style="margin:24px auto 0">${t('Esqueci minha assinatura eletrônica')}${ic('seta2')}</button></div>`);};
const pinta=()=>$$('#layer .pts i').forEach((x,i)=>x.classList.toggle('on',i<ASS.n));
A.assVer=(x,b)=>{ASS.ver=!ASS.ver;b.setAttribute('aria-pressed',ASS.ver);b.innerHTML=ic(ASS.ver?'eye':'eyeoff');};
A.assTecla=k=>{if(!ASS||ASS.n>=8)return;ASS.n=k==='<'?Math.max(0,ASS.n-1):ASS.n+1;pinta();if(ASS.n<8)return;
 trancar(900);$('#layer .pin').classList.add('ld');later(()=>{$('#layer .pin')?.classList.remove('ld');
  if(S.err.canc){S.err.canc=0;ASS.n=0;pinta();toast(t('Ocorreu um erro ao cancelar a ordem. Tente novamente.'),{err:1,bottom:24});return;}
  const o=rfO(ASS.id);o.s='canc';ASS=null;closeSheet(()=>{const s=stack.at(-1);if(s.n==='rfDet')atualiza(s);toast(t('Ordem de WDOF26 cancelada.').replace('WDOF26',o.n),{bottom:24});});},850);};

/* ---------- Ordens em tabela ---------- */
const COLS={st:['status','lado','tipo','qenv','qexe','penv','valid','vtot','data','pmed','plim','pdisp','plimg','pdispg','vest'],dt:['status','lado','patual','pmedio','penv','atual','tipo','qenv','qexe','valid','vtot','data','plim','pdisp','plimg','pdispg','vest']};
const COLDEF={st:COLS.st.slice(0,9),dt:COLS.dt.slice(0,6)};
const COLN={status:'Status',lado:'Lado',tipo:'Tipo de ordem',qenv:'Quantidade enviada',qexe:'Quantidade executada',penv:'Preço enviado',valid:'Validade',vtot:'Valor total executado',data:'Data da ordem',pmed:'Preço médio executado',plim:'Preço limite',pdisp:'Preço disparo',plimg:'Preço limite gain',pdispg:'Preço disparo gain',vest:'Valor estimado',patual:'Preço atual',pmedio:'Preço médio',atual:'Atualizado em'};
const COLH={tipo:'Tipo',qenv:'Qtd. env.',qexe:'Qtd. ex.',vtot:'Valor total',data:'Data',pmed:'Preço médio exec.',plimg:'Limite gain',pdispg:'Disparo gain'};
const colsDe=m=>S.cols[m]||COLDEF[m];
const STC={open:['b','Aberta'],exec:['g','Exec.'],canc:['r','Cancel.']};
const cel=(o,k)=>{const dt=/^W/.test(o.t),ex=o.s==='exec',f=x=>v(dt?fm(x):brl(x)),dia=LANG==='en'?'04/25/25':'25/04/25',tot=o.px*o.q*(dt?TKS[o.t].mul:1);
 switch(k){case 'status':return `<span class="tag sg ${STC[o.s][0]}"><u></u>${t(STC[o.s][1])}</span>`;
  case 'lado':return `<span class="tag ${o.side==='C'?'g':'r'} ${dt?'':'sq'}">${dt?o.q:''}${LANG==='en'?(o.side==='C'?'B':'S'):o.side}</span>`;
  case 'tipo':return ex?'-':t('Limitada');case 'qenv':return o.q;case 'qexe':return ex?(o.f||o.q):(o.f||0);
  case 'penv':return o.mkt?t('A mercado'):f(o.px);case 'valid':return o.s==='open'?dia:'-';case 'vtot':return ex?v(brl(tot)):'-';
  case 'data':return dia+'<br>'+(o.h||'17:59:32');case 'pmed':return ex?f(o.px):'-';case 'plim':return ex?'-':f(o.px);
  case 'vest':return v(brl(tot));case 'patual':return f(dt?S.pxs[o.t]:ATIVOS[o.t].px);case 'pmedio':return f(o.px);case 'atual':return t('Hoje')+' - '+(o.h||'17:59:32');default:return '-';}};
const tabelaOrdens=L=>{const m=S.mode,C=colsDe(m);if(!L.length)return '';
 const cab=k=>t(m==='dt'&&k==='lado'?'Qtd. / Lado':m==='st'&&k==='penv'?'Preço env.':COLH[k]||COLN[k]);
 return `<div class="tb"><div class="tbf"><div class="tr th"><span class="tc">${t('Ativo')}</span></div>${L.map(o=>`<button class="tr" data-a="ordem" data-v="${o.id}"><span class="tc f">${logo(o.t)}<b>${o.t}</b></span></button>`).join('')}</div>
 <div class="tbs sx"><div class="tbg" style="grid-template-columns:repeat(${C.length-1},minmax(96px,max-content)) minmax(max-content,1fr)"><div class="tr th">${C.map(k=>`<span class="tc">${cab(k)}</span>`).join('')}</div>
 ${L.map(o=>`<button class="tr" data-a="ordem" data-v="${o.id}" tabindex="-1">${C.map(k=>`<span class="tc">${cel(o,k)}</span>`).join('')}</button>`).join('')}</div></div></div>`;};
A.oVis=()=>{const m=S.mode;S.ovis[m]=S.ovis[m]==='tabela'?'lista':'tabela';raiz().up();};
A.oCols=()=>push('colunas',{m:S.mode});

/* ---------- Personalizar colunas ---------- */
const mudou=p=>p.sel.join()!==colsDe(p.m).join();
V.colunas=p=>{p.sel??=[...colsDe(p.m)];const cat=COLS[p.m],disp=cat.filter(k=>!p.sel.includes(k)),cheio=p.sel.length>=9;
 return `<div class="top">${icb('close','colFecha','Fechar','k')}<b class="g">${t('Personalizar colunas')}</b></div><div class="pg sy"><div style="padding:24px 16px 200px">
 <p class="s14 mut">${t('Escolha as informações que deseja ver nas colunas da tabela. Arraste para ordenar conforme sua preferência.')}</p>
 <div style="margin-top:32px;line-height:24px">${t('Informações selecionadas')} (${p.sel.length}${p.m==='st'?` ${t('de')} ${cat.length}`:''})</div><p class="s12 mut" style="margin-bottom:8px">${t('Ativo fica fixo na primeira coluna')}</p>
 <div id="csel">${p.sel.map(k=>`<div class="cr"><button class="crb" data-a="colTira" data-v="${k}" aria-label="${t('Remover')} ${t(COLN[k])}">${ic('menosC')}<span>${t(COLN[k])}</span></button><span class="hdl" data-drag="col" aria-label="${t('Arrastar')} ${t(COLN[k])}">${ic('arrasta')}</span></div>`).join('')}</div>
 <div style="margin:24px 0 8px;line-height:24px">${t('Informações disponíveis')}</div>
 ${disp.map(k=>`<div class="cr ${cheio?'off':''}"><button class="crb" data-a="colPoe" data-v="${k}" aria-label="${t('Incluir')} ${t(COLN[k])}">${ic('maisC')}<span>${t(COLN[k])}</span></button></div>`).join('')}</div></div>
 <div class="ft col">${bt('Restaurar configurações','colReset','s')}${bt('Salvar','colSalva','p','',`aria-disabled="${!mudou(p)}"`)}</div>`;};
const cs=()=>stack.at(-1);
A.colTira=k=>{const s=cs();if(s.p.sel.length<=2){toast(t('Selecione ao menos duas colunas para exibir.'),{err:1,bottom:180});return;}s.p.sel=s.p.sel.filter(x=>x!==k);atualiza(s);};
A.colPoe=k=>{const s=cs();if(s.p.sel.length>=9){toast(t('Selecione até 9 colunas para exibir.'),{err:1,bottom:180});return;}s.p.sel.push(k);atualiza(s);};
A.colReset=()=>{const s=cs();s.p.sel=[...COLDEF[s.p.m]];atualiza(s);};
A.colSalva=(x,b)=>gira(b,900,()=>{const s=cs();if(S.err.col){S.err.col=0;atualiza(s);toast(t('Ocorreu um erro ao salvar as colunas. Tente novamente.'),{err:1,bottom:180});return;}
 S.cols[s.p.m]=[...s.p.sel];atualiza(s);toast(t('Alterações salvas.'),{bottom:180});if(b.dataset.sai)later(()=>pop(),300);});
A.colFecha=()=>{const s=cs();if(!mudou(s.p))return pop();sheet(`<h3>${t('Deseja salvar as alterações?')}</h3><p class="s14 mut" style="margin:4px 0 24px">${t('As novas alterações realizadas nessa página ainda não foram salvas.')}</p><div style="display:flex;gap:12px">${bt('Cancelar','colDescarta','s')}${bt('Salvar','colSalvaSai')}</div>`);};
A.colDescarta=()=>closeSheet(()=>pop());
A.colSalvaSai=(x,b)=>gira(b,900,()=>{const s=cs();if(S.err.col){S.err.col=0;closeSheet(()=>toast(t('Ocorreu um erro ao salvar as colunas. Tente novamente.'),{err:1,bottom:180}));return;}S.cols[s.p.m]=[...s.p.sel];closeSheet(()=>{pop();later(()=>toast(t('Alterações salvas.'),{bottom:112}),200);});});
// Arrastar pelo puxador reordena as informações selecionadas
DRAG.col={ax:'y',start:g=>{const r=g.closest('.cr'),L=[...r.parentElement.children],i=L.indexOf(r);r.classList.add('drg');return {r,L,i,c:i,h:r.offsetHeight};},
 move:(x,y,s)=>{s.r.style.transform=`translateY(${y}px)`;const n=Math.max(0,Math.min(s.L.length-1,Math.round(s.i+y/s.h)));if(n===s.c)return;s.c=n;
  s.L.forEach((e,j)=>{if(e===s.r)return;const o=s.i<n&&j>s.i&&j<=n?-s.h:s.i>n&&j<s.i&&j>=n?s.h:0;e.style.transform=o?`translateY(${o}px)`:'';});},
 end:(a,b,s)=>{const p=cs().p,k=p.sel.splice(s.i,1)[0];p.sel.splice(s.c,0,k);atualiza(cs());}};

/* ---------- Motion ---------- */
// Troca de ativo nas boletas (Day Trade e Swing Trade): a pílula branca migra para a aba escolhida
// (posição, largura e cor) e o conteúdo entra 12 px pelo lado do ativo, em cascata curta.
// Personalidade Corporate: 360 ms, cubic-bezier(.2,0,0,1), sem overshoot.
const EZ='cubic-bezier(.2,0,0,1)';
const abaKey=e=>e.dataset.v||$('[data-v]',e)?.dataset.v;
function abaFoto(s){const a=$('.abas',s.el);if(!a)return null;const r={};$$('.tab,.abi',a).forEach(e=>{const b=e.getBoundingClientRect();r[abaKey(e)]={x:b.left,w:b.width,bg:getComputedStyle(e).backgroundColor};});const p=$('.top [data-a=busca]',s.el);return {r,sl:a.scrollLeft,px:p?p.getBoundingClientRect().left:null};}
function abaAnima(s,f,dir){if(!f||RM)return;const a=$('.abas',s.el);if(!a)return;a.scrollLeft=f.sl;abaVisivel(a);
 $$('.tab,.abi',a).forEach(e=>{const o=f.r[abaKey(e)],b=e.getBoundingClientRect(),cs=getComputedStyle(e);
  if(!o){e.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],{duration:300,easing:EZ});return;}
  const dx=(o.x-b.left)/K,w0=o.w/K,w1=b.width/K;if(Math.abs(dx)<.5&&Math.abs(w0-w1)<.5)return;
  e.animate([{transform:`translateX(${dx}px)`,width:w0+'px',backgroundColor:o.bg},{transform:'none',width:w1+'px',backgroundColor:cs.backgroundColor}],{duration:360,easing:EZ});
  if(e.classList.contains('tab')&&w1>w0+1){e.style.overflow='hidden';e.animate([{color:'rgba(22,20,91,0)'},{color:'rgba(22,20,91,0)',offset:.3},{color:cs.color}],{duration:360,easing:'ease-out'}).onfinish=()=>{e.style.overflow='';};}});
 const p=$('.top [data-a=busca]',s.el);if(p&&f.px!=null){const dx=(f.px-p.getBoundingClientRect().left)/K;if(Math.abs(dx)>.5)p.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:360,easing:EZ});}
 const ent=(el,i,d=12,ms=320)=>el&&el.animate([{opacity:0,transform:`translateX(${d*dir}px)`},{opacity:1,transform:'none'}],{duration:ms,delay:i*35,easing:EZ,fill:'backwards'});
 if(s.n==='dtk'){ent($('canvas',s.el),0,20,420);ent($('.ohlc',s.el),1);ent($('.pils',s.el),2);ent($('.met',s.el),2);}
 else [...($('.pg>div',s.el)?.children||[])].slice(1).forEach((el,i)=>ent(el,Math.min(i,5)));}

// Contorno do toggle Swing trade / Day trade, no modelo do Figma (IF - App Clear, seção 612:501891):
//  ST 1 (612:502189) > ST 2 (612:502271) > ST 3 (612:502230) e DT 1 (612:501892) > DT 2 (612:501991) > DT 3 (612:502090).
// O traço de 1 px nasce com o conteúdo (300 ms), o gradiente cinza, escuro, azul e transparente varre o toggle
// em 2 s lineares interpolando a matriz do Figma (t = a·u + b·v + c) e some com a mola Gentle.
const TGT={mola:1022,espera:400,entra:300,varre:2000};
const TGM={st:[[-1.99,-.197,2.089],[2,0,-1]],dt:[[-1.83,-.181,1.091],[1.83,0,0]]};
const GENTLE=()=>getComputedStyle(document.documentElement).getPropertyValue('--gentle').trim()||'ease-out';
const svgTG=()=>'<svg class="tgc" width="199" height="32" viewBox="0 0 199 32" aria-hidden="true"><defs><linearGradient id="tgg" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#CACACA"/><stop offset=".375" stop-color="#131A20"/><stop offset=".644" stop-color="#66B5FF"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect x=".5" y=".5" width="198" height="31" rx="15.5" fill="none" stroke="url(#tgg)"/></svg>';
function contorno(el,m){const e=$('.tgc',el);if(!e||RM)return;contorno.para(el);const k=contorno.k,g=$('linearGradient',e),[M0,M1]=TGM[m];
 const pinta=s=>{const [a,b,c]=M0.map((x,i)=>x+(M1[i]-x)*s),gx=a/199,gy=b/32,q=gx*gx+gy*gy||1e-9;
  [['x1',-c*gx],['y1',-c*gy],['x2',(1-c)*gx],['y2',(1-c)*gy]].forEach(([n,x])=>g.setAttribute(n,(x/q).toFixed(2)));g.children[1].setAttribute('offset',(.375+.01*s).toFixed(4));};
 pinta(0);const t0=performance.now()+TGT.entra;e.animate([{opacity:0},{opacity:1}],{duration:TGT.entra,easing:'cubic-bezier(.42,0,.58,1)',fill:'forwards'});
 const fr=n=>{if(k!==contorno.k||!e.isConnected)return;const s=Math.min(1,Math.max(0,(n-t0)/TGT.varre));pinta(s);if(s<1){requestAnimationFrame(fr);return;}
  e.animate([{opacity:1},{opacity:0}],{duration:TGT.mola,easing:GENTLE(),fill:'forwards'}).onfinish=()=>{if(k===contorno.k)contorno.para(el);};};
 requestAnimationFrame(fr);}
contorno.k=0;
contorno.para=el=>{contorno.k++;$('.tgc',el)?.getAnimations().forEach(x=>x.cancel());};
