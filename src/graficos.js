/* Intervalo de tempo e tipo de gráfico da boleta rápida (Figma 35:134097, "Ajustando período e tipo de gráfico").
   No Figma só os rótulos mudam. Aqui cada intervalo tem as próprias velas, e todos contam a mesma história:
   o de 1 hora é o original; os menores abrem cada hora minuto a minuto; os maiores juntam dias, semanas, meses e anos. */
const PER={
 m1:{n:'1 minuto',c:'1m',m:1,q:240},m5:{n:'5 minutos',c:'5m',m:5,q:200},m10:{n:'10 minutos',c:'10m',m:10,q:200},m15:{n:'15 minutos',c:'15m',m:15,q:200},m30:{n:'30 minutos',c:'30m',m:30,q:200},h1:{n:'1 hora',c:'1h',m:60},
 d1:{n:'1 dia',c:'1D',q:220,v:8},s1:{n:'1 semana',c:'1S',q:160,v:40},me:{n:'1 mês',c:'1M',q:120,v:168},an:{n:'1 ano',c:'1A',q:36,v:2016},tr:{n:'Trimestral',c:'3M',q:100,v:504},
};
const GRUPO=[['Minutos',['m1','m5','m10','m15','m30','h1']],['Tempo',['d1','s1','me','an','tr']]];
const TIPO={candle:{n:'Candle',i:'candle'},linha:{n:'Linha',i:'glinha'},area:{n:'Área',i:'garea'}};

/* ---------- Relógio do pregão: das 10h às 18h, dez vezes mais rápido (1 minuto a cada 6 s) ---------- */
const DIA=480,PASSO=6000;let RL={d:0,m:370,t:0},CX={};
const rl0=()=>({d:0,m:370,t:0}),mAbs=()=>RL.d*DIA+RL.m;
function tique(n){if(!RL.t)RL.t=n+PASSO*.9;if(n<=RL.t)return false;RL.t=n+PASSO;if(++RL.m>=DIA){RL.m=0;RL.d++;}return true;}

/* ---------- Velas de cada intervalo ---------- */
// Sorteio que se repete: reabrir o gráfico traz as mesmas velas
const dado=a=>()=>{a=(a+0x6D2B79F5)|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};
const vel=(k,p=S.per)=>p==='h1'?CS[k]:((CX[k]??={})[p]??=geraVelas(k,p));
const junta=L=>({o:L[0].o,c:L.at(-1).c,h:Math.min(...L.map(c=>c.h)),l:Math.max(...L.map(c=>c.l)),v:L.length>1?lim(L.reduce((s,c)=>s+c.v,0)/L.length+(L[0].v-L.at(-1).v)*.45,4,17):L[0].v});
// Os minutos de uma hora saem da vela dela: começam na abertura, terminam no fechamento e tocam a máxima e a mínima
function minutos(k,h,c,n){const r=dado(TKS[k].seed*7919+h*131),R=[];let e=0,p=c.o;for(let i=1;i<=n;i++){e=e*.82+(r()-.5)*24;const x=i===n?c.c:lim(c.o+(c.c-c.o)*i/n+e*Math.min(1,(n-i)/5),c.h+1.5,c.l-1.5);
  R.push({o:p,c:x,h:Math.max(c.h,Math.min(p,x)-1.5-r()*5),l:Math.min(c.l,Math.max(p,x)+1.5+r()*5),v:4+r()*12});p=x;}
 R.reduce((a,b)=>b.h<a.h?b:a).h=c.h;R.reduce((a,b)=>b.l>a.l?b:a).l=c.l;return R;}
// Agrupa do fim para o começo; o grupo mais antigo, incompleto, fica de fora
function grupos(L,g){const G=[];let u=null;for(let b=0;b<L.length;b++){const q=g(b);if(q!==u)G.unshift([]),u=q;G[0].unshift(L[L.length-1-b]);}G.shift();return G.map(junta);}
// Antes do que já existe, o passado é sorteado a partir da vela mais antiga. O passo acompanha o nível do preço, que assim nunca fica negativo
function passado(k,p,L,vol,der){const r=dado(TKS[k].seed*104729+vol),Q=TKS[k].px0/TKS[k].pp,z=y=>Math.max(.08,1+(279-y)/Q);let f=L[0].o;while(L.length<PER[p].q){const w=z(f)*vol,c=f+(r()-.5)*.1*w,o=c+(r()+r()+r()-1.5)*1.15*w+der*z(f);L.unshift({o,c,h:Math.min(o,c)-r()*.35*w,l:Math.max(o,c)+r()*.35*w,v:5+r()*11});f=o;}return L.slice(-PER[p].q);}
function geraVelas(k,p){const P=PER[p],H=CS[k],N=H.length;
 if(P.m){const hj=RL.d*8+Math.floor(RL.m/60),u=mAbs(),n=Math.min(N,Math.ceil(P.q*P.m/60)+1);let M=[];for(let i=N-n;i<N;i++)M.push(...minutos(k,hj-(N-1-i),H[i],i===N-1?RL.m%60+1:60));
  if(p==='m1')return M.slice(-P.q);const m1=vel(k,'m1');M.splice(-m1.length,m1.length,...m1);return grupos(M,b=>Math.floor((u-b)/P.m)).slice(-P.q);}
 if(p==='d1'){const u=RL.d*8+Math.floor(RL.m/60),L=grupos(H,b=>Math.floor((u-b)/8)),[o,h,l]=TKS[k].ohlc.map(x=>yDe(k,+x.replace(/\./g,''))),c=H.at(-1).c,a=L.at(-2),f=yDe(k,TKS[k].f);
  // Hoje repete a abertura, a máxima e a mínima do topo da boleta; ontem fecha no fechamento anterior
  L[L.length-1]={o,c,h:Math.min(h,c),l:Math.max(l,c),v:11};a.c=f;a.h=Math.min(a.h,f-4);a.l=Math.max(a.l,f+4);return passado(k,p,L,150,3);}
 const de={s1:'d1',me:'d1',tr:'me',an:'tr'}[p],B=vel(k,de),g={s1:b=>Math.floor(b/5),me:b=>{const d=diaUtil(b);return d.getFullYear()*12+d.getMonth();},tr:b=>Math.floor((ANO*12+3-b)/3),an:b=>Math.floor((ANO*4+1-b)/4)}[p];
 return passado(k,p,grupos(B,g),...{s1:[330,14],me:[640,45],tr:[1050,130],an:[1900,430]}[p]);}
// A vela da vez acompanha o preço em todos os intervalos já abertos; as de minutos e a de 1 hora também fecham
function andaVelas(k,cur,dt,vira){for(const [p,L] of [['h1',CS[k]],...Object.entries(CX[k]||{})]){const m=PER[p].m,u=L.at(-1);u.c=cur;u.h=Math.min(u.h,cur-2);u.l=Math.max(u.l,cur+2);
  if(vira&&m&&RL.m%m===0){L.push({o:cur,c:cur,h:cur-2,l:cur+2,v:4});L.shift();if(D&&TK===k&&p===S.per){if(D.pan>LONGE){const z=7.7*D.z;D.pan=Math.min(panMax(),D.pan+z);D.nv=(D.nv||0)+z;}else D.sl=7.7;}}
  else u.v=Math.min(17,u.v+.012/(m||DIA)*dt/16.7);}}

/* ---------- Escala de preço: 1 hora usa a do Figma; nos outros, as velas recentes ocupam a altura do gráfico ---------- */
function escala(){if(S.per==='h1')return{e:1,o:0};let a=1e9,b=-1e9;C.slice(S.gt==='candle'?-33:-39).forEach(c=>{a=Math.min(a,c.h);b=Math.max(b,c.l);});const e=lim(232/Math.max(1,b-a),.002,3);return{e,o:44-((a+b)/2-282)*e};}
function ajusta(n){if(!(D.et>n)){D.et=n+300;D.ea=escala();}const a=D.ea;if(D.ek==null||RM){D.ek=a.e;D.yo=a.o;return;}
 if(!D.tr&&(D.ct||pinca||D.pan>LONGE||D.oy||D.z!==1))return;const f=D.tr?.17:.05;D.ek*=Math.pow(a.e/D.ek,f);D.yo+=(a.o-D.yo)*f;if(Math.abs(D.ek/a.e-1)<.0005)D.ek=a.e;if(Math.abs(a.o-D.yo)<.05)D.yo=a.o;}

/* ---------- Eixo do tempo ---------- */
const ANO=2025,HOJE=[ANO,3,25]; // sexta-feira, a mesma data das ordens de hoje
const diaUtil=b=>new Date(HOJE[0],HOJE[1],HOJE[2]-Math.floor(b/5)*7-b%5);
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],MES_EN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const d2=n=>String(n).padStart(2,'0'),ddmm=d=>LANG==='en'?d2(d.getMonth()+1)+'/'+d2(d.getDate()):d2(d.getDate())+'/'+d2(d.getMonth()+1),mesAno=(m,a)=>(LANG==='en'?MES_EN:MES)[m]+'/'+d2(a%100);
// Minuto do pregão em que a vela começou
const minDe=(i,N=C.length)=>{const m=PER[S.per].m;return(Math.floor(mAbs()/m)-(N-1-i))*m;};
const mod=(a,b)=>((a%b)+b)%b;
// O VWAP é diário: recomeça na abertura do pregão. De 1 dia para cima, cada vela é um dia ou mais
const abreDia=(i,N)=>!PER[S.per].m||mod(minDe(i,N),DIA)===0;
// Devolve o texto de cada vela, ou nada: a distância entre um e outro acompanha o zoom
function eixo(bw){const p=S.per,m=PER[p].m,N=C.length,vao=54/bw,acha=(L,u=1)=>L.find(s=>s>=vao*u)||L.at(-1);
 if(m){const L=[5,10,15,30,60,120,240,480].filter(s=>s%m===0),st=L.find(s=>s>=vao*m),dia=a=>ddmm(diaUtil(RL.d-Math.floor(a/DIA)));
  if(st)return i=>{const a=minDe(i);if(mod(a,st))return;const h=mod(a,DIA);return h?d2(10+Math.floor(h/60))+':'+d2(h%60):dia(a);};
  const n=acha([2,3,5,10,20],m/DIA);return i=>{const a=minDe(i);return mod(a,DIA)||mod(a/DIA,n)?undefined:dia(a);};}
 const b=i=>N-1-i;
 if(p==='d1'){const s=acha([1,2,5,10,20,40]);return i=>(b(i)+1)%s?undefined:ddmm(diaUtil(b(i)));}
 if(p==='s1'){const s=acha([1,2,4,8,13,26,52]);return i=>{if(b(i)%s)return;const d=diaUtil(b(i)*5+4);return s<8?ddmm(d):mesAno(d.getMonth(),d.getFullYear());};}
 if(p==='me'){const s=acha([2,3,6,12,24,48,120]);return i=>{const o=ANO*12+3-b(i);return o%s?undefined:s<12?mesAno(o%12,Math.floor(o/12)):String(o/12);};}
 if(p==='tr'){const s=acha([2,4,8,20,40]);return i=>{const o=ANO*4+1-b(i);return o%s?undefined:s<4?mesAno(o%4*3,Math.floor(o/4)):String(o/4);};}
 const s=acha([2,5,10,20]);return i=>(ANO-b(i))%s?undefined:String(ANO-b(i));}
// O volume de uma vela de 1 dia é o do dia, não o de uma hora
const volL=n=>{const x=n*(PER[S.per].v||PER[S.per].m/60);return x<1?[String(Math.round(x*100)*10),'']:x<1000?[fm(x,1),t('mil')]:[fm(x/1000,1),t('mi')];};

/* ---------- Desenho: candle, linha e área ---------- */
// No candle a última vela para em 244; a linha segue até a etiqueta do preço atual
const XU=()=>D?.xu??244.2,xAlvo=()=>S.gt==='candle'?244.2:295;
// Ao trocar, cada vela nasce do próprio meio, da mais recente para a mais antiga; a linha é traçada da esquerda para a direita
function entrada(n){const a=D.tr;if(!a)return null;if(n-a.t>760||RM){D.tr=null;return null;}return Math.max(0,n-a.t);}
const naEntrada=(e,j)=>e==null?1:1-Math.pow(1-lim((e-j*7)/280,0,1),3);
// São três pontos por vela, o passo da linha do Figma: os dois extremos, na ordem provável, e o fechamento
const pontos=c=>{const a=Math.min(c.o,c.c),b=Math.max(c.o,c.c),h=a-(a-c.h)*.55,l=b+(c.l-b)*.55;return c.c<=c.o?[l,h,c.c]:[h,l,c.c];};
function tracado(g,x,bw,Y,y0,y1,e){const N=C.length,P=[];for(let i=N-1;i>=0;i--){const X=x(i);if(X<-30)break;if(X-bw<330){const q=pontos(C[i]);P.unshift([X-bw*2/3,Y(q[0])],[X-bw/3,Y(q[1])],[X,Y(q[2])]);}}if(P.length<2)return;
 const q=e==null?1:1-Math.pow(1-lim(e/700,0,1),3);g.save();if(q<1){g.beginPath();g.rect(0,y0,299*q,y1-y0);g.clip();}g.lineJoin='round';
 if(S.gt==='area'){const a=lim(Math.min(...P.map(q=>q[1])),y0-60,y1-20),f=g.createLinearGradient(0,a,0,y1);f.addColorStop(0,'rgba(255,255,255,.31)');f.addColorStop(1,'rgba(2,0,77,.32)');g.fillStyle=f;g.beginPath();g.moveTo(P[0][0],y1);P.forEach(q=>g.lineTo(q[0],q[1]));g.lineTo(P.at(-1)[0],y1);g.closePath();g.fill();}
 g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();P.forEach((q,j)=>g[j?'lineTo':'moveTo'](q[0],q[1]));g.stroke();g.lineWidth=1;g.restore();}

/* ---------- Folhas ---------- */
const CHIPG={per:()=>[`${t(PER[S.per].c)}${ic('chevd')}`,t('Intervalo de tempo')+': '+t(PER[S.per].n)],gt:()=>[ic(TIPO[S.gt].i)+ic('chevd'),t('Tipo de gráfico')+': '+t(TIPO[S.gt].n)]};
const chipG=(k,a)=>{const [h,n]=CHIPG[k]();return `<button class="chip" data-a="${a}" data-g="${k}" aria-haspopup="dialog" aria-label="${n}">${h}</button>`;};
const telaG=()=>`${TK}, ${t(PER[S.per].n)}, ${t(TIPO[S.gt].n)}`;
A.dtPer=()=>{padOff();sheet(`<h3 class="shh">${t('Intervalo de tempo')}</h3><div class="itv" role="radiogroup" aria-label="${t('Intervalo de tempo')}">${GRUPO.map(([n,L])=>`<h4>${t(n)}</h4><div>${L.map(p=>`<button data-a="perPoe" data-v="${p}" data-n="${t(PER[p].n)}" role="radio" aria-checked="${S.per===p}">${t(PER[p].n)}</button>`).join('')}</div>`).join('')}</div>`);};
A.dtTipo=()=>{padOff();sheet(`<h3 class="shh">${t('Tipo de gráfico')}</h3><div class="opl tpg" role="radiogroup" aria-label="${t('Tipo de gráfico')}">${Object.keys(TIPO).map(k=>`<button class="opi" data-a="tipoPoe" data-v="${k}" role="radio" aria-checked="${S.gt===k}"><span class="ic">${ic(TIPO[k].i)}</span><span class="grow">${t(TIPO[k].n)}</span><span class="rd"></span></button>`).join('')}</div>`);};
// Marca a escolha, troca o gráfico enquanto a folha desce e volta ao momento atual
function poeG(k,v_,b){$$('[role=radio]',b.closest('[role=radiogroup]')).forEach(r=>r.setAttribute('aria-checked',r===b));trancar(420);const muda=S[k]!==v_;
 later(()=>{if(muda||S.bk)trocaG(k,v_);closeSheet();},RM?10:190);}
A.perPoe=(p,b)=>poeG('per',p,b);A.tipoPoe=(g,b)=>poeG('gt',g,b);
function trocaG(k,v_){const nv=S[k]!==v_;S[k]=v_;salva();if(!D)return;if(S.bk)A.dtBook(0,$('[data-a=dtBook]',D.el));if(!nv)return;
 D.fr?.();D.za=null;D.nv=0;D.sl=0;if(k==='per'){C=vel(TK);D.pan=0;D.oy=0;D.z=1;}D.et=0;D.tr={t:performance.now()+(RM?0:90)};
 const e=$(`[data-g=${k}]`,D.el),[h,n]=CHIPG[k]();e.innerHTML=h;e.setAttribute('aria-label',n);D.cv.setAttribute('aria-label',telaG());an(e.firstElementChild,[{opacity:.2},{opacity:1}],260);}

Object.assign(EN,{'Intervalo de tempo':'Time interval','Minutos':'Minutes','Tempo':'Time','1 minuto':'1 minute','5 minutos':'5 minutes','10 minutos':'10 minutes','15 minutos':'15 minutes','30 minutos':'30 minutes','1 hora':'1 hour','1 dia':'1 day','1 semana':'1 week','1 mês':'1 month','1 ano':'1 year','Trimestral':'Quarterly',
 '1m':'1m','5m':'5m','10m':'10m','15m':'15m','30m':'30m','1h':'1h','1D':'1D','1S':'1W','1M':'1M','1A':'1Y','3M':'3M','Tipo de gráfico':'Chart type','Candle':'Candle','Área':'Area','mi':'M'});
