// ====================
// Tela Progresso
// ====================
let progressoGeral = 40;
let modulosConcluidos = 2;
let totalModulos = 10;
let conteudosAssistidos = 70;
let exerciciosRealizados = 10;

// Progresso geral 
const textoProgresso = document.getElementById("porc-progresso-geral");
const barraProgresso = document.getElementById("barra-progresso-geral");
textoProgresso.textContent = progressoGeral + "%";
barraProgresso.style.width = progressoGeral + "%";

// Modulos feitos
const textoModulos = document.getElementById("modulos-concluidos");
const barraModulos = document.getElementById("barra-modulos");
textoModulos.textContent = modulosConcluidos + " de " + totalModulos + " módulos";
let porcentagemModulos = (modulosConcluidos / totalModulos) * 100;
barraModulos.style.width = porcentagemModulos + "%";

// Conteudos assidtidos
const textoConteudos = document.getElementById("porc-conteudos");
const barraConteudos = document.getElementById("barra-conteudos");
textoConteudos.textContent = conteudosAssistidos + "%";
barraConteudos.style.width = conteudosAssistidos + "%";

// Exercicios feitos 
const textoExercicios = document.getElementById("porc-exercicios");
const barraExercicios = document.getElementById("barra-exercicios");
textoExercicios.textContent = exerciciosRealizados + "%";
barraExercicios.style.width = exerciciosRealizados + "%";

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
    { id: 203, nome: "Funções" }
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