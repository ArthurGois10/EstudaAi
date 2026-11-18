-- Permite que o estudante exclua a própria conta pela tela de Configurações.
-- Execute uma vez no SQL Editor do projeto EstudaAI.
-- O progresso é apagado junto, pela chave estrangeira com "on delete cascade".
create or replace function public.excluir_conta()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
    if auth.uid() is null then
        raise exception 'Sessão inválida.';
    end if;
    delete from auth.users where id = auth.uid();
end;
$$;

revoke execute on function public.excluir_conta() from public, anon;
grant execute on function public.excluir_conta() to authenticated;
