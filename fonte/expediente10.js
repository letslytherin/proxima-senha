/* Expediente 10: Direito de quem compra. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('ivo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[10]={n:10,nome:'Direito de quem compra',aviso:'desrespeito a uma pessoa surda e exposição de dados pessoais. O caso é reparado.',questoes:['e10q7','e10q10','e10q1','e10q3','e10q4','e10q5','e10q2','e10q6','e10q8','e10q9'],resumo:'Código do Consumidor, ouvidoria, LGPD e acessibilidade. Teodora traz uma cobrança que não reconhece, e a ouvidoria vem ver de perto.',
redacao:{tema:'Acessibilidade: direito, e não favor',apoio:['A Lei 13.146/2015 inclui as atitudes entre as barreiras.','Pense em um lugar da sua cidade em que alguém fica de fora.','Diga quem deve agir, como e com que resultado.']},
mudou:m=>[{pedi:'Caio desenhou a agência com a porta mais larga do que ela é. O desenho está na copa.',explica:'Caio foi atendido e não voltou. A irmã dele encerrou a conta na semana seguinte.',escrito:'A resposta a Caio saiu com protocolo, prazo e um pedido de desculpas assinado.'}[m.desculpa],m.teo==='ok'?'Teodora recebeu R$ 180, com correção e juros. Emoldurou o recibo.':''].filter(Boolean),
fontes:[
{caso:'A cobrança e o panfleto',rot:'oficial',txt:'Código de Defesa do Consumidor, arts. 30, 35, 39 e 42.',link:'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm'},
{caso:'O trabalho de Helena',rot:'oficial',txt:'Resolução CMN 4.860/2020, sobre ouvidorias.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4860'},
{caso:'O atendimento de Caio',rot:'oficial',txt:'Lei 13.146/2015, a Lei Brasileira de Inclusão. Os personagens são inventados.',link:'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm'},
{caso:'A folha na impressora',rot:'oficial',txt:'Lei 13.709/2018, a LGPD.',link:'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'}],
cenas:[
async j=>{
 if(await j.aviso('Este expediente mostra uma pessoa surda sendo mal atendida. O erro é apontado e reparado. Se preferir, vá direto para as questões.'))return j.direto();
 await j.lugar('agencia','manha','08:50',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',9.6,9.4,150);j.poe('cema',11.2,9.4,-90);
 await j.titulo('Expediente 10','Direito de quem compra','Outubro. A impressora de novo');
 const c=j.antes(1,'carta');
 await j.narra('Cema segura uma folha pela pontinha, como se estivesse quente.');
 await j.fala('cema',c==='conta'?'Lembra da carta de seu Otávio? Você me contou. Hoje quem esqueceu foi outra pessoa.':c==='calei'?'Lembra da carta de seu Otávio? Eu lembro. Hoje quem esqueceu foi outra pessoa.':'Papel em impressora, outra vez. Desta vez é uma lista inteira.');
 await j.fala('cema','Telefone, endereço, CPF, saldo e o cadastro das digitais. Tudo em uma folha só. Me diga o que aqui a lei trata com luva.');
 await j.q('e10q7',{ok:async()=>{await j.fala('cema','A digital. Senha a gente troca. Dedo, não.');},x:async()=>{await j.fala('cema','Esse também precisa de cuidado. Mas [[dado sensível]], na lei, é uma lista fechada.');}},{marca:'lgpd'});
 await j.explora('Naíra tem uma cópia dessa lista',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Mandaram para mim também. Selecionei, Shift, Delete, confirmei. Já era?');
   await j.q('e10q10',{ok:async()=>{await j.fala('naira','Nem passou pela Lixeira. Vou avisar Cema mesmo assim, que ela gosta de saber.');},x:async()=>{await j.fala('naira','Olhei lá. Não está. O Shift muda alguma coisa.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:10',{seco:true});equipe(j);fila(j,'cl1','cl3');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('teodora',2.6,8.25,180,{senta:1});j.poe('helena',11,16.6,180);j.painel('003','Mesa 1');
 await j.titulo('10:10','Quarenta e cinco reais','Atendimento principal');
 await j.narra('Teodora põe dois extratos na mesa, alinhados com a borda. Em cada um há uma linha sublinhada com régua.');
 await j.fala('teodora','Seguro Proteção Mais. Quarenta e cinco reais. Duas vezes. Leio contrato por gosto, e este eu nunca li. Porque não existe.');
 await j.narra('Você procura a contratação no sistema. Não há gravação, nem assinatura, nem registro. Só a cobrança.');
 j.pista('A cobrança de Teodora','Duas mensalidades de R$ 45 por um seguro que ela nunca contratou. O banco não tem prova de contratação.');
 await j.q('e10q1',{ok:async()=>{await j.fala('teodora','Cento e oitenta, corrigidos. Eu já tinha feito a conta. Queria ver se você ia fazer.');},B:async()=>{await j.fala('teodora','Noventa é o que tiraram de mim. A lei diz outra coisa, e está sublinhada também.');},x:async()=>{await j.fala('teodora','Artigo 42. Parágrafo único. Eu espero.');}},{marca:'teo',dOk:'Reconheci a cobrança indevida de Teodora e pedi a devolução em dobro.'});
 await j.anda('helena',4.4,9.4);j.vira('helena','eu');
 await j.fala('helena','Bom dia. Helena Prates, da ouvidoria. Você me conhece pela assinatura dos e-mails. Vim porque esta agência reclama pouco. E isso pode ser ótimo ou péssimo.');
 await j.fala('teodora','Eu ia ligar para a senhora hoje mesmo.');
 await j.fala('helena','Se a mesa 1 resolver, não precisa. É assim que devia ser. Você sabe em que hora eu entro na história?');
 await j.q('e10q3',{ok:async()=>{await j.fala('helena','Última instância aqui dentro, de graça e com prazo. Ponha isso no mural, em letra de gente.');},x:async()=>{await j.fala('helena','Se fosse assim, eu teria menos trabalho e o cliente, menos direito.');}},{marca:'ouvid'});
},
async j=>{
 await j.lugar('agencia','manha','11:30',{seco:true});equipe(j);fila(j,'cl1','cl4');
 j.poe('eu',15.2,8.6,110);j.poe('cl2',17,8.4,180);j.poe('anselmo',18.4,14.55,180,{senta:1});j.painel('015','Caixa 1');
 await j.titulo('11:30','“Só pelo aplicativo”','Atendimento menor');
 await j.fala('ivo','O senhor tem o aplicativo. Aqui não fazemos mais isso.');
 await j.narra('O homem olha para a conta na mão e para a fila atrás dele. Começa a dobrar o papel para ir embora.');
 await j.narra('Anselmo, da cadeira perto do totem, tosse. Uma tosse que você conhece.');
 await j.q('e10q4',{ok:async()=>{await j.fala('ivo','Desculpe, senhor. Eu entendi errado. Me dê a conta, por favor.');await j.fala('anselmo','No meu primeiro mês, eu mandei um homem embora porque a assinatura estava torta. Era a mão dele que era torta.');},x:async()=>{await j.fala('anselmo','Não, não. O canal quem escolhe é ele. Ivo, a conta.');}},{marca:'guiche',dOk:'Garanti o atendimento no guichê a quem preferiu o guichê.'});
 await j.explora('Fale com Ivo sem plateia',[
  {id:'ivo',npc:'ivo',rot:'Ivo',faz:async()=>{await j.fala('ivo','Na outra agência, me davam bronca quando a fila do caixa crescia. Aprendi a empurrar todo mundo para o celular.');await j.fala('ivo','Ninguém nunca me contou que era proibido. Eu achava que era meta.');j.ef({conf:2,cfm:2});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','13:00',{seco:true});equipe(j);fila(j,'cl1');
 j.poe('eu',7.8,8.8,140);j.poe('caio',9.4,8.25,180,{senta:1});j.poe('bia',11,8.6,-120);j.painel('022','Mesa 3');
 await j.titulo('13:00','Com quem se fala','Mesa 3');
 await j.narra('Um rapaz está sentado de braços cruzados. A irmã, em pé, responde por ele. Pelo jeito dela, faz isso há muito tempo.');
 await j.fala('bia','Ontem mandaram a gente voltar com intérprete. Perdi meio dia de trabalho. O meu irmão é surdo. Não é invisível.');
 await j.narra('Caio olha para você. Está esperando para ver o que você vai fazer. Ele já viu muita gente fazer a coisa errada.');
 await j.q('e10q5',{ok:async()=>{await j.narra('Você se vira para ele. Naíra puxa a cadeira e faz um sinal com as mãos: bom dia. Aprendeu na escola. Caio descruza os braços e responde devagar, para ela acompanhar.');await j.narra('O resto vai por texto, na tela virada para os dois. Ele digita depressa e é engraçado.');},x:async()=>{await j.narra('Caio balança a cabeça e pega o celular. Digita e vira a tela para você: “O cliente sou eu.”');}},{marca:'caio',dOk:'Falei com Caio, e não com a irmã dele.',dX:'Errei com Caio. Ele precisou me lembrar de que o cliente era ele.'});
 await j.narra('Ele quer uma conta para receber pelos desenhos que vende. Leva doze minutos. Ontem teriam sido os mesmos doze.');
 j.pista('O caso de Caio','Ontem, um colega falou só com a irmã e mandou os dois voltarem com intérprete.');
},
async j=>{
 await j.lugar('agencia','tarde','14:20',{seco:true});equipe(j);fila(j,'cl3','cl4');
 j.poe('eu',4.4,9.4,60);j.poe('dalva',3,8.8,90);j.poe('cl2',6.6,10.4,-60);j.painel('031','Mesa 2');
 await j.titulo('14:20','Em voz alta','Todo mundo olha');
 await j.narra('Um homem bate um papel no balcão. “Um ano sem tarifa! Está escrito aqui! E me cobraram ontem!”');
 await j.fala('dalva','Antes da lei, a pessoa. Por onde você começa?');
 await j.q('e10q2',{ok:async()=>{await j.narra('Você lê o panfleto em voz alta, com ele. Está tudo lá, em letra grande. O banco prometeu, o banco cumpre.');},x:async()=>{await j.fala('dalva','A propaganda é nossa. Se promete com essa clareza, já é contrato.');}},{marca:'panfleto'});
 await j.fala('dalva','Você acertou a lei, ou eu acertei por você. Mas e na hora do grito? O que vem primeiro?');
 await j.q('e10q6',{ok:async()=>{await j.narra('O homem fala por três minutos. No fim, está sentado. Diz que o filho nasceu anteontem e que ele não dorme. A tarifa era a gota.');},x:async()=>{await j.fala('dalva','Ele não quer uma resposta ainda. Quer que alguém escute a pergunta inteira.');}},{marca:'grito'});
},
async j=>{
 await j.lugar('agencia','tarde','15:50',{seco:true});equipe(j);
 j.poe('eu',9.6,9.2,120);j.poe('teodora',11.2,9.2,-90);j.poe('helena',2.6,3.4,140);j.painel('040','Mesa 3');
 await j.titulo('15:50','Escrever direito','Duas cartas e um aviso');
 await j.explora('Teodora e Naíra estão escrevendo',[
  {id:'teo',npc:'teodora',rot:'Teodora',faz:async()=>{
   await j.fala('teodora','A devolução saiu, mas a reclamação eu faço questão de deixar por escrito. Para o próximo. Onde vai este pronome?');
   await j.q('e10q8',{ok:async()=>{await j.fala('teodora','O “não” puxa. É a palavra mais forte da língua. Pena que as pessoas usem tão pouco.');},x:async()=>{await j.fala('teodora','Esse pronome está do lado errado do verbo. Há um ímã na frase.');}});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Vou avisar sessenta clientes da mudança de horário. Se um vir o e-mail do outro, Cema me transforma em estátua.');
   await j.q('e10q9',{ok:async()=>{await j.fala('naira','Cópia oculta. Sessenta pessoas, e cada uma se sentindo única.');},x:async()=>{await j.fala('cema','Naíra. Tire a mão do botão de enviar.');}});}},
  ...j.livres()]);
 j.poe('helena',2.6,3.4,140);j.poe('caio',8,9.6,-160);j.poe('bia',9.2,10.2,-150);
 await j.fala('helena','O rapaz da mesa 3 voltou para buscar o cartão. O que aconteceu com ele ontem não foi com você. Mas foi aqui.');
 await j.humana('helena','Caio está perto da porta, com a irmã. Quem errou foi um colega que hoje está de folga. A fila está cheia.','O que você faz?',[
  {t:'Ir até Caio e pedir desculpas em nome da agência, ali mesmo.',m:'pedi',d:'Pedi desculpas a Caio em nome da agência.',ef:{conf:6,rst:-3},faz:async()=>{await j.narra('Você pede desculpas com a boca, com as mãos que Naíra ensinou às pressas e com a tela. Erra um sinal. Caio corrige e ri. Você disse “bom dia” no lugar de “desculpa”.');}},
  {t:'Explicar que o colega era novo e que isso já foi resolvido.',m:'explica',d:'Expliquei a Caio que o erro foi de outro colega.',ef:{conf:-5,rst:4},faz:async()=>{await j.narra('Bia traduz. Caio ouve com os olhos, concorda com a cabeça e guarda o cartão. Não era uma explicação que ele esperava.');}},
  {t:'Abrir o registro e responder por escrito, com protocolo e prazo.',m:'escrito',d:'Abri o registro do caso de Caio, com protocolo.',ef:{cfm:5,conf:2},faz:async()=>{await j.fala('helena','Por escrito, com nome e data. Assim ele não depende da memória de ninguém.');}}],'desculpa');
},
async j=>{
 const d=j.m('desculpa');
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('helena',8.4,22.12,0,{senta:1});j.poe('teodora',14,22.12,0,{senta:1});j.poe('ivo',12.4,19.8,-20);j.poe('dalva',3.4,.95,0,{senta:1});
 if(d!=='explica')j.poe('caio',15.8,21.2,-70);
 await j.titulo('17:30','Relatório','O ônibus de Helena só sai às seis');
 await j.explora('Helena escreve no banco da praça',[
  {id:'hel',npc:'helena',rot:'Helena Prates',faz:async()=>{
   await j.fala('helena','Ouço reclamação há vinte e dois anos. Quase ninguém reclama do erro. Reclamam de como foram tratados depois dele.');
   await j.fala('helena','Vou contar uma coisa que não devia. A direção vem em dezembro. Uma pessoa, uma pasta e uma decisão. Lauro. Ele lê tudo.');
   j.pista('Lauro vem em dezembro','Uma pessoa da direção virá avaliar a agência. Helena avisou.');j.ef({conf:3,ener:4});}},
  ...(d!=='explica'?[{id:'cai',npc:'caio',rot:'Caio',livre:1,faz:async()=>{await j.narra('Ele desenha a acácia. No desenho, a agência aparece atrás, pequena, com todas as luzes acesas. Ele vira o caderno para você ver e faz um sinal. Desta vez, você entende sem ajuda.');}}]:[]),
  {id:'ivo',npc:'ivo',rot:'Ivo',livre:1,faz:async()=>{await j.fala('ivo','O homem da conta voltou para me agradecer. Eu quase mandei ele embora e ele me agradeceu. Vou pensar nisso o fim de semana todo.');}}]);
 j.fim('Teodora teve razão, com recibo. E Caio foi atendido em doze minutos.');
}]};
})();
