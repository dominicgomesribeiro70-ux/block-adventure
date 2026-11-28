// Receitas próprias e verificáveis, usando padrões vanilla adaptados à grade 2x2/3x3.
import {JAVA_CRAFT_RECIPES,modRecipeEnabled} from './java-adapters.js';
import {ANIME_RECIPES} from './anime-adapters.js';
import {EXTRA_RECIPES} from './vanilla-expansion.js';
export const RECIPES=[
 {name:'Tábuas ×4',out:'plank',n:4,pattern:[['wood']]},
 {name:'Gravetos ×4',out:'stick',n:4,pattern:[['plank'],['plank']]},
 {name:'Bancada de trabalho',out:'workbench',n:1,pattern:[['plank','plank'],['plank','plank']]},
 {name:'Tochas ×4',out:'torch',n:4,pattern:[['coal'],['stick']]},
 {name:'Picareta de madeira',out:'pick_wood',n:1,pattern:[['plank','plank','plank'],[null,'stick',null],[null,'stick',null]]},
 {name:'Picareta de pedra',out:'pick_stone',n:1,pattern:[['cobblestone','cobblestone','cobblestone'],[null,'stick',null],[null,'stick',null]]},
 {name:'Picareta de ferro',out:'pick_iron',n:1,pattern:[['iron_ingot','iron_ingot','iron_ingot'],[null,'stick',null],[null,'stick',null]]},
 {name:'Machado de madeira',out:'axe_wood',n:1,pattern:[['plank','plank'],['plank','stick'],[null,'stick']]},
 {name:'Espada de madeira',out:'sword_wood',n:1,pattern:[['plank'],['plank'],['stick']]},
 {name:'Espada de pedra',out:'sword_stone',n:1,pattern:[['cobblestone'],['cobblestone'],['stick']]},
 {name:'Pá de madeira',out:'shovel_wood',n:1,pattern:[['plank'],['stick'],['stick']]},
 {name:'Pá de pedra',out:'shovel_stone',n:1,pattern:[['cobblestone'],['stick'],['stick']]},
 {name:'Machado de pedra',out:'axe_stone',n:1,pattern:[['cobblestone','cobblestone'],['cobblestone','stick'],[null,'stick']]},
 {name:'Pá de ferro',out:'shovel_iron',n:1,pattern:[['iron_ingot'],['stick'],['stick']]},
 {name:'Machado de ferro',out:'axe_iron',n:1,pattern:[['iron_ingot','iron_ingot'],['iron_ingot','stick'],[null,'stick']]},
 {name:'Espada de ferro',out:'sword_iron',n:1,pattern:[['iron_ingot'],['iron_ingot'],['stick']]},
 {name:'Picareta de ouro',out:'pick_gold',n:1,pattern:[['gold_ingot','gold_ingot','gold_ingot'],[null,'stick',null],[null,'stick',null]]},
 {name:'Picareta de diamante',out:'pick_diamond',n:1,pattern:[['diamond','diamond','diamond'],[null,'stick',null],[null,'stick',null]]},
 {name:'Machado de ouro',out:'axe_gold',n:1,pattern:[['gold_ingot','gold_ingot'],['gold_ingot','stick'],[null,'stick']]},
 {name:'Machado de diamante',out:'axe_diamond',n:1,pattern:[['diamond','diamond'],['diamond','stick'],[null,'stick']]},
 {name:'Pá de ouro',out:'shovel_gold',n:1,pattern:[['gold_ingot'],['stick'],['stick']]},
 {name:'Pá de diamante',out:'shovel_diamond',n:1,pattern:[['diamond'],['stick'],['stick']]},
 {name:'Espada de ouro',out:'sword_gold',n:1,pattern:[['gold_ingot'],['gold_ingot'],['stick']]},
 {name:'Espada de diamante',out:'sword_diamond',n:1,pattern:[['diamond'],['diamond'],['stick']]},
 {name:'Tesoura',out:'shears',n:1,pattern:[['iron_ingot',null],[null,'iron_ingot']]},
 {name:'Fornalha',out:'furnace',n:1,pattern:[['cobblestone','cobblestone','cobblestone'],['cobblestone',null,'cobblestone'],['cobblestone','cobblestone','cobblestone']]},
 {name:'Baú',out:'chest',n:1,pattern:[['plank','plank','plank'],['plank',null,'plank'],['plank','plank','plank']]},
 {name:'Porta ×3',out:'door',n:3,pattern:[['plank','plank'],['plank','plank'],['plank','plank']]},
 {name:'Cama',out:'bed',n:1,pattern:[['wool','wool','wool'],['plank','plank','plank']]},
 {name:'Pederneira e aço',out:'flint_and_steel',n:1,pattern:[['iron_ingot'],['flint']]},
 {name:'Pedra luminosa',out:'glowstone',n:1,pattern:[['glowstone_dust','glowstone_dust'],['glowstone_dust','glowstone_dust']]},
 {name:'Graveto ×4',out:'stick',n:4,pattern:[['plank'],['plank']]},
 {name:'Papel ×3',out:'paper',n:3,pattern:[['sugar_cane','sugar_cane','sugar_cane']]},
 {name:'Livro',out:'book',n:1,pattern:[['paper','paper'],['paper','leather']]},
 {name:'Bloco de arenito',out:'sandstone',n:1,pattern:[['sand','sand'],['sand','sand']]},
 {name:'Tijolos de pedra',out:'stone_bricks',n:4,pattern:[['stone','stone'],['stone','stone']]},
 {name:'Estante de livros',out:'bookshelf',n:1,pattern:[['plank','plank','plank'],['book','book','book'],['plank','plank','plank']]},
 {name:'Arco',out:'bow',n:1,pattern:[['stick','string'],['stick','string'],['stick','string']]},
 {name:'Omnitrix',out:'omnitrix',n:1,pattern:[['gold_ingot','redstone','gold_ingot'],['iron_ingot','diamond','iron_ingot'],['gold_ingot','redstone','gold_ingot']]},
 {name:'Flechas ×4',out:'arrow',n:4,pattern:[['flint'],['stick'],['feather']]},
 {name:'Tijolo de argila',out:'brick_item',n:1,smelt:{input:'clay_ball',fuel:'coal',time:8}},
 {name:'Bloco de tijolos',out:'brick',n:1,pattern:[['brick_item','brick_item'],['brick_item','brick_item']]},
 {name:'Pedra',out:'stone',n:1,smelt:{input:'cobblestone',fuel:'coal',time:8}},
 {name:'Bloco de vidro',out:'glass',n:1,smelt:{input:'sand',fuel:'coal',time:8}},
 {name:'Lingote de ferro',out:'iron_ingot',n:1,smelt:{input:'raw_iron',fuel:'coal',time:10}},
 {name:'Lingote de ouro',out:'gold_ingot',n:1,smelt:{input:'raw_gold',fuel:'coal',time:10}},
 {name:'Cobre bruto fundido',out:'copper_ingot',n:1,smelt:{input:'raw_copper',fuel:'coal',time:10}},
 {name:'Carne assada',out:'cooked_meat',n:1,smelt:{input:'raw_meat',fuel:'coal',time:8}},
 {name:'Pó metálico → ferro',out:'iron_ingot',n:1,smelt:{input:'industrial_dust',fuel:'coal',time:8}},
 {name:'Pó térmico → cobre',out:'copper_ingot',n:1,smelt:{input:'thermal_dust',fuel:'coal',time:8}},
 {name:'Pó enriquecido → ferro',out:'iron_ingot',n:1,smelt:{input:'meka_dust',fuel:'coal',time:8}}
];
RECIPES.push(...JAVA_CRAFT_RECIPES,...ANIME_RECIPES,...EXTRA_RECIPES);
function fits(pattern,grid,size){let ph=pattern.length,pw=Math.max(...pattern.map(r=>r.length));if(ph>size||pw>size)return false;for(let oy=0;oy<=size-ph;oy++)for(let ox=0;ox<=size-pw;ox++){let ok=true;for(let y=0;y<size;y++)for(let x=0;x<size;x++){let expected=y>=oy&&y<oy+ph&&x>=ox&&x<ox+pw?(pattern[y-oy][x-ox]||null):null;let actual=grid[y*size+x]?.id||null;if(expected!==actual)ok=false}if(ok)return true}return false}
export function recipeAvailable(recipe){return modRecipeEnabled(recipe,id=>typeof window==='undefined'||!window.baModEnabled||window.baModEnabled(id))}
export function matchRecipe(grid,size){return RECIPES.find(r=>r.pattern&&!r.smelt&&recipeAvailable(r)&&fits(r.pattern,grid,size))||null}
export function consumeRecipe(grid,size,r){if(!r||!fits(r.pattern,grid,size))return false;let ph=r.pattern.length,pw=Math.max(...r.pattern.map(x=>x.length));outer:for(let oy=0;oy<=size-ph;oy++)for(let ox=0;ox<=size-pw;ox++){let ok=true;for(let y=0;y<size;y++)for(let x=0;x<size;x++){let expected=y>=oy&&y<oy+ph&&x>=ox&&x<ox+pw?(r.pattern[y-oy][x-ox]||null):null;if((grid[y*size+x]?.id||null)!==expected)ok=false}if(ok){for(let y=0;y<ph;y++)for(let x=0;x<pw;x++)if(r.pattern[y][x]){let s=grid[(y+oy)*size+x+ox];if(--s.count<=0)grid[(y+oy)*size+x+ox]=null}return true}}
 return false}
