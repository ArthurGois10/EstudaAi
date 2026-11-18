// As constantes Key_Perfil, Key_Tam_Tex e tamanhoTexto vêm do tema.js.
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
const seletorTamanho = document.getElementById("tamanho-texto");
const notifConteudos = document.getElementById("notif-conteudos");
const notifLembretes = document.getElementById("notif-lembretes");

const botaoSenha = document.getElementById("botao-senha");
const formSenha = document.getElementById("form-senha");
const campoNovaSenha = document.getElementById("nova-senha");
const campoConfirmaSenha = document.getElementById("confirmar-senha");
const mensagemSenha = document.getElementById("mensagem-senha");
const botaoExcluir = document.getElementById("botao-excluir");

function lerJSON(chave, padrao) {
    try {
        return JSON.parse(localStorage.getItem(chave)) || padrao;
    } catch {
        return padrao;
    }
}

function mostrarMensagem(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.className = "mensagem-config " + tipo;
}


//Perfil: nome e nível de ensino ficam na conta do Supabase
async function carregarPerfil() {
    try {
        const { data, error } = await clienteSupabase.auth.getUser();
        if (error || !data.user) throw error;
        const dados = data.user.user_metadata || {};
        campoNome.value = dados.nome || "";
        campoEmail.value = data.user.email || "";
        if (dados.nivel) campoNivel.value = dados.nivel;
    } catch {
        mostrarMensagem(mensagemPerfil, "Não foi possível carregar seu perfil. Recarregue a página.", "erro");
    }
}
carregarPerfil();

let salvandoPerfil = false;
botSalvaPerf.addEventListener("click", async function () {
    if (salvandoPerfil) return;
    const nome = campoNome.value.trim();

    if (!nome) {
        mostrarMensagem(mensagemPerfil, "Digite seu nome.", "erro");
        campoNome.focus();
        return;
    }

    salvandoPerfil = true;
    botSalvaPerf.disabled = true;
    mostrarMensagem(mensagemPerfil, "Salvando...", "");
    try {
        const { error } = await clienteSupabase.auth.updateUser({ data: { nome, nivel: campoNivel.value } });
        if (error) throw error;
        document.querySelectorAll("[data-nome-usuario]").forEach(function (elemento) {
            elemento.textContent = nome;
        });
        mostrarMensagem(mensagemPerfil, "Alterações salvas!", "sucesso");
    } catch {
        mostrarMensagem(mensagemPerfil, "Não foi possível salvar. Verifique a conexão e tente novamente.", "erro");
    } finally {
        salvandoPerfil = false;
        botSalvaPerf.disabled = false;
    }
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
        try {
            localStorage.setItem(Key_Foto, leitor.result);
            fotoPerfil.src = leitor.result;
        } catch {
            alert("Não foi possível salvar a foto neste navegador. Tente uma imagem menor.");
        }
    });
    leitor.readAsDataURL(arquivo);
});

//Matérias de interesse
const materiasSalvas = lerJSON(Key_Materias, []);

escolhaMateria.forEach(function (checkbox) {
    const nomeMateria = checkbox.parentElement.textContent.trim();
    checkbox.checked = materiasSalvas.includes(nomeMateria);

    checkbox.addEventListener("change", function () {
        const marcadas = [];
        escolhaMateria.forEach(function (item) {
            if (item.checked) marcadas.push(item.parentElement.textContent.trim());
        });
        localStorage.setItem(Key_Materias, JSON.stringify(marcadas));
    });
});

//Tamanho do texto
seletorTamanho.value = tamanhoTexto[localStorage.getItem(Key_Tam_Tex)] ? localStorage.getItem(Key_Tam_Tex) : "medio";

seletorTamanho.addEventListener("change", function () {
    document.documentElement.style.fontSize = tamanhoTexto[seletorTamanho.value];
    localStorage.setItem(Key_Tam_Tex, seletorTamanho.value);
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


//Alterar senha: mesmos requisitos do cadastro
const requisitosNovaSenha = [
    senha => Array.from(senha).length >= 8,
    senha => /\p{Lu}/u.test(senha),
    senha => /[0-9]/.test(senha),
    senha => /[^\p{L}\p{N}\s]/u.test(senha)
];

botaoSenha.addEventListener("click", function () {
    formSenha.hidden = !formSenha.hidden;
    if (!formSenha.hidden) campoNovaSenha.focus();
});

let salvandoSenha = false;
formSenha.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    if (salvandoSenha) return;

    const novaSenha = campoNovaSenha.value;

    if (!requisitosNovaSenha.every(requisito => requisito(novaSenha))) {
        mostrarMensagem(mensagemSenha, "A senha precisa ter pelo menos 8 caracteres, uma letra maiúscula, um número e um caractere especial.", "erro");
        return;
    }
    if (novaSenha !== campoConfirmaSenha.value) {
        mostrarMensagem(mensagemSenha, "As senhas não coincidem.", "erro");
        return;
    }

    salvandoSenha = true;
    const botaoEnviar = formSenha.querySelector("button[type='submit']");
    botaoEnviar.disabled = true;
    mostrarMensagem(mensagemSenha, "Salvando...", "");
    try {
        const { error } = await clienteSupabase.auth.updateUser({ password: novaSenha });
        if (error) {
            mostrarMensagem(mensagemSenha, error.code === "same_password"
                ? "A nova senha precisa ser diferente da atual."
                : mensagemErroAuth(error), "erro");
            return;
        }
        formSenha.reset();
        mostrarMensagem(mensagemSenha, "Senha alterada com sucesso!", "sucesso");
    } catch {
        mostrarMensagem(mensagemSenha, "Não foi possível alterar a senha. Verifique a conexão e tente novamente.", "erro");
    } finally {
        salvandoSenha = false;
        botaoEnviar.disabled = false;
    }
});


//Excluir conta: a função excluir_conta (supabase/excluir-conta.sql) apaga a conta e o progresso no banco
let excluindo = false;
botaoExcluir.addEventListener("click", async function () {
    if (excluindo) return;
    const confirmou = confirm("Tem certeza que deseja excluir a conta? Sua conta e todos os seus dados salvos serão apagados.");
    if (!confirmou) return;

    excluindo = true;
    botaoExcluir.disabled = true;
    try {
        const { error } = await clienteSupabase.rpc("excluir_conta");
        if (error) throw error;

        Object.keys(localStorage).forEach(function (chave) {
            if (chave.startsWith("estudaai")) localStorage.removeItem(chave);
        });
        await clienteSupabase.auth.signOut({ scope: "local" });
        window.location.replace("login.html");
    } catch {
        alert("Não foi possível excluir a conta agora. Verifique a conexão e tente novamente.");
        excluindo = false;
        botaoExcluir.disabled = false;
    }
});
