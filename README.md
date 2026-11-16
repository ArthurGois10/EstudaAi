Linkar js

    Inicio

    Conteudos
        Conteudos clicados

    Exercicios
        Exercicios feitos
        
    Config
        Nome
        email
        nivel ensino
        foto
        Materias selecionadas
        tema escuro
        tamanho do texto
        lembretes estudo
        senha


## Cadastro e login com Supabase

Abra `Front-End/login.html` pelo Live Server do VS Code e mantenha a internet conectada.
O cadastro e o login usam o Supabase Auth do projeto EstudaAI.
A biblioteca do navegador está fixada na versão 2.119.0.

- Cadastre uma conta para entrar no dashboard. A confirmação de e-mail está desativada para os testes.
- Recarregar uma página mantém a sessão. Use Configurações > Sair para encerrá-la neste navegador.
- Sem sessão válida, as páginas internas voltam para o login.
- A chave em `java/supabase.js` é publicável. Chaves secretas e senha administrativa não entram no site.
- Os ajustes de permissão aplicados no banco estão registrados em `supabase/seguranca.sql`.

O progresso dos exercícios fica na tabela `progresso_respostas` do Supabase, criada
por `supabase/progresso.sql` (execute uma vez no SQL Editor do projeto). Sem conexão,
as respostas ficam neste navegador e são enviadas na próxima sincronização.

Perfil, agenda e anotações ainda usam o armazenamento local anterior. Esses registros
ainda não estão separados por conta nem sincronizados com o banco.
A tela de Configurações também tem pendências anteriores na edição de perfil e senha.
