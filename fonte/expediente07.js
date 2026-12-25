/* Expediente 7: Dinheiro sem história. Ninguém é chamado de criminoso, e nada ensina a esconder dinheiro. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[7]={n:7,nome:'Dinheiro sem história',aviso:'suspeita de lavagem de dinheiro e pressão de chefia. Nada violento.',questoes:['e7q4','e7q5','e7q1','e7q10','e7q6','e7q8','e7q9','e7q2','e7q3','e7q7'],resumo:'Lavagem de dinheiro, sigilo, anticorrupção e ética. Um cliente movimenta o que não combina com a renda, e uma ordem errada chega por telefone.',
redacao:{tema:'Ética no trabalho: o que fazemos quando ninguém está olhando?',apoio:['Regras e registros ajudam, mas não substituem a escolha de cada um.','Quem denuncia um erro pode sofrer pressão. Como proteger essa pessoa?','Use um exemplo do trabalho e outro da vida em comunidade.']},
mudou:m=>[{assinou:'O registro da ordem errada tem dois nomes: o de Naíra e o seu.',dalva:'Dalva soube no mesmo dia. A regional parou de pedir listas por telefone.',deixou:'A lista foi enviada. Ninguém falou mais nisso. Naíra parou de fazer perguntas em voz alta.'}[m.apoio],m.saldo==='ok'?'A ex-mulher do conhecido de Anselmo nunca vai saber que você a protegeu. Está bem assim.':''].filter(Boolean),
fontes:[
{caso:'Os depósitos de Breno',rot:'oficial',txt:'Lei 9.613/1998, sobre lavagem de dinheiro, e Circular 3.978/2020 do Banco Central. O personagem é inventado, e a história não diz se ele fez algo errado.',link:'https://www.planalto.gov.br/ccivil_03/leis/l9613.htm'},
{caso:'O saldo da ex-mulher',rot:'oficial',txt:'Lei Complementar 105/2001, sobre o sigilo das operações.',link:'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp105.htm'},
{caso:'A viagem oferecida',rot:'oficial',txt:'Lei 12.846/2013, a Lei Anticorrupção.',link:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm'},
{caso:'O relógio e a lista por telefone',rot:'comum',txt:'Situações comuns em qualquer trabalho, com nomes inventados.'}],
cenas:[
async j=>{
 if(await j.aviso('Este expediente fala de suspeita de crime financeiro e de uma ordem errada vinda de cima. Não há violência. Se preferir, vá direto para as questões.'))return j.direto();
 await j.lugar('agencia','manha','08:50',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',4.4,9.4,180);j.poe('dalva',2.8,8.6,60);
 await j.titulo('Expediente 7','Dinheiro sem história','Julho, e o ar-condicionado morreu');
 await j.narra('Faz calor às oito e cinquenta. Alguém deixou uma caixinha azul na sua mesa, com um laço mais caro do que o seu sapato.');
 await j.fala('dalva','É do moço que quer vender o ar-condicionado novo. Ele deixou um para mim também.');
 await j.narra('Ela põe a caixinha dela ao lado da sua. As duas são iguais. A dela continua fechada.');
 await j.q('e7q4',{ok:async()=>{await j.fala('dalva','As duas voltam hoje, com recibo. E a proposta dele continua valendo como a dos outros. Nem mais, nem menos.');},x:async()=>{await j.fala('dalva','Pense em quando ele ligar pedindo um favor. Porque ele vai ligar.');}},{marca:'relogio',dOk:'Recusei o relógio do fornecedor e registrei a oferta.'});
 await j.explora('Há um papel novo na porta da copa',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Fui eu que colei. Achei num livro velho e passei a limpo. Rubens leu e disse que era bonito. Quero saber se alguém entendeu.');
   await j.q('e7q5',{ok:async()=>{await j.fala('naira','Isso! Não é para desconfiar de todo mundo. É para ninguém ficar sozinho com o erro.');},x:async()=>{await j.fala('naira','Hum. Leia a última frase de novo. Ela é que segura o resto.');}});}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Assinei os papéis. É em agosto. Se eu disser em voz alta mais duas vezes, começo a acreditar.');j.pista('Anselmo assinou','Os papéis da aposentadoria saíram da gaveta. É no mês que vem.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:10',{seco:true});equipe(j);fila(j,'cl1','cl3');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('breno',11,16.6,180);j.painel('---','aguarde');
 await j.titulo('10:10','Um pedido simples','Atendimento principal');
 j.chama('004','Mesa 1');await j.anda('breno',2.6,9.2);j.poe('breno',2.6,8.25,180,{senta:1});
 await j.fala('breno','Bom dia. Só quero aumentar o limite de transferência. O de hoje me atrapalha.');
 await j.narra('Ele é educado e tem graxa nas unhas. A foto de uma menina aparece quando o celular acende.');
 await j.narra('Na tela, o cadastro diz: conserto de motos, renda de R$ 2 mil. Logo abaixo, onze depósitos em dinheiro em oito dias. Todos de R$ 4.900. Tudo já saiu.');
 j.pista('A conta de Breno','Renda declarada de R$ 2 mil. Onze depósitos de R$ 4.900 em oito dias. O dinheiro sai logo depois.');
 await j.fala('breno','Está tudo certo aí?');
 await j.narra('Pode haver uma explicação. Pode não haver. Descobrir isso não é o seu trabalho. Você diz que o pedido vai para análise e anota o que viu.');
 await j.q('e7q1',{ok:async()=>{await j.narra('Você escreve só fatos: datas, valores, jeito. Nenhum adjetivo. Breno agradece e sai sem saber de nada, como a lei manda.');},A:async()=>{await j.fala('breno','Comunicar? Comunicar a quem?');await j.narra('Ele levanta devagar. A cadeira ainda balança quando a porta se fecha.');},D:async()=>{await j.fala('cema','Os 50 mil valem para o aviso automático. Suspeita não tem valor mínimo.');},x:async()=>{await j.fala('cema','Você não é polícia nem juiz. É quem anota e entrega a quem analisa.');}},{marca:'breno',dOk:'Registrei a movimentação de Breno e não falei disso com ele.',dX:'Errei no caso de Breno. Cema levou ao setor certo.'});
 await j.narra('Cema recebe a sua anotação, lê em pé e a guarda em uma pasta sem nome.');
 await j.fala('cema','Daqui em diante, nem eu nem você perguntamos o que deu. É assim que funciona.');
},
async j=>{
 await j.lugar('agencia','manha','11:30',{seco:true});equipe(j);fila(j,'cl2');
 j.poe('eu',7.8,8.8,150);j.painel('014','Mesa 2');
 await j.titulo('11:30','Escrever sem adjetivo','O relatório da semana');
 await j.explora('Rubens e Naíra terminam o relatório',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Cema mexe no meu texto e não me conta o que mudou. Ontem “cliente nervoso” virou “cliente”. Quero ver cada tesourada.');
   await j.q('e7q10',{ok:async()=>{await j.fala('rubens','Agora aparece tudo riscado. Ela cortou “nervoso”, “estranho” e “coitado”. Faz sentido, na verdade.');},x:async()=>{await j.fala('rubens','Esse faz outra coisa. Quero ver o que mudou e dizer sim ou não.');}});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Escrevi “Faltaram, no relatório da semana, dois registros”. O corretor não reclamou, mas eu não sei explicar por que está certo.');
   await j.q('e7q6',{ok:async()=>{await j.fala('naira','Então o sujeito fugiu para o fim da frase. Gente assim eu conheço.');},x:async()=>{await j.fala('naira','Mas fui perguntar ao verbo e ele respondeu outra coisa.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','12:40',{seco:true});equipe(j);
 j.poe('cema',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.poe('naira',8.4,2.7,90,{senta:1});j.painel('---','volta às 13h');
 await j.titulo('12:40','O que não se conta','Na copa, com o ventilador no máximo');
 await j.fala('naira','É esquisito. O homem sai sorrindo, a gente sabe de uma coisa, e ele não sabe que a gente sabe.');
 await j.fala('cema','É esquisito mesmo. Este guia veio da matriz de um banco parceiro. Diz isso em duas linhas.');
 await j.q('e7q8',{ok:async()=>{await j.fala('cema','“Must not.” Duas palavras, e acabou a conversa com o cliente.');},x:async()=>{await j.fala('cema','Volte ao “must not tell”. É a linha mais importante do guia.');}});
 await j.fala('naira','E a frase do manual? “Se o depósito é suspeito, então ele é registrado.” Então todo registrado é suspeito?');
 await j.narra('Cema larga a caneca. É raro alguém fazer a pergunta certa na hora do almoço.');
 await j.q('e7q9',{ok:async()=>{await j.fala('naira','Então registrar não é acusar. Posso anotar muita coisa sem chamar ninguém de nada.');await j.fala('cema','Levei quatro anos para aprender isso.');},A:async()=>{await j.fala('cema','Não. Se fosse assim, metade da cidade seria suspeita. Eu já pensei desse jeito. Não faz bem.');},x:async()=>{await j.fala('cema','Troque de lugar e negue as duas. Só um dos dois não basta.');}},{marca:'logica'});
},
async j=>{
 await j.lugar('agencia','tarde','14:20',{seco:true});equipe(j);fila(j,'cl1','cl2');
 j.poe('eu',15.2,8.4,110);j.poe('cl5',17,8.4,180);j.painel('027','Caixa 1');
 await j.titulo('14:20','Só uma olhadinha','Atendimento menor');
 await j.narra('O homem no caixa fala baixo e olha para os lados. Conhece Anselmo do futebol de domingo.');
 await j.narra('“É só o saldo dela. Para a pensão. Você sabe que eu não sou de confusão.”');
 await j.narra('Anselmo tira os óculos. Ele olha para você, e não para o homem. Quer que a resposta venha de quem vai ficar.');
 await j.q('e7q2',{ok:async()=>{await j.fala('anselmo','É isso, meu velho. Domingo eu levo a laranja. Mas a conta dela é dela.');await j.narra('O homem fica vermelho. Depois concorda com a cabeça, uma vez só.');},x:async()=>{await j.fala('anselmo','Não. Nem aproximado, nem com papel assinado. Se fosse a sua conta, você ia querer isso?');}},{marca:'saldo',dOk:'Não contei o saldo de uma cliente ao ex-marido dela.'});
 await j.explora('Fale com Anselmo antes de seguir',[
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{await j.fala('anselmo','Trinta e quatro anos, e a pergunta é sempre a mesma: “Só uma olhadinha”. Já perdi dois amigos por causa dessa resposta.');await j.fala('anselmo','Os outros continuam me contando segredo. Pense nisso.');j.ef({conf:3});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','15:50',{seco:true});equipe(j);
 j.poe('eu',9.4,8.8,180);j.poe('cema',7.4,8.9,60);j.painel('038','Mesa 3');
 await j.titulo('15:50','A ordem por telefone','Naíra está de pé, e ela nunca fica de pé');
 await j.fala('naira','Ligaram da regional. Querem a lista dos clientes que têm mais dinheiro guardado, com telefone. Por mensagem, no meu celular. Eu disse que não.');
 await j.narra('A voz dela não treme. A mão, sim.');
 await j.fala('naira','Ele perguntou se eu gosto do meu contrato.');
 j.pista('A ordem errada','A regional pediu a Naíra uma lista de clientes pelo celular pessoal. Ela recusou, e falaram do contrato dela.');
 await j.humana('naira','O pedido fere o sigilo, e ela tem razão. Mas o contrato dela acaba em dezembro, e quem ligou manda mais do que vocês dois juntos.','O que você faz?',[
  {t:'Escrever o registro com ela e assinar junto.',m:'assinou',d:'Assinei com Naíra o registro da ordem errada.',ef:{cfm:5,conf:3,ener:-5},faz:async()=>{await j.narra('Dois nomes no fim da folha. O dela com letra redonda. O seu logo embaixo, para ninguém ler um sem ler o outro.');}},
  {t:'Ir com ela até Dalva, agora, e contar tudo.',m:'dalva',d:'Fui com Naíra contar a Dalva sobre a ordem errada.',ef:{conf:3,cfm:3,ener:-3},faz:async()=>{await j.fala('dalva','Deram o número de onde ligaram? Ótimo. Vou retornar no viva-voz, com a porta aberta.');await j.toca('dalva',{nome:'Regional',disca:true,viva:true,txt:'A porta está aberta. Cema também veio ouvir.'});await j.voz('Regional, pois não.');await j.fala('dalva','Boa tarde. Aqui é a gerente. O senhor pediu uma lista de clientes à minha aprendiz. Pode repetir o pedido para mim?');await j.voz('Isso... deve ter havido um engano.');await j.fala('dalva','Também achei. Da próxima vez, peça a mim, por escrito. Passar bem.');j.desliga();await j.narra('Dalva põe o telefone na mesa com muito cuidado. É assim que ela fica brava.');}},
  {t:'Dizer a ela que envie desta vez, para não arriscar o contrato.',m:'deixou',d:'Aconselhei Naíra a mandar a lista, para proteger o contrato dela.',ef:{cfm:-8,rst:5},faz:async()=>{await j.narra('Ela olha para você por um tempo. Depois se senta, digita e não diz mais nada até as cinco.');}}],'apoio');
 await j.fala('cema','Já que estamos no assunto. Tenho uma conversa com o time na sexta, sobre vantagem e agente público. Teste comigo.');
 await j.q('e7q3',{ok:async()=>{await j.fala('cema','Oferecer já conta. É a parte que mais assusta a plateia.');},x:async()=>{await j.fala('cema','Essa lei é da empresa, e não depende de alguém aceitar. Vou pôr isso em letra grande.');}});
 await j.fala('cema','E esta frase abre a conversa: “Cema sabia que o relógio era caro.” Teodora perguntou qual é a função do pedaço final. Você sabe?');
 await j.q('e7q7',{ok:async()=>{await j.fala('cema','“Cema sabia isso.” E sabia mesmo. Pesquisei o preço.');},x:async()=>{await j.fala('cema','Troque por “isso” e pergunte ao verbo. Gramática também é investigação.');}});
},
async j=>{
 const a=j.m('apoio');
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('naira',8.4,22.12,0,{senta:1});j.poe('anselmo',14,22.12,0,{senta:1});j.poe('cema',12.6,20.4,-20);j.poe('dalva',3.4,.95,0,{senta:1});
 await j.titulo('17:30','Quando ninguém olha','A praça guarda o calor do dia');
 await j.explora('Naíra está no banco da praça',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   if(a==='deixou'){await j.fala('naira','Você quis me proteger. Eu entendi. Só que agora eu também mandei a lista.');await j.narra('Ela diz isso sem raiva. Seria mais fácil com raiva.');}
   else{await j.fala('naira','Minha mãe perguntou por que eu cheguei tremendo e sorrindo. Eu disse que foi um dia de trabalho.');await j.fala('naira',a==='assinou'?'Seu nome embaixo do meu. Eu tirei uma foto só dessa parte. Sem os dados, calma.':'Dalva ligou de volta no viva-voz. Você devia ter visto a cara do telefone.');}
   j.ef({conf:3,ener:5});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','A pergunta de Breno, “está tudo certo aí?”. Fiquei com ela. Pode ser que esteja. Eu quase nunca penso nisso.');}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Mês que vem, o cliente sou eu. Vou pegar senha e tudo.');}}]);
 await j.narra('Uma moto passa devagar pela praça. O homem acena. Você acena de volta, e é só um aceno.');
 j.fim(a==='deixou'?'A lista saiu da agência. O dia terminou quieto demais.':'Naíra disse não a quem mandava mais, e não ficou sozinha.');
}]};
})();
