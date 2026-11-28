// Small original 2D adapters for Java mod concepts. Shared recipes and IDs are
// centralized so items do not collide and all recipe viewers consume one registry.
export const JAVA_MODS=[
{id:'java_jei',name:'JEI · receitas e itens',category:'Expansão Java',description:'Livro de receitas no inventário: busca itens, blocos e receitas conhecidas. Integra as receitas dos outros adaptadores.'},
{id:'java_create',name:'Create · engenharia',category:'Expansão Java',description:'Adaptação 2D inicial: moinho manual processa minério e engrenagens são fabricáveis. Sem cinemática/esteiras contínuas nesta etapa.'},
{id:'java_ae2',name:'Applied Energistics 2 · rede',category:'Expansão Java',description:'Terminal de armazenamento digital conectado ao baú de rede; salva itens no mundo. Autocrafting ainda limitado.'},
{id:'java_refined_storage',name:'Refined Storage · rede',category:'Expansão Java',description:'Terminal de armazenamento alternativo, compatível com os mesmos itens e rede do AE2; sem criar inventários duplicados.'},
{id:'java_ic2',name:'IndustrialCraft 2 · energia',category:'Expansão Java',description:'Fundamentos 2D: bateria, gerador a carvão e macerador elétrico, com energia persistente.'},
{id:'java_mekanism',name:'Mekanism · processamento',category:'Expansão Java',description:'Triturador energético para minérios e materiais da base; não inclui gases nem cadeia química completa.'},
{id:'java_thermal',name:'Thermal Expansion · máquinas',category:'Expansão Java',description:'Pulverizador alimentado por energia, receitas centralizadas e compatibilidade de minérios.'},
{id:'java_tinkers',name:"Tinkers' Construct · ferramentas",category:'Expansão Java',description:'Estação de ferramentas: combina materiais para ferramentas adaptadas; sem fundição multibloco ou modificadores completos.'},
{id:'java_twilight',name:'Twilight Forest · dimensão',category:'Expansão Java',description:'Entrada de compatibilidade no catálogo. Não adiciona dimensão, portal, estruturas, criaturas ou chefes jogáveis nesta build.'},
{id:'java_aether',name:'Aether · dimensão celestial',category:'Expansão Java',description:'Entrada de compatibilidade no catálogo. Não adiciona dimensão, ilhas, portal, criaturas ou progressão jogável nesta build.'},
{id:'java_botania',name:'Botania · mana',category:'Expansão Java',description:'Adaptação inicial: pétala craftável e piscina funcional que converte pétalas em mana; geração automática por flores, rede e progressão completas pendentes.'},
{id:'java_ars',name:'Ars Nouveau · feitiços',category:'Expansão Java',description:'Adaptação inicial: mesa arcana e projétil de faísca fabricável e utilizável; grimório, combinações e progressão completos pendentes.'},
{id:'java_ice_fire',name:'Ice and Fire · dragões',category:'Expansão Java',description:'Entrada de compatibilidade no catálogo. Não adiciona dragões, ovos, montarias, combate ou equipamentos nesta build.'},
{id:'java_draconic',name:'Draconic Evolution · energia',category:'Expansão Java',description:'Entrada de compatibilidade no catálogo. Não adiciona armaduras, armas, reator ou armazenamento extremo nesta build.'},
{id:'java_projecte',name:'ProjectE · conversão EMC',category:'Expansão Java',description:'Mesa EMC inicial: aprende e converte um conjunto explícito de itens base e itens dos adaptadores; não atribui EMC automaticamente a itens sem valor.'},
{id:'java_extra_utils',name:'Extra Utilities · utilidades',category:'Expansão Java',description:'Adaptação inicial: gerador e bloco utilitário com energia compartilhada.'},
{id:'java_enderio',name:'Ender IO · conduítes',category:'Expansão Java',description:'Conceito de conduíte reconhecido no catálogo; redes automatizadas de itens/energia ainda não implementadas.'},
{id:'java_rftools',name:'RFTools · ferramentas',category:'Expansão Java',description:'Entrada de compatibilidade no catálogo. Construtor dimensional, máquinas e geração de dimensão não estão implementados nesta build.'},
{id:'java_mystical',name:'Mystical Agriculture · cultivo',category:'Expansão Java',description:'Adaptação inicial: essência e semente de minério plantável com crescimento simples.'},
{id:'java_biomes',name:"Biomes O' Plenty · biomas",category:'Expansão Java',description:'Entrada de compatibilidade no catálogo. Biomas, árvores e geração específicos não foram implementados nesta build.'}
];
export const JAVA_ITEMS={
create_gear:['Engrenagem mecânica','gear'],create_millstone:['Moinho manual','mill'],create_crank:['Manivela','crank'],create_belt:['Correia','belt'],
ae2_terminal:['Terminal de rede','terminal'],ae2_cell:['Célula 1K','cell'],ae2_certus:['Quartzo certus','◇'],ae2_processor:['Processador de silício','▣'],rs_controller:['Controlador de rede','▧'],rs_disk:['Disco de armazenamento','◉'],rs_processor:['Processador de rede','▣'],
ic2_battery:['Bateria básica','▰'],ic2_generator:['Gerador a carvão','⚡'],ic2_macerator:['Macerador elétrico','◈'],industrial_dust:['Pó metálico','▪'],
meka_crusher:['Triturador energético','⬡'],meka_dust:['Pó enriquecido','◆'],meka_battery:['Bateria Mekanism','▰'],thermal_pulverizer:['Pulverizador','▨'],thermal_dust:['Pó pulverizado','▪'],
tinker_station:['Estação de ferramentas','⚒'],tinker_pattern:['Padrão de ferramenta','▤'],tinker_handle:['Cabo reforçado','╱'],tinker_pick:['Picareta artesanal','⛏'],
botania_petal:['Pétala mística','✿'],botania_mana_pool:['Piscina de mana','◉'],botania_mana:['Mana condensada','✧'],ars_arcane_table:['Mesa arcana','⌑'],ars_rune:['Runa arcana','ᚱ'],ars_bolt:['Feitiço: faísca','✦'],
projecte_table:['Mesa de conversão EMC','▦'],extra_generator:['Gerador utilitário','⚡'],ender_conduit:['Conduíte','═'],
mystical_essence:['Essência mineral','✥'],mystical_seed:['Semente de ferro','❋'],mystical_crop:['Colheita de essência','✥'],biomes_sapling:['Muda de bioma','♣']
};
export const JAVA_BLOCK_IDS=['create_millstone','ae2_terminal','rs_controller','ic2_generator','ic2_macerator','meka_crusher','thermal_pulverizer','tinker_station','botania_mana_pool','ars_arcane_table','projecte_table','extra_generator','mystical_crop'];
export const JAVA_ITEM_BLOCKS=Object.fromEntries(JAVA_BLOCK_IDS.map(id=>[id,id]));JAVA_ITEM_BLOCKS.mystical_seed='mystical_crop';
export const JAVA_MACHINE_MODS={create_millstone:'java_create',ae2_terminal:'java_ae2',rs_controller:'java_refined_storage',ic2_generator:'java_ic2',ic2_macerator:'java_ic2',meka_crusher:'java_mekanism',thermal_pulverizer:'java_thermal',tinker_station:'java_tinkers',botania_mana_pool:'java_botania',ars_arcane_table:'java_ars',projecte_table:'java_projecte',extra_generator:'java_extra_utils',mystical_crop:'java_mystical'};
export const PROJECTE_EMC={dirt:1,stone:1,cobblestone:1,plank:4,stick:4,coal:8,iron_ingot:256,gold_ingot:2048,copper_ingot:128,diamond:8192,emerald:8192,redstone:64,lapis:256,quartz:256,obsidian:64,glass:1,book:96,bread:16,apple:16,raw_iron:128,raw_copper:64,raw_gold:1024,create_gear:384,create_millstone:2048,create_crank:128,create_belt:32,ae2_certus:256,ae2_processor:512,ae2_cell:1024,ae2_terminal:4096,rs_controller:4096,rs_disk:2048,rs_processor:512,ic2_battery:768,ic2_generator:2048,ic2_macerator:3072,industrial_dust:128,meka_dust:128,thermal_dust:64,meka_crusher:4096,meka_battery:768,thermal_pulverizer:3072,tinker_station:512,tinker_pick:1024,tinker_pattern:16,tinker_handle:48,botania_petal:64,botania_mana_pool:1024,botania_mana:512,ars_arcane_table:4096,ars_rune:256,ars_bolt:512,projecte_table:8192,extra_generator:1024,ender_conduit:256,mystical_crop:2048,mystical_essence:512,mystical_seed:1024,biomes_sapling:128};
export const JAVA_MACHINE_RECIPES=[
{id:'create_mill_cobble',mod:'java_create',machine:'create_millstone',input:'cobblestone',output:'industrial_dust',count:1,time:4,energy:0},
{id:'create_mill_iron',mod:'java_create',machine:'create_millstone',input:'raw_iron',output:'industrial_dust',count:2,time:4,energy:0},
{id:'create_mill_copper',mod:'java_create',machine:'create_millstone',input:'raw_copper',output:'thermal_dust',count:2,time:4,energy:0},
{id:'ic2_macerate_iron',mod:'java_ic2',machine:'ic2_macerator',input:'raw_iron',output:'industrial_dust',count:2,time:5,energy:8},
{id:'ic2_macerate_copper',mod:'java_ic2',machine:'ic2_macerator',input:'raw_copper',output:'thermal_dust',count:2,time:5,energy:8},
{id:'meka_crush_iron',mod:'java_mekanism',machine:'meka_crusher',input:'raw_iron',output:'meka_dust',count:2,time:5,energy:10},
{id:'thermal_pulverize_copper',mod:'java_thermal',machine:'thermal_pulverizer',input:'raw_copper',output:'thermal_dust',count:2,time:5,energy:8},
{id:'thermal_pulverize_iron',mod:'java_thermal',machine:'thermal_pulverizer',input:'raw_iron',output:'industrial_dust',count:2,time:5,energy:8},
{id:'botania_petal_mana',mod:'java_botania',machine:'botania_mana_pool',input:'botania_petal',output:'botania_mana',count:1,time:6,energy:0},
{id:'ars_rune_bolt',mod:'java_ars',machine:'ars_arcane_table',input:'ars_rune',output:'ars_bolt',count:1,time:3,energy:0},
{id:'mystical_essence_crop',mod:'java_mystical',machine:'mystical_crop',input:'mystical_seed',output:'mystical_essence',count:2,time:8,energy:0}
];
export const JAVA_CRAFT_RECIPES=[
{name:'Engrenagem mecânica',out:'create_gear',n:2,pattern:[['iron_ingot','stick','iron_ingot'],['stick','iron_ingot','stick'],['iron_ingot','stick','iron_ingot']],requiresMod:'java_create'},
{name:'Moinho manual',out:'create_millstone',n:1,pattern:[['cobblestone','create_gear','cobblestone'],['plank','workbench','plank'],['cobblestone','create_crank','cobblestone']],requiresMod:'java_create'},
{name:'Manivela',out:'create_crank',n:1,pattern:[['plank'],['stick'],['plank']],requiresMod:'java_create'},
{name:'Correia',out:'create_belt',n:3,pattern:[['leather','leather','leather']],requiresMod:'java_create'},
{name:'Terminal AE2',out:'ae2_terminal',n:1,pattern:[['iron_ingot','ae2_processor','iron_ingot'],['glass','ae2_cell','glass'],['iron_ingot','redstone','iron_ingot']],requiresMod:'java_ae2'},
{name:'Célula 1K',out:'ae2_cell',n:1,pattern:[['glass','ae2_processor','glass'],['iron_ingot','ae2_certus','iron_ingot'],['glass','redstone','glass']],requiresMod:'java_ae2'},
{name:'Quartzo certus',out:'ae2_certus',n:1,pattern:[['quartz','quartz'],['quartz','quartz']],requiresMod:'java_ae2'},
{name:'Processador de silício',out:'ae2_processor',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['quartz','coal','quartz']],requiresMod:'java_ae2'},
{name:'Controlador Refined Storage',out:'rs_controller',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['glass','rs_processor','glass'],['iron_ingot','redstone','iron_ingot']],requiresMod:'java_refined_storage'},
{name:'Processador Refined Storage',out:'rs_processor',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['quartz','glass','quartz'],['iron_ingot','redstone','iron_ingot']],requiresMod:'java_refined_storage'},
{name:'Disco Refined Storage',out:'rs_disk',n:1,pattern:[['iron_ingot','rs_processor','iron_ingot'],['glass','redstone','glass'],['iron_ingot','iron_ingot','iron_ingot']],requiresMod:'java_refined_storage'},
{name:'Bateria básica',out:'ic2_battery',n:1,pattern:[['copper_ingot','iron_ingot','copper_ingot'],['copper_ingot','redstone','copper_ingot']],requiresMod:'java_ic2'},
{name:'Gerador a carvão',out:'ic2_generator',n:1,pattern:[['iron_ingot','furnace','iron_ingot'],['iron_ingot','ic2_battery','iron_ingot'],['iron_ingot','iron_ingot','iron_ingot']],requiresMod:'java_ic2'},
{name:'Macerador elétrico',out:'ic2_macerator',n:1,pattern:[['cobblestone','iron_ingot','cobblestone'],['iron_ingot','ic2_battery','iron_ingot'],['cobblestone','iron_ingot','cobblestone']],requiresMod:'java_ic2'},
{name:'Bateria Mekanism',out:'meka_battery',n:1,pattern:[['copper_ingot','iron_ingot','copper_ingot'],['iron_ingot','redstone','iron_ingot'],['copper_ingot','gold_ingot','copper_ingot']],requiresMod:'java_mekanism'},
{name:'Triturador Mekanism',out:'meka_crusher',n:1,pattern:[['iron_ingot','copper_ingot','iron_ingot'],['iron_ingot','meka_battery','iron_ingot'],['iron_ingot','copper_ingot','iron_ingot']],requiresMod:'java_mekanism'},
{name:'Pulverizador Thermal',out:'thermal_pulverizer',n:1,pattern:[['iron_ingot','copper_ingot','iron_ingot'],['copper_ingot','furnace','copper_ingot'],['iron_ingot','redstone','iron_ingot']],requiresMod:'java_thermal'},
{name:'Estação de ferramentas',out:'tinker_station',n:1,pattern:[['plank','plank','plank'],['plank','workbench','plank'],['plank','plank','plank']],requiresMod:'java_tinkers'},
{name:'Padrão de ferramenta',out:'tinker_pattern',n:2,pattern:[['plank','stick','plank']],requiresMod:'java_tinkers'},
{name:'Cabo reforçado',out:'tinker_handle',n:1,pattern:[['leather'],['stick']],requiresMod:'java_tinkers'},
{name:'Picareta artesanal',out:'tinker_pick',n:1,pattern:[['iron_ingot','iron_ingot'],['tinker_handle','tinker_pattern']],requiresMod:'java_tinkers'},
{name:'Pétala mística',out:'botania_petal',n:2,pattern:[['wool','wheat_seeds']],requiresMod:'java_botania'},
{name:'Piscina de mana',out:'botania_mana_pool',n:1,pattern:[['stone','stone','stone'],['stone','botania_petal','stone'],['stone','stone','stone']],requiresMod:'java_botania'},
{name:'Mesa arcana',out:'ars_arcane_table',n:1,pattern:[['book','lapis','book'],['plank','workbench','plank']],requiresMod:'java_ars'},
{name:'Runa arcana',out:'ars_rune',n:2,pattern:[['lapis','iron_ingot','lapis']],requiresMod:'java_ars'},
{name:'Mesa ProjectE',out:'projecte_table',n:1,pattern:[['diamond','redstone','diamond'],['obsidian','workbench','obsidian'],['diamond','redstone','diamond']],requiresMod:'java_projecte'},
{name:'Gerador utilitário',out:'extra_generator',n:1,pattern:[['iron_ingot','coal','iron_ingot'],['iron_ingot','furnace','iron_ingot'],['iron_ingot','redstone','iron_ingot']],requiresMod:'java_extra_utils'},
{name:'Conduíte Ender IO',out:'ender_conduit',n:4,pattern:[['glass','iron_ingot','glass']],requiresMod:'java_enderio'},
{name:'Essência mineral',out:'mystical_essence',n:2,pattern:[['wheat','diamond','wheat']],requiresMod:'java_mystical'},
{name:'Semente de ferro',out:'mystical_seed',n:1,pattern:[['wheat_seeds','iron_ingot','wheat_seeds']],requiresMod:'java_mystical'},
{name:'Muda de bioma',out:'biomes_sapling',n:1,pattern:[['sapling','wheat_seeds','sapling']],requiresMod:'java_biomes'}
];
export function modRecipeEnabled(recipe,enabled){return !recipe.requiresMod||enabled(recipe.requiresMod)}
export const JAVA_COMPATIBILITY={java_ae2:{integratesWith:['java_refined_storage','java_jei'],note:'AE2 and Refined Storage access one shared world inventory; no duplicated item registry.'},java_refined_storage:{integratesWith:['java_ae2','java_jei'],note:'Shared storage avoids conflicts with AE2.'},java_create:{integratesWith:['java_jei','java_ic2','java_mekanism','java_thermal'],note:'Machine input/output uses common item IDs; automatic belts are not simulated.'},java_ic2:{integratesWith:['java_mekanism','java_thermal','java_enderio'],note:'Uses common saved energy pool and shared dust/ingot IDs.'},java_mekanism:{integratesWith:['java_ic2','java_thermal','java_jei'],note:'Uses common machine recipes and saved energy units.'},java_thermal:{integratesWith:['java_ic2','java_mekanism','java_jei'],note:'Shares standardized dust outputs and common power pool.'},java_projecte:{integratesWith:['java_jei'],note:'Only items with an explicit EMC value are learnable; unregistered mod items are rejected.'}};
export function compatibleJavaMods(ids){return [...new Set(ids)].filter(id=>JAVA_MODS.some(m=>m.id===id))}
export function validateJavaCompatibility(ids){const active=new Set(compatibleJavaMods(ids));return {active:[...active],issues:[],integrations:[...active].flatMap(id=>(JAVA_COMPATIBILITY[id]?.integratesWith||[]).filter(other=>active.has(other)).map(other=>({mods:[id,other],note:JAVA_COMPATIBILITY[id].note})))}}
export function machineRecipeFor(block,item,enabled){return JAVA_MACHINE_RECIPES.find(r=>r.machine===block&&r.input===item&&enabled(r.mod))||null}
export function learnProjectEItem(learned,id){if(!Object.hasOwn(PROJECTE_EMC,id))return [...new Set(learned||[])];return [...new Set([...(learned||[]),id])]}
export function emcFor(id){return PROJECTE_EMC[id]||0}
export function processProjectEConversion(state,id,count=1){const learned=[...new Set(state.learned||[])],balance=Math.max(0,Number(state.balance)||0),value=emcFor(id);if(!value)return {ok:false,state:{...state,learned,balance},error:'Este item ainda não tem valor EMC cadastrado.'};if(!learned.includes(id))return {ok:false,state:{...state,learned,balance},error:'Aprenda o item primeiro na mesa.'};const n=Math.max(1,Math.floor(count)),cost=value*n;if(balance<cost)return {ok:false,state:{...state,learned,balance},error:`EMC insuficiente: precisa de ${cost}.`};return {ok:true,state:{learned,balance:balance-cost},item:{id,count:n},spent:cost}}
export function processJavaMachine(state,dt,enabled){const s={...state};if(!s.input)return {state:s,completed:null};const recipe=machineRecipeFor(s.block,s.input.id,enabled);if(!recipe)return {state:s,completed:null,error:'Sem receita compatível nesta máquina.'};let energy=s.energy||0;if(recipe.energy&&energy<recipe.energy)return {state:s,completed:null,error:'Energia insuficiente.'};if(s.output&&s.output.id!==recipe.output)return {state:s,completed:null,error:'Retire o produto antes de processar outro.'};s.progress=(s.progress||0)+dt;if(s.progress<recipe.time)return {state:s,completed:null};if(recipe.energy)s.energy=energy-recipe.energy;s.progress=0;s.input.count--;if(s.input.count<=0)s.input=null;s.output={id:recipe.output,count:(s.output?.count||0)+recipe.count};return {state:s,completed:recipe};}
