// Original, 2D anime-inspired expansion framework. All sprites/audio are original;
// the gameplay adapts broad genre archetypes rather than copying licensed media.
export const ANIME_ADAPTERS=[
{id:'anime_pirate',name:'One Piece · Marés Livres',category:'Anime · Etapa 1',description:'Adaptação original de aventura pirata: combatente elástico, chefe corsário, arena costeira e progressão por desafios. Não inclui personagens, ilhas ou assets oficiais.'},
{id:'anime_titan',name:'Attack on Titan · Vigias da Muralha',category:'Anime · Etapa 1',description:'Adaptação original de expedição: gancho 2D, propulsão limitada, lâminas e colosso com ponto fraco. Elenco e estruturas originais.'},
{id:'anime_shadow',name:'Solo Leveling · Portais Sombrios',category:'Anime · Etapa 1',description:'Caçador original com janela de status, níveis, habilidades e soldado de sombra invocável; chefe de portal e progressão persistente.'},
{id:'anime_ninja',name:'Naruto · Caminho Shinobi',category:'Anime · Etapa 1',description:'Ninja original com chakra, projéteis elementais e técnicas desbloqueadas por nível; mestre de arena e progressão persistente.'},
{id:'anime_ki',name:'Dragon Ball · Despertar do Ki',category:'Anime · Etapa 1',description:'Combatente original com voo curto, rajada de Ki e transformação temporária desbloqueada por nível; rival de arena.'}
];

// Etapa 2: mais 21 módulos jogáveis com conteúdo original, ligados à mesma central.
ANIME_ADAPTERS.push(
 {id:'demon_slayer',name:'Demon Slayer · Lâminas do Crepúsculo',category:'Anime · Etapa 2',description:'Caçadas noturnas originais com espada, técnica de respiração, marca temporária e chefe oni. Elenco e artes originais.'},
 {id:'jujutsu_kaisen',name:'Jujutsu Kaisen · Artes do Véu',category:'Anime · Etapa 2',description:'Feiticeiro original com energia amaldiçoada, golpe, barreira temporária e maldição-chefe.'},
 {id:'my_hero_academia',name:'My Hero Academia · Academia de Heróis',category:'Anime · Etapa 2',description:'Herói original: individualidade de impacto, mobilidade e estado heroico; rival de treino.'},
 {id:'bleach',name:'Bleach · Guardiões Espirituais',category:'Anime · Etapa 2',description:'Combatente espiritual original com corte, projétil de reiatsu e liberação de arma temporária.'},
 {id:'hunter_x_hunter',name:'Hunter × Hunter · Prova do Nen',category:'Anime · Etapa 2',description:'Caçador original com reforço, emissão e técnica especializada; exame e rival de arena.'},
 {id:'sword_art_online',name:'Sword Art Online · Fronteira Virtual',category:'Anime · Etapa 2',description:'Espadachim original com combo, avanço e modo de dupla lâmina temporário.'},
 {id:'black_clover',name:'Black Clover · Grimório Arcano',category:'Anime · Etapa 2',description:'Mago original com projétil elemental, zona de magia e forma arcana.'},
 {id:'fairy_tail',name:'Fairy Tail · Guilda das Chamas',category:'Anime · Etapa 2',description:'Mago de guilda original com rajada, explosão e impulso mágico.'},
 {id:'one_punch_man',name:'One Punch Man · Heróis Urbanos',category:'Anime · Etapa 2',description:'Herói original com soco carregado, choque em área e investida heroica.'},
 {id:'chainsaw_man',name:'Chainsaw Man · Caçadores do Caos',category:'Anime · Etapa 2',description:'Caçador original com investida, corte e frenesi temporário.'},
 {id:'tokyo_ghoul',name:'Tokyo Ghoul · Máscaras da Noite',category:'Anime · Etapa 2',description:'Predador original com golpe, projétil e estado de fome com regeneração.'},
 {id:'jojo',name:'JoJo · Ecos do Destino',category:'Anime · Etapa 2',description:'Duelista original com ataque de alcance, avanço e manifestação aliada.'},
 {id:'fullmetal_alchemist',name:'Fullmetal Alchemist · Círculos da Matéria',category:'Anime · Etapa 2',description:'Alquimista original que dispara matéria, ergue impacto e ganha transmutação defensiva.'},
 {id:'blue_lock',name:'Blue Lock · Campo de Ego',category:'Anime · Etapa 2',description:'Atleta original com arrancada, chute de energia e foco de precisão.'},
 {id:'overlord',name:'Overlord · Trono das Ruínas',category:'Anime · Etapa 2',description:'Lorde arcano original com feitiço, invocação e manto de poder.'},
 {id:'reincarnated_slime',name:'That Time I Got Reincarnated as a Slime · Núcleo Evolutivo',category:'Anime · Etapa 2',description:'Criatura original com absorção, onda expansiva e evolução temporária.'},
 {id:'seven_deadly_sins',name:'The Seven Deadly Sins · Relíquias Sagradas',category:'Anime · Etapa 2',description:'Guerreiro original com contra-golpe, corte em arco e estado de relíquia.'},
 {id:'fate',name:'Fate · Pacto Heroico',category:'Anime · Etapa 2',description:'Combatente de pacto original com projétil, estocada e invocação guardiã.'},
 {id:'fire_force',name:'Fire Force · Brigada Ígnea',category:'Anime · Etapa 2',description:'Brigadista original com propulsão de fogo, rajada e sobrecarga.'},
 {id:'mob_psycho_100',name:'Mob Psycho 100 · Pulso Psíquico',category:'Anime · Etapa 2',description:'Psíquico original com empurrão, explosão e pico psíquico temporário.'},
 {id:'pokemon',name:'Pokémon · Liga dos Companheiros',category:'Anime · Etapa 2',description:'Treinador original com companheiro elemental invocado, comando de ataque e foco de energia.'},
);
export const ANIME_ITEMS={
anime_pirate_altar:['Marco da Maré','⚓'],pirate_wraps:['Manoplas de Impacto','✊'],pirate_bounty:['Cartaz de Procurado','✦'],
anime_titan_altar:['Sinal de Expedição','⚑'],scout_harness:['Arreio de Cabo 2D','⌁'],scout_blade:['Lâmina de Aço','⚔'],
anime_shadow_altar:['Portal de Caça','◉'],shadow_core:['Núcleo Sombrio','◆'],
anime_ninja_altar:['Selo Shinobi','卍'],chakra_scroll:['Pergaminho de Chakra','巻'],chakra_shard:['Fragmento de Chakra','✧'],
anime_ki_altar:['Cristal de Ki','☼'],ki_orb:['Esfera de Ki','☼'],saiyan_band:['Faixa de Treino','▤'],
anime_reward:['Insígnia de Desafio','★']
};
Object.assign(ANIME_ITEMS,{
anime_altar_demon_slayer:['Marco de Demon Slayer','✦'],
anime_weapon_demon_slayer:['Arma de Demon Slayer','⚔'],
anime_focus_demon_slayer:['Foco de Demon Slayer','◆'],
anime_altar_jujutsu_kaisen:['Marco de Jujutsu Kaisen','✦'],
anime_weapon_jujutsu_kaisen:['Arma de Jujutsu Kaisen','⚔'],
anime_focus_jujutsu_kaisen:['Foco de Jujutsu Kaisen','◆'],
anime_altar_my_hero_academia:['Marco de My Hero Academia','✦'],
anime_weapon_my_hero_academia:['Arma de My Hero Academia','⚔'],
anime_focus_my_hero_academia:['Foco de My Hero Academia','◆'],
anime_altar_bleach:['Marco de Bleach','✦'],
anime_weapon_bleach:['Arma de Bleach','⚔'],
anime_focus_bleach:['Foco de Bleach','◆'],
anime_altar_hunter_x_hunter:['Marco de Hunter X Hunter','✦'],
anime_weapon_hunter_x_hunter:['Arma de Hunter X Hunter','⚔'],
anime_focus_hunter_x_hunter:['Foco de Hunter X Hunter','◆'],
anime_altar_sword_art_online:['Marco de Sword Art Online','✦'],
anime_weapon_sword_art_online:['Arma de Sword Art Online','⚔'],
anime_focus_sword_art_online:['Foco de Sword Art Online','◆'],
anime_altar_black_clover:['Marco de Black Clover','✦'],
anime_weapon_black_clover:['Arma de Black Clover','⚔'],
anime_focus_black_clover:['Foco de Black Clover','◆'],
anime_altar_fairy_tail:['Marco de Fairy Tail','✦'],
anime_weapon_fairy_tail:['Arma de Fairy Tail','⚔'],
anime_focus_fairy_tail:['Foco de Fairy Tail','◆'],
anime_altar_one_punch_man:['Marco de One Punch Man','✦'],
anime_weapon_one_punch_man:['Arma de One Punch Man','⚔'],
anime_focus_one_punch_man:['Foco de One Punch Man','◆'],
anime_altar_chainsaw_man:['Marco de Chainsaw Man','✦'],
anime_weapon_chainsaw_man:['Arma de Chainsaw Man','⚔'],
anime_focus_chainsaw_man:['Foco de Chainsaw Man','◆'],
anime_altar_tokyo_ghoul:['Marco de Tokyo Ghoul','✦'],
anime_weapon_tokyo_ghoul:['Arma de Tokyo Ghoul','⚔'],
anime_focus_tokyo_ghoul:['Foco de Tokyo Ghoul','◆'],
anime_altar_jojo:['Marco de Jojo','✦'],
anime_weapon_jojo:['Arma de Jojo','⚔'],
anime_focus_jojo:['Foco de Jojo','◆'],
anime_altar_fullmetal_alchemist:['Marco de Fullmetal Alchemist','✦'],
anime_weapon_fullmetal_alchemist:['Arma de Fullmetal Alchemist','⚔'],
anime_focus_fullmetal_alchemist:['Foco de Fullmetal Alchemist','◆'],
anime_altar_blue_lock:['Marco de Blue Lock','✦'],
anime_weapon_blue_lock:['Arma de Blue Lock','⚔'],
anime_focus_blue_lock:['Foco de Blue Lock','◆'],
anime_altar_overlord:['Marco de Overlord','✦'],
anime_weapon_overlord:['Arma de Overlord','⚔'],
anime_focus_overlord:['Foco de Overlord','◆'],
anime_altar_reincarnated_slime:['Marco de Reincarnated Slime','✦'],
anime_weapon_reincarnated_slime:['Arma de Reincarnated Slime','⚔'],
anime_focus_reincarnated_slime:['Foco de Reincarnated Slime','◆'],
anime_altar_seven_deadly_sins:['Marco de Seven Deadly Sins','✦'],
anime_weapon_seven_deadly_sins:['Arma de Seven Deadly Sins','⚔'],
anime_focus_seven_deadly_sins:['Foco de Seven Deadly Sins','◆'],
anime_altar_fate:['Marco de Fate','✦'],
anime_weapon_fate:['Arma de Fate','⚔'],
anime_focus_fate:['Foco de Fate','◆'],
anime_altar_fire_force:['Marco de Fire Force','✦'],
anime_weapon_fire_force:['Arma de Fire Force','⚔'],
anime_focus_fire_force:['Foco de Fire Force','◆'],
anime_altar_mob_psycho_100:['Marco de Mob Psycho 100','✦'],
anime_weapon_mob_psycho_100:['Arma de Mob Psycho 100','⚔'],
anime_focus_mob_psycho_100:['Foco de Mob Psycho 100','◆'],
anime_altar_pokemon:['Marco de Pokemon','✦'],
anime_weapon_pokemon:['Arma de Pokemon','⚔'],
anime_focus_pokemon:['Foco de Pokemon','◆']
});
export const ANIME_BLOCKS=Object.keys(ANIME_ITEMS).filter(id=>id.endsWith('_altar'));
ANIME_BLOCKS.push(...Object.keys(ANIME_ITEMS).filter(id=>id.startsWith('anime_altar_')&&!ANIME_BLOCKS.includes(id)));
export const ANIME_ITEM_BLOCKS=Object.fromEntries(ANIME_BLOCKS.map(id=>[id,id]));
export const ANIME_RECIPES=[
{name:'Marco da Maré',out:'anime_pirate_altar',n:1,pattern:[['plank','gold_ingot','plank'],['iron_ingot','workbench','iron_ingot'],['plank','redstone','plank']],requiresMod:'anime_pirate'},
{name:'Manoplas de Impacto',out:'pirate_wraps',n:1,pattern:[['leather','iron_ingot','leather'],['leather','leather','leather']],requiresMod:'anime_pirate'},
{name:'Sinal de Expedição',out:'anime_titan_altar',n:1,pattern:[['iron_ingot','wool','iron_ingot'],['stick','workbench','stick'],['iron_ingot','redstone','iron_ingot']],requiresMod:'anime_titan'},
{name:'Arreio de Cabo 2D',out:'scout_harness',n:1,pattern:[['iron_ingot','string','iron_ingot'],['leather','redstone','leather'],['iron_ingot','string','iron_ingot']],requiresMod:'anime_titan'},
{name:'Lâmina de Aço',out:'scout_blade',n:2,pattern:[['iron_ingot','iron_ingot',null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'anime_titan'},
{name:'Portal de Caça',out:'anime_shadow_altar',n:1,pattern:[['obsidian','ender_pearl','obsidian'],['diamond','workbench','diamond'],['obsidian','redstone','obsidian']],requiresMod:'anime_shadow'},
{name:'Núcleo Sombrio',out:'shadow_core',n:1,pattern:[['coal','ender_pearl','coal'],['redstone','diamond','redstone'],['coal','ender_pearl','coal']],requiresMod:'anime_shadow'},
{name:'Selo Shinobi',out:'anime_ninja_altar',n:1,pattern:[['paper','lapis','paper'],['string','workbench','string'],['paper','redstone','paper']],requiresMod:'anime_ninja'},
{name:'Pergaminho de Chakra',out:'chakra_scroll',n:1,pattern:[['paper','paper','paper'],['paper','lapis','paper'],['paper','paper','paper']],requiresMod:'anime_ninja'},
{name:'Cristal de Ki',out:'anime_ki_altar',n:1,pattern:[['gold_ingot','diamond','gold_ingot'],['redstone','workbench','redstone'],['gold_ingot','lapis','gold_ingot']],requiresMod:'anime_ki'},
{name:'Esfera de Ki',out:'ki_orb',n:2,pattern:[['redstone','glowstone_dust','redstone'],['glowstone_dust','diamond','glowstone_dust'],['redstone','glowstone_dust','redstone']],requiresMod:'anime_ki'},
{name:'Faixa de Treino',out:'saiyan_band',n:1,pattern:[['wool','wool','wool'],['leather','leather','leather']],requiresMod:'anime_ki'}
];
export const ANIME_SKILLS={
anime_pirate:[{id:'stretch_punch',name:'Punho Estendido',level:1,cost:12,cooldown:1.4,kind:'melee'},{id:'deck_slam',name:'Impacto no Convés',level:3,cost:24,cooldown:6,kind:'area'},{id:'sea_king_form',name:'Forma de Maré',level:5,cost:35,cooldown:16,kind:'transform'}],
anime_titan:[{id:'grapple_dash',name:'Gancho de Travessia',level:1,cost:10,cooldown:2,kind:'move'},{id:'dual_blades',name:'Corte Duplo',level:3,cost:22,cooldown:5,kind:'melee'},{id:'nape_strike',name:'Investida na Nuca',level:5,cost:36,cooldown:14,kind:'boss'}],
anime_shadow:[{id:'shadow_bolt',name:'Dardo Umbral',level:1,cost:12,cooldown:2,kind:'projectile'},{id:'shadow_extract',name:'Vínculo de Sombra',level:3,cost:28,cooldown:12,kind:'summon'},{id:'monarch_burst',name:'Ruptura do Portal',level:5,cost:42,cooldown:16,kind:'area'}],
anime_ninja:[{id:'chakra_bolt',name:'Disparo de Chakra',level:1,cost:10,cooldown:1.7,kind:'projectile'},{id:'clone_step',name:'Passo das Imagens',level:3,cost:24,cooldown:7,kind:'move'},{id:'spiral_sphere',name:'Esfera Espiral',level:5,cost:38,cooldown:13,kind:'melee'}],
anime_ki:[{id:'ki_blast',name:'Rajada de Ki',level:1,cost:12,cooldown:1.8,kind:'projectile'},{id:'aerial_burst',name:'Impulso Aéreo',level:3,cost:25,cooldown:7,kind:'move'},{id:'ascendant_state',name:'Estado Ascendente',level:5,cost:40,cooldown:18,kind:'transform'}]
};
ANIME_SKILLS['demon_slayer']=[{id:'demon_slayer_strike',name:'Corte do Alvorecer',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:15,color:'#bc5254'},{id:'demon_slayer_art',name:'Dança das Brasas',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:19,color:'#bc5254'},{id:'demon_slayer_awakening',name:'Marca da Vigília',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#bc5254'}];
ANIME_SKILLS['jujutsu_kaisen']=[{id:'jujutsu_kaisen_strike',name:'Pulso Amaldiçoado',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:16,color:'#8b66c8'},{id:'jujutsu_kaisen_art',name:'Ruptura do Véu',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:20,color:'#8b66c8'},{id:'jujutsu_kaisen_awakening',name:'Domínio Lacrado',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#8b66c8'}];
ANIME_SKILLS['my_hero_academia']=[{id:'my_hero_academia_strike',name:'Impulso Heroico',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:17,color:'#4e9ad2'},{id:'my_hero_academia_art',name:'Estouro de Impacto',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:21,color:'#4e9ad2'},{id:'my_hero_academia_awakening',name:'Limite Superado',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#4e9ad2'}];
ANIME_SKILLS['bleach']=[{id:'bleach_strike',name:'Corte Espiritual',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:18,color:'#7355aa'},{id:'bleach_art',name:'Onda de Reiatsu',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:22,color:'#7355aa'},{id:'bleach_awakening',name:'Liberação da Lâmina',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#7355aa'}];
ANIME_SKILLS['hunter_x_hunter']=[{id:'hunter_x_hunter_strike',name:'Reforço do Nen',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:19,color:'#62a36b'},{id:'hunter_x_hunter_art',name:'Pulso de Emissão',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:23,color:'#62a36b'},{id:'hunter_x_hunter_awakening',name:'Voto do Caçador',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#62a36b'}];
ANIME_SKILLS['sword_art_online']=[{id:'sword_art_online_strike',name:'Combo de Duas Lâminas',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:15,color:'#5596c8'},{id:'sword_art_online_art',name:'Avanço de Dados',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:24,color:'#5596c8'},{id:'sword_art_online_awakening',name:'Sincronia Dupla',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#5596c8'}];
ANIME_SKILLS['black_clover']=[{id:'black_clover_strike',name:'Selo Elemental',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:16,color:'#704eb5'},{id:'black_clover_art',name:'Tempestade de Mana',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:19,color:'#704eb5'},{id:'black_clover_awakening',name:'Manto Arcano',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#704eb5'}];
ANIME_SKILLS['fairy_tail']=[{id:'fairy_tail_strike',name:'Rajada da Guilda',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:17,color:'#cc7046'},{id:'fairy_tail_art',name:'Explosão de Éter',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:20,color:'#cc7046'},{id:'fairy_tail_awakening',name:'Passo da Fada',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#cc7046'}];
ANIME_SKILLS['one_punch_man']=[{id:'one_punch_man_strike',name:'Punho Meteórico',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:18,color:'#d35b52'},{id:'one_punch_man_art',name:'Onda de Choque',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:21,color:'#d35b52'},{id:'one_punch_man_awakening',name:'Investida Suprema',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#d35b52'}];
ANIME_SKILLS['chainsaw_man']=[{id:'chainsaw_man_strike',name:'Corte Serrilhado',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:19,color:'#9a493d'},{id:'chainsaw_man_art',name:'Frenesi do Caçador',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:22,color:'#9a493d'},{id:'chainsaw_man_awakening',name:'Marcha do Caos',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#9a493d'}];
ANIME_SKILLS['tokyo_ghoul']=[{id:'tokyo_ghoul_strike',name:'Garra Carmesim',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:15,color:'#5c4147'},{id:'tokyo_ghoul_art',name:'Fome da Máscara',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:23,color:'#5c4147'},{id:'tokyo_ghoul_awakening',name:'Predação Noturna',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#5c4147'}];
ANIME_SKILLS['jojo']=[{id:'jojo_strike',name:'Golpe do Manifesto',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:16,color:'#bb9851'},{id:'jojo_art',name:'Eco do Guardião',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:24,color:'#bb9851'},{id:'jojo_awakening',name:'Presença Astral',level:5,cost:38,cooldown:15,kind:'summon',effect:'summon',damage:0,color:'#bb9851'}];
ANIME_SKILLS['fullmetal_alchemist']=[{id:'fullmetal_alchemist_strike',name:'Transmutação Rápida',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:17,color:'#a6a385'},{id:'fullmetal_alchemist_art',name:'Muralha de Pedra',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:19,color:'#a6a385'},{id:'fullmetal_alchemist_awakening',name:'Círculo Perfeito',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#a6a385'}];
ANIME_SKILLS['blue_lock']=[{id:'blue_lock_strike',name:'Arrancada de Precisão',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:18,color:'#39a7db'},{id:'blue_lock_art',name:'Chute de Ruptura',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:20,color:'#39a7db'},{id:'blue_lock_awakening',name:'Olho do Atacante',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#39a7db'}];
ANIME_SKILLS['overlord']=[{id:'overlord_strike',name:'Dardo do Trono',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:19,color:'#5e4e82'},{id:'overlord_art',name:'Véu do Soberano',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:21,color:'#5e4e82'},{id:'overlord_awakening',name:'Legião Convocada',level:5,cost:38,cooldown:15,kind:'summon',effect:'summon',damage:0,color:'#5e4e82'}];
ANIME_SKILLS['reincarnated_slime']=[{id:'reincarnated_slime_strike',name:'Absorção Vital',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:15,color:'#63a889'},{id:'reincarnated_slime_art',name:'Onda Evolutiva',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:22,color:'#63a889'},{id:'reincarnated_slime_awakening',name:'Núcleo Desperto',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#63a889'}];
ANIME_SKILLS['seven_deadly_sins']=[{id:'seven_deadly_sins_strike',name:'Arco da Relíquia',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:16,color:'#b04d54'},{id:'seven_deadly_sins_art',name:'Contra-Golpe',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:23,color:'#b04d54'},{id:'seven_deadly_sins_awakening',name:'Vontade do Cavaleiro',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#b04d54'}];
ANIME_SKILLS['fate']=[{id:'fate_strike',name:'Lança do Pacto',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:17,color:'#9f774b'},{id:'fate_art',name:'Estocada do Guardião',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:24,color:'#9f774b'},{id:'fate_awakening',name:'Servo Invocado',level:5,cost:38,cooldown:15,kind:'summon',effect:'summon',damage:0,color:'#9f774b'}];
ANIME_SKILLS['fire_force']=[{id:'fire_force_strike',name:'Propulsão Ígnea',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:18,color:'#dc673f'},{id:'fire_force_art',name:'Explosão de Combustão',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:19,color:'#dc673f'},{id:'fire_force_awakening',name:'Sobrecarga Térmica',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#dc673f'}];
ANIME_SKILLS['mob_psycho_100']=[{id:'mob_psycho_100_strike',name:'Empurrão Psíquico',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:19,color:'#9163c4'},{id:'mob_psycho_100_art',name:'Onda Telecinética',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:20,color:'#9163c4'},{id:'mob_psycho_100_awakening',name:'Pico Psíquico',level:5,cost:38,cooldown:15,kind:'transform',effect:'form',damage:0,color:'#9163c4'}];
ANIME_SKILLS['pokemon']=[{id:'pokemon_strike',name:'Comando Elemental',level:1,cost:12,cooldown:1.8,kind:'projectile',effect:'projectile',damage:15,color:'#70b8e7'},{id:'pokemon_art',name:'Rajada do Companheiro',level:3,cost:25,cooldown:6,kind:'area',effect:'area',damage:21,color:'#70b8e7'},{id:'pokemon_awakening',name:'Parceiro de Batalha',level:5,cost:38,cooldown:15,kind:'summon',effect:'summon',damage:0,color:'#70b8e7'}];
for(const [mod,skills] of Object.entries(ANIME_SKILLS))skills.forEach((skill,index)=>skill.index=index);
export const ANIME_BOSSES={anime_pirate:{type:'anime_pirate_boss',name:'Corsário das Marés',hp:150,damage:12,speed:3.8,color:'#b75b40',drop:'pirate_bounty'},anime_titan:{type:'anime_titan_boss',name:'Colosso da Fronteira',hp:260,damage:18,speed:2.4,color:'#a06b55',drop:'scout_blade'},anime_shadow:{type:'anime_shadow_boss',name:'Guardião do Portal',hp:190,damage:15,speed:3.2,color:'#6652a5',drop:'shadow_core'},anime_ninja:{type:'anime_ninja_boss',name:'Mestre do Selo',hp:175,damage:14,speed:4.1,color:'#477ca2',drop:'chakra_shard'},anime_ki:{type:'anime_ki_boss',name:'Rival Ascendente',hp:215,damage:16,speed:3.5,color:'#c27a38',drop:'ki_orb'}};
Object.assign(ANIME_BOSSES,{'demon_slayer':{type:'anime_boss_demon_slayer',name:'Oni do Eclipse',hp:150,damage:12,speed:2.8,color:'#bc5254',drop:'anime_weapon_demon_slayer',style:'rush',scale:1.35},
'jujutsu_kaisen':{type:'anime_boss_jujutsu_kaisen',name:'Espírito do Véu',hp:172,damage:14,speed:3.05,color:'#8b66c8',drop:'anime_weapon_jujutsu_kaisen',style:'pulse',scale:1.1},
'my_hero_academia':{type:'anime_boss_my_hero_academia',name:'Rival da Academia',hp:194,damage:16,speed:3.3,color:'#4e9ad2',drop:'anime_weapon_my_hero_academia',style:'teleport',scale:1.1},
'bleach':{type:'anime_boss_bleach',name:'Espectro da Ruína',hp:216,damage:18,speed:3.55,color:'#7355aa',drop:'anime_weapon_bleach',style:'guard',scale:1.1},
'hunter_x_hunter':{type:'anime_boss_hunter_x_hunter',name:'Avaliador do Nen',hp:238,damage:12,speed:2.8,color:'#62a36b',drop:'anime_weapon_hunter_x_hunter',style:'summon',scale:1.1},
'sword_art_online':{type:'anime_boss_sword_art_online',name:'Guardião do Andar',hp:150,damage:14,speed:3.05,color:'#5596c8',drop:'anime_weapon_sword_art_online',style:'rush',scale:1.1},
'black_clover':{type:'anime_boss_black_clover',name:'Mago do Grimório',hp:172,damage:16,speed:3.3,color:'#704eb5',drop:'anime_weapon_black_clover',style:'projectile',scale:1.35},
'fairy_tail':{type:'anime_boss_fairy_tail',name:'Titã da Guilda',hp:194,damage:18,speed:3.55,color:'#cc7046',drop:'anime_weapon_fairy_tail',style:'pulse',scale:1.1},
'one_punch_man':{type:'anime_boss_one_punch_man',name:'Campeão Urbano',hp:216,damage:12,speed:2.8,color:'#d35b52',drop:'anime_weapon_one_punch_man',style:'rush',scale:1.1},
'chainsaw_man':{type:'anime_boss_chainsaw_man',name:'Demônio da Oficina',hp:238,damage:14,speed:3.05,color:'#9a493d',drop:'anime_weapon_chainsaw_man',style:'rush',scale:1.1},
'tokyo_ghoul':{type:'anime_boss_tokyo_ghoul',name:'Predador Mascarado',hp:150,damage:16,speed:3.3,color:'#5c4147',drop:'anime_weapon_tokyo_ghoul',style:'drain',scale:1.1},
'jojo':{type:'anime_boss_jojo',name:'Duelista do Eco',hp:172,damage:18,speed:3.55,color:'#bb9851',drop:'anime_weapon_jojo',style:'summon',scale:1.1},
'fullmetal_alchemist':{type:'anime_boss_fullmetal_alchemist',name:'Alquimista Renegado',hp:194,damage:12,speed:2.8,color:'#a6a385',drop:'anime_weapon_fullmetal_alchemist',style:'pulse',scale:1.1},
'blue_lock':{type:'anime_boss_blue_lock',name:'Artilheiro da Liga',hp:216,damage:14,speed:3.05,color:'#39a7db',drop:'anime_weapon_blue_lock',style:'rush',scale:1.35},
'overlord':{type:'anime_boss_overlord',name:'Sentinela do Trono',hp:238,damage:16,speed:3.3,color:'#5e4e82',drop:'anime_weapon_overlord',style:'summon',scale:1.1},
'reincarnated_slime':{type:'anime_boss_reincarnated_slime',name:'Predador do Núcleo',hp:150,damage:18,speed:3.55,color:'#63a889',drop:'anime_weapon_reincarnated_slime',style:'drain',scale:1.35},
'seven_deadly_sins':{type:'anime_boss_seven_deadly_sins',name:'Cavaleiro da Relíquia',hp:172,damage:12,speed:2.8,color:'#b04d54',drop:'anime_weapon_seven_deadly_sins',style:'guard',scale:1.1},
'fate':{type:'anime_boss_fate',name:'Guardião do Pacto',hp:194,damage:14,speed:3.05,color:'#9f774b',drop:'anime_weapon_fate',style:'projectile',scale:1.1},
'fire_force':{type:'anime_boss_fire_force',name:'Infernal da Brigada',hp:216,damage:16,speed:3.3,color:'#dc673f',drop:'anime_weapon_fire_force',style:'rush',scale:1.1},
'mob_psycho_100':{type:'anime_boss_mob_psycho_100',name:'Eco Psíquico',hp:238,damage:18,speed:3.55,color:'#9163c4',drop:'anime_weapon_mob_psycho_100',style:'pulse',scale:1.1},
'pokemon':{type:'anime_boss_pokemon',name:'Desafiante da Liga',hp:150,damage:12,speed:2.8,color:'#70b8e7',drop:'anime_weapon_pokemon',style:'summon',scale:1.1}});
ANIME_RECIPES.push(
{name:'Marco · Demon Slayer',out:'anime_altar_demon_slayer',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'demon_slayer'},
{name:'Arma · Demon Slayer',out:'anime_weapon_demon_slayer',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'demon_slayer'},
{name:'Foco · Demon Slayer',out:'anime_focus_demon_slayer',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'demon_slayer'},
{name:'Marco · Jujutsu Kaisen',out:'anime_altar_jujutsu_kaisen',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'jujutsu_kaisen'},
{name:'Arma · Jujutsu Kaisen',out:'anime_weapon_jujutsu_kaisen',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'jujutsu_kaisen'},
{name:'Foco · Jujutsu Kaisen',out:'anime_focus_jujutsu_kaisen',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'jujutsu_kaisen'},
{name:'Marco · My Hero Academia',out:'anime_altar_my_hero_academia',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'my_hero_academia'},
{name:'Arma · My Hero Academia',out:'anime_weapon_my_hero_academia',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'my_hero_academia'},
{name:'Foco · My Hero Academia',out:'anime_focus_my_hero_academia',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'my_hero_academia'},
{name:'Marco · Bleach',out:'anime_altar_bleach',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'bleach'},
{name:'Arma · Bleach',out:'anime_weapon_bleach',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'bleach'},
{name:'Foco · Bleach',out:'anime_focus_bleach',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'bleach'},
{name:'Marco · Hunter X Hunter',out:'anime_altar_hunter_x_hunter',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'hunter_x_hunter'},
{name:'Arma · Hunter X Hunter',out:'anime_weapon_hunter_x_hunter',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'hunter_x_hunter'},
{name:'Foco · Hunter X Hunter',out:'anime_focus_hunter_x_hunter',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'hunter_x_hunter'},
{name:'Marco · Sword Art Online',out:'anime_altar_sword_art_online',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'sword_art_online'},
{name:'Arma · Sword Art Online',out:'anime_weapon_sword_art_online',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'sword_art_online'},
{name:'Foco · Sword Art Online',out:'anime_focus_sword_art_online',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'sword_art_online'},
{name:'Marco · Black Clover',out:'anime_altar_black_clover',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'black_clover'},
{name:'Arma · Black Clover',out:'anime_weapon_black_clover',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'black_clover'},
{name:'Foco · Black Clover',out:'anime_focus_black_clover',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'black_clover'},
{name:'Marco · Fairy Tail',out:'anime_altar_fairy_tail',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'fairy_tail'},
{name:'Arma · Fairy Tail',out:'anime_weapon_fairy_tail',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'fairy_tail'},
{name:'Foco · Fairy Tail',out:'anime_focus_fairy_tail',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'fairy_tail'},
{name:'Marco · One Punch Man',out:'anime_altar_one_punch_man',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'one_punch_man'},
{name:'Arma · One Punch Man',out:'anime_weapon_one_punch_man',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'one_punch_man'},
{name:'Foco · One Punch Man',out:'anime_focus_one_punch_man',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'one_punch_man'},
{name:'Marco · Chainsaw Man',out:'anime_altar_chainsaw_man',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'chainsaw_man'},
{name:'Arma · Chainsaw Man',out:'anime_weapon_chainsaw_man',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'chainsaw_man'},
{name:'Foco · Chainsaw Man',out:'anime_focus_chainsaw_man',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'chainsaw_man'},
{name:'Marco · Tokyo Ghoul',out:'anime_altar_tokyo_ghoul',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'tokyo_ghoul'},
{name:'Arma · Tokyo Ghoul',out:'anime_weapon_tokyo_ghoul',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'tokyo_ghoul'},
{name:'Foco · Tokyo Ghoul',out:'anime_focus_tokyo_ghoul',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'tokyo_ghoul'},
{name:'Marco · Jojo',out:'anime_altar_jojo',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'jojo'},
{name:'Arma · Jojo',out:'anime_weapon_jojo',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'jojo'},
{name:'Foco · Jojo',out:'anime_focus_jojo',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'jojo'},
{name:'Marco · Fullmetal Alchemist',out:'anime_altar_fullmetal_alchemist',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'fullmetal_alchemist'},
{name:'Arma · Fullmetal Alchemist',out:'anime_weapon_fullmetal_alchemist',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'fullmetal_alchemist'},
{name:'Foco · Fullmetal Alchemist',out:'anime_focus_fullmetal_alchemist',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'fullmetal_alchemist'},
{name:'Marco · Blue Lock',out:'anime_altar_blue_lock',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'blue_lock'},
{name:'Arma · Blue Lock',out:'anime_weapon_blue_lock',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'blue_lock'},
{name:'Foco · Blue Lock',out:'anime_focus_blue_lock',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'blue_lock'},
{name:'Marco · Overlord',out:'anime_altar_overlord',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'overlord'},
{name:'Arma · Overlord',out:'anime_weapon_overlord',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'overlord'},
{name:'Foco · Overlord',out:'anime_focus_overlord',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'overlord'},
{name:'Marco · Reincarnated Slime',out:'anime_altar_reincarnated_slime',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'reincarnated_slime'},
{name:'Arma · Reincarnated Slime',out:'anime_weapon_reincarnated_slime',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'reincarnated_slime'},
{name:'Foco · Reincarnated Slime',out:'anime_focus_reincarnated_slime',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'reincarnated_slime'},
{name:'Marco · Seven Deadly Sins',out:'anime_altar_seven_deadly_sins',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'seven_deadly_sins'},
{name:'Arma · Seven Deadly Sins',out:'anime_weapon_seven_deadly_sins',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'seven_deadly_sins'},
{name:'Foco · Seven Deadly Sins',out:'anime_focus_seven_deadly_sins',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'seven_deadly_sins'},
{name:'Marco · Fate',out:'anime_altar_fate',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'fate'},
{name:'Arma · Fate',out:'anime_weapon_fate',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'fate'},
{name:'Foco · Fate',out:'anime_focus_fate',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'fate'},
{name:'Marco · Fire Force',out:'anime_altar_fire_force',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'fire_force'},
{name:'Arma · Fire Force',out:'anime_weapon_fire_force',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'fire_force'},
{name:'Foco · Fire Force',out:'anime_focus_fire_force',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'fire_force'},
{name:'Marco · Mob Psycho 100',out:'anime_altar_mob_psycho_100',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'mob_psycho_100'},
{name:'Arma · Mob Psycho 100',out:'anime_weapon_mob_psycho_100',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'mob_psycho_100'},
{name:'Foco · Mob Psycho 100',out:'anime_focus_mob_psycho_100',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'mob_psycho_100'},
{name:'Marco · Pokemon',out:'anime_altar_pokemon',n:1,pattern:[['iron_ingot','redstone','iron_ingot'],['lapis','workbench','lapis'],['iron_ingot','diamond','iron_ingot']],requiresMod:'pokemon'},
{name:'Arma · Pokemon',out:'anime_weapon_pokemon',n:1,pattern:[['iron_ingot',null,null],[null,'iron_ingot',null],[null,'stick',null]],requiresMod:'pokemon'},
{name:'Foco · Pokemon',out:'anime_focus_pokemon',n:1,pattern:[['redstone','lapis','redstone'],['lapis','diamond','lapis'],['redstone','lapis','redstone']],requiresMod:'pokemon'}
);
export function normalizeAnimeProgress(input={}){const out={};for(const m of ANIME_ADAPTERS){const s=input[m.id]||{};out[m.id]={level:Math.max(1,Math.min(30,Math.floor(Number(s.level)||1))),xp:Math.max(0,Math.min(99999,Number(s.xp)||0)),energy:Math.max(0,Math.min(100,Number.isFinite(Number(s.energy))?Number(s.energy):100)),cooldown:Math.max(0,Math.min(60,Number(s.cooldown)||0)),selectedSkill:Math.max(0,Math.min(2,Math.floor(Number(s.selectedSkill)||0))),formTime:Math.max(0,Math.min(20,Number(s.formTime)||0)),wins:Math.max(0,Math.min(10000,Math.floor(Number(s.wins)||0))),extracted:Math.max(0,Math.min(10000,Math.floor(Number(s.extracted)||0)))}}return out}
export function gainAnimeXp(progress,id,amount=0){const p=normalizeAnimeProgress(progress),s=p[id];if(!s)return p;s.xp+=Math.max(0,Number(amount)||0);while(s.xp>=Math.floor(35+s.level*22)&&s.level<30){s.xp-=Math.floor(35+s.level*22);s.level++}return p}
export function unlockedAnimeSkills(id,level){return (ANIME_SKILLS[id]||[]).filter(s=>level>=s.level)}
export function compatibleAnimeMods(ids){const valid=new Set(ANIME_ADAPTERS.map(m=>m.id));return [...new Set(ids)].filter(id=>valid.has(id))}
export function useAnimeSkill(id,progress,skillIndex,context={}){const p=normalizeAnimeProgress(progress),s=p[id],skill=ANIME_SKILLS[id]?.[skillIndex];if(!s||!skill)return {ok:false,progress:p,error:'Essa habilidade não existe.'};if(s.level<skill.level)return {ok:false,progress:p,error:`Desbloqueia no nível ${skill.level}.`};if(s.cooldown>0)return {ok:false,progress:p,error:`Recarga: ${Math.ceil(s.cooldown)} s.`};if(s.energy<skill.cost)return {ok:false,progress:p,error:'Energia insuficiente.'};s.energy-=skill.cost;s.cooldown=skill.cooldown;s.selectedSkill=skillIndex;if(skill.kind==='transform')s.formTime=10;return {ok:true,progress:p,skill,context}}
