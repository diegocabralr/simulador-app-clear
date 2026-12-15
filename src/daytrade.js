/* Boleta Day Trade: gráfico vivo, folha arrastável, ordens e posição */
// Candles medidos no Figma: x, y do corpo, altura, sobe(1)/desce(0)
const CND=[[3,456,24,1],[10,447,29,1],[18,434,25,0],[25,439,26,0],[33,420.7,28.4,1],[40.7,398.9,44.1,1],[48.4,408.4,35.5,0],[56.1,419.7,34.1,0],[63.7,432.5,29.8,1],[71.4,404,46.9,1],[79,391,46.9,1],[87,361,26,1],[94,370,25,0],[102,377,26,0],[110,390,24,1],[117.5,395.1,18.5,0],[125.2,366.1,35.5,0],[132.9,336,54,1],[140.6,364.5,21.3,1],[148.3,286.4,103.8,1],[156,226.8,85.3,1],[164,223,25,0],[171,233,25,0],[179,233,24,1],[187,195.7,61.1,1],[194.7,209.3,32.7,1],[202.4,201.4,28.4,1],[210,194,79.6,0],[217.7,245,58,0],[226,302.3,35.5,0],[233.7,301.6,22.7,0],[241.2,281,31.3,1]];
let PX0=540587.29,PP=62.5,OF=2.29;const yPx=p=>279+(PX0-p)/PP,pxY=y=>Math.round((PX0+(279-y)*PP-OF)/5)*5+OF;
// Cada contrato guarda as próprias velas e o próprio preço em movimento; trocar de contrato só troca o que aparece
let CS={},SIM={};const aplica=()=>{const s=TKS[TK];PX0=s.px0;PP=s.pp;OF=s.of;};
const simDe=(cur,tg)=>({cur,tg,tn:0});
const yDe=(k,p)=>279+(TKS[k].px0-p)/TKS[k].pp,pxDe=(k,y)=>{const s=TKS[k];return Math.round((s.px0+(279-y)*s.pp-s.of)/5)*5+s.of;};
function usaTK(k){TK=k;aplica();C=vel(k);}
const tw=s=>t(s).replace(/WDOF26/g,TK);
let C=[],semente=7;const rnd=()=>(semente=(semente*9301+49297)%233280)/233280;
function velas(sd){semente=sd;const h=[];let y=470;for(let i=0;i<170;i++){const a=y,b=Math.min(520,Math.max(380,y+(rnd()-.47)*34));h.unshift({o:b,c:a,h:Math.min(a,b)-4-rnd()*7,l:Math.max(a,b)+4+rnd()*7,v:5+rnd()*12});y=b;}
  return h.concat(CND.map(([,yy,hh,u])=>({o:u?yy+hh:yy,c:u?yy:yy+hh,h:yy-4-rnd()*8,l:yy+hh+4+rnd()*8,v:6+rnd()*12})));}
function semeia(){CS={};SIM={};CX={};RL=rl0();for(const k in TKS){CS[k]=velas(TKS[k].seed);const y=yDe(k,S.pxs[k]);SIM[k]=simDe(y,y);}usaTK('WDOF26');}
// O mercado anda para todos os contratos, com a boleta aberta ou não
function mercado(n){
  const dt=Math.min(1000,n-(mercado.t??n));mercado.t=n;let mu=false;const vira=tique(n);
  for(const k in TKS){const m=SIM[k];
    if(n>m.tn){m.tn=n+420+Math.random()*480;m.tg=lim(m.tg+(Math.random()-.5)*20+(282-m.tg)*.05,215,345);}
    m.cur+=(m.tg-m.cur)*(1-Math.exp(-dt/230));andaVelas(k,m.cur,dt,vira);
    const p=pxDe(k,m.cur);if(p!==S.pxs[k]){S.pxs[k]=p;mu=true;}}
  if(mu)executaLimites();return mu;
}
// Um único relógio: gráfico a cada quadro quando a boleta está na tela; fora dela, o preço segue e o início do Day Trade acompanha
function vida(n){
  requestAnimationFrame(vida);const s=stack.at(-1),tela=!!D&&s===D.s;if(!tela&&n-(vida.t||0)<90)return;vida.t=n;
  const mu=mercado(n);if(tela)quadro(n,mu);else{if(n>(vida.h||0)){vida.h=n+1000;homeVivo();}calor(n);}
  if(n>(vida.s||0)){if(vida.s)salva();vida.s=n+3000;}
}
let D=null;const FULL=()=>H-252,MID=()=>H-203,MIN=()=>H-132;
const metH=()=>[['Quantidade','q'],['Res. Aberto','ra'],['Res. Dia','rd'],['Distância p/stop','ds'],['Garantia livre','gl']].map(([l,k])=>`<div><span>${t(l)}</span><b data-m="${k}"></b></div>`).join('');
const topoDT=p=>`<div class="top">${icb('close','back','Fechar')}${abas(p)}${icb('dots','dtOpc','Mais opções')}</div>`;
V.dtk=(p,s)=>{p.k??='WDOF26';p.tabs??=[p.k];S.bol.dt={k:p.k,tabs:[...p.tabs]};usaTK(p.k);if(!p.ok)return `<div class="dtbg"></div>${topoDT(p)}<div class="sk" aria-busy="true">${[[16,114,96,16],[16,138,343,24],[16,170,343,24],[16,H-250,78,32],[104,H-250,78,32],[192,H-250,78,32],[280,H-250,78,32],[16,H-200,343,64],[16,H-120,166,48],[194,H-120,166,48]].map(r=>`<i style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px"></i>`).join('')}<span style="position:absolute;left:50%;top:44%;margin-left:-12px">${SPIN}</span></div>`;
 const st=s.b??={q:1,mkt:true,px:PX0};
 return `<div class="dtbg"></div><canvas data-drag="pan" role="img" aria-label="${telaG()}"></canvas>${topoDT(p)}
 <div class="ohlc sx">${(o=>`<span>${t('Abr')} <b>${o[0]}</b></span><span>${t('Máx')} <b>${o[1]}</b></span><span>${t('Mín')} <b>${o[2]}</b></span><span>${t('Fch')} <b>${o[3]}</b></span><b data-o></b>`)(TKS[TK].ohlc)}</div>
 <div class="tl1">${chipG('per','dtPer')}${chipG('gt','dtTipo')}<span class="grow"></span><button class="ic" data-a="nd" aria-label="Gamer" style="box-shadow:0 0 0 1.5px #fff">${ic('gamepad')}</button><button class="ic" data-a="dtBook" aria-label="${t(S.bk?'Gráfico':'Ofertas')}">${ic(S.bk?'candle':'book')}</button><button class="chip" data-a="nd">${ic('quick')}${t('Rápida')}${ic('chevd')}</button></div>
 ${livroH()}<div class="lgw">${legH()}</div><div class="pils"></div><div class="ctp" hidden></div><i class="cth" aria-hidden="true"></i><button class="ic agr" data-a="dtAgora" aria-label="${t('Voltar ao preço atual')}">${ic('praFim')}</button><button class="ic exp" data-a="dtFull" aria-label="${t('Gráfico inteiro')}">${ic('full')}</button>
 <div class="met sx" data-drag="dt">${metH()}</div>
 <div class="dsh" data-drag="dt"><div class="inn"><div class="q3">${['Zerar','Inverter','Cancelar'].map(x=>`<button class="bt q" data-a="dt${x}"><span class="lb">${t(x)}</span></button>`).join('')}</div>
 <div class="f2"><div class="box" data-a="dtQ" data-f="q" role="button" tabindex="0"><span class="fl" style="left:20px">${t('Quantidade')}</span><b data-x="q"></b><span class="e"></span><button class="pm up2" style="color:var(--pri)" data-a="dtMenos" aria-label="${t('Diminuir')}">${ic('minus')}</button><button class="pm" style="color:var(--pri)" data-a="dtMais" aria-label="${t('Aumentar')}">${ic('plus')}</button></div>
 <div class="box" data-a="dtPx" data-f="px" role="button" tabindex="0"><span class="fl" style="left:20px">${t('Preço')}</span><b data-x="px"></b><span class="e"></span><span data-x="pxi"></span></div></div>
 <div class="b2">${bt('Vender','dtOrd','sell','V')}${bt('Comprar','dtOrd','buy','C')}</div></div><i class="gb"></i></div>`;};
M.dtk=s=>{
  if(!s.p.ok){later(()=>{if(!stack.includes(s))return;s.p.ok=true;s.el.innerHTML=V.dtk(s.p,s);M.dtk(s);const x=$('.dsh',s.el);an(x,[{transform:'translateY(100%)'},{transform:'none'}],480);an($('.met',s.el),[{transform:'translateY(240px)'},{transform:'none'}],480);},1150);return;}
  D?.para?.();const cv=$('canvas',s.el),top=s.top??FULL();D={s,el:s.el,cv,g:cv.getContext('2d'),top,lift:0,pan:s.pan||0,z:s.z||1,oy:s.oy||0,sl:0,pt:s.pt};if(s.en){D.en={k:s.en,t:performance.now()+160};s.en=null;}
  s.fit=()=>{if(D?.s!==s)return;const R=Math.min(3,(devicePixelRatio||1)*K*1.1);cv.width=375*R;cv.height=H*R;cv.style.width='375px';cv.style.height=H+'px';D.R=R;if(!D.livre)D.top=Math.max(FULL(),Math.min(H,D.top));poe();};
  D.para=()=>{s.pan=D.pan;s.z=D.z;s.oy=D.oy;s.pt=D.pt;};s.off=()=>{D?.para();D=null;};s.up=()=>{s.top=D?.top;const ct=D?.ct;s.el.innerHTML=V.dtk(s.p,s);M.dtk(s);if(ct&&D&&!ct.vivo&&!s.b.mkt){D.ct=ct;ctPinta();}};
  D.lv=null;s.el.classList.toggle('lv',!!S.bk);s.fit();pintaD();pils();if(S.bk)livro(performance.now());const dd=D;
  if(!M.dtk.dica&&!G&&!S.bk){M.dtk.dica=1;later(()=>{if(D===dd&&!S.bk&&!dd.ct&&!SH&&!G&&!TS){dica(matchMedia('(pointer:coarse)').matches?'Dois dedos dão zoom, segurar cria uma ordem':'Role para zoom, segure para criar ordem');TP.style.bottom=H-D.y1+12+'px';}},900);}
};
// Posição da folha define o resto da tela
function poe(){if(!D)return;const e=D.el,tp=D.top,L=D.lift,sh=$('.dsh',e);D.M=Math.min(tp-44,H-80)-L;sh.style.top=tp+'px';sh.style.bottom=L?L+'px':'0';if(L)sh.style.top=tp-L+'px';
  $('.met',e).style.top=D.M+'px';$('.agr',e).style.top=D.M-46+'px';if(S.bk)$('.lvr',e).style.height=D.M-190+'px';const o=(a,x)=>Math.max(0,Math.min(1,1-(tp-a)/x)),q=$('.q3',e),f=$('.f2',e),b=$('.b2',e);
  [[q,o(FULL(),30)],[f,o(MID(),40)],[b,o(MIN(),50)]].forEach(([x,k])=>{x.style.opacity=k;x.style.visibility=k<.05?'hidden':'';});q.style.transform=`translateY(${(tp-FULL())*.6}px)`;f.style.transform=`translateY(${Math.max(0,tp-MID())*.6}px)`;sh.style.visibility=tp>=H-2?'hidden':'';
  const ex=tp>=H-2,bx=$('.exp',e),ch=ex+''+!!S.bk;bx.style.top=D.M-46+'px';
  if(D.exk!==ch){const pv=D.ex;D.exk=ch;D.ex=ex;bx.setAttribute('aria-label',t(S.bk?(ex?'Reduzir ofertas':'Expandir ofertas'):ex?'Reduzir gráfico':'Gráfico inteiro'));
   if(pv!==ex){bx.innerHTML=ic(ex?'reduz':'full');if(pv!=null)troca(bx);}}}
const troca=b=>an($('svg',b),[{transform:'scale(.4) rotate(-90deg)',opacity:0},{transform:'none',opacity:1}],240);
function vai(a,ms=420){if(!D)return;D.pa?.();D.livre=true;const d0=D;D.pa=tween(D.top,a,ms,x=>{if(D===d0){D.top=x;poe();}},()=>{d0.livre=false;if(a>=H-2)guiaFeito('grafico',!S.bk);guiaTick();});}
DRAG.dt={ax:'y',start:()=>{padOff();D.pa?.();D.livre=true;return D.top;},move:(x,y,s)=>{let a=s+y;if(a<FULL())a=FULL()-Math.pow(FULL()-a,.6);D.top=Math.min(H,a);poe();},end:(a,b)=>{const P=[FULL(),MID(),MIN(),H],t0=D.top;let i=P.reduce((m,p,j)=>Math.abs(p-t0)<Math.abs(P[m]-t0)?j:m,0);if(b>.45)i=P.findIndex(p=>p>t0+4);if(b<-.45)i=P.findLastIndex(p=>p<t0-4);if(b>1.3)i=3;if(b<-1.3)i=0;vai(P[i<0?(b>0?3:0):i],320);}};
/* Zoom do gráfico: D.z amplia o tempo (distância entre velas) e, em menor grau, o preço. D.pan e D.oy são os deslocamentos. */
const ZMIN=.45,ZMAX=4,zY=z=>z>=1?Math.pow(z,.75):Math.pow(z,.35),panMax=()=>Math.max(0,C.length*7.7*D.z-XU()+13.2);
// O preço só desliza até onde há velas; sem zoom e sem sobra, fica no lugar
function zLim(){D.pan=Math.max(0,Math.min(panMax(),D.pan));if(D.y0==null)return;const E=D.ek||1,k=zY(D.z)*(D.rv||1)*E,o=D.dy+282;let a=282+(D.y0-o)/E,b=282+(D.y1-o)/E;C.forEach(c=>{a=Math.min(a,c.h-8);b=Math.max(b,c.l+8);});
 const lo=D.y1-o-(b-282)*k,hi=D.y0-o-(a-282)*k;D.oy=lo>hi?(lo+hi)/2:lim(D.oy,lo,hi);}
// Até LONGE px de rolagem ainda é o presente. Ali o zoom parte da última vela: aproximar ou afastar nunca volta no tempo
const LONGE=24,noAgora=()=>D.pan<=LONGE;
// Amplia mantendo parado o ponto (ax, ay) que está sob o dedo
function zEm(z,ax,ay){z=lim(z,ZMIN,ZMAX);const r=z/D.z,k0=zY(D.z),k1=zY(z),o=D.dy+282;D.pan=ax-XU()+(XU()+D.pan-ax)*r;D.oy=ay-o-(ay-o-D.oy)/k0*k1;D.z=z;zLim();}
function zAlvo(z,ax,ay){D.fr?.();if(noAgora()){ax=XU()+D.pan;ay=lim(D.Y(SIM[TK].cur),D.y0+8,D.y1-8);}D.za={z:lim(z,ZMIN,ZMAX),ax,ay};if(RM){zEm(D.za.z,ax,ay);D.za=null;}}
// D.fr para o movimento em curso quando o dedo, a roda ou outro comando assume
const desliza=(ms,f,ok)=>{D.fr?.();const d0=D,p=tween(0,1,ms,k=>{if(D===d0)f(k);},()=>{d0.fr=null;if(D===d0)ok?.();});d0.fr=()=>{p();d0.fr=null;d0.ida=0;};};
A.dtZoom=()=>{if(!D)return;const z0=D.z,p0=D.pan,o0=D.oy;D.za=null;desliza(460,k=>{D.z=Math.pow(z0,1-k);D.pan=p0*(1-k);D.oy=o0*(1-k);},()=>{D.z=1;D.pan=0;D.oy=0;});};
// Leva à última vela sem mexer no zoom; se o preço saiu da área visível, ele volta ao meio
A.dtAgora=()=>{if(!D||D.y0==null)return;const p0=D.pan,o0=D.oy,y=D.Y(SIM[TK].cur),o1=y<D.y0+40||y>D.y1-40?o0+(D.y0+D.y1)/2-y:o0;D.za=null;
 desliza(Math.min(760,380+p0*.3),k=>{D.pan=p0*(1-k);D.oy=o0+(o1-o0)*k;},()=>{D.ida=0;D.pan=0;zLim();});D.ida=1;};
const grafOk=()=>!!D&&!S.bk&&stack.at(-1)===D.s&&!SH&&D.y0!=null,noGraf=e=>grafOk()&&!!e.target.closest?.('.dtk canvas'),naArea=e=>{if(!grafOk()||!e.target.closest?.('.dtk')||e.target.closest('.dsh,.top,.met'))return false;const y=pt(e).y;return y>=D.y0&&y<=D.M;};
scr.addEventListener('wheel',e=>{if(!naArea(e))return;e.preventDefault();const p=pt(e),u=e.deltaMode===1?16:1;
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey){D.fr?.();D.za=null;D.pan-=e.deltaX*u;zLim();return;}
 zAlvo((D.za?.z||D.z)*Math.exp(-e.deltaY*u*(e.ctrlKey?.012:.0016)),p.x,p.y);},{passive:false});
// Dois dedos: a distância entre eles é o zoom, o ponto médio arrasta
const TQ=new Map();let pinca=null,solta=false;
const meio=()=>{const [a,b]=[...TQ.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(24,Math.hypot(a.x-b.x,a.y-b.y))};};
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!naArea(e))return;if(e.isPrimary)TQ.clear();TQ.set(e.pointerId,pt(e));if(TQ.size===2){if(LP){clearTimeout(LP.tm);LP=null;}if(D.ct?.vivo)A.ctX();else if(D.ct?.mv){D.ct.mv=0;ctPinta();}D.za=null;D.fr?.();const m=meio();pinca={d:m.d,z:D.z,x:m.x,y:m.y,dx:noAgora()?0:null};solta=true;}},true);
addEventListener('pointermove',e=>{if(!TQ.has(e.pointerId))return;TQ.set(e.pointerId,pt(e));if(!pinca||TQ.size<2||!D)return;const m=meio(),p=pinca,dx=m.x-p.x;D.oy+=m.y-p.y;p.x=m.x;p.y=m.y;
 if(p.dx!=null){p.dx+=dx;if(Math.abs(p.dx)>LONGE)p.dx=null;}else D.pan+=dx; // no presente, só um arraste claro dos dois dedos volta no tempo
 zEm(p.z*m.d/p.d,p.dx!=null?XU()+D.pan:m.x,m.y);});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(!TQ.delete(e.pointerId))return;if(pinca){pinca=null;engole();}if(!TQ.size)setTimeout(()=>{solta=false;},0);}));
// Duplo toque aproxima no ponto tocado; no limite, volta ao original
let ult=null,tq0=null;addEventListener('pointerdown',e=>{tq0=!e.button&&noGraf(e)&&!D.ct&&!pinca&&TQ.size<2?{...pt(e),n:performance.now()}:null;if(!tq0)ult=null;},true);
addEventListener('pointerup',e=>{const a=tq0;tq0=null;if(!a||!D||D.ct)return;const p=pt(e),n=performance.now();if(n-a.n>260||Math.hypot(p.x-a.x,p.y-a.y)>8){ult=null;return;}
 if(ult&&n-ult.n<380&&Math.hypot(p.x-ult.x,p.y-ult.y)<28){ult=null;if(D.z>=ZMAX*.9)A.dtZoom();else zAlvo(D.z*1.8,p.x,p.y);}else ult={n,x:p.x,y:p.y};});
addEventListener('keydown',e=>{if(!grafOk()||PAD||e.ctrlKey||e.metaKey||e.target.closest?.('#panel,input'))return;const f={'+':1.35,'=':1.35,'-':1/1.35}[e.key];if(f)zAlvo((D.za?.z||D.z)*f,150,(D.y0+D.y1)/2);else if(e.key==='0')A.dtZoom();});
DRAG.pan={get ax(){return d.ax;},start:()=>{D.za=null;D.fr?.();return{p:D.pan,o:D.oy,n:D.nv||0};},move:(x,y,s)=>{if(D.ct?.vivo||D.ct?.mv||pinca||solta)return;D.oy=s.o+y;D.pan=s.p+x+(D.nv||0)-s.n;const p=D.pan,m=panMax();zLim();if(p<0)D.pan=-Math.pow(-p,.7);else D.pan=Math.min(m,p);},end:v_=>{if(D.ct?.vivo||D.ct?.mv||solta)return;const p0=D.pan,a=Math.max(0,Math.min(panMax(),p0+v_*160));desliza(420,k=>{D.pan=p0+(a-p0)*k;});}};
A.dtFull=()=>{padOff();vai(D.top>=H-2?FULL():H);};

function quadro(n,mu){
  if(D.za&&D.y0!=null){const a=D.za,z=D.z*Math.pow(a.z/D.z,.26);if(Math.abs(Math.log(a.z/z))<.004){zEm(a.z,a.ax,a.ay);D.za=null;}else zEm(z,a.ax,a.ay);}
  D.sl*=.9;if(mu){if(D.ct)ctPinta();if(!(D.tm>n)){D.tm=n+240;medidas();}}
  if(S.bk)livro(n);if(S.bk&&D.y0!=null)return;
  const vt=D.pan>LONGE&&!D.ida;if(vt!==D.vt){D.vt=vt;$('.agr',D.el).classList.toggle('on',vt);}
  desenha();
}
/* Etiquetas. Nenhuma passa de XF: dali para a direita é a faixa de cotações.
   Lado a lado enquanto couberem; sem espaço, a etiqueta sobe ou desce para a linha livre mais próxima e um tracejado a liga ao preço. */
const XF=286;
function coloca(L,a,b){const P=[];
  const cabe=(y,w)=>{let x=16;for(const r of [...P].sort((m,n)=>m.x-n.x))if(Math.abs(r.y-y)<34&&x<r.x+r.w+12&&x+w+12>r.x)x=r.x+r.w+12;return x+w<=XF?x:null;};
  L.forEach(({l,w})=>{let y=Math.min(l.y,b),x=cabe(y,w);
    if(x==null)for(const q of P.flatMap(r=>[r.y-34.01,r.y+34.01]).filter(q=>q>=a&&q<=b).sort((m,n)=>Math.abs(m-l.y)-Math.abs(n-l.y))){const z=cabe(q,w);if(z!=null){x=z;y=q;break;}}
    P.push({l,w,y,x:x??Math.max(16,XF-w)});});
  return P;}
// Cotações na faixa da direita: 17 px entre uma e outra, com a de referência parada no lugar
function separa(L,fixa,a,b){
  L.sort((m,n)=>m.y-n.y||(m.yv??m.y)-(n.yv??n.y)||String(m.id).localeCompare(String(n.id)));const f=L.indexOf(fixa);L.forEach(x=>{x.yt=x.y;});
  for(let i=f-1;i>=0;i--)L[i].yt=Math.min(L[i].y,L[i+1].yt-17);for(let i=f+1;i<L.length;i++)L[i].yt=Math.max(L[i].y,L[i-1].yt+17);
  if(L[0].yt<a){L[0].yt=a;for(let i=1;i<L.length;i++)L[i].yt=Math.max(L[i].yt,L[i-1].yt+17);}
  const u=L.length-1;if(L[u].yt>b){L[u].yt=b;for(let i=u-1;i>=0;i--)L[i].yt=Math.min(L[i].yt,L[i+1].yt-17);}
}
// Deslocamentos andam aos poucos para nada pular quando o preço cruza uma ordem
const suave=(m,id,o)=>{const a=m[id];if(!a||RM)return m[id]={...o};for(const k in o)a[k]+=(o[k]-a[k])*.22;return a;};
const soOs=(m,L)=>{for(const k in m)if(!L.some(x=>String(x.id)===k))delete m[k];};
function desenha(){
  const agora=performance.now(),ent=entrada(agora);ajusta(agora);D.xu=D.xu==null||RM||Math.abs(xAlvo()-D.xu)<.1?xAlvo():D.xu+(xAlvo()-D.xu)*.2;
  const {g,R,M:m}=D,W=375,y0=178,vao=Math.max(1,m-42-y0),np=paineis().length,alvo=np*altPain(vao,np);
  // Estudos com janela própria encolhem a área das velas por igual, sem tirar o preço do lugar relativo
  D.pt=D.pt==null||RM||Math.abs(alvo-D.pt)<.4?alvo:D.pt+(alvo-D.pt)*.2;const y1=m-42-D.pt,rv=D.rv=Math.max(.1,(y1-y0)/vao),dy=y0+(282+(m-(H-296))*(m<H-296?.42:.5)+(H-812)*.5-y0)*rv-282+D.yo*rv;D.dy=dy;D.y0=y0;D.y1=y1;g.setTransform(R,0,0,R,0,0);g.clearRect(0,0,W,H);
  g.font="400 12px 'Clear Geo'";g.textBaseline='middle';g.lineWidth=1;
  const Z=D.z,k=zY(Z)*rv*D.ek,bw=7.7*Z,Y=b=>(b-282)*k+282+D.oy+dy;D.Y=Y;D.IY=y=>(y-dy-D.oy-282)/k+282;
  g.save();g.beginPath();g.rect(0,y0,W,Math.max(0,y1-y0));g.clip();
  {const p=S.pos[TK];if(p.q)brilho(lim(Y(yPx(p.avg)),y0+16,y1-16),p.q>0?'#3EEA9B':'#F28080');}
  // linhas de preço: o intervalo se divide ou dobra conforme o zoom
  const VD='#3EEA9B',VM='#F28080',ps=S.pos[TK],cy=D.ct?ctY():null,m1=D.ez??={},m2=D.pz??={};
  const LN=[...(ps.q?[{id:'p',v:ps.avg,c:ps.q>0?VD:VM,f:'#16145B'}]:[]),...S.dt.filter(o=>o.s==='open'&&o.t===TK&&o.px).map(o=>({id:o.id,v:o.px,c:o.side==='C'?VD:VM,f:'#02004D'})).reverse()];
  LN.forEach(l=>{l.yv=Y(yPx(l.v));l.y=lim(l.yv,y0+16,y1-16);l.fora=Math.abs(l.yv-l.y);});
  const atu={id:'c',y:lim(Y(SIM[TK].cur),y0+8,y1-8)},cte=cy!=null?{id:'ct',y:cy}:null,TG=[...LN,atu,...(cte?[cte]:[])];
  separa(TG,cte||atu,y0+8,y1-8);TG.forEach(x=>{x.yt=x.y+suave(m1,x.id,{d:x.yt-x.y}).d;});soOs(m1,TG);const mk=TG.map(x=>x.yt);
  let st=40;while(st*k>70)st/=2;while(st*k<30)st*=2;
  for(let i=Math.floor((D.IY(y0)-167)/st);;i++){const b=167+i*st,y=Y(b);if(y>y1+10)break;g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(0,Math.round(y)+.5);g.lineTo(296,Math.round(y)+.5);g.stroke();g.fillStyle='rgba(194,194,212,.8)';g.textAlign='right';const pv=PX0+(279-b)*PP;if(pv>0&&y>y0+7&&y<y1-5&&mk.every(q=>Math.abs(q-y)>14))g.fillText(fm(pv),363,y);}
  g.beginPath();g.rect(0,y0,299,Math.max(0,y1-y0));g.clip();
  const N=C.length,x=i=>D.xu-(N-1-i)*bw+D.pan+D.sl*Z,cw=Math.max(1.4,6*Z),cr=Math.min(2.5,cw/5),fora=X=>X-cw/2>298;
  estudosV(g,x,Y,y0,y1,1);
  if(S.gt!=='candle')tracado(g,x,bw,Y,y0,y1,ent);
  else for(let i=N-1,j=0;i>=0;i--){const X=x(i);if(X<-cw)break;if(fora(X))continue;const q=naEntrada(ent,j++);if(!q)continue;const c=C[i],up=c.c<=c.o,me=Y((c.o+c.c)/2),yq=q<1?y=>me+(Y(y)-me)*q:Y,a=yq(Math.min(c.o,c.c)),b=yq(Math.max(c.o,c.c));g.globalAlpha=q*(X>288?Math.max(0,Math.min(1,(298+cw/2-X)/(10+cw/2))):1);g.strokeStyle='#8B8AAD';g.beginPath();g.moveTo(X,yq(c.h));g.lineTo(X,yq(c.l));g.stroke();g.fillStyle=up?'#2CC98D':'#D9717A';g.beginPath();g.roundRect(X-cw/2,a,cw,Math.max(1.5,b-a),cr);g.fill();}
  g.globalAlpha=1;estudosV(g,x,Y,y0,y1);g.restore();
  estudosP(g,x,bw,y1,m-42);
  g.save();g.beginPath();g.rect(0,m-40,299,40);g.clip();
  if(!S.est.vol)for(let i=N-1;i>=0;i--){const X=x(i);if(X<-cw)break;if(fora(X))continue;const c=C[i],w=Math.max(1.2,5*Z);g.fillStyle=c.c<=c.o?'rgba(62,234,155,.36)':'rgba(242,128,128,.36)';g.fillRect(X-w/2,m-20-c.v,w,c.v);}
  g.restore();
  const rot=eixo(bw);g.textAlign='left';g.fillStyle='#C2C2D4';const re=ent==null?1:lim(ent/300,0,1);for(let i=N-1;i>=0;i--){const X=x(i);if(X<-12)break;if(X>=292||D.vt&&X<54)continue;const s=rot(i);if(s&&X-2+g.measureText(s).width<322){g.globalAlpha=re*lim((X+12)/16,0,1);g.fillText(s,X-2,m-11);}}g.globalAlpha=1;
  const LG=!!$('.lgd',D.el)?.firstChild,el={};$$('.pils .cp',D.el).forEach(e=>{el[e.dataset.o]=e;});const PL=coloca(LN.filter(l=>el[l.id]).sort((m,n)=>n.fora-m.fora).map(l=>({l,w:el[l.id].offsetWidth})),y0+(LG?42:16),y1-(D.vt&&!np?24:16));
  PL.forEach(({l,w,x,y})=>{const e=el[l.id],s=suave(m2,l.id,{x,d:y-l.y}),yy=l.y+s.d;e.classList.toggle('sob',cy!=null&&Math.abs(yy-cy)<54);e.style.transform=`translate(${(s.x-16).toFixed(2)}px,${(yy-16).toFixed(2)}px)`;l.xa=s.x+w+4;l.ya=yy;});soOs(m2,LN);
  LN.forEach(l=>{g.globalAlpha=1-.6*lim(l.fora/24,0,1);traco(l.xa??200,303,l.y,l.c,l.ya);});g.globalAlpha=1;LN.forEach(l=>etq(l.yt,l.c,l.f,fm(l.v),l.y));
  traco(0,303,atu.y,'#fff');etq(atu.yt,'#fff','#16145B',fm(S.px),atu.y);
  if(cte){g.globalAlpha=D.ct.vivo?.7:1;traco(0,375,cy,'#fff');etq(cte.yt,'#16145B','#fff',fm(D.ct.px),cy);g.globalAlpha=1;$('.ctp',D.el).style.transform=`translateY(${cy}px)`;}
  {const h=$('.cth',D.el);if(h){h.hidden=!!D.ct;h.style.transform=`translate(250px,${lim(atu.y+56,y0+30,y1-30)}px)`;}}
}
const lim=(y,a,b)=>Math.max(a,Math.min(b,y));
// ya é a altura da etiqueta: fora da linha do preço, o tracejado desce ou sobe até ela
function traco(a,b,y,c,ya){const g=D.g,Y=Math.round(y)+.5;g.strokeStyle=c;g.setLineDash([4,4]);g.beginPath();if(ya!=null&&Math.abs(ya-y)>1.5){g.moveTo(a,ya);g.lineTo(Math.min(b-4,a+6+Math.abs(ya-y)*.45),Y);}else g.moveTo(a,Y);g.lineTo(b,Y);g.stroke();g.setLineDash([]);}
// A ponta marca o preço exato mesmo quando a cotação sai do lugar para não cobrir outra
function etq(y,bg,fg,tx,yr=y){const g=D.g;g.fillStyle=bg;g.beginPath();g.moveTo(303.5,yr);g.lineTo(310.5,y-6);g.lineTo(310.5,y+6);g.closePath();g.fill();g.beginPath();g.roundRect(310,y-8,65,16,4);g.fill();g.fillStyle=fg;g.font="500 12px 'Clear Geo'";g.textAlign='right';g.textBaseline='middle';g.fillText(tx,372.5,y+.5);}
function brilho(y,c){const g=D.g;[[-87,y],[462,y]].forEach(([x,yy])=>{const r=g.createRadialGradient(x,yy,0,x,yy,170);r.addColorStop(0,c+'2E');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(x-170,yy-170,340,340);});}

/* Book de ofertas (Figma 35:115050 e 35:115347): o ícone troca o gráfico pela tabela e vira o ícone do gráfico para voltar.
   São 27 linhas de 40 px, compra à esquerda e venda à direita; a barra cresce do centro conforme a quantidade. */
const LVN=27,LV={},qtdL=n=>n<1000?String(n):fm(n/1000,1)+(LANG==='en'?'':' ')+t('mil');
const livroH=()=>`<div class="lvr" role="table" aria-label="${t('Ofertas')} ${TK}"><div class="lvh" role="row">${['Qtd','Compra','Venda','Qtd'].map(x=>`<span role="columnheader">${t(x)}</span>`).join('')}</div><div class="sy lvs" tabindex="0"><div>${Array.from({length:LVN},(x,i)=>`<div class="lvl" role="row" style="--i:${i}"><span class="c" role="none"><i></i><b role="cell"></b><em role="cell"></em></span><span class="v" role="none"><i></i><em role="cell"></em><b role="cell"></b></span></div>`).join('')}</div></div></div>`;
// Quanto mais longe do preço, maior a fila: é o que se espera de um book
const sorteia=i=>Math.max(30,Math.round((260+i*52)*(.35+Math.random()*1.5)/10)*10);
function livro(n){if(n<(D.lt||0))return;D.lt=n+360;
 const L=LV[TK]??={c:Array.from({length:LVN},(x,i)=>sorteia(i)),v:Array.from({length:LVN},(x,i)=>sorteia(i))},T=$$('.lvl',D.el);
 if(D.lv)for(let j=0;j<5;j++){const i=Math.floor(Math.pow(Math.random(),1.6)*LVN);L[Math.random()<.5?'c':'v'][i]=sorteia(i);}D.lv=1;
 const mx=Math.max(...L.c,...L.v),poe_=(e,x)=>{if(e.textContent!==x)e.textContent=x;};
 T.forEach((r,i)=>[['c',S.px-5*i],['v',S.px+5*(i+1)]].forEach(([k,p],j)=>{const e=r.children[j],q=L[k][i],w=Math.max(4,Math.round(q/mx*140));poe_($('b',e),qtdL(q));poe_($('em',e),fm(p));
  const c=`inset(0 ${j?187.5-w:0}px 0 ${j?0:187.5-w}px round ${j?'0 8px 8px 0':'8px 0 0 8px'})`,b=e.firstElementChild;if(b.dataset.w!==String(w)){b.dataset.w=w;b.style.clipPath=c;}}));}
A.dtBook=(x,b)=>{if(!D)return;padOff();S.bk=!S.bk;D.fr?.();D.za=null;D.el.classList.toggle('lv',S.bk);b.innerHTML=ic(S.bk?'candle':'book');b.setAttribute('aria-label',t(S.bk?'Gráfico':'Ofertas'));troca(b);
 if(S.bk){TP?.remove();TP=null;$('.lvs',D.el).scrollTop=0;D.lt=0;livro(performance.now());}poe();};

const sinal=n=>`<span class="${n<0?'dn':n?'up':''}">${Math.abs(n)>=.005?'<i class="tri"></i>':''}R$ ${fm(Math.abs(n))}</span>`;
// Distância até o stop mais próximo que reduz a posição
const distStop=k=>{const p=S.pos[k],L=p.q?S.dt.filter(o=>o.s==='open'&&o.t===k&&o.tp==='stop'&&o.side===(p.q>0?'V':'C')):[];return L.length?Math.min(...L.map(o=>Math.abs(o.px-S.pxs[k])))*Math.abs(p.q)*TKS[k].mul:null;};
function medidas(){if(!D)return;valoresE();const g=k=>$(`[data-m=${k}]`,D.el),p=S.pos[TK];g('q').innerHTML=`<span class="tag ${p.q>0?'g':p.q<0?'r':''}">${contr(p.q)}</span>`;g('ra').innerHTML=v(sinal(p.q?posOpen(TK):0));g('rd').innerHTML=v(sinal(posDia(TK)));g('ds').innerHTML=(d_=>d_==null?'-':v(brl(d_)))(distStop(TK));g('gl').innerHTML=v(brl(garLivre()));{const o=$('[data-o]',D.el),c=varDT(TK);if(o){o.textContent=(c<0?'-':'+')+fm(Math.abs(c))+'%';o.className=c<0?'dn':'up';}}
  const pq=$('[data-pq]',D.el),pr=$('[data-pr]',D.el);if(pq&&p.q){pq.textContent=Math.abs(p.q)+' '+lado(p.q);const r=posOpen(TK),pts=Math.round((S.px-p.avg)*Math.sign(p.q)),neg=S.pts?pts<0:r<-.004;
   pr.textContent=(neg?'- ':'')+(S.pts?fm(Math.abs(pts),0)+' pts':'R$ '+fm(Math.abs(r)));pr.classList.toggle('rr',neg);pr.setAttribute('aria-label',t('Resultado aberto')+': '+pr.textContent);}}
function pils(nova_,nid){if(!D)return;const p=S.pos[TK],O=S.dt.filter(o=>o.s==='open'&&o.t===TK);
 $('.pils',D.el).innerHTML=(p.q?`<div class="cp ${nova_?'nv1':''}" data-o="p"><span class="ch ${p.q>0?'':'v'}">${ic('wallet','',16)}<b data-pq></b></span><button class="ch" data-a="dtPts" data-pr></button><button class="cx" data-a="dtX" aria-label="${t('Zerar')}">${ic('close')}</button></div>`:'')
  +O.map(o=>`<div class="cp ${o.id===nid?'nv1':''}" data-o="${o.id}"><button class="ch ${o.side==='C'?'':'v'}" data-a="nd">${lado(o.side==='C'?1:-1)} ${t(o.tp==='stop'?'Stop':'Limitada')} ${o.q}</button><button class="cx" data-a="dtCancU" data-v="${o.id}" aria-label="${t('Cancelar ordem')}">${ic('close')}</button></div>`).join('');medidas();}
function pintaD(){if(!D)return;const s=D.s.b,g=x=>$(`[data-x=${x}]`,D.el),pad=PAD&&D.el.contains(PAD.el)?PAD.el.dataset.f:'',car='<i class="car"></i>';g('q').innerHTML=s.q+(pad==='q'?car:'');g('px').innerHTML=(s.mkt?t('A mercado'):fm(s.px))+(pad==='px'?car:'');g('pxi').innerHTML=s.mkt?`<span class="pm">${ic('edit')}</span>`:`<button class="pm" data-a="dtMkt" aria-label="${t('A mercado')}">${ic('close')}</button>`;$$('[data-a=dtOrd]',D.el).forEach(b=>b.setAttribute('aria-disabled',!s.q));if(D.ct){if(s.mkt)ctTira();else{D.ct.px=s.px;ctPinta();}}}
const abreD=on=>{if(!D)return;const d0=D;if(on&&D.top!==FULL())vai(FULL(),240);D.pl?.();D.pl=tween(D.lift,on?PADH-38:0,320,x=>{d0.lift=x;if(D===d0)poe();});};
A.dtQ=(x,b)=>{const s=D.s.b;padOn({el:b,tipo:'int',val:()=>s.q,set:n=>{s.q=Math.min(999,n);pintaD();},done:()=>{if(!s.q)s.q=1;pintaD();},abre:abreD});pintaD();};
A.dtPx=(x,b)=>{const s=D.s.b;if(s.mkt)s.px=S.px;s.mkt=false;padOn({el:b,tipo:'money',val:()=>s.px,set:n=>{s.px=n;pintaD();},done:()=>{if(!s.px)s.mkt=true;pintaD();},abre:abreD});pintaD();};
A.dtMkt=()=>{D.s.b.mkt=true;D.s.b.tp=null;padOff();pintaD();};A.dtMais=()=>{const s=D.s.b;s.q=Math.min(999,s.q+1);pintaD();};A.dtMenos=()=>{const s=D.s.b;s.q=Math.max(1,s.q-1);pintaD();};

/* Ordens */
const TB=()=>Math.max(120,H-D.M+30);
A.dtOrd=sd=>{padOff();const s=D.s.b;if(faltaGar(TK,sd==='C'?s.q:-s.q))return toast(t('Garantia livre insuficiente para essa quantidade.'),{err:1,bottom:TB()});s.sd=sd;s.tp=D.ct?ctTipo(sd,D.ct.px):null;if(S.skip){envia();return;}const c=sd==='C';
 sheet(`<h3 style="margin-bottom:12px">${tw(c?'Confirmar compra de WDOF26':'Confirmar venda de WDOF26')} ${s.mkt?(LANG==='en'?'at market':'a mercado'):t('a')+' '+fm(s.px)}</h3>${kv(t('Quantidade'),`<span class="tag ${c?'g':'r'}">${s.q}${LANG==='en'?(c?'B':'S'):sd}</span>`)}${kv(t('Validade'),t(s.mkt?'Executa ou cancela':'Hoje'))}<div class="ln" style="margin:8px 0"></div>${kv(t('Garantia livre'),v(brl(garLivre())))}${chaveSkip()}<div style="display:flex;margin-top:12px">${bt('Confirmar','dtConf')}</div>`);};
A.dtSkip=(x,b)=>{S.skip=!S.skip;b.setAttribute('aria-checked',S.skip);};
A.dtConf=(x,b)=>gira(b,700,()=>closeSheet(envia));
function envia(){if(!D)return;const s=D.s.b,k=TK,ct=!!s.tp,c=s.sd==='C',mk=s.mkt||(s.tp==='stop'?(c?s.px<=S.px:s.px>=S.px):(c?s.px>=S.px:s.px<=S.px)),o=nova(k,s.q,s.mkt?S.px:s.px,s.sd,'open');if(s.tp==='stop'&&!s.mkt)o.tp='stop';toast(tw('Ordem de WDOF26 enviada.'),{bottom:TB(),act:'verOrdem',v:o.id,ms:mk?6000:3600});
 if(!mk){S.dt.unshift(o);pils(0,o.id);}
 else{S.dt.unshift({...o,s:'env',...(s.mkt?{mkt:1}:{env:s.px})});const id=o.id;later(()=>{const r=S.dt.find(x=>x.id===id);r.s='exec';r.f=r.q;r.px=S.pxs[k];exec(k,c?r.q:-r.q,r.px);execDT(k,id,1);guiaFeito('ordem',1);},1300);}
 s.mkt=true;s.tp=null;pintaD();if(ct)guiaFeito('chart',1);}
ST.env=['b','Aberto'];
// Depois de executar: atualiza a tela da vez, avisa e guarda
function execDT(k,id,troca){salva();const m=t('Ordem de WDOF26 executada.').replace('WDOF26',k),s=stack.at(-1);if(D&&TK===k)pils(1);else atualizaRaiz();if(['ordemDet','dispo'].includes(s.n)&&!SH)atualiza(s);
 if(troca&&D&&s===D.s&&!SH)toast(m,{bottom:TB(),act:'verOrdem',v:id,troca:1});else avisa(m,id);}
function executaLimites(){S.dt.forEach(o=>{if(o.s!=='open')return;const p=S.pxs[o.t];if((o.tp==='stop')!==(o.side==='C')?p<=o.px:p>=o.px){o.s='exec';o.f=o.q;exec(o.t,o.side==='C'?o.q:-o.q,o.px);later(()=>execDT(o.t,o.id),0);}});}
const confirma=(tt,rs,a)=>sheet(`<h3>${tw(tt)}</h3><p class="s14 mut" style="margin:4px 0 12px">${t('Essa ação não poderá ser desfeita.')}</p>${rs}<div style="display:flex;margin-top:16px">${bt('Confirmar',a)}</div>`);
const aviso=m=>toast(tw(m),{bottom:TB()});
A.dtZerar=()=>{padOff();const p=S.pos[TK];if(!p.q)return aviso('Você não tem posição aberta em WDOF26.');confirma('Zerar posição de WDOF26?',kv(t('Posição'),`<span class="tag ${p.q<0?'r':'g'}">${contr(p.q)}</span>`)+kv(t('Resultado'),sinal(posOpen(TK))),'dtZConf');};
A.dtZConf=(x,b)=>gira(b,800,()=>{zeraWdo();closeSheet(()=>{pils();aviso('Posição de WDOF26 zerada.');});});
A.dtInverter=()=>{padOff();const p=S.pos[TK];if(!p.q)return aviso('Você não tem posição aberta em WDOF26.');confirma('Inverter posição de WDOF26?',kv(t('Posição atual'),`<span class="tag ${p.q<0?'r':'g'}">${contr(p.q)}</span>`)+kv(t('Nova posição'),`<span class="tag ${p.q>0?'r':'g'}">${contr(-p.q)}</span>`),'dtIConf');};
A.dtIConf=(x,b)=>gira(b,800,()=>{const q=S.pos[TK].q;S.dt.unshift(nova(TK,2*q,S.px,q>0?'V':'C','exec'));exec(TK,-2*q,S.px);closeSheet(()=>{pils(1);aviso('Posição de WDOF26 invertida.');});});
A.dtCancelar=()=>{padOff();const L=S.dt.filter(o=>o.s==='open'&&o.t===TK);if(!L.length)return aviso('Você não tem ordens abertas em WDOF26.');L.forEach(o=>o.s='canc');pils();aviso('Ordens abertas canceladas.');};
A.dtCancU=id=>{padOff();const go=()=>{const o=S.dt.find(x=>x.id==id);if(o&&o.s==='open')o.s='canc';pils();aviso('Ordem de WDOF26 cancelada.');};if(S.skip)return go();A.dtCancU.go=go;
 sheet(`<h3>${tw('Deseja cancelar sua ordem de WDOF26?')}</h3><p class="s14 mut" style="margin:4px 0 8px">${t('Essa ação não poderá ser desfeita.')}</p>${chaveSkip()}<div style="display:flex;gap:16px;margin-top:12px">${bt('Manter','closeSheet','s grow')}${bt('Cancelar ordem','dtCConf','p grow')}</div>`);};
A.dtCConf=(x,b)=>gira(b,800,()=>closeSheet(A.dtCancU.go));
const chaveSkip=()=>`<button class="kv" style="width:100%;height:48px" role="switch" aria-checked="${S.skip}" data-a="dtSkip"><span>${t('Desativar mensagem de confirmação')}</span><span class="sw"></span></button>`;
// X da posição: zera e cancela as ordens abertas do ativo
A.dtX=()=>{padOff();if(S.skip)return zeraTudo();sheet(`<h3>${tw('Deseja zerar sua posição e cancelar as ordens de WDOF26?')}</h3><p class="s14 mut" style="margin:4px 0 8px">${t('Essa ação não poderá ser desfeita.')}</p>${chaveSkip()}<div style="display:flex;gap:16px;margin-top:12px">${bt('Manter','closeSheet','s grow')}${bt('Zerar e cancelar','dtXConf','p grow')}</div>`);};
A.dtXConf=(x,b)=>gira(b,800,()=>closeSheet(zeraTudo));
function zeraTudo(){zeraWdo();S.dt.forEach(o=>{if(o.s==='open'&&o.t===TK)o.s='canc';});pils();if(D)aviso('Posição de WDOF26 zerada e ordens em aberto canceladas.');}
// Tocar no resultado alterna entre R$ e pontos
A.dtPts=()=>{S.pts=!S.pts;medidas();};

/* Chart trading (Figma 612:505023 e 612:504990): segurar no gráfico abre a linha no preço do dedo, com compra acima
   e venda abaixo dela. A alça redonda (ou a própria linha) arrasta o preço, que é o mesmo do campo Preço da boleta. */
// Compra abaixo do preço atual é limitada, acima é stop; na venda, o contrário
const ctTipo=(sd,px)=>(sd==='C')===(px<S.px)?'lim':'stop';
const ctLim=y=>lim(y,D.y0+32,D.y1-36);
const ctY=()=>ctLim(D.Y(yPx(D.ct.px)));
const ctPx=y=>Math.max(5,Math.round((PX0+(279-D.IY(ctLim(y)))*PP)/5)*5);
const ctTx=sd=>lado(sd==='C'?1:-1)+' '+t(ctTipo(sd,D.ct.px)==='stop'?'Stop':'Limitada');
const ALCA='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8.3335 2.66797L8.68468 3.01886L11.3335 5.66546L10.6311 6.36725L8.3335 4.07154L6.03587 6.36725L5.3335 5.66546L7.98231 3.01886L8.3335 2.66797ZM7.98231 12.9837L5.3335 10.3371L6.03587 9.63536L8.3335 11.9311L10.6311 9.63536L11.3335 10.3371L8.68468 12.9837L8.3335 13.3346L7.98231 12.9837Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>';
function ctPinta(){if(!D?.ct)return;const e=$('.ctp',D.el),c=D.ct,q=D.s.b.q;
 if(e.hidden){e.hidden=false;e.innerHTML=['C','V'].map(sd=>`<button class="co" data-a="ctOrd" data-v="${sd}"><span>${ctTx(sd)}</span><i>${q}</i></button>`).join('')+`<div class="cta" role="slider" tabindex="0" aria-orientation="vertical" aria-label="${t('Preço da ordem')}">${ALCA}</div>`;if(D.y0!=null)e.style.transform=`translateY(${ctY()}px)`;}
 e.classList.toggle('vivo',!!c.vivo);e.classList.toggle('mv',!!c.mv);
 $$('.co',e).forEach(b=>{const [a,n]=b.children,tx=ctTx(b.dataset.v);if(a.textContent!==tx){const w=a.offsetWidth;a.textContent=tx;an(a,[{width:w+'px'},{width:a.offsetWidth+'px'}],220);}if(n.textContent!==String(q))n.textContent=q;});
 const h=$('.cta',e);h.setAttribute('aria-valuenow',c.px);h.setAttribute('aria-valuetext',fm(c.px));}
function ctAbre(px,vivo){padOff();const s=D.s.b;D.ct={px,vivo,antes:D.ct?.antes||{mkt:s.mkt,px:s.px}};s.mkt=false;s.px=px;pintaD();}
function ctMove(px){if(!D?.ct||px===D.ct.px)return;D.s.b.px=px;pintaD();}
function ctTira(){if(!D?.ct)return;D.ct=null;const e=$('.ctp',D.el),c=e.cloneNode(true);c.inert=true;e.after(c);an(c,[{opacity:1},{opacity:0}],180,{fill:'forwards'}).onfinish=()=>c.remove();e.hidden=true;e.innerHTML='';}
// Fechar sem enviar devolve a boleta ao estado de antes
A.ctX=()=>{if(!D?.ct)return;const s=D.s.b,a=D.ct.antes;s.mkt=a.mkt;s.px=a.px;s.tp=null;ctTira();pintaD();};
A.ctOrd=sd=>{if(D?.ct&&!D.ct.vivo)A.dtOrd(sd);};

let LP=null;const engole=()=>{noclick=true;setTimeout(()=>{noclick=false;},0);};
addEventListener('pointerdown',e=>{if(e.button||pinca||!D||stack.at(-1)!==D.s||SH||D.y0==null)return;const p=pt(e);
 if(e.target.closest?.('.dtk .cta')){if(!D.ct)return;LP={on:1,p0:p,off:p.y-ctY()};D.ct.mv=1;ctPinta();return;}
 if(e.target.closest?.('.dtk .co')){if(D.ct&&!D.ct.vivo)LP={p0:p,off:p.y-ctY(),op:1};return;}
 if(!e.target.closest?.('.dtk canvas')||p.y<D.y0||p.y>D.y1||p.x>300)return;
 const dif=D.ct?p.y-ctY():99;LP={p0:p,fecha:!!D.ct,off:Math.abs(dif)<=18?dif:null};
 LP.tm=setTimeout(()=>{if(!LP||!D)return;LP.on=1;if(LP.off!=null){D.ct.mv=1;ctPinta();}else ctAbre(ctPx(p.y),1);},320);},true);
addEventListener('pointermove',e=>{if(!LP||pinca)return;const p=pt(e),dx=Math.abs(p.x-LP.p0.x),dy=Math.abs(p.y-LP.p0.y);
 if(!LP.on&&LP.off!=null&&D?.ct&&dy>5&&dy>=dx){clearTimeout(LP.tm);LP.on=1;D.ct.mv=1;}
 if(LP.on){ctMove(ctPx(p.y-(LP.off||0)));return;}
 if(Math.hypot(dx,dy)>7){clearTimeout(LP.tm);LP=null;}});
addEventListener('pointerup',()=>{if(!LP)return;const l=LP;LP=null;clearTimeout(l.tm);
 if(l.on&&D?.ct){D.ct.vivo=0;D.ct.mv=0;ctPinta();engole();}
 else if(l.fecha&&D){A.ctX();engole();}});
addEventListener('pointercancel',()=>{if(!LP)return;clearTimeout(LP.tm);if(D?.ct?.vivo)A.ctX();else if(D?.ct){D.ct.mv=0;ctPinta();}LP=null;});
addEventListener('keydown',e=>{if(!D?.ct||!e.target.closest?.('.cta'))return;const n={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(!n)return;e.preventDefault();ctMove(ctPx(D.Y(yPx(D.ct.px+n*(e.shiftKey?500:100)))));});
