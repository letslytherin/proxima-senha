/* Expediente 9: O preço de tudo. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('ivo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[9]={n:9,nome:'O preço de tudo',questoes:['e9q1','e9q2','e9q3','e9q9','e9q10','e9q7','e9q5','e9q6','e9q8','e9q4'],resumo:'Selic, inflação, títulos públicos, câmbio e criptomoedas. A rádio da cidade quer saber por que tudo subiu, e quem vai responder é você.',
redacao:{tema:'Inflação e desigualdade: por que os preços não sobem igual para todos?',apoio:['Quem ganha pouco gasta quase tudo com comida e transporte.','O índice de preços é uma média. A cesta de cada família é diferente.','Explique uma causa, uma consequência e uma medida possível.']},
mudou:m=>[{naosei:'Na cidade, tem gente repetindo a sua frase: “Não sei, vou descobrir”.',chute:'Um ouvinte ligou para corrigir o que você disse no ar. Gilda leu a correção no programa seguinte.',teodora:'Teodora virou comentarista de quarta-feira. O programa subiu de audiência.'}[m.radio],m.cambio==='ok'?'Célia passou a conferir a taxa de câmbio antes de fechar preço.':''].filter(Boolean),
fontes:[
{caso:'A Selic e a meta de inflação',rot:'oficial',txt:'Decreto 12.079/2024, sobre a meta de inflação.',link:'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12079.htm'},
{caso:'A compra e a venda de títulos',rot:'oficial',txt:'Trabalho para Discussão 278, do Banco Central, sobre operações de mercado aberto.',link:'https://www.bcb.gov.br/content/publicacoes/WorkingPaperSeries/TD278.pdf'},
{caso:'O ativo virtual',rot:'oficial',txt:'Lei 14.478/2022.',link:'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14478.htm'},
{caso:'A turista, o doce e a rádio',rot:'comum',txt:'Situações inventadas. As cotações de R$ 5 e R$ 6 são só para a conta.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','08:40',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',4.4,9.6,150);j.poe('gilda',5.6,10.8,-40);j.poe('dalva',3,8.8,80);
 await j.titulo('Expediente 9','O preço de tudo','Setembro. O tomate virou assunto de família');
 await j.fala('gilda','Gilda, da rádio. Você já me ouviu, todo mundo já me ouviu. Hoje, às quatro, eu quero alguém do banco no ar. A pergunta é uma só: por que tudo subiu?');
 await j.narra('Dalva olha para você. Você olha para trás. Não há ninguém atrás.');
 await j.fala('dalva','Eu falo “taxa” e as pessoas desligam. Você ainda fala como gente.');
 await j.fala('gilda','Vamos ensaiar. Se está caro, por que ainda sobem os juros? Parece maldade.');
 await j.q('e9q1',{ok:async()=>{await j.fala('gilda','Esfria a compra para o preço parar de correr. Isso eu consigo dizer entre duas músicas.');},x:async()=>{await j.fala('gilda','Meu ouvinte ia ligar reclamando. Pense em quem compra geladeira a prazo.');}},{marca:'selic'});
 await j.explora('Tem visita no caixa 1',[
  {id:'ivo',npc:'ivo',rot:'Ivo',livre:1,faz:async()=>{await j.fala('ivo','Oi. Ivo. Desculpa a almofada. Disseram que era do seu Anselmo e eu não tive coragem de tirar.');}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{await j.fala('naira','Avisei a escola inteira. Sem pressão. São só trezentas pessoas.');await j.narra('Ela põe na sua mão um papel dobrado. Está escrito: “respira”.');j.ef({ener:4});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:20',{seco:true});equipe(j);fila(j,'cl1','cl3');
 j.poe('eu',15.2,9.2,70);j.poe('anselmo',16.8,9.2,-90);j.painel('005','Caixa 1');
 await j.titulo('10:20','Notas na mesa','Anselmo veio “só passar”');
 await j.narra('É a quarta vez no mês que ele vem só passar. Traz um envelope com notas antigas, uma de cada moeda que o Brasil já teve.');
 await j.fala('anselmo','Rádio, é? Então leve isto. Quando o preço corre demais, o país troca o nome do dinheiro. Eu vi o dinheiro mudar de nome várias vezes, e o pão continuou sendo pão.');
 await j.fala('anselmo','Agora sente. Esta pilha é o dinheiro da cidade. Este papel é um título público. Se o Banco Central vende o papel, para onde vai a pilha?');
 await j.q('e9q2',{ok:async()=>{await j.fala('anselmo','Isso. O papel vem, a pilha vai. Chamam de reduzir a [[liquidez]]. Eu chamo de enxugar a mesa.');},x:async()=>{await j.fala('anselmo','Siga a pilha, e não o papel. Quem compra entrega o quê?');}},{marca:'titulos'});
 await j.narra('Ele recolhe as notas na ordem certa, sem olhar. Ivo, no caixa, para de contar para ver.');
 j.pista('As notas de Anselmo','Uma de cada moeda que o Brasil teve. Ele as empresta para o programa de rádio.');
},
async j=>{
 await j.lugar('agencia','manha','11:40',{seco:true});equipe(j);fila(j,'cl2');
 j.poe('eu',7.8,8.9,160);j.poe('celia',6,8.25,180,{senta:1});j.painel('013','Mesa 2');
 await j.titulo('11:40','Doce em dólar','Atendimento menor');
 await j.fala('celia','Um mercado de fora provou meu doce de leite. Pediram cem potes. Vão pagar em dólar. Eu nunca nem segurei um dólar.');
 await j.fala('rubens','E o dólar resolveu passear. Era cinco, hoje é seis. Explique a ela o que isso faz.');
 await j.q('e9q3',{ok:async()=>{await j.fala('celia','Então, para mim, foi bom. Para o meu vidro importado, foi ruim. É um dólar de dois gumes.');},B:async()=>{await j.fala('celia','Menos? Mas seis é mais que cinco, minha gente.');},x:async()=>{await j.fala('rubens','Faça com mil dólares. Antes e depois. A resposta aparece sozinha.');}},{marca:'cambio'});
 await j.explora('Ajude Célia a fechar as contas',[
  {id:'cel',npc:'celia',rot:'Célia',faz:async()=>{
   await j.fala('celia','Meu medo é vender muito e não sobrar nada. Quantos potes eu preciso vender só para empatar?');
   await j.q('e9q9',{ok:async()=>{await j.fala('celia','Cem para empatar. E pediram cem lá fora. Então o que eu vender aqui já é lucro. Vou me sentar.');await j.narra('Ela já está sentada.');},x:async()=>{await j.fala('celia','Esse número não paga nem o açúcar. Quanto sobra de cada pote?');}},{marca:'potes'});}},
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','A média do preço dela deu quinze. Tem uma célula vazia no meio, e eu fiquei com a pulga atrás da orelha.');
   await j.q('e9q10',{ok:async()=>{await j.fala('rubens','Vazio não conta. Zero conta. Vou escrever isso na parede do banheiro.');},x:async()=>{await j.fala('rubens','A planilha discorda de você, e hoje eu estou do lado dela.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','13:30',{seco:true});equipe(j);fila(j,'cl1');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('hannah',2.6,8.25,180,{senta:1});j.painel('022','Mesa 1');
 await j.titulo('13:30','The rate','Uma mochila maior que a dona');
 await j.fala('hannah','Hello! Eu falo pouco português. Eu quero trocar dinheiro, e o papel da casa de câmbio diz isto.');
 await j.q('e9q7',{ok:async()=>{await j.fala('hannah','So I check the rate at the end. Obrigada!');await j.narra('Você explica que a agência não troca moeda e mostra no mapa um lugar autorizado pelo Banco Central.');},x:async()=>{await j.fala('hannah','Hmm. I don’t think so. Olha aqui: “when the transaction is completed”.');}},{marca:'hannah'});
 await j.fala('hannah','E a árvore de flor amarela na praça? What’s its name?');
 await j.narra('Você diz: acácia. Ela repete três vezes. Na terceira, sai perfeito.');
 j.ef({conf:3});
},
async j=>{
 await j.lugar('agencia','tarde','14:40',{seco:true});equipe(j);
 j.poe('gilda',8.4,2.7,90,{senta:1});j.poe('teodora',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.painel('030','Mesa 3');
 await j.titulo('14:40','O roteiro','Teodora trouxe a caneta vermelha');
 await j.fala('gilda','Escrevi cinco frases para abrir o programa. Dona Teodora riscou quatro e não quis dizer qual sobrou.');
 await j.q('e9q5',{ok:async()=>{await j.fala('teodora','Implica, e pronto. O “em” é visita que ninguém convidou.');},x:async()=>{await j.fala('teodora','Essa eu risquei primeiro.');}});
 await j.fala('gilda','E esta, que eu leio antes da propaganda? Sempre tropeço nela.');
 await j.q('e9q6',{ok:async()=>{await j.fala('gilda','“A que a rádio se referiu.” Parece terno e gravata. Mas não tropeço mais.');},x:async()=>{await j.fala('teodora','Quem se refere, refere-se a. Leve esse “a” para passear lá na frente.');}});
 await j.fala('teodora','Uma última, para esquentar. Esta notícia de fora diz em inglês o que a feira diz em português.');
 await j.q('e9q8',{ok:async()=>{await j.fala('teodora','Subiu cinco, ganhou três. O carrinho volta mais vazio. É isso que você precisa dizer às quatro.');},x:async()=>{await j.fala('teodora','Compare o preço com o salário. O resto é enfeite.');}});
},
async j=>{
 await j.lugar('agencia','tarde','16:00',{seco:true});equipe(j);j.tira('rubens');
 j.poe('eu',8.4,22.12,0,{senta:1});j.poe('gilda',10,22.6,-90);j.poe('naira',11.6,20.6,-30);j.poe('damiao',5.4,21,50);j.poe('rosa',14,22.12,0,{senta:1});j.poe('teodora',13,20.4,-30);j.painel('---','aguarde');
 await j.titulo('16:00','No ar','A rádio veio à praça');
 await j.fala('gilda','Boa tarde, Poço das Acácias! Estamos ao vivo da praça, com {nome}, do banco. Explique para a Rosa, que está aqui e vende caldo de cana: por que tudo subiu?');
 await j.narra('Você fala da procura, do frete, da chuva que faltou e dos juros que esfriam a compra. Usa a palavra “tomate” quatro vezes. Rosa concorda com a cabeça.');
 await j.fala('gilda','Tem ouvinte na linha!');
 await j.toca('gilda',{nome:'Ouvinte na linha',viva:true,txt:'Gilda encosta o telefone no microfone.'});
 await j.voz('Boa tarde, Gilda! Quero saber: criptomoeda é dinheiro oficial, igual ao real?');
 await j.q('e9q4',{ok:async()=>{await j.fala('naira','Perfeito! Quer dizer… silêncio, estou no ar.');},x:async()=>{await j.fala('teodora','Com licença, microfone. A lei separa as duas coisas, meu filho.');}},{marca:'cripto'});
 await j.fala('gilda','Última pergunta, meu ouvinte.');
 await j.voz('E o feijão? Quanto vai estar o preço em dezembro?');
 await j.humana('gilda','O silêncio no rádio dura mais do que os outros silêncios. A cidade inteira está ouvindo. Você não sabe a resposta. Ninguém sabe.','O que você diz?',[
  {t:'“Não sei. Volto na quarta com o que se pode saber.”',m:'naosei',d:'Disse ao vivo que não sabia uma resposta.',ef:{conf:3,cfm:4},faz:async()=>{await j.narra('Um segundo. Dois. Rosa bate palma, sozinha. Depois Damião. Gilda sorri com o microfone.');}},
  {t:'Dar um palpite com firmeza, para a rádio não ficar muda.',m:'chute',d:'Dei um palpite ao vivo como se fosse certeza.',ef:{cfm:-5,rst:3,conf:-2},faz:async()=>{await j.narra('A frase sai bonita. Damião anota o número na mão. Você queria que ele não tivesse anotado.');}},
  {t:'Passar o microfone a Teodora, que estuda o assunto há anos.',m:'teodora',d:'Passei a pergunta a Teodora no meio do programa.',ef:{conf:5},faz:async()=>{await j.fala('teodora','Ninguém sabe, meu caro. Quem disser que sabe está vendendo alguma coisa.');}}],'radio');
 await j.voz(j.m('radio')==='chute'?'Anotei o número aqui. Obrigado!':'Gostei. Obrigado pela sinceridade!');
 j.desliga();
},
async j=>{
 const r=j.m('radio');
 await j.lugar('agencia','fim','17:40',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('damiao',8.4,22.12,0,{senta:1});j.poe('gilda',14,22.12,0,{senta:1});j.poe('anselmo',12.8,20.4,-30);j.poe('dalva',3.4,.95,0,{senta:1});
 await j.titulo('17:40','Fora do ar','O fio do microfone enrolado na mão de Gilda');
 await j.explora('Damião quer falar com você',[
  {id:'dam',npc:'damiao',rot:'Damião',faz:async()=>{
   if(r==='chute'){await j.narra('Ele mostra a mão. O número do feijão ainda está lá, meio borrado de suor.');await j.fala('damiao','Vou comprar o saco grande, então. Você falou com tanta certeza.');await j.narra('Você diz que era palpite. Ele olha a mão mais um pouco e esfrega na calça.');}
   else{await j.fala('damiao','Eu aumentei a manga e me senti um ladrão a semana toda. Hoje entendi que o preço subiu para mim também.');await j.narra('Ele parte uma manga. Desta vez, as metades saem iguais.');}
   j.ef({conf:3,ener:5});}},
  {id:'gil',npc:'gilda',rot:'Gilda',livre:1,faz:async()=>{await j.fala('gilda','Em off: a direção do banco pediu a gravação. Não sei se é bom sinal. Perguntei. Disseram que era “para o arquivo”.');j.pista('A gravação','A direção pediu à rádio a gravação da entrevista. A avaliação da agência continua.');}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Ivo tirou a almofada hoje. Pediu licença antes. Eu disse que ela era de quem sentasse.');}}]);
 j.fim('A cidade continua achando tudo caro. Mas agora sabe um pouco melhor por quê.');
}]};
})();
