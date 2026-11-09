// A verificação acontece no Supabase, antes de exibir as páginas internas.
(function () {
    async function verificarSessao() {
        document.documentElement.classList.add("verificando-sessao");
        if (!clienteSupabase) {
            window.location.replace("login.html?erro=sessao");
            return;
        }

        try {
            const { data, error } = await clienteSupabase.auth.getUser();
            if (error || !data.user) {
                const destino = error && error.name !== "AuthSessionMissingError"
                    ? "login.html?erro=sessao"
                    : "login.html";
                window.location.replace(destino);
                return;
            }
            const nomeSalvo = data.user.user_metadata?.nome;
            const nome = typeof nomeSalvo === "string" && nomeSalvo.trim()
                ? nomeSalvo.trim() : "Usuário";
            document.querySelectorAll("[data-nome-usuario]").forEach(function (elemento) {
                elemento.textContent = nome;
            });
            document.documentElement.classList.remove("verificando-sessao");
        } catch {
            window.location.replace("login.html?erro=sessao");
        }
    }

    if (clienteSupabase) {
        clienteSupabase.auth.onAuthStateChange(function (evento) {
            if (evento === "SIGNED_OUT") window.location.replace("login.html");
        });
    }

    const botaoSair = document.getElementById("botao-sair");
    let saindo = false;
    if (botaoSair) {
        botaoSair.addEventListener("click", async function (evento) {
            evento.preventDefault();
            if (saindo || !clienteSupabase) return;
            saindo = true;
            botaoSair.setAttribute("aria-disabled", "true");
            try {
                const { error } = await clienteSupabase.auth.signOut({ scope: "local" });
                if (error) throw error;
                window.location.replace("login.html");
            } catch {
                alert("Não foi possível sair. Verifique a conexão e tente novamente.");
            } finally {
                saindo = false;
                botaoSair.removeAttribute("aria-disabled");
            }
        });
    }

    // Confere a sessão também ao voltar para uma página guardada pelo navegador.
    window.addEventListener("pageshow", function (evento) {
        if (evento.persisted) verificarSessao();
    });
    window.addEventListener("pagehide", function () {
        document.documentElement.classList.add("verificando-sessao");
    });
    verificarSessao();
})();
