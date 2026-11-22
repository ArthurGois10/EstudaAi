// Progresso guardado no Supabase, por conta. Este navegador mantém uma cópia
// para funcionar sem conexão e reenvia depois o que ficou pendente.
const progressoLocal = {
    async usuario() {
        const { data, error } = await clienteSupabase.auth.getSession();
        if (error || !data.session?.user) throw new Error("Sessão indisponível.");
        return data.session.user.id;
    },

    chave(usuario) {
        return "estudaai-progresso:" + usuario;
    },

    ler(chave) {
        const salvo = localStorage.getItem(chave);
        if (!salvo) return { respostas: {}, pendentes: [] };
        const dados = JSON.parse(salvo);
        if (!dados || !dados.respostas || typeof dados.respostas !== "object" || Array.isArray(dados.respostas)) {
            throw new Error("Progresso salvo em formato inválido.");
        }
        // Respostas gravadas antes da sincronização ainda não foram enviadas.
        const pendentes = Array.isArray(dados.pendentes) ? dados.pendentes : Object.keys(dados.respostas);
        const resultado = { respostas: dados.respostas, pendentes };
        this.migrar(resultado);
        return resultado;
    },

    gravar(chave, dados) {
        const texto = JSON.stringify(dados);
        // Regravar o mesmo conteúdo dispararia avisos desnecessários nas outras abas.
        if (localStorage.getItem(chave) !== texto) localStorage.setItem(chave, texto);
    },

    id(assunto, questao) {
        // Id fixo da questão (questoes.js): não muda se o enunciado for corrigido ou a lista reordenada.
        return questao.id;
    },

    // Formato antigo do id (assunto + enunciado), usado só para converter respostas já salvas.
    idAntigo(assunto, questao) {
        return JSON.stringify([String(assunto), questao.enunciado]);
    },

    // Passa as respostas salvas no formato antigo para o id fixo e marca para envio ao banco.
    migrar(dados) {
        Object.entries(questoes).forEach(([assunto, lista]) => lista.forEach(questao => {
            const antigo = this.idAntigo(assunto, questao);
            if (typeof dados.respostas[antigo] !== "boolean") return;
            if (typeof dados.respostas[questao.id] !== "boolean") {
                dados.respostas[questao.id] = dados.respostas[antigo];
                if (!dados.pendentes.includes(questao.id)) dados.pendentes.push(questao.id);
            }
            delete dados.respostas[antigo];
        }));
        dados.pendentes = dados.pendentes.filter(id => typeof dados.respostas[id] === "boolean");
    },

    catalogo() {
        return Object.entries(questoes).flatMap(([assunto, lista]) =>
            lista.map(questao => ({ id: this.id(assunto, questao), assunto }))
        );
    },

    async enviarPendentes(usuario, dados) {
        const linhas = dados.pendentes
            .filter(id => typeof dados.respostas[id] === "boolean")
            .map(id => ({
                user_id: usuario,
                questao_id: id,
                acertou: dados.respostas[id],
                atualizado_em: new Date().toISOString()
            }));
        if (linhas.length) {
            const { error } = await clienteSupabase.from("progresso_respostas").upsert(linhas);
            if (error) throw error;
        }
        dados.pendentes = [];
    },

    // Envia o que falta e passa a usar as respostas do banco, que valem para qualquer dispositivo.
    async sincronizar(usuario, dados) {
        await this.enviarPendentes(usuario, dados);
        const { data, error } = await clienteSupabase
            .from("progresso_respostas")
            .select("questao_id, acertou")
            .order("questao_id");
        if (error) throw error;
        dados.respostas = Object.fromEntries(data.map(linha => [linha.questao_id, linha.acertou]));
        // Respostas do banco ainda no formato antigo ganham uma linha com o id fixo.
        this.migrar(dados);
        await this.enviarPendentes(usuario, dados);
    },

    async salvar(assunto, questao, acertou) {
        const usuario = await this.usuario();
        const chave = this.chave(usuario);
        const dados = this.ler(chave);
        const id = this.id(assunto, questao);
        dados.respostas[id] = acertou;
        if (!dados.pendentes.includes(id)) dados.pendentes.push(id);
        this.gravar(chave, dados);
        try {
            await this.enviarPendentes(usuario, dados);
            this.gravar(chave, dados);
        } catch {
            // Sem conexão: a resposta fica pendente e é enviada na próxima sincronização.
        }
    },

    async consultar() {
        const usuario = await this.usuario();
        const chave = this.chave(usuario);
        const dados = this.ler(chave);
        let sincronizado = true;
        try {
            await this.sincronizar(usuario, dados);
        } catch {
            sincronizado = false;
        }
        this.gravar(chave, dados);

        const catalogo = this.catalogo();
        const respondidas = catalogo.filter(item => typeof dados.respostas[item.id] === "boolean");
        const assuntos = [...new Set(catalogo.map(item => item.assunto))];
        const modulos = assuntos.filter(assunto => catalogo.filter(item => item.assunto === assunto)
            .every(item => typeof dados.respostas[item.id] === "boolean")).length;
        const acertos = respondidas.filter(item => dados.respostas[item.id]).length;
        return {
            total: catalogo.length, realizadas: respondidas.length, acertos, modulos,
            totalModulos: assuntos.length,
            porcentagem: respondidas.length / catalogo.length * 100,
            porcentagemAcertos: respondidas.length ? acertos / respondidas.length * 100 : 0,
            sincronizado
        };
    },

    porcentagem(valor) {
        return valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + "%";
    }
};
