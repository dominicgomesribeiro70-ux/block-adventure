# Google Sign-In + Nick definitivo — projeto Block Adventure

O fluxo do jogo já usa Supabase Auth com `signInWithOAuth({provider:'google'})` e registro permanente de Nick único, case-insensitive. O projeto Supabase `Block Adventure Feedback` foi criado em `sa-east-1`; as tabelas `profiles` e `feedback_rate_limits`, políticas RLS e RPCs foram instaladas. A chave publishable/anon e URL são públicas e estão em `account-config.js`. Nenhuma `service_role` está no cliente. Por segurança, `googleAuthReady` continua `false` e o login Google permanece desligado até configurar e testar o OAuth e conhecer o domínio HTTPS final.

## Google OAuth (requer sua conta Google Cloud)

1. Publique o jogo num endereço HTTPS definitivo, por exemplo `https://jogo.seudominio.com`. Google OAuth web não funciona adequadamente a partir de `file://`; defina esse host público primeiro.
2. No [Google Cloud Console](https://console.cloud.google.com/auth/overview), selecione/crie um projeto, configure o Google Auth Platform (tela de consentimento, público/teste ou produção e dados de marca) e os escopos `openid`, `email`, `profile`.
3. Em Clients, crie um OAuth Client ID do tipo **Web application**. Em **Authorized JavaScript origins**, adicione a origem HTTPS do jogo (sem caminho, por exemplo `https://jogo.seudominio.com`).
4. Como **Authorized redirect URI**, adicione exatamente `https://bebdtyctjutagonlhafr.supabase.co/auth/v1/callback`.
5. No painel Supabase do projeto `bebdtyctjutagonlhafr`, abra Authentication → Sign In / Providers → Google; habilite o provedor e insira Client ID e Client Secret do Google Cloud. Guarde o Client Secret somente no painel Supabase; nunca no jogo, no repo ou no chat.
6. Em Authentication → URL Configuration, defina o Site URL como origem do jogo, por exemplo `https://jogo.seudominio.com`, e adicione a URL exata de retorno do jogo à Redirect URLs (por exemplo `https://jogo.seudominio.com/**`). Restrinja à produção; inclua localhost só em ambiente de teste.
7. Em `account-config.js`, troque `googleAuthReady` para `true`, mantenha a URL e chave pública já fornecidas e recompile o PWA/HTML. A chave `anon`/publishable não é segredo; nunca substitua por service_role.
8. Teste login Google real, registro de Nick, Nick duplicado em caixa diferente, logout e retorno ao mesmo domínio. O nickname deve permanecer definitivo.

O redirect callback do Google Supabase para este projeto é:

`https://bebdtyctjutagonlhafr.supabase.co/auth/v1/callback`

A origem HTTPS final não foi definida/publicada ainda, então não habilitei o login para não apresentar uma tela Google que falha. A interface já preserva modo local enquanto `googleAuthReady` for `false`.

Instruções oficiais: [Supabase — Sign in with Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) e [URL configuration](https://supabase.com/docs/guides/auth/redirect-urls).
