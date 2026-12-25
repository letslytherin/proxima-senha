/* Expediente 2: A fila do Pix */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[2]={n:2,nome:'A fila do Pix',questoes:['e2q2','e2q7','e2q1','e2q9','e2q3','e2q4','e2q5','e2q8','e2q6','e2q10'],resumo:'Pix, open finance, fintechs, correspondentes e banco digital. A feira parou porque um caldo de cana foi pago para a pessoa errada.',
redacao:{tema:'O banco no celular: avanço para todos ou uma nova forma de deixar gente de fora?',apoio:['O aplicativo evita viagem e fila. Mas exige aparelho, internet e alguém que ensine.','Fechar um balcão e abrir um aplicativo não é a mesma coisa para um jovem e para um idoso.','Quem deve agir: o banco, a escola, a prefeitura, a família? Proponha algo possível.']},
mudou:m=>[m.pix==='ok'?'Rosa entendeu que o Pix errado depende de quem recebeu. Ela ligou, explicou e pediu.':'Rosa passou a manhã esperando uma devolução automática que não existe.',
 {eu:'Ensinei a fila enquanto atendia a mesa 1. Saí sem voz, mas três pessoas pagaram a feira sozinhas.',naira:'Naíra virou a professora da fila. Dalva viu e anotou alguma coisa.',mutirao:'Quem aprendeu ensinou o próximo. A fila andou devagar, e ninguém reclamou.'}[m.ensino]].filter(Boolean),
fontes:[
{caso:'O Pix de Rosa',rot:'oficial',txt:'Resolução BCB 1/2020, com o regulamento do Pix. Rosa e o valor são inventados.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=1'},
{caso:'O convite que seu Otávio recebeu',rot:'oficial',txt:'Resolução Conjunta 1/2020, sobre o compartilhamento de dados com consentimento.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20Conjunta&numero=1'},
{caso:'A pergunta de Edilson, da lotérica',rot:'oficial',txt:'Resolução CMN 4.935/2021, sobre correspondentes.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4935'},
{caso:'A fila que queria aprender',rot:'comum',txt:'Gente que vai à agência só porque ninguém explicou o aplicativo. Acontece em toda cidade.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','08:40',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',11,16.6,180);j.poe('naira',12.4,13.4,-30);j.poe('otavio',8.4,22.12,0,{senta:1});j.poe('rosa',16.4,20.6,-30);j.poe('damiao',4.6,20.6,40);
 await j.titulo('Expediente 2','A fila do Pix','Dia de feira. A praça acordou antes de você.');
 await j.narra('As lonas já estão armadas. Há cheiro de coentro, de fritura e de cana moída.');
 await j.fala('naira','Hoje a cidade inteira paga pelo celular ao mesmo tempo. O sinal da praça chora.');
 await j.fala('naira','Seu Otávio está no banco dele. Recebeu um convite no telefone e disse que só abre com testemunha.');
 await j.explora('Fale com seu Otávio na praça',[
  {id:'ota',npc:'otavio',rot:'Seu Otávio',faz:async()=>{
   await j.fala('otavio',j.antes(1,'sfn')==='ok'?'Olhe quem é. A pessoa que me explicou os três andares.':'Você de novo. Bom. Você pelo menos escuta.');
   await j.fala('otavio','O telefone diz “compartilhe seus dados”. Compartilhar, eu compartilho pão. Dado, eu quero saber para quem.');
   await j.fala('naira','Isso é [[open finance]], seu Otávio. Um banco mostra ao outro a sua vida financeira, se o senhor deixar.');
   await j.fala('otavio','E se eu deixar e me arrepender?');
   await j.q('e2q2',{ok:async()=>{await j.fala('otavio','Então eu mando no sim e mando no não. Assim eu entendo.');await j.narra('Ele guarda o telefone sem apertar nada. Vai pensar. É um direito dele.');},D:async()=>{await j.fala('otavio','Só quando acabar o prazo? Então não quero.');await j.narra('Ele recusa por medo de uma regra que não existe.');},x:async()=>{await j.fala('otavio','Não gostei. Vou apagar isso.');await j.narra('Naíra olha para você, de lado. Alguma coisa na explicação não fechou.');}},{marca:'open'});}},
  {id:'ros',npc:'rosa',rot:'Rosa',livre:1,faz:async()=>{await j.fala('rosa','Caldo de cana, com ou sem limão. O Pix está na plaquinha.');j.ef({ener:4});}},
  {id:'dam',npc:'damiao',rot:'Damião',livre:1,faz:async()=>{await j.fala('damiao','Manga, banana, umbu. Sou uma barraca só e já não dou conta. Qualquer dia vou lá conversar com vocês.');j.pista('Damião, da barraca de frutas','Disse que uma barraca só já não basta. Quer conversar qualquer dia.');}}]);
},
async j=>{
 await j.lugar('agencia','manha','10:20',{seco:true});equipe(j);fila(j,'cl1','cl3','cl2');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('cl1',2.6,8.25,180,{senta:1});j.poe('naira',11,16.8,180);j.painel('011','Mesa 1');
 await j.titulo('10:20','A feira parou','Você está no meio de um cadastro');
 await j.narra('Um cliente dita o endereço. Lá fora, o barulho da feira some, como se alguém tivesse abaixado o volume.');
 await j.anda('naira',5,9.4);j.vira('naira','eu');
 await j.fala('naira','{nome}, a feira parou. A Rosa mandou um Pix para a pessoa errada, e agora ninguém quer mais usar o celular.');
 await j.narra('O cliente do cadastro se levanta para ir ver também. A tela dele fica aberta, com endereço, renda e telefone.');
 await j.q('e2q7',{ok:async()=>{await j.narra('A tela escurece e pede senha. Da sala técnica, Cema faz um sinal com o queixo. Vindo dela, é um abraço.');j.humor('cema','✓');},B:async()=>{await j.narra('A área de trabalho aparece, com a foto de uma acácia. Por trás dela, o cadastro continua aberto para quem souber apertar de novo.');},x:async()=>{await j.narra('Você sai correndo. Na volta, há um papel na mesa, com a letra de Cema: “Eu bloqueei. Desta vez.”');}},{marca:'tela'});
},
async j=>{
 await j.lugar('agencia','manha','10:30',{seco:true});equipe(j);
 j.poe('eu',13.2,20.4,60);j.poe('rosa',16.4,20.6,-60);j.poe('cema',15,19.9,40);j.poe('naira',12,22,60);j.poe('damiao',17,23.4,-120);j.painel('012','Caixa 1');
 await j.titulo('10:30','Cento e oitenta reais','Na barraca de Rosa');
 await j.fala('rosa','Era para pagar o fornecedor da cana. Troquei um número. Quando vi o nome, já tinha apertado.');
 await j.fala('damiao','Diz que é só ligar no banco que eles puxam de volta.');
 await j.fala('cema','Antes de dizer, a gente pergunta. Rosa, alguém ligou para você? Alguém mandou essa [[chave Pix]]?');
 await j.fala('rosa','Ninguém. Fui eu e esta unha comprida.');
 j.pista('O Pix de Rosa','R$ 180, chave digitada errado por ela mesma. Ninguém a enganou, e o sistema fez o que ela mandou.');
 await j.q('e2q1',{ok:async()=>{await j.fala('rosa','Então vou pedir. Com educação, que é o que eu tenho.');await j.narra('O comprovante mostra o nome de quem recebeu. Rosa liga para o seu banco e pede ajuda para fazer contato.');},B:async()=>{await j.fala('cema','Espere. Esse mecanismo é para golpe e falha. Aqui não teve nem um nem outro.');await j.narra('Rosa já tinha sorrido. O sorriso demora a ir embora.');},x:async()=>{await j.fala('rosa','Ah, então hoje mesmo volta.');await j.narra('Ela deixa de procurar a pessoa e fica esperando. O dinheiro não vem sozinho.');}},{marca:'pix',dOk:'Expliquei a Rosa que o Pix errado depende de quem recebeu.',dX:'Dei a Rosa uma esperança errada sobre a devolução.'});
 await j.fala('naira','Vou fazer um cartaz, para ninguém mais apertar sem ler.');
 await j.narra('Ela escreve com pincel grosso e cola no poste. Teodora, que comprava pimentão, para e lê duas vezes.');
 j.poe('teodora',14.2,21.8,-60);
 await j.fala('teodora','Este “já” está muito bem posto. {nome}, o que ele quer dizer aqui?');
 await j.q('e2q9',{ok:async()=>{await j.fala('teodora','Contraste. Uma palavrinha de duas letras segurando duas ideias opostas.');},x:async()=>{await j.fala('teodora','Hum. Troque a palavra pela sua resposta e leia em voz alta. A frase reclama na hora.');}});
 await j.explora('Um feirante quer mostrar um aplicativo',[
  {id:'dam',npc:'damiao',rot:'Damião',faz:async()=>{
   await j.fala('damiao','Já que estão aqui. Este aplicativo diz que me empresta. É banco?');
   await j.fala('cema','A pergunta certa é esta: de onde vem o dinheiro, e quem autorizou?');
   await j.narra('Na tela: “Emprestamos do nosso próprio capital. Atendimento só pela internet.”');
   await j.q('e2q3',{ok:async()=>{await j.fala('damiao','Então existe, tem nome e tem fiscal. Vou ler antes de apertar.');await j.fala('cema','E confira a empresa no site do Banco Central. Digite o endereço você mesmo.');},x:async()=>{await j.fala('damiao','Confuso, isso.');await j.narra('Ele guarda o celular no bolso do avental, junto com as moedas.');}});}},
  {id:'ros',npc:'rosa',rot:'Rosa',livre:1,faz:async()=>{await j.fala('rosa','Tome um caldo. Por conta da casa. Você correu até aqui.');j.ef({ener:8});}}]);
},
async j=>{
 await j.lugar('agencia','tarde','12:40',{seco:true});equipe(j);fila(j,'cl2');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('edilson',2.6,8.25,180,{senta:1});j.poe('teodora',6,8.25,180,{senta:1});j.painel('027','Mesa 1');
 await j.titulo('12:40','A lotérica','Atendimentos menores');
 await j.fala('edilson','Edilson, da lotérica. Sou [[correspondente]] de vocês desde antes do asfalto.');
 await j.fala('edilson','O povo me pede para abrir conta. Dá trabalho. Pensei em cobrar cinco reais por cabeça, para mim. Posso?');
 await j.q('e2q4',{ok:async()=>{await j.fala('edilson','Entendi. A camisa é minha, mas o jogo é de vocês.');await j.narra('Ele ri, risca o “R$ 5” do caderno e pede uma cópia da tabela oficial.');},B:async()=>{await j.fala('edilson','Então eu ponho um cartaz bem grande!');await j.narra('Dalva levanta a cabeça na sala dela. O cartaz não chega à parede.');},x:async()=>{await j.fala('edilson','É mesmo? Nunca me disseram isso.');await j.narra('Ele vai embora com uma regra pela metade. Amanhã alguém paga por ela.');}},{marca:'loterica'});
 await j.explora('Teodora trouxe uma lei debaixo do braço',[
  {id:'teo',npc:'teodora',rot:'Teodora',faz:async()=>{
   await j.fala('teodora','Fui ler de onde vem o Pix. A lei chama tudo de alguma coisa “de pagamento”. É de propósito, para a gente tropeçar.');
   await j.fala('teodora','Eu leio, você me diz o nome.');
   await j.q('e2q5',{ok:async()=>{await j.fala('teodora','Arranjo. Muito bem. Marido, eu também chamava de arranjo.');j.humor('teodora','♪');},x:async()=>{await j.fala('teodora','Esse é o vizinho de baixo, no mesmo artigo. Olhe a primeira palavra da definição.');}});}},
  {id:'rub',npc:'rubens',rot:'Rubens',livre:1,faz:async()=>{
   const r=j.antes(1,'rubens');
   if(r==='cafe'){await j.fala('rubens','Foi você, o café? Obrigado. Fazia tempo que ninguém punha nada nesta mesa que não fosse processo.');j.ef({conf:3});}
   else if(r==='pergunta'){await j.fala('rubens','Você perguntou se eu estava bem. Hoje estou mais ou menos. Pronto, respondi.');j.ef({conf:3});}
   else await j.fala('rubens','Tudo certo. Só mais uma planilha.');
   await j.narra('Há um travesseiro pequeno atrás do monitor dele. Você finge que não viu.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','14:10',{seco:true});equipe(j);fila(j,'cl1','cl2','jussara');
 j.poe('eu',12.6,9.8,90);j.poe('cl3',14.2,9.8,-90);j.poe('naira',10.6,10.6,60);j.poe('dalva',11.4,8.4,20);j.painel('035','Caixa 2');
 await j.titulo('14:10','Quem ensina?','A fila descobriu que pode aprender');
 await j.narra('A notícia correu: no Umbuzeiro, explicam o Pix. Agora há sete pessoas com o celular na mão e nenhuma com pressa.');
 await j.fala('dalva','Eu tenho reunião. O Anselmo tem fila. Alguém ensina essa gente, e alguém atende as mesas. Não sei como.');
 await j.humana('dalva','São sete pessoas. Ninguém da equipe tem tempo sobrando.','Quem ensina a fila?',[
  {t:'Eu ensino, uma pessoa de cada vez, entre um atendimento e outro.',m:'eu',d:'Assumi o ensino do aplicativo, além da mesa 1.',ef:{conf:4,ener:-10},faz:async()=>{await j.narra('Você explica, volta para a mesa, volta para a fila. A sua voz começa a falhar na quarta pessoa.');}},
  {t:'Naíra ensina, e eu cubro o totem no lugar dela.',m:'naira',d:'Pedi que Naíra ensinasse a fila e assumi o totem.',ef:{conf:3,rst:-2},faz:async()=>{await j.fala('naira','Eu? Dar aula?');await j.narra('Ela prende o cabelo e pede cadeiras em roda. Em cinco minutos, tem gente rindo.');}},
  {t:'Quem já aprendeu ensina o próximo, e a gente só confere.',m:'mutirao',d:'Combinei que cada pessoa que aprendesse ajudaria a próxima.',ef:{conf:3,ener:-3},faz:async()=>{await j.narra('Demora. Mas uma senhora de noventa anos ensina um rapaz de vinte, e ele agradece de pé.');}}],'ensino');
 await j.narra('Uma cliente idosa vem até você e estende o celular, já desbloqueado.');
 await j.fala('cl3','Faça você, meu bem. Minha senha é...');
 await j.q('e2q8',{ok:async()=>{await j.narra('Ela erra uma vez, volta, acerta. Manda dez centavos para a neta. O celular toca na mesma hora.');await j.toca('cl3',{nome:'Neta'});await j.voz('Vó? Caíram dez centavos aqui. Foi você?');await j.fala('cl3','Fui eu, sim senhora. Sozinha.');await j.voz('Vó do céu! Manda mais um, para eu ver.');j.desliga();j.humor('cl3','♥');},C:async()=>{await j.narra('Cema aparece ao seu lado como quem brota do piso, pega o papel e pica em oito pedaços.');},x:async()=>{await j.fala('cl3','Ah. Está bem, então.');await j.narra('Ela guarda o celular. Vai continuar pedindo a alguém. Nem sempre vai ser alguém bom.');}},{marca:'senhora'});
},
async j=>{
 await j.lugar('agencia','tarde','15:50',{seco:true});equipe(j);
 j.poe('eu',9.4,8.6,180);j.poe('celia',6,8.25,180,{senta:1});j.painel('048','Mesa 2');
 await j.titulo('15:50','Vender sem barraca','Célia e um cartaz em duas línguas');
 await j.explora('Fale com Célia e com Naíra',[
  {id:'cel',npc:'celia',rot:'Célia',faz:async()=>{
   await j.fala('celia','O freezer chegou! E meu sobrinho pôs meu doce num site, junto com um monte de gente que vende.');
   await j.fala('celia','O site cobra uma parte. Mas quem mexe o tacho sou eu. Isso é uma loja minha ou não é?');
   await j.q('e2q6',{ok:async()=>{await j.fala('celia','Uma feira, então. Só que ninguém pechincha olhando no meu olho.');},x:async()=>{await j.fala('celia','Hum. O site tem até vassoura. Minha é que não é.');}});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Tem dois turistas na pousada que só falam inglês. Quero o cartaz da feira nas duas línguas.');
   await j.fala('naira','Achei este texto bonito, mas quero ter certeza do que ele diz antes de colar.');
   await j.q('e2q10',{ok:async()=>{await j.fala('naira','“Ninguém parou para ensinar.” Foi exatamente o que a gente fez hoje.');j.ef({conf:2});},x:async()=>{await j.fala('naira','Será? Então por que ele fala em “teach”?');}});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','Hoje foi erro. Erro a gente conserta com educação. Golpe é outra conversa.');await j.narra('Ela para, como se fosse dizer mais. Não diz.');j.pista('Cema e os golpes','Quando fala de golpe, ela para no meio da frase.');}},
  ...j.livres()]);
},
async j=>{
 const ok=j.m('pix')==='ok';
 await j.lugar('agencia','fim','17:40',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('rosa',14,22.12,0,{senta:1});j.poe('naira',12.4,20.6,40);j.poe('otavio',8.4,22.12,0,{senta:1});j.poe('dalva',3.4,.95,0,{senta:1});j.poe('rubens',6,6.35,0);
 await j.titulo('17:40','A feira desarma','Sobra um pouco de cana');
 await j.explora('Rosa está no banco da praça',[
  {id:'ros',npc:'rosa',rot:'Rosa',faz:async()=>{
   if(ok){await j.fala('rosa','A moça que recebeu respondeu. Devolveu metade agora e o resto na sexta. Gente direita.');await j.fala('rosa','Pode ser em partes, não é? Foi o que ela perguntou.');await j.narra('Pode. O regulamento aceita devolução total ou em partes.');}
   else{await j.fala('rosa','Passei o dia olhando o saldo. Só agora entendi que quem tem de querer é a outra pessoa.');await j.narra('Vocês escrevem juntos a mensagem para quem recebeu. Curta, com o valor e a hora. Agora é esperar.');}
   await j.fala('rosa','Amanhã eu corto esta unha.');j.ef({conf:3,ener:5});}},
  {id:'nai',npc:'naira',rot:'Naíra',livre:1,faz:async()=>{await j.fala('naira','Meu contrato vai até dezembro. Hoje, pela primeira vez, pensei no que vem depois.');j.pista('O contrato de Naíra','Acaba no fim do ano. Ela começou a pensar no que vem depois.');}},
  {id:'ota',npc:'otavio',rot:'Seu Otávio',livre:1,faz:async()=>{await j.fala('otavio','Decidi. Não vou compartilhar nada. Mas agora é porque não quero, e não porque tenho medo.');}}]);
 await j.narra('Na sala da frente, Dalva conta quantas pessoas entraram hoje. Escreve o número num papel e o prende junto do envelope.');
 j.fim(ok?'Rosa vai receber de volta. A feira aprendeu a ler o nome antes de apertar.':'Rosa perdeu um dia esperando, mas saiu com a mensagem certa escrita.');
}]};
})();
