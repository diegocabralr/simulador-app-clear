/* Estudos do gráfico (Figma 35:135125, "Configurar indicadores"): Mais opções → Estudos → parâmetros → gráfico.
   O Figma traz as telas de Média Móvel, MACD e Bollinger; EMA, RSI, Volume e VWAP seguem o mesmo desenho.
   O desenho sobre as velas e a legenda, que tira ou reabre um estudo, não existem no Figma. */
const ESTD={
 bb:{n:'Bandas de Bollinger',tt:'Configurar Bandas de Bollinger',s:'BB',c:'#9CB2FF',p:{p:12,t:'a',d:2},f:['p','t','d']},
 macd:{n:'MACD',tt:'Configurar MACD',s:'MACD',c:'#01B8FE',pn:1,p:{a:12,b:26,g:9},f:['a','b','g']},
 sma:{n:'Médias Móveis (SMA)',tt:'Configurar Média Móvel',s:'SMA',c:'#F7C028',p:{p:30,t:'a',s:'f'},f:['p','t','s']},
 ema:{n:'Médias Móveis Exponenciais (EMA)',tt:'Configurar Média Exponencial',s:'EMA',c:'#01B8FE',p:{p:9,s:'f'},f:['p','s']},
 rsi:{n:'RSI',tt:'Configurar RSI',s:'RSI',c:'#9CB2FF',pn:1,p:{p:14,s:'f'},f:['p','s']},
 vol:{n:'Volume',tt:'Configurar Volume',s:'Vol',c:'#F7C028',pn:1,p:{p:20,t:'a'},f:['p','t']},
 vwap:{n:'VWAP Diário',tt:'Configurar VWAP Diário',s:'VWAP',c:'#F25CA8',p:{s:'t'},f:['s']},
};
const ESTC={p:['Período','int'],a:['Média curta','int'],b:['Média longa','int'],g:['Sinal','int'],d:['Desvio','cont'],
 t:['Tipo','op',{e:'Exponencial',a:'Aritmética'}],s:['Calcular sobre','op',{o:'Abertura',f:'Fechamento',h:'Máxima',l:'Mínima'}]};
const opcoesDe=(k,f)=>k==='vwap'?{t:'Preço típico',...ESTC.s[2]}:ESTC[f][2];
const rotulo=k=>{const e=ESTD[k],c=S.est[k];return (k==='sma'&&c.t==='e'?'EMA':e.s)+(k==='vwap'?'':' '+(k==='macd'?[c.a,c.b,c.g].join(' '):k==='bb'?c.p+' · '+fm(c.d,1):c.p));};

/* ---------- Folhas ---------- */
const linhaOp=(i,n,a)=>`<button class="opi" data-a="${a}"><span class="ic">${ic(i)}</span><span class="grow">${t(n)}</span>${seta}</button>`;
A.dtOpc=()=>{padOff();sheet(`<h3 class="shh">${t('Mais opções')}</h3><div class="opl">${linhaOp('opc_cfg','Configurações gerais','nd')}${linhaOp('opc_est','Estudos','estLista')}${linhaOp('opc_gar','Ajustar garantias','nd')}${linhaOp('opc_ord','Ordens','irOrdens')}</div>`);};
A.estLista=()=>sheet(`<h3 class="shh">${t('Estudos')}</h3><div class="esl">${Object.keys(ESTD).map(k=>`<button data-a="estIr" data-v="${k}"><span class="grow ell">${t(ESTD[k].n)}</span>${S.est[k]?`<span class="esc" role="img" aria-label="${t('No gráfico')}">${CHK}</span>`:''}${seta}</button>`).join('')}</div>`,{troca:1});
A.estIr=k=>{const go=()=>push('estudo',{k,c:{...ESTD[k].p,...S.est[k]}},'y');SH?closeSheet(go):go();};

/* ---------- Parâmetros ---------- */
V.estudo=p=>{const e=ESTD[p.k],row=f=>{const [n,tp]=ESTC[f];
  if(tp==='cont')return `<div class="esr ct"><span class="grow">${t(n)}</span><button class="esm" data-a="estD" data-v="-1" aria-label="${t('Diminuir')}">${ic('minus')}</button><b class="esv" data-x="${f}" aria-live="polite"></b><button class="esm" data-a="estD" data-v="1" aria-label="${t('Aumentar')}">${ic('plus')}</button></div>`;
  return `<button class="esr" data-a="${tp==='int'?'estN':'estOp'}" data-f="${f}" data-v="${f}"><span class="grow">${t(n)}</span><b data-x="${f}"></b>${tp==='int'?ic('edit'):seta}</button>`;};
 return `<div class="top">${icb('close','back','Fechar')}<b class="g ell">${t(e.tt)}</b></div><div class="pg sy"><div style="padding:24px 16px 196px"><h3 class="esp">${t('Parâmetros')}</h3>${e.f.map(row).join('')}</div></div><div class="ft col">${bt('Restaurar padrão','estPadrao','s')}${bt('Aplicar','estOk')}</div>`;};
M.estudo=s=>pintaE(s);
function pintaE(s){const {k,c}=s.p,pad=PAD&&s.el.contains(PAD.el)?PAD.el.dataset.f:'';
 ESTD[k].f.forEach(f=>{const e=$(`[data-x=${f}]`,s.el),tp=ESTC[f][1];e.innerHTML=tp==='int'?c[f]+(pad===f?'<i class="car"></i>':''):tp==='cont'?fm(c[f],1):t(opcoesDe(k,f)[c[f]]);});
 const d_=$$('.esm',s.el);if(d_.length){d_[0].setAttribute('aria-disabled',c.d<=.5);d_[1].setAttribute('aria-disabled',c.d>=5);}}
A.estN=(f,b)=>{const s=bs(),c=s.p.c;padOn({el:b,tipo:'int',val:()=>c[f],set:n=>{c[f]=Math.min(999,n);pintaE(s);},done:()=>{const n=lim(c[f],2,100);if(n!==c[f]){c[f]=n;dica('Use um período de 2 a 100');TP.style.bottom='180px';}pintaE(s);}});pintaE(s);};
A.estD=n=>{const s=bs(),c=s.p.c;c.d=lim(r2(c.d+n*.5),.5,5);pintaE(s);};
A.estOp=f=>{padOff();const s=bs(),c=s.p.c,O=opcoesDe(s.p.k,f);sheet(`<h3 class="shh">${t(ESTC[f][0])}</h3><div class="esl" role="radiogroup" aria-label="${t(ESTC[f][0])}">${Object.keys(O).map(o=>`<button data-a="estPoe" data-v="${f}:${o}" role="radio" aria-checked="${c[f]===o}"><span class="grow">${t(O[o])}</span><span class="rd"></span></button>`).join('')}</div>`);};
A.estPoe=(x,b)=>{const [f,o]=x.split(':'),s=bs();s.p.c[f]=o;$$('[role=radio]',b.parentElement).forEach(r=>r.setAttribute('aria-checked',r===b));pintaE(s);trancar(400);later(()=>closeSheet(),RM?10:180);};
A.estPadrao=()=>{padOff();const s=bs();Object.assign(s.p.c,ESTD[s.p.k].p);pintaE(s);$$('.esr b',s.el).forEach(e=>an(e,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],260));};
A.estOk=()=>{padOff();const s=bs(),{k,c}=s.p;if(k==='macd'&&c.a>=c.b)return toast(t('A média curta precisa ser menor que a média longa.'),{err:1,bottom:180});
 const a=stack.at(-2);if(a?.n==='dtk')a.en=k;S.est[k]={...c};S.bk=false;salva();pop();};
A.estTira=(k,b)=>{delete S.est[k];if(!D)return;const e=b.closest('.lgc');e.inert=true;an(e,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],140,{fill:'forwards'}).onfinish=()=>legenda();};

/* ---------- Legenda: o nome reabre os parâmetros, o X tira do gráfico ---------- */
const legH=()=>{const it=k=>`<span class="lgc" data-e="${k}"><button data-a="estIr" data-v="${k}" aria-label="${t('Editar')} ${rotulo(k)}"><u style="background:${ESTD[k].c}"></u>${rotulo(k)}<em data-ev></em></button><button class="x" data-a="estTira" data-v="${k}" aria-label="${t('Remover')} ${rotulo(k)}">${ic('close','',14)}</button></span>`,L=Object.keys(ESTD).filter(k=>S.est[k]);
 return `<div class="lgd sx">${L.filter(k=>!ESTD[k].pn).map(it).join('')}</div><div class="lgp">${L.filter(k=>ESTD[k].pn).map(it).join('')}</div>`;};
function legenda(){if(!D)return;$('.lgw',D.el).innerHTML=legH();D.lp=null;valoresE();}
function valoresE(){if(!D?.ev)return;for(const k in D.ev){const e=$(`.lgp [data-e=${k}] [data-ev]`,D.el);if(e&&e.textContent!==D.ev[k])e.textContent=D.ev[k];}}

/* ---------- Contas. Trabalham na altura do gráfico: como o preço é linear nela, a média sai igual ---------- */
const serie=(L,s)=>L.map(s==='t'?c=>(c.h+c.l+c.c)/3:s==='o'?c=>c.o:s==='h'?c=>c.h:s==='l'?c=>c.l:c=>c.c);
const mSimples=(a,n)=>{let s=0,q=0;return a.map((x,i)=>{if(x==null)return null;s+=x;if(++q>n){s-=a[i-n];q=n;}return q===n?s/n:null;});};
const mExpo=(a,n)=>{const k=2/(n+1);let s=0,q=0,e=null;return a.map(x=>{if(x==null)return null;if(e==null){s+=x;return ++q<n?null:(e=s/n);}return e+=(x-e)*k;});};
const media=(a,n,tp)=>tp==='e'?mExpo(a,n):mSimples(a,n);
function bandas(L,c){const a=serie(L,'f'),m=media(a,c.p,c.t),u=[],d=[];m.forEach((x,i)=>{if(x==null){u.push(null);d.push(null);return;}let s=0,q=0;for(let j=i-c.p+1;j<=i;j++)s+=a[j];s/=c.p;for(let j=i-c.p+1;j<=i;j++)q+=(a[j]-s)**2;q=Math.sqrt(q/c.p)*c.d;u.push(x-q);d.push(x+q);});return{m,u,d};}
// MACD e RSI olham para o preço, que cresce no sentido contrário ao da altura
function macd(L,c){const a=serie(L,'f'),A_=mExpo(a,c.a),B=mExpo(a,c.b),m=a.map((x,i)=>A_[i]==null||B[i]==null?null:(B[i]-A_[i])*PP),g=mExpo(m,c.g);return{m,g,h:m.map((x,i)=>g[i]==null?null:x-g[i])};}
function rsi(L,c){const a=serie(L,c.s),n=c.p;let g=0,p=0;return a.map((x,i)=>{if(!i)return null;const v_=a[i-1]-x,u=Math.max(0,v_),d_=Math.max(0,-v_);if(i<=n){g+=u/n;p+=d_/n;}else{g=(g*(n-1)+u)/n;p=(p*(n-1)+d_)/n;}return i<n?null:p?100-100/(1+g/p):100;});}
// O dia tem 40 velas, das 10h às 18h: a conta recomeça na abertura
const vela0=L=>(L.n||0)+2;
function vwap(L,c){const a=serie(L,c.s),z=vela0(L);let s=0,q=0;return L.map((x,i)=>{if((i+z)%40===0)s=q=0;s+=a[i]*x.v;q+=x.v;return s/q;});}

/* ---------- Desenho ---------- */
const paineis=()=>Object.keys(ESTD).filter(k=>ESTD[k].pn&&S.est[k]);
// Cada estudo em janela própria tira um pedaço da altura das velas; com três, dividem metade do gráfico
const altPain=(area,n)=>!n||area<150?0:Math.min(84,area*.24,area*.5/n);
function fio(g,a,x,Y,cor,w=1.5){g.strokeStyle=cor;g.lineWidth=w;g.lineJoin='round';g.beginPath();let on=0;for(let i=0;i<a.length;i++){if(a[i]==null){on=0;continue;}const X=x(i);if(X<-40||X>340){if(X>340)break;on=0;continue;}g[on?'lineTo':'moveTo'](X,Y(a[i]));on=1;}g.stroke();g.lineWidth=1;}
// Ao entrar, o estudo é traçado da esquerda para a direita
function entraE(g,k,y,h,f){const e=D.en;let p=1;if(e&&e.k===k&&!RM){p=1-Math.pow(1-lim((performance.now()-e.t)/720,0,1),3);if(p>=1)D.en=null;}if(p<=0)return;g.save();if(p<1){g.beginPath();g.rect(0,y,299*p,h);g.clip();}f();g.restore();}
// Antes das velas vai o fundo das bandas; depois, as linhas
function estudosV(g,x,Y,y0,y1,fundo){const E=S.est;
 if(fundo){if(!E.bb)return;const b=D.bb=bandas(C,E.bb);entraE(g,'bb',y0,y1-y0,()=>{const I=[];b.m.forEach((m,i)=>{const X=x(i);if(m!=null&&X>-40&&X<340)I.push(i);});if(I.length<2)return;g.fillStyle='rgba(156,178,255,.1)';g.beginPath();I.forEach((i,j)=>g[j?'lineTo':'moveTo'](x(i),Y(b.u[i])));I.reverse().forEach(i=>g.lineTo(x(i),Y(b.d[i])));g.closePath();g.fill();});return;}
 if(E.bb){const b=D.bb;entraE(g,'bb',y0,y1-y0,()=>{fio(g,b.u,x,Y,ESTD.bb.c,1.2);fio(g,b.d,x,Y,ESTD.bb.c,1.2);g.globalAlpha=.6;g.setLineDash([4,3]);fio(g,b.m,x,Y,ESTD.bb.c,1);g.setLineDash([]);g.globalAlpha=1;});}
 if(E.vwap)entraE(g,'vwap',y0,y1-y0,()=>fio(g,vwap(C,E.vwap),x,Y,ESTD.vwap.c));
 if(E.sma)entraE(g,'sma',y0,y1-y0,()=>fio(g,media(serie(C,E.sma.s),E.sma.p,E.sma.t),x,Y,ESTD.sma.c));
 if(E.ema)entraE(g,'ema',y0,y1-y0,()=>fio(g,mExpo(serie(C,E.ema.s),E.ema.p),x,Y,ESTD.ema.c));}
function estudosP(g,x,bw,a,b){const L=paineis();D.ev={};const h=L.length?(b-a)/L.length:0,vis=h>26;
 L.forEach((k,j)=>{const y=a+j*h,c=S.est[k],e=$(`.lgp [data-e=${k}]`,D.el),ch=vis?Math.round(y+4):-1;if(e&&e.dataset.y!==String(ch)){e.dataset.y=ch;e.style.visibility=vis?'':'hidden';e.style.transform=`translateY(${ch}px)`;}
  if(h<4)return;g.save();g.beginPath();g.rect(0,y,375,h);g.clip();g.strokeStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(0,Math.round(y)+.5);g.lineTo(375,Math.round(y)+.5);g.stroke();
  const t0=y+Math.min(12,h*.18),t1=y+h-5,ult=v_=>v_.at(-1),cot=(s,yy,cor)=>{if(!vis)return;g.fillStyle=cor;g.textAlign='right';g.fillText(s,363,lim(yy,y+8,y+h-7));},
   janela=as=>{let m=0;as.forEach(q=>q.forEach((v_,i)=>{const X=x(i);if(v_!=null&&X>-10&&X<300)m=Math.max(m,Math.abs(v_));}));return m||1;};
  g.save();g.beginPath();g.rect(0,y,299,h);g.clip();
  if(k==='rsi'){const q=rsi(C,c),Y=v_=>t1-(t1-t0)*v_/100;g.fillStyle='rgba(156,178,255,.08)';g.fillRect(0,Y(70),299,Y(30)-Y(70));g.setLineDash([3,4]);[70,30].forEach(n=>{g.strokeStyle='rgba(194,194,212,.45)';g.beginPath();g.moveTo(0,Y(n));g.lineTo(299,Y(n));g.stroke();});g.setLineDash([]);entraE(g,k,y,h,()=>fio(g,q,x,Y,ESTD.rsi.c));g.restore();
   const n=ult(q);[70,30].forEach(z=>{if(n==null||Math.abs(Y(z)-Y(n))>13)cot(String(z),Y(z),'rgba(194,194,212,.8)');});if(n!=null){cot(fm(n,1),Y(n),'#fff');D.ev.rsi=fm(n,1);}}
  else if(k==='macd'){const q=macd(C,c),m=janela([q.m,q.g,q.h]),z=(t0+t1)/2,Y=v_=>z-v_/m*(t1-t0)/2,w=Math.max(1.2,bw*.65);g.strokeStyle='rgba(194,194,212,.3)';g.beginPath();g.moveTo(0,Math.round(z)+.5);g.lineTo(299,Math.round(z)+.5);g.stroke();
   entraE(g,k,y,h,()=>{q.h.forEach((v_,i)=>{const X=x(i);if(v_==null||X<-w||X>300)return;g.fillStyle=v_>=0?'rgba(62,234,155,.5)':'rgba(242,128,128,.5)';g.fillRect(X-w/2,Math.min(z,Y(v_)),w,Math.max(1,Math.abs(Y(v_)-z)));});fio(g,q.m,x,Y,ESTD.macd.c);fio(g,q.g,x,Y,'#F7C028');});g.restore();
   const n=ult(q.m);if(n!=null){if(Math.abs(Y(n)-z)>13)cot('0',z,'rgba(194,194,212,.8)');cot(fm(n,0),Y(n),'#fff');D.ev.macd=fm(n,1);}}
  else{const v_=C.map(q=>q.v),me=media(v_,c.p,c.t),m=janela([v_]),Y=n=>t1-(t1-t0)*n/m,w=Math.max(1.2,bw*.65);
   entraE(g,k,y,h,()=>{C.forEach((q,i)=>{const X=x(i);if(X<-w||X>300)return;g.fillStyle=q.c<=q.o?'rgba(62,234,155,.5)':'rgba(242,128,128,.5)';g.fillRect(X-w/2,Y(q.v),w,t1-Y(q.v));});fio(g,me,x,Y,ESTD.vol.c);});g.restore();
   const n=ult(v_);cot(fm(n,1),Y(n),'#fff');D.ev.vol=fm(n,1)+' '+t('mil');}
  g.restore();});}

Object.assign(EN,{'Configurações gerais':'General settings','Estudos':'Studies','Ajustar garantias':'Adjust margin','No gráfico':'On chart','Parâmetros':'Parameters','Restaurar padrão':'Restore default','Aplicar':'Apply',
 'Bandas de Bollinger':'Bollinger Bands','MACD':'MACD','Médias Móveis (SMA)':'Simple Moving Average (SMA)','Médias Móveis Exponenciais (EMA)':'Exponential Moving Average (EMA)','RSI':'RSI','VWAP Diário':'Daily VWAP',
 'Configurar Bandas de Bollinger':'Set up Bollinger Bands','Configurar MACD':'Set up MACD','Configurar Média Móvel':'Set up Moving Average','Configurar Média Exponencial':'Set up Exponential Average','Configurar RSI':'Set up RSI','Configurar Volume':'Set up Volume','Configurar VWAP Diário':'Set up Daily VWAP',
 'Período':'Period','Média curta':'Short average','Média longa':'Long average','Sinal':'Signal','Desvio':'Deviation','Calcular sobre':'Calculate on','Exponencial':'Exponential','Aritmética':'Arithmetic','Fechamento':'Close','Máxima':'High','Mínima':'Low','Preço típico':'Typical price',
 'Use um período de 2 a 100':'Use a period from 2 to 100','A média curta precisa ser menor que a média longa.':'The short average must be lower than the long average.'});
