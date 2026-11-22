// ====================
// Tela Explorar
// ====================
// O objeto materia e a listaMaterias vêm do materias.js.
const Key_Exercicio = "estudaai-exercicio-escolhido";

const filtroNivel = document.querySelectorAll("#filtro-nivel input");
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
    // Usa a imagem do assunto; se ele não tiver, usa a da matéria.
    img.src = assunto.icone || item.icone;
    img.alt = assunto.nome;
    tituloCard.textContent = assunto.nome;
    textoCard.textContent = assunto.nivel;

    linkCard.addEventListener("click", function () {
        guardarEscolha(item.chave, assunto.id);
    });

    linkCard.append(img, tituloCard, textoCard);
    card.append(linkCard);
    return card;
}

// Lista os níveis marcados no filtro.
function niveisEscolhidos() {
    const marcados = [];
    filtroNivel.forEach(function (checkbox) {
        if (checkbox.checked) marcados.push(checkbox.value);
    });
    return marcados;
}

// Mostra cada matéria com os seus conteúdos dos níveis marcados no filtro.
function mostrarDisciplinas() {
    const niveis = niveisEscolhidos();
    listaDisciplinas.replaceChildren();

    listaMaterias.forEach(function (item) {
        const tituloMateria = document.createElement("h3");
        const secao = document.createElement("section");

        tituloMateria.className = "inicio-tit2";
        tituloMateria.textContent = item.nome;
        secao.className = "exp-disciplina";

        materia[item.chave].forEach(function (assunto) {
            // Sem nenhum nível marcado, mostra todos.
            if (niveis.length > 0 && !niveis.includes(assunto.nivel)) return;

            secao.append(criarCardConteudo(item, assunto));
        });

        listaDisciplinas.append(tituloMateria, secao);
    });
}

filtroNivel.forEach(function (checkbox) {
    checkbox.addEventListener("change", mostrarDisciplinas);
});

mostrarDisciplinas();
