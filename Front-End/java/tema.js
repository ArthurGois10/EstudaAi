const Key_Tema = "estudaai-tema";
const Key_Tam_Tex = "estudaai-tamanho-texto";
const Key_Perfil = "estudaai-perfil";

const tamanhoTexto = {
    pequeno: "14px",
    medio: "16px",
    grande: "18px"
};


//Aplicar tema/tamanho de texto salvo
if (localStorage.getItem(Key_Tema) === "escuro") {
    document.documentElement.classList.add("tema-escuro");
}

const tamanhoSalvo = localStorage.getItem(Key_Tam_Tex);
if (tamanhoTexto[tamanhoSalvo]) {
    document.documentElement.style.fontSize = tamanhoTexto[tamanhoSalvo];
}


//Nome do usuario/ligar bot de tema
document.addEventListener("DOMContentLoaded", function () {
    const perfil = JSON.parse(localStorage.getItem(Key_Perfil)) || {};
    const titulo = document.querySelector("main h1");

    if (perfil.nome && titulo) {
        titulo.textContent = titulo.textContent.replace("Usuário", perfil.nome);
    }

    const botaoTema = document.getElementById("botao-tema");
    if (!botaoTema) return;
    botaoTema.checked = document.documentElement.classList.contains("tema-escuro");
    botaoTema.addEventListener("change", function () {
        document.documentElement.classList.toggle("tema-escuro", botaoTema.checked);
        localStorage.setItem(Key_Tema, botaoTema.checked ? "escuro" : "claro");
    });
});