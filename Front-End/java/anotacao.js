const Key_Anotacao = "estudaai-anotacoes";

const formAnotacao = document.getElementById("form-anotacao");

const botaoNova = document.getElementById("botao-nova-anotacao");
const botaoCancelar = document.getElementById("botao-cancelar-anotacao");

const tituloForm = document.getElementById("titulo-form-anotacao");
const campoTitulo = document.getElementById("titulo-anotacao");
const campoMateria = document.getElementById("materia-anotacao");
const campoTexto = document.getElementById("texto-anotacao");

const campoBusca = document.getElementById("busca-anotacoes");
const filtroMateria = document.getElementById("filtro-materia-anotacoes");
const listaAnotacoes = document.getElementById("lista-anotacoes");
const contadorAnotacoes = document.getElementById("contador-anotacoes");
const mensagemVazio = document.getElementById("anotacoes-vazio");

let anotacoes = JSON.parse(localStorage.getItem(Key_Anotacao)) || [];

let idEditando = null;

function salvar() {
    localStorage.setItem(Key_Anotacao, JSON.stringify(anotacoes));
}

function abrirFormulario(anotacao) {
    formAnotacao.hidden = false;

    if (anotacao) {
        idEditando = anotacao.id;
        tituloForm.textContent = "Editar anotação";
        campoTitulo.value = anotacao.titulo;
        campoMateria.value = anotacao.materia;
        campoTexto.value = anotacao.texto;
    }
    else {
        idEditando = null;
        tituloForm.textContent = "Nova anotação";
        formAnotacao.reset();
    }

    campoTitulo.focus();
}

function fecharFormulario() {
    formAnotacao.reset();
    formAnotacao.hidden = true;
    idEditando = null;
}

function formatarData(dataISO) {
    return new Date(dataISO).toLocaleDateString("pt-br", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}

//Criar anotação
function criarCard(anotacao) {
    const card = document.createElement("article");
    card.className = "anotacao-card";

    const topo = document.createElement("div");
    topo.className = "anotacao-topo";

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = anotacao.materia;

    const data = document.createElement("small");
    data.textContent = formatarData(anotacao.data);

    const titulo = document.createElement("h3");
    titulo.textContent = anotacao.titulo;

    const texto = document.createElement("p");
    texto.className = "anotacao-texto";
    texto.textContent = anotacao.texto;

    const botoes = document.createElement("div");
    botoes.className = "anotacao-acoes";

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.className = "botao-config";
    botaoEditar.textContent = "Editar";
    botaoEditar.addEventListener("click", function () {
        abrirFormulario(anotacao);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "botao-excluir";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.addEventListener("click", function () {
        if (!confirm("Excluir a anotação \"" + anotacao.titulo + "\"?")) return;
        if (idEditando === anotacao.id) fecharFormulario();

        anotacoes = anotacoes.filter(function (item) {
            return item.id !== anotacao.id;
        });
        salvar();
        mostrarAnotacoes();
    });

    topo.append(etiqueta, data);
    botoes.append(botaoEditar, botaoExcluir);
    card.append(topo, titulo, texto, botoes);
    return card;
}

function mostrarAnotacoes() {
    const busca = campoBusca.value.trim().toLowerCase();
    const materia = filtroMateria.value;

    const filtradas = anotacoes
        .filter(function (anotacao) {
            const combinaMateria = materia === "todas" || anotacao.materia === materia;
            const combinaBusca =
                anotacao.titulo.toLowerCase().includes(busca) ||
                anotacao.texto.toLowerCase().includes(busca);
            return combinaMateria && combinaBusca;
        })
        .sort(function (a, b) {
            return b.data.localeCompare(a.data);
        });

    listaAnotacoes.replaceChildren();
    filtradas.forEach(function (anotacao) {
        listaAnotacoes.append(criarCard(anotacao));
    });

    contadorAnotacoes.textContent = anotacoes.length === 0
        ? ""
        : filtradas.length + " de " + anotacoes.length + " anotações";

    if (anotacoes.length === 0) {
        mensagemVazio.textContent = "Você ainda não tem anotações. Clique em \"Adicionar anotação\" para criar a primeira!";
        mensagemVazio.hidden = false;
    }
    else if(filtradas.length === 0) {
        mensagemVazio.textContent = "Nenhuma anotação encontrada para essa busca.";
        mensagemVazio.hidden = false;
    }
    else {
        mensagemVazio.hidden = true;
    }
}

botaoNova.addEventListener("click", function () {
    abrirFormulario(null);
});
botaoCancelar.addEventListener("click", fecharFormulario);

formAnotacao.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const titulo = campoTitulo.value.trim();
    const texto = campoTexto.value.trim();

    if (titulo === "" || texto === "") return;

    if (idEditando) {
        const anotacao = anotacoes.find(function (item) {
            return item.id === idEditando;
        });
        anotacao.titulo = titulo;
        anotacao.materia = campoMateria.value;
        anotacao.texto = texto;
        anotacao.data = new Date().toISOString();
    } else {
        anotacoes.push({
            id: Date.now().toString(),
            titulo: titulo,
            materia: campoMateria.value,
            texto: texto,
            data: new Date().toISOString()
        });
    }

    salvar();
    fecharFormulario();
    mostrarAnotacoes();
});

campoBusca.addEventListener("input", mostrarAnotacoes);
filtroMateria.addEventListener("change", mostrarAnotacoes);

mostrarAnotacoes();