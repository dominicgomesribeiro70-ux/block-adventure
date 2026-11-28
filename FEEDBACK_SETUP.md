# Enviar Sugestão — Block Adventure

## O que está implementado no cliente

A coluna `Enviar Sugestão` está ligada ao menu principal e ao menu de pausa. Inclui 13 categorias, campo de nome opcional, texto até 3.000 caracteres, contador, indicador real de envio, feedback de erro/sucesso, honeypot e controle de estado. Sucesso só aparece quando a Edge Function retorna HTTP de sucesso e `{ "ok": true }`; em erro ou falha de rede a mensagem digitada fica no formulário. Teclado Tab/Escape e navegação pelos controles já visíveis no jogo incluem os campos; interface responsiva se adapta à tela pequena. O feedback não entra no save do mundo.

## Arquivos

- `feedback.js`: cliente; chama `/functions/v1/send-feedback` por HTTPS.
- `supabase/functions/send-feedback/index.ts`: Supabase Edge Function que valida a solicitação, aplica rate limit e envia o email via Resend.
- `supabase-feedback-rate-limit.sql`: tabela privada e RPC atômica, liberada apenas à role `service_role`.
- `supabase/config.toml`: define a função sem JWT obrigatório, pois formulário público não usa conta; CORS, honeypot e rate limit ainda são validados no backend.

## Configurar o remetente

1. Crie/acesse uma conta Resend e adicione um domínio de envio que você controla. Publique os registros DNS e espere o painel confirmar a verificação do domínio. Resend exige domínio seu verificado; endereço público como Gmail não serve como remetente arbitrário.
2. Crie uma chave de API com permissão mínima de envio. Não a coloque no HTML, `account-config.js`, repositório público ou arquivos PWA.
3. Escolha um endereço `From` daquele domínio verificado, por exemplo `Block Adventure <jogo@SEU-DOMINIO>`. O `To` do backend é fixo em `dominicgomesribeiro70@gmail.com`.

Docs oficiais: [domínios verificados Resend](https://resend.com/docs/dashboard/domains/introduction), [criar API key](https://resend.com/docs/create-an-api-key), [API de envio](https://resend.com/docs/api-reference/emails/send-email).

## Publicar num projeto Supabase

1. Use o projeto já criado `bebdtyctjutagonlhafr` (URL e chave pública estão em `account-config.js`). A chave pública/anon pode estar no navegador; a `service_role` nunca.
2. O SQL de perfis/Nicks e rate limit já foi aplicado a este projeto.
3. Defina secrets da Edge Function no Supabase (Dashboard → Edge Functions → Secrets ou `supabase secrets set --project-ref bebdtyctjutagonlhafr ...`). Configure:
   - `RESEND_API_KEY`: API key privada do Resend.
   - `FEEDBACK_FROM_EMAIL`: o remetente do domínio verificado.
   - `FEEDBACK_ALLOWED_ORIGIN`: origem exata de produção, sem caminho ou barra final (ex.: `https://jogo.seudominio.com`). Não use `*`.
   - `FEEDBACK_RATE_SALT`: segredo aleatório com pelo menos 32 caracteres; gere no seu computador, por exemplo `openssl rand -hex 32`.
   - `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`: ambiente Supabase normalmente fornece esses secrets à Edge Function; confirme no painel e configure-os se a instalação não os fornecer automaticamente. Nunca publique a service role.
4. Faça deploy da função pelo Supabase CLI a partir desta pasta do projeto: `supabase functions deploy send-feedback --project-ref SEU_REF`.
5. Preencha `url` e `anonKey` em `account-config.js` com os valores públicos do projeto; não coloque a service role nessa configuração. Hospede o jogo em HTTPS e atualize `FEEDBACK_ALLOWED_ORIGIN` para a origem final.
6. Abra o jogo publicado, envie uma mensagem de teste real e confira a resposta HTTP, os logs da função, o painel Resend e a caixa de entrada (inclusive spam). Só então considere o recebimento ponta a ponta verificado.

O formulário pede primeiro o e-mail do jogador e valida o formato no cliente e no servidor; esse endereço é incluído no aviso enviado ao desenvolvedor e definido como `Reply-To`, para facilitar resposta. Avise os jogadores que o e-mail será compartilhado com o desenvolvedor junto da sugestão. O rate limiter permite até 3 tentativas por sessão do navegador e por IP (ambos) em uma janela de uma hora e remove chaves antigas após dois dias. Mensagens malformadas, vazias ou acima dos limites são recusadas. O rate limit é compartilhado por pessoas atrás do mesmo IP e não substitui CAPTCHA/moderação se houver abuso. O frontend ignora respostas HTTP simuladas como sucesso: a função só responde `{ok:true}` depois de receber ID de mensagem do Resend; isso confirma aceitação pelo provedor, não garante entrega na caixa de entrada.

## Estado deste projeto e testes

Projeto Supabase criado em `sa-east-1`, ref `bebdtyctjutagonlhafr`, URL `https://bebdtyctjutagonlhafr.supabase.co`. As tabelas de perfis/Nicks e rate limit foram instaladas, e a Edge Function `send-feedback` foi publicada com `verify_jwt=false`, validação no próprio código, CORS de origem exata e rate limit server-side. A chave pública já consta em `account-config.js`; não há service_role no cliente.

Ainda falta configurar secrets privados da função (`RESEND_API_KEY`, `FEEDBACK_FROM_EMAIL`, `FEEDBACK_RATE_SALT`) no painel Supabase, e verificar domínio remetente no Resend. A origem pública atual do GitHub Pages está permitida por padrão no código; `FEEDBACK_ALLOWED_ORIGIN` pode ser definido para substituir essa origem quando o jogo mudar de hospedagem. O site do jogo ainda não tem origem HTTPS pública definida; a função rejeita todas as origens até isso ser definido. O envio real de email ainda não está habilitado, nem houve teste de recebimento. Os testes locais simulados cobrem campo vazio, resposta positiva, erro de API, rate limit, falha de rede, preservação do texto e configuração ausente. Os arquivos passaram validação estática/build/ZIP. Android físico e computador/navegador de produção não foram testados.
