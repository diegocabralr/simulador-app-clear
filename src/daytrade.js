/* Boleta Day Trade: gráfico vivo, folha arrastável, ordens e posição */
// Candles medidos no Figma: x, y do corpo, altura, sobe(1)/desce(0)
const CND=[[3,456,24,1],[10,447,29,1],[18,434,25,0],[25,439,26,0],[33,420.7,28.4,1],[40.7,398.9,44.1,1],[48.4,408.4,35.5,0],[56.1,419.7,34.1,0],[63.7,432.5,29.8,1],[71.4,404,46.9,1],[79,391,46.9,1],[87,361,26,1],[94,370,25,0],[102,377,26,0],[110,390,24,1],[117.5,395.1,18.5,0],[125.2,366.1,35.5,0],[132.9,336,54,1],[140.6,364.5,21.3,1],[148.3,286.4,103.8,1],[156,226.8,85.3,1],[164,223,25,0],[171,233,25,0],[179,233,24,1],[187,195.7,61.1,1],[194.7,209.3,32.7,1],[202.4,201.4,28.4,1],[210,194,79.6,0],[217.7,245,58,0],[226,302.3,35.5,0],[233.7,301.6,22.7,0],[241.2,281,31.3,1]];
let PX0=540587.29,PP=62.5,OF=2.29;const yPx=p=>279+(PX0-p)/PP,pxY=y=>Math.round((PX0+(279-y)*PP-OF)/5)*5+OF;
// Cada contrato guarda as próprias velas; trocar de contrato troca escala e preço
let CS={};const aplica=()=>{const s=TKS[TK];PX0=s.px0;PP=s.pp;OF=s.of;};
function usaTK(k){if(TK===k&&C.length)return;CS[TK]=C;TK=k;aplica();if(CS[k])C=CS[k];else{semeia(TKS[k].seed);CS[k]=C;}}
const tw=s=>t(s).replace(/WDOF26/g,TK);
let C=[],semente=7;const rnd=()=>(semente=(semente*9301+49297)%233280)/233280;
function semeia(sd){if(sd==null){CS={};TK='WDOF26';aplica();sd=TKS.WDOF26.seed;}semente=sd;const h=[];let y=470;for(let i=0;i<90;i++){const a=y,b=Math.min(520,Math.max(380,y+(rnd()-.47)*34));h.unshift({o:b,c:a,h:Math.min(a,b)-4-rnd()*7,l:Math.max(a,b)+4+rnd()*7,v:5+rnd()*12});y=b;}
  C=h.concat(CND.map(([,yy,hh,u])=>({o:u?yy+hh:yy,c:u?yy:yy+hh,h:yy-4-rnd()*8,l:yy+hh+4+rnd()*8,v:6+rnd()*12})));}
let D=null;const FULL=()=>H-252,MID=()=>H-203,MIN=()=>H-132;
const metH=()=>[['Quantidade','q'],['Res. Aberto','ra'],['Res. Dia','rd'],['Distância p/stop','ds'],['Garantia livre','gl']].map(([l,k])=>`<div><span>${t(l)}</span><b data-m="${k}"></b></div>`).join('');
const topoDT=p=>`<div class="top">${icb('close','back','Fechar')}${abas(p)}${icb('dots','nd','Mais')}</div>`;
V.dtk=(p,s)=>{p.k??='WDOF26';p.tabs??=[p.k];usaTK(p.k);if(!p.ok)return `<div class="dtbg"></div>${topoDT(p)}<div class="sk" aria-busy="true">${[[16,114,96,16],[16,138,343,24],[16,170,343,24],[16,H-250,78,32],[104,H-250,78,32],[192,H-250,78,32],[280,H-250,78,32],[16,H-200,343,64],[16,H-120,166,48],[194,H-120,166,48]].map(r=>`<i style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px"></i>`).join('')}<span style="position:absolute;left:50%;top:44%;margin-left:-12px">${SPIN}</span></div>`;
 const st=s.b??={q:1,mkt:true,px:PX0};
 return `<div class="dtbg"></div><canvas data-drag="pan" aria-label="${TK}"></canvas>${topoDT(p)}
 <div class="ohlc sx">${(o=>`<span>${t('Abr')} <b>${o[0]}</b></span><span>${t('Máx')} <b>${o[1]}</b></span><span>${t('Mín')} <b>${o[2]}</b></span><span>${t('Fch')} <b>${o[3]}</b></span><b class="up">${o[4]}</b>`)(TKS[TK].ohlc)}</div>
 <div class="tl1"><button class="chip" data-a="nd">1h${ic('chevd')}</button><button class="chip" data-a="nd">${ic('candle')}${ic('chevd')}</button><span class="grow"></span><button class="ic" data-a="nd" aria-label="Gamer" style="box-shadow:0 0 0 1.5px #fff">${ic('gamepad')}</button><button class="ic" data-a="nd" aria-label="${t('Ofertas')}">${ic('book')}</button><button class="chip" data-a="nd">${ic('quick')}${t('Rápida')}${ic('chevd')}</button></div>
 <div class="pils"></div><div class="ctp" hidden></div><i class="cth" aria-hidden="true"></i><button class="zm" data-a="dtZoom" aria-label="${t('Voltar ao zoom original')}" hidden></button><button class="ic exp" data-a="dtFull" aria-label="${t('Gráfico inteiro')}">${ic('full')}</button>
 <div class="met sx" data-drag="dt">${metH()}</div>
 <div class="dsh" data-drag="dt"><div class="inn"><div class="q3">${['Zerar','Inverter','Cancelar'].map(x=>`<button class="bt q" data-a="dt${x}"><span class="lb">${t(x)}</span></button>`).join('')}</div>
 <div class="f2"><div class="box" data-a="dtQ" data-f="q" role="button" tabindex="0"><span class="fl" style="left:20px">${t('Quantidade')}</span><b data-x="q"></b><span class="e"></span><button class="pm up2" style="color:var(--pri)" data-a="dtMenos" aria-label="${t('Diminuir')}">${ic('minus')}</button><button class="pm" style="color:var(--pri)" data-a="dtMais" aria-label="${t('Aumentar')}">${ic('plus')}</button></div>
 <div class="box" data-a="dtPx" data-f="px" role="button" tabindex="0"><span class="fl" style="left:20px">${t('Preço')}</span><b data-x="px"></b><span class="e"></span><span data-x="pxi"></span></div></div>
 <div class="b2">${bt('Vender','dtOrd','sell','V')}${bt('Comprar','dtOrd','buy','C')}</div></div><i class="gb"></i></div>`;};
M.dtk=s=>{
  if(!s.p.ok){later(()=>{if(!stack.includes(s))return;s.p.ok=true;s.el.innerHTML=V.dtk(s.p,s);M.dtk(s);const x=$('.dsh',s.el);an(x,[{transform:'translateY(100%)'},{transform:'none'}],480);an($('.met',s.el),[{transform:'translateY(240px)'},{transform:'none'}],480);},1150);return;}
  D?.para?.();const cv=$('canvas',s.el),top=s.top??FULL();D={s,el:s.el,cv,g:cv.getContext('2d'),top,lift:0,pan:s.pan||0,z:s.z||1,oy:s.oy||0,sl:0,cur:yPx(S.px),tg:yPx(S.px),tn:0,tc:performance.now()+9000,vivo:true};
  s.fit=()=>{if(D?.s!==s)return;const R=Math.min(3,(devicePixelRatio||1)*K*1.1);cv.width=375*R;cv.height=H*R;cv.style.width='375px';cv.style.height=H+'px';D.R=R;if(!D.livre)D.top=Math.max(FULL(),Math.min(H,D.top));poe();};
  D.para=()=>{D.vivo=false;s.pan=D.pan;s.z=D.z;s.oy=D.oy;};s.off=()=>{D?.para();D=null;};s.up=()=>{s.top=D?.top;const ct=D?.ct;s.el.innerHTML=V.dtk(s.p,s);M.dtk(s);if(ct&&D&&!ct.vivo&&!s.b.mkt){D.ct=ct;ctPinta();}};
  s.fit();pintaD();pils();const dd=D;const loop=n=>{if(!dd.vivo)return;if(!document.hidden&&stack.at(-1)===s)quadro(n);requestAnimationFrame(loop);};requestAnimationFrame(loop);
  if(!M.dtk.dica&&!G){M.dtk.dica=1;later(()=>{if(D===dd&&!dd.ct&&!SH&&!G){dica(matchMedia('(pointer:coarse)').matches?'Dois dedos dão zoom, segurar cria uma ordem':'Role para zoom, segure para criar ordem');TP.style.bottom=H-D.y1+12+'px';}},900);}
};
// Posição da folha define o resto da tela
function poe(){if(!D)return;const e=D.el,tp=D.top,L=D.lift,sh=$('.dsh',e);D.M=Math.min(tp-44,H-80)-L;sh.style.top=tp+'px';sh.style.bottom=L?L+'px':'0';if(L)sh.style.top=tp-L+'px';
  $('.met',e).style.top=D.M+'px';$('.exp',e).style.top=$('.zm',e).style.top=D.M-46+'px';const o=(a,x)=>Math.max(0,Math.min(1,1-(tp-a)/x)),q=$('.q3',e),f=$('.f2',e),b=$('.b2',e);
  [[q,o(FULL(),30)],[f,o(MID(),40)],[b,o(MIN(),50)]].forEach(([x,k])=>{x.style.opacity=k;x.style.visibility=k<.05?'hidden':'';});q.style.transform=`translateY(${(tp-FULL())*.6}px)`;f.style.transform=`translateY(${Math.max(0,tp-MID())*.6}px)`;sh.style.visibility=tp>=H-2?'hidden':'';const ex=tp>=H-2;if(D.ex!==ex){const b=$('.exp',e),pv=D.ex;D.ex=ex;b.innerHTML=ic(ex?'reduz':'full');b.setAttribute('aria-label',t(ex?'Reduzir gráfico':'Gráfico inteiro'));if(pv!=null)an($('svg',b),[{transform:'scale(.4) rotate(-90deg)',opacity:0},{transform:'none',opacity:1}],240);}}
function vai(a,ms=420){if(!D)return;D.pa?.();D.livre=true;const d0=D;D.pa=tween(D.top,a,ms,x=>{if(D===d0){D.top=x;poe();}},()=>{d0.livre=false;if(a>=H-2)guiaFeito('grafico',1);guiaTick();});}
DRAG.dt={ax:'y',start:()=>{padOff();D.pa?.();D.livre=true;return D.top;},move:(x,y,s)=>{let a=s+y;if(a<FULL())a=FULL()-Math.pow(FULL()-a,.6);D.top=Math.min(H,a);poe();},end:(a,b)=>{const P=[FULL(),MID(),MIN(),H],t0=D.top;let i=P.reduce((m,p,j)=>Math.abs(p-t0)<Math.abs(P[m]-t0)?j:m,0);if(b>.45)i=P.findIndex(p=>p>t0+4);if(b<-.45)i=P.findLastIndex(p=>p<t0-4);if(b>1.3)i=3;if(b<-1.3)i=0;vai(P[i<0?(b>0?3:0):i],320);}};
/* Zoom do gráfico: D.z amplia o tempo (distância entre velas) e, em menor grau, o preço. D.pan e D.oy são os deslocamentos. */
const ZMIN=.45,ZMAX=4,zY=z=>z>=1?Math.pow(z,.75):Math.pow(z,.35),panMax=()=>Math.max(0,C.length*7.7*D.z-231);
// O preço só desliza até onde há velas; sem zoom e sem sobra, fica no lugar
function zLim(){D.pan=Math.max(0,Math.min(panMax(),D.pan));if(D.y0==null)return;const k=zY(D.z),o=D.dy+282;let a=D.y0-D.dy,b=D.y1-D.dy;C.forEach(c=>{a=Math.min(a,c.h-8);b=Math.max(b,c.l+8);});
 const lo=D.y1-o-(b-282)*k,hi=D.y0-o-(a-282)*k;D.oy=lo>hi?(lo+hi)/2:lim(D.oy,lo,hi);}
// Amplia mantendo parado o ponto (ax, ay) que está sob o dedo
function zEm(z,ax,ay){z=lim(z,ZMIN,ZMAX);const r=z/D.z,k0=zY(D.z),k1=zY(z),o=D.dy+282;D.pan=ax-244.2+(244.2+D.pan-ax)*r;D.oy=ay-o-(ay-o-D.oy)/k0*k1;D.z=z;zLim();zPinta();}
function zAlvo(z,ax,ay){D.za={z:lim(z,ZMIN,ZMAX),ax,ay};if(RM){zEm(D.za.z,ax,ay);D.za=null;}}
function zPinta(){const b=$('.zm',D.el),on=Math.abs(D.z-1)>.02||Math.abs(D.oy)>2;D.zv=on;if(b.hidden===on){b.hidden=!on;if(on)an(b,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],220);}const x=fm(D.z,1)+'×';if(on&&b.textContent!==x)b.textContent=x;}
A.dtZoom=()=>{if(!D)return;const d0=D,z0=D.z,p0=D.pan,o0=D.oy;D.za=null;tween(0,1,460,k=>{if(D!==d0)return;d0.z=Math.pow(z0,1-k);d0.pan=p0*(1-k);d0.oy=o0*(1-k);zPinta();},()=>{if(D===d0){D.z=1;D.pan=0;D.oy=0;zPinta();}});};
const grafOk=()=>!!D&&stack.at(-1)===D.s&&!SH&&D.y0!=null,noGraf=e=>grafOk()&&!!e.target.closest?.('.dtk canvas'),naArea=e=>{if(!grafOk()||!e.target.closest?.('.dtk')||e.target.closest('.dsh,.top,.met'))return false;const y=pt(e).y;return y>=D.y0&&y<=D.M;};
scr.addEventListener('wheel',e=>{if(!naArea(e))return;e.preventDefault();const p=pt(e),u=e.deltaMode===1?16:1;
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey){D.pan-=e.deltaX*u;zLim();return;}
 zAlvo((D.za?.z||D.z)*Math.exp(-e.deltaY*u*(e.ctrlKey?.012:.0016)),p.x,p.y);},{passive:false});
// Dois dedos: a distância entre eles é o zoom, o ponto médio arrasta
const TQ=new Map();let pinca=null,solta=false;
const meio=()=>{const [a,b]=[...TQ.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(24,Math.hypot(a.x-b.x,a.y-b.y))};};
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!naArea(e))return;if(e.isPrimary)TQ.clear();TQ.set(e.pointerId,pt(e));if(TQ.size===2){if(LP){clearTimeout(LP.tm);LP=null;}if(D.ct?.vivo)A.ctX();else if(D.ct?.mv){D.ct.mv=0;ctPinta();}D.za=null;const m=meio();pinca={d:m.d,z:D.z,x:m.x,y:m.y};solta=true;}},true);
addEventListener('pointermove',e=>{if(!TQ.has(e.pointerId))return;TQ.set(e.pointerId,pt(e));if(!pinca||TQ.size<2||!D)return;const m=meio();D.pan+=m.x-pinca.x;D.oy+=m.y-pinca.y;pinca.x=m.x;pinca.y=m.y;zEm(pinca.z*m.d/pinca.d,m.x,m.y);});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(!TQ.delete(e.pointerId))return;if(pinca){pinca=null;engole();}if(!TQ.size)setTimeout(()=>{solta=false;},0);}));
// Duplo toque aproxima no ponto tocado; no limite, volta ao original
let ult=null,tq0=null;addEventListener('pointerdown',e=>{tq0=!e.button&&noGraf(e)&&!D.ct&&!pinca&&TQ.size<2?{...pt(e),n:performance.now()}:null;if(!tq0)ult=null;},true);
addEventListener('pointerup',e=>{const a=tq0;tq0=null;if(!a||!D||D.ct)return;const p=pt(e),n=performance.now();if(n-a.n>260||Math.hypot(p.x-a.x,p.y-a.y)>8){ult=null;return;}
 if(ult&&n-ult.n<380&&Math.hypot(p.x-ult.x,p.y-ult.y)<28){ult=null;if(D.z>=ZMAX*.9)A.dtZoom();else zAlvo(D.z*1.8,p.x,p.y);}else ult={n,x:p.x,y:p.y};});
addEventListener('keydown',e=>{if(!D||stack.at(-1)!==D.s||SH||PAD||e.ctrlKey||e.metaKey||e.target.closest?.('#panel,input'))return;const f={'+':1.35,'=':1.35,'-':1/1.35}[e.key];if(f)zAlvo((D.za?.z||D.z)*f,150,(D.y0+D.y1)/2);else if(e.key==='0')A.dtZoom();});
DRAG.pan={get ax(){return d.ax;},start:()=>{D.za=null;return{p:D.pan,o:D.oy};},move:(x,y,s)=>{if(D.ct?.vivo||D.ct?.mv||pinca||solta)return;D.oy=s.o+y;D.pan=s.p+x;const p=D.pan,m=panMax();zLim();if(p<0)D.pan=-Math.pow(-p,.7);else D.pan=Math.min(m,p);zPinta();},end:v_=>{if(D.ct?.vivo||D.ct?.mv||solta)return;const d0=D,a=Math.max(0,Math.min(panMax(),D.pan+v_*160));tween(D.pan,a,420,x=>{if(!pinca&&!d0.za)d0.pan=x;});}};
A.dtFull=()=>{padOff();vai(D.top>=H-2?FULL():H);};

function quadro(n){
  if(n>D.tn){D.tn=n+520+Math.random()*500;D.tg=Math.max(215,Math.min(345,D.tg+(Math.random()-.5)*15+(282-D.tg)*.05));}
  D.cur+=(D.tg-D.cur)*.07;const u=C.at(-1);u.c=D.cur;u.h=Math.min(u.h,D.cur-2);u.l=Math.max(u.l,D.cur+2);
  if(n>D.tc){D.tc=n+12000;C.push({o:D.cur,c:D.cur,h:D.cur-2,l:D.cur+2,v:4});C.shift();D.sl=7.7;}else u.v=Math.min(17,u.v+.012);
  if(D.za&&D.y0!=null){const a=D.za,z=D.z*Math.pow(a.z/D.z,.26);if(Math.abs(Math.log(a.z/z))<.004){zEm(a.z,a.ax,a.ay);D.za=null;}else zEm(z,a.ax,a.ay);}
  D.sl*=.9;const p=pxY(D.cur);if(p!==S.px){S.px=p;if(D.ct)ctPinta();if(!(D.tm>n)){D.tm=n+240;medidas();}executaLimites();}
  desenha();
}
function desenha(){
  const {g,R,M:m}=D,dy=(m-(H-296))*(m<H-296?.42:.5)+(H-812)*.5,W=375,y0=178,y1=m-42;D.dy=dy;D.y0=y0;D.y1=y1;g.setTransform(R,0,0,R,0,0);g.clearRect(0,0,W,H);
  g.font="400 12px 'Clear Geo'";g.textBaseline='middle';g.lineWidth=1;
  const Z=D.z,k=zY(Z),bw=7.7*Z,Y=b=>(b-282)*k+282+D.oy+dy;D.Y=Y;D.IY=y=>(y-dy-D.oy-282)/k+282;
  g.save();g.beginPath();g.rect(0,y0,W,Math.max(0,y1-y0));g.clip();
  {const p=S.pos[TK];if(p.q)brilho(lim(Y(yPx(p.avg)),y0+16,y1-16),p.q>0?'#3EEA9B':'#F28080');}
  // linhas de preço: o intervalo se divide ou dobra conforme o zoom
  const mk=[D.cur,...(S.pos[TK].q?[yPx(S.pos[TK].avg)]:[]),...S.dt.filter(o=>o.s==='open'&&o.t===TK&&o.px).map(o=>yPx(o.px)),...(D.ct?[yPx(D.ct.px)]:[])].map(b=>lim(Y(b),y0+8,y1-8));
  let st=40;while(st*k>70)st/=2;while(st*k<30)st*=2;
  for(let i=Math.floor((D.IY(y0)-167)/st);;i++){const b=167+i*st,y=Y(b);if(y>y1+10)break;g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(0,Math.round(y)+.5);g.lineTo(296,Math.round(y)+.5);g.stroke();g.fillStyle='rgba(194,194,212,.8)';g.textAlign='right';if(mk.every(q=>Math.abs(q-y)>14))g.fillText(fm(PX0+(279-b)*PP),363,y);}
  g.beginPath();g.rect(0,y0,299,Math.max(0,y1-y0));g.clip();
  const N=C.length,x=i=>244.2-(N-1-i)*bw+D.pan+D.sl*Z,cw=Math.max(1.4,6*Z),cr=Math.min(2.5,cw/5),fora=X=>X-cw/2>298;
  for(let i=N-1;i>=0;i--){const X=x(i);if(X<-cw)break;if(fora(X))continue;const c=C[i],up=c.c<=c.o,a=Y(Math.min(c.o,c.c)),b=Y(Math.max(c.o,c.c));g.globalAlpha=X>288?Math.max(0,Math.min(1,(298+cw/2-X)/(10+cw/2))):1;g.strokeStyle='#8B8AAD';g.beginPath();g.moveTo(X,Y(c.h));g.lineTo(X,Y(c.l));g.stroke();g.fillStyle=up?'#2CC98D':'#D9717A';g.beginPath();g.roundRect(X-cw/2,a,cw,Math.max(1.5,b-a),cr);g.fill();}
  g.globalAlpha=1;g.restore();
  g.save();g.beginPath();g.rect(0,m-40,299,40);g.clip();
  for(let i=N-1;i>=0;i--){const X=x(i);if(X<-cw)break;if(fora(X))continue;const c=C[i],w=Math.max(1.2,5*Z);g.fillStyle=c.c<=c.o?'rgba(62,234,155,.36)':'rgba(242,128,128,.36)';g.fillRect(X-w/2,m-20-c.v,w,c.v);}
  g.restore();
  const pas=Z>=1.7?5:Z<.65?20:10;g.textAlign='left';g.fillStyle='#C2C2D4';for(let i=N-1;i>=0;i--){if((i+2)%pas)continue;const X=x(i);if(X<-40)break;if(X<(D.zv?232:292))g.fillText(String(10+(((i+2)/5)%8+8)%8)+':00',X-2,m-11);}
  const VD='#3EEA9B',VM='#F28080',p=S.pos[TK],rows=$$('.pils .cp',D.el);let k_=0;const cy=D.ct?ctY():null,oc=[],lug=(e,y)=>{let x=0;if(e){e.classList.toggle('sob',cy!=null&&Math.abs(y-cy)<54);oc.forEach(r=>{if(Math.abs(r.y-y)<34)x=Math.max(x,r.f-12);});e.style.transform=`translate(${x}px,${y-16}px)`;oc.push({y,f:16+x+e.offsetWidth+8});}return e?16+x+e.offsetWidth+4:200;};
  if(p.q){const y=lim(Y(yPx(p.avg)),y0+16,y1-16),c=p.q>0?VD:VM,e=rows[k_++];traco(lug(e,y),303,y,c);etq(y,c,'#16145B',fm(p.avg));}
  S.dt.forEach(o=>{if(o.s!=='open'||o.t!==TK)return;const y=lim(Y(yPx(o.px)),y0+16,y1-16),c=o.side==='C'?VD:VM,e=rows[k_++];traco(lug(e,y),310,y,c);etq(y,c,'#02004D',fm(o.px));});
  const y=lim(Y(D.cur),y0+8,y1-8);traco(0,303,y,'#fff');etq(y,'#fff','#16145B',fm(S.px));
  if(cy!=null){g.globalAlpha=D.ct.vivo?.7:1;traco(0,375,cy,'#fff');etq(cy,'#16145B','#fff',fm(D.ct.px));g.globalAlpha=1;$('.ctp',D.el).style.transform=`translateY(${cy}px)`;}
  {const h=$('.cth',D.el);if(h){h.hidden=!!D.ct;h.style.transform=`translate(250px,${lim(y+56,y0+30,y1-30)}px)`;}}
}
const lim=(y,a,b)=>Math.max(a,Math.min(b,y));
function traco(a,b,y,c){const g=D.g;g.strokeStyle=c;g.setLineDash([4,4]);g.beginPath();g.moveTo(a,Math.round(y)+.5);g.lineTo(b,Math.round(y)+.5);g.stroke();g.setLineDash([]);}
function etq(y,bg,fg,tx){const g=D.g;g.fillStyle=bg;g.beginPath();g.moveTo(303.5,y);g.lineTo(310.5,y-6);g.lineTo(310.5,y+6);g.closePath();g.fill();g.beginPath();g.roundRect(310,y-8,65,16,4);g.fill();g.fillStyle=fg;g.font="500 12px 'Clear Geo'";g.textAlign='right';g.textBaseline='middle';g.fillText(tx,372.5,y+.5);}
function brilho(y,c){const g=D.g;[[-87,y],[462,y]].forEach(([x,yy])=>{const r=g.createRadialGradient(x,yy,0,x,yy,170);r.addColorStop(0,c+'2E');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(x-170,yy-170,340,340);});}

const sinal=n=>`<span class="${n<0?'dn':n?'up':''}">${Math.abs(n)>=.005?'<i class="tri"></i>':''}R$ ${fm(Math.abs(n))}</span>`;
function medidas(){if(!D)return;const g=k=>$(`[data-m=${k}]`,D.el),p=S.pos[TK];g('q').innerHTML=`<span class="tag ${p.q>0?'g':p.q<0?'r':''}">${contr(p.q)}</span>`;g('ra').innerHTML=v(sinal(p.q?posOpen(TK):0));g('rd').innerHTML=v(sinal(posDia(TK)));g('ds').textContent='R$ 200,00';g('gl').textContent='R$ 5.500,00';
  const pq=$('[data-pq]',D.el),pr=$('[data-pr]',D.el);if(pq&&p.q){pq.textContent=Math.abs(p.q)+' '+lado(p.q);const r=posOpen(TK),pts=Math.round((S.px-p.avg)*Math.sign(p.q)),neg=S.pts?pts<0:r<-.004;
   pr.textContent=(neg?'- ':'')+(S.pts?fm(Math.abs(pts),0)+' pts':'R$ '+fm(Math.abs(r)));pr.classList.toggle('rr',neg);pr.setAttribute('aria-label',t('Resultado aberto')+': '+pr.textContent);}}
function pils(nova_,nid){if(!D)return;const p=S.pos[TK],O=S.dt.filter(o=>o.s==='open'&&o.t===TK);
 $('.pils',D.el).innerHTML=(p.q?`<div class="cp ${nova_?'nv1':''}"><span class="ch ${p.q>0?'':'v'}">${ic('wallet','',16)}<b data-pq></b></span><button class="ch" data-a="dtPts" data-pr></button><button class="cx" data-a="dtX" aria-label="${t('Zerar')}">${ic('close')}</button></div>`:'')
  +O.map(o=>`<div class="cp ${o.id===nid?'nv1':''}"><button class="ch ${o.side==='C'?'':'v'}" data-a="nd">${lado(o.side==='C'?1:-1)} ${t(o.tp==='stop'?'Stop':'Limitada')} ${o.q}</button><button class="cx" data-a="dtCancU" data-v="${o.id}" aria-label="${t('Cancelar ordem')}">${ic('close')}</button></div>`).join('');medidas();}
function pintaD(){if(!D)return;const s=D.s.b,g=x=>$(`[data-x=${x}]`,D.el),pad=PAD&&D.el.contains(PAD.el)?PAD.el.dataset.f:'',car='<i class="car"></i>';g('q').innerHTML=s.q+(pad==='q'?car:'');g('px').innerHTML=(s.mkt?t('A mercado'):fm(s.px))+(pad==='px'?car:'');g('pxi').innerHTML=s.mkt?`<span class="pm">${ic('edit')}</span>`:`<button class="pm" data-a="dtMkt" aria-label="${t('A mercado')}">${ic('close')}</button>`;$$('[data-a=dtOrd]',D.el).forEach(b=>b.setAttribute('aria-disabled',!s.q));if(D.ct){if(s.mkt)ctTira();else{D.ct.px=s.px;ctPinta();}}}
const abreD=on=>{if(!D)return;const d0=D;if(on&&D.top!==FULL())vai(FULL(),240);D.pl?.();D.pl=tween(D.lift,on?PADH-38:0,320,x=>{d0.lift=x;if(D===d0)poe();});};
A.dtQ=(x,b)=>{const s=D.s.b;padOn({el:b,tipo:'int',val:()=>s.q,set:n=>{s.q=Math.min(999,n);pintaD();},done:()=>{if(!s.q)s.q=1;pintaD();},abre:abreD});pintaD();};
A.dtPx=(x,b)=>{const s=D.s.b;if(s.mkt)s.px=S.px;s.mkt=false;padOn({el:b,tipo:'money',val:()=>s.px,set:n=>{s.px=n;pintaD();},done:()=>{if(!s.px)s.mkt=true;pintaD();},abre:abreD});pintaD();};
A.dtMkt=()=>{D.s.b.mkt=true;D.s.b.tp=null;padOff();pintaD();};A.dtMais=()=>{const s=D.s.b;s.q=Math.min(999,s.q+1);pintaD();};A.dtMenos=()=>{const s=D.s.b;s.q=Math.max(1,s.q-1);pintaD();};

/* Ordens */
const TB=()=>Math.max(120,H-D.M+30);
A.dtOrd=sd=>{padOff();const s=D.s.b;s.sd=sd;s.tp=D.ct?ctTipo(sd,D.ct.px):null;if(S.skip){envia();return;}const c=sd==='C';
 sheet(`<h3 style="margin-bottom:12px">${tw(c?'Confirmar compra de WDOF26':'Confirmar venda de WDOF26')} ${s.mkt?(LANG==='en'?'at market':'a mercado'):t('a')+' '+fm(s.px)}</h3>${kv(t('Quantidade'),`<span class="tag ${c?'g':'r'}">${s.q}${LANG==='en'?(c?'B':'S'):sd}</span>`)}${kv(t('Validade'),t(s.mkt?'Executa ou cancela':'Hoje'))}<div class="ln" style="margin:8px 0"></div>${kv(t('Garantia livre'),'R$ 5.500,00')}<button class="kv" style="width:100%;height:48px" role="switch" aria-checked="false" data-a="dtSkip"><span class="lab">${t('Desativar mensagem de confirmação')}</span><span class="sw"></span></button><div style="display:flex;margin-top:12px">${bt('Confirmar','dtConf')}</div>`);};
A.dtSkip=(x,b)=>{S.skip=!S.skip;b.setAttribute('aria-checked',S.skip);};
A.dtConf=(x,b)=>gira(b,700,()=>closeSheet(envia));
const exec=(q,px)=>{const p=S.pos[TK];const n=p.q+q;if(!p.q||Math.sign(q)===Math.sign(p.q)){p.avg=(p.avg*Math.abs(p.q)+px*Math.abs(q))/Math.abs(n);}else{const f=Math.min(Math.abs(q),Math.abs(p.q))*Math.sign(p.q);p.real+=(px-p.avg)*f*TKS[TK].mul;if(Math.abs(q)>Math.abs(p.q))p.avg=px;}p.q=n;if(!n)p.avg=px;};
function envia(){if(!D)return;const s=D.s.b,ct=!!s.tp,c=s.sd==='C',mk=s.mkt||(s.tp==='stop'?(c?s.px<=S.px:s.px>=S.px):(c?s.px>=S.px:s.px<=S.px)),o=nova(TK,s.q,s.mkt?S.px:s.px,s.sd,'open');if(s.tp==='stop'&&!s.mkt)o.tp='stop';toast(tw('Ordem de WDOF26 enviada.'),{bottom:TB(),act:'irOrdens',ms:mk?6000:3600});if(!mk){S.dt.unshift(o);pils(0,o.id);}else{S.dt.unshift({...o,s:'env'});const id=o.id;later(()=>{const r=S.dt.find(x=>x.id===id);r.s='exec';r.f=r.q;r.px=S.px;exec(c?r.q:-r.q,S.px);pils(1);toast(tw('Ordem de WDOF26 executada.'),{bottom:D?TB():112,act:'irOrdens',troca:1});guiaFeito('ordem',1);},1300);}s.mkt=true;s.tp=null;pintaD();if(ct)guiaFeito('chart',1);}
ST.env=['b','Aberto'];
function executaLimites(){S.dt.forEach(o=>{if(o.s==='open'&&o.t===TK&&((o.tp==='stop')!==(o.side==='C')?S.px<=o.px:S.px>=o.px)){o.s='exec';o.f=o.q;exec(o.side==='C'?o.q:-o.q,o.px);later(()=>{pils(1);toast(tw('Ordem de WDOF26 executada.'),{bottom:D?TB():112,act:'irOrdens'});},0);}});}
const confirma=(tt,rs,a)=>sheet(`<h3>${tw(tt)}</h3><p class="s14 mut" style="margin:4px 0 12px">${t('Essa ação não poderá ser desfeita.')}</p>${rs}<div style="display:flex;margin-top:16px">${bt('Confirmar',a)}</div>`);
const aviso=m=>toast(tw(m),{bottom:TB()});
A.dtZerar=()=>{padOff();const p=S.pos[TK];if(!p.q)return aviso('Você não tem posição aberta em WDOF26.');confirma('Zerar posição de WDOF26?',kv(t('Posição'),`<span class="tag ${p.q<0?'r':'g'}">${contr(p.q)}</span>`)+kv(t('Resultado'),sinal(posOpen(TK))),'dtZConf');};
A.dtZConf=(x,b)=>gira(b,800,()=>{zeraWdo();closeSheet(()=>{pils();aviso('Posição de WDOF26 zerada.');});});
A.dtInverter=()=>{padOff();const p=S.pos[TK];if(!p.q)return aviso('Você não tem posição aberta em WDOF26.');confirma('Inverter posição de WDOF26?',kv(t('Posição atual'),`<span class="tag ${p.q<0?'r':'g'}">${contr(p.q)}</span>`)+kv(t('Nova posição'),`<span class="tag ${p.q>0?'r':'g'}">${contr(-p.q)}</span>`),'dtIConf');};
A.dtIConf=(x,b)=>gira(b,800,()=>{const q=S.pos[TK].q;S.dt.unshift(nova(TK,2*q,S.px,q>0?'V':'C','exec'));exec(-2*q,S.px);closeSheet(()=>{pils(1);aviso('Posição de WDOF26 invertida.');});});
A.dtCancelar=()=>{padOff();const L=S.dt.filter(o=>o.s==='open'&&o.t===TK);if(!L.length)return aviso('Você não tem ordens abertas em WDOF26.');L.forEach(o=>o.s='canc');pils();aviso('Ordens abertas canceladas.');};
A.dtCancU=id=>{padOff();const go=()=>{const o=S.dt.find(x=>x.id==id);if(o&&o.s==='open')o.s='canc';pils();aviso('Ordem de WDOF26 cancelada.');};if(S.skip)return go();A.dtCancU.go=go;
 sheet(`<h3>${tw('Deseja cancelar sua ordem de WDOF26?')}</h3><p class="s14 mut" style="margin:4px 0 8px">${t('Essa ação não poderá ser desfeita.')}</p>${chaveSkip()}<div style="display:flex;gap:16px;margin-top:12px">${bt('Manter','closeSheet','s grow')}${bt('Cancelar ordem','dtCConf','p grow')}</div>`);};
A.dtCConf=(x,b)=>gira(b,800,()=>closeSheet(A.dtCancU.go));
const chaveSkip=()=>`<button class="kv" style="width:100%;height:48px" role="switch" aria-checked="${S.skip}" data-a="dtSkip"><span class="lab">${t('Desativar mensagem de confirmação')}</span><span class="sw"></span></button>`;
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
const ctPx=y=>Math.round((PX0+(279-D.IY(ctLim(y)))*PP)/5)*5;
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
