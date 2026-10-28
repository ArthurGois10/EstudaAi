const Key_Materias = "estudaai-materias";
const Key_Notificacao = "estudaai-notificacoes";
const Key_Foto = "estudaai-foto";

const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoNivel = document.getElementById("nivel");
const botSalvaPerf = document.getElementById("botao-salvar-perfil");
const mensagemPerfil = document.getElementById("mensagem-perfil");

const fotoPerfil = document.getElementById("foto-perfil");
const botaoFoto = document.getElementById("botao-foto");
const arquivoFoto = document.getElementById("arquivo-foto");

const escolhaMateria = document.querySelectorAll("#materias-config input");
const tamanhoTexto = document.getElementById("tamanho-texto");
const notifConteudos = document.getElementById("notif-conteudos");
const notifLembretes = document.getElementById("notif-lembretes");

const botaoSenha = document.getElementById("botao-senha");
const formSenha = document.getElementById("form-senha");
const mensagemSenha = document.getElementById("mensagem-senha");
const botaoExcluir = document.getElementById("botao-excluir");

function lerJSON(chave, padrao) {
    return JSON.parse(localStorage.getItem(chave)) || padrao;
}


//Perfil
const perfil = lerJSON(CHAVE_PERFIL, {});
campoNome.value = perfil.nome || "";
campoEmail.value = perfil.email || "";
if (perfil.nivel) campoNivel.value = perfil.nivel;

botSalvaPerf.addEventListener("click", function () {
    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();

    if (email !== "" && !campoEmail.checkValidity()) {
        mensagemPerfil.textContent = "Digite um email válido.";
        mensagemPerfil.className = "mensagem-config erro";
        return;
    }

    localStorage.setItem(CHAVE_PERFIL, JSON.stringify({
        nome: nome,
        email: email,
        nivel: campoNivel.value
    }));

    document.querySelector("main h1").textContent = "Olá, " + (nome || "Usuário") + "!";
    mensagemPerfil.textContent = "Alterações salvas!";
    mensagemPerfil.className = "mensagem-config sucesso";
});


//Foto do perfil
const fotoSalva = localStorage.getItem(Key_Foto);
if (fotoSalva) fotoPerfil.src = fotoSalva;

botaoFoto.addEventListener("click", function () {
    arquivoFoto.click();
});

arquivoFoto.addEventListener("change", function () {
    const arquivo = arquivoFoto.files[0];
    if (!arquivo) return;

    if (arquivo.size > 1024 * 1024) {
        alert("Escolha uma imagem de até 1 MB");
        return;
    }

    const leitor = new FileReader();
    leitor.addEventListener("load", function () {
        fotoPerfil.src = leitor.result;
        localStorage.setItem(Key_Foto, leitor.result);
    });
    leitor.readAsDataURL(arquivo);
});

//Matérias de interesse
const materiasSalvas = lerJSON(Key_Materias, []);

escolherMateria.forEach(function (checkbox) {
    const nomeMateria = checkbox.parentElement.textContent.trim();
    checkbox.checked = materiasSalvas.includes(nomeMateria);

    checkbox.addEventListener("change", function () {
        const marcadas = [];
        escolherMateria.forEach(function (item) {
            if(item.checked) marcadas.push (item.parentElement.textContent.trim());
        });
        localStorage.setItem(Key_Materias, JSON.stringify(marcadas));
    });
});

//Tam do textto
tamanhoTexto.value = localStorage.getItem(CHAVE_TAMANHO_TEXTO) || "medio";

tamanhoTexto.addEventListener("change", function () {
    document.documentElement.style.fontSize = TAMANHOS_TEXTO[tamanhoTexto.value];
    localStorage.setItem(CHAVE_TAMANHO_TEXTO, tamanhoTexto.value);
});

//Notificaçoes
const notificacoes = lerJSON(Key_Notificacao, { conteudos: true, lembretes: false });
notifConteudos.checked = notificacoes.conteudos;
notifLembretes.checked = notificacoes.lembretes;

function salvarNotificacoes() {
    localStorage.setItem(Key_Notificacao, JSON.stringify({
        conteudos: notifConteudos.checked,
        lembretes: notifLembretes.checked
    }));
}

notifConteudos.addEventListener("change", salvarNotificacoes);
notifLembretes.addEventListener("change", salvarNotificacoes);


//Alterar senha
botaoSenha.addEventListener("click", function () {
    formSenha.hidden = !formSenha.hidden;
    if (!formSenha.hidden) document.getElementById("nova-senha").focus();
});
formSenha.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const novaSenha = document.getElementById("nova-senha").value;
    const confirmacao = document.getElementById("confirmar-senha").value;

    if (novaSenha !== confirmacao) {
        mensagemSenha.textContent = "As senhas não coincidem";
        mensagemSenha.className = "mensagem-config erro";
        return;
    }

    formSenha.reset();
    mensagemSenha.textContent = "Senha alterada com sucesso!";
    mensagemSenha.className = "mensagem-config sucesso";
});


//excluir conta
botaoExcluir.addEventListener("click", function () {
    const confirmou = confirm("Tem certeza que deseja excluir a conta? Todos os seus dados salvos serão apagados");
    if (!confirmou) return;

    Object.keys(localStorage).forEach(function (chave) {
        if (chave.startsWith("estudaai")) localStorage.removeItem(chave);
    });

    window.location.assign("index.html");
});
