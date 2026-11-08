-- Ajuste aplicado no projeto EstudaAI para manter a função interna de RLS
-- fora do acesso de visitantes e estudantes. O gatilho continua ativo.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
