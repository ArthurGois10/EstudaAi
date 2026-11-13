// ====================
// Tela Exercicios
// ====================
const materia = {

portugues: [
    { id: 101, nome: "Interpretação de texto" },
    { id: 102, nome: "Gramática" }
],

matematica: [
    { id: 201, nome: "Frações" },
    { id: 202, nome: "Geometria" },
],

historia: [
    { id: 301, nome: "Egito Antigo" },
    { id: 302, nome: "Idade Média" }
],

geografia: [
    { id: 401, nome: "Cartografia" },
    { id: 402, nome: "Relevo" }
],

biologia: [
    { id: 501, nome: "Ecossistema" },
    { id: 502, nome: "Cadeia Alimentar" }
],

fisica: [
    { id: 601, nome: "Sistema Solar" },
    { id: 602, nome: "Gravidade" }
],

quimica: [
    { id: 701, nome: "Tabela Periodica" },
    { id: 702, nome: "Atomos" }
]
};

const selectMateria = document.getElementById("materia");
const selectAssunto = document.getElementById("assunto");

selectMateria.addEventListener("change", function () {
    const materiaSelecionada = selectMateria.value;

    // Remove os assuntos da seleção anterior.
    selectAssunto.replaceChildren();

    if (materiaSelecionada === "") {
        selectAssunto.add(
            new Option("Selecione uma matéria primeiro", "")
        );

        selectAssunto.disabled = true;
        return;
    }

    selectAssunto.disabled = false;
    selectAssunto.add(new Option("Selecione o assunto", ""));

    const assuntos = materia[materiaSelecionada];

    assuntos.forEach(function (assunto) {
        const opcao = new Option(assunto.nome, assunto.id);
        selectAssunto.add(opcao);
    });
});

const questoes = {
    101: [
        {
            enunciado: '"O cachorro do João latiu a noite inteira e não deixou os vizinhos dormirem." De acordo com o texto, qual foi o motivo de os vizinhos não conseguirem dormir?',
            alternativas: ["O barulho da rua", "O cachorro do João", "A música alta do vizinho", "O choro de um bebê"],
            correta: 1,
            explicacao: "O texto menciona que o cachorro do João latiu a noite inteira, o que causou incômodo aos vizinhos, impedindo-os de dormir."
        },
        {
            enunciado: '"Proibido pisar na grama." O tipo de texto e o objetivo principal dessa placa são, respectivamente:',
            alternativas: ["Literária e contar uma história engraçada.", "Injuntiva (ou instrucional/orientadora) e dar uma ordem ou regra de circulação.", "Poética e descrever as cores e o formato da grama.", "Científica e explicar como a grama cresce."],
            correta: 1,
            explicacao: "Textos injuntivos ou instrucionais têm como finalidade orientar, aconselhar ou determinar uma conduta/regra para o leitor"
        },
        {
            enunciado: '"João acordou cedo às seis horas da manhã, tomou um copo de leite e saiu de casa correndo para não perder o ônibus das seis e meia." De acordo com o texto, João saiu de casa às seis e meia porque:',
            alternativas: ["Acordou muito tarde", "Queria caminhar no parque", "Precisava pegar o ônibus nesse horário para não perdê-lo", "O ônibus quebrou no caminho"],
            correta: 2,
            explicacao: ' próprio texto liga a ação de "sair correndo" diretamente ao objetivo de "não perder o ônibus das seis e meia".'
        },
        {
            enunciado: "\"Marina viu nuvens escuras no céu e colocou um guarda-chuva na mochila antes de sair.\" O que podemos concluir sobre a atitude de Marina?",
            alternativas: ["Ela tinha certeza de que faria muito calor.", "Ela queria emprestar a mochila.", "Ela se preparou para uma possível chuva.", "Ela estava voltando para casa."],
            correta: 2,
            explicacao: "As nuvens escuras sugerem a possibilidade de chuva. Ao levar um guarda-chuva, Marina se preparou para essa situação."
        },
        {
            enunciado: "\"Pedro queria jogar bola, mas ficou em casa porque estava doente.\" Por que Pedro ficou em casa?",
            alternativas: ["Porque estava doente.", "Porque não gostava de futebol.", "Porque precisava comprar uma bola.", "Porque seus amigos estavam viajando."],
            correta: 0,
            explicacao: "A expressão \"porque estava doente\" apresenta o motivo de Pedro ter ficado em casa, mesmo querendo jogar bola."
        }
    ],
    102: [
        {
            enunciado: 'Na frase "O menino comprou um livro novo", a palavra "menino" é:',
            alternativas: ["Advérbio", "Adjetivo", "Verbo", "Substantivo"],
            correta: 3,
            explicacao: "A palavra 'menino' é um substantivo, pois nomeia uma pessoa (neste caso, um garoto)."
        },
        {
            enunciado: "Na frase \"A aluna resolveu o exercício\", qual palavra é um verbo?",
            alternativas: ["Aluna.", "Exercício.", "A.", "Resolveu."],
            correta: 3,
            explicacao: "\"Resolveu\" é uma forma do verbo resolver e indica a ação realizada pela aluna."
        },
        {
            enunciado: "Na frase \"O jardim está florido\", qual palavra é um adjetivo?",
            alternativas: ["Jardim.", "Florido.", "Está.", "O."],
            correta: 1,
            explicacao: "\"Florido\" é um adjetivo porque atribui uma característica ao substantivo \"jardim\"."
        },
        {
            enunciado: "Qual frase apresenta a concordância verbal correta?",
            alternativas: ["Os alunos estuda todos os dias.", "As meninas brinca no parque.", "Os professores explicam a matéria.", "Nós gosta de aprender."],
            correta: 2,
            explicacao: "O sujeito \"os professores\" está no plural, por isso o verbo deve ficar no plural: \"explicam\"."
        },
        {
            enunciado: "Qual sinal de pontuação deve encerrar a frase \"Onde você mora\"?",
            alternativas: ["Ponto de interrogação (?).", "Vírgula (,).", "Dois-pontos (:).", "Ponto e vírgula (;)."],
            correta: 0,
            explicacao: "A frase faz uma pergunta direta. Por isso, deve terminar com um ponto de interrogação: \"Onde você mora?\"."
        }
    ],
    201: [
        {
            enunciado: "Quanto é 1/4 + 1/4?",
            alternativas: ["1/4", "1/2", "2/3", "3/4"],
            correta: 1,
            explicacao: "Somamos os numeradores e mantemos o denominador: 2/4 = 1/2."
        },
        {
            enunciado: "Quanto é 3/5 - 1/5?",
            alternativas: ["1/5", "2/5", "3/5", "4/5"],
            correta: 1,
            explicacao: "Mantemos o denominador e subtraímos os numeradores: 3 - 1 = 2. O resultado é 2/5."
        },
        {
            enunciado: "Qual fração é equivalente a 1/2?",
            alternativas: ["1/4", "2/3", "3/2", "2/4"],
            correta: 3,
            explicacao: "Multiplicando o numerador e o denominador de 1/2 por 2, obtemos 2/4. As duas frações representam a mesma quantidade."
        },
        {
            enunciado: "Uma pizza foi dividida em 8 fatias iguais. Se Ana comeu 3 fatias, qual fração da pizza ela comeu?",
            alternativas: ["8/3", "3/8", "5/8", "3/5"],
            correta: 1,
            explicacao: "O denominador representa o total de partes iguais: 8. O numerador representa as partes consumidas: 3. Portanto, Ana comeu 3/8 da pizza."
        },
        {
            enunciado: "Quanto é 1/2 + 1/4?",
            alternativas: ["2/6", "1/6", "3/4", "1/4"],
            correta: 2,
            explicacao: "Primeiro, escrevemos 1/2 como 2/4. Depois, somamos: 2/4 + 1/4 = 3/4."
        }
    ],
    202: [
        {
            enunciado: "Qual é a área de um retângulo de 3 cm por 4 cm?",
            alternativas: ["7 cm²", "10 cm²", "12 cm²", "14 cm²"],
            correta: 2,
            explicacao: "A área do retângulo é base vezes altura: 3 × 4 = 12 cm²."
        },
        {
            enunciado: "Qual é o perímetro de um quadrado de lado 5 cm?",
            alternativas: ["10 cm", "15 cm", "20 cm", "25 cm"],
            correta: 2,
            explicacao: "O perímetro do quadrado é 4 vezes o lado: 4 × 5 = 20 cm."
        },
        {
            enunciado: "Quantos lados possui um triângulo?",
            alternativas: ["3", "4", "5", "6"],
            correta: 0,
            explicacao: "O triângulo é um polígono formado por três lados e três vértices."
        },
        {
            enunciado: "Qual é a área de um quadrado de lado 6 cm?",
            alternativas: ["12 cm²", "24 cm²", "30 cm²", "36 cm²"],
            correta: 3,
            explicacao: "A área de um quadrado é lado vezes lado: 6 × 6 = 36 cm²."
        },
        {
            enunciado: "Um retângulo tem 7 cm de comprimento e 3 cm de largura. Qual é seu perímetro?",
            alternativas: ["10 cm", "20 cm", "21 cm", "14 cm"],
            correta: 1,
            explicacao: "O perímetro é a soma de todos os lados: 7 + 3 + 7 + 3 = 20 cm."
        }
    ],
    301: [
        {
            enunciado: "Qual rio teve papel fundamental no desenvolvimento do Egito Antigo?",
            alternativas: ["Rio Amazonas.", "Rio Nilo.", "Rio Tibre.", "Rio Danúbio."],
            correta: 1,
            explicacao: "O rio Nilo fornecia água e, com suas cheias, depositava sedimentos que ajudavam a tornar o solo fértil para a agricultura."
        },
        {
            enunciado: "Como era chamado o governante do Egito Antigo?",
            alternativas: ["Senador.", "Cônsul.", "Faraó.", "Cavaleiro."],
            correta: 2,
            explicacao: "O faraó era o governante do Egito Antigo. Ele exercia autoridade política e religiosa na sociedade egípcia."
        },
        {
            enunciado: "Qual era uma das principais funções das pirâmides do Egito Antigo?",
            alternativas: ["Servir como túmulos para faraós.", "Funcionar como mercados populares.", "Armazenar barcos de pesca.", "Servir como teatros públicos."],
            correta: 0,
            explicacao: "Muitas pirâmides foram construídas como túmulos de faraós e faziam parte de complexos funerários ligados às crenças na vida após a morte."
        },
        {
            enunciado: "Como é chamado o sistema de escrita egípcio que utilizava sinais conhecidos como hieróglifos?",
            alternativas: ["Alfabeto latino.", "Escrita cuneiforme.", "Alfabeto cirílico.", "Escrita hieroglífica."],
            correta: 3,
            explicacao: "A escrita hieroglífica utilizava sinais que podiam representar sons, palavras ou ideias. Era usada, por exemplo, em monumentos e textos religiosos."
        },
        {
            enunciado: "Por que os antigos egípcios realizavam a mumificação?",
            alternativas: ["Para transformar os corpos em estátuas de pedra.", "Para preservar os corpos, de acordo com suas crenças na vida após a morte.", "Para ensinar técnicas de agricultura.", "Para preparar os corpos para competições esportivas."],
            correta: 1,
            explicacao: "A mumificação preservava os corpos e estava relacionada às crenças religiosas egípcias sobre a continuidade da existência após a morte."
        }
    ],
    302: [
        {
            enunciado: "Na periodização tradicional da história europeia, qual acontecimento é usado como marco do início da Idade Média, em 476?",
            alternativas: ["A chegada dos portugueses ao Brasil.", "A Revolução Francesa.", "A queda do Império Romano do Ocidente.", "A invenção da imprensa de tipos móveis na Europa."],
            correta: 2,
            explicacao: "A queda do Império Romano do Ocidente, em 476, é um marco convencional do início da Idade Média na periodização tradicional da história europeia."
        },
        {
            enunciado: "No feudalismo europeu, o que era um feudo?",
            alternativas: ["Uma propriedade territorial na qual se desenvolviam atividades agrícolas e relações de poder e trabalho.", "Uma fábrica de máquinas industriais.", "Uma cidade governada por um presidente eleito.", "Um navio utilizado no comércio marítimo."],
            correta: 0,
            explicacao: "O feudo era uma propriedade territorial que podia incluir campos, moradias, bosques e outras estruturas. Nele se desenvolviam atividades agrícolas e relações entre senhores e camponeses."
        },
        {
            enunciado: "Qual atividade econômica predominava em grande parte da Europa ocidental durante o período feudal?",
            alternativas: ["A fabricação de automóveis.", "A produção de computadores.", "A extração de petróleo em plataformas marítimas.", "A agricultura."],
            correta: 3,
            explicacao: "A economia feudal era predominantemente agrária. Grande parte da população vivia no campo e trabalhava na produção de alimentos."
        },
        {
            enunciado: "Qual instituição exerceu grande influência religiosa, cultural e política na Europa ocidental medieval?",
            alternativas: ["A Organização das Nações Unidas.", "A Igreja Católica.", "A União Europeia.", "O Comitê Olímpico Internacional."],
            correta: 1,
            explicacao: "A Igreja Católica teve grande influência na sociedade medieval da Europa ocidental, participando da vida religiosa, da educação, da cultura e das relações de poder."
        },
        {
            enunciado: "Nas relações de suserania e vassalagem da nobreza medieval, o que o vassalo geralmente oferecia ao suserano?",
            alternativas: ["O direito de votar em eleições presidenciais.", "O trabalho obrigatório em fábricas.", "Fidelidade e serviços, incluindo apoio militar.", "A renúncia a qualquer obrigação militar."],
            correta: 2,
            explicacao: "A vassalagem envolvia compromissos entre nobres. O vassalo prestava fidelidade e serviços, como apoio militar, enquanto o suserano oferecia proteção e podia conceder um feudo."
        }
    ],
    401: [
        {
            enunciado: "O que é cartografia?",
            alternativas: ["A ciência que estuda os seres vivos.", "A ciência que estuda e produz mapas.", "A ciência que estuda o clima.", "A ciência que estuda as rochas."],
            correta: 1,
            explicacao: "A cartografia é a área responsável pela elaboração, interpretação e estudo de mapas, cartas e outras representações da superfície terrestre."
        },
        {
            enunciado: "Para que serve a escala de um mapa?",
            alternativas: ["Para indicar a temperatura de um lugar.", "Para mostrar a população de uma cidade.", "Para representar a relação entre as distâncias no mapa e as distâncias reais.", "Para indicar a altitude dos oceanos."],
            correta: 2,
            explicacao: "A escala mostra quantas vezes a realidade foi reduzida para caber no mapa. Por exemplo, na escala 1:100.000, cada 1 cm no mapa representa 100.000 cm na realidade, ou seja, 1 km."
        },
        {
            enunciado: "Qual instrumento de orientação indica os pontos cardeais?",
            alternativas: ["Termômetro.", "Bússola.", "Barômetro.", "Microscópio."],
            correta: 1,
            explicacao: "A bússola utiliza uma agulha magnetizada que se alinha aproximadamente na direção norte-sul, ajudando na orientação geográfica."
        },
        {
            enunciado: "O que são as coordenadas geográficas?",
            alternativas: ["Linhas imaginárias usadas para localizar lugares na superfície terrestre.", "Divisões políticas entre países.", "Tipos de relevo encontrados nos continentes.", "Símbolos usados para representar o clima."],
            correta: 0,
            explicacao: "As coordenadas geográficas utilizam a latitude e a longitude para determinar a localização de um ponto na Terra. A latitude é medida a partir da Linha do Equador, e a longitude, a partir do meridiano de Greenwich."
        },
        {
            enunciado: "Em um mapa com escala de 1:100.000, cada 1 cm representa quantos quilômetros na realidade?",
            alternativas: ["100 km.", "10 km.", "1 km.", "0,1 km."],
            correta: 2,
            explicacao: "A escala indica que 1 cm no mapa equivale a 100.000 cm na realidade. Convertendo para quilômetros: 100.000 cm = 1.000 m. 1.000 m = 1 km. Portanto, 1 cm no mapa representa 1 km na realidade."
        }
    ],
    402: [
        {
            enunciado: "O que é relevo?",
            alternativas: ["O conjunto das formas da superfície terrestre.", "O conjunto dos tipos de vegetação.", "A quantidade de chuva de uma região.", "O movimento dos oceanos."],
            correta: 0,
            explicacao: "O relevo corresponde às diferentes formas da superfície terrestre, como montanhas, planaltos, planícies e depressões."
        },
        {
            enunciado: "Qual forma de relevo é geralmente caracterizada por grandes áreas relativamente planas e baixas?",
            alternativas: ["Montanha.", "Planície.", "Planalto.", "Cordilheira."],
            correta: 1,
            explicacao: "As planícies são áreas relativamente planas, geralmente formadas pelo acúmulo de sedimentos transportados pela água, pelo vento ou por outros agentes naturais."
        },
        {
            enunciado: "Qual é a principal característica dos planaltos?",
            alternativas: ["São sempre cobertos por gelo.", "São áreas exclusivamente abaixo do nível do mar.", "São áreas onde geralmente predominam os processos de erosão.", "São áreas totalmente planas e sem erosão."],
            correta: 2,
            explicacao: "Nos planaltos, o desgaste das rochas e do solo pela água, pelo vento e por outros agentes costuma predominar sobre o acúmulo de sedimentos. Eles podem apresentar superfícies planas ou irregulares e não precisam estar em grandes altitudes."
        },
        {
            enunciado: "Explique a diferença entre planalto e planície.",
            alternativas: ["No planalto, geralmente predominam os processos de erosão. Na planície, geralmente predominam os processos de sedimentação, isto é, o acúmulo de sedimentos.", "No planalto predomina a sedimentação; na planície, a erosão.", "Planaltos são sempre cobertos de gelo e planícies são desertos.", "Não existe diferença entre planalto e planície."],
            correta: 0,
            explicacao: "A diferença principal está no processo que predomina na formação dessas áreas. Planaltos são mais associados ao desgaste do relevo, enquanto planícies são mais associadas ao acúmulo de materiais transportados pela água, pelo vento ou por outros agentes."
        },
        {
            enunciado: "Cite dois agentes naturais que contribuem para transformar o relevo terrestre.",
            alternativas: ["A água e o vento.", "A luz das estrelas e as fases da Lua.", "A fotossíntese e a respiração.", "A latitude e a longitude."],
            correta: 0,
            explicacao: "A água das chuvas e dos rios pode desgastar rochas e transportar sedimentos. O vento também pode desgastar superfícies e transportar partículas. Outros agentes importantes são o gelo, os movimentos tectônicos e os vulcões."
        }
    ],
    501: [
        {
            enunciado: "O que é um ecossistema?",
            alternativas: ["Um conjunto formado apenas por animais.", "Um conjunto de seres vivos e fatores não vivos que interagem entre si.", "Um local onde existem apenas plantas.", "Um conjunto de seres vivos da mesma espécie."],
            correta: 1,
            explicacao: "Um ecossistema é formado pelos seres vivos, como animais, plantas e fungos, e pelos fatores não vivos, como água, luz, ar, solo e temperatura. Todos esses elementos interagem entre si."
        },
        {
            enunciado: "Qual alternativa apresenta apenas fatores abióticos de um ecossistema?",
            alternativas: ["Água, luz solar e temperatura.", "Plantas, animais e fungos.", "Bactérias, água e plantas.", "Animais, solo e fungos."],
            correta: 0,
            explicacao: "Fatores abióticos são os componentes não vivos do ambiente. Já os fatores bióticos são os seres vivos. Por isso, água, luz solar e temperatura são fatores abióticos."
        },
        {
            enunciado: "Qual é a função dos decompositores em um ecossistema?",
            alternativas: ["Produzir luz solar.", "Impedir o crescimento das plantas.", "Decompor matéria orgânica e devolver nutrientes ao ambiente.", "Consumir apenas animais vivos."],
            correta: 2,
            explicacao: "Fungos e muitas bactérias atuam como decompositores. Eles decompõem restos de seres vivos e resíduos orgânicos, devolvendo nutrientes ao solo e à água para que possam ser reutilizados pelos organismos."
        },
        {
            enunciado: "Uma lagoa possui peixes, algas, água, luz solar e microrganismos. Cite dois fatores bióticos e dois fatores abióticos desse ecossistema.",
            alternativas: ["Fatores bióticos: peixes e algas. Fatores abióticos: água e luz solar.", "Bióticos: água e luz solar. Abióticos: peixes e algas.", "Bióticos: peixes e água. Abióticos: algas e luz solar.", "Bióticos: algas e luz solar. Abióticos: peixes e água."],
            correta: 0,
            explicacao: "Os fatores bióticos são os seres vivos presentes na lagoa. Os fatores abióticos são os elementos não vivos que influenciam a sobrevivência desses organismos."
        },
        {
            enunciado: "Explique o que poderia acontecer com um ecossistema se a quantidade de água disponível diminuísse muito.",
            alternativas: ["Muitos organismos poderiam morrer, migrar ou ter sua reprodução prejudicada, provocando desequilíbrios no ecossistema.", "Todos os seres vivos se reproduziriam mais rapidamente.", "A água não influencia os seres vivos.", "As plantas deixariam de precisar de água."],
            correta: 0,
            explicacao: "A água é essencial para as funções vitais dos seres vivos. Sua diminuição pode reduzir a vegetação, diminuir a oferta de alimento e afetar os animais que dependem das plantas ou de outros organismos para sobreviver."
        }
    ],
    502: [
        {
            enunciado: "O que uma cadeia alimentar representa?",
            alternativas: ["A movimentação dos planetas.", "A transferência de matéria e energia entre os seres vivos por meio da alimentação.", "A formação das rochas.", "O ciclo da água na atmosfera."],
            correta: 1,
            explicacao: "A cadeia alimentar mostra quem serve de alimento para quem. Por meio da alimentação, a matéria e a energia passam de um organismo para outro."
        },
        {
            enunciado: "Observe a cadeia alimentar: Capim → gafanhoto → sapo → cobra Qual organismo é o produtor?",
            alternativas: ["Gafanhoto.", "Sapo.", "Capim.", "Cobra."],
            correta: 2,
            explicacao: "O capim é um produtor porque realiza fotossíntese, utilizando a energia da luz solar para produzir matéria orgânica. Os produtores formam a base dessa cadeia alimentar."
        },
        {
            enunciado: "Na cadeia alimentar da questão anterior, qual organismo é o consumidor secundário?",
            alternativas: ["Capim.", "Gafanhoto.", "Sapo.", "Cobra."],
            correta: 2,
            explicacao: "O gafanhoto é o consumidor primário porque se alimenta do produtor, o capim. O sapo se alimenta do gafanhoto, sendo o consumidor secundário. A cobra, por sua vez, é o consumidor terciário nessa cadeia."
        },
        {
            enunciado: "Qual é a principal fonte de energia para a maioria das cadeias alimentares terrestres?",
            alternativas: ["A Lua.", "O Sol.", "O solo.", "O vento."],
            correta: 1,
            explicacao: "A maioria das cadeias alimentares começa com produtores que utilizam a luz solar na fotossíntese. A energia armazenada na matéria orgânica passa, então, para os consumidores. Existem exceções, como ecossistemas que dependem da energia química."
        },
        {
            enunciado: "O que poderia acontecer com a população de sapos se a quantidade de gafanhotos diminuísse muito? Explique sua resposta.",
            alternativas: ["A população de sapos poderia diminuir porque haveria menos alimento disponível.", "A população de sapos aumentaria necessariamente, pois haveria mais alimento.", "Os sapos passariam a realizar fotossíntese.", "A falta de presas nunca afeta os sapos."],
            correta: 0,
            explicacao: "Os gafanhotos são uma das fontes de alimento dos sapos nessa cadeia. Se eles diminuírem muito, os sapos poderão enfrentar maior competição por alimento, migrar ou morrer. O efeito real também dependerá da disponibilidade de outras presas."
        }
    ],
    601: [
        {
            enunciado: "Qual é a estrela localizada no centro do Sistema Solar?",
            alternativas: ["Lua.", "Terra.", "Sol.", "Marte."],
            correta: 2,
            explicacao: "O Sol é a estrela do Sistema Solar. Sua gravidade mantém os planetas e muitos outros corpos celestes em órbita ao seu redor."
        },
        {
            enunciado: "Qual é o maior planeta do Sistema Solar?",
            alternativas: ["Terra.", "Júpiter.", "Saturno.", "Netuno."],
            correta: 1,
            explicacao: "Júpiter é o maior planeta do Sistema Solar em diâmetro e massa. Ele é um gigante gasoso e possui um grande número de luas conhecidas."
        },
        {
            enunciado: "Qual movimento da Terra é responsável pela alternância entre dia e noite?",
            alternativas: ["Translação.", "Rotação.", "Precessão.", "Revolução lunar."],
            correta: 1,
            explicacao: "A rotação é o movimento da Terra em torno do próprio eixo e dura aproximadamente 24 horas. A parte voltada para o Sol tem dia, enquanto a parte oposta tem noite."
        },
        {
            enunciado: "Qual é a principal diferença entre rotação e translação da Terra?",
            alternativas: ["Rotação é o movimento da Terra em torno do próprio eixo. Translação é o movimento da Terra ao redor do Sol.", "Rotação é o movimento ao redor do Sol; translação é o movimento em torno do próprio eixo.", "Os dois nomes indicam o mesmo movimento.", "Rotação é o movimento da Lua e translação é o das nuvens."],
            correta: 0,
            explicacao: "A rotação dura aproximadamente 24 horas e está relacionada à alternância entre dia e noite. A translação dura cerca de 365 dias e 6 horas e, junto com a inclinação do eixo terrestre, está relacionada às estações do ano."
        },
        {
            enunciado: "Por que os planetas permanecem em órbita ao redor do Sol, em vez de seguir em linha reta pelo espaço?",
            alternativas: ["Porque a gravidade do Sol atrai os planetas e, junto com a velocidade que eles possuem, mantém seus movimentos orbitais.", "Porque não existe gravidade no espaço.", "Porque a luz solar impede o movimento dos planetas.", "Porque os planetas ficam parados em relação ao Sol."],
            correta: 0,
            explicacao: "Um planeta tende a continuar em movimento, mas a força gravitacional do Sol altera continuamente a direção desse movimento. Essa combinação permite que o planeta permaneça em órbita em vez de seguir em linha reta."
        }
    ],
    602: [
        {
            enunciado: "O que é a gravidade?",
            alternativas: ["Uma força que atua somente no espaço.", "Uma força de atração entre corpos que possuem massa.", "Uma forma de energia luminosa.", "Uma força que só existe na água."],
            correta: 1,
            explicacao: "A gravidade é a interação de atração entre corpos que possuem massa. Ela mantém os planetas em órbita e faz com que objetos próximos à superfície da Terra sejam atraídos em direção ao planeta."
        },
        {
            enunciado: "Por que os objetos caem em direção ao chão quando são soltos perto da superfície terrestre?",
            alternativas: ["Porque o ar sempre os empurra para baixo.", "Porque a gravidade da Terra os atrai.", "Porque não existe gravidade na atmosfera.", "Porque os objetos perdem sua massa."],
            correta: 1,
            explicacao: "A Terra exerce uma força gravitacional sobre os objetos, acelerando-os em direção ao seu centro. Desprezando a resistência do ar, a aceleração da queda livre perto da superfície é de aproximadamente 9,8 m/s²."
        },
        {
            enunciado: "Em qual lugar uma pessoa geralmente teria menor peso?",
            alternativas: ["Na Terra.", "Em Júpiter.", "Na Lua.", "No Sol."],
            correta: 2,
            explicacao: "O peso depende da intensidade da gravidade local. Na Lua, a gravidade é aproximadamente um sexto da gravidade terrestre, então uma pessoa teria cerca de um sexto do seu peso terrestre. Sua massa continuaria a mesma."
        },
        {
            enunciado: "Qual é a diferença entre massa e peso?",
            alternativas: ["Massa é a quantidade de matéria de um corpo, medida em quilogramas (kg). Peso é a força gravitacional que atua sobre o corpo, medida em newtons (N).", "Massa é uma força medida em newtons; peso é medido em quilogramas.", "Massa e peso são a mesma grandeza e nunca mudam.", "Massa é a velocidade; peso é o volume."],
            correta: 0,
            explicacao: "A massa não muda quando uma pessoa vai da Terra para a Lua. O peso muda porque a gravidade é diferente. Próximo à superfície de um astro, P = m × g, em que m é a massa e g é a aceleração da gravidade."
        },
        {
            enunciado: "Uma bola é lançada para cima e depois retorna ao chão. Explique como a gravidade atua durante esse movimento.",
            alternativas: ["A gravidade atua para baixo durante todo o movimento. Na subida, diminui a velocidade da bola; na descida, aumenta sua velocidade em direção ao chão.", "A gravidade atua para cima na subida e para baixo na descida.", "A gravidade só atua quando a bola chega ao ponto mais alto.", "A gravidade deixa de atuar quando a bola sai da mão."],
            correta: 0,
            explicacao: "Depois que a bola deixa a mão, a gravidade continua atuando em direção ao centro da Terra. Desprezando a resistência do ar, a bola perde velocidade durante a subida, para momentaneamente no ponto mais alto e ganha velocidade durante a descida."
        }
    ],
    701: [
        {
            enunciado: "Para que serve a tabela periódica?",
            alternativas: ["Para organizar os elementos químicos de acordo com seus números atômicos e suas propriedades.", "Para organizar os planetas por tamanho.", "Para classificar apenas os elementos encontrados na natureza.", "Para mostrar somente as substâncias líquidas."],
            correta: 0,
            explicacao: "A tabela periódica organiza os elementos em ordem crescente de número atômico, que corresponde à quantidade de prótons no núcleo. Sua organização também evidencia padrões nas propriedades químicas e físicas dos elementos."
        },
        {
            enunciado: "Qual é o símbolo químico do oxigênio?",
            alternativas: ["Ox.", "O.", "Og.", "Oxg."],
            correta: 1,
            explicacao: "O símbolo químico do oxigênio é a letra O. Os símbolos dos elementos possuem uma ou duas letras, sendo a primeira sempre maiúscula e a segunda, quando existe, minúscula."
        },
        {
            enunciado: "Qual elemento químico possui o símbolo Na?",
            alternativas: ["Nitrogênio.", "Neônio.", "Sódio.", "Níquel."],
            correta: 2,
            explicacao: "Na é o símbolo do sódio, cujo nome deriva do latim natrium. O nitrogênio é N, o neônio é Ne e o níquel é Ni."
        },
        {
            enunciado: "Os elementos de uma mesma família ou grupo da tabela periódica geralmente apresentam características químicas semelhantes. Por quê?",
            alternativas: ["Porque possuem o mesmo número de prótons.", "Porque possuem configurações semelhantes de elétrons na camada de valência.", "Porque possuem todos a mesma massa.", "Porque estão no mesmo período."],
            correta: 1,
            explicacao: "Os elétrons da camada de valência participam das ligações e das reações químicas. Por isso, elementos de um mesmo grupo frequentemente apresentam comportamentos químicos semelhantes. Eles não precisam ter a mesma massa nem o mesmo número de prótons."
        },
        {
            enunciado: "Qual é a diferença entre metais e ametais? Cite uma característica comum de cada grupo.",
            alternativas: ["Os metais geralmente conduzem bem calor e eletricidade. Os ametais geralmente são maus condutores de eletricidade.", "Metais não conduzem eletricidade; ametais são sempre bons condutores.", "Todos os metais são gases e todos os ametais são líquidos.", "Metais e ametais têm sempre as mesmas propriedades."],
            correta: 0,
            explicacao: "Muitos metais são brilhantes, maleáveis e bons condutores. Já muitos ametais não apresentam brilho metálico e são maus condutores. Existem exceções: por exemplo, o grafite, uma forma de carbono, conduz eletricidade."
        }
    ],
    702: [
        {
            enunciado: "O que é um átomo?",
            alternativas: ["A menor unidade de um elemento químico que mantém sua identidade química.", "Uma mistura de vários elementos sempre visível a olho nu.", "Uma célula que forma os seres vivos.", "Uma partícula formada exclusivamente por elétrons."],
            correta: 0,
            explicacao: "Um átomo é formado por um núcleo, que contém prótons e geralmente nêutrons, e por elétrons na região ao redor do núcleo. Os átomos são as unidades fundamentais dos elementos químicos."
        },
        {
            enunciado: "Quais são as três principais partículas subatômicas?",
            alternativas: ["Prótons, moléculas e nêutrons.", "Prótons, elétrons e nêutrons.", "Átomos, íons e moléculas.", "Elétrons, células e prótons."],
            correta: 1,
            explicacao: "Prótons e nêutrons ficam no núcleo do átomo, enquanto os elétrons ocupam a região ao redor dele. Essas partículas possuem propriedades diferentes, incluindo suas cargas elétricas."
        },
        {
            enunciado: "Qual partícula possui carga elétrica negativa?",
            alternativas: ["Próton.", "Nêutron.", "Elétron.", "Núcleo."],
            correta: 2,
            explicacao: "O elétron possui carga elétrica negativa. O próton possui carga positiva e o nêutron não possui carga elétrica. Em um átomo neutro, a quantidade de elétrons é igual à quantidade de prótons."
        },
        {
            enunciado: "Um átomo possui 8 prótons, 8 nêutrons e 8 elétrons. Responda: Qual é o seu número atômico? Qual é o seu número de massa? Esse átomo é eletricamente neutro? Por quê?",
            alternativas: ["Número atômico: 8. Número de massa: 16. Sim, é eletricamente neutro.", "Número atômico: 16. Número de massa: 8. É neutro.", "Número atômico: 8. Número de massa: 24. Não é neutro.", "Número atômico: 8. Número de massa: 16. Tem carga positiva."],
            correta: 0,
            explicacao: "O número atômico é o número de prótons: 8. O número de massa é a soma de prótons e nêutrons: A = Z + N = 8 + 8 = 16. As cargas dos 8 prótons e 8 elétrons se compensam, tornando o átomo neutro. Esse é um átomo de oxigênio-16."
        },
        {
            enunciado: "Explique a diferença entre prótons, nêutrons e elétrons considerando suas cargas elétricas e suas posições no átomo.",
            alternativas: ["Prótons: possuem carga positiva e ficam no núcleo. Nêutrons: não possuem carga elétrica e ficam no núcleo. Elétrons: possuem carga negativa e ficam na região ao redor do núcleo, chamada eletrosfera.", "Prótons são negativos; nêutrons são positivos; elétrons são neutros. Todos ficam no núcleo.", "Prótons e elétrons ficam no núcleo e são positivos; nêutrons ficam na eletrosfera.", "As três partículas são neutras e ficam na eletrosfera."],
            correta: 0,
            explicacao: "Os prótons determinam o número atômico e, portanto, qual é o elemento químico. Os nêutrons contribuem para a massa do átomo e ajudam na estabilidade do núcleo. Os elétrons participam das ligações químicas e das interações entre os átomos."
        }
    ]
}

const formQuestao = document.getElementById("form-questao");
const enunciadoQuestao = document.getElementById("enunciado-questao");
const alternativasQuestao = document.getElementById("alternativas-questao");
const mensagemQuestao = document.getElementById("mensagem-questao");
const botaoResponder = document.getElementById("botao-responder");
const botaoProxima = document.getElementById("botao-proxima");
const estadoExercicios = document.getElementById("estado-exercicios");
const tituloEstado = document.getElementById("titulo-estado");
const descricaoEstado = document.getElementById("descricao-estado");
const contadorQuestao = document.getElementById("contador-questao");
const progressoQuestoes = document.getElementById("progresso-questoes");

let indiceQuestao = 0;
let respondida = false;
let salvandoProgresso = false;

function mostrarEstado(titulo, descricao) {
    estadoExercicios.hidden = false;
    tituloEstado.textContent = titulo;
    descricaoEstado.textContent = descricao;
}

function limparQuestao() {
    indiceQuestao = 0;
    respondida = false;

    formQuestao.hidden = true;
    formQuestao.reset();
    enunciadoQuestao.textContent = "";
    alternativasQuestao.replaceChildren();
    mensagemQuestao.textContent = "";
    mensagemQuestao.classList.remove("acerto", "erro");

    botaoResponder.disabled = false;
    botaoProxima.hidden = true;
    contadorQuestao.textContent = "";
    progressoQuestoes.value = 0;
    mostrarEstado("Escolha por onde começar", "Selecione a matéria e o assunto acima para encontrar suas questões.");
}

function mostrarQuestao() {
    formQuestao.reset();
    alternativasQuestao.replaceChildren();
    mensagemQuestao.textContent = "";
    mensagemQuestao.classList.remove("acerto", "erro");

    respondida = false;
    botaoResponder.disabled = false;
    botaoProxima.hidden = true;

    const lista = questoes[selectAssunto.value];

    if (!lista) {
        formQuestao.hidden = true;
        mostrarEstado("Em breve!", "Ainda não há questões para este assunto.");
        return;
    }

    if (indiceQuestao >= lista.length) {
        formQuestao.hidden = true;
        mostrarEstado("Prática concluída!", "Você respondeu todas as questões deste assunto. Escolha outro assunto para continuar praticando.");
        return;
    }

    const questao = lista[indiceQuestao];
    formQuestao.hidden = false;
    estadoExercicios.hidden = true;
    contadorQuestao.textContent = `Questão ${indiceQuestao + 1} de ${lista.length}`;
    progressoQuestoes.max = lista.length;
    progressoQuestoes.value = indiceQuestao;
    enunciadoQuestao.textContent = questao.enunciado;

    questao.alternativas.forEach(function (texto, indice) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        const textoAlternativa = document.createElement("span");
        const status = document.createElement("span");

        label.className = "alternativa";
        input.type = "radio";
        input.name = "resposta";
        input.value = indice;
        input.required = true;
        textoAlternativa.className = "alternativa-texto";
        textoAlternativa.textContent = texto;
        status.className = "alternativa-status";

        label.append(input, textoAlternativa, status);
        alternativasQuestao.append(label);
    });

    botaoProxima.textContent =
        indiceQuestao === lista.length - 1
            ? "Finalizar"
            : "Próxima questão";
}

selectAssunto.addEventListener("change", function () {
    limparQuestao();

    if (selectAssunto.value === "") return;

    mostrarQuestao();
});

// Limpa a questão anterior quando a matéria muda.
selectMateria.addEventListener("change", limparQuestao);

formQuestao.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    if (respondida || salvandoProgresso) return;

    const selecionada = formQuestao.querySelector('input[name="resposta"]:checked');

    if (!selecionada) return;

    const questao = questoes[selectAssunto.value][indiceQuestao];
    const acertou = Number(selecionada.value) === questao.correta;

    salvandoProgresso = true;
    botaoResponder.disabled = true;
    selectMateria.disabled = true;
    selectAssunto.disabled = true;
    alternativasQuestao.querySelectorAll("input").forEach(input => input.disabled = true);
    mensagemQuestao.classList.remove("acerto", "erro");
    mensagemQuestao.textContent = "Salvando progresso...";
    try {
        await progressoLocal.salvar(questoes, selectAssunto.value, questao, acertou);
    } catch {
        mensagemQuestao.classList.add("erro");
        mensagemQuestao.textContent = "Não foi possível salvar seu progresso neste navegador. Tente conferir a resposta novamente.";
        botaoResponder.disabled = false;
        alternativasQuestao.querySelectorAll("input").forEach(input => input.disabled = false);
        return;
    } finally {
        salvandoProgresso = false;
        selectMateria.disabled = false;
        selectAssunto.disabled = false;
    }


    mensagemQuestao.classList.toggle("acerto", acertou);
    mensagemQuestao.classList.toggle("erro", !acertou);

    if (acertou) {
        mensagemQuestao.textContent = "Você acertou! " + questao.explicacao;
    } else {
        mensagemQuestao.textContent = "Você errou. A resposta correta é " + questao.alternativas[questao.correta] + ". " + questao.explicacao;
    }

    respondida = true;
    botaoResponder.disabled = true;
    botaoProxima.hidden = false;
    progressoQuestoes.value = indiceQuestao + 1;

    // Mantém marcada a resposta que foi corrigida.
    alternativasQuestao.querySelectorAll("input").forEach(function (input) {
        input.disabled = true;
        const alternativa = input.closest("label");
        const correta = Number(input.value) === questao.correta;

        alternativa.classList.toggle("correta", correta);
        alternativa.classList.toggle("incorreta", input.checked && !correta);

        if (correta || input.checked) {
            alternativa.querySelector(".alternativa-status").textContent = correta ? "✓ Correta" : "× Sua resposta";
        }
    });
    botaoProxima.focus();
});

botaoProxima.addEventListener("click", function () {
    if (!respondida) return;

    indiceQuestao++;
    mostrarQuestao();
    if (!formQuestao.hidden) enunciadoQuestao.focus();
});
