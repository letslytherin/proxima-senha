/* Expediente 11: O sistema caiu. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('ivo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[11]={n:11,nome:'O sistema caiu',questoes:['e11q2','e11q4','e11q1','e11q3','e11q6','e11q5','e11q7','e11q8','e11q10','e11q9'],resumo:'Windows, Linux, internet, intranet, navegadores e ensino a distância. A tela apaga às nove e quarenta, e a cidade continua entrando pela porta.',
redacao:{tema:'Trabalho a distância: o que se ganha e o que se perde?',apoio:['Menos tempo no trânsito, mais tempo de tela.','Nem toda casa tem internet boa, silêncio ou mesa.','Compare dois tipos de trabalho e proponha um equilíbrio.']},
mudou:m=>[{nome:'O relatório tem o nome de Ivo. Ele leu, assinou e ficou três dias sem brincar.',equipe:'O relatório diz “falha da equipe”. Lauro grifou a frase e pôs uma interrogação ao lado.',ele:'Ivo contou ele mesmo. Dalva disse que nunca tinha visto alguém ficar mais alto depois de pedir desculpas.'}[m.culpa],m.wiki==='ok'?'O manual da pane está na rede interna. Já tem onze correções, sete de Teodora, que nem trabalha aqui.':''].filter(Boolean),
fontes:[
{caso:'A compra por telefone',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 49, sobre o direito de arrependimento.',link:'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm'},
{caso:'O plano para a pane',rot:'oficial',txt:'Resolução CMN 4.893/2021, sobre segurança cibernética e resposta a incidentes.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4893'},
{caso:'A tomada e o ventilador',rot:'comum',txt:'Uma pane com causa simples. Acontece em todo lugar.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','09:40',{seco:true});equipe(j);j.poe('cl1',14.6,11.65,180,{senta:1});j.painel('---','aguarde');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('cema',7,9.4,-110);
 await j.titulo('Expediente 11','O sistema caiu','Novembro. Dia de pagamento');
 await j.narra('Primeiro para o painel. Depois, os caixas eletrônicos, um por um, com o mesmo bipe. Por fim, um silêncio que você nunca tinha ouvido ali dentro.');
 await j.fala('ivo','É só comigo?');
 await j.narra('Não é só com ele. Pela porta de vidro dá para ver a fila crescendo na calçada.');
 await j.fala('cema','Vou para a sala técnica. {nome}, fale com a fila. E não deixe essa tela aberta com o cadastro do homem.');
 await j.q('e11q2',{ok:async()=>{await j.narra('Uma tecla, uma letra, tela trancada. Você já está na porta antes de a cadeira parar de girar.');},x:async()=>{await j.fala('cema','Trancar! L de “lock”. Vai, vai.');}},{marca:'lock'});
 await j.ordem('Os primeiros dez minutos','Dalva abre a pasta vermelha: “Quando tudo parar”. As folhas estão fora de ordem.',['Avisar a equipe técnica e anotar a hora','Dizer à fila o que aconteceu, sem inventar prazo','Separar o que é urgente do que pode esperar','Atender o urgente com ficha de papel, por outro canal autorizado','Quando voltar, lançar tudo e conferir em dupla'],'“Quem escreveu isto?”, você pergunta. “Anselmo”, diz Dalva. “Em 1999. Eu só troquei a pasta.”');
},
async j=>{
 await j.lugar('agencia','manha','10:20',{seco:true});equipe(j);fila(j,'cl1','cl2','cl3');
 j.poe('cema',17.8,3.2,180);j.poe('eu',16.2,3.4,150);j.poe('naira',19.4,3.4,-150);j.painel('---','aguarde');
 await j.titulo('10:20','Sala técnica','Luzes piscando onde não deviam');
 await j.fala('naira','Sem internet, sem sistema. Mas a página de avisos do banco abriu! Como, se a internet caiu?');
 await j.q('e11q4',{ok:async()=>{await j.fala('cema','A rede de dentro está viva. Então o problema é menor do que parece. Ou mais perto.');},x:async()=>{await j.fala('cema','Essa página não precisa da internet. Ela mora aqui dentro.');}},{marca:'intranet'});
 await j.fala('cema','Vou subir o computador reserva. É Linux. Naíra, não faça essa cara.');
 await j.fala('naira','Que cara? É a minha cara. O que é isso, exatamente?');
 await j.q('e11q1',{ok:async()=>{await j.fala('naira','Então qualquer um pode olhar por dentro. Gostei dele. Vou pôr no meu.');},x:async()=>{await j.fala('cema','Não. Ele é um sistema inteiro, com pasta, usuário e tudo.');}});
 j.pista('A pane','Começou às 9h40. A rede interna funciona, e a saída para fora não. Cema acha que a causa está perto.');
},
async j=>{
 await j.lugar('agencia','manha','11:10',{seco:true});equipe(j);fila(j,'cl1','cl2','cl3');j.tira('cema');j.poe('cema',18,3.2,180);
 j.poe('eu',7.8,8.9,150);j.poe('jussara',6,8.25,180,{senta:1});j.painel('---','na ordem');
 await j.titulo('11:10','Papel, caneta e cabeça fria','A mesa 2 virou central');
 await j.fala('jussara','Meu plantão começa ao meio-dia. Só preciso saber se o meu plano de pagamento desconta hoje.');
 await j.narra('Você olha a cópia de papel que ela guarda na bolsa: desconta dia dez. Hoje é sete. Ela ri de alívio e dobra a folha nas mesmas marcas.');
 await j.explora('Rubens precisa de ajuda',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Fiz a planilha de emergência na unidade C:. Vou arrastar para este pen drive, que é o do banco, com etiqueta. Quero ter certeza de que ela não some daqui.');
   await j.q('e11q3',{ok:async()=>{await j.fala('rubens','Uma lá e uma cá. Dormirei melhor.');},B:async()=>{await j.fala('rubens','Some? Então por que ela continua aqui, me olhando?');},x:async()=>{await j.fala('rubens','Arrastei. Aconteceu outra coisa. Olhe as letras das unidades.');}});
   await j.fala('rubens','Agora a mensagem de erro. Procuro no meu celular e vem de tudo, até receita de bolo.');
   await j.q('e11q6',{ok:async()=>{await j.fala('rubens','Com aspas, sobraram quatro páginas. Uma delas manda verificar os cabos. Que falta de imaginação.');},x:async()=>{await j.fala('rubens','Continua vindo bolo.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','12:50',{seco:true});equipe(j);j.tira('cema');
 j.poe('naira',8.4,2.7,90,{senta:1});j.poe('cema',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.painel('---','na ordem');
 await j.titulo('12:50','Ninguém sabe que entrei','Na copa, com o celular de Naíra no meio da mesa');
 await j.fala('naira','Testei o portal em janela anônima, para ninguém saber que fui eu que entrei oito vezes.');
 await j.narra('Cema mastiga devagar. Olha para Naíra. Olha para você.');
 await j.q('e11q5',{ok:async()=>{await j.fala('cema','Oito vezes. Às 11h02, 11h03, 11h03 de novo… Eu vejo daqui.');await j.fala('naira','O nome é propaganda enganosa.');},x:async()=>{await j.fala('cema','Eu vi as oito. Então alguma coisa nessa resposta não fecha.');}},{marca:'anonima'});
 await j.fala('dalva','Pessoal! O curso obrigatório vence hoje. O portal do curso funciona no celular, e eu sou a única que terminou.');
 await j.fala('naira','Eu paro o vídeo, faço café, volto, pergunto no fórum e o professor responde de noite. Tem nome para isso, e cai na prova do curso.');
 await j.q('e11q7',{ok:async()=>{await j.fala('naira','Assíncrona. Parece doença, mas é liberdade.');},x:async()=>{await j.fala('dalva','Ninguém precisa estar lá na mesma hora. Pense nisso.');}});
},
async j=>{
 await j.lugar('agencia','tarde','14:10',{seco:true});equipe(j);fila(j,'cl1','cl2');
 j.poe('eu',4.6,3.4,-140);j.poe('cema',2.2,3.4,140);j.poe('rubens',6,3.4,-120);j.painel('---','na ordem');
 await j.titulo('14:10','“Vocês estão me ouvindo?”','Reunião por vídeo com a direção');
 await j.narra('Pelo celular de Dalva, a sala da direção aparece em quadradinhos. Um deles é um teto. Lauro é o que está com a câmera ligada e não sorri.');
 j.naLinha('dalva',{nome:'Reunião da direção',viva:true,seg:312});
 await j.fala('lauro','Dalva, seu microfone. Agora é o seu vídeo. Dalva, a senhora está congelada com a boca aberta.');
 await j.fala('cema','A imagem travou de vez. Quero ficar ao menos com o som, para a ata. Todos foram avisados de que está sendo gravado. Em que formato eu salvo?');
 await j.q('e11q8',{ok:async()=>{await j.fala('cema','Só som. E sem a cara do teto.');},x:async()=>{await j.fala('cema','Aí tem imagem, ou tem texto. Quero só ouvido.');}});
 await j.fala('lauro','...então ficamos assim, até a visita de dezembro.');
 j.desliga();
 await j.narra('Ninguém ouviu o começo da frase. O fim, todo mundo ouviu.');
 await j.toca('rubens',{nome:'Cliente',viva:true,txt:'Rubens atende no viva-voz e chama você com a mão.'});
 await j.voz('Contratei um serviço pela central há três dias, sem pisar aí. E me arrependi. Estou até com vergonha de pedir para cancelar.');
 await j.q('e11q10',{ok:async()=>{await j.fala('rubens','Sete dias, sem explicação e com o dinheiro de volta. Já estou cancelando.');await j.voz('Assim, fácil? Posso mandar um queijo para vocês?');await j.fala('rubens','O queijo a gente não pode aceitar. O obrigado, pode.');j.desliga();},x:async()=>{await j.fala('rubens','Pode cancelar, sim, senhor. A lei dá sete dias para quem contrata sem estar no balcão.');await j.voz('Que alívio. Muito obrigado, viu?');j.desliga();await j.fala('rubens','Ele ia aceitar ficar com o serviço, coitado.');}},{marca:'arrepende'});
},
async j=>{
 await j.lugar('agencia','tarde','15:40',{seco:true});equipe(j);j.tira('cema');
 j.poe('cema',18.2,3.2,180);j.poe('ivo',19.8,3.4,-150);j.poe('eu',16.4,3.4,150);j.painel('---','aguarde');
 await j.titulo('15:40','A tomada','Atrás do armário da sala técnica');
 await j.narra('Cema está de joelhos, com a lanterna na boca. Puxa um fio. Na ponta dele não há servidor nenhum. Há um ventilador.');
 await j.fala('ivo','Fui eu.');
 await j.narra('Ele fala tão baixo que você acha que imaginou.');
 await j.fala('ivo','Estava quente. Eu só troquei uma tomada pela outra. Às nove e meia. Eu não sabia que essa era… essa.');
 await j.narra('Cema troca os fios. Um estalo, uma luz verde, e a agência inteira volta a zumbir.');
 j.pista('A causa','Ivo desligou o equipamento de rede para ligar um ventilador. Não havia etiqueta na tomada.');
 await j.humana('ivo','Lauro quer o relatório ainda hoje. Ivo está em experiência. A tomada não tinha etiqueta, e isso não é culpa dele. O resto é.','Como o relatório vai contar o que houve?',[
  {t:'Com o nome dele e com a falta de etiqueta. Tudo o que aconteceu.',m:'nome',d:'Escrevi o nome de Ivo no relatório da pane.',ef:{cfm:3,conf:-4},faz:async()=>{await j.fala('ivo','É verdade. Está tudo certo aí.');await j.narra('Ele devolve a caneta com a tampa bem fechada.');}},
  {t:'“Falha da equipe”. Sem nome nenhum.',m:'equipe',d:'Escrevi que a pane foi falha da equipe, sem dizer de quem.',ef:{conf:4,cfm:-4},faz:async()=>{await j.fala('cema','Eu assino. Mas quem lê relatório sem nome imagina o pior nome.');}},
  {t:'Pedir que Ivo escreva a parte dele, com você ao lado.',m:'ele',d:'Pedi que Ivo contasse a parte dele no relatório.',ef:{conf:3,cfm:3,ener:-4},faz:async()=>{await j.narra('Ele apaga três começos. O quarto diz: “Eu desliguei a tomada errada.” Depois disso, o resto sai de uma vez.');}}],'culpa');
 await j.fala('naira','E a pasta vermelha de 1999? Bem que podia ter um lugar onde todo mundo corrige, e dá para ver quem mexeu.');
 await j.q('e11q9',{ok:async()=>{await j.fala('naira','Primeira página: “Tomadas que parecem comuns e não são”.');},x:async()=>{await j.fala('naira','Aí cada um fica com um pedaço. Quero um texto só, com histórico.');}},{marca:'wiki'});
},
async j=>{
 const c=j.m('culpa');
 await j.lugar('agencia','fim','18:10',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('ivo',8.4,22.12,0,{senta:1});j.poe('anselmo',14,22.12,0,{senta:1});j.poe('naira',12.6,20,-20);j.poe('dalva',3.4,.95,0,{senta:1});
 await j.titulo('18:10','Depois do silêncio','Hoje ninguém saiu às cinco');
 await j.explora('Ivo ainda não foi embora',[
  {id:'ivo',npc:'ivo',rot:'Ivo',faz:async()=>{
   if(c==='nome')await j.fala('ivo','Eu teria escrito a mesma coisa. Acho. Só queria ter sido eu.');
   else if(c==='equipe'){await j.fala('ivo','Obrigado. De verdade. Mas passei a tarde esperando alguém descobrir. Ainda estou esperando.');}
   else await j.fala('ivo','Liguei para o meu pai e contei. Ele ficou quieto e depois disse que em 1987 parou uma fábrica inteira. Eu nunca soube.');
   await j.narra('Ele tira do bolso um rolo de etiquetas. Já escreveu “NÃO DESLIGAR” em quarenta e duas.');j.ef({conf:3,ener:4});}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Usaram a pasta vermelha? A minha? Bom. Bom. Então eu trabalhei hoje.');}},
  {id:'nai',npc:'naira',rot:'Naíra',livre:1,faz:async()=>{await j.fala('naira','Mês que vem acaba o meu contrato. Hoje eu consertei uma impressora, ensinei Linux a mim mesma e quase quebrei o portal. Vou sentir falta disso.');j.pista('Falta um mês','O contrato de Naíra acaba em dezembro. A visita de Lauro também é em dezembro.');}}]);
 j.fim('A agência ficou seis horas no escuro e não parou. A pasta vermelha virou página.');
}]};
})();
