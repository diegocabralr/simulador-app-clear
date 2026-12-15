/* Telas do Swing Trade, Explorar, Ordens e fluxos de investir e resgatar */
const A={};
const bt=(txt,a,c='p',v_='',x='')=>`<button class="bt ${c}" data-a="${a}" ${v_?`data-v="${v_}"`:''} ${x}><span class="lb">${t(txt)}</span></button>`;
const icb=(i,a,l,c='',v_='')=>`<button class="ic ${c}" data-a="${a}" ${v_?`data-v="${v_}"`:''} aria-label="${t(l)}">${ic(i)}</button>`;
const pct=(n,d_=2)=>`<span class="${n<0?'dn':'up'}"><i class="tri"></i>${fm(Math.abs(n),d_)}%</span>`;
const seta=ic('chevr');
const SIDE=s=>`<span class="tag ${s==='C'?'g':'r'}">${LANG==='en'?(s==='C'?'B':'S'):s}</span>`;
const lado=q=>LANG==='en'?(q<0?'S':'B'):(q<0?'V':'C');
const contr=q=>q?Math.abs(q)+lado(q):'0';

/* ---------- Raiz: cabeçalho, abas e barra ---------- */
const NAV=[['inicio','Início','homeo','homef'],['explorar','Explorar','explore','exploref'],['negociar','Negociar','trade','trade'],['ordens','Ordens','order','orderf'],['banco','Banco','bank','bank']];
const navH=()=>NAV.map(([k,l,a,b])=>`<button data-a="${k==='banco'?'nd':'nav'}" data-v="${k}" class="${S.tab===k?'on':''}" ${S.tab===k?'aria-current="page"':''}>${ic(S.tab===k?b:a)}<span>${t(l)}</span></button>`).join('');
V.raiz=(p,s)=>{s.el.classList.toggle('dt',S.mode==='dt');return `<div class="dtbg"></div>
 <header class="hd"><button class="av" data-a="opcoes" aria-label="${t('Opções do protótipo')}">DC</button><b>Diego</b>
 <div class="hr">${icb('chat','nd','Conversas')}<button class="ic" data-a="olho" aria-label="${t('Ocultar valores')}" aria-pressed="${S.hide}">${ic(S.hide?'eyeoff':'eye')}</button><button class="flags" data-a="nd" aria-label="${t('Contas')}">${ic('flagbr')}<img src="${IMG.globo}" alt=""></button></div>
 <div class="tg" role="tablist"><i></i>${svgTG()}<button role="tab" data-a="mode" data-v="st" aria-selected="${S.mode==='st'}">Swing trade</button><button role="tab" data-a="mode" data-v="dt" aria-selected="${S.mode==='dt'}">Day trade</button></div></header>
 <div class="bd">${corpo()}</div><nav class="nv">${navH()}</nav>`;};
M.raiz=s=>{s.up=()=>{const y=$('.bd .sy',s.el),sx=$$('.bd .sx',s.el).map(x=>x.scrollLeft),top=y?y.scrollTop:0,k=s.k;s.k=S.tab+S.mode;$('.bd',s.el).innerHTML=corpo();$('.nv',s.el).innerHTML=navH();if(!k||k===s.k){const n=$('.bd .sy',s.el);if(n)n.scrollTop=top;$$('.bd .sx',s.el).forEach((x,i)=>x.scrollLeft=sx[i]||0);}posCorpo(s);};s.k=S.tab+S.mode;posCorpo(s);};
const corpo=(e='')=>`<div class="sy"><div class="in ${e}">${S.tab==='explorar'?(S.mode==='dt'?explorarDT():explorar()):S.tab==='ordens'?ordens():S.mode==='st'?inicioST():inicioDT()}</div></div>`;
let ultTotal=null;
function posCorpo(s){
  const tb=$('.tabs',s.el);if(tb)tabInd(tb);
  if(S.tab==='inicio'&&S.mode==='dt'&&!S.hide){calma(1600);const n=totalDia(),e=$('.val',s.el);if(ultTotal!=null&&Math.abs(ultTotal-n)>.004&&e){odo(e,brl(ultTotal));later(()=>odo(e,brl(n)),300);}ultTotal=n;}
  const q=$('.fld input[data-q]',s.el);if(q)q.oninput=()=>{S.oq=q.value;$('#olist').innerHTML=S.mode==='st'&&S.otab==='rf'?listaRF():listaOrdens();};
}
const tabInd=tb=>{const b=$('button.on',tb),i=$('i',tb);if(b&&i)i.style.transform=`translateX(${b.offsetLeft+b.offsetWidth/2-24.5}px)`;};
const raiz=()=>stack[0];

// Troca de contexto (Figma 612:501891): a pílula anda com a mola Gentle (1.022 ms) enquanto a tela vira esqueleto;
// depois de 400 ms o conteúdo entra em 300 ms e o contorno do toggle faz a varredura de 2 s.
A.mode=(m,b)=>{if(S.mode===m)return;S.mode=m;fechaToast();const s=raiz(),el=s.el;contorno.para(el);el.classList.toggle('dt',m==='dt');$$('.tg button',el).forEach(x=>x.setAttribute('aria-selected',x.dataset.v===m));
  trancar(900);calma(TGT.mola+TGT.espera+2600);const tk=A.mode.tk=(A.mode.tk||0)+1,bd=$('.bd',el),vai=$$('.bd>.sy,.bd>.sk',el);
  bd.insertAdjacentHTML('beforeend',S.tab!=='ordens'?`<div class="sk">${S.tab==='explorar'?esqX(m==='dt'):esq()}</div>`:'<div class="sk"><i style="left:16px;top:24px;width:140px;height:24px"></i><i style="left:16px;top:64px;width:343px;height:72px;border-radius:24px"></i><i style="left:16px;top:152px;width:343px;height:72px;border-radius:24px"></i></div>');
  const sk=bd.lastElementChild;an(sk,[{opacity:0},{opacity:1}],TGT.mola,{easing:GENTLE()});
  vai.forEach(x=>{x.inert=true;x.classList.add('sai');an(x,[{opacity:1},{opacity:0}],TGT.mola,{easing:GENTLE(),fill:'forwards'});});
  const fim=A.mode.pend=()=>{if(A.mode.pend===fim)A.mode.pend=null;if(!el.isConnected)return;contorno(el,m);guiaFeito('dt',m==='dt');};
  later(()=>{if(tk!==A.mode.tk)return;const dt=m==='dt'&&S.tab==='inicio';ultTotal=null;bd.innerHTML=corpo('dis');if(!RM){bd.append(sk);sk.style.pointerEvents='none';an(sk,[{opacity:1},{opacity:0}],TGT.entra,{easing:'cubic-bezier(.42,0,.58,1)',fill:'forwards'}).onfinish=()=>sk.remove();}
   s.k=S.tab+S.mode;$('.nv',el).innerHTML=navH();posCorpo(s);if(dt&&!S.hide)subir(el);fim();},RM?300:TGT.mola+TGT.espera);};
const esq=()=>[[16,8,90,24,8],[16,48,112,24,8],[16,80,343,128,24],[16,224,164,32,16],[196,224,92,32,16],[16,288,343,72,24],[16,392,343,340,24]].map(r=>`<i style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;border-radius:${r[4]}px"></i>`).join('');
// O total sobe em passos: cada posição soma o seu resultado
function subir(el){const e=$('.val',el),ls=$$('[data-p]',el);if(!e)return;odo(e,brl(0));const a=posDia('WDOF26'),b=totalDia();
  later(()=>{odo(e,brl(a));ls[0]?.classList.add('hl');},480);later(()=>{odo(e,brl(b));ls[1]?.classList.add('hl');},1250);}
A.nav=k=>{if(k==='negociar'){S.mode==='dt'?A.dtNeg():push('boleta',{k:S.bol.st.k,tabs:[...S.bol.st.tabs]});return;}irAba(k);};
function irAba(k){const s=raiz();if(A.mode.pend){A.mode.tk++;A.mode.pend();}const m=S.tab!==k;S.tab=k;S.oq='';ultTotal=null;$('.bd',s.el).innerHTML=corpo(m?'enter':'');s.k=S.tab+S.mode;$('.nv',s.el).innerHTML=navH();posCorpo(s);}
A.irOrdens=()=>{fechaToast();if(S.mode==='dt'&&stack.some(s=>s.n==='boleta')){S.mode='st';const e=raiz().el;e.classList.remove('dt');$$('.tg button',e).forEach(x=>x.setAttribute('aria-selected',x.dataset.v==='st'));}S.otab='bolsa';S.ostatus='';S.tab='ordens';S.oq='';if(SH)closeSheet();raiz().k='';stack.length>1?pop(stack.length-1):irAba('ordens');};
A.nd=()=>dica();A.back=()=>pop();A.casa=()=>pop(stack.length-1);A.closeSheet=()=>closeSheet();A.fechaToast=()=>fechaToast();A.tec=c=>tecla(c);A.padOff=()=>padOff();
A.olho=()=>{S.hide=!S.hide;const s=raiz(),b=$('[data-a=olho]',s.el);b.innerHTML=ic(S.hide?'eyeoff':'eye');b.setAttribute('aria-pressed',S.hide);s.up();};

// Cabeçalho de seção (componente Section Heading do Figma, 35:132810 e 590:495601): título Regular 16/24 em #C2C2D4,
// 32 px depois da seção anterior e 16 px antes do conteúdo; o link só existe em Serviços. O Explorar tem o seu próprio.
const cabS=(n,link)=>`<div class="sech"><h3>${t(n)}</h3>${link?`<button class="lk" data-a="nd" aria-label="${t('Mostrar mais')}: ${t(n)}">${t('Mostrar mais')}<span>${ic('setad')}</span></button>`:''}</div>`;

/* ---------- Início Swing Trade ---------- */
const linha=(k,a='ativo')=>{const x=ATIVOS[k],d=resDia(k);return `<button class="li row" data-a="${a}" data-v="${k}">${logo(k)}<span class="grow"><b class="ell">${nome(k)}</b><span class="s12 mut">${t('Qtd')} ${qtd(tem(k))}</span></span><span class="r"><b>${v(brl(valorDe(k)))}</b><span class="s12">${negociavel(k)?`<span class="${d.n<0?'dn':'up'}"><i class="tri"></i>${v('R$ '+fm(Math.abs(d.n)))} (${fm(Math.abs(d.p))}%)</span>`:pct(x.ch)}</span></span></button>`;};
// Carteira por Produto e Classe (Figma 590:495602 / 590:495601): rosca fina de 64 px com espaço entre as fatias e lista com bolinha de cor
const rosca=(ps,tt,vl)=>{const r=29,c=2*Math.PI*r;let o=0;return `<div class="wal"><svg class="donut" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="trk"/>${ps.map(([,p,cor])=>{const L_=Math.max(.01,c*p/100-10),s=`<circle cx="32" cy="32" r="${r}" stroke="${cor}" stroke-dasharray="${L_} ${c}" transform="rotate(${-90+o*3.6+(5/c)*360} 32 32)"/>`;o+=p;return s;}).join('')}</svg><span><span class="wov">${tt}</span><b>${v(vl)}</b></span></div>`;};
const pcU=p=>p.replace(/%$/,'<span class="pu">%</span>');
const lprod=(cor,n,p,val,ch,a='nd',x='')=>`<button class="pli" data-a="${a}" data-v="${x}"><span class="pd"><i style="background:${cor}"></i></span><span class="grow"><span class="pt">${t(n)}</span><span class="pp">${pcU(p)}</span></span><span class="pr"><b>${v(val)}</b>${ch==null?'':pct(ch)}</span>${seta}</button>`;
const grupoP=L=>`<div class="pgr">${L.join('')}</div>`;
// Produtos e classes somam as posições da carteira; a variação é o resultado sobre o preço médio
const varDe=L=>L.length?pctDe(soma(L,valorDe),soma(L,custo)):0;
const PRODS=()=>{const p=(c,n,cor)=>{const L=daClasse(c);return [c,n,cor,soma(L,valorDe),varDe(L)];};
 return [p('acoes','Ações','#01B8FE'),p('fiis','Fundos Imobiliários','#E6308A'),p('td','Tesouro Direto','#FFEF66'),p('etfs','ETFs','#00BCD4'),['bdrs','BDRs','#009688',0,0],['estr','Produtos Estruturados','#F44336',FORA.estr,null],['prov','Proventos','#4CAF50',FORA.prov,null],['fut','Futuros','#FFC107',0,0],['opc','Opções','#FF8A00',0,0],['termo','Termo','#CDDC39',0,0],p('outros','Outros','#9E9E9E')];};
const pctT=(x,T)=>x&&x/T<.01?'<1%':fm(x/T*100,x/T*100%1?1:0).replace(/,0$/,'')+'%';
function carteira(){
  if(S.cart==='produtos'){const L=PRODS(),T=investido(),n=L.filter(x=>x[3]).length,it=x=>lprod(x[2],x[1],pctT(x[3],T),brl(x[3]),x[4],CLS[x[0]]?'meusAtivos':'nd',x[0]);return rosca(L.filter(x=>x[3]).map(x=>[x[1],x[3]/T*100,x[2]]),`${t('Total investido')} · ${n} ${t('Produtos')}`,brl(T))+grupoP(L.slice(0,9).map(it))+grupoP(L.slice(9).map(it));}
  if(S.cart==='classe'){const T=investido(),rv=['acoes','fiis','etfs'].flatMap(daClasse),td=daClasse('td'),ou=daClasse('outros');
   const P=[['Renda Variável',r2(soma(rv,valorDe)+FORA.estr),'#01B8FE',varDe(rv),'meusAtivos','acoes'],['Tesouro Direto',soma(td,valorDe),'#FFEF66',varDe(td)],['Outros',soma(ou,valorDe),'#9E9E9E',varDe(ou)],['Proventos',FORA.prov,'#4CAF50',null]].filter(x=>x[1]);
   return rosca(P.map(x=>[x[0],x[1]/T*100,x[2]]),`${t('Total investido')} · ${P.length} ${t('Classes')}`,brl(T))+grupoP(P.map(x=>lprod(x[2],x[0],pctT(x[1],T),brl(x[1]),x[3],x[4],x[5])));}
  const L=Object.keys(S.cust).filter(k=>tem(k)&&negociavel(k)),R=meus(k=>!negociavel(k));
  return L.map(k=>linha(k)).join('')+(S.todos||!L.length?R.map(k=>linha(k,ATIVOS[k].td?'resgItem':'nd')).join(''):'')||`<p class="s14 mut" style="padding:24px 0;text-align:center">${t('Você não tem ativos na carteira')}</p>`;}
const serv=L=>`<div class="srv">${L.map(([i,n])=>`<button data-a="nd">${ic(i)}<span class="grow">${t(n)}</span>${seta}</button>`).join('')}</div>`;
const clube=`url(${IMG.clube})`;
const banner=()=>`<button class="ban crd2" data-a="nd" style="background-image:${clube}"><b>${t('Vantagens para Traders')}</b><span class="t">${t('Desbloqueadas a partir de apenas 1 Minicontrato!')}</span><span class="bt s sm" style="display:inline-block;background:rgba(1,60,120,.85);line-height:32px">${t('Conheça o Clube Trader')}</span></button>`;
const mais=(a,txt)=>`<div class="mais"><button class="bt s sm" data-a="${a}">${ic('ext')}<span>${t(txt)}</span></button></div>`;
const inicioST=()=>{const r=rent(),cdi=Math.round(r.p/1.07*198);return `<div class="lab">${t('Total investido + Conta Investimento')}</div><div class="val">${v(brl(patr()))}</div>
 <div class="btns">${bt('Investir','abrirInv','p sm')}${bt('Resgatar','abrirResg','s sm')}</div>
 <div class="ret"><span class="s12 mut" style="left:16px;top:0">${t('Rentabilidade • Até hoje')}</span><span class="s12" style="left:16px;top:20px;display:flex;gap:8px;align-items:center;white-space:nowrap"><b>${v(brl(r.g))}</b><b class="${r.g<0?'dn':'up'}"><i class="tri"></i>${fm(Math.abs(r.p))} %</b>${cdi>0?`<span class="tag" style="height:16px;line-height:16px;border-radius:4px;padding:0 6px;color:#fff;background:var(--card)"><u style="color:var(--st)"></u>${cdi}% CDI</span>`:''}</span>
 <svg style="left:0;top:44px" width="375" height="130" viewBox="0 -8 375 130" aria-hidden="true"><defs><linearGradient id="gr1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#C2C2D4" stop-opacity=".42"/><stop offset="1" stop-color="#C2C2D4" stop-opacity=".04"/></linearGradient></defs><path d="M0 96L32 97 110 85 188 58.5 267 19 344 0H375V104H0Z" fill="url(#gr1)"/><path d="M0 104H375" stroke="#fff" stroke-opacity=".2"/><path d="M0 85 16 86 170 60 355 34" fill="none" stroke="#8BABF0" stroke-dasharray="2 2"/><path d="M0 96.5H16L32 97 110 85 188 58.5 267 19 344 0H355" fill="none" stroke="#fff"/><path d="M355 0V104" stroke="#fff" stroke-opacity=".4"/><circle cx="355" r="7" fill="#fff" fill-opacity=".24"/><circle cx="355" r="4" fill="#fff"/></svg>
 <span class="m s12">${['Set/24','Dez/24','Mar/25','Jun/25','Set/25'].map(x=>`<span>${t(x)}</span>`).join('')}</span></div>
 <button class="crd" data-a="nd"><span class="logo">${ic('transf')}</span><span class="grow"><span class="s12 mut" style="display:block">${t('Saldo Conta Investimento')}</span>${v(brl(S.conta))}</span>${seta}</button>
 <button class="kv row" data-a="nd" style="width:100%;height:48px;font-size:14px"><span class="lab">${t('Garantia livre')}</span><span style="display:flex;gap:8px;align-items:center"><b>${v(brl(garLivre()))}</b>${seta}</span></button><div class="ln"></div>
 <button class="kv row" data-a="dispo" style="width:100%;height:48px;font-size:14px"><span class="lab">${t('Disponível para negociar')}</span><span style="display:flex;gap:8px;align-items:center"><b>${v(brl(disp()))}</b>${seta}</span></button>${cardAbertas()}
 ${cabS('Minha Carteira')}<div class="chips" style="margin-bottom:${S.cart==='ativos'?12:24}px">${[['produtos','Produto'],['classe','Classe'],['ativos','Ativos']].map(([k,l])=>`<button class="chip ${S.cart===k?'on':''}" data-a="cart" data-v="${k}">${t(l)}</button>`).join('')}</div>
 ${carteira()}${S.cart==='ativos'?mais('todos',S.todos?'Exibir menos':'Exibir todos'):''}
 ${cabS('Para você')}${banner()}
 ${cabS('Serviços',1)}${serv([['shield24','Alocar garantias'],['monitor','Plataformas'],['file','Notas de corretagem'],['cal','Custódia Remunerada'],['rlp','RLP'],['bar-chart-up-ver','Ativos em Subscrição']])}`;};
A.cart=k=>{S.cart=k;raiz().up();};A.todos=()=>{S.todos=!S.todos;raiz().up();};

/* ---------- Início Day Trade ---------- */
const abertoDT=()=>S.pos.WDOF26.q||S.pos.WINZ26.q;
const posRow=(k,q,r)=>`<button class="li" data-a="dtAbre" data-v="${k}" data-p="${k}" style="border-radius:8px;width:100%;text-align:left">${logo(k)}<span class="grow"><b style="display:flex;gap:8px;align-items:center">${k}${q?'':`<span class="tag r" style="height:20px;line-height:20px"><u></u>${t('Finalizada')}</span>`}</b><span class="tag ${q<0?'r':q?'g':''}" style="height:20px;line-height:20px;margin-top:2px">${contr(q)}</span></span><b data-r class="${r<0?'dn':'up'}" style="font-size:14px">${resT(r)}</b></button>`;
const resT=r=>`<i class="tri"></i>${v('R$ '+fm(Math.abs(r)))}`;
const inicioDT=()=>{const p=S.pos,ab=abertoDT();let L;
 if(S.dtTab==='dia')L=posRow('WDOF26',p.WDOF26.q,posDia('WDOF26'))+posRow('WINZ26',p.WINZ26.q,posDia('WINZ26'));
 else L=ab?(p.WDOF26.q?posRow('WDOF26',p.WDOF26.q,posOpen('WDOF26')):'')+(p.WINZ26.q?posRow('WINZ26',p.WINZ26.q,posOpen('WINZ26')):''):`<div style="padding:12px 0 20px"><b>${t('Você não tem posições abertas em Day Trade')}</b><p class="s14 mut" style="margin-top:4px">${t('Ao negociar no modelo de operações Day Trade, seus ativos serão exibidos aqui.')}</p></div>`;
 return `<div class="lab">${t('Resultado Total')}</div><div class="val ${totalDia()<0?'dn':'up'}">${v(brl(totalDia()))}</div>
 <button class="row" data-a="nd" style="display:flex;width:100%;gap:12px;align-items:center;margin-top:-8px"><span class="logo">${ic('shield')}</span><span class="grow"><b class="s12 mut" style="display:block">${t('Garantia livre')}</b>${v(brl(garLivre()))}</span>${seta}</button>
 <div class="bar" style="margin:12px 0 24px"><i style="transform:scaleX(${lim(garLivre()/patr(),0,1).toFixed(3)});transition:transform .8s var(--out)"></i></div>
 <div class="wrap ${ab?'':'x'}" style="margin-bottom:24px"><div><div class="btns">${bt('Negociar','dtNeg','p sm')}${bt('Zerar posições','zerar','s sm')}</div></div></div>
 <button class="crd" data-a="nd"><span class="logo">${ic('transf')}</span><span class="grow"><span class="s12 mut" style="display:block">${t('Saldo Conta Investimento')}</span>${v(brl(S.conta))}</span>${seta}</button>
 ${cabS('Minha posição')}<div class="chips" style="margin-bottom:12px">${[['dia','Resultado do dia'],['aberto','Resultado aberto']].map(([k,l])=>`<button class="chip ${S.dtTab===k?'on':''}" data-a="dtTab" data-v="${k}">${t(l)}</button>`).join('')}</div>${L}
 ${cabS('Clube Trader')}<button class="crd" data-a="nd" style="display:block"><span style="display:flex;align-items:center"><span class="grow"><span class="s12 mut" style="display:block">${t('Próximo benefício para liberar')}</span>${t('Contratos operados no mês')}</span>${seta}</span><span class="bar" style="display:block;margin:12px 0 8px"><i style="transform:scaleX(.3)"></i></span><span class="kv s12"><b class="s12">1/3</b><span class="mut">${t('Plataforma Trader')}</span></span></button>
 ${cabS('Serviços',1)}${serv([['monitor','Plataformas'],['file','Notas de corretagem'],['whats','AIA - Tips no WhatsApp'],['rlp','RLP']])}`;};
A.dtTab=k=>{S.dtTab=k;raiz().up();};A.dtNeg=()=>push('dtk',{k:S.bol.dt.k,tabs:[...S.bol.dt.tabs]},'y');
// Resultado ao vivo no início do Day Trade: total e posições acompanham o preço, uma vez por segundo
let quieto=0;const calma=ms=>{quieto=Math.max(quieto,performance.now()+ms);};
function homeVivo(){
  if(stack.length>1||S.mode!=='dt'||S.tab!=='inicio'||S.hide||performance.now()<quieto)return;const q=raiz().el,e=$('.val',q),n=totalDia();if(!e)return;
  odo(e,brl(n));e.classList.toggle('dn',n<0);e.classList.toggle('up',n>=0);ultTotal=n;
  $$('[data-p]',q).forEach(r=>{const k=r.dataset.p,x=S.dtTab==='dia'?posDia(k):posOpen(k),b=$('[data-r]',r);b.className=x<0?'dn':'up';b.innerHTML=resT(x);});
}
// Tocar numa posição abre a boleta rápida daquele contrato
A.dtAbre=k=>push('dtk',{k},'y');
A.zerar=()=>{const it=(k,l)=>`<button class="ck" role="checkbox" aria-checked="false" data-a="zMarca" data-v="${k}"><span>${t(l)}</span><span class="cb">${CHK}</span></button>`;
 sheet(`<h3>${t('O que você gostaria de fazer?')}</h3><p class="s14 mut" style="margin:4px 0 4px">${t('Essa ação não poderá ser desfeita.')}</p>${it('ord','Cancelar todas as ordens')}<div class="ln"></div>${it('pos','Zerar todas as posições')}<div style="display:flex;margin-top:8px">${bt('Confirmar','zConf','p','','aria-disabled="true"')}</div>`);};
A.zMarca=(k,b)=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true');$('[data-a=zConf]').setAttribute('aria-disabled',!$('#layer [aria-checked=true]'));};
A.zConf=(x,b)=>{const o=$('#layer [data-v=ord]').getAttribute('aria-checked')==='true',p=$('#layer [data-v=pos]').getAttribute('aria-checked')==='true';
 gira(b,1200,()=>{if(o)S.dt.forEach(q=>{if(q.s==='open')q.s='canc';});const bar=$('.bar i',raiz().el);
  if(p){zera('WDOF26');zera('WINZ26');}
  closeSheet(()=>{if(p){bar.style.transform='scaleX(1)';$('.wrap',raiz().el).classList.add('x');later(()=>raiz().up(),RM?10:480);}toast(t(o&&p?'Posições e ordens zeradas.':p?'Posições zeradas.':'Ordens abertas canceladas.'),{bottom:112});if(p)guiaFeito('zerar',1);});});};
const nova=(k,q,px,side,s)=>({id:++OID,t:k,q:Math.abs(q),f:s==='exec'?Math.abs(q):0,px,side,s,novo:1,h:'19:41:'+String(OID%60).padStart(2,'0')});
function zera(k){const p=S.pos[k];if(!p.q)return;const x=S.pxs[k];S.dt.unshift(nova(k,p.q,x,p.q>0?'V':'C','exec'));exec(k,-p.q,x);}
const zeraWdo=()=>zera(TK);

/* ---------- Ordens ---------- */
const ST={open:['b','Aberto'],exec:['g','Executada'],canc:['r','Cancelada']};
const ordH=o=>{const dt=/^W/.test(o.t),n=o.novo;o.novo=0;return `<button class="ord ${n?'new':''}" data-a="ordem" data-v="${o.id}"><span class="kv"><span class="s12 mut">${o.h||'17:59:32'}</span><span style="display:flex;gap:8px"><span class="tag ${ST[o.s][0]}" style="height:20px;line-height:20px"><u></u>${t(ST[o.s][1])}</span><span class="tag ${o.side==='C'?'g':'r'}" style="height:20px;line-height:20px">${LANG==='en'?(o.side==='C'?'B':'S'):o.side}</span></span></span><span style="display:flex;gap:12px;align-items:center;margin-top:8px">${logo(o.t)}<span class="grow"><b style="display:block">${o.t}</b>${dt?`<span class="tag" style="height:20px;line-height:20px">${o.q}${lado(o.side==='C'?1:-1)}</span>`:`<span class="s14 mut">${t('Qtd.')} ${o.f||0} ${t('de')} ${o.q}</span>`}</span><span style="text-align:right">${dt?`<b class="s12">${t('Preço médio')} ${v(fm(o.px))}</b>`:`<b class="s12">${t('Preço')} ${v(brl(o.px))}</b><br><b style="font-size:14px">${v(brl(o.px*o.q))}</b>`}</span></span></button>`;};
function listaOrdens(){const L=(S.mode==='dt'?S.dt:S.st).filter(o=>(!S.oq||o.t.includes(S.oq.toUpperCase()))&&(!S.ostatus||o.s===S.ostatus));const a=L.filter(o=>o.s==='open'),b=L.filter(o=>o.s!=='open');
 const n=`${L.length} ${t(L.length===1?'ordem encontrada':'ordens encontradas')}`;
 if(S.ovis[S.mode]==='tabela')return `<div class="kv" style="margin:16px 0"><span class="mut s14">${n}</span><button class="ic m32" data-a="oCols" aria-label="${t('Personalizar colunas')}">${ic('edit','',16)}</button></div>${tabelaOrdens(L)}`;
 return `<div class="mut s14" style="margin:16px 0">${n}</div>${a.length?`<div class="bandt">${t('Em aberto')}</div>${a.map(ordH).join('')}`:''}${b.length?`<div class="bandt">${t('Hoje, 25/04/25')}</div>${b.map(ordH).join('')}`:''}`;}
const vazio=(h,p,b)=>`<div class="empty"><span class="logo">${ic('inbox')}</span><h3>${t(h)}</h3><p class="mut">${t(p)}</p><div style="display:flex;margin-top:32px">${b}</div></div>`;
function ordens(){const dt=S.mode==='dt';const tabs=dt?'':`<div class="tabs" style="margin-top:-12px">${[['bolsa','Renda variável'],['tesouro','Tesouro'],['rf','Renda Fixa']].map(([k,l])=>`<button class="${S.otab===k?'on':''}" data-a="otab" data-v="${k}">${t(l)}</button>`).join('')}<i></i></div>`;
 if(!dt&&S.otab==='tesouro')return tabs+vazio('Você não possui ordens de Tesouro Direto','Suas ordens serão exibidas aqui. Explore os nossos produtos e comece a investir.',bt('Explorar investimentos','nav','p','explorar'));
 if(!dt&&S.otab==='rf')return tabs+ordensRF();
 const tb=S.ovis[S.mode]==='tabela';
 return `${tabs}<div class="orow" style="margin-top:${dt?0:16}px"><label class="fld"><input data-q placeholder="${t('Buscar ativo')}" value="${S.oq}" aria-label="${t('Buscar ativo')}" autocomplete="off" spellcheck="false">${ic('search')}</label>${icb(tb?'cartoes':'lista','oVis',tb?'Ver em lista':'Ver em tabela')}</div><div class="chips" style="margin-top:16px"><button class="chip ${S.ostatus?'on':''}" data-a="fStatus">${S.ostatus?t(ST[S.ostatus][1]):t('Status')}${ic('chevd')}</button></div><div id="olist">${listaOrdens()}</div>`;}
A.otab=k=>{S.otab=k;const s=raiz();const i=$('.tabs i',s.el).style.transform;s.up();const n=$('.tabs i',s.el),f=n.style.transform;n.style.transition='none';n.style.transform=i;void n.offsetWidth;n.style.transition='';n.style.transform=f;};
A.fStatus=()=>sheet(`<h3>${t('Status')}</h3><div style="margin-top:8px">${[['','Todas'],['open','Aberto'],['exec','Executada'],['canc','Cancelada']].map(([k,l])=>`<button class="kv row" style="width:100%;height:56px" data-a="setStatus" data-v="${k||'*'}" role="radio" aria-checked="${S.ostatus===k}"><span>${t(l)}</span><span class="cb" style="border-radius:50%">${CHK}</span></button>`).join('<div class="ln"></div>')}</div>`);
A.setStatus=k=>{S.ostatus=k==='*'?'':k;closeSheet();raiz().up();};
const kv=(a,b)=>`<div class="kv"><span class="lab">${a}</span><b>${b}</b></div>`;
const NOMEW={WDOF26:'Mini Dólar',WINZ26:'Mini Índice'};
const dataEN=h=>LANG==='en'?'April 25, 2025'+(h?', '+h:''):(h?'Dia ':'')+'25 de abril de 2025'+(h?', '+h:'');
A.ordem=id=>push('ordemDet',{id});
// Botão "Ver" do aviso de ordem enviada ou executada
A.verOrdem=id=>{fechaToast();if(!odO(id))return;const go=()=>{const s=stack.at(-1);if(s.n==='ordemDet'){s.p.id=id;atualiza(s);}else push('ordemDet',{id});};SH?closeSheet(go):go();};
V.ordemDet=p=>{const o=[...S.st,...S.dt].find(x=>x.id==p.id),dt=/^W/.test(o.t),ab=o.s==='open',ex=o.s==='exec';
 const st={open:['#9CB2FF','rgba(156,178,255,.12)','Aberta'],env:['#9CB2FF','rgba(156,178,255,.12)','Aberta'],exec:['#3EEA9B','rgba(62,234,155,.12)','Executada'],canc:['#F28080','rgba(242,128,128,.12)','Cancelada']}[o.s];
 const atual=dt?S.pxs[o.t]:ATIVOS[o.t].px,ch=dt?varDT(o.t):ATIVOS[o.t].ch;
 const lin=(a,b)=>`<div class="odr"><span>${t(a)}</span><b>${b}</b></div>`;
 return `<div class="sy od"><div class="bn"></div><span class="big odl">${logo(o.t)}</span>
 <div class="odc"><div class="odn">${o.t} · ${dt?t(NOMEW[o.t]):ATIVOS[o.t].n}</div><div class="odv">${v(dt?fm(o.px):brl(o.px*o.q))}</div>
 <div class="odd">${ic('cal')}<span>${dataEN(o.h||'17:59:32')}</span></div>
 <div class="odt"><span class="tag" style="background:${st[1]};color:#fff"><u style="background:${st[0]}"></u>${t(st[2])}</span><span class="tag ${o.side==='C'?'g':'r'}" style="font-weight:500">${t(o.side==='C'?'Compra':'Venda')}</span></div>
 <div class="odr"><span>${t('Preço atual')}</span><b>${v(fm(atual))} <span class="s12" style="font-weight:500">${pct(ch)}</span></b></div><div class="ln"></div>
 ${lin('Tipo de ordem',t('Simples'))}${lin('Quantidade enviada',o.q)}${lin('Quantidade executada',ex?(o.f||o.q):(o.f||0))}${lin('Preço enviado',o.mkt?t('A mercado'):v(fm(o.env??o.px)))}${lin('Preço médio executado',v(fm(ex?o.px:0)))}${lin('Validade',dataEN())}
 <div class="odr"><span>${t('Módulo')}</span><span class="odm">${ic(dt?'quick':'candle')}${dt?'Day Trade':'Swing Trade'}</span></div></div>
 <button class="odg" data-a="odNeg" data-v="${o.id}"><span>${t('Ir para negociação')}</span>${ic('chevr')}</button><div style="height:${ab?180:40}px"></div></div>
 <div class="top odh">${icb('close','back','Fechar','k')}<b>${t('Detalhes da ordem')}</b></div>
 ${ab?`<div class="ft col">${bt('Cancelar ordem','odCanc','s',String(o.id))}${bt('Editar ordem','odNeg','p',String(o.id))}</div>`:''}`;};
const odO=id=>[...S.st,...S.dt].find(x=>x.id==id);
// Vindo do aviso, a boleta já está logo abaixo: volta para ela em vez de empilhar outra
A.odNeg=id=>{const o=odO(id),k=o.t,dt=/^W/.test(k),b=stack.at(-2);if(b?.n!==(dt?'dtk':'boleta'))return dt?push('dtk',{k},'y'):push('boleta',{k});
 if(b.p.k!==k){const tabs=b.p.tabs?(b.p.tabs.includes(k)?b.p.tabs:[...b.p.tabs,k]):[b.p.k,k];if(dt){D?.para?.();D=null;b.p={k,tabs};delete b.b;}else b.p={k,tabs,tab:b.p.tab};}pop();};
A.odCanc=id=>{const o=odO(id);sheet(`<h3>${t('Deseja cancelar sua ordem de WDOF26?').replace('WDOF26',o.t)}</h3><p class="s14 mut" style="margin:4px 0 16px">${t('Essa ação não poderá ser desfeita.')}</p><div style="display:flex">${bt('Sim, quero cancelar','odCConf','p',String(id))}</div>`);};
A.odCConf=(id,b)=>gira(b,900,()=>{const o=odO(id);if(o.s==='open')o.s='canc';closeSheet(()=>{const s=stack.at(-1);if(s.n==='ordemDet')atualiza(s);toast(t('Ordem de WDOF26 cancelada.').replace('WDOF26',o.t),{bottom:24});});});
A.cancOrd=(id,b)=>gira(b,900,()=>{[...S.st,...S.dt].find(x=>x.id==id).s='canc';closeSheet(()=>{raiz().up();toast(t('Ordem cancelada.'),{bottom:112});});});

/* ---------- Explorar ---------- */
const DEST={longo:['Longo prazo','d_longo','Foco em longo prazo','Carteira de crescimento','Companhias com foco em crescimento no longo prazo','R$ 2.000,00'],curto:['Curto prazo','d_curto','Foco em curto prazo','Vale e Itaú','Combine essas duas ações na mesma carteira','R$ 4.000,00'],auto:['Automático','d_auto','Robôs de trade','Começar sem complicação','Operações automáticas, com acompanhamento','R$ 6.000,00'],seg:['Segurança','d_seg','Segurança em Renda Fixa','CDB Clear com vencimento','Liquidez diária para a sua reserva','R$ 100,00']};
const lm=(k,ac)=>{const a=ATIVOS[k];if(typeof ac!=='string')ac='cota'; // em .map(lm) o segundo argumento é o índice
 return `<button class="li row" data-a="${ac}" data-v="${k}" style="min-height:64px">${logo(k)}<span class="grow"><b style="font-size:16px;line-height:24px">${k}</b><span class="s14 mut">${a.n}</span></span><span class="r"><b>${brl(a.px)}</b><b>${pct(a.ch)}</b></span></button>`;};
function explorar(){const D=DEST[S.exChip],ico=S.exChip==='auto'?`<img src="${IMG.robo}" width="40" height="40" alt="">`:S.exChip==='curto'?`<span style="display:flex">${logo('VALE3')}<span style="margin-left:-10px">${logo('ITUB4')}</span></span>`:`<span class="ic k">${ic(S.exChip==='seg'?'ex_shield':'rent')}</span>`;
 const an_=[['pam','Escolhas da Pam','Feito com calma, critério e olhar atento'],['kyn','O Kyn indica','O que está realmente no radar dele'],['mur','Murilo falou','Ele olhou, gostou e decidiu compartilhar']];
 return `<div class="sh">${[['ex_up','Ações'],['ex_bag','ETFs'],['ex_coin','Ativos digitais'],['ex_shield','Renda Fixa']].map(([i,n],j)=>`<button data-a="${['busca','etf','nd','nd'][j]}"><i class="sc">${ic(i)}</i><span>${t(n)}</span></button>`).join('')}</div>
 <h3 style="margin:40px 0 16px">${t('Investimentos em destaque')}</h3><div class="sx bl">${Object.keys(DEST).map(k=>`<button class="chip ${S.exChip===k?'on':''}" data-a="exChip" data-v="${k}">${t(DEST[k][0])}</button>`).join('')}</div>
 <div class="sx bl" style="margin-top:16px;margin-bottom:40px"><div class="pic" style="height:225px;background-image:url(${IMG[D[1]]})"><b>${t(D[2])}</b></div><button class="crd" data-a="nd" style="width:300px;flex:none;display:flex;flex-direction:column;align-items:stretch;gap:0;height:225px">${ico}<span style="margin-top:24px">${t(D[3])}</span><span class="s14 mut" style="margin-top:4px;flex:1">${t(D[4])}</span><span class="kv s14" style="border-top:1px solid rgba(255,255,255,.12);padding-top:12px;margin:0 -16px;padding-left:16px;padding-right:16px"><span class="lab">${t('Aplicação mínima')}</span><b>${D[5]}</b></span></button></div>
 <div class="ttl" style="margin:0 0 16px"><h3>${t('Acompanhe o mercado')}</h3></div><div class="sx bl">${[['fav','Minhas ações','ex_star'],['up','Maiores altas','ex_tup'],['down','Maiores baixas','ex_tdn']].map(([k,l,i])=>`<button class="chip ${S.exList===k?'on':''}" data-a="exList" data-v="${k}">${ic(i)}${t(l)}</button>`).join('')}</div>
 <div class="kv" style="margin:12px 0 4px"><span class="s12 mut">${LISTAS[S.exList].length} ${t('ativos')}</span><button data-a="busca" aria-label="${t('Pesquisar ativo')}" style="width:32px;height:32px;display:grid;place-items:center">${ic('plus')}</button></div>${LISTAS[S.exList].map(lm).join('')}
 ${mais('listas','Exibir todos')}
 <h3 style="margin-top:40px">${t('Favoritos dos analistas')}</h3><p class="s14 mut" style="margin-bottom:16px">${t('Curadoria dos investimentos escolhidos por eles')}</p>
 <div class="sx bl">${an_.map(([k,a,b])=>`<button class="pic crd2" data-a="${k==='mur'?'nd':'analista'}" data-v="${k}" style="height:248px;background-image:url(${IMG[k]})"><span style="text-align:left"><b style="display:block">${t(a)}</b><span class="s12 lab" style="display:block;margin-top:8px">${t(b)}</span></span></button>`).join('')}</div>
 ${S.opin?`<div class="crd" style="margin-top:40px;align-items:flex-start"><span class="ic k">${ic('like')}</span><span class="grow"><span>${t('Compartilhe sua opinião')}</span><span class="s14 mut" style="display:block;margin-top:4px">${t('Quão satisfeito você está com a área de explorar?')}</span></span><button data-a="fechaOpin" aria-label="${t('Fechar')}" style="width:32px;height:32px;margin:-4px;display:grid;place-items:center">${ic('close')}</button></div>`:''}`;}
const entraL=(L,s)=>L.forEach((e,i)=>an(e,[{opacity:0,transform:`translateX(${24*s}px)`},{opacity:1,transform:'none'}],320,{delay:i*35}));
A.exChip=k=>{const K_=Object.keys(DEST),s=Math.sign(K_.indexOf(k)-K_.indexOf(S.exChip));if(!s)return;S.exChip=k;raiz().up();const [b,c]=$$('.bl',raiz().el);c.scrollLeft=0;centra(b,$('.chip.on',b));entraL([...c.children],s);};
A.exList=k=>{const K_=['fav','up','down'],s=Math.sign(K_.indexOf(k)-K_.indexOf(S.exList));if(!s)return;S.exList=k;raiz().up();const b=$$('.bl',raiz().el)[2];centra(b,$('.chip.on',b));entraL($$('.in>.li',raiz().el),s);};A.fechaOpin=()=>{S.opin=false;raiz().up();};
A.analista=k=>push('analista',{k});
// Item da busca: volta para a boleta que abriu a busca com o novo ativo, ou abre a boleta do ativo
A.buscaItem=k=>{const b=stack.at(-2),tabs=b?.p.tabs?(b.p.tabs.includes(k)?b.p.tabs:[...b.p.tabs,k]):[k];if(b&&b.n==='dtk'){D?.para?.();D=null;b.p={k,tabs};delete b.b;pop();return;}if(b&&b.n==='boleta'){b.p={k,tabs,tab:b.p.tab};pop();}else push('cota',{k});};A.cota=k=>push('cota',{k});A.busca=()=>push('busca',{dt:stack.at(-1).n==='dtk'});
V.analista=p=>{const pam=p.k==='pam';const c=(i,a,b,tg,L)=>`<div class="prod" style="display:block;margin-bottom:24px"><div style="display:flex;gap:12px"><span class="ic k">${ic(i)}</span><span><b>${t(a)}</b><br><span class="s12 mut">${t(b)}</span></span></div><div class="chips" style="margin:12px 0 8px">${tg.map(x=>`<span class="tag" style="background:var(--bg)">${t(x)}</span>`).join('')}</div>${L.map(x=>`<div class="kv s14" style="height:32px"><span class="lab">${t(x[0])}</span><b>${x[1]}</b></div>`).join('')}<div style="display:flex;margin-top:12px">${bt('Saiba mais','nd','s sm grow')}</div></div>`;
 return `<div style="position:absolute;inset:0 0 auto;height:300px;background:url(${IMG[p.k]}) 50% 12%/cover"></div><div class="top">${icb('back','back','Voltar','k')}</div><div class="sy" style="position:absolute;inset:0"><div><div style="height:248px"></div><div style="background:var(--bg);border-radius:24px 24px 0 0;padding:24px 16px 56px;min-height:564px"><b style="font-size:20px">${t(pam?'Escolhas da Pam':'O Kyn indica')}</b><p class="s14 mut" style="margin:4px 0 24px">${t(pam?'Feito com calma, critério e olhar atento':'O que está realmente no radar dele')}</p><h3 style="margin-bottom:12px">${t('Robôs de Trading')}</h3>${c('robot','Price Trend','Mini dólar',['Classificação ouro','Tendência'],[['Rentabilidade','R$ 4.000,00'],['Taxa de acerto','40,34%'],['Perda máxima','12,45%']])}<h3 style="margin-bottom:12px">Clear Invest</h3>${c('wallet','Carteira Global ETFs','Invista no mercado global através de ETFs',['ETFs'],[['Aplicação mínima','R$ 10.000,00'],['Próxima execução',t('31/12/2026')]])}</div></div></div>`;};

/* ---------- Investir e busca ---------- */
A.abrirInv=()=>sheetInv();
const topo=(tt,x='')=>`<div class="top">${icb('back','back','Voltar')}<b class="g">${tt}</b>${x}</div>`;
const lmW=k=>`<button class="li row" data-a="buscaItem" data-v="${k}" style="min-height:64px">${logo(k)}<span class="grow"><b style="font-size:16px;line-height:24px">${k}</b><span class="s14 mut">${t(NOMEW[k])}</span></span><span class="r"><b>${fm(S.pxs[k])}</b><b>${pct(varDT(k))}</b></span></button>`;
const achados=(q,dt)=>{if(dt){const L=Object.keys(TKS).filter(k=>!q||(k+t(NOMEW[k])).toUpperCase().includes(q.toUpperCase()));return L.length?`<div class="s12 mut" style="margin:16px 0 4px">${q?L.length+' '+t('ativos encontrados'):t('Recentes')}</div>`+L.map(lmW).join(''):`<div style="padding:32px 0;text-align:center"><b>${t('Nenhum ativo encontrado')}</b><p class="s14 mut">${t('Confira o código e tente de novo.')}</p></div>`;}const L=Object.keys(ATIVOS).filter(k=>ATIVOS[k].px&&(q?(k+ATIVOS[k].n).toUpperCase().includes(q.toUpperCase()):['OIBR3','BBSE3','VALE3','ITUB4'].includes(k)));
 return L.length?`<div class="s12 mut" style="margin:16px 0 4px">${q?L.length+' '+t('ativos encontrados'):t('Recentes')}</div>`+L.map(k=>lm(k,'buscaItem')).join(''):`<div style="padding:32px 0;text-align:center"><b>${t('Nenhum ativo encontrado')}</b><p class="s14 mut">${t('Confira o código e tente de novo.')}</p></div>`;};
V.busca=(p)=>`${topo(t('Pesquisar ativo'))}<div class="pg"><div style="padding:24px 16px 0"><label class="fld" data-a="foca"><input placeholder="${t('Pesquisar ativo')}" value="${p.q||''}" aria-label="${t('Pesquisar ativo')}" inputmode="none" autocomplete="off" spellcheck="false"><button data-a="limpa" aria-label="${t('Apagar')}" style="width:32px;height:40px;display:grid;place-items:center;color:#fff">${ic('close')}</button></label></div><div class="sy" style="position:absolute;inset:64px 0 0"><div style="padding:0 16px 300px" id="ach">${achados(p.q,p.dt)}</div></div></div>`;
M.busca=s=>{const i=$('input',s.el);i.oninput=()=>{s.p.q=i.value;$('#ach',s.el).innerHTML=achados(i.value,s.p.dt);$('.sy',s.el).scrollTop=0;};if(!s.f){s.f=1;later(()=>{if(stack.at(-1)===s)A.foca();},RM?20:430);}};
A.foca=()=>{const s=stack.at(-1),f=$('.fld',s.el);if(!f)return;$('input',f).focus({preventScroll:true});if(!PAD)padOn({el:f,tipo:'txt'});};
A.limpa=()=>{const i=$('input',stack.at(-1).el);i.value='';i.dispatchEvent(new Event('input'));i.focus({preventScroll:true});};

/* ---------- Detalhe e cotação ---------- */
A.ativo=k=>push('ativo',{k});A.negociar=k=>push('boleta',{k});
// Só a barra de cima fica fixa; faixa, logo, nome e preço rolam com o conteúdo
const barra=tt=>`<div class="top topb">${icb('back','back','Voltar','k')}<b class="g">${tt}</b></div>`;
const grande=k=>ATIVOS[k].l?`<span class="big" style="background-image:url(${IMG[ATIVOS[k].l]})"></span>`:`<span class="big" style="background-color:#24226a">${ic('ativo','',28)}</span>`;
V.ativo=p=>{const a=ATIVOS[p.k],h=S.cust[p.k],rd=resDia(p.k),rt=resTot(p.k),rv=['acoes','fiis','etfs'].flatMap(daClasse),sn=n=>(n<0?'- ':'+ ')+'R$ '+fm(Math.abs(n));
 return `${barra(LANG==='en'?p.k+' details':'Detalhes de '+p.k)}<div class="sy rola"><div><div class="bn"></div>${grande(p.k)}<div style="padding:236px 16px 136px"><b class="s14">${p.k} • ${a.n}</b><div style="font-size:24px;line-height:32px;font-weight:500;margin-top:4px">${v(brl(valorDe(p.k)))}</div><span class="s14 mut">${t(tem(p.k)<0?'Posição vendida':'Posição atual')}</span>
 <button class="crd" data-a="nd" style="margin-top:32px"><span class="ic k">${ic('rent')}</span><span class="grow">${t('Rentabilidade histórica')}</span>${seta}</button>
 <div style="display:flex;gap:16px;margin:16px 0">${[[rd,'Resultado diário'],[rt,'Resultado total']].map(x=>`<div class="prod" style="display:block;height:120px"><b>${v(sn(x[0].n))}</b><br><span class="s14 mut">${t(x[1])}</span><b class="s12" style="display:block;margin-top:12px">${pct(x[0].p)}</b></div>`).join('')}</div>
 <div class="prod" style="display:block">${[[tem(p.k)<0?'Valor vendido':'Valor aplicado',brl(Math.abs(custo(p.k)))],['Quantidade',qtd(tem(p.k))],['Preço médio',h?brl(h.avg):'-'],['Preço atual',brl(preco(p.k))],['Alocação em RV',tem(p.k)<0?'-':fm(rv.length?valorDe(p.k)/soma(rv,valorDe)*100:0,1)+'%']].map(x=>`<div class="kv s14" style="height:32px"><span class="lab">${t(x[0])}</span><b>${v(x[1])}</b></div>`).join('')}<div class="ln" style="margin:12px 0"></div><button class="kv s14" data-a="nd" style="width:100%;height:32px"><span>${t('Editar preço médio')}</span>${seta}</button></div></div></div></div><div class="ft">${bt('Saiba mais','cota','s',p.k)}${bt('Negociar','negociar','p',p.k)}</div>`;};
// Detalhes do ativo (Figma 612:506349): só a barra de cima fica fixa
const ANALISES=[['an1','25 Fev, 2025','Ações das companhias petrolíferas','Confira aqui os resultados da Petrobras do 4 Trimestre de 2024'],['an2','17 Fev, 2025','Data Expert: Monitor semanal de preço','Nesse relatório, apresentamos nosso monitor semanal do Preço de paridade de importação de petrobras.'],['an3','10 Fev, 2025','Data Expert: Monitor semanal de preço','Analistas seguem recomendando compra para Petrobras, mas estão mais divididos com Vale']];
function grafCota(px,up){const c=up?'#3EEA9B':'#F28080',P=[[2,95],[86,31.7],[155,49.3],[224,0],[264,49.3],[292,0]].map(([x,y])=>[x,up?27+y:110-y]),y0=up?21:116,pr=y=>fm(px*(1+(y0-y)/47*.0035)),tx=fm(px),w=Math.max(41,14+tx.length*6);
 const L='M'+P.map(q=>q[0]+' '+q[1].toFixed(1)).join('L');
 return `<svg class="gcota" width="343" height="283" viewBox="0 0 343 283" role="img" aria-label="${t('Gráfico')} ${tx}"><g fill="#fff" fill-opacity=".12">${[14,84,153,222,291].map(x=>`<rect x="${x}" width="1" height="257"/>`).join('')}${[46.9,95.7,144.5,193.2].map(y=>`<rect x="2" y="${y}" width="341" height=".5"/>`).join('')}</g>
 <g fill="#8B8AAD" font-size="12" dominant-baseline="central">${[39,86,133,181,228,275].filter(y=>Math.abs(y-y0)>15).map(y=>`<text x="343" y="${y}" text-anchor="end">${pr(y)}</text>`).join('')}${['13:00','14:00','15:00','16:00','17:00'].map((h,i)=>`<text x="${[0,69,138,206,276][i]}" y="274">${h}</text>`).join('')}</g>
 <path d="${L}" fill="none" stroke="#8B8AAD" stroke-linejoin="round" pathLength="1" class="gdes"/><path d="M0 ${y0}H${343-w-4}" stroke="${c}" stroke-dasharray="4 4"/>
 <path d="M${343-w-6} ${y0}l7-6v12z" fill="${c}"/><rect x="${343-w}" y="${y0-8}" width="${w}" height="16" rx="4" fill="${c}"/><text x="${343-w/2}" y="${y0+.5}" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="500" fill="#16145B">${tx}</text></svg>`;}
V.cota=p=>{const a=ATIVOS[p.k],px=preco(p.k),up=a.ch>=0,f=m=>brl(px*m),mi=' '+t('mi'),ab=!p.res0;
 const lin=(l,x)=>`<div class="kv s14" style="height:24px;margin-top:16px"><span class="lab">${t(l)}</span><b>${x}</b></div>`;
 return `${barra(p.k)}<div class="sy rola"><div><div class="bn"></div>${grande(p.k)}
 <div class="cotah"><b class="s14">${p.k} • ${a.n}</b><div>${brl(px)}</div><p class="s14"><b>${brl(Math.abs(px*a.ch/100))}</b><b>${pct(a.ch).replace('%','<i>%</i>')}</b><span class="mut">${t('Hoje')}</span></p></div>
 <div style="padding:364px 16px 136px">
 <div class="cchip"><button class="chip" data-a="nd">1H${ic('chevd')}</button><button class="chip" data-a="nd">${ic('linhag')}${t('Linha')}${ic('chevd')}</button></div>${grafCota(px,up)}
 <div class="prod" style="display:block;margin:32px 0 16px"><b style="display:block;line-height:24px">${t('Recomendação')}</b><span class="s12 mut" style="display:block;margin-top:4px">${t('Última atualização em 02/06/2025')}</span><span class="tag" style="margin-top:16px;color:var(--lab)"><u style="width:8px;height:8px;background:var(--gr)"></u>${t('Compra')}</span>${lin('Preço-Alvo',f(1.15))}${lin('Potencial',pct(15,0)).replace('margin-top:16px','margin-top:4px')}<div style="display:flex;margin-top:16px"><button class="bt s sm grow" data-a="nd" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px">${ic('relat')}<span>${t('Ler relatório completo')}</span></button></div></div>
 <button class="kv acd" data-a="cotaRes" aria-expanded="${ab}"><span class="lab">${t('Resumo')}</span>${ic('chevd','',24)}</button><div class="acc" ${ab?'':'hidden'}>${[['Fechamento Anterior',f(1-a.ch/100)],['Abertura',f(.996)],['Máxima do dia',f(1.012)],['Mínima do dia',f(.991)],['Quantidade negociada',fm(7.3,1)+mi],['Volume',fm(88.1,1)+mi],['Volume Médio',fm(271.4,1)+mi]].map(z=>lin(...z)).join('')}</div>
 <div class="ln" style="margin:16px -16px 32px"></div><div class="lab" style="line-height:24px;margin-bottom:16px">${t('Análises')}</div>
 <div class="sx bl anl">${ANALISES.map(z=>`<button class="ana" data-a="nd"><i><u style="background-image:url(${IMG[z[0]]})"></u></i><span class="s12">${t(z[1])}</span><b>${t(z[2])}</b><span class="s14">${t(z[3])}</span></button>`).join('')}</div><div class="pts" aria-hidden="true">${ANALISES.map((z,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div></div></div><div class="ft">${bt('Negociar','negociar','p',p.k)}</div>`;};
// Os cards ficam alinhados e do mesmo tamanho; só os pontos acompanham a rolagem
M.cota=s=>{const c=$('.anl',s.el),L=$$('.ana',c),d=$$('.pts i',s.el),f=()=>{const m=c.scrollWidth-c.clientWidth,x=c.scrollLeft,n=L.length-1,q=m<=0?0:x<=302*(n-1)?x/302:n-1+(x-302*(n-1))/(m-302*(n-1));
 const i=Math.round(Math.max(0,Math.min(n,q)));d.forEach((e,j)=>e.classList.toggle('on',i===j));};c.onscroll=f;f();assenta(c);};
A.cotaRes=(x,b)=>{const s=stack.at(-1),e=b.nextElementSibling,ab=e.hidden;s.p.res0=!ab;b.setAttribute('aria-expanded',ab);e.getAnimations().forEach(q=>q.cancel());e.hidden=false;const h=e.scrollHeight+'px',K_=[{height:'0px',opacity:0},{height:h,opacity:1}];an(e,ab?K_:K_.reverse(),280).onfinish=()=>{e.hidden=!ab;};};

/* ---------- Disponível para negociar (Figma 649:507721) ---------- */
// De onde sai o saldo projetado. As linhas somam o total, que é o mesmo "Disponível para negociar" do Início e da boleta; depois de comprar acima do saldo ele fica negativo (o que falta cobrir) e o disponível vai a zero.
// D+1 e D+2 ficam em zero porque aqui a compra e a venda executadas entram na conta na hora; o Day Trade aberto só entra ao encerrar.
const dispL=()=>[['Saldo Conta Investimento',S.conta],['D+1 • '+t('28/04'),0],['D+2 • '+t('29/04'),0],['Resultado total em Day Trade',0],['Compras em aberto',-reserva()]];
V.dispo=()=>{const L=dispL(),tot=v(brl(r2(L.reduce((a,x)=>a+x[1],0)))),sn=n=>(n>0?'+':'')+brl(n||0);
 return `<div class="top">${icb('close','back','Fechar')}</div><div class="pg sy"><div style="padding:24px 16px 48px"><div class="lab" style="line-height:24px">${t('Saldo Projetado')}</div><div class="val" style="margin-bottom:24px">${tot}</div>
 <ol class="etp">${L.map(([l,n],i)=>`<li><span class="logo">${ic(i?'plus':'visto')}</span><span class="grow">${/^D\+/.test(l)?l:t(l)}</span><b>${v(i?sn(n):brl(n))}</b></li>`).join('')}</ol>
 <div class="ln" style="margin:20px 0 16px"></div><div class="kv s14" style="height:24px"><span class="lab">${t('Saldo Projetado')}</span><b>${tot}</b></div>
 <button class="lk lkb" data-a="dispAjuda">${t('Entenda essas informações')}<span>${ic('setad')}</span></button></div></div>`;};
A.dispo=()=>push('dispo',{});
A.dispAjuda=()=>sheet(`<h3 class="shh">${t('Entenda essas informações')}</h3><dl class="ent">${[['Saldo Conta Investimento','O dinheiro que já está na sua conta, com as compras, as vendas e o Day Trade que você já encerrou.'],['D+1 e D+2','O que entra ou sai da conta nos próximos dois dias úteis.'],['Resultado total em Day Trade','Posições abertas ainda não contam. Quando você encerra, o resultado vai direto para o saldo da conta.'],['Compras em aberto','O valor reservado para ordens de compra que ainda não foram executadas.']].map(([a,b])=>`<dt>${t(a)}</dt><dd>${t(b)}</dd>`).join('')}</dl><div style="display:flex">${bt('Fechar','closeSheet')}</div>`);

/* ---------- Boleta Swing Trade ---------- */
// Abas: ativo atual em pílula branca, os outros em círculo com o logo, depois o "+"
const abas=p=>`<div class="abas sx">${p.tabs.map(k=>k===p.k?`<div class="tab">${logo(k)}${k}<button data-a="abaFecha" data-v="${k}" aria-label="${t('Fechar')} ${k}">${ic('arrowTag')}</button></div>`:`<button class="ic abi" data-a="abaVai" data-v="${k}" aria-label="${k}">${logo(k)}</button>`).join('')}</div>${icb('plus','busca','Pesquisar ativo')}<span class="grow"></span>${(requestAnimationFrame(()=>$$('.abas').forEach(abaVisivel)),'')}`;
// Faixa de abas rola até mostrar a aba ativa inteira
function abaVisivel(a){const e=$('.tab',a);if(!e)return;const L=e.offsetLeft-a.offsetLeft;if(L<a.scrollLeft)a.scrollLeft=L;else if(L+e.offsetWidth>a.scrollLeft+a.clientWidth)a.scrollLeft=L+e.offsetWidth-a.clientWidth;}
function abaPara(k,tabs){const s=stack.at(-1);padOff();const f=abaFoto(s),L0=s.p.tabs||[],dir=Math.sign(L0.indexOf(k)-L0.indexOf(s.p.k))||1;if(s.n==='dtk'){D?.para?.();D=null;s.p={k,tabs,ok:true};delete s.b;}else s.p={k,tabs,tab:s.p.tab};atualiza(s);abaAnima(s,f,dir);}
A.abaVai=k=>abaPara(k,stack.at(-1).p.tabs);
A.abaFecha=k=>{const s=stack.at(-1),L=s.p.tabs,i=L.indexOf(k),n=L.filter(x=>x!==k);if(!n.length)return pop();abaPara(n[Math.min(i,n.length-1)],n);};
const tabA=(k,c)=>`<div class="tab">${logo(k)}${k}<button data-a="back" aria-label="${t('Fechar')}">${ic('arrowTag')}</button></div>`;
const estim=p=>p.q*(p.mkt?ATIVOS[p.k].px:p.px);
// Abas da boleta simples (Figma, componente Boleta simples: Posição 35:89281, Ofertas 35:89169 e Ordens 35:89321)
const INFO='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#9CB2FF"/><path d="M12 10.6v5.6M12 7.4v1.5" stroke="#02004D" stroke-width="1.6"/></svg>';
const semItens=(h,x)=>`<div class="fbk">${INFO}<b>${t(h)}</b><p>${t(x)}</p></div>`;
function cardPos(k){if(!tem(k))return semItens('Sem posição','Quando você comprar esse ativo, sua posição aparecerá por aqui.');
 const l=(a,b)=>`<div class="kv"><span class="lab">${t(a)}</span>${b}</div>`,r=x=>`<span class="res"><b>${v((x.n<0?'- ':'')+'R$ '+fm(Math.abs(x.n)))}</b><b class="s12">${pct(x.p)}</b></span>`;
 return `<div class="cpos"><div>${l(tem(k)<0?'Posição vendida':'Posição',`<b>${v(brl(valorDe(k)))}</b>`)}${l('Quantidade',`<b>${v(qtd(tem(k)))}</b>`)}${l('Preço médio',`<b>${v(brl(S.cust[k].avg))}</b>`)}${l('Resultado total',r(resTot(k)))}${l('Resultado do dia',r(resDia(k)))}</div><button data-a="ativo" data-v="${k}"><span>${t('Ver detalhes')}</span>${seta}</button></div>`;}
// O ícone de informação explica de onde sai cada valor
const CONTAS={est:'Preço vezes a quantidade',gar:'Saldo e investimentos, menos a margem em uso',disp:'Saldo da conta, menos as ordens em aberto'};
A.conta=k=>dica(CONTAS[k]);
// Aviso abaixo da quantidade: compra acima do saldo (Figma 659:512974) e venda a descoberto (659:513332). Os dois deixam seguir.
// A boleta serve aos dois lados: o aviso de venda só entra depois que a pessoa toca em Vender (p.int)
const precoO=p=>p.mkt?ATIVOS[p.k].px:p.px,mexe=(p,c)=>caixa(p.k,c?'C':'V',p.q,precoO(p),c?curto(p.k):dispQ(p.k));
const acimaSaldo=p=>-mexe(p,1)>disp()+.001,descob=p=>p.q>dispQ(p.k),vende=p=>p.int==='V'&&descob(p);
const avisoQ=p=>p.int==='V'?descob(p)?t('Valor maior que o disponível em carteira para venda. Ao seguir você estará fazendo uma operação vendida.'):'':p.q&&acimaSaldo(p)?t('Valor maior que seu saldo. Use suas garantias ou adicione saldo em até 2 dias úteis.'):'';
V.boleta=p=>{p.tabs??=[p.k];S.bol.st={k:p.k,tabs:[...p.tabs]};const a=ATIVOS[p.k];p.q??=100;p.mkt??=true;p.px??=a.px;p.tab??='of';const B=[[500,'40K'],['2,7K','35K'],['9,4K','92K'],[100,'13K'],['1,5K','24K'],['2,3K',400],['7,7K','2,2K'],['7,7K','35K'],['6,1K','22K'],['5,8K','13K'],['3,2K','24K'],['1,9K',400]];
 const corpo_=p.tab==='of'?`<div class="bk h"><i style="font-style:normal">${t('Qtd.')}</i><i style="font-style:normal">${t('Compra')}</i><i style="font-style:normal">${t('Venda')}</i><i style="font-style:normal">${t('Qtd.')}</i></div>${B.map((b,i)=>`<div class="bk"><i style="font-style:normal">${b[0]}</i><span class="c">${fm(a.px-.01*(i+1))}</span><span class="v">${fm(a.px+.01*i)}</span><i style="font-style:normal">${b[1]}</i></div>`).join('')}`
 :p.tab==='po'?cardPos(p.k)
 :(S.st.filter(o=>o.t===p.k).map(ordH).join('')||semItens('Sem ordens','Quando você envia uma ordem no dia, ela aparecerá por aqui em breve.'));
 return `<div class="top">${icb('back','back','Voltar')}${abas(p)}${icb('gear','nd','Configurações')}</div>
 <div class="pg sy"><div style="padding:24px 16px 136px"><div class="kv"><button class="chip" data-a="nd">Swing trade${ic('chevd')}</button><button class="chip" data-a="nd">${t('Simples')}${ic('chevd')}</button></div>
 <div class="li" style="margin:16px 0;min-height:48px">${logo(p.k)}<span class="grow"><b>${p.k}</b><span class="s12 mut">${a.n}</span></span><span class="r"><b>${brl(a.px)}</b><b>${pct(a.ch)}</b></span></div>
 <div class="box" data-a="edPx" data-f="px" role="button" tabindex="0" aria-label="${t('Preço')}"><span class="lab">${t('Preço')}</span><b data-x="px"></b><span class="e"></span><span data-x="pxi"></span></div>
 <div class="box" style="margin-top:16px" data-a="edQ" data-f="q" role="button" tabindex="0" aria-label="${t('Quantidade')}"><span class="fl">${t('Quantidade')}</span><span class="lab">${t('Qtd')}</span><b data-x="q"></b><span class="e"></span><button class="pm" data-a="qMenos" aria-label="${t('Diminuir')}">${ic('minus')}</button><button class="pm" data-a="qMais" aria-label="${t('Aumentar')}">${ic('plus')}</button></div>
 ${(x=>`<div class="msg ${x?'on':''}"><div><p class="s12 mut" data-x="err" role="status">${x}</p></div></div>`)(avisoQ(p))}
 <div style="margin-top:14px">${[['Valor estimado','est',''],['Garantia livre','gar',v(brl(garLivre()))],['Disponível para negociar','disp',v(brl(disp()))]].map(([l,k,x])=>`<div class="kv s14" style="height:28px"><span class="lab inl">${t(l)}<button data-a="conta" data-v="${k}" aria-label="${t('Entenda este valor')}: ${t(l)}">${ic('info')}</button></span><b data-x="${k}">${x}</b></div>`).join('')}<div class="kv s14" style="height:28px"><button class="inl" data-a="nd"><b>${t('Validade')}: ${t('Hoje')}</b>${ic('edit16')}</button></div></div>
 <div class="tabs tbo">${[['po','Posição'],['of','Ofertas'],['or','Ordens']].map(([k,l])=>`<button class="${p.tab===k?'on':''}" data-a="bTab" data-v="${k}">${t(l)}</button>`).join('')}<i></i></div>${corpo_}</div></div>
 <div class="ft">${bt('Vender','stOrdem',vende(p)?'p':'s','V')}${bt('Comprar','stOrdem',vende(p)?'s':'p','C')}</div>`;};
M.boleta=s=>{tabInd($('.tabs',s.el));pintaB(s);};
function pintaB(s){const p=s.p,g=x=>$(`[data-x=${x}]`,s.el),e=estim(p),pad=PAD&&s.el.contains(PAD.el)?PAD.el.dataset.f:'',car='<i class="car"></i>';g('q').innerHTML=p.q+(pad==='q'?car:'');g('px').innerHTML=(p.mkt?t('A mercado'):brl(p.px))+(pad==='px'?car:'');
 g('pxi').innerHTML=p.mkt?ic('edit'):`<button class="chip on" data-a="mkt">${t('A mercado')}</button>`;g('est').innerHTML=v(brl(e));const x=avisoQ(p),er=g('err'),ms=er.closest('.msg');if(x&&er.textContent!==x){er.textContent=x;if(ms.classList.contains('on'))an(er,[{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],260);}ms.classList.toggle('on',!!x);
 $('[data-a=stOrdem][data-v=C]',s.el).setAttribute('aria-disabled',!p.q);const V_=$('[data-a=stOrdem][data-v=V]',s.el);V_.setAttribute('aria-disabled',!p.q);
 // Na venda a descoberto, como no Figma, Vender vira a ação principal
 const vd=vende(p);for(const [b,f] of [[V_,vd],[$('[data-a=stOrdem][data-v=C]',s.el),!vd]]){b.classList.toggle('p',f);b.classList.toggle('s',!f);}}
const bs=()=>stack.at(-1);
A.bTab=k=>{const s=bs();padOff();const i=$('.tabs i',s.el).style.transform;s.p.tab=k;atualiza(s);const n=$('.tabs i',s.el),f=n.style.transform;n.style.transition='none';n.style.transform=i;void n.offsetWidth;n.style.transition='';n.style.transform=f;};
const passo=p=>p.q>=100||p.k.endsWith('11')&&p.q>=100?100:p.q<10?1:10;
A.qMais=()=>{const s=bs();s.p.q+=s.p.q<100?(s.p.q<10?1:10):100;s.p.q=Math.min(99900,s.p.q);pintaB(s);};A.qMenos=()=>{const s=bs();s.p.q=Math.max(1,s.p.q-(s.p.q<=10?1:s.p.q<=100?10:100));pintaB(s);};
A.edQ=(x,b)=>{const s=bs();padOn({el:b,tipo:'int',val:()=>s.p.q,set:n=>{s.p.q=n;pintaB(s);},done:()=>{if(!s.p.q)s.p.q=1;pintaB(s);}});pintaB(s);};
A.edPx=(x,b)=>{const s=bs();s.p.mkt=false;padOn({el:b,tipo:'money',val:()=>s.p.px,set:n=>{s.p.px=n;pintaB(s);},done:()=>{if(!s.p.px){s.p.px=ATIVOS[s.p.k].px;s.p.mkt=true;}pintaB(s);}});pintaB(s);};
A.mkt=()=>{const s=bs();padOff();s.p.mkt=true;s.p.px=ATIVOS[s.p.k].px;pintaB(s);};
A.stOrdem=sd=>{padOff();const s=bs(),p=s.p,e=estim(p),c=sd==='C',vd=!c&&descob(p),lido=p.int==='V';p.int=sd;pintaB(s);
 // Primeiro toque em Vender acima da carteira: mostra o aviso. O toque seguinte leva à confirmação
 if(vd&&!lido){$('.pg',s.el).scrollTo({top:0,behavior:'smooth'});return;}
 p.sd=sd;const sg=mexe(p,c),inf=(a,b)=>`<div class="cinf"><b>${INFO}${t(a)}</b><p>${t(b)}</p></div>`;
 sheet(`<h3 style="margin-bottom:12px">${t(c?'Confirmar ordem de compra':'Confirmar ordem de venda')}</h3>${kv(t('Preço por ativo'),p.mkt?t('A mercado')+' · '+brl(ATIVOS[p.k].px):brl(p.px))}${kv(`${t('Quantidade')} ${p.k}`,p.q)}${vd?kv(t('Ações emprestadas'),qtd(p.q-dispQ(p.k))):''}${kv(t('Validade'),t('Hoje'))}${kv(t('Valor estimado'),brl(e))}${kv(t('Saldo projetado'),brl(r2(S.conta+sg)))}<div class="ln" style="margin:8px 0"></div>${kv(t('Saldo projetado em até dois dias'),brl(r2(S.conta-reserva()+sg)))}${c&&acimaSaldo(p)?inf('Compra acima do saldo disponível','O valor faltante será cobrado e pode ser adicionado à sua conta em até 2 dias úteis'):vd?inf('Venda maior que sua carteira','Você vende agora ações emprestadas e compra depois, esperando que o preço caia.'):''}<div style="display:flex;margin-top:16px">${bt('Confirmar','stConfirma')}</div>`);};
// A ordem a mercado (ou com preço já atingido) executa em alguns segundos; a limitada espera e reserva o valor
A.stConfirma=(x,b)=>{const s=bs(),p=s.p;gira(b,1100,()=>{const o=nova(p.k,p.q,p.mkt?ATIVOS[p.k].px:p.px,p.sd,'open');if(p.mkt)o.mkt=1;if(p.sd==='V'&&descob(p))o.vd=1;p.int='';S.st.unshift(o);closeSheet();push('feito',{o});guiaFeito('comprar',p.sd==='C');if(naHora(o))later(()=>concluiST(o),4000);});};
const passoH=(i,g,a,b)=>`<div class="tl ${g?'g':''}"><span class="ic">${ic(i)}</span><span><span style="line-height:24px">${a}</span><br><span class="s14 mut">${b}</span></span></div>`;
const okT=(tt,val,sub,ps,bts)=>`<div class="bn g"></div><div class="top">${icb('close','casa','Fechar','k')}<span class="grow"></span>${icb('chat','nd','Conversas','k')}</div><span class="big pop">${ic('sent','',40)}</span><div style="position:absolute;inset:236px 16px 0" class="enter"><b class="lab">${t(tt)}</b><div style="font-size:32px;line-height:44px;font-weight:500">${val}</div><div class="s14 lab" style="margin-bottom:12px">${sub}</div><div class="lab" style="margin-bottom:20px">${t('Próximos passos')}</div>${ps}</div><div class="ft col">${bts}</div>`;
V.feito=({o})=>okT('Sua ordem foi enviada',brl(o.px*o.q),`${o.t} · ${ATIVOS[o.t].n}`,passoH('sent',1,t('Envio'),t('Hoje')+', 19:41')+passoH('clock',0,t(o.side==='C'?'Prazo para débito em conta':'Prazo para crédito em conta'),t('Em até 2 dias após a execução')),bt('Enviar outra ordem','back','s')+bt('Ir para ordens','irOrdens'));

/* ---------- Resgatar ---------- */
A.abrirResg=()=>push('resgLista');
V.resgLista=()=>{const L=[...meus(negociavel),...daClasse('td')];return `${topo(t('Resgatar'))}<div class="pg sy"><div style="padding:24px 16px 48px"><button class="fld" data-a="busca"><span class="grow">${t('Pesquisar ativo')}</span>${ic('search')}</button><div class="kv s14" style="margin:16px 0 4px"><span class="s12 mut">${L.length} ${t('ativos encontrados')}</span></div>${L.map(k=>linha(k,ATIVOS[k].td?'resgItem':'ativo')).join('')}</div></div>`;};
A.resgItem=k=>{const m=valorDe(k),n=Math.min(preco(k),m);push('resg',{k,x:n,max:m,min:n});};
const prog=n=>`<div class="prg">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
V.resg=p=>`${topo('')}<div class="pg sy"><div style="padding:16px 16px 136px">${prog(1)}<div style="font-size:20px;line-height:28px;font-weight:500;margin-top:32px">${t('Quanto você deseja resgatar?')}</div><div class="s14 mut" style="margin:4px 0 24px">${t('Posição disponível:')} ${v(brl(p.max))}</div>
 <div class="box" data-a="edR" role="button" tabindex="0" aria-label="${t('Quanto você deseja resgatar?')}"><b data-x="v"></b></div><p class="s12 mut" data-x="h" style="margin:8px 0 16px" role="status"></p><div class="chips">${[['30','+ '+brl(30)],['60','+ '+brl(60)],['t',t('Total')]].map(([k,l])=>`<button class="bt q grow" data-a="resgMais" data-v="${k}"><span class="lb">${l}</span></button>`).join('')}</div>
 <div style="margin-top:24px">${kv(t('Preço unitário'),brl(preco(p.k)))}<div class="kv" style="margin-top:12px"><span class="lab">${t('Quantidade')}</span><b data-x="q"></b></div></div><button class="crd" data-a="nd" style="margin-top:24px"><span class="ic k">${ic('dda')}</span><span class="grow">${t('Data do resgate')}<span class="s12 mut" style="display:block">${t('Hoje')}</span></span>${seta}</button></div></div><div class="ft">${bt('Continuar para o resumo','resgCont')}</div>`;
M.resg=s=>pintaR(s);
function pintaR(s){const p=s.p,g=x=>$(`[data-x=${x}]`,s.el),bx=p.x<p.min-.001,al=p.x>p.max+.001;g('v').innerHTML=brl(p.x)+(PAD?'<i class="car"></i>':'');g('q').textContent=fm(p.x/preco(p.k));const h=g('h');h.textContent=al?t('O valor disponível é de R$ 100,10').replace(/R\$ [\d.,]+/,brl(p.max)):t('O valor mínimo é a partir de R$ 30,00').replace(/R\$ [\d.,]+/,brl(p.min));h.classList.toggle('dn',al||bx);h.classList.toggle('mut',!(al||bx));$('[data-a=resgCont]',s.el).setAttribute('aria-disabled',al||bx);}
A.edR=(x,b)=>{const s=bs();padOn({el:b,tipo:'money',val:()=>s.p.x,set:n=>{s.p.x=n;pintaR(s);},done:()=>pintaR(s)});pintaR(s);};
A.resgMais=k=>{const s=bs();s.p.x=k==='t'?s.p.max:Math.min(s.p.max,+(s.p.x+ +k).toFixed(2));pintaR(s);};
A.resgCont=()=>push('resgResumo',bs().p);
V.resgResumo=p=>`${topo('')}<div class="pg"><div style="padding:16px">${prog(2)}<div style="font-size:20px;line-height:28px;margin-top:32px">${t('Você está resgatando')}</div><div style="font-size:32px;line-height:48px;font-weight:500">${brl(p.x)}</div><div class="s14 mut" style="margin-bottom:32px">${nome(p.k)}</div><h3 style="margin-bottom:8px">${t('Detalhes do resgate')}</h3>${[['Rentabilidade','10,69%'],['Vencimento',t(p.k==='TP25'?'16/07/2027':'15/05/2038')],['Quantidade',fm(p.x/preco(p.k))],['Data da solicitação',t('Hoje')]].map(x=>kv(t(x[0]),x[1])).map(x=>x.replace('"kv"','"kv" style="height:40px"')).join('')}</div></div><div class="ft">${bt('Confirmar resgate','resgConf')}</div>`;
A.resgConf=(x,b)=>gira(b,1100,()=>{const p=bs().p,h=S.cust[p.k];h.q-=p.x/preco(p.k);if(h.q*preco(p.k)<.01)delete S.cust[p.k];S.conta=r2(S.conta+p.x);push('resgFeito',p);guiaFeito('resgatar',1);});
V.resgFeito=p=>okT('Seu resgate foi solicitado',brl(p.x),nome(p.k),passoH('sent',1,t('Solicitação'),t('Hoje')+', 19:41')+passoH('clock',0,t('Depósito em conta'),t('Amanhã, até as 18h')),bt('Explorar outros ativos','irExplorar','s')+bt('Início','irInicio'));
A.irExplorar=()=>{S.tab='explorar';raiz().k='';pop(stack.length-1);};A.irInicio=()=>{S.tab='inicio';pop(stack.length-1);};

/* ---------- Opções do protótipo (no avatar) ---------- */
A.opcoes=()=>sheet(`<h3 style="margin-bottom:12px">${t('Opções do protótipo')}</h3><div class="kv" style="height:56px"><span>${t('Idioma')}</span><span class="chips">${['en','pt'].map(l=>`<button class="chip ${LANG===l?'on':''}" style="height:32px;line-height:32px;padding:0 14px" data-a="idioma" data-v="${l}">${l.toUpperCase()}</button>`).join('')}</span></div><div class="ln"></div><button class="kv" style="width:100%;height:56px" data-a="areas" role="switch" aria-checked="${document.body.classList.contains('hot')}"><span>${t('Mostrar áreas de toque')}</span><span class="sw"></span></button><div class="ln"></div><button class="kv" style="width:100%;height:56px" data-a="simErros" role="switch" aria-checked="${S.erros}"><span style="text-align:left">${t('Simular erros')}<span class="s12 mut" style="display:block">${t('Renda Fixa e colunas da tabela')}</span></span><span class="sw"></span></button><p class="s12 mut" style="margin:12px 0 16px">${t('Protótipo de estudo. Saldos, preços, ordens e posições são fictícios e nada é enviado.')} ${t('O que você fizer fica salvo neste navegador.')}</p><div style="display:flex">${bt('Recomeçar','reset','s')}</div>`);
A.idioma=l=>{idioma(l);if(SH)A.opcoes();};A.areas=(x,b)=>{const o=document.body.classList.toggle('hot');b?.setAttribute('aria-checked',o);painel();};A.reset=()=>{if(SH)closeSheet(()=>recomeca());else recomeca();};
