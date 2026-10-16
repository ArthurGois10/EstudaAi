// ====================
// Tela Progresso
// ====================
let progressoGeral = 40;
let modulosConcluidos = 4;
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