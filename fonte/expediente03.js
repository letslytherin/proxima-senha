/* Expediente 3: O que cabe no bolso */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[3]={n:3,nome:'O que cabe no bolso',aviso:'dívida. A história fala de aperto de dinheiro e de vergonha, com respeito.',questoes:['e3q7','e3q1','e3q8','e3q5','e3q3','e3q4','e3q2','e3q6','e3q9','e3q10'],resumo:'Juros compostos, que foi o assunto que mais caiu em 2023, juros simples, porcentagem e cartão. Jussara paga o mínimo todo mês, e a dívida cresce.',
redacao:{tema:'Crédito fácil e endividamento: a responsabilidade é só de quem assina?',apoio:['O Código de Defesa do Consumidor fala em crédito responsável e proíbe esconder os riscos.','Juro composto é difícil de perceber sem fazer a conta.','Pense em quem oferece, em quem pede e em quem ensina. Defenda um ponto de vista.']},
mudou:m=>[{conta:'Falei com Jussara pelos números. Ela disse que foi a primeira vez que a dívida ficou do tamanho certo.',historia:'Perguntei a Jussara como tudo começou. Ela respondeu, e a conta veio depois.',silencio:'Deixei Jussara falar quando quisesse. Levou doze minutos. Valeram.'}[m.fala3],
 m.composto==='ok'?'Jussara sabe por que o mínimo não resolve.':'Jussara ainda acha que a dívida cresce sempre o mesmo tanto por mês.'].filter(Boolean),
fontes:[
{caso:'O rotativo de Jussara',rot:'oficial',txt:'Resolução 4.549/2017, sobre a fatura do cartão. Jussara e os valores são inventados.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o&numero=4549'},
{caso:'O teto dos juros do cartão',rot:'oficial',txt:'Lei 14.690/2023, art. 28.',link:'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14690.htm'},
{caso:'O cartaz de Naíra',rot:'oficial',txt:'Código de Defesa do Consumidor, arts. 54-A a 54-G, sobre crédito responsável.',link:'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm'},
{caso:'O fogão que subiu para descer',rot:'comum',txt:'Preço aumentado antes da promoção. A loja é inventada.'}],
cenas:[
async j=>{
 if(await j.aviso('Este expediente fala de dívida e de vergonha por causa de dinheiro. Ninguém é humilhado. Se hoje não for um bom dia para isso, vá direto para as questões.'))return j.direto();
 await j.lugar('agencia','manha','08:20',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',11,17.2,180);j.poe('jussara',14,22.12,0,{senta:1});j.poe('naira',12.6,13.4,-30);
 await j.titulo('Expediente 3','O que cabe no bolso','Algumas semanas depois. Oito e vinte da manhã.');
 await j.narra('Uma mulher de jaleco dorme sentada no banco da praça, com a bolsa presa entre os pés. A agência só abre às dez.');
 await j.fala('naira','É a Jussara, do hospital. Saiu do plantão e veio direto. Já é a terceira vez que ela chega cedo e vai embora antes de abrir.');
 await j.explora('Veja se Jussara precisa de alguma coisa',[
  {id:'jus',npc:'jussara',rot:'Jussara',faz:async()=>{
   await j.fala('jussara','Desculpe. Eu estava só descansando os olhos.');
   await j.narra('Uma folha caiu da bolsa. É uma fatura, com uma frase escrita no verso. Ela vê que você viu.');
   await j.fala('jussara','Pode ler. Escrevi às quatro da manhã, para ver se eu entendia.');
   await j.q('e3q7',{ok:async()=>{await j.fala('jussara','É. “Embora” eu pague, ela cresce. Escrito assim, parece mentira.');},x:async()=>{await j.fala('jussara','Não. Eu não paguei para isso acontecer. Aconteceu apesar de eu pagar.');}});
   await j.fala('jussara','Eu entro às dez, prometo. Hoje eu entro.');
   j.pista('A frase de Jussara','Pagou o mínimo todos os meses, mas a dívida cresceu.');}},
  {id:'nai',npc:'naira',rot:'Naíra',livre:1,faz:async()=>{await j.fala('naira','Ela aplicou a vacina na cidade inteira. Todo mundo deve um favor a ela, e ela acha que deve ao mundo.');j.ef({conf:2});}}]);
},
async j=>{
 await j.lugar('agencia','manha','10:05',{seco:true});equipe(j);fila(j,'cl2','cl3');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('jussara',11,16.6,180);j.painel('---','aguarde');
 await j.titulo('10:05','A senha dela','Atendimento principal');
 j.chama('004','Mesa 1');await j.narra('[b]Senha 004, mesa 1.[/b] Ela demora a se levantar, mas se levanta.');
 await j.anda('jussara',4,8.7);j.poe('jussara',2.6,8.25,180,{senta:1});
 await j.narra('Ela põe sobre a mesa seis faturas, em ordem, presas com um grampo de cabelo. E não diz nada.');
 await j.humana('jussara','As pessoas da fila estão a poucos metros. Jussara olha para o grampo, e não para você.','Como você começa?',[
  {t:'Baixar a voz, virar a tela para ela e começar pelos números.',m:'conta',d:'Comecei a conversa com Jussara pelos números, em voz baixa.',ef:{conf:3},faz:async()=>{await j.fala('jussara','Número eu aguento. Obrigada por não fazer cara.');}},
  {t:'Perguntar como tudo começou.',m:'historia',d:'Perguntei a Jussara como a dívida começou.',ef:{conf:3,ener:-2},faz:async()=>{await j.fala('jussara','Com o remédio da minha mãe. Depois foi o aluguel. Depois foi a própria dívida.');}},
  {t:'Oferecer água e esperar que ela fale.',m:'silencio',d:'Ofereci água a Jussara e esperei.',ef:{conf:3,rst:-1},faz:async()=>{await j.narra('Ela bebe metade do copo. O painel chama outra senha, em outra mesa. Você não olha para ele.');await j.fala('jussara','Eu cuido do dinheiro do setor inteiro, sabia? Do meu, não consegui.');}}],'fala3');
 await j.fala('jussara','O que eu não entendo é isto. Eu pago todo mês. Como é que ela cresce?');
 await j.narra('Você pega uma folha amarela e inventa um exemplo com números redondos.');
 await j.q('e3q1',{ok:async()=>{await j.fala('jussara','Então o juro também tem juro. Ele engorda comendo ele mesmo.');await j.narra('Ela sublinha o 2.662 com força. Não está triste. Está com raiva, e raiva move.');},A:async()=>{await j.fala('jussara','Duzentos por mês, sempre. Mas a minha não cresce sempre igual. Cresce cada vez mais.');},x:async()=>{await j.narra('Ela refaz a conta no canto da folha e chega a outro número. Por educação, não comenta.');}},{marca:'composto',dOk:'Expliquei juros compostos a Jussara com números redondos.'});
 await j.fala('jussara','E esse resto que não pago, posso ir levando assim?');
 await j.q('e3q8',{ok:async()=>{await j.fala('jussara','Então tem um lugar melhor para esse resto. Ninguém nunca me disse “parcelar” como coisa boa.');},x:async()=>{await j.fala('jussara','Certo. Foi mais ou menos o que me disseram por telefone.');await j.narra('Por telefone, tinham dito errado também.');}},{marca:'rotativo'});
 j.pista('O plano','Tirar a dívida do rotativo. Comparar o custo total antes de assinar.');
},
async j=>{
 await j.lugar('agencia','manha','11:10',{seco:true});equipe(j);fila(j,'cl1');
 j.poe('eu',4.4,9,120);j.poe('jussara',6,8.25,180,{senta:1});j.poe('teodora',18.4,14.55,180,{senta:1});j.painel('016','Mesa 2');
 await j.titulo('11:10','O envelope','Rubens entra na conversa');
 await j.explora('Fale com Jussara e com Rubens',[
  {id:'jus',npc:'jussara',rot:'Jussara',faz:async()=>{
   await j.fala('jussara','Tenho uma reserva. Pouca. Guardo num envelope, para emergência.');
   await j.narra('Ela sabe o total e sabe quantas cédulas são. O envelope está em casa, dentro de um pote de arroz.');
   await j.q('e3q5',{ok:async()=>{await j.fala('jussara','Sete. É isso! Você descobriu sem abrir o pote.');},x:async()=>{await j.fala('jussara','Não fecha. Contei ontem, duas vezes.');}});
   await j.fala('rubens','Não use a reserva inteira. Dívida se paga com plano. Sem reserva, qualquer pneu furado vira cartão de novo.');}},
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Tem uma conta dela que vence daqui a dois meses, e o credor aceita receber hoje, com desconto.');
   await j.fala('rubens','Na padaria, eu fazia essa conta ao contrário e achava que estava ganhando. Faça comigo.');
   await j.q('e3q3',{ok:async()=>{await j.fala('rubens','Dois mil. Para a frente multiplica, para trás divide. Se eu soubesse disso aos trinta, ainda vendia pão.');},B:async()=>{await j.fala('rubens','Foi essa. Exatamente essa a conta que eu fazia.');await j.narra('Ele ri, mas demora um pouco a começar.');},x:async()=>{await j.fala('rubens','Confira indo para a frente. Se não voltar ao valor da conta, tem erro no caminho.');}});}},
  {id:'teo',npc:'teodora',rot:'Teodora',livre:1,faz:async()=>{await j.fala('teodora','Vim só ler. Aqui tem ar mais fresco que a biblioteca. E personagens melhores.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','12:30',{seco:true});equipe(j);
 j.poe('anselmo',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.poe('jussara',8.4,2.7,90,{senta:1});j.painel('---','volta às 13h');
 await j.titulo('12:30','O empréstimo da vizinha','Anselmo dividiu o almoço');
 await j.narra('Anselmo descobriu que Jussara não come desde o plantão. Ele parte o bolo de rolo em três pedaços, e o maior não é o dele.');
 await j.fala('jussara','A dona Lia, minha vizinha, me emprestou três mil. Já devolvi. Ela falou “juros de amiga”.');
 await j.fala('anselmo','Juro de amiga também é número. Quanto deu por mês?');
 await j.q('e3q4',{ok:async()=>{await j.fala('anselmo','Três por cento. E simples, que não morde o próprio rabo.');await j.fala('jussara','Dona Lia nunca me fez sentir pequena. Isso também devia entrar na conta.');},A:async()=>{await j.fala('anselmo','Quinze foi tudo junto. Eu perguntei por mês. Banco vive de “por mês”.');},x:async()=>{await j.fala('anselmo','Vá com calma. Ache primeiro o juro de um mês, em reais.');}});
 await j.fala('anselmo','Emprestei muito dinheiro neste balcão. Aprendi a olhar para a pessoa depois do “sim”. Se ela respira, o crédito é bom. Se ela prende o ar, falta explicar.');
 j.pista('Conselho de Anselmo','Olhe para a pessoa depois do “sim”. Se ela prende o ar, falta explicar alguma coisa.');
},
async j=>{
 await j.lugar('agencia','tarde','14:15',{seco:true});equipe(j);fila(j,'cl3','cl2');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('cl1',2.6,8.25,180,{senta:1});j.painel('029','Mesa 1');
 await j.titulo('14:15','O cartaz da loja','Atendimento menor');
 await j.fala('cl1','Fotografei na loja de móveis. “Cinco por cento ao mês, sessenta ao ano.” Está certo isso?');
 await j.q('e3q2',{ok:async()=>{await j.fala('cl1','Quase oitenta? Mas eles escreveram sessenta!');await j.narra('Você explica que a conta só dá 60% em juros simples. Ela tira outra foto, desta vez da sua folha.');},A:async()=>{await j.fala('cl1','Então está certo. Vou lá assinar.');await j.narra('Rubens pigarreia na mesa ao lado. Uma, duas vezes. “Posso ver essa conta?”');},x:async()=>{await j.fala('cl1','Não entendi. Mas não era sessenta?');}},{marca:'cartaz'});
 await j.fala('cl1','E tem o fogão. Quatrocentos e oitenta na quinta. Sexta subiu, e no sábado veio um “desconto de 20%”.');
 await j.q('e3q6',{ok:async()=>{await j.fala('cl1','O mesmo preço! Fizeram festa para me devolver o que era meu.');},x:async()=>{await j.fala('cl1','Deixe eu ver na foto. Não, o preço de sábado era outro.');}});
 await j.explora('Naíra acena da mesa 3',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','A Jussara me encaminhou isto. Comprou um relógio num site de fora, devolveu, e responderam em inglês.');
   await j.fala('naira','Quarenta dólares fazem diferença para ela. O que é para fazer se o dinheiro não aparecer?');
   await j.q('e3q9',{ok:async()=>{await j.fala('naira','Primeiro a emissora do cartão. Vou mandar para ela com a data marcada.');},x:async()=>{await j.fala('naira','Tem um “before” ali no fim que me deixou na dúvida.');}});}},
  {id:'dal',npc:'dalva',rot:'Dalva',livre:1,faz:async()=>{await j.fala('dalva','Você ficou quarenta minutos com a Jussara. A meta por atendimento é quinze.');await j.fala('dalva','Eu precisava dizer. Agora já disse. Continue como estava.');j.ef({cfm:2});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','16:00',{seco:true});equipe(j);
 j.poe('eu',8,8.8,150);j.poe('jussara',2.6,8.25,180,{senta:1});j.poe('dalva',10.8,9.4,-60);j.painel('044','Mesa 3');
 await j.titulo('16:00','Cinco frases','Um cartaz de crédito que não minta');
 await j.fala('dalva','Pediram um cartaz de empréstimo. Naíra rascunhou. Uma presta, quatro dão processo.');
 await j.fala('naira','Eu copiei o jeito das propagandas da rua!');
 await j.fala('dalva','Eu sei. Esse é o problema.');
 await j.q('e3q10',{ok:async()=>{await j.fala('dalva','Essa. Não vende sozinha, mas também não envergonha ninguém.');},A:async()=>{await j.fala('dalva','“Sem consulta” é a primeira coisa que a lei proíbe. Risque.');},x:async()=>{await j.fala('dalva','Leia de novo, pensando na Jussara do outro lado do cartaz.');}},{marca:'folheto'});
 await j.explora('Jussara vai assinar o novo plano',[
  {id:'jus',npc:'jussara',rot:'Jussara',faz:async()=>{
   await j.narra('Rubens deixou a proposta impressa. A dívida do cartão vira parcelas fixas, com começo e fim. O [[custo efetivo total]] está na primeira linha.');
   await j.fala('jussara','Posso levar para casa e ler hoje à noite?');
   await j.narra('Pode, claro. A oferta precisa valer por pelo menos dois dias. Você anota até quando ela vale.');
   j.pista('Tempo para decidir','A oferta de crédito deve valer por, no mínimo, dois dias. Código de Defesa do Consumidor, art. 54-B, II.');
   await j.narra('Ela lê o total, o número de parcelas, a data da última. E respira.');j.ef({conf:4,cfm:3});}},
  ...j.livres()]);
},
async j=>{
 const ok=j.m('composto')==='ok'||j.m('rotativo')==='ok';
 await j.lugar('agencia','fim','17:35',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('jussara',14,22.12,0,{senta:1});j.poe('rubens',9,20.6,40);j.poe('dalva',3.4,.95,0,{senta:1});
 await j.titulo('17:35','O mesmo banco','A praça está vazia e fresca');
 await j.explora('Jussara voltou ao banco da praça',[
  {id:'jus',npc:'jussara',rot:'Jussara',faz:async()=>{
   await j.fala('jussara',ok?'Fiz a conta na folha amarela, mais uma vez, sozinha. Deu igual.':'Ainda não entendi tudo. Mas agora sei o que perguntar.');
   await j.fala('jussara','São vinte e quatro parcelas. Parece muito. Antes, era para sempre.');
   await j.narra('Ela tira o grampo das faturas e o põe de volta no cabelo.');j.ef({conf:4,ener:5});}},
  {id:'rub',npc:'rubens',rot:'Rubens',livre:1,faz:async()=>{await j.fala('rubens','Ninguém fez isso por mim, na época da padaria. Sentaram, carimbaram e desejaram boa sorte.');await j.narra('Ele olha para o prédio. As luzes da mesa dele ainda estão acesas.');j.pista('Rubens e a padaria','Quebrou por causa de uma dívida que ninguém explicou. Hoje fica até tarde quase todo dia.');}}]);
 await j.narra('Pela janela, Dalva põe o cartaz novo no quadro. Ele cobre um canto do quadro de metas. Ela não o muda de lugar.');
 j.fim(ok?'A dívida de Jussara ganhou uma data para acabar.':'Jussara levou a proposta para ler com calma. Ela volta com perguntas.');
}]};
})();
