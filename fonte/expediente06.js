/* Expediente 6: Ligaram dizendo que era do banco. Só sinais e defesa, nunca o passo a passo do golpe. */
(function(){
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
EXPEDIENTES[6]={n:6,nome:'Ligaram dizendo que era do banco',aviso:'golpe contra uma pessoa idosa e o sentimento de culpa. Nada é mostrado de forma pesada.',questoes:['e6q5','e6q6','e6q1','e6q4','e6q7','e6q3','e6q2','e6q10','e6q8','e6q9'],resumo:'Segurança da informação do começo ao fim: phishing, ransomware, firewall, senhas, assinatura digital. Dona Celeste atendeu o telefone, e agora cada minuto conta.',
redacao:{tema:'Segurança digital: responsabilidade de quem usa, de quem oferece ou de todos?',apoio:['Quem cai em golpe costuma sentir vergonha e demorar a pedir ajuda.','A Resolução CMN 4.893/2021 exige dos bancos política de segurança e plano de resposta.','Pense em prevenção, educação e punição. Proponha algo possível.']},
mudou:m=>[m.ordem?'Dona Celeste sabe o que fazer primeiro: desligar e ligar ela mesma para o número do cartão.':'',
 {ela:'Cema contou ao time a história do irmão, com a voz dela. Ninguém interrompeu.',escrita:'Cema escreveu a história do irmão e deixou na copa. A folha voltou com cinco recados.',guardou:'Cema preferiu não contar ainda. Mas agora existe alguém que sabe.'}[m.irmao]].filter(Boolean),
fontes:[
{caso:'O Pix de dona Celeste',rot:'oficial',txt:'Regulamento do Pix, art. 41-B e seguintes, sobre o Mecanismo Especial de Devolução. A personagem é inventada.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=1'},
{caso:'Os nomes dos códigos maliciosos',rot:'oficial',txt:'Cartilha de Segurança para Internet, do CERT.br.',link:'https://cartilha.cert.br/'},
{caso:'O que o banco precisa ter',rot:'oficial',txt:'Resolução CMN 4.893/2021, sobre segurança cibernética.',link:'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4893'},
{caso:'O pen drive na cadeira',rot:'comum',txt:'Objeto achado que ninguém deve conectar. Acontece em qualquer lugar com fila.'}],
cenas:[
async j=>{
 if(await j.aviso('Este expediente fala de um golpe contra uma pessoa idosa e da culpa que ela sente. O jogo mostra os sinais e a defesa. Se preferir, vá direto para as questões.'))return j.direto();
 await j.lugar('agencia','manha','09:10',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',12.4,13.2,120);j.poe('cema',14.4,12.9,-80);j.poe('naira',16.2,13.4,-90);
 await j.titulo('Expediente 6','Ligaram dizendo que era do banco','Nove e dez, porta fechada');
 await j.narra('Cema faz a ronda das cadeiras toda manhã. Hoje ela parou na terceira.');
 await j.fala('cema','Pen drive. Etiqueta escrita à mão: “FOTOS”. Estava aqui desde ontem.');
 await j.fala('naira','Deve ser de alguém com saudade. A gente abre rapidinho, vê o rosto e devolve?');
 await j.q('e6q5',{ok:async()=>{await j.fala('cema','Envelope, hora, lugar e meu nome. Ninguém conecta. Se o dono vier, ele descreve.');},E:async()=>{await j.fala('cema','No computador dela, não. Nem no seu, nem no meu. Antivírus é cinto de segurança, não é licença para bater.');},x:async()=>{await j.fala('cema','Não.');await j.narra('Só isso. Ela já está com o envelope na mão.');}},{marca:'pen'});
 await j.explora('Naíra tem uma dúvida antes de abrir',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Na loja, eu instalava antivírus e pronto. Aqui vocês falam de firewall como se fosse da família.');
   await j.q('e6q6',{ok:async()=>{await j.fala('naira','Porteiro e médico. Agora eu lembro para sempre.');},x:async()=>{await j.fala('cema','Um cuida da porta, o outro examina quem entrou. Troque os dois e os dois falham.');}});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.narra('No armário de Cema há uma foto de um rapaz com o mesmo queixo que ela. Ela fecha a porta sem pressa.');j.pista('A foto no armário','Um rapaz com o mesmo queixo de Cema. Ela não falou dele.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','10:15',{seco:true});equipe(j);fila(j,'cl1','cl2');
 j.poe('eu',5.4,11.7,180);j.poe('celeste',11,16.8,180);j.painel('003','Mesa 1');
 await j.titulo('10:15','O telefone ainda ligado','Atendimento principal');
 j.naLinha('celeste',{nome:'“Rapaz do banco”',seg:1454});await j.anda('celeste',4.4,9.7);j.vira('celeste','eu');
 await j.narra('Uma senhora entra sem pegar senha, com o celular no ouvido. Fala baixo, e a mão treme.');
 await j.fala('celeste','O rapaz do banco está aqui na linha. Ele disse para eu não contar a ninguém da agência.');
 await j.voz('Dona Celeste? A senhora está falando com quem? Não desligue. É para a sua proteção.');
 await j.narra('Cema já está de pé. Ela não corre. Vem andando, o que é pior.');
 j.poe('cema',6.4,8.9,-110);
 await j.fala('cema','A senhora pode desligar. Se for do banco, ele não vai se importar.');
 await j.voz('Não escute essa mulher, dona Celeste. Se a senhora desligar, perde tudo hoje.');
 await j.fala('cema','Pressa e segredo. Pode desligar.');
 j.desliga();await j.narra('Dona Celeste desliga. O silêncio dura três segundos.');
 await j.toca('celeste',{nome:'Número desconhecido',txt:'É ele de novo. Dona Celeste olha para você.',recusa:true});
 await j.narra('O telefone toca até cansar. Ninguém atende.');
 await j.fala('celeste','Eu já fiz um Pix. Mil e novecentos. Ele disse que era para proteger o dinheiro.');
 j.pista('Os sinais','Pressa, segredo e pedido para mover dinheiro “por proteção”. Banco nenhum pede isso.');
 await j.ordem('Cada minuto conta','Dona Celeste quer fazer tudo ao mesmo tempo. O que vem primeiro?',['Desligar e não atender mais aquele número','Falar com o banco dela por um canal oficial, como o número do cartão','Contestar o Pix e pedir o Mecanismo Especial de Devolução','Registrar a ocorrência na polícia e guardar os protocolos']);
 await j.toca('celeste',{nome:'Banco de dona Celeste',disca:true,txt:'Desta vez, é ela quem liga. O número está no verso do cartão.'});
 await j.voz('Central de atendimento, bom dia.');
 await j.fala('celeste','Caí em um golpe. Fiz um Pix e quero contestar.');
 await j.voz('Contestação aberta, dona Celeste. Vamos acionar o banco que recebeu o dinheiro. Anote o protocolo, por favor.');
 j.desliga();
 await j.narra('Aqui o mecanismo serve: houve golpe. O dinheiro pode voltar todo, em parte ou não voltar, conforme o que ainda houver na conta que recebeu.');
 j.poeM('ordem',1);j.poe('celeste',2.6,8.25,180,{senta:1});j.poe('eu',2.6,6.35,0,{senta:1});
 await j.fala('celeste','Antes de ligar, mandaram uma mensagem. Eu cliquei. Tinha o nome do banco e tudo.');
 await j.q('e6q1',{ok:async()=>{await j.fala('celeste','Tem até nome. Então não fui só eu.');await j.fala('cema','Não. Não foi só a senhora.');},x:async()=>{await j.fala('cema','Esse nome é de outra coisa. O que ela recebeu finge ser alguém de confiança para tirar dados.');}},{marca:'phish',dOk:'Ajudei dona Celeste a dar nome ao golpe e a agir depressa.'});
},
async j=>{
 await j.lugar('agencia','manha','11:20',{seco:true});equipe(j);fila(j,'cl3');
 j.poe('eu',4.4,9.2,120);j.poe('celeste',9.4,8.25,180,{senta:1});j.poe('teodora',18.4,14.55,180,{senta:1});j.painel('017','Mesa 3');
 await j.titulo('11:20','Trocar as fechaduras','Naíra cuida do celular dela');
 await j.fala('celeste','Que vergonha. Fui diretora de escola trinta anos. Eu dizia aos meninos para não acreditar em qualquer um.');
 await j.explora('Ajude Naíra e dona Celeste',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Senha nova, digitada por ela, num aparelho limpo. Agora quero pôr uma segunda tranca no e-mail.');
   await j.q('e6q4',{ok:async()=>{await j.fala('naira','O que ela sabe e o que ela tem. Pronto, tranca dupla.');},x:async()=>{await j.fala('naira','Aí continua sendo uma chave só. Quem roubar uma entra.');}},{marca:'duas'});}},
  {id:'cel',npc:'celeste',rot:'Dona Celeste',faz:async()=>{
   await j.fala('celeste','Mas eu conferi! Tinha “https” e o cadeadinho. Meu neto ensinou.');
   await j.q('e6q7',{ok:async()=>{await j.fala('celeste','O cadeado cuida da estrada, e não de quem mora no fim. Vou explicar isso ao meu neto. Com gosto.');},B:async()=>{await j.fala('celeste','Então por que me roubaram?');await j.narra('Você não tem resposta. Porque a resposta estava errada.');},x:async()=>{await j.narra('Ela assente, sem se convencer. Diretora de escola conhece resposta chutada.');}},{marca:'cadeado'});}},
  {id:'teo',npc:'teodora',rot:'Teodora',livre:1,faz:async()=>{await j.fala('teodora','Escrevi programas por trinta anos e quase caí num desses no mês passado. Diga isso a ela. Ou melhor, eu mesma digo.');j.ef({conf:3});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','12:40',{seco:true});equipe(j);
 j.poe('cema',10.4,2.7,-90,{senta:1});j.poe('eu',9.4,4,180);j.poe('naira',8.4,2.7,90,{senta:1});j.painel('---','volta às 13h');
 await j.titulo('12:40','Bichos de computador','Na copa, com café frio');
 await j.fala('naira','Na loja apareceu um computador que guardava tudo o que a pessoa digitava. O dono jurava que era fantasma.');
 await j.q('e6q3',{ok:async()=>{await j.fala('naira','Fantasma que anota senha. Formatei com sal grosso do lado, por garantia.');},x:async()=>{await j.fala('cema','Esse faz outra coisa. Traduza o nome: “key” é tecla.');}});
 await j.fala('cema','Tem pior. Uma loja aqui da região ligou o computador e só achou uma tela pedindo dinheiro.');
 await j.q('e6q2',{ok:async()=>{await j.fala('cema','A loja tinha cópia num disco guardado na casa da dona. Voltou a funcionar em dois dias.');},C:async()=>{await j.fala('cema','Pagar não garante nada. Você paga a quem já provou que não tem palavra.');},x:async()=>{await j.fala('cema','Não é esse. Pense em resgate, e em quem não precisa pagar porque tem outra cópia.');}},{marca:'ransom'});
 await j.narra('Cema mexe o café frio. A colher bate na caneca mais vezes do que precisa.');
 await j.fala('cema','Meu irmão perdeu o que tinha guardado. Uma ligação como a de hoje. Eu já trabalhava com isso, e ele não me contou.');
 await j.fala('cema','Ele me contou oito meses depois. Disse que teve medo da minha cara.');
 j.pista('O irmão de Cema','Caiu em um golpe e levou oito meses para contar. Teve medo da reação dela.');
},
async j=>{
 await j.lugar('agencia','tarde','14:10',{seco:true});equipe(j);fila(j,'cl1','cl2','cl3');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('celeste',18.4,14.55,180,{senta:1});j.painel('031','Caixa 1');
 await j.titulo('14:10','Mais uma isca','Atendimento menor');
 await j.narra('Chega um e-mail à caixa da agência. Em inglês, com pressa e com um botão azul.');
 await j.fala('naira','Esse não é como o do painel de senhas. Tem alguma coisa torta nele. Onde é que está o pior?');
 await j.q('e6q10',{ok:async()=>{await j.fala('naira','“Não conte à equipe de tecnologia.” Igual ao moço do telefone. Mudou só a língua.');await j.narra('Você avisa Cema e não clica em nada.');},x:async()=>{await j.fala('naira','Isso até e-mail honesto tem. Procure o que ele pede.');}},{marca:'mail'});
 await j.explora('Dona Celeste recebeu o boletim',[
  {id:'cel',npc:'celeste',rot:'Dona Celeste',faz:async()=>{
   await j.fala('celeste','O boletim veio pela internet, com uma tal de assinatura digital. Agora eu desconfio até do que é bom.');
   await j.q('e6q8',{ok:async()=>{await j.fala('celeste','Diz quem fez e que ninguém mexeu. Como o carimbo da minha escola, só que melhor.');},x:async()=>{await j.fala('celeste','É? Mas eu consigo ler tudo o que está escrito, sem senha nenhuma.');}});
   await j.narra('Ela dobra o comprovante do protocolo em quatro e o põe junto da carteirinha do ônibus.');}},
  {id:'rub',npc:'rubens',rot:'Rubens',livre:1,faz:async()=>{const t=j.antes(5,'turno');await j.fala('rubens',t==='cobri'?'Dormi, sabia? Dormi de verdade. Devo uma a você.':t==='dalva'?'Fiquei bravo com você por dois dias. Dormi nos dois.':t==='dividi'?'Hoje saio às seis. Se eu não sair, venha me buscar.':'Hoje saio às seis. Escrevi num papel, para acreditar.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','15:40',{seco:true});equipe(j);
 j.poe('eu',4.6,3.4,-140);j.poe('cema',2.2,3.4,140);j.poe('naira',10.6,9.8,0);j.painel('043','Mesa 1');
 await j.titulo('15:40','O que a casa deve','Na sala de Dalva');
 await j.fala('dalva','A regional quer saber se foi culpa da cliente. Eu quero saber se fizemos a nossa parte. O que a norma pede de um banco?');
 await j.q('e6q9',{ok:async()=>{await j.fala('dalva','Temos a política, temos o plano, temos o diretor. Falta a parte em que a cliente fica sabendo que tudo isso existe.');},x:async()=>{await j.fala('cema','A norma não diz isso. Quem dera, ou ainda bem, dependendo do caso.');}},{marca:'norma'});
 await j.fala('dalva','Quero uma conversa com o time antes de fechar. Cema, você fala?');
 await j.narra('Cema diz que sim. Quando Dalva sai, ela continua no mesmo lugar.');
 await j.fala('cema','Pensei em contar do meu irmão. Nunca contei aqui. O que você faria?');
 await j.humana('cema','Ela pergunta de verdade. Vai decidir com você, agora.','O que você responde?',[
  {t:'“Conte você, do seu jeito. Eu fico do seu lado.”',m:'ela',d:'Fiquei ao lado de Cema enquanto ela contava a história do irmão.',ef:{conf:4,ener:-3},faz:async()=>{await j.narra('Ela conta em pé, sem enfeite, olhando para a máquina de café. No fim, diz: “Ele teve medo de mim. Não quero que cliente nenhum tenha.”');}},
  {t:'“Escreva. Quem ler vai poder parar onde precisar.”',m:'escrita',d:'Sugeri que Cema escrevesse a história do irmão.',ef:{conf:3},faz:async()=>{await j.narra('Ela escreve uma página, sem rasura, e prende na porta da copa. Anselmo lê de óculos na testa e depois com os óculos no lugar.');}},
  {t:'“Você não precisa contar para ter razão.”',m:'guardou',d:'Disse a Cema que ela não precisava contar a história do irmão.',ef:{conf:3,cfm:1},faz:async()=>{await j.fala('cema','Então falo só do caso de hoje. O dele fica comigo. E com você.');}}],'irmao');
},
async j=>{
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('celeste',8.4,22.12,0,{senta:1});j.poe('teodora',10,22.6,-90);j.poe('cema',13.4,20.4,-40);j.poe('dalva',3.4,.95,0,{senta:1});j.poe('rubens',12.2,18.6,60);
 await j.titulo('17:30','Vergonha não é prova','A praça acende as luzes');
 await j.explora('Dona Celeste espera o ônibus na praça',[
  {id:'cel',npc:'celeste',rot:'Dona Celeste',faz:async()=>{
   await j.fala('celeste','O outro banco bloqueou uma parte. Pode voltar, pode não voltar. Pelo menos eu fiz tudo o que dava.');
   await j.fala('teodora','Ele era profissional, Celeste. Você foi honesta com um mentiroso. A vergonha é dele.');
   await j.narra('Dona Celeste ajeita o cabelo com a ponta dos dedos, como quem vai entrar numa sala de aula.');
   await j.fala('celeste','Quinta tem reunião do grupo de idosos. Vou contar tudo. Com o cadeado e a estrada.');j.ef({conf:4,ener:5});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','Liguei para o meu irmão. Falamos de futebol. Foi bom.');await j.narra('Ela quase sorri. Você decide não apontar.');}},
  {id:'jor',em:[14,22.7],alt:.9,rot:'Outro banco da praça',livre:1,faz:async()=>{await j.narra('Mais um jornal. “Agências com pouco movimento serão avaliadas até dezembro.” Agora o nome do banco dá para ler. É o de vocês.');j.pista('Agora com nome','“Agências com pouco movimento serão avaliadas até dezembro.” É o Banco Umbuzeiro.');}}]);
 await j.narra('Na sala, Dalva abre enfim o envelope do quadro de metas. Lê uma folha só. Depois olha para fora, para vocês, por muito tempo.');
 j.fim('Dona Celeste agiu depressa e vai contar aos outros. Metade do ano passou.');
}]};
})();
