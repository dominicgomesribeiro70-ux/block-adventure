const CATEGORIES: Record<string,string> = {
  novos_blocos:'Novos blocos', novos_itens:'Novos itens', novos_mobs:'Novos mobs',
  novos_biomas:'Novos biomas', novas_estruturas:'Novas estruturas', novas_dimensoes:'Novas dimensões',
  ferramentas_armas:'Novas ferramentas e armas', novas_maquinas:'Novas máquinas',
  novos_sistemas:'Novos sistemas', melhorias:'Melhorias no jogo', bugs:'Correção de bugs',
  desempenho:'Problemas de desempenho', geral:'Sugestões gerais'
};
const jsonHeaders = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'};
const response = (body: unknown, status: number, cors: Record<string,string>={}) => new Response(JSON.stringify(body),{status,headers:{...jsonHeaders,...cors}});
function escapeHtml(s:string){const entities:Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};return s.replace(/[&<>"']/g,c=>entities[c])}
function cleanText(s:string){return s.normalize('NFC').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').trim()}
function ipFrom(req:Request){return req.headers.get('cf-connecting-ip')||req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||''}
async function digest(value:string){const data=new TextEncoder().encode(value);const hash=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(hash)].map(b=>b.toString(16).padStart(2,'0')).join('')}
Deno.serve(async (req:Request)=>{
  const allowedOrigin=Deno.env.get('FEEDBACK_ALLOWED_ORIGIN')||'https://dominicgomesribeiro70-ux.github.io';
  const requestOrigin=req.headers.get('origin')||'';
  if(!allowedOrigin||!requestOrigin||requestOrigin!==allowedOrigin)return response({ok:false,error:'origin_not_allowed'},403);
  const cors={'Access-Control-Allow-Origin':allowedOrigin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'authorization, apikey, content-type','Vary':'Origin'};
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(req.method!=='POST')return response({ok:false,error:'method_not_allowed'},405,cors);
  const length=Number(req.headers.get('content-length')||0);if(length>9000)return response({ok:false,error:'payload_too_large'},413,cors);
  let body:Record<string,unknown>;try{const raw=await req.text();if(raw.length>9000)return response({ok:false,error:'payload_too_large'},413,cors);body=JSON.parse(raw)}catch{return response({ok:false,error:'invalid_json'},400,cors)}
  if(!body||typeof body!=='object'||Array.isArray(body))return response({ok:false,error:'invalid_json'},400,cors);
  const category=typeof body.category==='string'?body.category:'';
  const email=typeof body.email==='string'?cleanText(body.email):'';
  const message=typeof body.message==='string'?cleanText(body.message):'';
  const name=typeof body.name==='string'?cleanText(body.name):'';
  const version=typeof body.version==='string'?cleanText(body.version).replace(/[\r\n]/g,' ').slice(0,80):'Block Adventure';
  const sessionId=typeof body.sessionId==='string'?body.sessionId:'';
  const honeypot=typeof body.website==='string'?body.website.trim():'';
  const emailAt=email.lastIndexOf('@'), emailValid=email.length<=254&&emailAt>0&&emailAt<email.length-1&&email.slice(emailAt+1).includes('.')&&!email.includes(' ')&&!email.includes(String.fromCharCode(10))&&!email.includes(String.fromCharCode(13));
  if(honeypot)return response({ok:false,error:'invalid_submission'},400,cors);
  if(!Object.hasOwn(CATEGORIES,category))return response({ok:false,error:'invalid_category'},400,cors);
  if(!emailValid||!message||[...message].length>3000||name.length>40||/[\r\n]/.test(name)||!/^[0-9a-f-]{36}$/i.test(sessionId))return response({ok:false,error:'invalid_fields'},400,cors);
  const ip=ipFrom(req),salt=Deno.env.get('FEEDBACK_RATE_SALT')||'';
  if(!ip||salt.length<32)return response({ok:false,error:'server_not_configured'},503,cors);
  const baseUrl=Deno.env.get('SUPABASE_URL')||'',serviceKey=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||'',resendKey=Deno.env.get('RESEND_API_KEY')||'',from=Deno.env.get('FEEDBACK_FROM_EMAIL')||'';
  if(!baseUrl||!serviceKey||!resendKey||!from)return response({ok:false,error:'server_not_configured'},503,cors);
  try{
    const rateUrl=`${baseUrl.replace(/\/$/,'')}/rest/v1/rpc/consume_feedback_rate_limit`,rateHeaders={'Content-Type':'application/json','apikey':serviceKey,'Authorization':`Bearer ${serviceKey}`};
    const sessionHash=await digest(`${salt}:session:${sessionId}`),ipHash=await digest(`${salt}:ip:${ip}`);
    for(const keyHash of [sessionHash,ipHash]){const limit=await fetch(rateUrl,{method:'POST',headers:rateHeaders,body:JSON.stringify({p_key_hash:keyHash})});if(!limit.ok)return response({ok:false,error:'rate_limit_unavailable'},503,cors);if((await limit.json())!==true)return response({ok:false,error:'rate_limited'},429,cors)}
    const now=new Date().toISOString(),safeMessage=escapeHtml(message).replace(/\n/g,'<br>'),safeName=escapeHtml(name||'Não informado'),safeEmail=escapeHtml(email),safeVersion=escapeHtml(version||'Não informado'),safeCategory=escapeHtml(CATEGORIES[category]);
    const text=`Nova sugestão para Minecraft 2D.\n\nCategoria: ${CATEGORIES[category]}\nE-mail para contato: ${email}\nNome: ${name||'Não informado'}\nVersão: ${version||'Não informado'}\nRecebida em (UTC): ${now}\n\nMensagem:\n${message}`;
    const html=`<h2>Nova sugestão para Minecraft 2D</h2><p><b>Categoria:</b> ${safeCategory}<br><b>E-mail para contato:</b> ${safeEmail}<br><b>Nome:</b> ${safeName}<br><b>Versão:</b> ${safeVersion}<br><b>Recebida em (UTC):</b> ${now}</p><hr><p>${safeMessage}</p>`;
    const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':`Bearer ${resendKey}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:['dominicgomesribeiro70@gmail.com'],reply_to:email,subject:'Nova sugestão para Minecraft 2D',text,html})});
    if(!sent.ok){console.error('Feedback email provider returned status',sent.status);return response({ok:false,error:'email_provider_error'},502,cors)}
    const receipt=await sent.json();if(typeof receipt.id!=='string')return response({ok:false,error:'email_provider_error'},502,cors);
    return response({ok:true,id:receipt.id},200,cors);
  }catch(error){console.error('Feedback function failed',error);return response({ok:false,error:'internal_error'},500,cors)}
});
