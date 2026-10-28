const campoBuscaConteudos = document.getElementById("busca-conteudos");
const filtroConteudos = document.getElementById("filtro-conteudos");
const listaMateriais = document.getElementById("lista-materiais");
const contadorMateriais = document.getElementById("contador-materiais");
const materiaisVazio = document.getElementById("materiais-vazio");

//Continue de onde parou
const progressoRetomar = 65;
document.getElementById("barra-retomar").style.width = progressoRetomar + "%";
document.getElementById("porc-retomar").textContent = progressoRetomar + "% concluído";

//Anotaçoes
const anotacoesSalvas = JSON.parse(localStorage.getItem("estudaai-anotacoes")) || [];

anotacoesSalvas
    .sort(function (a, b) {
        return a.data.localeCompare(b.data);
    })
    .forEach(function (anotacao) {
        const item = document.createElement("a");
        item.className = "material";
        item.href = "anotacao.html";
        item.dataset.tipo = "anotacao";

        const icone = document.createElement("div");
        icone.className = "arquivo nota";
        icone.textContent = "✎";

        const detalhes = document.createElement("div");
        detalhes.className = "detalhes";

        const titulo = document.createElement("h3");
        titulo.textContent = anotacao.titulo;

        const info = document.createElement("p");
        info.textContent = anotacao.materia + " · Anotações · " +
            new Date(anotacao.data).toLocaleDateString("pt-BR");

        detalhes.append(titulo, info);
        item.append(icone, detalhes);
        listaMateriais.prepend(item);
    });

function filtrarMateriais() {
    const busca = campoBuscaConteudos.value.trim().toLowerCase();
    const tipo = filtroConteudos.value;
    const materiais = listaMateriais.querySelectorAll(".material");
    let visiveis = 0;

    materiais.forEach(function (material) {
        const texto = material.querySelector(".detalhes").textContent.toLowerCase();
        const combinaTipo = tipo === "todos" || material.dataset.tipo === tipo;
        const combinaBusca = texto.includes(busca);
        const mostrar = combinaTipo && combinaBusca;

        material.hidden = !mostrar;
        if (mostrar) visiveis++;
    });

    contadorMateriais.textContent = visiveis + " de " + materiais.length + " materiais";
    materiaisVazio.hidden = visiveis > 0;
}

campoBuscaConteudos.addEventListener("input", filtrarMateriais);
filtroConteudos.addEventListener("change", filtrarMateriais);

filtrarMateriais();