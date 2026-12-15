/* Configurar protótipo (botão no canto da página), caminhos guiados e início */
const feitos=new Set();let G=null;
const CAM=[
 {id:'dt',l:'Trocar para o Day Trade',m:'st',p:['[data-a=mode][data-v=dt]']},
 {id:'comprar',l:'Comprar uma ação',m:'st',p:['.nv [data-v=negociar]','.ft [data-a=stOrdem][data-v=C]','#layer [data-a=stConfirma]']},
 {id:'ordem',l:'Enviar uma ordem no gráfico',m:'dt',p:['[data-a=dtNeg],.nv [data-v=negociar]','.dsh [data-a=dtOrd][data-v=C]','#layer [data-a=dtConf]']},
 {id:'chart',l:'Enviar ordem segurando no gráfico',m:'dt',p:['[data-a=dtNeg],.nv [data-v=negociar]','.dtk:not(.lv) .cth:not([hidden]),.dtk.lv [data-a=dtBook]','.ctp:not(.vivo) [data-a=ctOrd][data-v=C]','#layer [data-a=dtConf]']},
 {id:'grafico',l:'Ver o gráfico inteiro',m:'dt',p:['[data-a=dtNeg],.nv [data-v=negociar]','.dsh .gb']},
 {id:'zerar',l:'Zerar todas as posições',m:'dt',p:['[data-a=zerar]','#layer [data-a=zConf]:not([aria-disabled=true])','#layer [data-v=pos][aria-checked=false]','#layer [data-v=ord][aria-checked=false]']},
 {id:'resgatar',l:'Resgatar um investimento',m:'st',p:['[data-a=abrirResg]','[data-a=resgItem][data-v=TP25]','[data-a=resgCont]','[data-a=resgConf]']},
];
// O caminho parte do que a pessoa já fez; só recomeça os saldos quando falta algo para ele funcionar
const PRE={comprar:()=>disp()>=100*ATIVOS.VALE3.px,ordem:()=>garLivre()>=TKS.WDOF26.marg,chart:()=>garLivre()>=TKS.WDOF26.marg,zerar:()=>!!abertoDT(),resgatar:()=>valorDe('TP25')>=30};
function guiar(id){const c=CAM.find(x=>x.id===id),ok=!PRE[id]||PRE[id]();abreCfg(false);if(ok){S.bol=bol0();S.skip=S.bk=false;monta(c.m);}else{recomeca(c.m);dica('Saldos reiniciados para este caminho');}G=c;painel();guiaTick();}
function marca(id){if(G?.id===id)G=null;else if(!feitos.delete(id))return guiar(id);painel();guiaTick();}
function guiaTick(){
  const e=$('#gd');if(!G||d){e.classList.remove('on');return;}let al=null;const raizes=[stack.at(-1).el,...(SH?[$('#layer')]:[])];
  if(!performance||performance.now()<trava){e.classList.remove('on');return;}
  for(const q of G.p){const layer=q.startsWith('#layer');if(SH&&!layer)continue;for(const r of raizes){const x=(layer?document:r).querySelector(q);if(x&&visivel(x)&&!x.classList.contains('ld')){al=x;break;}}}
  if(!al){e.classList.remove('on');return;}
  const r=al.getBoundingClientRect(),s=scr.getBoundingClientRect(),dg=al.classList.contains('gb'),hl=al.classList.contains('cth');e.classList.toggle('drag',dg);e.classList.toggle('hold',hl);e.dataset.t=hl?t('Segure no gráfico'):'';
  const w=dg||hl?48:r.width/K,h=dg||hl?48:r.height/K,x=(r.left-s.left)/K-(dg||hl?(48-r.width/K)/2:0),y=(r.top-s.top)/K-(dg?22:hl?(48-r.height/K)/2:0);
  e.style.width=w+'px';e.style.height=h+'px';e.style.transform=`translate(${x}px,${y}px)`;e.style.borderRadius=dg||hl?'50%':(getComputedStyle(al).borderRadius==='0px'?'16px':getComputedStyle(al).borderRadius);e.classList.add('on');
}
setInterval(guiaTick,200);
function guiaFeito(id,ok){if(!ok)return;feitos.add(id);if(G?.id===id)G=null;painel();guiaTick();}

// Caminhos e opções ficam guardados atrás do botão "Configurar protótipo"
const cfgAberta=()=>$('#panel').classList.contains('open');
function abreCfg(o){$('#panel').classList.toggle('open',o);$('#cfg').setAttribute('aria-expanded',o);if(!o&&$('#panel').contains(document.activeElement))$('#cfg').focus({preventScroll:true});}
function painel(){
  const hot=document.body.classList.contains('hot'),f=document.activeElement,q=$('#panel').contains(f)?['l','c','g'].filter(k=>f.dataset[k]).map(k=>`[data-${k}="${f.dataset[k]}"]`)[0]:'';
  $('#panel').innerHTML=`<div class="cfh"><h2 id="cfgt">${t('Configurar protótipo')}</h2><button data-c="fechar" aria-label="${t('Fechar')}">${ic('close','',30)}</button></div>
  <div class="ctl"><div class="seg" role="group" aria-label="${t('Idioma')}">${['en','pt'].map(l=>`<button data-l="${l}" aria-pressed="${LANG===l}">${l.toUpperCase()}</button>`).join('')}</div><button data-c="areas" aria-pressed="${hot}">${t('Mostrar áreas de toque')}</button><button data-c="reset">${t('Recomeçar')}</button></div>
  <h3>${t('Caminhos para experimentar')}</h3><p>${t('Escolha um caminho e siga o anel claro na tela, ou navegue livremente.')}</p><ul class="tasks">${CAM.map(c=>`<li><button role="checkbox" data-g="${c.id}" aria-checked="${G?.id===c.id?'mixed':feitos.has(c.id)}"><i>${CHK}</i><span>${t(c.l)}</span></button></li>`).join('')}</ul>
  <small>${t('Protótipo de estudo. Saldos, preços, ordens e posições são fictícios e nada é enviado.')} ${t('O que você fizer fica salvo neste navegador.')}</small>`;
  const b=$('#cfg'),n=t('Configurar protótipo');if(b.textContent!==n)b.innerHTML=ic('gear','',20)+`<span>${n}</span>`;
  if(q)$('#panel '+q)?.focus({preventScroll:true}); // redesenhar não tira o foco de quem usa o teclado
}
$('#panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=b.dataset;if(f.g)marca(f.g);else if(f.l)idioma(f.l);else if(f.c==='fechar')abreCfg(false);else if(f.c==='areas')A.areas();else if(f.c==='reset'){feitos.clear();abreCfg(false);recomeca();}});
$('#cfg').onclick=()=>abreCfg(!cfgAberta());
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#panel,#cfg'))abreCfg(false);});
const tituloPag=()=>{const n=LANG==='en'?'Clear app simulator':'Simulador do app Clear';document.documentElement.lang=LANG==='en'?'en':'pt-BR';document.title=n;$('#page').setAttribute('aria-label',n);};
function idioma(l){if(LANG===l)return;LANG=l;tituloPag();padOff();const r=raiz();r.el.innerHTML=V.raiz(r.p,r);M.raiz(r);stack.slice(1).forEach(atualiza);if(SH&&!$('#layer [data-a=idioma]'))closeSheet();painel();fit();try{localStorage.setItem('clear-sim-idioma',l);}catch{}}
// Volta para o início sem mexer em saldos, ordens e preferências
function monta(m){
  timers.forEach(clearTimeout);timers.clear();padOff();TS?.remove();TS=null;SH=null;$('#layer').innerHTML='';D?.para?.();D=null;G=null;pendentes();S.mode=m;S.tab='inicio';S.oq='';A.mode.pend=null;ultTotal=null;trava=0;
  stack.splice(0).forEach(s=>s.el.remove());const s=cria('raiz');$('#stack').append(s.el);stack.push(s);M.raiz(s);painel();guiaTick();
}
function recomeca(m='st'){S=novoEstado();semeia();monta(m);salva();}
// Abre em inglês; quem escolhe português continua em português nas próximas visitas
try{if(localStorage.getItem('clear-sim-idioma')==='pt')LANG='pt';localStorage.removeItem('clear-sim-lang');}catch{}tituloPag();
if(carrega())monta(S.mode);else recomeca();fit();requestAnimationFrame(vida);addEventListener('resize',fit);
document.fonts?.ready.then(()=>{fit();});
// Teclas Enter e espaço nos campos que abrem o teclado
scr.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button][data-a]')){e.preventDefault();e.stopPropagation();e.target.click();}});
