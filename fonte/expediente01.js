/* Expediente 1: Primeira senha. Cada cena é uma função. j = motor da história.
   j.q(id,{x:consequência de erro, A..E: consequência daquela letra, ok: consequência do acerto}) */
window.EXPEDIENTES=window.EXPEDIENTES||[];
(function(){
const equipe=(j,o={})=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[1]={n:1,nome:'Primeira senha',questoes:['e1q1','e1q2','e1q3','e1q4','e1q5','e1q6','e1q8','e1q10','e1q7','e1q9'],resumo:'Como funciona o Sistema Financeiro Nacional: quem cria as regras, quem fiscaliza e quem atende. Seu primeiro dia, e o primeiro cliente veio brigar com o banco errado.',
redacao:{tema:'A importância de entender o próprio banco: informação financeira e autonomia do cidadão',apoio:['Muita gente assina contrato, recebe carta e usa aplicativo sem entender o que está escrito.','A Resolução CMN 4.949/2021 manda os bancos darem informação clara e precisa.','Quem deve agir: o banco, a escola, o governo ou a própria pessoa? Escolha um ponto de vista e defenda.']},
mudou:m=>[{sim:'Seu Otávio foi embora sabendo quem faz a regra, quem fiscaliza e quem atende.',nao:'Seu Otávio foi embora ainda sem saber a quem reclamar.'}[m.sfn==='ok'?'sim':'nao'],
 {conta:'Dalva soube por mim da carta esquecida. Ela mudou a rotina da impressora para todo mundo.',otavio:'Dalva sabe que houve um problema, mas não sabe que foi um documento. Ela não perguntou de novo.',calei:'A carta esquecida ficou só no meu bloco. Cema também viu, e não comentou.'}[m.carta]].filter(Boolean),
fontes:[
{caso:'Seu Otávio contra o Banco Central',rot:'oficial',txt:'Lei 4.595/1964, que organiza o Sistema Financeiro Nacional. Seu Otávio e a cidade são inventados.',link:'https://www.planalto.gov.br/ccivil_03/leis/l4595.htm'},
{caso:'A carta do fundo de pensão',rot:'oficial',txt:'Lei 12.154/2009, que criou a Previc. A fábrica e o fundo são inventados.',link:'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12154.htm'},
{caso:'Escutar antes de responder',rot:'oficial',txt:'Resolução CMN 4.949/2021, sobre o relacionamento com clientes e usuários.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4949'},
{caso:'O documento esquecido na impressora',rot:'comum',txt:'Papel de cliente esquecido em equipamento de uso comum. Acontece em qualquer escritório.'},
{caso:'As notas de Anselmo',rot:'comum',txt:'Colecionar dinheiro antigo. Os nomes das moedas são reais: cruzeiro, cruzado, cruzado novo, cruzeiro real e real.'}],
cenas:[
/* 0 — chegada */
async j=>{
 await j.lugar('agencia','manha','08:30',{seco:true});equipe(j);
 j.painel('---','abre às 10h');j.poe('eu',11,17.6,180);j.poe('dalva',11.3,13.6,0);j.poe('naira',8.4,9.4,40,{rotina:[[8.4,9.4],[7.4,10.4],[9.6,9.6]]});
 await j.titulo('Expediente 1','Primeira senha','Poço das Acácias, interior de Pernambuco. Oito e meia da manhã.');
 await j.narra('A acácia da praça derrubou flor amarela na rampa inteira. Alguém varreu só o caminho da cadeira de rodas.');
 await j.anda('eu',10.8,14.6);
 await j.fala('dalva','{nome}? Dalva Sá, gerente. Bem-vind{o|a|e} ao Umbuzeiro. Você chegou antes do café, o que já conta pontos.');
 await j.fala('dalva','Você é [[escriturário|escriturári{o|a|e}]]: atende, orienta e, quando faz sentido para a pessoa, oferece. Nessa ordem.');
 await j.fala('dalva','A porta abre às dez. Conheça a casa. A sua é a mesa 1.');
 j.anda('dalva',3.4,.95);
 await j.explora('Conheça sua mesa, Naíra e Anselmo',[
  {id:'mesa',em:[2.6,8.1],alt:.9,rot:'Mesa 1, a sua',faz:async()=>{await j.narra('Um computador, uma caneca sem dono e um bloco de folhas amarelas. Na gaveta, um bilhete: “A cadeira range. É normal.”');j.pista('Meu bloco de notas','Tudo o que eu descobrir sobre um caso fica anotado aqui. Abro pelo botão Bloco.');}},
  {id:'naira',npc:'naira',rot:'Naíra',faz:async()=>{await j.fala('naira','Oi! Naíra, jovem aprendiz. Faço o que ninguém quer e o que ninguém sabe: totem, aplicativo, impressora.');await j.fala('naira','Se o totem travar, dê um tapinha do lado esquerdo. Do lado direito ele se ofende.');j.humor('naira','♪');}},
  {id:'anselmo',npc:'anselmo',rot:'Anselmo',faz:async()=>{await j.fala('anselmo','Anselmo. Trinta e quatro anos deste lado do vidro. Quando comecei, o painel era eu gritando.');
   await j.narra('Na ponta do balcão há uma máquina de senha de latão, com uma alavanca gasta.');
   await j.fala('anselmo','Essa aí veio antes de mim. Quando alguém responde errado, ela às vezes cospe a mesma senha de novo. E a pessoa volta, como se nada tivesse acontecido.');
   await j.fala('anselmo','A gente chama de [b]Chamar de Novo[/b]. São três por expediente. Dá para tentar outra vez, mas a sua nota guarda a primeira resposta.');}},
  {id:'rubens',npc:'rubens',rot:'Rubens',livre:1,faz:async()=>{await j.fala('rubens','Rubens, pequenos negócios. Já tive uma padaria. Hoje ajudo os outros a não fazerem a conta que eu fiz.');await j.narra('Ele tem três planilhas abertas e um sanduíche que ninguém começou.');j.ef({conf:2});}},
  {id:'praca',em:[8.4,22.7],alt:.9,rot:'Banco da praça',livre:1,faz:async()=>{await j.narra('Um homem de camisa verde está sentado aqui perto com uma caixa de sapatos no colo. Ele ensaia uma frase, baixinho.');j.ef({ener:4});}}
 ]);
},
/* 1 — antes de abrir */
async j=>{
 await j.lugar('agencia','manha','09:20',{seco:true});equipe(j);
 j.poe('naira',4,8.6,-120);j.poe('eu',2.6,6.35,0,{senta:1});j.painel('---','abre às 10h');
 await j.titulo('09:20','Antes de abrir','Quarenta minutos de silêncio');
 await j.fala('naira','Chegou um e-mail do pessoal do painel de senhas. Veio em inglês, de madrugada, com cara de importante.');
 await j.fala('naira','Eu leio jogo em inglês. E-mail de trabalho, prefiro que alguém leia comigo.');
 await j.q('e1q1',{ok:async()=>{await j.fala('naira','Então meio-dia e meia a gente chama no gogó. Vou avisar o Anselmo. Ele vai adorar.');},A:async()=>{await j.fala('naira','Reiniciar o totem? Tá. Vou anotar para meio-dia e meia.');await j.narra('Ela anota. A anotação está errada, e ninguém sabe ainda.');},x:async()=>{await j.fala('naira','Entendi. Então vou preparar o pessoal para isso.');await j.narra('Ela sai com a informação errada. Meio-dia e meia, alguém vai descobrir.');}},{marca:'email'});
 j.pista('Manutenção do painel','Hoje, das 12h30 às 13h15, o painel fica fora do ar. O totem continua dando senha.');
 await j.explora('Cema chamou na sala técnica',[
  {id:'cema',npc:'cema',rot:'Cema',faz:async()=>{
   j.poe('naira',18,3.1,170);
   await j.fala('cema','Cema, segurança. Desconfio de todo mundo até o crachá apitar. Não leve para o lado pessoal.');
   await j.fala('cema','A Naíra jura que passou a lista de documentos para a pasta da equipe. Eu continuo vendo o arquivo no computador dela.');
   await j.fala('naira','Eu arrastei! Do C: para o G:. Vi com estes olhos.');
   await j.q('e1q2',{ok:async()=>{await j.fala('cema','Isso. Dois arquivos com o mesmo nome. Se cada pessoa mexer em um, amanhã temos duas verdades.');await j.fala('naira','Apago o de cá e uso só o da equipe. Aprendido.');},x:async()=>{await j.fala('naira','Então está tudo certo com o meu.');await j.narra('Ela continua mexendo no arquivo do próprio computador. O da equipe fica parado no tempo.');j.humor('cema','hm…');}},{marca:'arquivo'});}},
  ...j.livres()]);
},
/* 2 — a primeira senha */
async j=>{
 await j.lugar('agencia','manha','10:00',{seco:true});equipe(j);fila(j,'cl1','cl2','celia');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('otavio',11,16.6,180);j.poe('teodora',18.4,14.55,180,{senta:1});j.painel('---','aguarde');
 await j.titulo('10:00','A porta abre','Atendimento principal');
 j.chama('012','Mesa 1');
 await j.narra('O painel toca duas notas. [b]Senha 012, mesa 1.[/b] É a sua primeira.');
 await j.anda('otavio',4.2,8.6);j.vira('otavio','eu');
 await j.fala('otavio','É aqui o Banco Central? Vim reclamar. E não saio sem falar com quem manda.');
 await j.narra('Ele põe uma caixa de sapatos na sua mesa. A fila inteira fica muito interessada no teto.');
 await j.q('e1q3',{ok:async()=>{await j.fala('otavio','Você quer que eu conte desde o começo? Ninguém nunca quis o começo.');await j.narra('Ele se senta. A voz baixa um tom.');},
  A:async()=>{await j.fala('otavio','Seguro? Eu vim reclamar e você me vende outra coisa?');await j.narra('Na fila, uma mulher ri sem achar graça. Ele fica, mas de braços cruzados.');},
  B:async()=>{await j.fala('otavio','Errei de lugar? Então me diga o lugar certo, que eu espero.');await j.narra('A senha seguinte já apareceu no painel. Ele não se levanta.');},
  D:async()=>{await j.fala('otavio','Resolve hoje? Você nem sabe o que é.');await j.narra('Ele tem razão, e você sabe.');},
  x:async()=>{await j.fala('otavio','Eu sei explicar. Falta quem escute.');await j.narra('Ele se senta mesmo assim. O silêncio pesa mais que a caixa.');}},{marca:'escuta',ef:{0:{cfm:-6,rst:3,conf:-8}}});
 j.poe('otavio',2.6,8.25,180,{senta:1});
 await j.fala('otavio','Ouvi no rádio que o Banco Central manda nos bancos. Isto aqui é banco. Logo, é aqui.');
 await j.fala('otavio','Trouxe tudo. Uma carta que me tirou o sono, um recorte de jornal e o troco do mês passado.');
 await j.explora('Olhe a caixa e pergunte à equipe quem manda em quem',[
  {id:'caixa',em:[3.7,8.1],alt:1.1,rot:'Caixa de sapatos',faz:async()=>{await j.narra('Por cima, a carta: “Fundo de Pensão dos Empregados da Fábrica Boa Tábua. Haverá mudança no regulamento do seu plano.” Nenhuma linha explica qual mudança.');j.pista('A carta','Veio do fundo de pensão da fábrica onde seu Otávio trabalhou. Só participa quem é ou foi empregado.');
   await j.narra('Embaixo, o recorte: “Banco Central fiscaliza bancos”. Ele sublinhou “fiscaliza” duas vezes.');j.pista('O recorte','O Banco Central fiscaliza os bancos. Seu Otávio achou que o Umbuzeiro fosse o Banco Central.');}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{await j.fala('anselmo','Confusão antiga, essa. São três andares. No de cima, quem decide a regra. No do meio, quem faz cumprir. No térreo, nós, com a porta aberta.');await j.fala('anselmo','O de cima é o [[CMN]]. São três cadeiras: Fazenda, Planejamento e o presidente do Banco Central.');j.pista('Os três andares','Em cima, quem decide a regra: CMN. No meio, quem faz cumprir. No térreo, quem atende.');}},
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{await j.fala('rubens','Previdência tem dois tipos. A que qualquer um contrata, e a que é só para um grupo, como os empregados de uma firma.');await j.fala('rubens','Aberta e fechada. Cada uma tem o seu fiscal. Quando eu tinha a padaria, descobri isso ligando para o errado.');j.pista('Aberta ou fechada','Aberta: qualquer pessoa contrata. Fechada: só um grupo, como os empregados de uma empresa. Os fiscais são diferentes.');}},
  {id:'cel',npc:'celia',rot:'Célia',livre:1,faz:async()=>{await j.fala('celia','Sou a senha 13. Não tenho pressa, tenho doce no carro.');await j.fala('celia','Seu Otávio fez a mesa em que eu vendo. Ele não é bravo. Ele é sozinho.');j.ef({conf:2});}}
 ]);
 j.poe('eu',2.6,6.35,0,{senta:1});
 await j.fala('otavio','Então me explique, como quem explica para um amigo. Quem manda? É aqui?');
 await j.q('e1q4',{ok:async()=>{await j.fala('otavio','Um faz a regra, outro apita, e vocês jogam. Trinta anos de conta e é a primeira vez que alguém me diz isso.');},x:async()=>{await j.fala('otavio','Hum. Não foi isso que o rádio disse.');await j.narra('Ele escreve o que você falou no verso do recorte. Vai repetir para os amigos do dominó, errado.');}},{marca:'sfn'});
 await j.fala('otavio','E a carta? É do fundo da fábrica. Se eles mudarem a regra e me prejudicarem, quem olha por mim?');
 await j.q('e1q5',{ok:async()=>{await j.fala('otavio','Previc. Vou escrever grande, para não perder.');await j.narra('Você anota o nome no envelope e sugere que ele peça primeiro ao próprio fundo a explicação da mudança.');},x:async()=>{await j.fala('otavio','Então é para lá que eu ligo.');await j.narra('Ele vai ligar. Vão dizer que não é com eles, com toda a educação do mundo.');}},{marca:'previc'});
 j.decide(j.certa('e1q4','e1q5')?'Expliquei a seu Otávio quem decide, quem fiscaliza e quem atende.':'Atendi seu Otávio, mas ele saiu com informação errada.');
 await j.narra('Você tira uma cópia da carta para anexar ao atendimento e devolve a caixa. A tampa não fecha direito. Nunca fechou.');
 j.anda('otavio',11,18.5);
},
/* 3 — copa */
async j=>{
 await j.lugar('agencia','manha','11:50',{seco:true});equipe(j);fila(j,'cl1','cl3');
 j.poe('anselmo',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.poe('naira',8.4,2.7,90,{senta:1});j.painel('019','Caixa 3');
 await j.titulo('11:50','A lata de Anselmo','Na copa, antes do almoço');
 await j.narra('O ventilador empurra o cheiro de café de um lado para o outro. Anselmo abre uma lata de biscoito que não tem biscoito.');
 await j.fala('anselmo','Cruzeiro. Cruzado. Cruzado novo. Cruzeiro de novo. Cruzeiro real. Real. Tenho uma nota de cada.');
 await j.fala('naira','Tudo isso o senhor recebeu de salário?');
 await j.fala('anselmo','Salário de banco, só nas três últimas. As outras, ganhei do meu pai. Nos anos ruins, o preço mudava entre o café e o almoço.');
 await j.fala('anselmo','Dinheiro faz três serviços. Serve de régua, serve para pagar e serve para guardar. Quando a [[inflação]] aperta, ele esquece os três.');
 j.pista('Os três serviços do dinheiro','Régua (dizer quanto vale), pagamento (trocar) e poupança (guardar para depois).');
 await j.fala('naira','Seu Otávio tem uma mesa à venda ali na praça, com plaquinha e tudo. Quatrocentos reais. Está lá faz um mês.');
 await j.fala('anselmo','Bom exemplo. {nome}, na plaquinha, qual dos serviços o dinheiro está fazendo?');
 await j.q('e1q6',{ok:async()=>{await j.fala('anselmo','Régua. Exato. Ninguém pagou nada, e mesmo assim todo mundo sabe quanto a mesa vale.');await j.narra('Ele deixa você segurar a nota mais velha. Ela é mais leve do que parece.');},x:async()=>{await j.fala('anselmo','Quase. Pense no que a plaquinha faz enquanto ninguém compra.');j.humor('anselmo','…');}});
 await j.explora('Descanse um pouco ou volte ao salão',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{await j.fala('rubens','Almoço? Já, já. Falta fechar esta conta.');await j.narra('O sanduíche das oito e meia continua inteiro.');
   await j.humana('rubens','Rubens não parou a manhã toda. Ele responde sem tirar os olhos da tela.','O que você faz?',[
    {t:'Trazer um café e deixar na mesa dele, sem dizer nada.',m:'cafe',d:'Levei um café para Rubens, sem perguntar nada.',ef:{conf:3,ener:-2},faz:async()=>{await j.narra('Ele só percebe a caneca dez minutos depois. Olha em volta, procurando quem foi.');}},
    {t:'Perguntar se está tudo bem.',m:'pergunta',d:'Perguntei a Rubens se estava tudo bem.',ef:{conf:3},faz:async()=>{await j.fala('rubens','Está. É só fim de mês.');await j.narra('Não é fim de mês. Os dois sabem. Mas ele fecha uma das planilhas.');}},
    {t:'Deixar que ele trabalhe em paz.',m:'nada',d:'Deixei Rubens trabalhar.',ef:{ener:2},faz:async()=>{await j.narra('Você respeita o silêncio dele. É uma escolha, também.');}}],'rubens');}},
  ...j.livres()]);
},
/* 4 — painel fora do ar */
async j=>{
 const leu=j.m('email')==='ok';
 await j.lugar('agencia','tarde','12:30',{seco:true});equipe(j);fila(j,'cl2','cl1','cl3');
 j.poe('eu',8.6,9.6,90);j.poe('naira',9.4,11.6,-90);j.poe('teodora',12.6,10.6,-90);j.poe('celia',6,8.25,180,{senta:1});j.painel('','fora do ar');
 await j.titulo('12:30','O painel apaga','Atendimentos menores');
 if(leu){await j.narra('O painel apaga no minuto prometido. Você respira fundo e chama, em voz alta: “Senha 21!”');await j.fala('anselmo','Bela voz! Faltava isso aqui desde a minha.');j.ef({conf:4});}
 else{await j.narra('O painel apaga. Por dois minutos, ninguém chama ninguém. Três pessoas se levantam ao mesmo tempo.');await j.fala('anselmo','Vinte e um! Senha vinte e um! Era só gritar, minha gente.');j.ef({conf:-3});}
 await j.fala('teodora','Boa tarde. Teodora. Tenho a senha B07. Aquele moço também tem a senha B07. Um de nós dois não existe?');
 await j.fala('naira','O totem começou a repetir. Eu mexi na configuração dele ontem.');
 await j.fala('teodora','Fui programadora por trinta anos. Antes de mexer, a gente conta. Quantas senhas esse totem consegue gerar?');
 j.pista('Senha repetida','Dois clientes com a B07. Cada senha tem uma letra, de A a E, e dois algarismos que não se repetem.');
 await j.q('e1q8',{ok:async()=>{await j.fala('teodora','Quatrocentos e cinquenta. Para um dia de agência, sobra. O defeito então é outro: ele esqueceu de guardar as que já deu.');await j.fala('naira','Era a caixinha “lembrar senhas usadas”. Desmarcada. Por mim. Ontem.');},x:async()=>{await j.fala('teodora','Refaça comigo, com calma. Número errado convence tanto quanto o certo. Esse é o perigo.');await j.narra('Ela rabisca três caixinhas no verso da senha: letra, algarismo, algarismo.');}},{marca:'totem'});
 await j.fala('teodora','Vou voltar mais vezes. Leio contrato por gosto. Vocês vão se acostumar comigo.');
 j.anda('teodora',18.4,13.9);
 await j.explora('Rubens está com Célia na mesa 2',[
  {id:'cel',npc:'celia',rot:'Célia',faz:async()=>{
   await j.fala('celia','Vim pelo freezer. No calor, doce de leite não espera.');
   await j.fala('rubens','A conta da Célia cabe. O freezer se paga com o que ela deixa de perder. Fizemos juntos, no papel.');
   await j.fala('rubens','Aproveite, {nome}. Ela pega emprestado de nós. E nós, hoje, pegamos emprestado de outro banco, só até amanhã, para fechar o caixa.');
   await j.fala('celia','Banco também pede emprestado? Que alívio.');
   await j.q('e1q10',{ok:async()=>{await j.fala('rubens','Isso. O dela tem nome de gente. O nosso dura uma noite.');j.ef({rst:4});},x:async()=>{await j.fala('rubens','São coisas diferentes. Olhe quem empresta para quem, e por quanto tempo.');}});}},
  ...j.livres()]);
},
/* 5 — a chuva */
async j=>{
 await j.lugar('agencia','chuva','15:40');equipe(j);fila(j,'cl3');
 j.poe('eu',2.6,8.6,180);j.poe('cema',4.6,9,-110);j.poe('otavio',11,17.4,180);j.poe('naira',11.9,11.2,0);j.painel('034','Caixa 2');
 await j.titulo('15:40','A chuva','Ninguém trouxe guarda-chuva');
 await j.narra('A chuva chega de uma vez, com cheiro de terra. Uma goteira escolhe exatamente a frente da porta.');
 await j.fala('cema','Isto estava na impressora. Desde as onze.');
 await j.narra('É a carta de seu Otávio. A original. Você fez a cópia, e devolveu a cópia.');
 j.pista('A carta esquecida','Devolvi a cópia e deixei a carta original na impressora. Quem achou foi Cema.');
 await j.fala('cema','Papel de cliente em impressora é porta aberta. Desta vez, quem passou fui eu.');
 await j.anda('otavio',4.2,10);j.vira('otavio','eu');
 await j.fala('otavio','Voltei. A folha que você me deu não tem o carimbo. Imaginei que a outra tinha ficado por aqui.');
 await j.narra('Ele está encharcado e não reclama. Você devolve a original. Ele a põe na caixa e tira de lá outro papel, dobrado em quatro.');
 await j.fala('otavio','Este é para a gerente. Escrevi na praça, antes de entrar. Pode ler. Diga se dá para entender.');
 await j.q('e1q7',{ok:async()=>{await j.fala('otavio','É isso. Não quero o posto de volta. Quero que me avisem.');await j.narra('Ele repete a última palavra, mais baixo, como quem confere o encaixe de uma gaveta.');},x:async()=>{await j.fala('otavio','Não. Não é isso que está escrito aí.');await j.narra('Ele alisa a folha na mesa e aponta a última frase. Depois recolhe o dedo.');}},{marca:'cartaO'});
 j.anda('otavio',14.6,10.6);
 await j.explora('Naíra precisa de um aviso para a porta',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{await j.fala('naira','A entrada mudou de lado por causa da goteira. Escrevi cinco avisos. O corretor daqui está desligado, e eu também.');
   await j.q('e1q9',{ok:async()=>{await j.fala('naira','Esse! Vou colar antes que a goteira mude de ideia.');j.ef({conf:2});},x:async()=>{await j.narra('O aviso vai para a porta. Dez minutos depois, Teodora aparece com uma caneta vermelha.');await j.fala('teodora','Com licença. Só uma letrinha.');}});}},
  ...j.livres()]);
 await j.lugar('agencia','chuva','16:20');equipe(j);
 j.poe('eu',2.9,3.4,180);j.poe('cema',10.5,3.4,180);j.painel('041','Mesa 1');
 await j.fala('dalva','Primeiro dia quase no fim. Alguma coisa que eu precise saber?');
 await j.humana('dalva','A carta de um cliente ficou mais de quatro horas na impressora. Por sua causa. Cema viu, seu Otávio sabe, e Dalva ainda não.','O que você responde?',[
  {t:'Contar o que aconteceu, com a hora e o que você já fez.',m:'conta',d:'Contei a Dalva que esqueci a carta de seu Otávio na impressora.',ef:{cfm:5,ener:-4},faz:async()=>{await j.fala('dalva','Obrigada por eu saber por você.');await j.fala('dalva','A partir de amanhã, a impressora só solta papel com a pessoa do lado. Isso serve para todos nós, eu inclusive.');}},
  {t:'Dizer que já resolveu com o próprio cliente e não entrar em detalhes.',m:'otavio',d:'Disse a Dalva que tive um problema e que já tinha resolvido com o cliente.',ef:{conf:3},faz:async()=>{await j.fala('dalva','Resolveu com ele? Então está bem.');await j.narra('Ela espera meio segundo a mais do que o normal. Depois volta para o computador.');}},
  {t:'Responder que foi tudo bem.',m:'calei',d:'Não contei a Dalva sobre a carta esquecida.',ef:{ener:2,cfm:-3},faz:async()=>{await j.fala('dalva','Que bom. Primeiro dia costuma ser pior.');await j.narra('Pela porta da copa, Cema olha para você. Não diz nada. Mexe o café por muito tempo.');}}],'carta');
},
/* 6 — fim do dia */
async j=>{
 const ok=j.m('sfn')==='ok',bom=ok||j.m('cartaO')==='ok';
 await j.lugar('agencia','fim','17:30',{seco:true});
 j.painel('---','até amanhã');j.poe('eu',10.8,18.4,0);j.poe('otavio',8.4,22.12,0,{senta:1});j.poe('naira',12.6,21,-40);j.poe('dalva',3.4,.95,0,{senta:1});j.poe('rubens',6,6.35,0);
 await j.titulo('17:30','Depois da chuva','A praça volta a ter gente');
 await j.explora('Seu Otávio está no banco, sob a acácia',[
  {id:'ota',npc:'otavio',rot:'Seu Otávio',faz:async()=>{
   if(bom){await j.fala('otavio','Sente. Hoje aprendi que passei trinta anos brigando com o andar errado.');}
   else{await j.fala('otavio','Pode sentar. O banco é da praça. Deste aqui eu sei quem cuida.');await j.narra('Ele abre espaço. Já é alguma coisa.');}
   await j.fala('otavio','Minha mulher é que cuidava desses papéis. Ela lia em voz alta e eu fingia que entendia.');
   await j.fala('otavio','A caixa era dela.');
   await j.narra('Vocês ficam olhando a água escorrer da lona das barracas. Ninguém tem pressa de levantar.');
   j.ef({conf:3,ener:6});}},
  {id:'nai',npc:'naira',rot:'Naíra',livre:1,faz:async()=>{await j.fala('naira','Amanhã é dia de Pix. A cidade inteira resolve pagar tudo no mesmo dia. Leve água.');}},
  {id:'mesaO',em:[14,22.7],alt:.9,rot:'Outro banco',livre:1,faz:async()=>{await j.narra('Alguém esqueceu um jornal. “Banco estuda futuro de agências do interior.” A chuva borrou o resto da notícia.');j.pista('Jornal molhado','“Banco estuda futuro de agências do interior.” O nome do banco ficou ilegível.');}}
 ]);
 await j.narra('Pela janela, você vê Dalva sozinha na sala dela. Ela tira do quadro de metas um envelope fechado, olha, e guarda de novo.');
 j.fim(bom?'Seu Otávio passou de cliente bravo a cliente que volta para conversar.':'Seu Otávio ainda não confia no balcão. Mas abriu espaço no banco da praça.');
}
]};
})();
