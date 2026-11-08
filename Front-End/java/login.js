const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");
const mensagemLogin = document.getElementById("mensagem-login");
const mensagemCadastro = document.getElementById("mensagem-cadastro");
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

formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    window.location.assign("dashboard.html");
});

formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (!validarSenha()) {
        campoSenha.reportValidity();
        return;
    }

    if (campoSenha.value !== campoConfirmacao.value) {
        mensagemCadastro.textContent = "As senhas não coincidem.";
        return;
    }

    window.location.assign("dashboard.html");
});

validarSenha();
