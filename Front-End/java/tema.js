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


//Menu recolhível da barra lateral (só aparece em telas pequenas, pelo CSS)
document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector(".sidebar");
    const links = sidebar && sidebar.querySelector(".textos-sidebar");
    if (!links) return;

    links.id = "menu-navegacao";
    const botaoMenu = document.createElement("button");
    botaoMenu.type = "button";
    botaoMenu.className = "botao-menu";
    botaoMenu.setAttribute("aria-controls", "menu-navegacao");
    botaoMenu.innerHTML = '<span class="icone-menu" aria-hidden="true"></span>Menu';
    sidebar.insertBefore(botaoMenu, links);
    document.documentElement.classList.add("menu-recolhivel");

    function alternarMenu(abrir) {
        sidebar.classList.toggle("aberta", abrir);
        botaoMenu.setAttribute("aria-expanded", String(abrir));
    }
    alternarMenu(false);

    botaoMenu.addEventListener("click", function () {
        alternarMenu(!sidebar.classList.contains("aberta"));
    });
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && sidebar.classList.contains("aberta")) {
            alternarMenu(false);
            botaoMenu.focus();
        }
    });
});

//Ligar botao de tema
document.addEventListener("DOMContentLoaded", function () {
    const botaoTema = document.getElementById("botao-tema");
    if (!botaoTema) return;
    botaoTema.checked = document.documentElement.classList.contains("tema-escuro");
    botaoTema.addEventListener("change", function () {
        document.documentElement.classList.toggle("tema-escuro", botaoTema.checked);
        localStorage.setItem(Key_Tema, botaoTema.checked ? "escuro" : "claro");
    });
});