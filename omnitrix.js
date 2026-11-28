export const ALIENS=[
{id:'four_arms',name:'Quatro Braços',color:'#b8473d',accent:'#f0d5bd',description:'Força bruta, vida extra e salto poderoso.',ability:'Soco sísmico',cooldown:9},
{id:'xrl8',name:'XLR8',color:'#248cc2',accent:'#ffe25c',description:'Arrancada veloz com breve invulnerabilidade.',ability:'Investida',cooldown:7},
{id:'heatblast',name:'Chama',color:'#d94d27',accent:'#ffd24b',description:'Imune à lava e dispara uma bola de fogo.',ability:'Bola de fogo',cooldown:5},
{id:'diamondhead',name:'Diamante',color:'#36aaa6',accent:'#c9ffff',description:'Armadura de cristal e projétil perfurante.',ability:'Estilhaço',cooldown:6},
{id:'greymatter',name:'Massa Cinzenta',color:'#777e78',accent:'#a7dc55',description:'Corpo pequeno e mineração muito mais rápida.',ability:'Salto genial',cooldown:8},
{id:'stinkfly',name:'Insectoide',color:'#73a543',accent:'#e3ce57',description:'Voo livre no Sobrevivência e disparo pegajoso.',ability:'Gosma',cooldown:7},
{id:'cannonbolt',name:'Bala de Canhão',color:'#e7e1d0',accent:'#627d91',description:'Investida resistente que empurra inimigos.',ability:'Rolagem',cooldown:10},
{id:'wildmutt',name:'Besta',color:'#c87b32',accent:'#f0bc4b',description:'Salto feroz e sentidos de caçador.',ability:'Bote',cooldown:8},
{id:'ripjaws',name:'Aquático',color:'#3a9d9a',accent:'#e5cc67',description:'Movimento veloz e cura ao nadar.',ability:'Mordida',cooldown:7},
{id:'upgrade',name:'Ultra T',color:'#303a3c',accent:'#54e6c6',description:'Mineração acelerada e rajada tecnológica.',ability:'Pulso',cooldown:6}
];
export const OMNITRIX_DURATION=45;
export const OMNITRIX_RECHARGE=15;
export function alienById(id){return ALIENS.find(a=>a.id===id)||null}
export function clampOmnitrixState(state={}){const alien=alienById(state.alienId);return {alienId:alien?.id||null,timeLeft:Math.max(0,Number(state.timeLeft)||0),recharge:Math.max(0,Number(state.recharge)||0),abilityCooldown:Math.max(0,Number(state.abilityCooldown)||0),abilityActive:Math.max(0,Number(state.abilityActive)||0)}}
export function tickOmnitrix(state,dt){const s=clampOmnitrixState(state);s.abilityCooldown=Math.max(0,s.abilityCooldown-dt);s.abilityActive=Math.max(0,s.abilityActive-dt);if(s.alienId){s.timeLeft-=dt;if(s.timeLeft<=0){s.alienId=null;s.timeLeft=0;s.recharge=OMNITRIX_RECHARGE}}else s.recharge=Math.max(0,s.recharge-dt);return s}
export function transformOmnitrix(state,alienId){const alien=alienById(alienId),s=clampOmnitrixState(state);if(!alien||s.alienId||s.recharge>0)return {ok:false,state:s};return {ok:true,state:{alienId,timeLeft:OMNITRIX_DURATION,recharge:0,abilityCooldown:0,abilityActive:0}}}
