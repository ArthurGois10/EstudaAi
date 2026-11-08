// A chave publicável identifica o projeto; as permissões do banco controlam o acesso.
const clienteSupabase = window.supabase
    ? window.supabase.createClient(
        "https://bovyudtbcrrghyfdmxhr.supabase.co",
        "sb_publishable_e8nczQ9GqSYcwDDsvjUJ_w_tBm-V4ZJ"
    )
    : null;

function mensagemErroAuth(erro) {
    const mensagens = {
        invalid_credentials: "E-mail ou senha incorretos.",
        email_not_confirmed: "Confirme seu e-mail antes de entrar.",
        user_already_exists: "Este e-mail já está cadastrado. Entre na sua conta.",
        email_exists: "Este e-mail já está cadastrado. Entre na sua conta.",
        email_address_invalid: "Informe um e-mail válido.",
        weak_password: "A senha não atende aos requisitos. Confira os itens indicados.",
        signup_disabled: "O cadastro está indisponível no momento.",
        over_request_rate_limit: "Muitas tentativas. Aguarde um pouco e tente novamente.",
        over_email_send_rate_limit: "Aguarde um pouco antes de tentar cadastrar novamente."
    };
    return mensagens[erro.code] || "Não foi possível concluir. Verifique a conexão e tente novamente.";
}
