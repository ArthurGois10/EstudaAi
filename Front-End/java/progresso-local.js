// Progresso salvo somente neste navegador, separado pela conta autenticada.
const progressoLocal = {
    async chave() {
        const { data, error } = await clienteSupabase.auth.getSession();
        if (error || !data.session?.user) throw new Error("Sessão indisponível.");
        return "estudaai-progresso:" + data.session.user.id;
    },

    ler(chave) {
        const salvo = localStorage.getItem(chave);
        if (!salvo) return { catalogo: [], respostas: {} };
        const dados = JSON.parse(salvo);
        if (!dados || !Array.isArray(dados.catalogo) || !dados.respostas || typeof dados.respostas !== "object" || Array.isArray(dados.respostas)) {
            throw new Error("Progresso salvo em formato inválido.");
        }
        return dados;
    },

    id(assunto, questao) {
        // O enunciado mantém a identidade da questão mesmo se a lista for reordenada.
        return JSON.stringify([String(assunto), questao.enunciado]);
    },

    catalogo(questoes) {
        return Object.entries(questoes).flatMap(([assunto, lista]) =>
            lista.map(questao => ({ id: this.id(assunto, questao), assunto }))
        );
    },

    async salvar(questoes, assunto, questao, acertou) {
        const chave = await this.chave();
        const dados = this.ler(chave);
        dados.catalogo = this.catalogo(questoes);
        dados.respostas[this.id(assunto, questao)] = acertou;
        localStorage.setItem(chave, JSON.stringify(dados));
    },

    async consultar() {
        const dados = this.ler(await this.chave());
        const respondidas = dados.catalogo.filter(item => typeof dados.respostas[item.id] === "boolean");
        const assuntos = [...new Set(dados.catalogo.map(item => item.assunto))];
        const modulos = assuntos.filter(assunto => dados.catalogo.filter(item => item.assunto === assunto)
            .every(item => typeof dados.respostas[item.id] === "boolean")).length;
        // Catálogo inicial do projeto; passa a ser calculado pela lista após praticar.
        const total = dados.catalogo.length || 70;
        const acertos = respondidas.filter(item => dados.respostas[item.id]).length;
        return {
            total, realizadas: respondidas.length, acertos, modulos,
            totalModulos: assuntos.length || 14,
            porcentagem: respondidas.length / total * 100,
            porcentagemAcertos: respondidas.length ? acertos / respondidas.length * 100 : 0
        };
    },

    porcentagem(valor) {
        return valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + "%";
    }
};
