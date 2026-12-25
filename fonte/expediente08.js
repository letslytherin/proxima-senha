/* Expediente 8: Guardar para quando? Nada aqui recomenda produto para a vida real. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[8]={n:8,nome:'Guardar para quando?',aviso:'despedida e aposentadoria. Há saudade, sem tragédia.',questoes:['e8q5','e8q6','e8q1','e8q9','e8q2','e8q4','e8q3','e8q7','e8q8','e8q10'],resumo:'Poupança, capitalização, ações, concordância e valor do dinheiro no tempo. É o último dia de Anselmo, e desta vez ele pega senha.',
redacao:{tema:'Planejar o futuro em um país desigual: escolha pessoal ou questão coletiva?',apoio:['Nem todo mundo consegue guardar dinheiro no fim do mês.','Educação financeira ajuda, mas não cria renda.','Defenda uma opinião e proponha algo possível para governo, bancos ou escolas.']},
mudou:m=>[{porta:'Anselmo saiu pela porta da frente, com a cidade toda dentro da agência.',almoco:'Anselmo se despediu na copa, entre os que sabem onde fica o açúcar.',senha:'Anselmo atendeu até a última senha. Era o que ele queria.'}[m.despedida],'A aliança de 1994 voltou para a dona.'].filter(Boolean),
fontes:[
{caso:'O rendimento da poupança',rot:'oficial',txt:'Lei 8.177/1991, art. 12. A Selic citada é a do dia da conferência e pode mudar.',link:'https://www.planalto.gov.br/ccivil_03/leis/l8177.htm'},
{caso:'A capitalização',rot:'oficial',txt:'Guia de orientação da Susep, que fiscaliza esse produto.',link:'https://www2.susep.gov.br/download/cartilha/cartilha_susep2e.pdf'},
{caso:'O clube de leitura e as ações',rot:'oficial',txt:'Lei 6.404/1976, a lei das sociedades por ações.',link:'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm'},
{caso:'A despedida e a aliança',rot:'comum',txt:'Histórias inventadas para o jogo.'}],
cenas:[
async j=>{
 if(await j.aviso('Este expediente fala de aposentadoria e despedida. Se preferir, vá direto para as questões.'))return j.direto();
 await j.lugar('agencia','manha','08:20',{seco:true});equipe(j);j.tira('anselmo');j.painel('---','abre às 10h');
 j.poe('eu',11,13.4,180);j.poe('naira',12.6,13,-60);j.poe('rubens',9,12.6,60);
 await j.titulo('Expediente 8','Guardar para quando?','Agosto. A cadeira do caixa 1 está vazia');
 await j.narra('Naíra desenrolou uma faixa no chão. Rubens segura uma ponta com a roda da cadeira.');
 await j.fala('naira','Ele chega às nove. Tenho tinta para uma frase só. Se eu errar, vai ficar errado na foto para sempre.');
 await j.q('e8q5',{ok:async()=>{await j.fala('naira','“Faz.” Trinta e quatro anos e o verbo no singular. Que coisa.');},x:async()=>{await j.narra('Uma voz atrás de vocês pigarreia. É Teodora, do lado de fora do vidro. Ela faz que não com o dedo.');}},{marca:'faixa'});
 await j.fala('rubens','E tem o bilhete com as fotos. Esse vai por e-mail para o pessoal que já saiu.');
 await j.q('e8q6',{ok:async()=>{await j.fala('rubens','Anexas, elas. Combinou tudo. Pode mandar.');},x:async()=>{await j.fala('rubens','Alguma coisa aí não combina com alguma coisa. Olhe de novo quem é que segue.');}});
 await j.explora('Dê uma olhada antes que ele chegue',[
  {id:'dal',npc:'dalva',rot:'Dalva',faz:async()=>{await j.fala('dalva','Quando cheguei aqui, eu era caixa. Ele me ensinou a contar nota com o polegar molhado e a pedir desculpa sem baixar a cabeça.');await j.narra('Ela procura uma caneta que está na mão dela.');}},
  {id:'cx',em:[17,8.1],alt:1.1,rot:'Caixa 1, vazio',livre:1,faz:async()=>{await j.narra('Uma almofada velha, um carimbo sem tinta e a etiqueta: “1994”. A aliança não está mais na gaveta.');j.pista('A gaveta vazia','A aliança de 1994 não está mais lá.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:00',{seco:true});equipe(j);fila(j,'cl1','cl2');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('anselmo',11,16.6,180);j.painel('---','aguarde');
 await j.titulo('10:00','Senha 001','Atendimento principal');
 await j.narra('Anselmo entra pela porta da frente, de camisa nova. Vai ao totem, aperta o botão e olha o papel como quem lê uma carta.');
 j.chama('001','Mesa 1');await j.anda('anselmo',2.6,9.2);j.poe('anselmo',2.6,8.25,180,{senta:1});
 await j.fala('anselmo','Bom dia. É a minha primeira vez deste lado. O encosto é duro. Ninguém nunca me disse.');
 await j.fala('anselmo','Tenho uma caderneta do tempo do carimbo. Explique para mim como explicaria a qualquer um. Quero ver.');
 await j.q('e8q1',{ok:async()=>{await j.fala('anselmo','Certo. E sem dizer se é bom ou ruim para mim. Foi de propósito?');await j.narra('Foi. Você explica a regra. Quem escolhe é ele.');},x:async()=>{await j.fala('anselmo','Se fosse outro cliente, ele ia embora acreditando nisso. Olhe a Selic e o oito e meio.');}},{marca:'poupanca'});
 await j.fala('anselmo','O banco vai me pagar umas férias antigas daqui a dois meses. R$ 10.404. Eu queria saber quanto isso é hoje. Dinheiro também envelhece, só que ao contrário.');
 await j.q('e8q9',{ok:async()=>{await j.fala('anselmo','Dez mil redondos. Está vendo? O futuro tem sempre uma gordurinha.');},A:async()=>{await j.fala('anselmo','Quase. Mas voltar no tempo não é tirar a porcentagem. É desfazer a conta.');},x:async()=>{await j.fala('anselmo','Faça de conta que o dinheiro cresceu dois meses. Agora desfaça.');}});
 await j.ordem('Os produtos de Anselmo','Ele põe quatro papéis na mesa e pede: “Do que serve para um susto até o que serve para a velhice”.',['Seguro: cobre um problema que pode acontecer amanhã','Poupança: guarda e tira quando precisar','[[consórcio|Consórcio]]: compra planejada, sem data certa','[[previdência complementar|Previdência complementar]]: renda para daqui a muitos anos'],'“Não perguntei qual é o melhor”, diz ele. “Perguntei para que serve cada um. Essa é a pergunta que falta no balcão.”');
},
async j=>{
 await j.lugar('agencia','manha','11:20',{seco:true});equipe(j);fila(j,'cl3');j.poe('anselmo',18.4,14.55,180,{senta:1});
 j.poe('eu',4.4,9,120);j.poe('cl2',6,8.25,180,{senta:1});j.painel('012','Mesa 2');
 await j.titulo('11:20','Nome bonito','Atendimento menor');
 await j.narra('O cliente de Rubens traz um folheto dobrado. Alguém circulou a palavra “prêmio” três vezes.');
 await j.fala('rubens','Ele quer [[título de capitalização]] para render mais que a poupança. Diga a ele o que eu diria, que hoje eu estou com a garganta ruim.');
 await j.q('e8q2',{ok:async()=>{await j.narra('O homem descircula o prêmio com a unha. “Então é um sorteio que devolve um pedaço.” Rubens faz que sim.');},x:async()=>{await j.fala('rubens','Não. Minha garganta melhorou de repente. Senhor, vamos ver de onde sai o dinheiro do prêmio.');}},{marca:'capital'});
 await j.explora('Dalva observa alguém perto da porta',[
  {id:'dal',npc:'dalva',rot:'Dalva',faz:async()=>{
   await j.fala('dalva','Está vendo o moço de verde? Contratou um plano na terça. Veio na quarta, na quinta e hoje. Não há nada errado com o contrato.');
   await j.q('e8q4',{ok:async()=>{await j.fala('dalva','Então é isso que ele tem. Vou lá reler o contrato com ele. E dizer até quando ele pode desistir.');},x:async()=>{await j.fala('dalva','O nome é outro. Veja que a dúvida só chegou depois da compra.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','13:10',{seco:true});equipe(j);j.poe('anselmo',14.6,11.65,180,{senta:1});
 j.poe('eu',16.6,9.8,0);j.poe('teodora',16.5,11.65,180,{senta:1});j.poe('celeste',18.4,11.65,180,{senta:1});j.painel('021','Caixa 2');
 await j.titulo('13:10','O clube de leitura','Eles se reúnem onde há cadeira e ventilador');
 await j.fala('teodora','Este mês é um livro sobre a bolsa. Celeste chegou à página quarenta e quer comprar uma fábrica.');
 await j.fala('celeste','Eu quero saber o que eu ganho com o papel. Só isso.');
 await j.q('e8q3',{ok:async()=>{await j.fala('celeste','Sócia. Sócia de fábrica, na minha idade. Vou só ler o livro mesmo, mas gostei da palavra.');},B:async()=>{await j.fala('teodora','Isso é quem empresta. Quem compra ação entra para a casa, com a goteira e tudo.');},x:async()=>{await j.fala('teodora','Não. Procure a palavra “sociedade” em sociedade anônima.');}},{marca:'acao'});
 await j.narra('Teodora lembra que ação sobe e desce, e que [[dividendo]] só existe quando há lucro. Celeste anota “sobe e desce” e sublinha.');
 await j.fala('teodora','E o conto do mês é em inglês. Um senhor que não queria parar de trabalhar. Escolhi sem pensar em ninguém.');
 await j.narra('Anselmo, a uma cadeira de distância, limpa os óculos que já estavam limpos.');
 await j.q('e8q7',{ok:async()=>{await j.fala('anselmo','Embora pudesse. É. Embora.');},x:async()=>{await j.fala('teodora','A palavra marca um contraste. Ele podia parar. E não parou.');}});
},
async j=>{
 await j.lugar('agencia','tarde','14:50',{seco:true});equipe(j);j.tira('anselmo');
 j.poe('eu',10.8,9,0);j.painel('030','Mesa 3');
 await j.titulo('14:50','A vaquinha','Falta pouco para as cinco');
 await j.explora('Rubens e Cema precisam de você',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Quarenta e duas pessoas deram dinheiro para a festa. Perdi a folha dos nomes, mas sei o total. Quero comprar pirulito para as crianças que ajudaram. Quantas foram?');
   await j.q('e8q8',{ok:async()=>{await j.fala('rubens','Doze pirulitos. E eu como o décimo terceiro, por fiscalização.');},B:async()=>{await j.fala('rubens','Trinta crianças? Essas são as que já pagam boleto.');},x:async()=>{await j.fala('rubens','Não fecha com os R$ 420. Confira multiplicando.');}});}},
  {id:'cem',npc:'cema',rot:'Cema',faz:async()=>{
   await j.fala('cema','A direção anda juntando número de agência. Movimento, reclamação, gasto. Vai tudo para um lugar só.');
   await j.q('e8q10',{ok:async()=>{await j.fala('cema','E de lá sai um gráfico. E do gráfico, uma decisão. Queria que coubesse nele o dia de hoje.');},x:async()=>{await j.fala('cema','Pense no armazém, no tamanho dele. E no histórico.');}});
   j.pista('A direção junta números','Os dados de todas as agências vão para um só lugar. Cema acha que é por causa da avaliação de dezembro.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','16:10',{seco:true});equipe(j);
 j.poe('eu',4.6,3.4,-140);j.poe('naira',2.2,3.4,140);j.poe('anselmo',17,6.3,0,{senta:1});j.painel('041','Caixa 1');
 await j.titulo('16:10','Do lado de lá','Ele voltou para a cadeira. Ninguém teve coragem de pedir que saísse');
 await j.fala('dalva','Faltam cinquenta minutos. Tem bolo, tem faixa e tem dezesseis pessoas na fila. E ele não gosta de discurso.');
 await j.humana('dalva','Você conhece Anselmo há oito meses. Dalva o conhece há vinte anos. Mesmo assim, ela pergunta a você.','Como vai ser a despedida?',[
  {t:'Abrir a festa a quem estiver na agência, mesmo atrasando a fila.',m:'porta',d:'Sugeri abrir a despedida de Anselmo à cidade.',ef:{conf:5,rst:-4,ener:4},faz:async()=>{await j.narra('A fila vira roda. Seu Otávio traz um banquinho que ele mesmo fez. Anselmo tenta contar as pessoas e perde a conta, pela primeira vez em trinta e quatro anos.');}},
  {t:'Fazer uma despedida só da equipe, na copa, depois de fechar.',m:'almoco',d:'Sugeri uma despedida pequena para Anselmo.',ef:{conf:3},faz:async()=>{await j.narra('Seis pessoas, um bolo torto. Ninguém fala por um minuto inteiro, e ninguém acha ruim.');}},
  {t:'Deixar que ele atenda até a última senha, do jeito dele.',m:'senha',d:'Pedi que deixassem Anselmo atender até a última senha.',ef:{rst:4,conf:2,ener:-3},faz:async()=>{await j.narra('Às cinco em ponto, ele chama: “Quarenta e sete”. Não há ninguém. Ele espera mais um pouco, por educação, e desliga a luz do guichê.');}}],'despedida');
},
async j=>{
 const d=j.m('despedida');
 await j.lugar('agencia','fim','17:40',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('anselmo',8.4,22.12,0,{senta:1});j.poe('norma',10,22.8,-90);j.poe('cema',13.6,20.4,-40);j.poe('dalva',12.4,19.6,-20);if(d==='porta'){j.poe('otavio',14,22.12,0,{senta:1});j.poe('celeste',15.2,21.2,-60);}
 await j.titulo('17:40','Quem ele é fora do balcão','A acácia deu flor');
 await j.explora('Anselmo não está sozinho no banco',[
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{
   await j.fala('anselmo','Esta é a Norma. Li o nome dela numa etiqueta, todo dia, desde 1994. Hoje pus um anúncio na rádio. Ela veio de ônibus.');
   await j.fala('norma','Eu achava que tinha virado dinheiro. Vim ver com os meus olhos.');
   await j.narra('Ela põe a aliança na palma da mão. Não põe no dedo. Fecha a mão devagar.');
   await j.fala('norma','Era da minha mãe. O senhor guardou por trinta e dois anos uma coisa que não era sua.');
   await j.fala('anselmo','Era só isso que eu fazia, dona Norma. A senhora acabou de descrever o meu emprego.');
   j.pista('A aliança voltou','Norma veio buscar a aliança da mãe. Anselmo a guardou desde 1994.');j.ef({conf:4,ener:6});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','Segunda-feira chega um rapaz novo para o caixa. Ivo. Vinte e três anos. Já desconfiei dele duas vezes, e ele ainda nem chegou.');await j.narra('Desta vez, ela ri antes de você.');}},
  {id:'dal',npc:'dalva',rot:'Dalva',livre:1,faz:async()=>{await j.fala('dalva','Ele me deu o carimbo. Sem tinta. Disse que é para eu lembrar que dá para trabalhar sem ele.');}}]);
 j.fim('Anselmo passou para o outro lado do balcão. A cadeira do caixa 1 ficou com a marca dele.');
}]};
})();
