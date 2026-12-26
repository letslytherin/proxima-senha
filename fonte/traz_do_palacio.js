/* Traz do Palácio do Ipê (jogo irmão) as aulas curtas e as questões que só existem lá: node traz_do_palacio.js
 Gera aulas.js e questoesPal.js. Corrigiu uma questão ou aula? Corrija no Palácio e rode de novo. */
const fs=require('fs'),vm=require('vm'),path=require('path');global.window=global;
const A=__dirname+'/',P=path.join(__dirname,'../../palacio-ipe/fonte/historia/'),roda=f=>vm.runInThisContext(fs.readFileSync(f,'utf8'),f),qs=d=>fs.readdirSync(d).filter(f=>/^questoes.*\.js$/.test(f)&&f!=='questoesPal.js').sort();
roda(A+'personagens.js');qs(A).forEach(f=>roda(A+f));const meus=new Set(Object.keys(QUESTOES)),gente=new Set(Object.keys(ELENCO));
qs(P).forEach(f=>roda(P+f));roda(P+'tutores.js');
const troca=s=>s.replace(/A nova entrada do Palácio/g,'A nova entrada da agência');
const novas={};Object.keys(QUESTOES).filter(i=>!meus.has(i)).forEach(i=>{const q={...QUESTOES[i]};if(!gente.has(q.quem))q.quem='teodora';novas['p'+i]=q;});/* prefixo p: não é de nenhum expediente daqui */
const t=troca(JSON.stringify(novas));if(/Pal[áa]cio|<\/script/i.test(t))throw Error('sobrou nome do outro jogo');
fs.writeFileSync(A+'questoesPal.js','/* Gerado por traz_do_palacio.js. Não edite aqui. */\nObject.assign(QUESTOES,'+t.replace(/\},"p/g,'},\n"p')+');\n');
Object.values(AULAS).forEach(a=>{if(!gente.has(a.t))a.t='rubens';});
fs.writeFileSync(A+'aulas.js','/* Gerado por traz_do_palacio.js. t: quem ensina; a: assuntos; i: ideia; p: três passos; ex: exemplo; c: [pergunta, opções, certa, porquê] */\nwindow.AULAS='+JSON.stringify(AULAS).replace(/\]\},"/g,']},\n"')+';\n');
console.log(Object.keys(novas).length,'questões,',Object.keys(AULAS).length,'aulas');
