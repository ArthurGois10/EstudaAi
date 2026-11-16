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

const selectMateria = document.getElementById("materia");
const selectAssunto = document.getElementById("assunto");

selectMateria.addEventListener("change", function () {
    const materiaSelecionada = selectMateria.value;

    // Remove os assuntos da seleção anterior.
    selectAssunto.replaceChildren();

    if (materiaSelecionada === "") {
        selectAssunto.add(
            new Option("Selecione uma matéria primeiro", "")
        );

        selectAssunto.disabled = true;
        return;
    }

    selectAssunto.disabled = false;
    selectAssunto.add(new Option("Selecione o assunto", ""));

    const assuntos = materia[materiaSelecionada];

    assuntos.forEach(function (assunto) {
        const opcao = new Option(assunto.nome, assunto.id);
        selectAssunto.add(opcao);
    });
});

const formQuestao = document.getElementById("form-questao");
const enunciadoQuestao = document.getElementById("enunciado-questao");
const alternativasQuestao = document.getElementById("alternativas-questao");
const mensagemQuestao = document.getElementById("mensagem-questao");
const botaoResponder = document.getElementById("botao-responder");
const botaoProxima = document.getElementById("botao-proxima");
const estadoExercicios = document.getElementById("estado-exercicios");
const tituloEstado = document.getElementById("titulo-estado");
const descricaoEstado = document.getElementById("descricao-estado");
const contadorQuestao = document.getElementById("contador-questao");
const progressoQuestoes = document.getElementById("progresso-questoes");

let indiceQuestao = 0;
let respondida = false;
let salvandoProgresso = false;

function mostrarEstado(titulo, descricao) {
    estadoExercicios.hidden = false;
    tituloEstado.textContent = titulo;
    descricaoEstado.textContent = descricao;
}

function limparQuestao() {
    indiceQuestao = 0;
    respondida = false;

    formQuestao.hidden = true;
    formQuestao.reset();
    enunciadoQuestao.textContent = "";
    alternativasQuestao.replaceChildren();
    mensagemQuestao.textContent = "";
    mensagemQuestao.classList.remove("acerto", "erro");

    botaoResponder.disabled = false;
    botaoProxima.hidden = true;
    contadorQuestao.textContent = "";
    progressoQuestoes.value = 0;
    mostrarEstado("Escolha por onde começar", "Selecione a matéria e o assunto acima para encontrar suas questões.");
}

function mostrarQuestao() {
    formQuestao.reset();
    alternativasQuestao.replaceChildren();
    mensagemQuestao.textContent = "";
    mensagemQuestao.classList.remove("acerto", "erro");

    respondida = false;
    botaoResponder.disabled = false;
    botaoProxima.hidden = true;

    const lista = questoes[selectAssunto.value];

    if (!lista) {
        formQuestao.hidden = true;
        mostrarEstado("Em breve!", "Ainda não há questões para este assunto.");
        return;
    }

    if (indiceQuestao >= lista.length) {
        formQuestao.hidden = true;
        mostrarEstado("Prática concluída!", "Você respondeu todas as questões deste assunto. Escolha outro assunto para continuar praticando.");
        return;
    }

    const questao = lista[indiceQuestao];
    formQuestao.hidden = false;
    estadoExercicios.hidden = true;
    contadorQuestao.textContent = `Questão ${indiceQuestao + 1} de ${lista.length}`;
    progressoQuestoes.max = lista.length;
    progressoQuestoes.value = indiceQuestao;
    enunciadoQuestao.textContent = questao.enunciado;

    questao.alternativas.forEach(function (texto, indice) {
        const label = document.createElement("label");
        const input = document.createElement("input");
        const textoAlternativa = document.createElement("span");
        const status = document.createElement("span");

        label.className = "alternativa";
        input.type = "radio";
        input.name = "resposta";
        input.value = indice;
        input.required = true;
        textoAlternativa.className = "alternativa-texto";
        textoAlternativa.textContent = texto;
        status.className = "alternativa-status";

        label.append(input, textoAlternativa, status);
        alternativasQuestao.append(label);
    });

    botaoProxima.textContent =
        indiceQuestao === lista.length - 1
            ? "Finalizar"
            : "Próxima questão";
}

selectAssunto.addEventListener("change", function () {
    limparQuestao();

    if (selectAssunto.value === "") return;

    mostrarQuestao();
});

// Limpa a questão anterior quando a matéria muda.
selectMateria.addEventListener("change", limparQuestao);

formQuestao.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    if (respondida || salvandoProgresso) return;

    const selecionada = formQuestao.querySelector('input[name="resposta"]:checked');

    if (!selecionada) return;

    const questao = questoes[selectAssunto.value][indiceQuestao];
    const acertou = Number(selecionada.value) === questao.correta;

    salvandoProgresso = true;
    botaoResponder.disabled = true;
    selectMateria.disabled = true;
    selectAssunto.disabled = true;
    alternativasQuestao.querySelectorAll("input").forEach(input => input.disabled = true);
    mensagemQuestao.classList.remove("acerto", "erro");
    mensagemQuestao.textContent = "Salvando progresso...";
    try {
        await progressoLocal.salvar(selectAssunto.value, questao, acertou);
    } catch {
        mensagemQuestao.classList.add("erro");
        mensagemQuestao.textContent = "Não foi possível salvar seu progresso neste navegador. Tente conferir a resposta novamente.";
        botaoResponder.disabled = false;
        alternativasQuestao.querySelectorAll("input").forEach(input => input.disabled = false);
        return;
    } finally {
        salvandoProgresso = false;
        selectMateria.disabled = false;
        selectAssunto.disabled = false;
    }


    mensagemQuestao.classList.toggle("acerto", acertou);
    mensagemQuestao.classList.toggle("erro", !acertou);

    if (acertou) {
        mensagemQuestao.textContent = "Você acertou! " + questao.explicacao;
    } else {
        mensagemQuestao.textContent = "Você errou. A resposta correta é " + questao.alternativas[questao.correta] + ". " + questao.explicacao;
    }

    respondida = true;
    botaoResponder.disabled = true;
    botaoProxima.hidden = false;
    progressoQuestoes.value = indiceQuestao + 1;

    // Mantém marcada a resposta que foi corrigida.
    alternativasQuestao.querySelectorAll("input").forEach(function (input) {
        input.disabled = true;
        const alternativa = input.closest("label");
        const correta = Number(input.value) === questao.correta;

        alternativa.classList.toggle("correta", correta);
        alternativa.classList.toggle("incorreta", input.checked && !correta);

        if (correta || input.checked) {
            alternativa.querySelector(".alternativa-status").textContent = correta ? "✓ Correta" : "× Sua resposta";
        }
    });
    botaoProxima.focus();
});

botaoProxima.addEventListener("click", function () {
    if (!respondida) return;

    indiceQuestao++;
    mostrarQuestao();
    if (!formQuestao.hidden) enunciadoQuestao.focus();
});
