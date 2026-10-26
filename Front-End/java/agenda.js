const formulario = document.getElementById("form-agenda");
const tituloMes = document.getElementById("mes-calendario");
const grade = document.getElementById("dias-calendario");
const mensagem = document.getElementById("mensagem-agenda");

const CHAVE_AGENDA = "estudaai-agenda";
const atividades = carregarAtividades();

const agora = new Date();
let mesExibido = new Date(
    agora.getFullYear(),
    agora.getMonth(),
    1
);

function carregarAtividades() {
    try {
        const salvo = localStorage.getItem(CHAVE_AGENDA);

        if (!salvo) return [];

        const dados = JSON.parse(salvo);

        if (!Array.isArray(dados)) {
            throw new Error("Formato inválido.");
        }

        return dados.filter(atividade =>
            atividade &&
            typeof atividade.titulo === "string" &&
            typeof atividade.materia === "string" &&
            typeof atividade.data === "string" &&
            typeof atividade.hora === "string" &&
            typeof atividade.concluida === "boolean"
        );
    } catch {
        mensagem.textContent =
            "Não foi possível carregar as atividades salvas.";
        return [];
    }
}

function salvarAtividades() {
    try {
        localStorage.setItem(
            CHAVE_AGENDA,
            JSON.stringify(atividades)
        );

        mensagem.textContent = "";
        return true;
    } catch {
        mensagem.textContent =
            "Não foi possível salvar as atividades.";
        return false;
    }
}

// Produz uma data no formato AAAA-MM-DD.
function formatarData(data) {
    const ano = String(data.getFullYear()).padStart(4, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    return ano + "-" + mes + "-" + dia;
}

// Monta os dias e suas atividades.
function renderizarCalendario() {
    const ano = mesExibido.getFullYear();
    const mes = mesExibido.getMonth();

    const nomeMes = mesExibido.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric"
    });

    tituloMes.textContent =
        nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);

    grade.replaceChildren();

    const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
    const diasNoMes = new Date(ano, mes + 1, 0).getDate();

    const totalCelulas =
        Math.ceil((primeiroDiaSemana + diasNoMes) / 7) * 7;

    const hoje = formatarData(new Date());

    for (let indice = 0; indice < totalCelulas; indice++) {
        const data = new Date(
            ano,
            mes,
            indice - primeiroDiaSemana + 1
        );

        const chave = formatarData(data);

        const celula = document.createElement("div");
        celula.className = "calendario-dia";

        if (data.getMonth() !== mes) {
            celula.classList.add("fora-mes");
        }

        if (chave === hoje) {
            celula.classList.add("hoje");
        }

        const numero = document.createElement("time");
        numero.className = "calendario-numero";
        numero.dateTime = chave;
        numero.textContent = String(data.getDate());

        celula.append(numero);

        const atividadesDoDia = atividades
            .filter(atividade => atividade.data === chave)
            .sort((a, b) => a.hora.localeCompare(b.hora));

        atividadesDoDia.forEach(atividade => {
            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "calendario-atividade";

            botao.textContent =
                (atividade.hora ? atividade.hora + " " : "") +
                atividade.titulo;

            botao.title =
                atividade.materia + " - " + atividade.titulo;

            botao.setAttribute(
                "aria-label",
                botao.textContent + "; " +
                atividade.materia + "; " +
                data.toLocaleDateString("pt-BR")
            );

            botao.setAttribute(
                "aria-pressed",
                String(atividade.concluida)
            );

            botao.classList.toggle(
                "concluida",
                atividade.concluida
            );

            botao.addEventListener("click", function () {
                atividade.concluida = !atividade.concluida;

                if (!salvarAtividades()) {
                    atividade.concluida = !atividade.concluida;
                    return;
                }

                botao.classList.toggle(
                    "concluida",
                    atividade.concluida
                );

                botao.setAttribute(
                    "aria-pressed",
                    String(atividade.concluida)
                );
            });

            celula.append(botao);
        });

        grade.append(celula);
    }
}

// Recebe os dados do formulário.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const titulo = document.getElementById(
        "titulo-atividade"
    ).value.trim();

    const materia = document.getElementById(
        "materia-atividade"
    ).value.trim();

    const data = document.getElementById(
        "data-atividade"
    ).value;

    const hora = document.getElementById(
        "hora-atividade"
    ).value;

    if (!titulo || !materia || !data) {
        mensagem.textContent =
            "Preencha atividade, matéria e data.";
        return;
    }

    atividades.push({
        titulo,
        materia,
        data,
        hora,
        concluida: false
    });

    if (!salvarAtividades()) {
        atividades.pop();
        return;
    }

    // Abre o mês da atividade adicionada.
    const [ano, mes] = data.split("-").map(Number);
    mesExibido = new Date(ano, mes - 1, 1);

    formulario.reset();

    mensagem.textContent =
        "Atividade adicionada ao calendário.";

    renderizarCalendario();
});

// Altera o mês exibido.
function mudarMes(deslocamento) {
    mesExibido = new Date(
        mesExibido.getFullYear(),
        mesExibido.getMonth() + deslocamento,
        1
    );

    renderizarCalendario();
}

document.getElementById("mes-anterior").addEventListener(
    "click",
    function () {
        mudarMes(-1);
    }
);

document.getElementById("mes-proximo").addEventListener(
    "click",
    function () {
        mudarMes(1);
    }
);

document.getElementById("calendario-hoje").addEventListener(
    "click",
    function () {
        const hoje = new Date();

        mesExibido = new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            1
        );

        renderizarCalendario();
    }
);

// Exibe o calendário ao abrir a página.
renderizarCalendario();