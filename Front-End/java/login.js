const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");
const mensagemLogin = document.getElementById("mensagem-login");
const mensagemCadastro = document.getElementById("mensagem-cadastro");
const campoNomeCadastro = document.getElementById("nome-cadastro");
const campoSenha = document.getElementById("senha-cadastro");
const campoConfirmacao = document.getElementById("confirmar-senha-cadastro");

const requisitosSenha = [
    { id: "requisito-tamanho", verificar: senha => Array.from(senha).length >= 8 },
    { id: "requisito-maiuscula", verificar: senha => /\p{Lu}/u.test(senha) },
    { id: "requisito-numero", verificar: senha => /[0-9]/.test(senha) },
    { id: "requisito-especial", verificar: senha => /[^\p{L}\p{N}\s]/u.test(senha) }
];

function validarSenha() {
    const senha = campoSenha.value;
    let todosCumpridos = true;

    requisitosSenha.forEach(function (requisito) {
        const cumprido = requisito.verificar(senha);
        const item = document.getElementById(requisito.id);
        const indicador = item.querySelector("span");
        const simbolo = cumprido ? "✓" : "○";

        item.classList.toggle("cumprido", cumprido);
        if (indicador.textContent !== simbolo) {
            indicador.textContent = simbolo;
            indicador.setAttribute("aria-label", cumprido ? "Cumprido" : "Pendente");
        }
        if (!cumprido) todosCumpridos = false;
    });

    campoSenha.setCustomValidity(senha && !todosCumpridos
        ? "A senha precisa cumprir todos os requisitos indicados."
        : "");
    return todosCumpridos;
}

campoSenha.addEventListener("input", function () {
    validarSenha();
    mensagemCadastro.textContent = "";
});
campoSenha.addEventListener("change", validarSenha);

campoConfirmacao.addEventListener("input", function () {
    mensagemCadastro.textContent = "";
});

function validarNome() {
    campoNomeCadastro.setCustomValidity(campoNomeCadastro.value.trim()
        ? "" : "Digite seu nome.");
    return campoNomeCadastro.checkValidity();
}

campoNomeCadastro.addEventListener("input", function () {
    validarNome();
    mensagemCadastro.textContent = "";
});

let enviandoAcesso = false;

async function enviarAcesso(formulario, cadastro) {
    if (enviandoAcesso) return;
    const mensagem = cadastro ? mensagemCadastro : mensagemLogin;
    mensagem.textContent = "";

    if (cadastro && !validarNome()) {
        campoNomeCadastro.reportValidity();
        return;
    }
    if (cadastro && !validarSenha()) {
        campoSenha.reportValidity();
        return;
    }
    if (cadastro && campoSenha.value !== campoConfirmacao.value) {
        mensagemCadastro.textContent = "As senhas não coincidem.";
        return;
    }
    if (!clienteSupabase) {
        mensagem.textContent = "Não foi possível conectar. Verifique a conexão e recarregue a página.";
        return;
    }

    const email = document.getElementById(cadastro ? "email-cadastro" : "email-login").value.trim();
    const senha = cadastro ? campoSenha.value : document.getElementById("senha-login").value;
    const botoes = document.querySelectorAll(".login button[type='submit']");
    enviandoAcesso = true;
    botoes.forEach(botao => botao.disabled = true);
    mensagem.textContent = cadastro ? "Criando sua conta..." : "Entrando...";

    try {
        const resposta = cadastro
            ? await clienteSupabase.auth.signUp({
                email,
                password: senha,
                options: {
                    data: {
                        nome: campoNomeCadastro.value.trim(),
                        data_nascimento: document.getElementById("data").value || null
                    }
                }
            })
            : await clienteSupabase.auth.signInWithPassword({ email, password: senha });

        if (resposta.error) {
            mensagem.textContent = mensagemErroAuth(resposta.error);
            return;
        }
        if (!resposta.data.session) {
            mensagem.textContent = "Confira seu e-mail para confirmar o cadastro e depois entre na sua conta.";
            return;
        }
        window.location.assign("dashboard.html");
    } catch {
        mensagem.textContent = "Não foi possível conectar. Verifique a conexão e tente novamente.";
    } finally {
        enviandoAcesso = false;
        botoes.forEach(botao => botao.disabled = false);
    }
}

formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();
    enviarAcesso(formLogin, false);
});
formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();
    enviarAcesso(formCadastro, true);
});

if (new URLSearchParams(window.location.search).get("erro") === "sessao") {
    mensagemLogin.textContent = "Não foi possível verificar sua sessão. Confira a conexão e entre novamente.";
}

validarSenha();
