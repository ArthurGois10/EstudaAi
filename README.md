# Estuda Aí

Plataforma web de estudos para estudantes de diferentes níveis de ensino. Reúne exercícios com
correção e explicação, acompanhamento do progresso, agenda, anotações e conteúdos organizados
por matéria em um só lugar.

PI: Desenvolvimento de Sistemas Web, Engenharia da Computação,
PUC-Campinas, 2º semestre de 2026. Turma 102. Professor: Fernando Luiz de Almeida Silveira.

## Grupo MMAT – Métodos Modernos de Automação e Tecnologia

- Arthur Henrique Reis Góis (RA 26006532)
- Danilo da Silva Messias (RA 26011451)
- Davi Fadin Beraldo (RA 26006779)
- Felipe Vilela Bian (RA 26011606)
- Vinícius dos Santos Urushima Pereira (RA 26008465)

## O que o site faz

Páginas públicas
- Início e Explorar: apresentação da plataforma, das matérias e dos recursos.
- Login e cadastro, com validação dos campos e requisitos mínimos de senha.

Área do aluno (exige login)
- Início: saudação com o nome e recomendações a partir das matérias de interesse.
- Explorar: matérias e assuntos com filtro por nível de ensino. Cada card abre os Exercícios
  já na matéria e no assunto escolhidos.
- Exercícios: escolha de matéria e assunto, 84 questões com correção imediata e explicação,
  organizadas em 7 matérias e 28 assuntos por nível de ensino.
- Progresso: questões realizadas, módulos concluídos e taxa de acertos.
- Agenda: calendário mensal com cadastro e conclusão de atividades.
- Anotações: criar, editar, excluir e filtrar por matéria.
- Meus conteúdos: lista com busca e filtro por tipo, mostrando as anotações do aluno e alguns
  materiais de exemplo.
- Configurações: nome, nível de ensino, matérias de interesse, tema escuro, tamanho do texto,
  troca de senha, saída e exclusão da conta.

## Tecnologias

- HTML5, CSS3 e JavaScript puro, sem frameworks.
- Supabase: autenticação, banco de dados PostgreSQL e regras de acesso por conta
  (biblioteca supabase-js 2.119.0).
- sessionStorage e localStorage para dados temporários e para o uso sem conexão.
- Figma (protótipo), Jira (Scrum e Kanban, espaço MMAT-k) e GitHub (versionamento).

## Como executar

Abra `Front-End/login.html` pelo Live Server do VS Code e mantenha a internet conectada.
O cadastro e o login usam o Supabase Auth do projeto EstudaAI.
A biblioteca do navegador está fixada na versão 2.119.0.

- Cadastre uma conta para entrar no dashboard. A confirmação de e-mail está desativada para os testes.
- Recarregar uma página mantém a sessão. Use Configurações > Sair para encerrá-la neste navegador.
- Sem sessão válida, as páginas internas voltam para o login.
- A chave em `java/supabase.js` é publicável. Chaves secretas e senha administrativa não entram no site.
- Os ajustes de permissão aplicados no banco estão registrados em `supabase/seguranca.sql`.

### Banco de dados

O progresso dos exercícios fica na tabela `progresso_respostas` do Supabase, criada
por `supabase/progresso.sql` (execute uma vez no SQL Editor do projeto). Sem conexão,
as respostas ficam neste navegador e são enviadas na próxima sincronização.

Em Configurações, o nome e o nível de ensino ficam na conta do Supabase, e a troca de
senha segue os mesmos requisitos do cadastro. A exclusão de conta usa a função
`excluir_conta`, criada por `supabase/excluir-conta.sql` (execute uma vez no SQL Editor);
ela apaga a conta e o progresso no banco.

Agenda, anotações, foto, matérias de interesse, tamanho do texto e notificações ainda
usam o armazenamento local. Esses registros ainda não estão separados por conta nem
sincronizados com o banco.

## Estrutura

    Front-End/
      *.html        páginas do site
      java/         um arquivo JavaScript por página da área do aluno, mais questoes.js,
                    materias.js, sessao.js, supabase.js e progresso-local.js (compartilhados)
      style/        style.css (páginas públicas), style2.css (área do aluno)
                    e tema-escuro.css
      images/       imagens e ícones
    supabase/
      progresso.sql       tabela de progresso e regras de acesso
      seguranca.sql       ajustes de permissão
      excluir-conta.sql   função de exclusão de conta

## Implementações futuras

Funcionalidades
- Salvar agenda, anotações e preferências no banco de dados, para acompanhar o aluno em
  qualquer dispositivo.
- Editar e excluir atividades da agenda e enviar lembretes de prazos.
- Materiais reais em Meus conteúdos, com envio de arquivos e links pelo aluno.
- Recuperação de senha por e-mail.

Interface
- Páginas de Contato e Planos (a de Planos depende de um back-end de pagamento).

Expansão e novas versões
- Cadastro de questões pela interface e ampliação do banco de exercícios.
- Recursos de IA para recomendar conteúdos e integração com calendários de universidades.
- Aplicativo nativo e planos de assinatura, conforme o modelo de negócio.

Segurança e desempenho
- Confirmação de e-mail obrigatória e endereço do site cadastrado no Supabase antes de
  abrir o site ao público.
- Carregar o banco de questões sob demanda, em vez de todas as questões em cada página.
