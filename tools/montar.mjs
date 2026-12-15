// Junta tudo em um único index.html (fontes, imagens e ícones embutidos).
// Uso: node simulador-clear/tools/montar.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const raw=JSON.parse(rd('tools/icones-figma.json'));
const REN={'ex:Icon@44,210':'ex_up','ex:Icon@132,210':'ex_bag','ex:Icon@219,202':'ex_coin','ex:Icon@307,202':'ex_shield','ex:filter@24,715':'ex_star','ex:trending-up@166,715':'ex_tup','ex:trending-down@288,715':'ex_tdn'};
const FIX={flagbr:1,up:1,down:1,sent:1,check:1}; const ic={};
for(const k in raw){let s=raw[k].replace(/ fill="none"/,' fill="none"');
  s=s.replace(/<g clip-path="[^"]+">/g,'<g>').replace(/<defs>.*?<\/defs>/g,'');
  if(!FIX[k])s=s.replace(/fill="(white|#[0-9A-Fa-f]{6})"/g,'fill="currentColor"');
  ic[REN[k]||k]=s;}
const el=(b,w=24)=>`<svg width="${w}" height="${w}" viewBox="0 0 ${w} ${w}" fill="none">${b}</svg>`;
ic.exploref=ic.explore.replace('</svg>','<circle cx="10.23" cy="10.23" r="4.4" fill="currentColor"/></svg>');
ic.order=el('<path d="M3 3.7h18M4 3.7v16.1l2.6-1.7 2.7 1.8 2.7-1.8 2.7 1.8 2.7-1.8 2.6 1.7V3.7M7 8h5M7 10.9h5.6M7 13.6h4.2M15 8h2.3M15 10.9h2.3M15 13.6h2.3" stroke="currentColor" stroke-width="1.35"/>');
ic.eyeoff=ic.eye.replace('</svg>','<path d="M3 13 13 3" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>');
ic.back=ic.back;
const img={}; for(const f of fs.readdirSync(path.join(R,'img')))if(f.endsWith('.webp')&&f!=='dtbg.webp')img[f.slice(0,-5)]='data:image/webp;base64,'+fs.readFileSync(path.join(R,'img',f)).toString('base64');
img.globo='data:image/svg+xml;base64,'+Buffer.from(raw.flagus.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')).toString('base64');
const js=`const ICONES=${JSON.stringify(ic)};\nconst IMG=${JSON.stringify(img)};\n`+['dados','conta','motor','telas','extras','daytrade','estudos','graficos','explorardt','guia'].map(f=>rd(`src/${f}.js`)).join('\n');
const st=`<b>19:41</b>${ic.wifi.replace('<svg','<svg style="left:291px;top:13px"')}${ic.batt.replace('<svg','<svg style="left:318px;top:16px"')}`.replaceAll('currentColor','#fff');
const html=rd('src/index.html').replace('/*CSS*/',()=>rd('src/fontes.css')+'\n'+rd('src/style.css')).replace('<!--STATUS-->',()=>st).replace('/*JS*/',()=>js.replaceAll('</script','<\\/script'));
fs.writeFileSync(path.join(R,'index.html'),html);
// cópia publicada: a Vercel serve só a pasta site/
fs.mkdirSync(path.join(R,'site'),{recursive:true}); fs.writeFileSync(path.join(R,'site/index.html'),html); console.log('index.html',(html.length/1024).toFixed(0)+' KB');
