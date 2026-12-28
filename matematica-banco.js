/* Exercícios originais de treino, com parâmetros e respostas calculadas. */
(()=>{
  const fmt=n=>Number(n.toFixed(4)).toLocaleString('pt-BR',{maximumFractionDigits:4});
  const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const bank=[];
  const specs=[];
  const add=(topic,levels)=>specs.push([topic,levels]);
  // Cada função retorna pergunta, resposta, explicação e alternativas incorretas.
  const num=(q,a,e,wrong,unit='')=>[q,fmt(a)+unit,e,wrong.map(x=>fmt(x)+unit)];
  add('Unidade de medida',[
    n=>num(`Uma garrafa contém ${n*250} mL. Quantos litros são esses?`,n*.25,'Divida a quantidade em mL por 1.000.',[n*250,n*2.5,n*.025]),
    n=>num(`Um reservatório tem ${n*3} m³. Quantos litros cabem nele?`,n*3000,'Cada m³ equivale a 1.000 L.',[n*300,n*3,n*30000],' L'),
    n=>num(`Uma bomba transfere ${n*120} L em 4 minutos. Mantido o fluxo, quantos m³ transfere em 30 minutos?`,n*.9,'A vazão é o volume dividido pelo tempo. Converta L para m³ ao final.',[n*.09,n*9,n*.3],' m³')
  ]);
  add('Razão e proporção',[
    n=>num(`Se 3 cadernos custam ${3*n+6} reais, quanto custam 5 cadernos iguais?`,5*(n+2),'Encontre o preço unitário e multiplique por 5.',[3*(n+2),5*(n+2)+3,5*(n+2)-3],' reais'),
    n=>num(`Uma equipe de ${n+2} pessoas conclui um serviço em 12 dias. Com o mesmo ritmo, quanto tempo levariam ${(n+2)*2} pessoas?`,6,'Pessoas e tempo são inversamente proporcionais.',[24,12,3],' dias'),
    n=>num(`Em uma receita, a razão entre farinha e açúcar é 5:2. Se a mistura tem ${(n+4)*7} g, quantos gramas são de farinha?`,(n+4)*5,'Divida o total em 7 partes e tome 5.',[(n+4)*2,(n+4)*7,(n+4)*3],' g')
  ]);
  add('Escala',[
    n=>num(`Em um mapa 1:100.000, uma estrada mede ${n} cm. Qual é a distância real?`,n,'1 cm no mapa corresponde a 1 km real.',[n*10,n/10,n*100],' km'),
    n=>num(`Uma planta usa escala 1:50. Uma parede mede ${n+2} cm no desenho. Qual é o comprimento real?`,(n+2)*.5,'Multiplique por 50 e converta centímetros em metros.',[(n+2)*5,(n+2)*.05,(n+2)*50],' m'),
    n=>num(`Uma maquete de escala 1:200 representa uma praça com área de ${(n+2)*25} cm² na maquete. Qual é a área real?`,(n+2)*100,'A área é multiplicada por 200². Depois divida por 10.000 para obter m².',[(n+2)*50,(n+2)*25,(n+2)*200],' m²')
  ]);
  add('Porcentagem',[
    n=>num(`Quanto é ${10+n*5}% de 200?`,(10+n*5)*2,'Transforme a porcentagem em decimal e multiplique por 200.',[(10+n*5), (10+n*5)*4, (10+n*5)*2+5]),
    n=>num(`Um produto de ${100+n*10} reais recebe desconto de 20%. Qual é o novo preço?`,(100+n*10)*.8,'Multiplique o preço por 0,8.',[(100+n*10)*.2,(100+n*10)*1.2,(100+n*10)*.9],' reais'),
    n=>num(`Um preço de ${100+n*20} reais aumenta 20% e depois diminui 10%. Qual é o preço final?`,(100+n*20)*1.2*.9,'Aplique os fatores 1,20 e 0,90 sucessivamente.',[(100+n*20)*1.1,(100+n*20)*.9,(100+n*20)*1.3],' reais')
  ]);
  add('Matemática financeira',[
    n=>num(`Um capital de ${n*100+500} reais rende 2% ao mês em juros simples. Qual é o juro de 3 meses?`,(n*100+500)*.06,'Use J = capital × taxa × tempo.',[(n*100+500)*.02,(n*100+500)*.08,(n*100+500)*.04],' reais'),
    n=>num(`Uma aplicação de ${n*100+1000} reais rende 10% ao mês em juros compostos. Qual é o saldo após 2 meses?`,(n*100+1000)*1.21,'Multiplique o capital por 1,1².',[(n*100+1000)*1.2,(n*100+1000)*1.1,(n*100+1000)*1.3],' reais'),
    n=>num(`Um bem de ${n*100+2000} reais perde 20% do valor a cada ano. Qual é seu valor após 3 anos?`,(n*100+2000)*.8**3,'Aplique o fator 0,8 três vezes.',[(n*100+2000)*.4,(n*100+2000)*.6,(n*100+2000)*.64],' reais')
  ]);
  add('MMC e MDC',[
    n=>num(`Qual é o MMC de ${2*(n+2)} e ${4*(n+2)}?`,4*(n+2),'O maior é múltiplo do menor.',[2*(n+2),6*(n+2),8*(n+2)]),
    n=>num(`Duas luzes piscam a cada ${6*n} e ${8*n} segundos. Após quantos segundos voltarão a piscar juntas?`,24*n,'Calcule o MMC de 6n e 8n.',[12*n,14*n,48*n],' s'),
    n=>num(`Há ${18*n} peças azuis e ${24*n} vermelhas. Qual o máximo de kits iguais sem sobras?`,6*n,'Calcule o MDC de 18n e 24n.',[3*n,12*n,24*n],' kits')
  ]);
  add('Estatística',[
    n=>num(`Qual é a média de ${n}, ${n+2} e ${n+4}?`,n+2,'Some os três valores e divida por 3.',[n,n+3,n+4]),
    n=>num(`Os valores ordenados são ${n}, ${n+1}, ${n+3}, ${n+5}, ${n+8}. Qual é a mediana?`,n+3,'A mediana é o valor central da lista ordenada.',[n+1,n+4,n+5]),
    n=>num(`Uma turma tem ${n} notas 6 e ${n*2} notas 9. Qual é a média da turma?`,8,'A média ponderada é (6n + 18n)/(3n) = 8.',[7,7.5,9])
  ]);
  add('Conjuntos',[
    n=>num(`Se A = {1, ..., ${n+3}}, quantos elementos tem A?`,n+3,'Conte os inteiros de 1 até o limite, inclusive.',[n+2,n+4,n+1]),
    n=>num(`Um grupo tem ${n+15} estudantes em música, 20 em teatro e 5 em ambos. Quantos participam de pelo menos um grupo?`,n+30,'Use |A ∪ B| = |A| + |B| − |A ∩ B|.',[n+35,n+40,n+25]),
    n=>num(`Em uma turma de ${n+30} alunos, 18 estudam francês, 15 espanhol e 6 ambos. Quantos não estudam nenhum desses idiomas?`,n+3,'A união tem 18 + 15 − 6 = 27 alunos. Subtraia do total.',[n+9,n+12,n-3])
  ]);
  add('Equações e sistemas',[
    n=>num(`Resolva 3x + ${n} = ${n+15}.`,5,'Subtraia o mesmo número dos dois lados e divida por 3.',[3,6,15]),
    n=>num(`Dois números somam ${2*n+8} e diferem em 4. Qual é o maior?`,n+6,'Se x+y = 2n+8 e x−y = 4, some as equações e divida por 2.',[n+2,n+4,n+8]),
    n=>num(`Uma papelaria vendeu ${n+10} itens, entre canetas de R$ 2 e lápis de R$ 1. Arrecadou R$ ${n+26}. Quantas canetas vendeu?`,16,'Se c é o número de canetas, 2c + (n+10−c) = n+26.',[8,12,20],' canetas')
  ]);
  add('Função afim',[
    n=>num(`Se f(x) = 2x + ${n}, quanto vale f(3)?`,n+6,'Substitua x por 3.',[n+3,n+5,n+9]),
    n=>num(`Um táxi cobra ${n+4} reais de bandeirada e 3 reais por km. Quanto custa um percurso de 8 km?`,n+28,'Some a tarifa fixa ao produto de 3 por 8.',[n+24,n+12,n+36],' reais'),
    n=>num(`Duas tarifas são A(x) = 10 + 4x e B(x) = ${n*2+10} + 2x. Para qual x elas são iguais?`,n,'Iguale as expressões e resolva 2x = 2n.',[n*2,n+2,n/2])
  ]);
  add('Função quadrática',[
    n=>num(`Qual é o valor de f(2) para f(x) = x² + ${n}?`,n+4,'Calcule 2² e some a constante.',[n+2,n+8,n-4]),
    n=>num(`A altura de um objeto é h(t) = −t² + ${2*(n+2)}t. Em que instante atinge a altura máxima?`,n+2,'Use t = −b/(2a), com a = −1.',[2*(n+2),n+1,0],' s'),
    n=>num(`A receita é R(x) = −x² + ${2*(n+3)}x. Qual é a receita máxima?`,(n+3)**2,'O vértice ocorre em x = n+3. Substitua esse valor na função.',[(n+3)*2,(n+3)**2*2,(n+3)**2-1])
  ]);
  add('PA e PG',[
    n=>num(`Uma PA começa em ${n} e tem razão 3. Qual é o quinto termo?`,n+12,'Use a₅ = a₁ + 4r.',[n+15,n+9,n+3]),
    n=>num(`Uma PG começa em ${n} e tem razão 2. Qual é o quarto termo?`,n*8,'Multiplique o primeiro termo por 2³.',[n*4,n*6,n*16]),
    n=>num(`Uma PA tem primeiro termo ${n} e razão 4. Qual é a soma dos 10 primeiros termos?`,10*(n+n+36)/2,'O décimo termo é n+36. Use S = 10(a₁+a₁₀)/2.',[10*n+36,10*(n+36),5*(n+36)])
  ]);
  add('Geometria plana',[
    n=>num(`Um retângulo mede ${n+2} cm por 4 cm. Qual é sua área?`,(n+2)*4,'Área = base × altura.',[(n+2)*2,(n+2+4)*2,(n+2)*8],' cm²'),
    n=>num(`Um triângulo tem base ${2*n+4} cm e altura 6 cm. Qual é sua área?`,(n+2)*6,'Área do triângulo = base × altura / 2.',[(n+2)*12,(n+2)*3,(n+2)*6+2],' cm²'),
    n=>num(`Uma praça quadrada de lado ${n+5} m tem um canteiro circular central de raio 2 m. Usando π = 3,14, qual é a área fora do canteiro?`,(n+5)**2-12.56,'Subtraia πr² da área do quadrado.',[(n+5)**2-6.28,(n+5)**2+12.56,(n+5)**2],' m²')
  ]);
  add('Geometria espacial',[
    n=>num(`Um cubo tem aresta de ${n+1} cm. Qual é seu volume?`,(n+1)**3,'O volume do cubo é a³.',[(n+1)**2,3*(n+1),(n+1)**3+1],' cm³'),
    n=>num(`Um prisma reto tem base de área ${n*4} cm² e altura 5 cm. Qual é o volume?`,n*20,'Volume = área da base × altura.',[n*10,n*9,n*40],' cm³'),
    n=>num(`Um cilindro de raio 3 cm e altura ${n+3} cm tem qual volume? Use π = 3,14.`,3.14*9*(n+3),'Use V = πr²h.',[3.14*3*(n+3),3.14*6*(n+3),3.14*27*(n+3)],' cm³')
  ]);
  add('Probabilidade',[
    n=>num(`Uma caixa contém ${n} bolas vermelhas e ${n} azuis. Qual é a probabilidade de retirar uma vermelha, em %?`,50,'Há n casos favoráveis entre 2n possíveis.',[25,75,100],'%'),
    n=>num(`Um dado justo tem faces de 1 a 6. Qual é a probabilidade de sair número par, em %?`,50,'Três das seis faces são pares.',[25,100,60],'%'),
    n=>num(`Uma caixa tem ${n+2} bolas vermelhas e ${n+2} azuis. Duas são retiradas sem reposição. Qual é a chance de ambas serem vermelhas, em %? Arredonde a duas casas.`,Math.round(100*(n+2)/(2*n+4)*(n+1)/(2*n+3)*100)/100,'Multiplique a chance da primeira vermelha pela chance da segunda sem reposição.',[25,50,75])
  ]);
  add('Análise combinatória',[
    n=>num(`Há ${n+2} camisetas e 3 calças. Quantos conjuntos de uma camiseta e uma calça podem ser formados?`,(n+2)*3,'Pelo princípio multiplicativo, multiplique as escolhas.',[(n+2)+3,(n+2)*2,(n+2)*4]),
    n=>num(`Uma senha tem duas letras escolhidas entre A, B e C, com repetição permitida, e ${n+1} opções de símbolo final. Quantas senhas existem?`,9*(n+1),'Há 3 × 3 escolhas para as letras e n+1 para o símbolo.',[3*(n+1),6*(n+1),12*(n+1)]),
    n=>num(`De um grupo de ${n+4} pessoas, quantas duplas diferentes podem ser escolhidas?`,(n+4)*(n+3)/2,'Use a combinação C(N,2) = N(N−1)/2.',[(n+4)*(n+3),(n+4)*(n+2)/2,(n+4)*2])
  ]);
  add('Trigonometria',[
    n=>num(`Em um triângulo retângulo, a hipotenusa mede ${n*2+4} cm e um cateto mede ${n+2} cm. Qual é o seno do ângulo oposto a esse cateto?`,.5,'Seno = cateto oposto / hipotenusa.',[2,.25,1]),
    n=>num(`Uma escada de ${n*2+6} m forma um ângulo de 30° com o chão. Qual altura alcança na parede?`,n+3,'Use sen 30° = 1/2.',[2*(n+3),(n+3)/2,3*(n+3)],' m'),
    n=>num(`Um triângulo retângulo tem catetos 3k e 4k, com k = ${n}. Qual é a hipotenusa?`,5*n,'Pelo teorema de Pitágoras, √(9k²+16k²) = 5k.',[7*n,4*n,6*n])
  ]);
  add('Potenciação e radiciação',[
    n=>num(`Quanto vale ${n+1}²?`,(n+1)**2,'Eleve o número ao quadrado.',[2*(n+1),(n+1)**2+1,(n+1)**2-1]),
    n=>num(`Qual é a raiz quadrada de ${(n+2)**2}?`,n+2,'A raiz quadrada principal é o número não negativo cujo quadrado é o radicando.',[n+1,n+3,(n+2)*2]),
    n=>num(`Quanto vale 2^${n+2} ÷ 2²?`,2**n,'Na divisão de potências de mesma base, subtraia os expoentes.',[2**(n+1),2**(n+2),2**(n-1)])
  ]);
  add('Geometria analítica',[
    n=>num(`Qual é a abscissa do ponto (${n}, ${n+3})?`,n,'A abscissa é a primeira coordenada.',[n+3,n+1,n+2]),
    n=>num(`Qual é a distância entre (${n}, 0) e (${n+3}, 4)?`,5,'Use a distância √(3²+4²) = 5.',[7,4,3]),
    n=>num(`Qual é a ordenada do ponto médio entre (0, ${n}) e (4, ${n+6})?`,n+3,'A ordenada é a média das ordenadas.',[n+6,n+2,n+4])
  ]);
  add('Função exponencial e logaritmos',[
    n=>num(`Se f(x) = 2ˣ, quanto vale f(${n})?`,2**n,'Multiplique 2 por si mesmo n vezes.',[2*n,2**n+2,2**(n+1)]),
    n=>num(`Qual é o valor de log₁₀(10^${n})?`,n,'O logaritmo na base 10 recupera o expoente.',[10*n,n+1,n+2]),
    n=>num(`Uma população inicial de ${n*100} bactérias dobra a cada hora. Quantas haverá após 3 horas?`,n*800,'Multiplique a população inicial por 2³.',[n*300,n*400,n*600])
  ]);
  add('Leitura de gráficos e tabelas',[
    n=>num(`Uma tabela registra vendas de ${n+10}, ${n+15} e ${n+20} unidades em três dias. Qual foi o total?`,3*n+45,'Some os três registros.',[3*n+40,3*n+50,2*n+35],' unidades'),
    n=>num(`Um gráfico de barras mostra ${n+20} livros em maio e ${n+25} em junho. Qual foi o aumento absoluto?`,5,'Subtraia o valor de maio do de junho.',[10,15,20],' livros'),
    n=>num(`Uma tabela informa ${n+40} viagens em janeiro e ${(n+40)*1.25} em fevereiro. Qual foi o aumento percentual?`,25,'Divida a diferença pelo valor de janeiro e multiplique por 100.',[20,30,50],'%')
  ]);
  add('Lógica e sequências',[
    n=>num(`Complete a sequência ${n}, ${n+2}, ${n+4}, ...`,n+6,'A sequência aumenta de 2 em 2.',[n+5,n+7,n+8]),
    n=>num(`Uma sequência começa em ${n} e cada termo é o dobro do anterior. Qual é o terceiro termo?`,4*n,'Dobre o primeiro termo duas vezes.',[2*n,3*n,8*n]),
    n=>num(`Uma fila tem ${n+9} pessoas. Ana está em 4º lugar. Quantas pessoas estão atrás dela?`,n+5,'Subtraia do total as quatro pessoas até Ana, inclusive.',[n+4,n+6,n+9],' pessoas')
  ]);
  const levels=['Fácil','Média','Difícil'];
  specs.forEach(([topic,levelsFns],ti)=>levelsFns.forEach((fn,li)=>{
    const seen=new Set();
    for(let n=2;n<=12;n++){
      const [question,answer,explanation,wrong]=fn(n);
      if(seen.has(question))continue;seen.add(question);
      const options=Array.from(new Set([answer,...wrong])).slice(0,4);
      if(options.length<4)continue;
      const shift=(ti+li+n)%4;options.push(...options.splice(0,shift));
      bank.push({id:'mat-original-'+ti+'-'+li+'-'+n,area:'Matemática',topic:'Matemática • '+topic,
        subject:'Matemática',level:levels[li],source:'Treino original',situation:'Exercício de Matemática · '+topic,
        question,options,correctIndex:options.indexOf(answer),explanation,concept:answer,
        trapStatement:'Pergunta: '+question+' Resposta proposta: '+(n%2?wrong[0]:answer),isTrap:!!(n%2)});
    }
  }));
  // Adaptações com valores e redação próprios a partir dos exemplos enviados.
  const adapted=[
    ['Razão e proporção','Média','Uma indústria esvazia 720 m³ de água em 6 horas usando 6 ralos idênticos. Quantos ralos iguais são necessários para esvaziar 480 m³ em 4 horas?', '6',['4','5','8'],'Cada ralo escoa 720/(6 × 6) = 20 m³/h. São necessários 480/(4 × 20) = 6 ralos.','Coletânea por assunto, questão 3 (ENEM 2013), p. 1'],
    ['Razão e proporção','Média','Uma mistura usa 1 parte de cimento, 3 de areia e 2 de brita. Em 21 m³ de mistura, qual é o volume de cimento?', '3,5 m³',['7 m³','10,5 m³','4,2 m³'],'Há 6 partes. O cimento corresponde a 21/6 = 3,5 m³.','Coletânea por assunto, questão 4 (ENEM 2013), p. 1'],
    ['Escala','Difícil','Dois mapas representam a mesma região nas escalas 1:20.000 e 1:100.000. Quantas vezes maior é a área desenhada no primeiro mapa?', '25',['5','100','400'],'A razão linear é 5. A razão entre as áreas é 5² = 25.','Coletânea por assunto, questão 1 (ENEM 2013), p. 1'],
    ['MMC e MDC','Média','Em uma troca, 5 embalagens vazias dão direito a um produto. Uma pessoa tem 120 embalagens e reutiliza as que recebe após consumir os produtos. Quantos produtos consegue no máximo?', '29',['24','30','31'],'Cada troca reduz o saldo de embalagens em 4. O máximo é a parte inteira de (120−1)/4 = 29.','Apostila de Matemática Básica, exercício 1 (UERJ), p. 2'],
    ['Porcentagem','Média','Uma loja reduz um preço de 250 reais em 20% e concede mais 10% sobre o preço reduzido. Qual é o preço final?', 'R$ 180,00',['R$ 175,00','R$ 200,00','R$ 225,00'],'Aplique 250 × 0,8 × 0,9 = 180.','Coletânea por assunto, tema grandezas proporcionais'],
    ['Porcentagem','Difícil','Uma pessoa vende por 42 mil reais um investimento que custou 30 mil. Se o imposto hipotético for 15% do lucro, quanto paga?', 'R$ 1.800,00',['R$ 6.300,00','R$ 4.500,00','R$ 3.000,00'],'O lucro é 12 mil reais. Quinze por cento de 12 mil são 1.800 reais.','Coletânea por assunto, tema porcentagem']
  ];
  adapted.forEach(([topic,level,question,answer,wrong,explanation,source],i)=>{
    const options=[answer,...wrong];options.push(...options.splice(0,(i+1)%4));
    bank.push({id:'mat-adaptada-'+i,area:'Matemática',subject:'Matemática',topic:'Matemática • '+topic,level,
      source:'Adaptada · '+source,situation:'Exercício adaptado · '+topic,question,options,correctIndex:options.indexOf(answer),
      explanation,concept:answer,trapStatement:'Pergunta: '+question+' Resposta proposta: '+answer,isTrap:false});
  });
  globalThis.SSMathBank=bank;
})();
