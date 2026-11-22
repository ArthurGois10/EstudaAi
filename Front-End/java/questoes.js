// Banco de questões, compartilhado entre Exercícios, Progresso e Meus conteúdos.
// Cada assunto tem 3 questões curtas e diretas. O nível de cada assunto está no materias.js.
const questoes = {

    // ==================== PORTUGUÊS ====================

    // Interpretação de texto - Ensino Fundamental
    101: [
        {
            id: "101-1",
            enunciado: '"O cachorro do João latiu a noite inteira e não deixou os vizinhos dormirem." De acordo com o texto, qual foi o motivo de os vizinhos não conseguirem dormir?',
            alternativas: ["O barulho da rua", "O cachorro do João", "A música alta do vizinho", "O choro de um bebê"],
            correta: 1,
            explicacao: "O texto menciona que o cachorro do João latiu a noite inteira, o que causou incômodo aos vizinhos, impedindo-os de dormir."
        },
        {
            id: "101-2",
            enunciado: "\"Marina viu nuvens escuras no céu e colocou um guarda-chuva na mochila antes de sair.\" O que podemos concluir sobre a atitude de Marina?",
            alternativas: ["Ela tinha certeza de que faria muito calor.", "Ela queria emprestar a mochila.", "Ela se preparou para uma possível chuva.", "Ela estava voltando para casa."],
            correta: 2,
            explicacao: "As nuvens escuras sugerem a possibilidade de chuva. Ao levar um guarda-chuva, Marina se preparou para essa situação."
        },
        {
            id: "101-3",
            enunciado: "\"Pedro queria jogar bola, mas ficou em casa porque estava doente.\" Por que Pedro ficou em casa?",
            alternativas: ["Porque estava doente.", "Porque não gostava de futebol.", "Porque precisava comprar uma bola.", "Porque seus amigos estavam viajando."],
            correta: 0,
            explicacao: "A expressão \"porque estava doente\" apresenta o motivo de Pedro ter ficado em casa, mesmo querendo jogar bola."
        }
    ],

    // Gramática - Ensino Médio
    102: [
        {
            id: "102-1",
            enunciado: 'Na frase "O menino comprou um livro novo", a palavra "menino" é:',
            alternativas: ["Advérbio", "Adjetivo", "Verbo", "Substantivo"],
            correta: 3,
            explicacao: "A palavra 'menino' é um substantivo, pois nomeia uma pessoa (neste caso, um garoto)."
        },
        {
            id: "102-2",
            enunciado: "Na frase \"A aluna resolveu o exercício\", qual palavra é um verbo?",
            alternativas: ["Aluna.", "Exercício.", "A.", "Resolveu."],
            correta: 3,
            explicacao: "\"Resolveu\" é uma forma do verbo resolver e indica a ação realizada pela aluna."
        },
        {
            id: "102-3",
            enunciado: "Na frase \"O jardim está florido\", qual palavra é um adjetivo?",
            alternativas: ["Jardim.", "Florido.", "Está.", "O."],
            correta: 1,
            explicacao: "\"Florido\" é um adjetivo porque atribui uma característica ao substantivo \"jardim\"."
        }
    ],

    // Figuras de linguagem - Vestibular
    103: [
        {
            id: "103-1",
            enunciado: '"Ela é uma flor." Qual figura de linguagem aparece na frase?',
            alternativas: ["Metáfora.", "Hipérbole.", "Ironia.", "Onomatopeia."],
            correta: 0,
            explicacao: "A metáfora compara duas coisas sem usar \"como\": a pessoa é comparada a uma flor."
        },
        {
            id: "103-2",
            enunciado: '"Já te falei isso mil vezes!" é um exemplo de:',
            alternativas: ["Metáfora.", "Hipérbole.", "Comparação.", "Onomatopeia."],
            correta: 1,
            explicacao: "A hipérbole é um exagero proposital. Ninguém falou exatamente mil vezes."
        },
        {
            id: "103-3",
            enunciado: '"O tique-taque do relógio" é um exemplo de:',
            alternativas: ["Ironia.", "Metáfora.", "Onomatopeia.", "Hipérbole."],
            correta: 2,
            explicacao: "A onomatopeia imita um som. \"Tique-taque\" imita o som do relógio."
        }
    ],

    // Variação linguística - Faculdade
    104: [
        {
            id: "104-1",
            enunciado: "O que é variação linguística?",
            alternativas: ["Um erro de português.", "As diferentes formas de falar uma mesma língua.", "Uma língua estrangeira.", "Um sinal de pontuação."],
            correta: 1,
            explicacao: "A língua muda conforme a região, a idade, o grupo social e a situação. Essas diferenças são a variação linguística."
        },
        {
            id: "104-2",
            enunciado: '"Mandioca", "aipim" e "macaxeira" são nomes do mesmo alimento. Isso é uma variação:',
            alternativas: ["Regional.", "Numérica.", "Musical.", "Matemática."],
            correta: 0,
            explicacao: "O mesmo alimento recebe nomes diferentes em cada região do Brasil. Isso é variação regional."
        },
        {
            id: "104-3",
            enunciado: "Qual linguagem é mais adequada para um trabalho acadêmico?",
            alternativas: ["Cheia de gírias.", "Com abreviações de chat.", "Só com emojis.", "Formal."],
            correta: 3,
            explicacao: "Em trabalhos acadêmicos se usa a linguagem formal, que segue a norma-padrão."
        }
    ],

    // ==================== MATEMÁTICA ====================

    // Frações - Ensino Fundamental
    201: [
        {
            id: "201-1",
            enunciado: "Quanto é 1/4 + 1/4?",
            alternativas: ["1/4", "1/2", "2/3", "3/4"],
            correta: 1,
            explicacao: "Somamos os numeradores e mantemos o denominador: 2/4 = 1/2."
        },
        {
            id: "201-2",
            enunciado: "Quanto é 3/5 - 1/5?",
            alternativas: ["1/5", "2/5", "3/5", "4/5"],
            correta: 1,
            explicacao: "Mantemos o denominador e subtraímos os numeradores: 3 - 1 = 2. O resultado é 2/5."
        },
        {
            id: "201-3",
            enunciado: "Qual fração é equivalente a 1/2?",
            alternativas: ["1/4", "2/3", "3/2", "2/4"],
            correta: 3,
            explicacao: "Multiplicando o numerador e o denominador de 1/2 por 2, obtemos 2/4. As duas frações representam a mesma quantidade."
        }
    ],

    // Geometria - Ensino Médio
    202: [
        {
            id: "202-1",
            enunciado: "Qual é a área de um retângulo de 3 cm por 4 cm?",
            alternativas: ["7 cm²", "10 cm²", "12 cm²", "14 cm²"],
            correta: 2,
            explicacao: "A área do retângulo é base vezes altura: 3 × 4 = 12 cm²."
        },
        {
            id: "202-2",
            enunciado: "Qual é o perímetro de um quadrado de lado 5 cm?",
            alternativas: ["10 cm", "15 cm", "20 cm", "25 cm"],
            correta: 2,
            explicacao: "O perímetro do quadrado é 4 vezes o lado: 4 × 5 = 20 cm."
        },
        {
            id: "202-3",
            enunciado: "Quantos lados possui um triângulo?",
            alternativas: ["3", "4", "5", "6"],
            correta: 0,
            explicacao: "O triângulo é um polígono formado por três lados e três vértices."
        }
    ],

    // Porcentagem - Vestibular
    203: [
        {
            id: "203-1",
            enunciado: "Quanto é 10% de 200?",
            alternativas: ["2", "20", "100", "210"],
            correta: 1,
            explicacao: "10% é o mesmo que dividir por 10: 200 ÷ 10 = 20."
        },
        {
            id: "203-2",
            enunciado: "Quanto é 50% de 80?",
            alternativas: ["8", "30", "40", "50"],
            correta: 2,
            explicacao: "50% é a metade: 80 ÷ 2 = 40."
        },
        {
            id: "203-3",
            enunciado: "Um produto de R$ 100 teve 20% de desconto. Quanto ele custa agora?",
            alternativas: ["R$ 70", "R$ 80", "R$ 90", "R$ 120"],
            correta: 1,
            explicacao: "20% de 100 é 20. Então: 100 - 20 = R$ 80."
        }
    ],

    // Derivadas - Faculdade
    204: [
        {
            id: "204-1",
            enunciado: "Qual é a derivada de f(x) = 5?",
            alternativas: ["0", "1", "5", "x"],
            correta: 0,
            explicacao: "A derivada de um número constante é sempre 0, porque ele não varia."
        },
        {
            id: "204-2",
            enunciado: "Qual é a derivada de f(x) = x²?",
            alternativas: ["x", "2x", "x³", "2"],
            correta: 1,
            explicacao: "Pela regra da potência, o expoente desce multiplicando e diminui 1: x² vira 2x."
        },
        {
            id: "204-3",
            enunciado: "Qual é a derivada de f(x) = 3x?",
            alternativas: ["x", "0", "3", "3x"],
            correta: 2,
            explicacao: "A derivada de x é 1. Então a derivada de 3x é 3 × 1 = 3."
        }
    ],

    // ==================== HISTÓRIA ====================

    // Egito Antigo - Ensino Fundamental
    301: [
        {
            id: "301-1",
            enunciado: "Qual rio teve papel fundamental no desenvolvimento do Egito Antigo?",
            alternativas: ["Rio Amazonas.", "Rio Nilo.", "Rio Tibre.", "Rio Danúbio."],
            correta: 1,
            explicacao: "O rio Nilo fornecia água e, com suas cheias, depositava sedimentos que ajudavam a tornar o solo fértil para a agricultura."
        },
        {
            id: "301-2",
            enunciado: "Como era chamado o governante do Egito Antigo?",
            alternativas: ["Senador.", "Cônsul.", "Faraó.", "Cavaleiro."],
            correta: 2,
            explicacao: "O faraó era o governante do Egito Antigo. Ele exercia autoridade política e religiosa na sociedade egípcia."
        },
        {
            id: "301-3",
            enunciado: "Qual era uma das principais funções das pirâmides do Egito Antigo?",
            alternativas: ["Servir como túmulos para faraós.", "Funcionar como mercados populares.", "Armazenar barcos de pesca.", "Servir como teatros públicos."],
            correta: 0,
            explicacao: "Muitas pirâmides foram construídas como túmulos de faraós e faziam parte de complexos funerários ligados às crenças na vida após a morte."
        }
    ],

    // Idade Média - Ensino Médio
    302: [
        {
            id: "302-1",
            enunciado: "No feudalismo europeu, o que era um feudo?",
            alternativas: ["Uma grande propriedade de terra.", "Uma fábrica de máquinas.", "Uma cidade com presidente eleito.", "Um navio de comércio."],
            correta: 0,
            explicacao: "O feudo era uma propriedade territorial que podia incluir campos, moradias, bosques e outras estruturas. Nele se desenvolviam atividades agrícolas e relações entre senhores e camponeses."
        },
        {
            id: "302-2",
            enunciado: "Qual atividade econômica predominava em grande parte da Europa ocidental durante o período feudal?",
            alternativas: ["A fabricação de automóveis.", "A produção de computadores.", "A extração de petróleo.", "A agricultura."],
            correta: 3,
            explicacao: "A economia feudal era predominantemente agrária. Grande parte da população vivia no campo e trabalhava na produção de alimentos."
        },
        {
            id: "302-3",
            enunciado: "Qual instituição exerceu grande influência religiosa, cultural e política na Europa ocidental medieval?",
            alternativas: ["A Organização das Nações Unidas.", "A Igreja Católica.", "A União Europeia.", "O Comitê Olímpico Internacional."],
            correta: 1,
            explicacao: "A Igreja Católica teve grande influência na sociedade medieval da Europa ocidental, participando da vida religiosa, da educação, da cultura e das relações de poder."
        }
    ],

    // Independência do Brasil - Vestibular
    303: [
        {
            id: "303-1",
            enunciado: "Em que ano o Brasil se tornou independente de Portugal?",
            alternativas: ["1500", "1822", "1889", "1922"],
            correta: 1,
            explicacao: "A Independência foi proclamada em 7 de setembro de 1822."
        },
        {
            id: "303-2",
            enunciado: "Quem proclamou a Independência do Brasil?",
            alternativas: ["Tiradentes.", "Getúlio Vargas.", "Dom Pedro I.", "Pedro Álvares Cabral."],
            correta: 2,
            explicacao: "Dom Pedro I proclamou a Independência às margens do rio Ipiranga, em São Paulo."
        },
        {
            id: "303-3",
            enunciado: "Antes da independência, o Brasil era colônia de qual país?",
            alternativas: ["Portugal.", "Espanha.", "França.", "Inglaterra."],
            correta: 0,
            explicacao: "O Brasil foi colônia de Portugal desde a chegada dos portugueses, em 1500, até 1822."
        }
    ],

    // Revolução Industrial - Faculdade
    304: [
        {
            id: "304-1",
            enunciado: "Em qual país começou a Revolução Industrial?",
            alternativas: ["Brasil.", "Inglaterra.", "Japão.", "Egito."],
            correta: 1,
            explicacao: "A Revolução Industrial começou na Inglaterra, no século XVIII."
        },
        {
            id: "304-2",
            enunciado: "Qual máquina foi símbolo da Primeira Revolução Industrial?",
            alternativas: ["Máquina a vapor.", "Computador.", "Celular.", "Avião."],
            correta: 0,
            explicacao: "A máquina a vapor movia fábricas, trens e navios, e foi o grande símbolo dessa época."
        },
        {
            id: "304-3",
            enunciado: "Com a Revolução Industrial, a produção passou a ser feita principalmente em:",
            alternativas: ["Castelos.", "Navios.", "Fábricas.", "Pirâmides."],
            correta: 2,
            explicacao: "A produção saiu das oficinas artesanais e passou para as fábricas, com máquinas e muitos trabalhadores."
        }
    ],

    // ==================== GEOGRAFIA ====================

    // Cartografia - Ensino Fundamental
    401: [
        {
            id: "401-1",
            enunciado: "O que é cartografia?",
            alternativas: ["A ciência que estuda os seres vivos.", "A ciência que estuda e produz mapas.", "A ciência que estuda o clima.", "A ciência que estuda as rochas."],
            correta: 1,
            explicacao: "A cartografia é a área responsável pela elaboração, interpretação e estudo de mapas, cartas e outras representações da superfície terrestre."
        },
        {
            id: "401-2",
            enunciado: "Para que serve a escala de um mapa?",
            alternativas: ["Para indicar a temperatura.", "Para mostrar a população.", "Para comparar o tamanho no mapa com o tamanho real.", "Para indicar a altitude dos oceanos."],
            correta: 2,
            explicacao: "A escala mostra quantas vezes a realidade foi reduzida para caber no mapa. Por exemplo, na escala 1:100.000, cada 1 cm no mapa representa 100.000 cm na realidade, ou seja, 1 km."
        },
        {
            id: "401-3",
            enunciado: "Qual instrumento de orientação indica os pontos cardeais?",
            alternativas: ["Termômetro.", "Bússola.", "Barômetro.", "Microscópio."],
            correta: 1,
            explicacao: "A bússola utiliza uma agulha magnetizada que se alinha aproximadamente na direção norte-sul, ajudando na orientação geográfica."
        }
    ],

    // Relevo - Ensino Médio
    402: [
        {
            id: "402-1",
            enunciado: "O que é relevo?",
            alternativas: ["O conjunto das formas da superfície terrestre.", "O conjunto dos tipos de vegetação.", "A quantidade de chuva de uma região.", "O movimento dos oceanos."],
            correta: 0,
            explicacao: "O relevo corresponde às diferentes formas da superfície terrestre, como montanhas, planaltos, planícies e depressões."
        },
        {
            id: "402-2",
            enunciado: "Qual forma de relevo é geralmente caracterizada por grandes áreas relativamente planas e baixas?",
            alternativas: ["Montanha.", "Planície.", "Planalto.", "Cordilheira."],
            correta: 1,
            explicacao: "As planícies são áreas relativamente planas, geralmente formadas pelo acúmulo de sedimentos transportados pela água, pelo vento ou por outros agentes naturais."
        },
        {
            id: "402-3",
            enunciado: "Cite dois agentes naturais que contribuem para transformar o relevo terrestre.",
            alternativas: ["A água e o vento.", "A luz das estrelas e as fases da Lua.", "A fotossíntese e a respiração.", "A latitude e a longitude."],
            correta: 0,
            explicacao: "A água das chuvas e dos rios pode desgastar rochas e transportar sedimentos. O vento também pode desgastar superfícies e transportar partículas."
        }
    ],

    // Clima - Vestibular
    403: [
        {
            id: "403-1",
            enunciado: "O que é clima?",
            alternativas: ["A previsão do tempo para amanhã.", "O padrão do tempo de um lugar ao longo de muitos anos.", "A chuva de um único dia.", "A altitude de um lugar."],
            correta: 1,
            explicacao: "O tempo é o que acontece num momento (hoje está chovendo). O clima é o padrão observado durante muitos anos."
        },
        {
            id: "403-2",
            enunciado: "Qual tipo de clima predomina na maior parte do Brasil?",
            alternativas: ["Polar.", "Desértico.", "Tropical.", "Temperado frio."],
            correta: 2,
            explicacao: "A maior parte do Brasil fica na zona tropical, com temperaturas altas durante quase todo o ano."
        },
        {
            id: "403-3",
            enunciado: "Qual instrumento mede a temperatura do ar?",
            alternativas: ["Termômetro.", "Bússola.", "Régua.", "Microscópio."],
            correta: 0,
            explicacao: "O termômetro mede a temperatura, um dos elementos usados para estudar o clima."
        }
    ],

    // Globalização - Faculdade
    404: [
        {
            id: "404-1",
            enunciado: "O que é globalização?",
            alternativas: ["O isolamento total dos países.", "O fim do comércio entre países.", "A maior integração entre os países na economia, na cultura e na comunicação.", "A divisão do mundo em ilhas."],
            correta: 2,
            explicacao: "A globalização é a aproximação entre os países, com troca de produtos, informações e culturas."
        },
        {
            id: "404-2",
            enunciado: "Qual tecnologia mais acelerou a globalização nas últimas décadas?",
            alternativas: ["Carroça.", "Internet.", "Pombo-correio.", "Máquina de escrever."],
            correta: 1,
            explicacao: "A internet permite a comunicação instantânea entre pessoas e empresas do mundo todo."
        },
        {
            id: "404-3",
            enunciado: "Uma empresa que atua em vários países ao mesmo tempo é chamada de:",
            alternativas: ["Feira livre.", "Cooperativa de bairro.", "Microempresa local.", "Multinacional."],
            correta: 3,
            explicacao: "Multinacional é a empresa que tem sede em um país e atua em vários outros."
        }
    ],

    // ==================== BIOLOGIA ====================

    // Ecossistema - Ensino Fundamental
    501: [
        {
            id: "501-1",
            enunciado: "O que é um ecossistema?",
            alternativas: ["Um conjunto formado apenas por animais.", "Um conjunto de seres vivos e fatores não vivos que interagem entre si.", "Um local onde existem apenas plantas.", "Um conjunto de seres vivos da mesma espécie."],
            correta: 1,
            explicacao: "Um ecossistema é formado pelos seres vivos, como animais, plantas e fungos, e pelos fatores não vivos, como água, luz, ar, solo e temperatura. Todos esses elementos interagem entre si."
        },
        {
            id: "501-2",
            enunciado: "Qual alternativa apresenta apenas fatores abióticos de um ecossistema?",
            alternativas: ["Água, luz solar e temperatura.", "Plantas, animais e fungos.", "Bactérias, água e plantas.", "Animais, solo e fungos."],
            correta: 0,
            explicacao: "Fatores abióticos são os componentes não vivos do ambiente. Já os fatores bióticos são os seres vivos. Por isso, água, luz solar e temperatura são fatores abióticos."
        },
        {
            id: "501-3",
            enunciado: "Qual é a função dos decompositores em um ecossistema?",
            alternativas: ["Produzir luz solar.", "Impedir o crescimento das plantas.", "Decompor matéria orgânica e devolver nutrientes ao ambiente.", "Consumir apenas animais vivos."],
            correta: 2,
            explicacao: "Fungos e muitas bactérias atuam como decompositores. Eles decompõem restos de seres vivos e resíduos orgânicos, devolvendo nutrientes ao solo e à água."
        }
    ],

    // Cadeia Alimentar - Ensino Médio
    502: [
        {
            id: "502-1",
            enunciado: "O que uma cadeia alimentar representa?",
            alternativas: ["A movimentação dos planetas.", "Quem serve de alimento para quem entre os seres vivos.", "A formação das rochas.", "O ciclo da água na atmosfera."],
            correta: 1,
            explicacao: "A cadeia alimentar mostra quem serve de alimento para quem. Por meio da alimentação, a matéria e a energia passam de um organismo para outro."
        },
        {
            id: "502-2",
            enunciado: "Observe a cadeia alimentar: Capim → gafanhoto → sapo → cobra Qual organismo é o produtor?",
            alternativas: ["Gafanhoto.", "Sapo.", "Capim.", "Cobra."],
            correta: 2,
            explicacao: "O capim é um produtor porque realiza fotossíntese, utilizando a energia da luz solar para produzir matéria orgânica. Os produtores formam a base dessa cadeia alimentar."
        },
        {
            id: "502-3",
            enunciado: "Qual é a principal fonte de energia para a maioria das cadeias alimentares terrestres?",
            alternativas: ["A Lua.", "O Sol.", "O solo.", "O vento."],
            correta: 1,
            explicacao: "A maioria das cadeias alimentares começa com produtores que utilizam a luz solar na fotossíntese. A energia armazenada passa, então, para os consumidores."
        }
    ],

    // Genética - Vestibular
    503: [
        {
            id: "503-1",
            enunciado: "O que o DNA guarda?",
            alternativas: ["As informações genéticas do ser vivo.", "A energia do Sol.", "A água do corpo.", "O oxigênio do sangue."],
            correta: 0,
            explicacao: "O DNA guarda as informações que determinam as características de cada ser vivo."
        },
        {
            id: "503-2",
            enunciado: "Quem é considerado o pai da Genética?",
            alternativas: ["Charles Darwin.", "Gregor Mendel.", "Isaac Newton.", "Albert Einstein."],
            correta: 1,
            explicacao: "Gregor Mendel fez experimentos com ervilhas e descobriu como as características passam de pais para filhos."
        },
        {
            id: "503-3",
            enunciado: "Características passadas de pais para filhos são chamadas de:",
            alternativas: ["Climáticas.", "Artificiais.", "Hereditárias.", "Químicas."],
            correta: 2,
            explicacao: "Hereditário é o que se herda dos pais, como a cor dos olhos."
        }
    ],

    // Biologia Celular - Faculdade
    504: [
        {
            id: "504-1",
            enunciado: "Qual é a menor unidade viva de um organismo?",
            alternativas: ["Átomo.", "Célula.", "Órgão.", "Tecido."],
            correta: 1,
            explicacao: "A célula é a menor parte de um ser vivo que consegue realizar as funções da vida."
        },
        {
            id: "504-2",
            enunciado: "Qual organela produz energia para a célula?",
            alternativas: ["Mitocôndria.", "Núcleo.", "Membrana plasmática.", "Vacúolo."],
            correta: 0,
            explicacao: "A mitocôndria faz a respiração celular, que produz a energia usada pela célula."
        },
        {
            id: "504-3",
            enunciado: "Qual estrutura existe na célula vegetal, mas não na animal?",
            alternativas: ["Membrana plasmática.", "Citoplasma.", "Núcleo.", "Cloroplasto."],
            correta: 3,
            explicacao: "O cloroplasto faz a fotossíntese e só existe nas células das plantas e das algas."
        }
    ],

    // ==================== FÍSICA ====================

    // Sistema Solar - Ensino Fundamental
    601: [
        {
            id: "601-1",
            enunciado: "Qual é a estrela localizada no centro do Sistema Solar?",
            alternativas: ["Lua.", "Terra.", "Sol.", "Marte."],
            correta: 2,
            explicacao: "O Sol é a estrela do Sistema Solar. Sua gravidade mantém os planetas e muitos outros corpos celestes em órbita ao seu redor."
        },
        {
            id: "601-2",
            enunciado: "Qual é o maior planeta do Sistema Solar?",
            alternativas: ["Terra.", "Júpiter.", "Saturno.", "Netuno."],
            correta: 1,
            explicacao: "Júpiter é o maior planeta do Sistema Solar em diâmetro e massa. Ele é um gigante gasoso e possui um grande número de luas conhecidas."
        },
        {
            id: "601-3",
            enunciado: "Qual movimento da Terra é responsável pela alternância entre dia e noite?",
            alternativas: ["Translação.", "Rotação.", "Precessão.", "Revolução lunar."],
            correta: 1,
            explicacao: "A rotação é o movimento da Terra em torno do próprio eixo e dura aproximadamente 24 horas. A parte voltada para o Sol tem dia, enquanto a parte oposta tem noite."
        }
    ],

    // Gravidade - Ensino Médio
    602: [
        {
            id: "602-1",
            enunciado: "O que é a gravidade?",
            alternativas: ["Uma força que atua somente no espaço.", "Uma força de atração entre corpos que possuem massa.", "Uma forma de energia luminosa.", "Uma força que só existe na água."],
            correta: 1,
            explicacao: "A gravidade é a interação de atração entre corpos que possuem massa. Ela mantém os planetas em órbita e faz com que objetos próximos à superfície da Terra sejam atraídos em direção ao planeta."
        },
        {
            id: "602-2",
            enunciado: "Por que os objetos caem em direção ao chão quando são soltos perto da superfície terrestre?",
            alternativas: ["Porque o ar sempre os empurra para baixo.", "Porque a gravidade da Terra os atrai.", "Porque não existe gravidade na atmosfera.", "Porque os objetos perdem sua massa."],
            correta: 1,
            explicacao: "A Terra exerce uma força gravitacional sobre os objetos, puxando-os em direção ao seu centro."
        },
        {
            id: "602-3",
            enunciado: "Em qual lugar uma pessoa geralmente teria menor peso?",
            alternativas: ["Na Terra.", "Em Júpiter.", "Na Lua.", "No Sol."],
            correta: 2,
            explicacao: "O peso depende da intensidade da gravidade local. Na Lua, a gravidade é aproximadamente um sexto da gravidade terrestre. A massa da pessoa continuaria a mesma."
        }
    ],

    // Leis de Newton - Vestibular
    603: [
        {
            id: "603-1",
            enunciado: "Pela Lei da Inércia, um corpo parado e sem forças atuando sobre ele tende a:",
            alternativas: ["Continuar parado.", "Sair voando.", "Aumentar de massa.", "Esquentar."],
            correta: 0,
            explicacao: "A 1ª Lei de Newton diz que um corpo continua parado (ou em movimento) se nenhuma força mudar isso."
        },
        {
            id: "603-2",
            enunciado: "Qual fórmula representa a 2ª Lei de Newton?",
            alternativas: ["E = m · c²", "F = m · a", "U = R · i", "d = v · t"],
            correta: 1,
            explicacao: "A força é igual à massa vezes a aceleração: F = m · a."
        },
        {
            id: "603-3",
            enunciado: "Ao empurrar uma parede, ela empurra você de volta. Isso é a lei da:",
            alternativas: ["Inércia.", "Gravitação.", "Ação e reação.", "Conservação da massa."],
            correta: 2,
            explicacao: "A 3ª Lei de Newton diz que toda ação tem uma reação de mesma intensidade e sentido contrário."
        }
    ],

    // Eletricidade - Faculdade
    604: [
        {
            id: "604-1",
            enunciado: "Qual é a unidade de medida da corrente elétrica?",
            alternativas: ["Volt.", "Ampère.", "Ohm.", "Watt."],
            correta: 1,
            explicacao: "A corrente elétrica é medida em ampères (A). O volt mede tensão, o ohm mede resistência e o watt mede potência."
        },
        {
            id: "604-2",
            enunciado: "Pela Lei de Ohm (U = R · i), se R = 10 Ω e i = 2 A, qual é a tensão U?",
            alternativas: ["5 V", "12 V", "20 V", "8 V"],
            correta: 2,
            explicacao: "Basta multiplicar: U = 10 × 2 = 20 V."
        },
        {
            id: "604-3",
            enunciado: "Qual material é um bom condutor de eletricidade?",
            alternativas: ["Borracha.", "Madeira seca.", "Plástico.", "Cobre."],
            correta: 3,
            explicacao: "Os metais, como o cobre, conduzem bem a eletricidade. Por isso os fios elétricos são de cobre."
        }
    ],

    // ==================== QUÍMICA ====================

    // Tabela Periódica - Ensino Médio
    701: [
        {
            id: "701-1",
            enunciado: "Para que serve a tabela periódica?",
            alternativas: ["Para organizar os elementos químicos.", "Para organizar os planetas por tamanho.", "Para classificar os seres vivos.", "Para mostrar somente as substâncias líquidas."],
            correta: 0,
            explicacao: "A tabela periódica organiza os elementos em ordem crescente de número atômico, que corresponde à quantidade de prótons no núcleo."
        },
        {
            id: "701-2",
            enunciado: "Qual é o símbolo químico do oxigênio?",
            alternativas: ["Ox.", "O.", "Og.", "Oxg."],
            correta: 1,
            explicacao: "O símbolo químico do oxigênio é a letra O. Os símbolos dos elementos possuem uma ou duas letras, sendo a primeira sempre maiúscula e a segunda, quando existe, minúscula."
        },
        {
            id: "701-3",
            enunciado: "Qual elemento químico possui o símbolo Na?",
            alternativas: ["Nitrogênio.", "Neônio.", "Sódio.", "Níquel."],
            correta: 2,
            explicacao: "Na é o símbolo do sódio, cujo nome deriva do latim natrium. O nitrogênio é N, o neônio é Ne e o níquel é Ni."
        }
    ],

    // Átomos - Ensino Fundamental
    702: [
        {
            id: "702-1",
            enunciado: "O que é um átomo?",
            alternativas: ["A menor parte de um elemento químico.", "Uma mistura visível a olho nu.", "Uma célula que forma os seres vivos.", "Uma partícula feita só de elétrons."],
            correta: 0,
            explicacao: "Um átomo é formado por um núcleo, que contém prótons e geralmente nêutrons, e por elétrons na região ao redor do núcleo. Os átomos são as unidades fundamentais dos elementos químicos."
        },
        {
            id: "702-2",
            enunciado: "Quais são as três principais partículas subatômicas?",
            alternativas: ["Prótons, moléculas e nêutrons.", "Prótons, elétrons e nêutrons.", "Átomos, íons e moléculas.", "Elétrons, células e prótons."],
            correta: 1,
            explicacao: "Prótons e nêutrons ficam no núcleo do átomo, enquanto os elétrons ocupam a região ao redor dele."
        },
        {
            id: "702-3",
            enunciado: "Qual partícula possui carga elétrica negativa?",
            alternativas: ["Próton.", "Nêutron.", "Elétron.", "Núcleo."],
            correta: 2,
            explicacao: "O elétron possui carga elétrica negativa. O próton possui carga positiva e o nêutron não possui carga elétrica."
        }
    ],

    // Ligações Químicas - Vestibular
    703: [
        {
            id: "703-1",
            enunciado: "Qual é a fórmula química da água?",
            alternativas: ["CO₂", "H₂O", "O₂", "NaCl"],
            correta: 1,
            explicacao: "A água é formada por 2 átomos de hidrogênio (H) ligados a 1 átomo de oxigênio (O): H₂O."
        },
        {
            id: "703-2",
            enunciado: "O sal de cozinha (NaCl) é formado por qual tipo de ligação?",
            alternativas: ["Iônica.", "Metálica.", "Covalente.", "Nenhuma ligação."],
            correta: 0,
            explicacao: "No NaCl, o sódio perde um elétron e o cloro ganha. Essa ligação entre íons se chama ligação iônica."
        },
        {
            id: "703-3",
            enunciado: "Quantos átomos de hidrogênio existem em uma molécula de H₂O?",
            alternativas: ["1", "3", "4", "2"],
            correta: 3,
            explicacao: "O número 2 depois do H indica que há 2 átomos de hidrogênio."
        }
    ],

    // Química Orgânica - Faculdade
    704: [
        {
            id: "704-1",
            enunciado: "A Química Orgânica estuda principalmente os compostos de qual elemento?",
            alternativas: ["Ferro.", "Carbono.", "Ouro.", "Sódio."],
            correta: 1,
            explicacao: "A Química Orgânica estuda os compostos de carbono, presentes em todos os seres vivos."
        },
        {
            id: "704-2",
            enunciado: "Qual é a fórmula do metano?",
            alternativas: ["CH₄", "CO₂", "H₂O", "NH₃"],
            correta: 0,
            explicacao: "O metano tem 1 átomo de carbono ligado a 4 átomos de hidrogênio: CH₄."
        },
        {
            id: "704-3",
            enunciado: "O etanol, usado como combustível, pertence a qual função orgânica?",
            alternativas: ["Ácido carboxílico.", "Cetona.", "Álcool.", "Éter."],
            correta: 2,
            explicacao: "O etanol tem o grupo OH ligado ao carbono, característica da função álcool."
        }
    ]
}
