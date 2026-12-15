/* Explorar no modo Day Trade (Figma 641:507105): monitor do mercado, salas ao vivo, calendário, notícias e aulas */
// Variação do dia das ações que só aparecem no mapa; as que têm página no app usam a mesma variação de lá
const MAPV={CSAN3:2.84,PETR3:.41,ABEV3:3.29,B3SA3:-1.12,MGLU3:2.62,LREN3:2.47,WEGE3:2.55,RENT3:1.98,GGBR3:2.40,BRFS3:.86,CYRE3:1.36,AZZA3:-.74,CVCB3:3.05,MRVE3:.92,CEAB3:1.71,SBFG3:.48,PETZ3:-.38,GRND3:.26,
 TOTS3:1.24,LWSA3:-2.31,CASH3:.88,POSI3:-.57,INTB3:1.92,BMOB3:2.15,MLAS3:-1.08,NGRD3:.35,COGN3:2.08,ANIM3:1.47,SEER3:-.62,CSED3:.54,VTRU3:.19,MRFG3:.64,BEEF3:-1.26,MDIA3:1.15,SMTO3:-.33,CAML3:.47,SLCE3:1.58,RAIZ4:-2.04};
// Cada linha traz a ação e o peso dela na largura; as alturas são 91, 91 e 37 px. A primeira aba é a do Figma
const SETOR={petro:['Petróleo','CSAN3 83 PETR3 72 VALE3 72 ITUB4 72','ABEV3 100 B3SA3 78 MGLU3 61 LREN3 61','WEGE3 100 RENT3 78 GGBR3 52 BRFS3 69'],
 ciclico:['C. Cíclico','CVCB3 96 MGLU3 82 LREN3 61 VIVA3 61','RENT3 78 CEAB3 78 CYRE3 72 MRVE3 72','AZZA3 78 SBFG3 78 PETZ3 72 GRND3 72'],
 tec:['Tecnologia','LWSA3 112 BMOB3 102 INTB3 89','TOTS3 128 MLAS3 96 CASH3 79','POSI3 170 NGRD3 137'],
 edu:['Educação','COGN3 178 ANIM3 129','YDUQ3 160 SEER3 147','CSED3 170 VTRU3 137'],
 ali:['Alimentos','ABEV3 96 RAIZ4 82 SLCE3 61 BEEF3 61','MDIA3 112 BRFS3 102 MRFG3 89','CAML3 107 SMTO3 102 JBSS32 94']};
const mapVar=k=>ATIVOS[k]?.ch??MAPV[k];
// A cor vai do tom escuro ao vivo conforme o tamanho da variação
const mistura=(a,b,k)=>'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*k)).join(',')+')';
const mapCor=n=>n<0?mistura([64,15,15],[158,44,68],Math.min(1,-n/2.4)):mistura([2,49,29],[11,132,76],Math.min(1,n/3));
const mapTx=n=>`<i class="tri ${n<0?'d':''}"></i>${fm(Math.abs(n))}%`;
const mapH=()=>SETOR[S.mp].slice(1).map((r,i)=>{const L=r.split(' ');return `<div class="mpr ${i===2?'b':''}">${L.filter((x,j)=>j%2===0).map((k,j)=>{const n=mapVar(k);return `<button class="mpt" data-a="${ATIVOS[k]?'cota':'nd'}" data-v="${k}" style="flex-grow:${L[j*2+1]};background-color:${mapCor(n)}" ${i===2?`aria-label="${k} ${n<0?'-':''}${fm(Math.abs(n))}%"`:''}><i class="cal"></i><b>${k}</b>${i===2?'':`<span>${mapTx(n)}</span>`}</button>`;}).join('')}</div>`;}).join('');
const secao=(n,x='',sub='')=>`<div class="ttl xd"><span><h3>${t(n)}</h3>${sub?`<p class="s14 mut">${t(sub)}</p>`:''}</span>${x?'':`<button class="lk" data-a="nd" aria-label="${t('Mostrar mais')}: ${t(n)}">${t('Mostrar mais')}<span style="color:var(--pri)">${ic('setad')}</span></button>`}</div>`;
// [bandeira, evento, hora, importância, variação]
const AGENDA=[['br','Taxa de Inflação Anual (YOY)','09:00',2,1.45],['br','Taxa de Inflação Mensal (MOM)','09:00',2,-.12],['br','Balança Comercial de Bens prel.','15:00',2,-1.08],['us','Medidas de Pedidos de Subsídio de Desemprego de 4 Semanas','10:30',2,-.64],['us','Pedidos de Subsídio de Desemprego','10:30',2,-1.45],['us','Balança Comercial de Bens prel.','10:30',2,-.87]];
const NOTI=[['Money Times','Há 1 hora','Motiva (MOTV3) trilha caminho em carteira recomendada do BTG e substitui RD Saúde (RADL3)','dt_n1','YDUQ3'],['Infomoney','Há 2 horas','Real dispara em 2026 e tem a segunda maior valorização do mundo frente ao dólar','dt_n2','JBSS32'],['Infomoney','Há 2 horas','Petrobras (PETR4) tem sua governança e governo respeita a governança da companhia, afirma Silveira','an1','PETR4']];
const AULAS=[['dt_a1','O que é MACD','Utilizando MACD na operação'],['dt_a2','Imposto de Renda Day Trade','O guia completo de imposto de renda'],['dt_a3','O que é Day Trade','Estratégia para iniciantes']];
const bandeira=p=>logo(p==='br'?'WINZ26':'WDOF26');
function explorarDT(){
 return `<div style="margin-top:-8px">${secao('Monitor do mercado')}</div><div class="sx bl mpc" style="margin-top:16px">${Object.keys(SETOR).map(k=>`<button class="chip ${S.mp===k?'on':''}" data-a="mapa" data-v="${k}" aria-pressed="${S.mp===k}">${t(SETOR[k][0])}</button>`).join('')}</div>
 <div class="mpg">${mapH()}</div>
 ${secao('Salas ao vivo',1,'Nossas transmissões de segunda a sexta-feira')}
 <div class="viv" style="background-image:url(${IMG.dt_live})"><span class="tg2">${t('Ao vivo')}</span><button data-a="nd" aria-label="${t('Reproduzir')}">${ic('play')}</button><button data-a="nd" aria-label="${t('Ativar som')}">${ic('mudo')}</button></div>
 ${secao('Calendário Econômico')}<div class="agd">${AGENDA.map(([p,n,h,e,x])=>`<button data-a="nd">${bandeira(p)}<span class="grow"><b class="ell">${t(n)}</b><span class="agh s14 mut">${h}<i></i><span class="est" role="img" aria-label="${t('Importância')}: ${e} ${t('de')} 3">${[1,2,3].map(j=>`<u class="${j<=e?'on':''}">${ic('estrela')}</u>`).join('')}</span></span></span><b class="${x<0?'dn':'up'}"><i class="tri"></i>${fm(Math.abs(x))} %</b></button>`).join('')}</div>
 ${secao('Notícias em destaque')}<button class="nth" data-a="nd" style="background-image:url(${IMG.dt_hero})"><b>${t('Brent de volta aos US$ 100: Petróleo dispara 9% com ataque a navios-tanque e ameaças do Irã')}</b></button>
 ${NOTI.map(([f,h,n,i,k])=>`<article class="ntc"><button class="ntb" data-a="nd"><span class="grow"><span class="s12 mut">${f} • ${t(h)}</span><span class="ntt">${t(n)}</span></span><i style="background-image:url(${IMG[i]})"></i></button><button class="ntk abi" data-a="cota" data-v="${k}">${logo(k)}<span>${k}</span><b>${pct(ATIVOS[k].ch)}</b></button></article>`).join('')}
 ${secao('Aprenda mais na Clear')}<div class="sx bl">${AULAS.map(([i,a,b])=>`<button class="pic" data-a="nd" style="height:248px;background-image:url(${IMG[i]})"><span style="text-align:left"><b style="display:block">${t(a)}</b><span class="s12 lab" style="display:block;margin-top:8px">${t(b)}</span></span></button>`).join('')}</div>`;}
A.mapa=k=>{const K_=Object.keys(SETOR),s=Math.sign(K_.indexOf(k)-K_.indexOf(S.mp));if(!s)return;S.mp=k;const e=raiz().el,c=$('.mpc',e),g=$('.mpg',e);$$('.chip',c).forEach(b=>{const o=b.dataset.v===k;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);});centra(c,$('.chip.on',c));g.innerHTML=mapH();proxC=performance.now()+700;
 $$('.mpt',g).forEach((x,i)=>an(x,[{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],240,{delay:i*16}));};
/* Mapa de calor ao vivo. Uma ação por vez recebe cotação nova, sorteada entre as que esperam há mais tempo, como negócios saindo no pregão:
   - a variação cresceu: o bloco esquenta, com um brilho da própria cor que sobe da base e se apaga devagar
   - a variação perdeu força: o bloco esfria, escurecendo de leve
   - o número troca no sentido do preço e a cor de fundo caminha até o novo tom
   São no máximo 4 blocos em movimento (um terço do mapa), só transform e opacity. Com movimento reduzido, só o valor muda. */
const MAPB={...MAPV},visto={};let proxC=0;
const umDe=L=>L[Math.floor(Math.random()*L.length)];
function negocio(k){ // próximo preço: um passo pequeno, com leve volta para a abertura
 const s=(a,b,f)=>Math.random()<.5+lim((b-a)/f,-.42,.42)?1:-1;
 if(!ATIVOS[k]){const a=MAPV[k],n=r2(a+s(a,MAPB[k],.5)*(.02+Math.random()*.08));return MAPV[k]=n;}
 const a=ATIVOS[k].px,b=BASE[k].px,p=r2(a+s(a,b,b*.006)*Math.max(.01,r2(a*(.0003+Math.random()*.0006))));poeCot(k,p);
 S.st.filter(o=>o.s==='open'&&o.t===k&&!o.mkt&&naHora(o)).forEach(o=>later(()=>concluiST(o),0));return ATIVOS[k].ch;}
function calor(n){
 if(n<proxC||document.hidden||S.mode!=='dt'||S.tab!=='explorar'||stack.length>1||SH||A.mode.pend)return;const q=raiz().el,g=$('.mpg',q);if(!g||!visivel(g)){proxC=n+300;return;}
 proxC=n+(RM?900:240+Math.random()*340);const L=$$('.mpt',g).filter(e=>n-(visto[e.dataset.v]||0)>1700);if(!L.length||$$('.cal.on',g).length>=4)return;
 const vz=e=>visto[e.dataset.v]||0,e=umDe(L.sort((a,b)=>vz(a)-vz(b)).slice(0,3)),k=e.dataset.v,de=mapVar(k),sobe=negocio(k)>de,para=mapVar(k);visto[k]=n;e.style.backgroundColor=mapCor(para);
 const v_=$('span',e);if(v_){v_.innerHTML=mapTx(para);an(v_,[{opacity:.2,transform:`translateY(${sobe?6:-6}px)`},{opacity:1,transform:'none'}],420);}else e.setAttribute('aria-label',`${k} ${para<0?'-':''}${fm(Math.abs(para))}%`);
 $$(`.ntk[data-v=${k}] b`,q).forEach(b=>{b.innerHTML=pct(para);});
 if(RM)return;const c=$('.cal',e),quente=Math.abs(para)>=Math.abs(de);c.className='cal on '+(quente?para<0?'r':'g':'f');
 an(c,[{opacity:0,easing:'cubic-bezier(.2,0,0,1)'},{opacity:1,offset:.3,easing:'cubic-bezier(.45,.05,.55,.95)'},{opacity:0}],1500).onfinish=()=>c.classList.remove('on');}
// Esqueleto com a forma de cada página do Explorar
const esqX=dt=>(dt?[[16,16,158,24,8],[252,16,107,24,8],[16,56,64,24,8],[92,56,66,24,8],[170,56,78,24,8],[260,56,72,24,8],[16,96,343,259,16],[16,403,120,24,8],[16,467,343,196,24]]
 :[[36,32,56,56,16],[117,32,56,56,16],[203,32,56,56,16],[283,32,56,56,16],[16,160,190,24,8],[16,200,76,24,8],[104,200,76,24,8],[192,200,80,24,8],[16,240,164,225,24],[192,240,300,225,24],[16,505,180,24,8]]).map(r=>`<i style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;border-radius:${r[4]}px"></i>`).join('');

Object.assign(EN,{'Monitor do mercado':'Market monitor','Petróleo':'Oil','C. Cíclico':'Cyclical','Tecnologia':'Technology','Educação':'Education','Alimentos':'Food','Salas ao vivo':'Live rooms','Nossas transmissões de segunda a sexta-feira':'Our broadcasts from Monday to Friday','Ao vivo':'Live','Reproduzir':'Play','Ativar som':'Turn on sound',
 'Calendário Econômico':'Economic calendar','Importância':'Importance','Taxa de Inflação Anual (YOY)':'Annual inflation rate (YoY)','Taxa de Inflação Mensal (MOM)':'Monthly inflation rate (MoM)','Balança Comercial de Bens prel.':'Goods trade balance prel.','Medidas de Pedidos de Subsídio de Desemprego de 4 Semanas':'Jobless claims 4-week average','Pedidos de Subsídio de Desemprego':'Initial jobless claims',
 'Notícias em destaque':'Featured news','Brent de volta aos US$ 100: Petróleo dispara 9% com ataque a navios-tanque e ameaças do Irã':'Brent back at US$ 100: oil jumps 9% after tanker attack and threats from Iran','Há 1 hora':'1 hour ago','Há 2 horas':'2 hours ago',
 'Motiva (MOTV3) trilha caminho em carteira recomendada do BTG e substitui RD Saúde (RADL3)':'Motiva (MOTV3) joins BTG’s recommended portfolio and replaces RD Saúde (RADL3)','Real dispara em 2026 e tem a segunda maior valorização do mundo frente ao dólar':'Brazilian real surges in 2026, the world’s second-largest gain against the dollar','Petrobras (PETR4) tem sua governança e governo respeita a governança da companhia, afirma Silveira':'Petrobras (PETR4) has its own governance and the government respects it, says Silveira',
 'Aprenda mais na Clear':'Learn more at Clear','O que é MACD':'What MACD is','Utilizando MACD na operação':'Using MACD in your trades','Imposto de Renda Day Trade':'Day Trade income tax','O guia completo de imposto de renda':'The complete income tax guide','O que é Day Trade':'What Day Trade is','Estratégia para iniciantes':'A strategy for beginners'});
