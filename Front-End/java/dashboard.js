// ====================
// Tela Inicio
// ====================
// O objeto materia e a listaMaterias vêm do materias.js.
const Key_Materias = "estudaai-materias";

const recomendados = document.getElementById("recomendados");

function criarCardRecomendado(titulo, subtitulo, imagem, link) {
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
        criarCardRecomendado(assunto.nome, item.nome, item.imagem, "exercicios.html");
        totalRecomendados++;
    });
});

if (totalRecomendados === 0) {
    criarCardRecomendado("Escolha suas matérias", "Marque suas preferências nas Configurações", "images/config.png", "config.html");
}
