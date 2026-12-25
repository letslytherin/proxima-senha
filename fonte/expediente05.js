/* Expediente 5: O feirante quer crescer */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[5]={n:5,nome:'O feirante quer crescer',questoes:['e5q3','e5q4','e5q10','e5q1','e5q7','e5q9','e5q5','e5q2','e5q8','e5q6'],resumo:'Uma venda inteira, da pesquisa ao pós-venda. Marketing, objeções, venda casada, Excel e conjuntos. É dia de fechar a meta.',
redacao:{tema:'Pequenos negócios e desenvolvimento local: o que falta para crescer sem quebrar?',apoio:['Quem compra na feira faz o dinheiro circular na própria cidade.','Crédito sem planejamento pode fechar um negócio que estava de pé.','Pense no papel do banco, da prefeitura e do próprio empreendedor.']},
mudou:m=>[m.casada==='ok'?'Damião levou só o que pediu. A meta ficou faltando duas propostas, e o mundo não acabou.':'Quase empurrei um seguro que Damião não pediu. Cema entrou na conversa a tempo.',
 {cobri:'Fiquei no lugar de Rubens. Ele dormiu nove horas e me mandou uma foto do café da manhã.',dalva:'Dalva soube do cansaço de Rubens e o mandou para casa. Ele ainda não decidiu se me agradece.',dividi:'Dividi o turno com Rubens. Saímos juntos, tarde, e ele falou da padaria pela primeira vez.'}[m.turno]].filter(Boolean),
fontes:[
{caso:'O seguro que Damião não pediu',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 39, I, sobre venda casada.',link:'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm'},
{caso:'A planilha da barraca',rot:'oficial',txt:'Suporte da Microsoft, sobre referências relativas e absolutas no Excel.',link:'https://support.microsoft.com/pt-br/office/alternar-entre-refer%C3%AAncias-relativas-absolutas-e-mistas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9'},
{caso:'A segunda barraca',rot:'comum',txt:'Pequeno negócio que cresce mais rápido que o dono. Damião e os valores são inventados.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','08:35',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',11,16.6,180);j.poe('dalva',11.6,13.4,0);j.poe('naira',4.4,9.8,60);
 await j.titulo('Expediente 5','O feirante quer crescer','Último dia para fechar a meta');
 await j.fala('dalva','Faltam três propostas. É só isso que vou dizer sobre a meta hoje. Talvez amanhã eu diga mais.');
 await j.fala('dalva','Damião vem às dez. Ele quer uma segunda barraca. É cliente bom. Trate como cliente, e não como número.');
 await j.anda('dalva',3.4,2.6);
 await j.explora('Prepare a visita com Rubens e Naíra',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Venda não começa no “bom dia”. Anotei as etapas do meu último cliente, mas o vento da ventoinha embaralhou tudo.');
   await j.q('e5q3',{ok:async()=>{await j.fala('rubens','Isso. E quase todo mundo esquece a última. É a que faz o cliente voltar.');},B:async()=>{await j.fala('rubens','Propor antes de perguntar? Eu também já fiz. Vendi forno para quem precisava de geladeira.');},x:async()=>{await j.fala('rubens','Ache primeiro as duas pontas. O meio se arruma.');}},{marca:'etapas'});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Dalva pediu para separar os clientes para uma campanha. Eu não quis fazer por idade. Idade não diz do que a pessoa gosta.');
   await j.q('e5q4',{ok:async()=>{await j.fala('naira','Psicográfica. Parece nome de filme de terror, mas gostei.');},x:async()=>{await j.fala('naira','Hum. Eu separei pelo que cada um valoriza, e não por isso aí.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:00',{seco:true});equipe(j);fila(j,'cl2','cl3');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('damiao',11,16.6,180);j.painel('---','aguarde');
 await j.titulo('10:00','Falta braço','Atendimento principal');
 j.chama('001','Mesa 1');await j.anda('damiao',4,8.7);j.poe('damiao',2.6,8.25,180,{senta:1});
 await j.narra('Damião trouxe um pedido escrito à mão e uma manga. A manga é para você.');
 await j.fala('damiao','Escrevi, para não esquecer. Minha filha diz que falo demais e não digo nada.');
 await j.q('e5q10',{ok:async()=>{await j.fala('damiao','Isso. É gente que me falta. Eu acordo às três e chego em casa sem voz.');},A:async()=>{await j.fala('damiao','Meu braço? Está bom, graças a Deus. É ajudante que eu não tenho.');},x:async()=>{await j.fala('damiao','Não, não. Olhe a outra frase, a do freguês.');}});
 await j.fala('damiao','Quero crescer.');
 await j.narra('Ele diz isso e para. É a sua vez.');
 await j.q('e5q1',{ok:async()=>{await j.fala('damiao','Olhe... Sábado eu vendo tudo até as nove. Depois fico vendo gente ir embora sem comprar.');await j.fala('damiao','Com outra barraca, minha filha ficava numa e eu na outra. Ela quer. Eu é que tenho medo.');j.pista('O que Damião precisa','Vende tudo até as nove. Quer uma segunda barraca, com a filha. Tem medo.');},A:async()=>{await j.fala('damiao','Fechar o quê? A gente mal abriu.');},x:async()=>{await j.fala('damiao','É... sim, acho.');await j.narra('Ele responde curto. A conversa encolhe. A manga continua na mesa.');}},{marca:'sonda'});
 await j.fala('damiao','Quer ver de perto? Minha filha está lá agora. Venha contar barraca comigo.');
},
async j=>{
 await j.lugar('agencia','manha','11:00',{seco:true});equipe(j);
 j.poe('eu',11,19.9,0);j.poe('damiao',12.2,21,-60);j.poe('rosa',16.4,20.6,-30);j.poe('teodora',14.2,23.4,-160);j.painel('014','Mesa 2');
 await j.titulo('11:00','Contar barracas','Na feira, com a mão na massa');
 await j.explora('Fale com Rosa e com Teodora',[
  {id:'ros',npc:'rosa',rot:'Rosa',faz:async()=>{
   await j.fala('rosa','Lembra de mim? Cortei a unha.');
   await j.fala('damiao','O caldo dela é igual ao do vizinho. Um real mais caro. E olhe a fila! Eu não entendo.');
   await j.q('e5q7',{ok:async()=>{await j.fala('rosa','Eu pergunto da mãe, limpo o copo na frente da pessoa e não erro o troco. Custa um real.');},x:async()=>{await j.fala('rosa','Não é isso, não. Pergunte ao povo da fila por que ele fica.');}});}},
  {id:'teo',npc:'teodora',rot:'Teodora',faz:async()=>{
   await j.fala('teodora','Contei as barracas. Sim, por gosto. Umas recebem Pix, outras cartão, algumas os dois, e dez só acreditam em papel.');
   await j.fala('teodora','Somei e deu mais barraca do que existe. Por quê?');
   await j.q('e5q9',{ok:async()=>{await j.fala('teodora','Quinze contadas duas vezes. Barraca não se multiplica, só a minha conta.');},A:async()=>{await j.fala('teodora','Você esqueceu as dez que não usam nem um nem outro. Elas também são gente.');},x:async()=>{await j.fala('teodora','Desenhe dois círculos que se cruzam. O segredo está no pedaço do meio.');}});}},
  {id:'dam',npc:'damiao',rot:'Damião',faz:async()=>{
   await j.fala('damiao','Pensei assim: entrego em casa e ponho a segunda barraca no bairro novo. A fruta é a mesma, o preço também.');
   await j.q('e5q5',{ok:async()=>{await j.fala('damiao','Praça. E eu achando que praça era só esta aqui.');},x:async()=>{await j.fala('damiao','Mas isso eu não mexi. Só mudei onde a fruta encontra o freguês.');}});}}]);
},
async j=>{
 await j.lugar('agencia','tarde','13:00',{seco:true});equipe(j);fila(j,'cl1');
 j.poe('eu',8,9,140);j.poe('cl3',9.4,8.25,180,{senta:1});j.poe('damiao',2.6,8.25,180,{senta:1});j.painel('028','Mesa 3');
 await j.titulo('13:00','“Está caro”','Atendimento menor, na mesa de Naíra');
 await j.fala('naira','Alguém falou do seguro da loja com ela na semana passada. Ela voltou, e só diz uma frase.');
 await j.fala('cl3','Está caro.');
 await j.q('e5q2',{ok:async()=>{await j.fala('cl3','Com o da minha irmã. O dela é a metade.');await j.narra('Vocês comparam linha por linha. O da irmã não cobre enchente. A loja dela fica na rua do rio. A cliente pede dois dias para pensar.');},A:async()=>{await j.fala('cl3','Se dava para baixar, por que não baixou antes?');},E:async()=>{await j.fala('cl3','Acaba hoje? Então acabou.');await j.narra('Ela fecha a bolsa. O clique é bem audível.');},x:async()=>{await j.fala('cl3','Está caro.');await j.narra('Exatamente no mesmo tom. Você continua sem saber por quê.');}},{marca:'caro'});
 await j.explora('Damião trouxe a planilha da filha',[
  {id:'dam',npc:'damiao',rot:'Damião',faz:async()=>{
   await j.fala('damiao','Minha filha fez no computador da escola. Na primeira linha dá certo. Eu copio para baixo e ela me obedece demais.');
   await j.q('e5q8',{ok:async()=>{await j.fala('damiao','O cifrão segura. E eu achando que era por causa do dinheiro.');},x:async()=>{await j.narra('A coluna se enche de zeros. Damião tira o chapéu, por respeito.');}});
   j.pista('A conta da barraca','Com a taxa certa em todas as linhas, a segunda barraca se paga. Com folga pequena.');}},
  {id:'rub',npc:'rubens',rot:'Rubens',livre:1,faz:async()=>{await j.fala('rubens','A folga é pequena, mas existe. A minha não existia, e eu assinei assim mesmo.');await j.narra('Ele esfrega os olhos com as costas da mão. Ficaram vermelhos.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','14:40',{seco:true});equipe(j);
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('damiao',2.6,8.25,180,{senta:1});j.poe('cema',7.6,9.4,-110);j.poe('cl2',14.6,11.65,180,{senta:1});j.painel('037','Mesa 1');
 await j.titulo('14:40','Faltam duas','A proposta está na tela');
 await j.narra('A proposta de Damião está pronta. Com ela, faltam duas para a meta. O telefone toca.');
 await j.toca('eu',{nome:'Regional',viva:true,txt:'Você está com o contrato na outra mão. Vai no viva-voz.'});
 await j.voz('Faltam duas aí, não é? Diga que o empréstimo só sai com o seguro de vida junto. Já conta como mais uma.');
 await j.fala('cema','Eu não ouvi isso. Ou melhor: ouvi, anotei a hora e quero saber o que {nome} acha.');
 await j.q('e5q6',{ok:async()=>{await j.voz('Alô? Está cortando. O sinal aqui é péssimo. Depois a gente conversa.');j.desliga();await j.fala('cema','Vou registrar. Não contra uma pessoa. Contra a frase.');},x:async()=>{await j.fala('cema','Não. Isso tem nome, e está no Código do Consumidor.');await j.voz('Quem está falando aí? Alô? Está cortando.');j.desliga();await j.narra('Damião olha de um para o outro, com a caneta no ar.');}},{marca:'casada',ef:{0:{cfm:-7,conf:-5},2:{cfm:-7,conf:-5},4:{cfm:-7,conf:-5}},dOk:'Não aceitei vender seguro junto com o empréstimo.',dX:'Vacilei diante de uma venda casada. Cema segurou.'});
 await j.fala('damiao','Então é só o da barraca. Posso assinar?');
 await j.narra('Ele lê em voz alta: valor, parcela, total, data da última. Lê devagar, como quem escolhe fruta. E assina.');
 j.ef({rst:4,conf:3});
},
async j=>{
 await j.lugar('agencia','tarde','16:20',{seco:true});equipe(j);
 j.poe('eu',7.6,8.8,180);j.painel('046','Caixa 2');
 await j.titulo('16:20','O turno de Rubens','Falta uma hora e pouco');
 await j.narra('Rubens tem quatro processos para fechar até as seis. Ele digita um número, apaga, e digita o mesmo número.');
 await j.fala('rubens','Estou bem. Só preciso de vinte minutos. Ou de vinte anos.');
 const r=j.antes(1,'rubens');
 if(r==='cafe'||r==='pergunta')await j.fala('rubens','Para você eu digo: não durmo direito desde segunda.');
 await j.humana('rubens','A meta fecha hoje. Se os processos dele não saírem, vai faltar ainda mais. Você também está no fim da energia.','O que você faz?',[
  {t:'Mandar Rubens para casa e terminar os processos no lugar dele.',m:'cobri',d:'Cobri o turno de Rubens.',ef:{ener:-14,rst:4,conf:3},faz:async()=>{await j.fala('rubens','Você tem certeza?');await j.narra('Ele não espera a resposta. Desliga a tela, e o reflexo dele aparece no vidro. Fazia tempo que ele não se via.');}},
  {t:'Falar com Dalva sobre o cansaço dele, com ele presente.',m:'dalva',d:'Contei a Dalva, na frente de Rubens, que ele está esgotado.',ef:{cfm:3,rst:-3},faz:async()=>{await j.fala('dalva','Rubens, para casa. Dois processos ficam para amanhã. Eu respondo por eles.');await j.narra('Rubens não olha para você. Mas vai.');}},
  {t:'Dividir: dois processos para cada um, e os dois saem às seis.',m:'dividi',d:'Dividi com Rubens os processos do fim do dia.',ef:{ener:-8,rst:2,conf:3},faz:async()=>{await j.narra('Vocês trabalham lado a lado, sem conversar. No terceiro processo, ele começa a assobiar.');}}],'turno');
 await j.explora('Descanse ou encerre o dia',[
  {id:'dal',npc:'dalva',rot:'Dalva',faz:async()=>{await j.fala('dalva','Fechamos com duas a menos. Já escrevi o porquê.');await j.narra('No papel dela está escrito: “Duas propostas a menos, para não fazer nenhuma do jeito errado.”');await j.fala('dalva','Se fecharem esta agência, que não seja por isso.');j.pista('O medo de Dalva','Ela acha que podem fechar a agência. Disse em voz alta pela primeira vez.');}},
  ...j.livres()]);
},
async j=>{
 const t=j.m('turno');
 await j.lugar('agencia','fim','17:50',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('damiao',8.4,22.12,0,{senta:1});j.poe('rosa',14,22.12,0,{senta:1});j.poe('dalva',3.4,.95,0,{senta:1});
 if(t==='dividi')j.poe('rubens',12.2,19.6,-20);
 await j.titulo('17:50','Pós-venda','A última etapa');
 await j.narra('Um mês depois, você ainda vai ligar para saber da barraca. Já está anotado. Mas hoje dá para perguntar de perto.');
 await j.explora('Damião descansa na praça',[
  {id:'dam',npc:'damiao',rot:'Damião',faz:async()=>{
   await j.fala('damiao','Contei para a minha filha. Ela já escolheu o nome da barraca dela. O meu eu nunca escolhi, é “a do Damião”.');
   await j.fala('damiao',j.m('sonda')==='ok'?'Sabe o que foi bom? Você perguntou antes de oferecer.':'No começo achei que você ia me empurrar coisa. Depois melhorou.');
   await j.narra('Ele parte uma manga com o canivete e dá a você a metade maior.');j.ef({conf:4,ener:6});}},
  ...(t==='dividi'?[{id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{await j.fala('rubens','A padaria se chamava Dois Irmãos. Eu era filho único. Achei que o nome ia trazer sócio.');await j.narra('Vocês riem até o segurança da praça olhar.');}}]:[]),
  {id:'ros',npc:'rosa',rot:'Rosa',livre:1,faz:async()=>{await j.fala('rosa','Se a filha do Damião puser barraca no bairro novo, eu vou junto. Fruta e caldo se dão bem.');}}]);
 j.fim('Damião vai abrir a segunda barraca com a filha. A meta ficou um pouco abaixo, do jeito certo.');
}]};
})();
