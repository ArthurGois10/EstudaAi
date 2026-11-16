-- Progresso dos exercícios por conta. Execute uma vez no SQL Editor do projeto EstudaAI.
create table if not exists public.progresso_respostas (
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    questao_id text not null,
    acertou boolean not null,
    atualizado_em timestamptz not null default now(),
    primary key (user_id, questao_id)
);

alter table public.progresso_respostas enable row level security;

-- Cada estudante lê e grava somente as próprias respostas.
create policy "Ler o próprio progresso" on public.progresso_respostas
    for select to authenticated using ((select auth.uid()) = user_id);
create policy "Registrar o próprio progresso" on public.progresso_respostas
    for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Atualizar o próprio progresso" on public.progresso_respostas
    for update to authenticated
    using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.progresso_respostas from anon;
grant select, insert, update on public.progresso_respostas to authenticated;
