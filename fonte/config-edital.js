/* TUDO o que depende do edital fica aqui. Quando o edital novo sair, troque só este arquivo. */
window.EDITAL={
 aviso:'Baseado no edital de 2022. O novo ainda não saiu.',   // apague o texto quando o edital novo entrar
 base:'Edital 2022/001, prova em 23/4/2023',
 conferido:'24/12/2026',      // dia em que as normas foram conferidas
 cargo:'Escriturário, Agente Comercial',
 banca:'Cesgranrio',
 dataProva:null,              // null = não há data marcada
 publicacao:null,             // data do edital: lei que entra em vigor depois dela não cai (item 12.16 em 2022)
 duracaoMin:300,opcoes:5,
 erroDesconta:false,
 minimos:{total:50,basicos:50,especificos:50,zeraMateria:true,redacao:70},
 partes:[
  {id:'basicos',nome:'Conhecimentos Básicos',mats:[['Língua Portuguesa',10,1.5],['Língua Inglesa',5,1],['Matemática',5,1.5],['Atualidades do Mercado Financeiro',5,1]]},
  {id:'especificos',nome:'Conhecimentos Específicos',mats:[['Matemática Financeira',5,1.5],['Conhecimentos Bancários',10,1.5],['Conhecimentos de Informática',15,1.5],['Vendas e Negociação',15,1.5]]}],
 /* o que mais caiu em 23/4/2023: contagem em 201 questões dos cadernos daquela prova. Os rótulos são do Gran, não da banca */
 maisCaiu:[['Juros compostos',8,['Juros compostos']],['Windows',7,['Windows','Arquivos e pastas']],['Leitura de textos em inglês',6,['Leitura de textos em inglês']],['Atendimento',6,['Atendimento','Padrões de atendimento']],['Segurança da informação',5,['Segurança da informação']],['Sentido do texto',4,['Sentido do texto']],['Código do Consumidor',4,['Código do Consumidor']],['Sistemas de equações',3,['Sistemas de equações']],['Interpretação de texto',3,['Compreensão de textos']],['Marketing',3,['Marketing']],['Moeda',3,['Funções da moeda']],['Internet',3,['Internet']],['SAC',2,['Price e SAC']],['Técnicas de vendas',2,['Técnicas de vendas']],['Word e Excel',2,['Excel','Word']]],
 fora:[]                      // tópicos que saíram: ['Conhecimentos de Informática 9', ...]. Somem do treino e da prova, não da história
};
