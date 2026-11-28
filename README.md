# Block Adventure

Jogo sandbox de sobrevivência 2D para navegador, em desenvolvimento incremental.

## Jogar

Abra o GitHub Pages em HTTPS quando a publicação estiver ativa. A build permanece parcial: consulte `LEIA-ME.txt` para conteúdo e limites.

## Estado de integrações

- O modo local está disponível. Login Google preparado, mas permanece desligado (`googleAuthReady: false`) até configurar credenciais OAuth do proprietário e definir domínio.
- Formulário de sugestões integrado; Edge Function foi publicada no projeto Supabase. O envio de email ainda exige secrets do Resend e domínio remetente verificado (veja `FEEDBACK_SETUP.md`).
- Não existem segredos privados neste repositório. A chave Supabase em `account-config.js` é a chave publicável/anon.
