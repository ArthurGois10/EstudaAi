const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");
const mensagemLogin = document.getElementById("mensagem-login");
const mensagemCadastro = document.getElementById("mensagem-cadastro");

formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    window.location.assign("dashboard.html");
});

formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const senha = document.getElementById("senha-cadastro").value;
    const confirmacaoSenha = document.getElementById(
        "confirmar-senha-cadastro"
    ).value;

    if (senha !== confirmacaoSenha) {
        mensagemCadastro.textContent = "As senhas não coincidem.";
        return;
    }

    mensagemCadastro.textContent = "As senhas conferem.";
});