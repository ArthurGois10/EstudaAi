// Matérias e assuntos, compartilhados entre Exercícios e Início.
// Cada matéria tem um assunto por nível de ensino (ainda não usado para filtrar).
const materia = {

portugues: [
    { id: 101, nome: "Interpretação de texto", nivel: "Ensino Fundamental" },
    { id: 102, nome: "Gramática", nivel: "Ensino Médio" },
    { id: 103, nome: "Figuras de linguagem", nivel: "Vestibular" },
    { id: 104, nome: "Variação linguística", nivel: "Faculdade" }
],

matematica: [
    { id: 201, nome: "Frações", nivel: "Ensino Fundamental" },
    { id: 202, nome: "Geometria", nivel: "Ensino Médio" },
    { id: 203, nome: "Porcentagem", nivel: "Vestibular" },
    { id: 204, nome: "Derivadas", nivel: "Faculdade" }
],

historia: [
    { id: 301, nome: "Egito Antigo", nivel: "Ensino Fundamental" },
    { id: 302, nome: "Idade Média", nivel: "Ensino Médio" },
    { id: 303, nome: "Independência do Brasil", nivel: "Vestibular" },
    { id: 304, nome: "Revolução Industrial", nivel: "Faculdade" }
],

geografia: [
    { id: 401, nome: "Cartografia", nivel: "Ensino Fundamental" },
    { id: 402, nome: "Relevo", nivel: "Ensino Médio" },
    { id: 403, nome: "Clima", nivel: "Vestibular" },
    { id: 404, nome: "Globalização", nivel: "Faculdade" }
],

biologia: [
    { id: 501, nome: "Ecossistema", nivel: "Ensino Fundamental" },
    { id: 502, nome: "Cadeia Alimentar", nivel: "Ensino Médio" },
    { id: 503, nome: "Genética", nivel: "Vestibular" },
    { id: 504, nome: "Biologia Celular", nivel: "Faculdade" }
],

fisica: [
    { id: 601, nome: "Sistema Solar", nivel: "Ensino Fundamental" },
    { id: 602, nome: "Gravidade", nivel: "Ensino Médio" },
    { id: 603, nome: "Leis de Newton", nivel: "Vestibular" },
    { id: 604, nome: "Eletricidade", nivel: "Faculdade" }
],

quimica: [
    { id: 702, nome: "Atomos", nivel: "Ensino Fundamental" },
    { id: 701, nome: "Tabela Periodica", nivel: "Ensino Médio" },
    { id: 703, nome: "Ligações Químicas", nivel: "Vestibular" },
    { id: 704, nome: "Química Orgânica", nivel: "Faculdade" }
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
