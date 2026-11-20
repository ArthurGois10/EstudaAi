// ====================
// Tela Explorar
// ====================
// O objeto materia e a listaMaterias vêm do materias.js.
const Key_Exercicio = "estudaai-exercicio-escolhido";

const listaDisciplinas = document.getElementById("lista-disciplinas");

// Guarda a matéria e o assunto para a tela de Exercícios já abrir preenchida.
function guardarEscolha(chaveMateria, idAssunto) {
    const escolha = { materia: chaveMateria, assunto: idAssunto };
    sessionStorage.setItem(Key_Exercicio, JSON.stringify(escolha));
}

function criarCardConteudo(item, assunto) {
    const card = document.createElement("div");
    const linkCard = document.createElement("a");
    const img = document.createElement("img");
    const tituloCard = document.createElement("h3");
    const textoCard = document.createElement("p");

    card.className = "conteudos-cards2";
    linkCard.href = "exercicios.html";
    img.src = item.icone;
    img.alt = item.nome;
    tituloCard.textContent = assunto.nome;
    textoCard.textContent = assunto.nivel;

    linkCard.addEventListener("click", function () {
        guardarEscolha(item.chave, assunto.id);
    });

    linkCard.append(img, tituloCard, textoCard);
    card.append(linkCard);
    return card;
}

// Mostra cada matéria com os seus conteúdos.
function mostrarDisciplinas() {
    listaDisciplinas.replaceChildren();

    listaMaterias.forEach(function (item) {
        const tituloMateria = document.createElement("h3");
        const secao = document.createElement("section");

        tituloMateria.className = "inicio-tit2";
        tituloMateria.textContent = item.nome;
        secao.className = "exp-disciplina";

        materia[item.chave].forEach(function (assunto) {
            secao.append(criarCardConteudo(item, assunto));
        });

        listaDisciplinas.append(tituloMateria, secao);
    });
}

mostrarDisciplinas();
