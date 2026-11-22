// Matérias e assuntos, compartilhados entre Exercícios, Início e Explorar.
// Cada matéria tem um assunto por nível de ensino.
// icone = imagem própria do assunto no Explorar (se não tiver, usa a da matéria).
const materia = {

portugues: [
    { id: 101, nome: "Interpretação de texto", nivel: "Ensino Fundamental", icone: "images/interpretacao_texto.png" },
    { id: 102, nome: "Gramática", nivel: "Ensino Médio", icone: "images/gramatica.png" },
    { id: 103, nome: "Figuras de linguagem", nivel: "Vestibular", icone: "images/figuras_linguagem.png" },
    { id: 104, nome: "Variação linguística", nivel: "Faculdade", icone: "images/variacoes_linguisticas.png" }
],

matematica: [
    { id: 201, nome: "Frações", nivel: "Ensino Fundamental", icone: "images/fracoes.png" },
    { id: 202, nome: "Geometria", nivel: "Ensino Médio", icone: "images/geometria.png" },
    { id: 203, nome: "Porcentagem", nivel: "Vestibular", icone: "images/porcentagem.png" },
    { id: 204, nome: "Derivadas", nivel: "Faculdade", icone: "images/derivada.png" }
],

historia: [
    { id: 301, nome: "Egito Antigo", nivel: "Ensino Fundamental", icone: "images/egito_antigo.png" },
    { id: 302, nome: "Idade Média", nivel: "Ensino Médio", icone: "images/idade_media.png" },
    { id: 303, nome: "Independência do Brasil", nivel: "Vestibular", icone: "images/independencia_brasil.png" },
    { id: 304, nome: "Revolução Industrial", nivel: "Faculdade", icone: "images/revolucao_industrial.png" }
],

geografia: [
    { id: 401, nome: "Cartografia", nivel: "Ensino Fundamental", icone: "images/cartografia.png" },
    { id: 402, nome: "Relevo", nivel: "Ensino Médio", icone: "images/relevo.png" },
    { id: 403, nome: "Clima", nivel: "Vestibular", icone: "images/clima.png" },
    { id: 404, nome: "Globalização", nivel: "Faculdade", icone: "images/globalizacao.png" }
],

biologia: [
    { id: 501, nome: "Ecossistema", nivel: "Ensino Fundamental", icone: "images/ecossistema.png" },
    { id: 502, nome: "Cadeia Alimentar", nivel: "Ensino Médio", icone: "images/cadeia_alimentar.png" },
    { id: 503, nome: "Genética", nivel: "Vestibular", icone: "images/genetica.png" },
    { id: 504, nome: "Biologia Celular", nivel: "Faculdade", icone: "images/biologia_celular.png" }
],

fisica: [
    { id: 601, nome: "Sistema Solar", nivel: "Ensino Fundamental", icone: "images/sistema_solar.png" },
    { id: 602, nome: "Cinemática", nivel: "Ensino Médio", icone: "images/cinematica.png" },
    { id: 603, nome: "Leis de Newton", nivel: "Vestibular", icone: "images/leis_newton.png" },
    { id: 604, nome: "Eletrodinâmica", nivel: "Faculdade", icone: "images/eletrodinamica.png" }
],

quimica: [
    { id: 702, nome: "Átomos", nivel: "Ensino Fundamental", icone: "images/atomos.png" },
    { id: 701, nome: "Tabela Periódica", nivel: "Ensino Médio", icone: "images/tabela_periodica.png" },
    { id: 703, nome: "Ligações Químicas", nivel: "Vestibular", icone: "images/ligacoes_quimicas.png" },
    { id: 704, nome: "Química Orgânica", nivel: "Faculdade", icone: "images/quimica_organica.png" }
]
};

// Nome de cada matéria igual ao das Configurações e as imagens dos cards:
// imagem = card escuro (Recomendados), icone = card claro (Explorar).
const listaMaterias = [
    { chave: "portugues", nome: "Português", imagem: "images/portugues.png", icone: "images/portugues2.png" },
    { chave: "matematica", nome: "Matemática", imagem: "images/matematica.png", icone: "images/matematica2.png" },
    { chave: "historia", nome: "História", imagem: "images/historia.png", icone: "images/historia2.png" },
    { chave: "geografia", nome: "Geografia", imagem: "images/geografia.png", icone: "images/geografia2.png" },
    { chave: "biologia", nome: "Biologia", imagem: "images/biologia.png", icone: "images/biologia2.png" },
    { chave: "fisica", nome: "Física", imagem: "images/fisica.png", icone: "images/fisica2.png" },
    { chave: "quimica", nome: "Química", imagem: "images/quimica.png", icone: "images/quimica2.png" }
];
