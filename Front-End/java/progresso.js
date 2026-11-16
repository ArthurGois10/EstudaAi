// As porcentagens consideram questões distintas respondidas, mesmo quando há erro.
async function mostrarProgresso() {
    try {
        const resumo = await progressoLocal.consultar();
        const porcentagem = progressoLocal.porcentagem(resumo.porcentagem);
        document.getElementById("porc-progresso-geral").textContent = porcentagem;
        document.getElementById("barra-progresso-geral").style.width = resumo.porcentagem + "%";
        document.getElementById("modulos-concluidos").textContent = resumo.modulos + " de " + resumo.totalModulos + " módulos";
        document.getElementById("barra-modulos").style.width = resumo.modulos / resumo.totalModulos * 100 + "%";
        document.getElementById("porc-conteudos").textContent = resumo.acertos + " de " + resumo.realizadas + " — " + progressoLocal.porcentagem(resumo.porcentagemAcertos);
        document.getElementById("barra-conteudos").style.width = resumo.porcentagemAcertos + "%";
        document.getElementById("porc-exercicios").textContent = resumo.realizadas + " de " + resumo.total + " — " + porcentagem;
        document.getElementById("barra-exercicios").style.width = resumo.porcentagem + "%";
        document.getElementById("resumo-progresso").textContent = "Cada questão conta uma vez, mesmo ao repetir. Um módulo corresponde a todas as questões de um assunto. Os acertos consideram sua última resposta."
            + (resumo.sincronizado ? " Seu progresso está salvo na sua conta." : " Sem conexão com o servidor: mostrando o progresso salvo neste navegador.");
    } catch {
        ["porc-progresso-geral", "modulos-concluidos", "porc-conteudos", "porc-exercicios"].forEach(id => {
            document.getElementById(id).textContent = "Indisponível";
        });
        document.getElementById("resumo-progresso").textContent = "Não foi possível carregar o progresso. Recarregue a página para tentar novamente.";
    }
}
mostrarProgresso();
window.addEventListener("pageshow", evento => { if (evento.persisted) mostrarProgresso(); });
window.addEventListener("storage", evento => {
    if (!evento.key || evento.key.startsWith("estudaai-progresso:")) mostrarProgresso();
});
