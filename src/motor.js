/* Motor: escala, dedo, arraste com inércia, pilha de telas, folhas, avisos e teclado */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const scr=$('#screen'), RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const OUT='cubic-bezier(.2,.8,.2,1)';
let H=812,K=1,timers=new Set();
const later=(f,ms)=>{const id=setTimeout(()=>{timers.delete(id);f();},ms);timers.add(id);return id;};
const ic=(n,c='',s)=>{const x=ICONES[n]||'';return `<svg class="i ${c}" ${s?`width="${s}" height="${s}"`:''} aria-hidden="true"`+x.slice(4).replace(s?/ width="[^"]*" height="[^"]*"/:/^$/,'');};
const SPIN='<svg class="spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/></svg>';
const CHK='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.3l3 3 6-6.3"/></svg>';
const logo=k=>{const a=ATIVOS[k]||{};const l=k.startsWith('WDO')?'us':a.l;if(k.startsWith('WIN'))return `<span class="logo">${ic('flagbr','',40)}</span>`;return l?`<span class="logo" style="background-image:url(${IMG[l]})"></span>`:`<span class="logo">${ic('ativo')}</span>`;};

function fit(){
  const IW=Math.min(innerWidth,document.documentElement.clientWidth||innerWidth,visualViewport?.width||innerWidth),IH=Math.min(innerHeight,visualViewport?.height||innerHeight);
  const toque=matchMedia('(pointer:coarse)').matches,m=IW<=480||(toque&&(IW<=560||IH<=560)); // tela cheia só em celular; janela estreita no computador mantém a moldura
  document.body.classList.toggle('m',m);
  const box=$('#box'),ph=$('#phone');
  if(m){K=IW/375;H=Math.max(600,Math.round(IH/K));K=Math.min(K,IH/H);box.style.width=375*K+'px';box.style.height=IH+'px';box.style.marginLeft=(IW-375*K)/2+'px';}
  else{H=812;K=Math.min(1.12,(innerHeight-32)/836);const alto=(innerWidth-399*K)/2<$('#cfg').offsetWidth+28;document.body.classList.toggle('alto',alto);if(alto)K=Math.min(1.12,(innerHeight-92)/836,(innerWidth-32)/399);box.style.width=399*K+'px';box.style.height=836*K+'px';box.style.marginLeft='';}
  ph.style.transform=`scale(${K})`;scr.style.height=H+'px';
  stack.forEach(s=>s.fit?.());
}
const pt=e=>{const r=scr.getBoundingClientRect();return{x:(e.clientX-r.left)/K,y:(e.clientY-r.top)/K};};

/* ---------- Dedo ---------- */
const fg=$('#finger');
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'){fg.classList.remove('on');return;}
  document.body.classList.remove('kb');
  const p=pt(e),on=(p.x>=0&&p.y>=0&&p.x<=375&&p.y<=H&&!!e.target.closest?.('#screen'))||!!d;
  fg.classList.toggle('on',on); if(!on)return;
  fg.style.transform=`translate(${p.x}px,${p.y}px)`;
  fg.classList.toggle('hot',!!e.target.closest?.('[data-a]:not([data-a=nd]),input,[data-drag]'));
});
document.documentElement.addEventListener('pointerleave',()=>fg.classList.remove('on'));
addEventListener('keydown',e=>{if(e.key==='Tab'){document.body.classList.add('kb');fg.classList.remove('on');}if(e.key==='Escape'){if(cfgAberta())abreCfg(false);else if(PAD)padOff();else if(SH)closeSheet();else if(stack.length>1)A.back();}});
function onda(p){const r=document.createElement('i');r.className='rip';r.style.left=p.x+'px';r.style.top=p.y+'px';scr.append(r);setTimeout(()=>r.remove(),560);}

/* ---------- Toque e arraste ---------- */
let d=null,noclick=false,inert=0;const DRAG={};
const canS=(el,ax)=>ax==='x'?el.scrollWidth>el.clientWidth+1:el.scrollHeight>el.clientHeight+1;
function finder(n,ax){while(n&&n!==scr){if(n.classList?.contains(ax==='x'?'sx':'sy')&&canS(n,ax))return n;n=n.parentElement;}return null;}
function unpress(){if(d?.b){d.b.classList.remove('press');d.b=null;}}
scr.addEventListener('pointerdown',e=>{
  if(e.button)return;noclick=false;cancelAnimationFrame(inert);
  const p=pt(e);d={p0:p,p,tm:performance.now(),vx:0,vy:0,ax:null,t:e.target,ty:e.pointerType,h:null,sc:null};
  const b=e.target.closest('[data-a]');if(b){const bb=b;d.b=bb;bb.classList.add('press');}
  if(e.pointerType==='mouse'){fg.classList.add('down');onda(p);}
});
addEventListener('pointermove',e=>{
  if(!d)return;if(e.pointerType==='mouse'&&e.buttons===0){fim();return;}
  const p=pt(e),dx=p.x-d.p0.x,dy=p.y-d.p0.y,n=performance.now(),dtm=Math.max(1,n-d.tm);
  d.vx=.7*(p.x-d.p.x)/dtm+.3*d.vx;d.vy=.7*(p.y-d.p.y)/dtm+.3*d.vy;d.p=p;d.tm=n;
  if(!d.ax){
    if(Math.hypot(dx,dy)<7)return;
    d.ax=Math.abs(dx)>Math.abs(dy)?'x':'y';unpress();noclick=true;
    const g=d.t.closest('[data-drag]'),hd=g&&DRAG[g.dataset.drag];
    if(hd&&hd.ax===d.ax){d.h=hd;d.s=hd.start(g);}
    else if(d.ty==='mouse'){d.sc=finder(d.t,d.ax);if(d.sc){if(d.ax==='x')pega(d.sc);d.s0=d.ax==='x'?d.sc.scrollLeft:d.sc.scrollTop;}}
  }
  if(d.h)d.h.move(dx,dy,d.s);
  else if(d.sc){
    const a=d.ax==='x',w=d.s0-(a?dx:dy),mx=a?d.sc.scrollWidth-d.sc.clientWidth:d.sc.scrollHeight-d.sc.clientHeight;
    if(a)d.sc.scrollLeft=w;else d.sc.scrollTop=w;
    const ov=w<0?-w:w>mx?mx-w:0,c=a?d.sc:d.sc.firstElementChild; // nas pontas, a faixa cede um pouco
    if(c){c.style.transition='none';c.style.transform=ov?`translate${a?'X':'Y'}(${Math.sign(ov)*Math.pow(Math.abs(ov),.72)}px)`:'';d.ov=c;}
  }
});
function fim(){
  if(!d)return;fg.classList.remove('down');unpress();const q=d;d=null;
  if(performance.now()-q.tm>90)q.vx=q.vy=0;
  if(q.h)q.h.end(q.vx,q.vy,q.s);
  else if(q.sc){
    if(q.ov&&q.ov.style.transform){q.ov.style.transition='transform .45s '+OUT;q.ov.style.transform='';}
    const a=q.ax==='x';if(a&&q.sc.snp)return encaixa(q.sc,q.s0,-q.vx),void setTimeout(()=>{noclick=false;},0);
    let vl=-(a?q.vx:q.vy)*16;if(Math.abs(vl)>1){let last=performance.now();const st=n=>{const k=Math.min(3,(n-last)/16.7);last=n;if(a)q.sc.scrollLeft+=vl*k;else q.sc.scrollTop+=vl*k;vl*=Math.pow(.95,k);if(Math.abs(vl)>.25)inert=requestAnimationFrame(st);};inert=requestAnimationFrame(st);}
  }
  setTimeout(()=>{noclick=false;},0);
}
addEventListener('pointerup',fim);addEventListener('pointercancel',fim);
/* Rolagem horizontal. Nas faixas de cartões o encaixe do navegador desfazia cada passo do arraste do mouse e a faixa saltava
   de um cartão para outro; agora ele fica desligado enquanto o dedo arrasta e a faixa desliza até o cartão ao soltar. */
const temEncaixe=c=>c.snp??=getComputedStyle(c).scrollSnapType!=='none';
function pega(c){const s=temEncaixe(c);c.rl?.();if(s)c.style.scrollSnapType='none';}
const paradas=c=>{const L=[...c.children].filter(e=>e.offsetWidth),m=c.scrollWidth-c.clientWidth,x0=L[0]?.offsetLeft||0;return L.map(e=>Math.max(0,Math.min(m,e.offsetLeft-x0)));};
const perto=(L,x)=>L.reduce((m,p,i)=>Math.abs(p-x)<Math.abs(L[m]-x)?i:m,0);
function rolaX(c,x,dst=null){
  pega(c);c.dst=dst;const a=c.scrollLeft;x=Math.max(0,Math.min(c.scrollWidth-c.clientWidth,x));
  const fimR=()=>{c.rl=null;c.dst=null;if(c.snp)c.style.scrollSnapType='';};if(Math.abs(x-a)<.5)return fimR();
  const p=tween(a,x,Math.min(560,320+Math.abs(x-a)*.4),z=>{c.scrollLeft=z;},fimR);
  c.rl=livre=>{p();c.rl=null;c.dst=null;if(livre&&c.snp)c.style.scrollSnapType='';};
}
function encaixa(c,s0,v){const P=paradas(c),x=c.scrollLeft,i0=perto(P,s0);let i=perto(P,x+v*140);
  const s=Math.sign(x-s0),p=P[i0+s]; // um peteleco, ou pouco mais de um quarto do caminho, já passa para o próximo
  if(i===i0&&p!=null&&(v*s>.3||(v*s>-.1&&Math.abs(x-s0)>.28*Math.abs(p-P[i0]))))i+=s;
  if(c.ir)c.ir(i);else rolaX(c,P[i],i);}
// No toque quem encaixa é o navegador; se ele parar entre dois cartões, a faixa termina o caminho
function assenta(c,ok){let tq=0,s0=null;const q=()=>{clearTimeout(c.tm);c.tm=setTimeout(()=>{if(tq||d?.sc===c||c.rl)return q();const x=c.scrollLeft,P=paradas(c);if(Math.abs(P[perto(P,x)]-x)>1.5)encaixa(c,s0??x,0);else ok?.();s0=null;},100);};
  c.addEventListener('scroll',q);c.addEventListener('touchstart',()=>{tq=1;s0=c.scrollLeft;},{passive:true});['touchend','touchcancel'].forEach(n=>c.addEventListener(n,()=>{tq=0;q();}));}
// Cartões com marcadores: vivo(i) acompanha a rolagem; parou(i) troca o conteúdo ligado ao cartão
function pagina(c,i0,vivo,parou){let j=i0;const ve=i=>{if(i!==j){const de=j;j=i;vivo(i,de);}};
  c.addEventListener('scroll',()=>ve(c.dst??perto(paradas(c),c.scrollLeft)));assenta(c,()=>parou?.(j));
  c.ir=i=>{ve(i);rolaX(c,paradas(c)[i],i);parou?.(i);};}
const centro=(c,e)=>e.offsetLeft-c.firstElementChild.offsetLeft+(parseFloat(getComputedStyle(c).paddingLeft)||0)-(c.clientWidth-e.offsetWidth)/2;
const centra=(c,e)=>{if(c&&e)rolaX(c,centro(c,e));};
// Rolagem do próprio aparelho (toque ou trackpad) assume no meio do movimento
['wheel','touchstart'].forEach(n=>scr.addEventListener(n,e=>{if(n==='wheel'&&Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.target.closest?.('.sx')?.rl?.(1);},{passive:true}));
scr.addEventListener('dragstart',e=>e.preventDefault());
let trava=0;
scr.addEventListener('click',e=>{
  if(noclick){noclick=false;e.stopPropagation();e.preventDefault();return;}
  const b=e.target.closest('[data-a]');
  if(b){if(b.getAttribute('aria-disabled')==='true'||performance.now()<trava)return;A[b.dataset.a]?.(b.dataset.v,b,e);setTimeout(guiaTick,30);return;}
  if(!e.target.closest('input,#pad,.shc,.dsh,.ov'))pisca();
});
const trancar=ms=>{trava=performance.now()+(RM?0:ms);};
const camada=()=>PAD?$('#pad'):SH?$('#layer'):stack.at(-1).el;
const visivel=el=>{const r=el.getBoundingClientRect(),q=scr.getBoundingClientRect();return r.width>0&&r.bottom>q.top+8&&r.top<q.bottom-8&&r.right>q.left+4&&r.left<q.right-4;};
function pisca(){$$('[data-a]:not([data-a=nd])',camada()).filter(visivel).forEach(x=>{x.classList.remove('flash');void x.offsetWidth;x.classList.add('flash');setTimeout(()=>x.classList.remove('flash'),620);});}

/* ---------- Pilha de telas ---------- */
const stack=[];const V={},M={};
function cria(n,p){const el=document.createElement('section');el.className='scr '+n;const s={n,p:p||{},el};el.innerHTML=V[n](s.p,s);return s;}
const an=(el,k,ms,o={})=>el.animate(k,{duration:RM?1:ms,easing:OUT,fill:'backwards',...o});
function push(n,p,dir='x'){
  padOff();const a=stack.at(-1),s=cria(n,p);$('#stack').append(s.el);stack.push(s);M[n]?.(s);a.el.inert=true;trancar(260);s.dir=dir;
  passa(a.el,s.el,dir,1,()=>{if(stack.at(-1)!==a)a.el.style.visibility='hidden';});return s;
}
/* A tela que sai some antes de a outra aparecer: nunca há duas telas legíveis ao mesmo tempo nem um corte entre elas.
   O lado do movimento conta a hierarquia: entrar anda para a frente (ou sobe), voltar anda para trás (ou desce). */
function passa(sai,entra,dir,s,ok){const E=dir==='x'?'X':'Y',n=(dir==='x'?32:48)*s,fim=()=>{ok();q.cancel();};
  [sai,entra].forEach(e=>e.getAnimations().forEach(a=>{if(!(a instanceof CSSTransition))a.cancel();}));
  const q=an(sai,[{opacity:1,transform:'none'},{opacity:0,transform:`translate${E}(${-n/3}px)`}],90,{easing:'ease-in',fill:'both'});q.onfinish=fim;
  an(entra,[{opacity:0,transform:`translate${E}(${n}px)`},{opacity:1,transform:'none'}],300,{delay:RM?0:80});
}
function pop(k=1){
  padOff();const s=stack.at(-1);if(stack.length<2)return;const tirar=stack.splice(Math.max(1,stack.length-k));const a=stack.at(-1);
  tirar.forEach(x=>{x.off?.();if(x!==s)x.el.remove();});a.el.style.visibility='';a.el.inert=false;trancar(260);atualiza(a);s.el.inert=true;passa(s.el,a.el,s.dir,-1,()=>s.el.remove());
}
function atualiza(s){ // redesenha mantendo a rolagem
  if(s.up){s.up();return;}const ps=$$('.sy,.sx',s.el).map(x=>[x.scrollTop,x.scrollLeft]);s.el.innerHTML=V[s.n](s.p,s);
  $$('.sy,.sx',s.el).forEach((x,i)=>{if(ps[i]){x.scrollTop=ps[i][0];x.scrollLeft=ps[i][1];}});M[s.n]?.(s);
}
const tudo=()=>stack.forEach(atualiza);

/* ---------- Folha ---------- */
let SH=null;
function sheet(html,o={}){if(TS&&!o.toast)fechaToast();
  const h0=SH&&o.troca?SH.c.offsetHeight+(SH.y||0):0;if(SH)SH.el.remove(),SH=null;const el=document.createElement('div');el.innerHTML=`<div class="ov"></div><div class="sht" role="dialog" aria-modal="true" data-drag="sheet"><button class="ic" data-a="closeSheet" aria-label="${t('Fechar')}">${ic('close')}</button><div class="shc"><div class="grb"><i class="gb"></i></div>${html}</div></div>`;
  TP?.remove();TP=null;$('#layer').append(el);SH={el,c:$('.sht',el),html:o.html};stack.at(-1).el.inert=true;if(h0){$('.ov',el).style.animation='none';an(SH.c,[{transform:`translateY(${SH.c.offsetHeight-h0}px)`},{transform:'none'}],320);$$('.shc>:not(.grb)',el).forEach(x=>an(x,[{opacity:0},{opacity:1}],240));}else an(SH.c,[{transform:'translateY(100%)'},{transform:'none'}],420);trancar(220);$('.ov',el).onclick=e=>{e.stopPropagation();if(!noclick)closeSheet();};
}
function closeSheet(cb){if(!SH){cb?.();return;}const s=SH;SH=null;stack.at(-1).el.inert=false;s.el.inert=true;const y=s.y||0;
  an($('.ov',s.el),[{opacity:1},{opacity:0}],260,{fill:'forwards'});an(s.c,[{transform:`translateY(${y}px)`},{transform:'translateY(115%)'}],300,{fill:'forwards',easing:'cubic-bezier(.4,0,.8,.4)'}).onfinish=()=>{s.el.remove();};later(()=>cb?.(),RM?10:240);}
DRAG.sheet={ax:'y',start:()=>0,move:(x,y)=>{if(!SH)return;SH.y=y>0?y:-Math.pow(-y,.6);SH.c.style.transform=`translateY(${SH.y}px)`;},end:(a,b)=>{if(!SH)return;if((SH.y||0)>110||b>.55)closeSheet();else{const y=SH.y;SH.y=0;SH.c.style.transform='';an(SH.c,[{transform:`translateY(${y}px)`},{transform:'none'}],320);}}};
const gira=(b,ms,cb)=>{if(b.classList.contains('ld'))return;b.insertAdjacentHTML('beforeend',`<span class="sp">${SPIN}</span>`);void b.offsetWidth;b.classList.add('ld');b.setAttribute('aria-busy','true');trancar(ms);later(cb,ms);};

/* ---------- Avisos ---------- */
let TS=null,tsT;
function toast(msg,o={}){
  if(TS)TS.remove();clearTimeout(tsT);TP?.remove();TP=null;const el=document.createElement('div');el.className='tst';el.setAttribute('role','status');
  el.innerHTML=(o.err?`<svg class="i okk" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="#5C1414"/><path d="M5.7 5.7l4.6 4.6M10.3 5.7l-4.6 4.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>`:`<svg class="i okk" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="#02311D"/><path d="M5.4 8.1l1.8 1.8 3.5-3.6" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`)+`<span class="grow">${msg}</span>${o.act?`<button class="bt p" data-a="${o.act}"${o.v!=null?` data-v="${o.v}"`:''}><span class="lb">${t('Acessar')}</span></button>`:''}<button class="x" data-a="fechaToast" aria-label="${t('Fechar')}">${ic('close')}</button>`;
  if(o.bottom!=null)el.style.bottom=o.bottom+'px';scr.append(el);TS=el;if(!o.troca)an(el,[{transform:'translateY(260px)'},{transform:'none'}],460);tsT=setTimeout(()=>fechaToast(),o.ms||3800);
}
function fechaToast(){if(!TS)return;const e=TS;TS=null;clearTimeout(tsT);an(e,[{transform:'none'},{transform:'translateY(260px)'}],260,{fill:'forwards',easing:'ease-in'}).onfinish=()=>e.remove();}
let TP,tpT;
function dica(m){TP?.remove();clearTimeout(tpT);TP=document.createElement('div');TP.className='tip';TP.setAttribute('role','status');TP.textContent=t(m||'Esta área não faz parte do protótipo');if(TS)TP.style.bottom=(parseFloat(getComputedStyle(TS).bottom)||0)+TS.offsetHeight+12+'px';scr.append(TP);an(TP,[{transform:'translate(-50%,16px)',opacity:0},{transform:'translate(-50%,0)',opacity:1}],240);tpT=setTimeout(()=>{TP?.remove();TP=null;},2200);}

/* ---------- Teclado ---------- */
let PAD=null;const PADH=244;
function padOn(o){ // o:{el,tipo:'int'|'money'|'txt',val,set,done}
  if(PAD&&PAD.el===o.el){padOff();return;}padOff(true);PAD=o;o.el.classList.add('foc');o.novo=true;const p=$('#pad');
  if(o.tipo==='txt'){const L=['qwertyuiop','asdfghjkl','zxcvbnm'];p.innerHTML=L.map((r,i)=>`<div class="kr">${[...r].map(c=>`<button data-a="tec" data-v="${c}" tabindex="-1">${c}</button>`).join('')}${i===2?`<button class="w" data-a="tec" data-v="<" aria-label="${t('Apagar')}" style="flex:1.6;display:grid;place-items:center">${ic('apaga','',22)}</button>`:''}</div>`).join('')+`<div class="kr">${['3','4','5','6','11'].map(c=>`<button data-a="tec" data-v="${c}" tabindex="-1">${c}</button>`).join('')}<button class="ww" data-a="tec" data-v=" ">${t('espaço')}</button><button class="w" data-a="padOff">${t('concluído')}</button></div>`;}
  else p.innerHTML=`<div class="g">${[1,2,3,4,5,6,7,8,9].map(c=>`<button data-a="tec" data-v="${c}">${c}</button>`).join('')}<button class="n" data-a="padOff">${t('Concluir')}</button><button data-a="tec" data-v="0">0</button><button class="n" data-a="tec" data-v="<" aria-label="${t('Apagar')}"><span style="display:grid;place-items:center">${ic('apaga','',26)}</span></button></div>`;
  p.classList.add('on');o.abre?.(true);
}
function padOff(troca){if(!PAD)return;const o=PAD;PAD=null;o.el.classList.remove('foc');o.done?.();if(!troca)$('#pad').classList.remove('on');o.abre?.(false);}
function tecla(c){const o=PAD;if(!o)return;
  if(o.tipo==='txt'){const i=o.el.querySelector('input');i.value=c==='<'?i.value.slice(0,-1):i.value+c;i.dispatchEvent(new Event('input'));return;}
  const m=o.tipo==='money';let n=Math.round(o.val()*(m?100:1)).toString();if(o.novo&&c!=='<')n='0';o.novo=false;
  n=c==='<'?n.slice(0,-1)||'0':n+c;if(n.length>(m?9:5))return;o.set(+n/(m?100:1));}
addEventListener('keydown',e=>{if(!PAD||PAD.tipo==='txt')return;if(/^\d$/.test(e.key))tecla(e.key);else if(e.key==='Backspace')tecla('<');else if(e.key==='Enter'){e.preventDefault();padOff();}});

/* ---------- Contador com rolos ---------- */
const cv0=document.createElement('canvas').getContext('2d');
const larg=c=>{cv0.font="400 40px 'Clear Geo'";return cv0.measureText(c).width;};
function odo(el,txt){
  el.setAttribute('aria-label',txt);let o=$('.odo',el);if(!o){el.innerHTML='<span class="odo" aria-hidden="true"></span>';o=$('.odo',el);}
  const ch=[...txt],at=Math.max(0,ch.findIndex(c=>/\d/.test(c)));while(o.children.length<ch.length){const n=document.createElement('u');n.style.width='0';n.innerHTML='<span></span>';o.insertBefore(n,o.children[at]||null);}while(o.children.length>ch.length)o.children[at].remove();
  ch.forEach((c,i)=>{const u=o.children[i],s=u.firstElementChild;u.style.width=larg(c===' '?' ':c)+'px';
    if(/\d/.test(c)){if(s.dataset.k!=='d'){s.dataset.k='d';s.innerHTML='0123456789'.split('').map(x=>`<em>${x}</em>`).join('');s.style.transition='none';s.style.transform='translateY(0)';void s.offsetWidth;s.style.transition='';}
      s.style.transform=`translateY(${-56*c}px)`;}
    else{s.dataset.k='';s.style.transform='';s.innerHTML=`<em>${c===' '?'&nbsp;':c}</em>`;}});
}
const tween=(a,b,ms,f,ok)=>{const t0=performance.now();let id;const e=x=>1-Math.pow(1-x,3);const st=n=>{const x=RM?1:Math.min(1,(n-t0)/ms);f(a+(b-a)*e(x));if(x<1)id=requestAnimationFrame(st);else ok?.();};id=requestAnimationFrame(st);return()=>cancelAnimationFrame(id);};
