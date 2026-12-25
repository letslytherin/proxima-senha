/* Expediente 4: A casa e a parcela */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[4]={n:4,nome:'A casa e a parcela',questoes:['e4q7','e4q8','e4q1','e4q2','e4q4','e4q5','e4q6','e4q9','e4q10','e4q3'],resumo:'SAC e Price, garantias, crase e vírgula. Lívia e Marcos querem a casa da varanda, e a parcela tem outra opinião.',
redacao:{tema:'O direito à moradia e o crédito: financiar é a única porta de entrada?',apoio:['A Constituição, no artigo 6º, põe a moradia entre os direitos sociais.','Um financiamento longo dá casa hoje e compromete a renda por muitos anos.','Compare caminhos: crédito, aluguel, política pública. Defenda um ponto de vista.']},
mudou:m=>[{direto:'Eu disse que a casa não cabia agora. Foi difícil para os três. Eles agradeceram na porta.',numeros:'Pus as contas na mesa e esperei. Foi Lívia quem disse em voz alta.',menor:'Mostrei o que cabia. Marcos desenhou uma varanda na planta da casa menor.'}[m.casa],
 m.fiador==='ok'?'Seu Josué vai ler o contrato antes de assinar e já sabe qual palavra procurar: renúncia.':'Seu Josué saiu sem entender direito o que um fiador assume.'].filter(Boolean),
fontes:[
{caso:'A garantia da casa',rot:'oficial',txt:'Lei 9.514/1997, sobre a alienação fiduciária de imóvel. O casal e a casa são inventados.',link:'https://www.planalto.gov.br/ccivil_03/leis/l9514.htm'},
{caso:'O pai que quer ser fiador',rot:'oficial',txt:'Código Civil, arts. 818 a 839, sobre fiança.',link:'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm'},
{caso:'O sonho que não cabe agora',rot:'comum',txt:'Parcela maior do que a renda aguenta. Os números foram escolhidos para a conta ficar redonda.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','08:45',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',11,16.8,180);j.poe('teodora',4.8,9.8,60);j.poe('naira',6.6,10.4,-100);j.poe('livia',8.4,22.12,0,{senta:1});j.poe('marcos',10.2,21.6,-60);
 await j.titulo('Expediente 4','A casa e a parcela','A acácia parou de derrubar flor. Agora derruba vagem.');
 await j.narra('Um casal discute baixinho no banco da praça, com um folheto de imóvel aberto entre os dois.');
 await j.fala('teodora','Pedi para revisar o folheto de financiamento antes que ele saísse. Dalva deixou. Acho que ela desistiu de me impedir.');
 await j.explora('Teodora está com o folheto',[
  {id:'teo',npc:'teodora',rot:'Teodora',faz:async()=>{
   await j.fala('teodora','Cinco frases com acento no “a”. Quatro estão enfeitadas à toa.');
   await j.q('e4q7',{ok:async()=>{await j.fala('teodora','À agência, sim. Quem volta, volta a algum lugar.');},D:async()=>{await j.fala('teodora','Você vê isso em vitrine todo dia. Eu também. Continua errado.');},x:async()=>{await j.fala('teodora','Troque por uma palavra masculina. O “ao” aparece? Não? Então tire o chapéu do “a”.');}});
   await j.fala('teodora','Agora as vírgulas. Alguém as jogou de longe, como quem dá milho a galinha.');
   await j.q('e4q8',{ok:async()=>{await j.fala('teodora','Explicação entre vírgulas, como gente educada que pede licença para entrar e para sair.');},x:async()=>{await j.fala('teodora','Você separou quem nasceu para andar junto. Procure o verbo.');}});}},
  {id:'liv',npc:'livia',rot:'O casal no banco',livre:1,faz:async()=>{await j.fala('marcos','Olhe esta varanda. Dá para pôr uma rede.');await j.fala('livia','Olhe este número. Não dá para pôr mais nada.');j.pista('O casal da praça','Marcos fala da varanda. Lívia fala do número.');}},
  {id:'mur',em:[1.1,10.3],alt:1.9,rot:'Quadro perto da porta',livre:1,faz:async()=>{await j.narra('Alguém recortou uma notícia: “Banco estuda futuro de agências do interior.” Desta vez, a folha está seca. O nome do banco foi rasgado.');j.pista('A notícia no quadro','O recorte voltou. Alguém rasgou o nome do banco.');}}]);
},
async j=>{
 await j.lugar('agencia','manha','10:10',{seco:true});equipe(j);fila(j,'cl3','cl2');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('livia',2.6,8.25,180,{senta:1});j.poe('marcos',4,8.7,200);j.painel('---','aguarde');
 await j.titulo('10:10','A varanda','Atendimento principal');
 j.chama('006','Mesa 1');
 await j.fala('marcos','Bom dia! A gente vai comprar uma casa. É a da rua da caixa-d’água, com varanda.');
 await j.fala('livia','A gente [b]quer[/b] comprar. Eu sou professora. O verbo importa.');
 await j.narra('Eles se olham. Já tiveram esta conversa no carro.');
 await j.fala('marcos','São cento e vinte mil financiados. Cem meses. Eu sou mecânico, ela dá aula em duas escolas. Juntos, seis mil por mês.');
 j.pista('Os números do casal','R$ 120.000 financiados, 100 parcelas, 1% ao mês na simulação. Renda dos dois: R$ 6.000.');
 await j.fala('livia','No SAC a parcela vai caindo, não é? Quero ver cair. Mostre a segunda.');
 await j.q('e4q1',{ok:async()=>{await j.fala('livia','Caiu doze reais. Todo mês, doze reais. É pouco, mas é honesto.');},A:async()=>{await j.fala('livia','Mas essa não é a primeira? Então não caiu nada.');},x:async()=>{await j.fala('livia','Eu refaço com você. Uma parte paga a dívida, a outra paga o tempo.');}},{marca:'sac'});
 await j.fala('marcos','E lá na frente? No meio do caminho?');
 await j.q('e4q2',{ok:async()=>{await j.fala('marcos','Mil e oitocentos! Aí sim.');await j.fala('livia','Daqui a mais de quatro anos, Marcos.');},x:async()=>{await j.fala('marcos','Hum. Quantas a gente já pagou quando chega nela? Eu conto parafuso o dia inteiro e me perdi nessa.');}});
 await j.narra('Ninguém disse ainda, mas o número da primeira parcela continua na tela: R$ 2.400. São quarenta por cento do que os dois ganham.');
},
async j=>{
 await j.lugar('agencia','manha','11:20',{seco:true});equipe(j);fila(j,'cl1');
 j.poe('eu',4.6,9.2,120);j.poe('livia',6,8.25,180,{senta:1});j.poe('marcos',7.2,8.8,200);j.poe('josue',14.2,14.3,120);j.painel('015','Mesa 2');
 await j.titulo('11:20','Quanto custa o tempo','Rubens faz a conta inteira');
 await j.explora('Rubens quer mostrar o total',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','A parcela é metade da história. A outra metade é quanto se paga de juro até o fim.');
   await j.fala('rubens','São cem juros, cada um doze reais menor que o outro. Não some um por um. Junte o primeiro com o último.');
   await j.q('e4q4',{ok:async()=>{await j.fala('rubens','Sessenta mil e seiscentos. É meia casa a mais.');await j.narra('Marcos para de girar a chave do carro no dedo.');},x:async()=>{await j.fala('rubens','Passou perto ou passou longe? Estime primeiro: juro médio de seiscentos, vezes cem.');}});
   await j.fala('rubens','Não estou dizendo “não”. Estou dizendo o tamanho.');}},
  {id:'dal',npc:'dalva',rot:'Dalva',livre:1,faz:async()=>{await j.fala('dalva','Um financiamento desses fecha o meu mês. Você sabe, eu sei, o quadro sabe.');await j.narra('Ela olha para o casal pela divisória de vidro.');await j.fala('dalva','Também sei o que acontece quando a parcela não cabe. Atenda como se eu não tivesse dito a primeira parte.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','chuva','12:50');equipe(j);
 j.poe('eu',15.4,8.6,120);j.poe('josue',17,8.25,180);j.poe('naira',11.9,11.2,0);j.painel('024','Caixa 1');
 await j.titulo('12:50','A gaveta de Anselmo','Atendimentos menores');
 await j.narra('Chove de novo. A goteira mudou de lugar, e Naíra mudou o balde com ela.');
 await j.fala('josue','Meu menino, o Beto, vai pegar um empréstimo e precisa de [[fiador]]. Eu assino. Sou pai. Só me diga onde.');
 await j.fala('anselmo','Josué, você dirige ônibus há vinte anos. Você liga o motor antes de olhar o pneu?');
 await j.fala('josue','E se ele atrasar? O banco bate na minha porta antes ou depois da dele?');
 await j.q('e4q5',{ok:async()=>{await j.fala('josue','Primeiro ele, depois eu. Se o papel não disser o contrário.');await j.fala('anselmo','É aí que mora o pneu. Procure a palavra “renúncia” antes de assinar.');},x:async()=>{await j.fala('josue','Entendi.');await j.narra('Pela cara dele, não entendeu. Pela cara de Anselmo, você também não.');}},{marca:'fiador'});
 await j.explora('Anselmo abriu a gaveta dos modelos',[
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{
   await j.narra('Na gaveta há três pastas de cores diferentes, um carretel de linha e a aliança de alguém, com etiqueta de 1994.');
   await j.fala('anselmo','A aliança foi [[penhor]] em outro banco. A dona nunca voltou, eu paguei e guardei. Um dia ela aparece.');
   await j.fala('anselmo','A casa do seu casal é outra coisa. Eles moram nela, mas até a última parcela o dono no papel é o banco. Como se chama?');
   await j.q('e4q6',{ok:async()=>{await j.fala('anselmo','Alienação fiduciária. Nome feio para uma coisa simples: é nosso até ser de vocês.');},A:async()=>{await j.fala('anselmo','Na hipoteca, a casa já é deles, com uma marca. Aqui, a propriedade fica com o banco.');},x:async()=>{await j.fala('anselmo','Faça uma pergunta só: durante a dívida, de quem é o imóvel no papel?');}});
   j.pista('A aliança de 1994','Anselmo guarda uma aliança que ninguém voltou para buscar.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','chuva','14:20');equipe(j);fila(j,'cl1','cl2');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('livia',18.4,14.55,180,{senta:1});j.poe('marcos',2.6,8.25,180,{senta:1});j.painel('033','Mesa 1');
 await j.titulo('14:20','O bilhete','Lívia saiu para atender o telefone');
 await j.fala('marcos','Achei isto na pasta. A letra é dela. Acho que era para eu não ver. Ou era para eu ver.');
 await j.fala('marcos','Ela não quer a casa. É isso que está escrito, não é?');
 await j.q('e4q9',{ok:async()=>{await j.narra('Marcos lê a última frase três vezes. Na terceira, sem mexer a boca.');await j.fala('marcos','Ela quer mais do que eu. Eu só estava falando mais alto.');},A:async()=>{await j.fala('marcos','Eu sabia.');await j.narra('Ele fecha o folheto. A varanda some na dobra.');},x:async()=>{await j.fala('marcos','Onde é que está escrito isso? Leia de novo, por favor. Devagar.');}},{marca:'bilhete'});
 await j.explora('Lívia está perto dos caixas eletrônicos',[
  {id:'liv',npc:'livia',rot:'Lívia',faz:async()=>{
   await j.fala('livia','Era da escola. Querem que eu pegue mais uma turma. Seria a terceira.');
   await j.fala('livia','Marcos guardou este folheto de quando morou fora. Diz que explica taxa que muda no meio do caminho. Leia comigo?');
   await j.q('e4q10',{ok:async()=>{await j.fala('livia','“Se a taxa subisse.” Quero alguém que me faça essa pergunta em português.');await j.narra('Você acaba de fazer.');},x:async()=>{await j.fala('livia','Não foi o que eu entendi. O “should” está ali para dar um conselho, não uma promessa.');}});}},
  {id:'rub',npc:'rubens',rot:'Rubens',livre:1,faz:async()=>{await j.narra('Rubens está de olhos fechados diante da tela. Quando você chega, ele abre os dois ao mesmo tempo.');await j.fala('rubens','Estava pensando.');j.pista('Rubens, 14h30','Dormiu sentado diante do computador. Disse que estava pensando.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','15:50',{seco:true});equipe(j);
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('livia',2.6,8.25,180,{senta:1});j.poe('marcos',4,8.7,200);j.painel('041','Mesa 1');
 await j.titulo('15:50','A conversa difícil','A chuva parou');
 await j.fala('livia','Tem ainda o cartório. Pensamos em pegar dois mil e cem à parte, em duas vezes iguais.');
 await j.q('e4q3',{ok:async()=>{await j.fala('livia','Mil duzentos e dez, duas vezes. Em cima da outra parcela.');await j.narra('Ela não anota. Fica com o lápis parado sobre o papel.');},A:async()=>{await j.fala('livia','E o juro? Alguém sempre esquece o juro. Nunca é o banco.');},x:async()=>{await j.fala('livia','Iguais, eu disse. Deixe eu testar: põe dez por cento, tira a parcela, põe de novo.');}},{marca:'price'});
 await j.narra('Nos dois primeiros meses, sairiam mais de três mil e quinhentos de uma renda de seis mil. A casa da varanda não cabe agora.');
 await j.humana('livia','Os três já viram o número. Falta alguém dizer.','Como você conta?',[
  {t:'Dizer com todas as letras: “Hoje, esta casa não cabe na renda de vocês”.',m:'direto',d:'Disse ao casal, sem rodeio, que a casa não cabe agora.',ef:{conf:3,rst:-3,cfm:2},faz:async()=>{await j.narra('Marcos abre a boca e fecha. Lívia põe a mão sobre a dele, na mesa.');await j.fala('livia','Obrigada. Eu precisava que não fosse eu a dizer.');}},
  {t:'Escrever renda, parcelas e o que sobra, e deixar que eles concluam.',m:'numeros',d:'Escrevi as contas do mês e deixei o casal concluir.',ef:{conf:3,rst:-2},faz:async()=>{await j.narra('Comida, luz, escola, remédio. A coluna desce até sobrar um número pequeno, com um círculo em volta.');await j.fala('livia','Não cabe.');await j.fala('marcos','Não cabe.');}},
  {t:'Mostrar, junto com o “não”, uma casa menor que caberia.',m:'menor',d:'Mostrei ao casal uma opção menor, que cabe na renda.',ef:{conf:2,rst:1},faz:async()=>{await j.narra('A casa é na rua de trás. Dois quartos, sem varanda, com um quintal de terra.');await j.fala('marcos','No quintal cabe uma varanda. Um dia.');}}],'casa');
},
async j=>{
 const c=j.m('casa');
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('livia',8.4,22.12,0,{senta:1});j.poe('marcos',10,21.7,-60);j.poe('anselmo',13.6,20.6,-40);j.poe('dalva',3.4,.95,0,{senta:1});j.poe('rubens',6,6.35,0);
 await j.titulo('17:30','Outro mapa','O sol volta só para se despedir');
 await j.explora('O casal ainda está na praça',[
  {id:'liv',npc:'livia',rot:'Lívia e Marcos',faz:async()=>{
   await j.fala('marcos',j.m('bilhete')==='ok'?'Falamos do bilhete. Ela disse que era mesmo para eu achar.':'Perguntei do bilhete para ela. Era medo, só isso. Eu li errado, e quase fui embora.');
   await j.fala('livia',c==='menor'?'Vamos ver a casa do quintal no sábado.':'Vamos juntar uma entrada maior. Daqui a um ano a gente volta à sua mesa.');
   await j.narra('Ela diz “à sua mesa” com a crase bem pronunciada, o que é impossível, mas você ouviu.');
   j.ef({conf:4,ener:5});}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Minha aposentadoria está pronta faz dois anos. Fica na mesma gaveta da aliança.');await j.fala('anselmo','Todo mês eu digo que é no próximo.');j.pista('Anselmo adia','Já pode se aposentar há dois anos. Os papéis estão na gaveta.');}}]);
 await j.narra('Lá dentro, Dalva apaga um número do quadro de metas com a manga do casaco e escreve outro, menor.');
 j.fim('Lívia e Marcos saíram sem a casa da varanda e sem uma dívida que não aguentariam.');
}]};
})();
