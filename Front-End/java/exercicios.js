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

const questoes = {
    101: [
        {
            enunciado: '"O cachorro do João latiu a noite inteira e não deixou os vizinhos dormirem." De acordo com o texto, qual foi o motivo de os vizinhos não conseguirem dormir?',
            alternativas: ["O barulho da rua", "O cachorro do João", "A música alta do vizinho", "O choro de um bebê"],
            correta: 1,
            explicacao: "O texto menciona que o cachorro do João latiu a noite inteira, o que causou incômodo aos vizinhos, impedindo-os de dormir."
        },
        {
            enunciado: '"Proibido pisar na grama." O tipo de texto e o objetivo principal dessa placa são, respectivamente:',
            alternativas: ["Literária e contar uma história engraçada.", "Injuntiva (ou instrucional/orientadora) e dar uma ordem ou regra de circulação.", "Poética e descrever as cores e o formato da grama.", "Científica e explicar como a grama cresce."],
            correta: 1,
            explicacao: "Textos injuntivos ou instrucionais têm como finalidade orientar, aconselhar ou determinar uma conduta/regra para o leitor"
        }
    ],
    102: [
        {
            enunciado: 'Na frase "O menino comprou um livro novo", a palavra "menino" é:',
            alternativas: ["Advérbio", "Adjetivo", "Verbo", "Substantivo"],
            correta: 3,
            explicacao: "A palavra 'menino' é um substantivo, pois nomeia uma pessoa (neste caso, um garoto)."
        },
    ],
    201: [
        {
            enunciado: "Quanto é 1/4 + 1/4?",
            alternativas: ["1/4", "1/2", "2/3", "3/4"],
            correta: 1,
            explicacao: "Somamos os numeradores e mantemos o denominador: 2/4 = 1/2."
        },
        {
            enunciado: "Quanto é 3/5 - 1/5?",
            alternativas: ["1/5", "2/5", "3/5", "4/5"],
            correta: 1,
            explicacao: "Mantemos o denominador e subtraímos os numeradores: 3 - 1 = 2. O resultado é 2/5."
        }
    ],
    202: [
        {
            enunciado: "Qual é a área de um retângulo de 3 cm por 4 cm?",
            alternativas: ["7 cm²", "10 cm²", "12 cm²", "14 cm²"],
            correta: 2,
            explicacao: "A área do retângulo é base vezes altura: 3 × 4 = 12 cm²."
        },
        {
            enunciado: "Qual é o perímetro de um quadrado de lado 5 cm?",
            alternativas: ["10 cm", "15 cm", "20 cm", "25 cm"],
            correta: 2,
            explicacao: "O perímetro do quadrado é 4 vezes o lado: 4 × 5 = 20 cm."
        }
    ]
}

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

formQuestao.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (respondida) return;

    const selecionada = formQuestao.querySelector('input[name="resposta"]:checked');

    if (!selecionada) return;

    const questao = questoes[selectAssunto.value][indiceQuestao];
    const acertou = Number(selecionada.value) === questao.correta;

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
