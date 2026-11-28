(() => {
  'use strict';
  const CATEGORIES = {
    novos_blocos:'Novos blocos', novos_itens:'Novos itens', novos_mobs:'Novos mobs',
    novos_biomas:'Novos biomas', novas_estruturas:'Novas estruturas', novas_dimensoes:'Novas dimensões',
    ferramentas_armas:'Novas ferramentas e armas', novas_maquinas:'Novas máquinas',
    novos_sistemas:'Novos sistemas', melhorias:'Melhorias no jogo', bugs:'Correção de bugs',
    desempenho:'Problemas de desempenho', geral:'Sugestões gerais'
  };
  const $ = id => document.getElementById(id);
  window.BA_GAME_VERSION=window.BA_GAME_VERSION||'Block Adventure · build PWA v34';
  let returnToPause = false, returnPaused = false, sending = false;
  function sessionKey(){try{let id=sessionStorage.getItem('ba_feedback_session');if(!id){id=crypto.randomUUID();sessionStorage.setItem('ba_feedback_session',id);}return id;}catch{return crypto.randomUUID();}}
  function status(text, kind='info') { const e=$('feedbackStatus'); if(e){e.textContent=text;e.dataset.kind=kind;} }
  function setBusy(value) { sending=value; const b=$('sendFeedback'); if(b){b.disabled=value;b.textContent=value?'Enviando…':'Enviar';} }
  function open() {
    const panel=$('feedbackPanel'); if(!panel)return;
    const state=window.BA_GAME_STATE;
    returnToPause=!!(state?.active?.() && !$('pausePanel')?.classList.contains('hidden'));
    returnPaused=!!state?.isPaused?.();
    if(state?.active?.()) state.setPaused(true);
    panel.classList.remove('hidden'); status('Envio protegido contra spam. Não inclua senhas ou dados pessoais.');
    setTimeout(()=> $('feedbackEmail')?.focus(),0);
  }
  function close() {
    const panel=$('feedbackPanel'); if(!panel)return;
    panel.classList.add('hidden');
    window.BA_GAME_STATE?.setPaused?.(returnPaused);
    (returnToPause ? $('resumeBtn') : $('openFeedbackMenu'))?.focus?.();
  }
  async function submit(ev) {
    ev?.preventDefault?.(); if(sending)return;
    const msg=$('feedbackMessage'), name=$('feedbackName'), emailField=$('feedbackEmail'), category=$('feedbackCategory');
    const text=(msg?.value||'').trim(), nick=(name?.value||'').trim(), email=(emailField?.value||'').trim(), cat=category?.value||'';
    const at=email.lastIndexOf('@');if(!email||email.length>254||at<1||at===email.length-1||!email.slice(at+1).includes('.')||email.includes(' ')||email.includes(String.fromCharCode(10))||email.includes(String.fromCharCode(13))){status('Digite um endereço de e-mail válido para continuar.','error');emailField?.focus();return;}
    if(!text){status('Escreva sua sugestão antes de enviar.','error');msg?.focus();return;}
    if(text.length>3000||nick.length>40||!Object.hasOwn(CATEGORIES,cat)){status('Confira o tamanho da mensagem e a categoria escolhida.','error');return;}
    const cfg=window.BA_SUPABASE_CONFIG||{};
    if(!cfg.url||!cfg.anonKey){status('O envio ainda não está conectado. Falta configurar o projeto Supabase do jogo.','error');return;}
    if(location.protocol==='file:'||!/^https:$/.test(location.protocol)){status('Para enviar, abra a versão publicada do jogo em HTTPS.','error');return;}
    const payload={category:cat,email,name:nick,message:text,website:$('feedbackWebsite')?.value||'',sessionId:sessionKey(),version:window.BA_GAME_VERSION||'Block Adventure (versão não informada)'};
    setBusy(true);status('Enviando sua mensagem com segurança…','info');
    const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),18000);
    try{
      const res=await fetch(`${cfg.url.replace(/\/$/,'')}/functions/v1/send-feedback`,{method:'POST',headers:{'Content-Type':'application/json','apikey':cfg.anonKey,'Authorization':`Bearer ${cfg.anonKey}`},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit',cache:'no-store'});
      let data={};try{data=await res.json()}catch{}
      if(!res.ok||data.ok!==true)throw new Error(data.error||'send_failed');
      msg.value='';name.value='';emailField.value='';$('feedbackLength').textContent='0';status('Sugestão enviada com sucesso! Obrigado por ajudar a melhorar o jogo.','success');
    }catch(err){status(err?.message==='server_not_configured'?'O envio por e-mail ainda não foi configurado no servidor. Sua sugestão não foi enviada.':'Não foi possível enviar sua sugestão. Tente novamente.','error');}
    finally{clearTimeout(timeout);setBusy(false);}
  }
  window.BA_FEEDBACK={open,close,submit,categories:CATEGORIES};
  document.addEventListener('DOMContentLoaded',()=>{
    $('openFeedbackMenu')?.addEventListener('click',open);$('openFeedbackPause')?.addEventListener('click',open);
    $('closeFeedback')?.addEventListener('click',close);$('cancelFeedback')?.addEventListener('click',close);
    $('feedbackForm')?.addEventListener('submit',submit);
    $('feedbackMessage')?.addEventListener('input',e=>{$('feedbackLength').textContent=String(e.target.value.length)});
    $('feedbackPanel')?.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();return;}if(e.key!=='Tab')return;const focusable=[...$('feedbackPanel').querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled)')].filter(el=>el.offsetParent!==null);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  });
})();
