/* Expediente 12: Última senha, e os quatro finais. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('ivo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
/* Peso das escolhas humanas no final: [Confiança, Conformidade, Resultado]. A nota das questões não entra. */
const PESOS={1:{rubens:{cafe:[1,0,0],pergunta:[1,0,0],nada:[0,0,1]},carta:{conta:[0,2,0],otavio:[1,0,0],calei:[0,-2,0]}},
2:{ensino:{eu:[1,0,1],naira:[1,0,-1],mutirao:[1,0,0]}},3:{fala3:{conta:[0,0,1],historia:[1,0,0],silencio:[1,0,-1]}},4:{casa:{direto:[0,1,-1],numeros:[1,1,0],menor:[0,0,1]}},
5:{turno:{cobri:[0,0,2],dalva:[0,1,-1],dividi:[1,0,1]}},6:{irmao:{ela:[2,0,0],escrita:[1,0,0],guardou:[0,1,0]}},7:{apoio:{assinou:[0,2,0],dalva:[1,1,0],deixou:[0,-3,2]}},
8:{despedida:{porta:[2,0,-1],almoco:[1,0,0],senha:[0,0,2]}},9:{radio:{naosei:[1,2,0],chute:[-1,-2,1],teodora:[2,0,0]}},10:{desculpa:{pedi:[3,0,-1],explica:[-3,0,2],escrito:[0,2,0]}},
11:{culpa:{nome:[-2,1,0],equipe:[2,-2,0],ele:[1,1,0]}},12:{pasta:{numeros:[0,0,2],historias:[2,0,-1],erros:[1,2,0]}}};
const soma=M=>{const s=[0,0,0];for(const n in PESOS)for(const k in PESOS[n]){const v=PESOS[n][k][(M[n]||{})[k]];if(v)v.forEach((x,i)=>s[i]+=x);}return s;};
const qualFinal=M=>{const [c,f,r]=soma(M);return f<=-3?'recomeco':r>=4&&c<=3?'meta':c>=7&&f>=1?'porta':'pequena';};
window.FINAIS={
porta:{nome:'Porta aberta',txt:'A agência fica. Não por pena, nem por número. A cidade mostrou que precisa dela, e ela mostrou que merece a cidade.'},
meta:{nome:'Meta batida, casa vazia',txt:'Os números subiram, e as pessoas foram embora. A direção fechou a agência em março, com o melhor resultado em dez anos no quadro.'},
pequena:{nome:'Pequena e inteira',txt:'A agência vira um posto menor: duas mesas, um caixa e a mesma porta. Quem precisava dela continua sabendo o caminho.'},
recomeco:{nome:'Recomeço',txt:'Houve apuração, e você contou a verdade. Custou caro. Mas a próxima coisa que você construir vai ficar em pé.'}};
window.FINAL_TESTE={PESOS,qualFinal,soma};
EXPEDIENTES[12]={n:12,nome:'Última senha',aviso:'ameaça de fechamento da agência e despedidas.',questoes:['e12q1','e12q7','e12q2','e12q3','e12q8','e12q5','e12q6','e12q9','e12q4','e12q10'],resumo:'Experiência do cliente, qualidade, marketing digital e ASG. A direção chega com uma pasta, e o ano inteiro volta para falar.',
redacao:{tema:'Qual é o papel de um banco em uma cidade pequena?',apoio:['Lucro, serviço público e desenvolvimento local podem andar juntos?','O que muda para um idoso quando a única agência fecha?','Compare o atendimento presencial com o digital, sem demonizar nenhum dos dois.']},
mudou:m=>[{ficar:'Você ficou. A mesa 1 continua com a cadeira que range. É normal.',mudar:'Você pediu transferência. Levou a caneca sem dono, que agora é de alguém.',outro:'Você saiu do banco para seguir outro caminho. Deixou o bloco amarelo na gaveta para quem vier.'}[m.rumo]].filter(Boolean),
fontes:[
{caso:'A avaliação da agência',rot:'comum',txt:'História inventada. O fechamento de agências acontece, mas nenhum caso real foi usado.'},
{caso:'A campanha da regional',rot:'oficial',txt:'Código de Defesa do Consumidor, arts. 37 e 54-B.',link:'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm'},
{caso:'O financiamento perto do rio',rot:'oficial',txt:'Resolução CMN 4.945/2021, sobre responsabilidade social, ambiental e climática.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4945'}],
cenas:[
async j=>{
 if(await j.aviso('Este expediente fala do possível fechamento da agência e de despedidas. Se preferir, vá direto para as questões.'))return j.direto();
 await j.lugar('agencia','manha','08:30',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',4.6,3.4,-140);j.poe('dalva',2.6,3.4,140);
 await j.titulo('Expediente 12','Última senha','Dezembro. Oito e meia, como no primeiro dia');
 await j.narra('Dalva forrou a parede da sala com papel pardo. No meio, em letra grande, está escrito DAMIÃO. Uma linha sai do nome e dá a volta no mapa da cidade.');
 await j.fala('dalva','Lauro chega às dez. Ele vai trazer uma planilha. Eu quero mostrar uma pessoa. Está vendo? Primeira conversa na praça, senha, proposta, e a sua ligação um mês depois. Que nome se dá a isto?');
 await j.q('e12q1',{ok:async()=>{await j.fala('dalva','Jornada. Bonito. Eu chamava de “tudo o que ele passou com a gente”.');},x:async()=>{await j.fala('dalva','Não. Olhe os passos. São os dele, e não os nossos.');}},{marca:'jornada'});
 await j.explora('Naíra está com o celular na mão',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','A cidade descobriu. Tem foto da agência em todo canto, com #PortaAberta. Até do bebedouro. Dalva perguntou para que serve esse jogo da velha.');
   await j.q('e12q7',{ok:async()=>{await j.fala('naira','Cento e doze fotos até agora. Uma é do seu cotovelo.');},x:async()=>{await j.fala('naira','Não é isso, não. Toca na palavra e vê o que aparece.');}});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','Meu irmão vem hoje. Vem ver onde eu trabalho. Avisei que não tem nada para ver. Ele disse que tem.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:00',{seco:true});equipe(j);fila(j,'cl1','cl3');
 j.poe('eu',4.4,9.2,120);j.poe('dalva',3,8.6,90);j.poe('lauro',11,16.6,180);j.painel('001','Mesa 1');
 await j.titulo('10:00','Uma pessoa, uma pasta','Lauro pega senha');
 await j.narra('Ele entra, vai ao totem e espera ser chamado. Fica sentado por onze minutos, entre uma moça com bebê e um homem que dorme. Anota tudo.');
 await j.anda('lauro',6,9.9);j.vira('lauro','eu');
 await j.fala('lauro','Bom dia. A mesa 2 está vazia. Ontem ficou vazia por três horas. Está nos dados.');
 await j.fala('rubens','Ontem choveu. Não dá para pôr hora vazia no estoque.');
 await j.q('e12q2',{ok:async()=>{await j.fala('lauro','Perecibilidade. Então o problema não é a mesa, é o horário. Interessante. Isso não está nos dados.');},x:async()=>{await j.fala('rubens','É que a hora passou, doutor. Como peixe fora da geladeira.');}});
 await j.fala('lauro','Também tenho a pesquisa. Uma frase se repete: “cumprem o que prometem”. O que isso mede?');
 await j.q('e12q3',{ok:async()=>{await j.fala('lauro','Confiabilidade. A nota de vocês nesse item é a maior da regional. A de velocidade é a segunda pior.');await j.fala('dalva','Uma coisa explica a outra.');},x:async()=>{await j.fala('lauro','Meu manual dá outro nome. Mas a frase é boa.');}},{marca:'servqual'});
 j.pista('A pasta de Lauro','Maior nota em cumprir o que promete. Segunda pior em velocidade. Três horas de mesa vazia.');
},
async j=>{
 await j.lugar('agencia','manha','11:20',{seco:true});equipe(j);fila(j,'cl2');
 j.poe('eu',7.8,8.9,150);j.poe('lauro',11.8,9.4,-90);j.painel('014','Mesa 2');
 await j.titulo('11:20','O que se financia','Lauro escuta de longe');
 await j.explora('Rubens e Cema precisam de você',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Uma empresa quer dinheiro para um galpão na beira do rio. O pedido é bom. O rio também é. O formulário tem três perguntas: ambiente, gente e o terceiro, que ninguém sabe explicar.');
   await j.q('e12q8',{ok:async()=>{await j.fala('rubens','Quem manda e como presta contas. Vou pedir isso por escrito, e a licença do rio também. Se vier tudo, a conversa continua.');},x:async()=>{await j.fala('rubens','Esse já está nas duas primeiras. Falta a letra que fala de quem dirige.');}});}},
  {id:'cem',npc:'cema',rot:'Cema',faz:async()=>{
   await j.fala('cema','Chegou a campanha da regional para postar hoje. “Dinheiro na mão por só R$ 99 ao mês!” Procurei o resto. Não tem resto.');
   await j.q('e12q5',{ok:async()=>{await j.fala('cema','Omissão. Vou devolver com três perguntas: quantas parcelas, qual juro, qual total.');await j.narra('Lauro está ouvindo. A campanha, você percebe tarde, é dele.');},x:async()=>{await j.fala('cema','O que está escrito é verdade. O problema é o que não está.');}},{marca:'campanha',dOk:'Não publiquei a campanha que escondia o custo.'});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','12:50',{seco:true});equipe(j);
 j.poe('naira',8.4,2.7,90,{senta:1});j.poe('lauro',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.painel('---','volta às 13h');
 await j.titulo('12:50','Quatro mil olhos','Lauro toma café na caneca sem dono');
 await j.fala('naira','Fiz um anúncio que diz tudo: taxa, total, prazo. Me disseram que ninguém ia clicar.');
 await j.fala('lauro','E clicaram?');
 await j.q('e12q6',{ok:async()=>{await j.fala('lauro','Cinco por cento de quem clicou. Com o custo todo na tela. Vou querer o arquivo.');},A:async()=>{await j.fala('naira','Esse é das visualizações. Ele perguntou de quem clicou.');},x:async()=>{await j.fala('naira','Espera. Dez contas, duzentos cliques. Refaz comigo.');}},{marca:'conversao'});
 await j.fala('naira','E os avisos do aplicativo saem diferentes para cada grupo. O do pessoal da feira vai no domingo à noite. Fui eu que sugeri, porque eles me contaram.');
 await j.q('e12q9',{ok:async()=>{await j.fala('lauro','Quantos anos você tem?');await j.fala('naira','Dezenove. E dá para desligar o aviso, eu fiz questão.');},x:async()=>{await j.fala('naira','É dividir em grupos e falar com cada um do jeito dele. Só que pela tela.');}});
 await j.narra('Lauro lava a caneca, seca e a põe no lugar certo. Ninguém tinha dito a ele qual era o lugar.');
},
async j=>{
 await j.lugar('agencia','tarde','14:20',{seco:true});equipe(j);j.tira('dalva');
 j.poe('eu',16.4,9.6,0);j.poe('teodora',14.6,11.65,180,{senta:1});j.poe('otavio',16.5,11.65,180,{senta:1});j.poe('celeste',18.4,11.65,180,{senta:1});j.poe('dalva',14.4,9.4,40);j.painel('---','aguarde');
 await j.titulo('14:20','A carta da cidade','O clube de leitura mudou de assunto');
 await j.fala('teodora','Vamos entregar uma carta. Todo mundo opinou, então ficou com nove páginas. Cortei para uma. Falta conferir duas coisas.');
 await j.fala('otavio','Eu pus que banco que só pensa em dinheiro é banquinho de duas pernas. Cai. Ela disse que isso tem nome.');
 await j.q('e12q4',{ok:async()=>{await j.fala('otavio','Três pernas. Eu sabia. Fiz banco a vida inteira.');},x:async()=>{await j.fala('otavio','Não. São três, e uma delas é a natureza. Madeira, eu entendo.');}});
 await j.fala('teodora','E a última frase. É a que ele vai lembrar. Não pode ter nada torto.');
 await j.q('e12q10',{ok:async()=>{await j.fala('teodora','“Agora, precisam ouvi-los.” Pronto. Assine aqui embaixo, dona Celeste. Com o nome inteiro.');},x:async()=>{await j.fala('teodora','Uma carta inteira certa, e o tropeço na porta. Tente de novo.');}},{marca:'carta12'});
 await j.fala('dalva','A minha parte é a pasta da agência. Doze meses em dez folhas. Lauro só vai ler a primeira com atenção. O que vai nela?');
 await j.humana('dalva','Tudo o que está na pasta é verdade. Mas a primeira folha escolhe o que ele vai procurar nas outras.','O que abre a pasta?',[
  {t:'Os resultados: o que cresceu, quanto e em quanto tempo.',m:'numeros',d:'Abri a pasta da agência com os resultados.',ef:{rst:5},faz:async()=>{await j.narra('Dalva alisa a folha. “Ele vai gostar desta”, diz. Não parece contente.');}},
  {t:'As pessoas: Damião, Jussara, Celeste, com autorização delas.',m:'historias',d:'Abri a pasta com as histórias de quem a agência atendeu, com autorização.',ef:{conf:5,rst:-2},faz:async()=>{await j.fala('celeste','Pode pôr o meu nome. E pode pôr que eu caí no golpe. É assim que os outros não caem.');}},
  {t:'Os erros do ano e o que mudou depois de cada um.',m:'erros',d:'Abri a pasta com os erros do ano e o que mudou depois deles.',ef:{cfm:5,conf:2},faz:async()=>{await j.fala('dalva','A carta na impressora. A lista. A tomada. Caio.');await j.narra('Ela lê em voz alta até o fim. Depois põe a folha por cima de todas.');}}],'pasta');
},
async j=>{
 const M=j.marcas(),fim=qualFinal(M),a=(n,k)=>(M[n]||{})[k];
 await j.lugar('agencia','tarde','15:50',{seco:true});equipe(j);j.tira('rubens');
 j.poe('eu',4.4,9.6,100);j.poe('lauro',7.4,9.4,-90);j.poe('dalva',3,8.6,90);j.poe('rubens',9.3,9.6,-90);
 j.poe('jussara',8.5,10.6,-140);j.poe('damiao',9.9,10.7,-130);
 const vaz=fim==='meta';if(!vaz){j.poe('celia',11,10.3,-115);j.poe('anselmo',10.7,9.1,-90);j.poe('otavio',6.6,10.8,170);}
 j.painel('046','aguarde');
 await j.titulo('15:50','Quem veio falar',vaz?'Veio pouca gente':'Não cabe mais ninguém');
 if(vaz){await j.narra('Dalva esperava trinta pessoas. Vieram duas. As outras mandaram dizer que mudaram de banco, sem briga. Só foram.');}
 else await j.narra('Ninguém combinou, mas ninguém pegou senha. Ficam em volta de Lauro, meio sem jeito, como em festa de criança.');
 await j.fala('jussara','Faltam quatro parcelas. Eu sei a data da última de cor. '+(a(3,'fala3')==='historia'?'Aqui me perguntaram como tinha começado. Ninguém pergunta.':a(3,'fala3')==='silencio'?'No dia em que eu vim, me deram água e esperaram.':'Aqui me mostraram a conta em voz baixa. A voz baixa foi importante.'));
 await j.fala('damiao','A barraca da minha filha empatou em novembro. Agora vai. '+(a(9,'radio')==='chute'?'Só o feijão é que não foi o que disseram na rádio.':'E eu li o contrato inteiro antes de assinar. Em voz alta.'));
 if(!vaz){await j.fala('otavio','Eu entrei aqui em janeiro para brigar. Desisti da briga e fiquei com a cadeira. É só isso.');}
 await j.fala('rubens',({cobri:'Em maio, alguém fez o meu serviço para eu dormir. Eu nunca escrevi isso em relatório nenhum. Estou dizendo agora.',dalva:'Em maio, alguém contou que eu não estava bem. Fiquei com raiva. Hoje, durmo.',dividi:'Em maio, alguém dividiu comigo o que era meu. Hoje eu divido também.'})[a(5,'turno')]||'Eu já quebrei uma padaria. Sei reconhecer um lugar que está de pé.');
 await j.narra('Lauro fecha a pasta. Tira os óculos. Sem eles, parece mais cansado e mais novo.');
 if(fim==='recomeco'){
  await j.fala('lauro','Obrigado a todos. Agora preciso falar a sós com {nome}.');
  Object.keys({jussara:1,damiao:1,celia:1,anselmo:1,otavio:1,rubens:1}).forEach(x=>j.tira(x));
  await j.fala('lauro',a(7,'apoio')==='deixou'?'Em julho, uma lista de clientes saiu daqui para um celular. O registro diz que foi a aprendiz. Ela não quis me dizer quem a aconselhou.':'Encontrei coisas que não foram contadas na hora: '+[a(1,'carta')==='calei'?'uma carta esquecida':'',a(9,'radio')==='chute'?'um dado inventado no ar':'',a(11,'culpa')==='equipe'?'um relatório sem nome':''].filter(Boolean).join(', ')+'. Uma por uma, são pequenas.');
  await j.narra('Dalva não olha para você. Está dando a você o tempo de falar primeiro.');
  await j.fala('eu','Fui eu. Posso contar desde o começo.');
  await j.narra('Você conta. Demora vinte minutos. Lauro escreve pouco. No fim, vira a folha para você ler e só então pede a sua assinatura.');
  await j.fala('lauro','Vai haver apuração, e o seu nome estará nela. O da menina, não. Quanto à agência, a decisão fica para depois.');
  j.decide('Contei a Lauro tudo o que não tinha contado durante o ano.');
 }else if(fim==='porta'){
  await j.fala('lauro','Eu vim com o relatório pronto. Fechar em março. Está assinado, aqui.');
  await j.narra('Ele rasga a folha em duas, com cuidado, e procura uma lixeira. Teodora oferece a mão.');
  await j.fala('lauro','A agência fica. Vou precisar escrever outro. E desta vez alguém confere o português.');
 }else if(fim==='meta'){
  await j.fala('lauro','Os números são os melhores em dez anos. Parabéns.');
  await j.narra('Ele diz isso olhando as cadeiras vazias.');
  await j.fala('lauro','Mas metade dos clientes saiu, e a outra metade só entra pelo celular. Ninguém vai sentir falta deste prédio. A agência fecha em março.');
  await j.narra('No quadro de metas, a seta verde aponta para cima. Dalva desliga a luz do quadro.');
 }else{
  await j.fala('lauro','Não consigo manter o tamanho. Os números não deixam. Mas também não vou fechar. Isso eu consigo defender.');
  await j.fala('lauro','Um posto. Duas mesas, um caixa, a mesma porta.');
  await j.fala('dalva','A mesma porta.');
  await j.narra('Ela repete como quem confere uma soma e vê que deu certo.');
 }
 j.poeM('final',fim);
},
async j=>{
 const M=j.marcas(),fim=j.m('final')||qualFinal(M),a=(n,k)=>(M[n]||{})[k];
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('047','Mesa 1');
 j.poe('eu',10.8,18.4,0);j.poe('dalva',8.4,22.12,0,{senta:1});j.poe('naira',12.4,20,-20);j.poe('anselmo',14,22.12,0,{senta:1});j.poe('cema',15.6,20.6,-50);j.poe('rubens',9.4,20.4,40);if(fim!=='meta'){j.poe('ivo',17,22.4,-90);j.poe('teodora',6,21,60);}
 await j.titulo('17:30','Próxima senha','A praça já tem as luzes de Natal');
 await j.explora('Naíra e Dalva esperam por você',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   if(a(7,'apoio')==='deixou'&&fim==='recomeco'){await j.fala('naira','Eu não disse o seu nome. Mas passei a semana querendo que você dissesse.');await j.narra('Ela estende a mão. Aperta firme, uma vez só, como nos filmes.');}
   else if(a(7,'apoio')==='deixou')await j.fala('naira','Meu contrato acaba hoje. Não vou renovar. Quero trabalhar num lugar em que eu possa dizer não de novo.');
   else if(fim==='meta')await j.fala('naira','Passei no curso técnico, em Caruaru. Redes. Vou ser a pessoa que põe a etiqueta na tomada.');
   else await j.fala('naira','Passei no curso técnico! Redes. E Lauro perguntou se eu quero cuidar dos avisos do aplicativo, meio período. Perguntou! Não mandou.');
   j.ef({conf:2,ener:4});}},
  {id:'dal',npc:'dalva',rot:'Dalva',faz:async()=>{
   await j.fala('dalva',{porta:'Guardei o envelope do quadro de metas o ano todo. Era o aviso de fechamento. Eu achava que, se ninguém abrisse, não valia.',meta:'O envelope do quadro dizia: “aumente o resultado ou feche”. Aumentamos. Eu devia ter lido a frase até o fim.',pequena:'O envelope era o aviso de fechamento. Agora vai ser rascunho da lista de compras do posto.',recomeco:'O envelope era o aviso de fechamento. O seu caso não é o motivo, e não vou deixar ninguém dizer que é.'}[fim]);
   await j.fala('dalva','E você? Tem uma vaga em outra cidade. Tem a mesa 1, do jeito que ela ficar. E tem o mundo, que é grande.');
   await j.humana('dalva','A cadeira que range, o bloco amarelo, a caneca sem dono. Faz um ano que você entrou por aquela porta. Ninguém vai decidir isto no seu lugar.','Para onde você vai?',[
    {t:'Ficar. Seja qual for o tamanho do que ficar de pé.',m:'ficar',d:'Decidi ficar em Poço das Acácias.',ef:{conf:3},faz:async()=>{await j.fala('dalva','Então amanhã, oito e meia.');await j.narra('Ela diz isso como quem dá um presente e não quer que você perceba.');}},
    {t:'Mudar de agência e começar de novo com o que aprendeu.',m:'mudar',d:'Decidi mudar de agência.',ef:{rst:2},faz:async()=>{await j.fala('anselmo','Leve a pasta vermelha. Copie, quer dizer. A original é da casa.');}},
    {t:'Seguir outro caminho, fora do banco.',m:'outro',d:'Decidi seguir outro caminho, fora do banco.',ef:{ener:6},faz:async()=>{await j.fala('cema','Vai fazer falta. Pronto, falei. Não repito.');}}],'rumo');}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Ano que vem faço um curso de marcenaria com o Otávio. Descobri que não sou só um caixa. Sou um caixa que lixa mal.');}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.narra('Ao lado dela há um homem com o mesmo queixo. Ele aperta a sua mão e diz: “Então foi aqui”. Cema olha para a acácia por mais tempo do que a acácia merece.');}}]);
 await j.narra('Às cinco e meia, com a porta já fechada, a máquina de senhas faz um barulho sozinha e cospe um papel. É a 012. A mesma do primeiro dia.');
 await j.narra('Você guarda o papel no bolso. Alguém, amanhã, vai precisar ser chamado.');
 j.final(fim);
 j.fim('Um ano, doze expedientes, uma porta. '+FINAIS[fim].txt);
}]};
})();
