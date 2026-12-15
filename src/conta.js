/* Conta única: saldo, carteira, garantia e resultados saem daqui, nunca de números escritos na tela.
   Regras:
   - patrimônio = saldo da conta + investimentos
   - disponível para negociar = saldo − ordens de compra em aberto
   - compra acima do disponível é permitida: o saldo fica negativo até entrar dinheiro, e o disponível para em zero
   - compra executada debita o saldo e soma na carteira (preço médio ponderado); venda faz o inverso
   - venda a descoberto: a quantidade fica negativa e o dinheiro da venda fica retido; como no Day Trade, só o resultado conta, e ele entra no saldo na recompra
   - resultado do Day Trade: o que está aberto oscila com o preço; ao fechar, entra no saldo
   - garantia livre = patrimônio − margem dos contratos em aberto */
const r2=n=>Math.round(n*100+(n<0?-1e-7:1e-7))/100;
const preco=k=>ATIVOS[k].px??ATIVOS[k].pu;
const tem=k=>S.cust[k]?.q||0;
const valorDe=k=>r2(tem(k)*preco(k));
const custo=k=>r2(tem(k)*(S.cust[k]?.avg||0));
const meus=f=>Object.keys(S.cust).filter(k=>tem(k)>0&&(!f||f(k)));
const negociavel=k=>ATIVOS[k].px!=null;
const CLASSE=k=>ATIVOS[k].td?'td':!negociavel(k)?'outros':ATIVOS[k].etf||k==='BOVA11'?'etfs':/11$/.test(k)?'fiis':'acoes';
const daClasse=c=>meus(k=>CLASSE(k)===c);
const soma=(L,f)=>r2(L.reduce((s,k)=>s+f(k),0));
const FORA={estr:62.5,prov:12.5}; // produtos que não aparecem como ativo: estruturados e proventos a receber
const investido=()=>r2(soma(meus(),valorDe)+FORA.estr+FORA.prov);
const vendidos=()=>Object.keys(S.cust).filter(k=>tem(k)<0);
const patr=()=>r2(S.conta+investido()+soma(vendidos(),k=>resTot(k).n));
const aberto=(k,sd)=>S.st.reduce((s,o)=>s+(o.s==='open'&&o.side===sd&&o.t===k?o.q:0),0);
// Quanto a ordem mexe no saldo. n: ações que ela encerra (as da carteira, na venda; as vendidas a descoberto, na compra)
function caixa(k,sd,q,px,n){const z=Math.min(q,n);return r2(sd==='V'?px*z:((S.cust[k]?.avg||0)-px)*z-px*(q-z));}
const reserva=()=>{const f={};return r2(S.st.reduce((s,o)=>{if(o.s!=='open'||o.side!=='C')return s;const n=f[o.t]??=Math.max(0,-tem(o.t));f[o.t]-=Math.min(o.q,n);return s+Math.max(0,-caixa(o.t,'C',o.q,o.px,n));},0));};
const disp=()=>Math.max(0,r2(S.conta-reserva()));
const dispQ=k=>Math.max(0,tem(k)-aberto(k,'V')); // livre para vender
const curto=k=>Math.max(0,-tem(k)-aberto(k,'C')); // vendido a descoberto que ainda falta recomprar
const margem=()=>Object.keys(S.pos).reduce((s,k)=>s+Math.abs(S.pos[k].q)*TKS[k].marg,0);
const garLivre=()=>Math.max(0,r2(patr()-margem()));
// Falta garantia quando a ordem aumenta a exposição além do que está livre
const faltaGar=(k,q)=>{const p=S.pos[k].q;return (Math.abs(p+q)-Math.abs(p))*TKS[k].marg>garLivre();};
const rent=()=>{const g=r2(patr()-S.aporte);return {g,p:g/S.aporte*100};};
// Resultado de um ativo: total (contra o preço médio) e do dia (contra o fechamento anterior ou a compra de hoje)
const pctDe=(a,b)=>b?(a/b-1)*100:0;
const resTot=k=>({n:r2(valorDe(k)-tem(k)*(S.cust[k]?.avg||0)),p:pctDe(preco(k),S.cust[k]?.avg)*(tem(k)<0?-1:1)});
const resDia=k=>({n:r2(valorDe(k)-tem(k)*(S.cust[k]?.ref||0)),p:pctDe(preco(k),S.cust[k]?.ref)*(tem(k)<0?-1:1)});
const qtd=q=>fm(q,Number.isInteger(q)?0:Math.abs(q)<.01?4:2);
// Variação do dia dos contratos, contra o fechamento
const varDT=k=>pctDe(S.pxs[k],TKS[k].f);

/* ---------- Execução ---------- */
const naHora=o=>o.mkt||(o.side==='C'?o.px>=ATIVOS[o.t].px:o.px<=ATIVOS[o.t].px);
function execST(o){
  const k=o.t,c=o.side==='C',m=ATIVOS[k].px,x=o.mkt?m:c?Math.min(o.px,m):Math.max(o.px,m);
  if(!c&&!o.vd&&tem(k)<o.q){o.s='canc';return false;} // vd: venda a descoberto aceita na confirmação
  o.env??=o.px;o.px=x;o.s='exec';o.f=o.q;o.novo=1;
  const h=S.cust[k]??={q:0,avg:0,ref:0},n=h.q+(c?o.q:-o.q);S.conta=r2(S.conta+caixa(k,o.side,o.q,x,Math.max(0,c?-h.q:h.q)));
  if(h.q*(c?1:-1)>=0){const a=Math.abs(h.q);h.avg=(h.avg*a+x*o.q)/(a+o.q);h.ref=(h.ref*a+x*o.q)/(a+o.q);}else if(n*h.q<0)h.avg=h.ref=x; // aumenta a posição ou vira de lado
  h.q=n;if(Math.abs(n)<1e-6)delete S.cust[k];
  return true;
}
// Ordem do Swing Trade executada com o app aberto: atualiza a tela da vez e avisa
function concluiST(o){
  if(o.s!=='open'||!execST(o))return;salva();const s=stack.at(-1);
  if(s.n==='raiz')atualizaRaiz();else if(s.n==='boleta'){if(PAD)pintaB(s);else atualiza(s);}else if(!PAD&&['ativo','meusAtivos','ordemDet','dispo'].includes(s.n))atualiza(s);
  avisa(t('Ordem de WDOF26 executada.').replace('WDOF26',o.t),s.n!=='feito'&&o.id);
}
// Fecha f contratos com sinal (positivo fecha comprado) no preço px e leva o resultado para o saldo
const realiza=(k,f,px)=>{const p=S.pos[k],g=r2((px-p.avg)*f*TKS[k].mul);p.real=r2(p.real+g);S.conta=r2(S.conta+g);};
function exec(k,q,px){
  const p=S.pos[k],n=p.q+q;
  if(!p.q||Math.sign(q)===Math.sign(p.q))p.avg=(p.avg*Math.abs(p.q)+px*Math.abs(q))/Math.abs(n);
  else{realiza(k,Math.min(Math.abs(q),Math.abs(p.q))*Math.sign(p.q),px);if(Math.abs(q)>Math.abs(p.q))p.avg=px;}
  p.q=n;if(!n)p.avg=px;
}
// O que ficou a caminho quando a página fechou termina na volta
function pendentes(){
  S.dt.forEach(o=>{if(o.s==='env'){o.s='exec';o.f=o.q;o.px=S.pxs[o.t];exec(o.t,o.side==='C'?o.q:-o.q,o.px);}});
  S.st.forEach(o=>{if(o.s==='open'&&naHora(o))execST(o);});
}
const digitando=()=>!!PAD||/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName||'');
function atualizaRaiz(){if(stack.length===1&&!digitando()&&!A.mode.pend)raiz().up();}
// id: ordem que o botão "Ver" abre; some quando os detalhes dela já estão na tela
function avisa(msg,id){
  if(SH||PAD)return;const s=stack.at(-1),f=$('.ft',s.el);if(s.n==='ordemDet'&&s.p.id==id)id=null;
  toast(msg,{bottom:s.n==='dtk'?(D?TB():112):s.n==='raiz'?112:f?f.offsetHeight+12:24,act:id?'verOrdem':'',v:id});
}

/* ---------- Guardar entre visitas ---------- */
const CHV='clear-sim-v1';
function salva(){
  try{
    const n=x=>Math.round(x*10)/10,v5=L=>L.map(c=>[n(c.o),n(c.c),n(c.h),n(c.l),n(c.v)]),cs={},sim={},m1={};
    for(const k in CS){cs[k]=v5(CS[k]);sim[k]=[n(SIM[k].cur),n(SIM[k].tg)];if(CX[k]?.m1)m1[k]=v5(CX[k].m1);} // dos intervalos, só os minutos: os outros saem deles e das velas de 1 hora
    localStorage.setItem(CHV,JSON.stringify({v:1,S,OID,cs,sim,m1,rl:[RL.d,RL.m],ok:[...feitos],hot:document.body.classList.contains('hot')}));
  }catch{}
}
function carrega(){
  try{
    const x=JSON.parse(localStorage.getItem(CHV)),num=Number.isFinite;if(x?.v!==1)return false;const e=x.S,b=novoEstado();
    const bom=num(x.OID)&&num(e.conta)&&num(e.aporte)&&[e.st,e.dt,e.rf].every(Array.isArray)
      &&Object.keys(TKS).every(k=>num(e.pxs[k])&&num(e.pos[k].q)&&num(e.pos[k].avg)&&num(e.pos[k].real)&&x.sim[k].every(num)&&x.cs[k].length>30&&x.cs[k].every(c=>c.length===5&&c.every(num)))
      &&Object.entries(e.cust).every(([k,h])=>ATIVOS[k]&&num(h.q)&&num(h.avg)&&num(h.ref))
      &&e.st.every(o=>ATIVOS[o.t]&&num(o.q)&&num(o.px))&&e.dt.every(o=>TKS[o.t]&&num(o.q)&&num(o.px));
    if(!bom)return false;
    for(const k in b)if(k in e)b[k]=e[k]; // só as chaves que esta versão conhece
    S=b;S.tab='inicio';S.oq='';OID=x.OID;[...S.st,...S.dt].forEach(o=>{o.novo=0;});
    const v5=L=>L.map(([o,c,h,l,v])=>({o,c,h,l,v}));CS={};SIM={};CX={};RL=rl0();{const r=x.rl;if(r?.length===2&&r.every(Number.isInteger)&&r[0]>=0&&r[1]>=0&&r[1]<DIA){RL.d=r[0];RL.m=r[1];}}
    for(const k in TKS){CS[k]=v5(x.cs[k]);SIM[k]=simDe(x.sim[k][0],x.sim[k][1]);const m=x.m1?.[k];if(x.rl&&m?.length===PER.m1.q&&m.every(c=>c.length===5&&c.every(num)))CX[k]={m1:v5(m)};}if(!PER[S.per])S.per='h1';if(!TIPO[S.gt])S.gt='candle';for(const k in S.est)if(!ESTD[k])delete S.est[k];if(!SETOR[S.mp])S.mp='petro';for(const [k,p] of Object.entries(S.cot)){if(BASE[k]?.px&&num(p)&&Math.abs(p/BASE[k].px-1)<.02)poeCot(k,p);else delete S.cot[k];}
    usaTK('WDOF26');(x.ok||[]).forEach(i=>feitos.add(i));document.body.classList.toggle('hot',!!x.hot);
    return true;
  }catch{return false;}
}
let tmS;document.addEventListener('click',()=>{clearTimeout(tmS);tmS=setTimeout(salva,400);},true);
addEventListener('pagehide',salva);document.addEventListener('visibilitychange',()=>{if(document.hidden)salva();});
