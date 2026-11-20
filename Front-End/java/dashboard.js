// ====================
// Tela Inicio
// ====================
// O objeto materia e a listaMaterias vêm do materias.js.
const Key_Materias = "estudaai-materias";
const Key_Exercicio = "estudaai-exercicio-escolhido";

const recomendados = document.getElementById("recomendados");
const cardsDisciplina = document.querySelectorAll("a[data-materia]");

// Guarda a matéria (e o assunto) para a tela de Exercícios já abrir preenchida.
function guardarEscolha(chaveMateria, idAssunto) {
    const escolha = { materia: chaveMateria, assunto: idAssunto };
    sessionStorage.setItem(Key_Exercicio, JSON.stringify(escolha));
}

function criarCardRecomendado(titulo, subtitulo, imagem, link, chaveMateria, idAssunto) {
    const card = document.createElement("div");
    const linkCard = document.createElement("a");
    const img = document.createElement("img");
    const tituloCard = document.createElement("h3");
    const textoCard = document.createElement("p");

    card.className = "conteudos-cards";
    linkCard.href = link;
    img.src = imagem;
    img.alt = subtitulo;
    tituloCard.textContent = titulo;
    textoCard.textContent = subtitulo;

    if (chaveMateria) {
        linkCard.addEventListener("click", function () {
            guardarEscolha(chaveMateria, idAssunto);
        });
    }

    linkCard.append(img, tituloCard, textoCard);
    card.append(linkCard);
    recomendados.append(card);
}

//Recomendados a partir das matérias marcadas nas Configurações
const materiasSalvas = JSON.parse(localStorage.getItem(Key_Materias)) || [];
let totalRecomendados = 0;

listaMaterias.forEach(function (item) {
    if (!materiasSalvas.includes(item.nome)) return;

    materia[item.chave].forEach(function (assunto) {
        criarCardRecomendado(assunto.nome, item.nome, item.imagem, "exercicios.html", item.chave, assunto.id);
        totalRecomendados++;
    });
});

if (totalRecomendados === 0) {
    criarCardRecomendado("Escolha suas matérias", "Marque suas preferências nas Configurações", "images/config.png", "config.html");
}

//Explore por disciplina: guarda só a matéria
cardsDisciplina.forEach(function (link) {
    link.addEventListener("click", function () {
        guardarEscolha(link.getAttribute("data-materia"), "");
    });
});
