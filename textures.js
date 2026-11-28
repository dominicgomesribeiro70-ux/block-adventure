import {BLOCK_COLORS,ITEM_META} from './blocks.js';import {getTextureCanvas} from './resource-packs.js';import {drawPixelItem} from './item-sprites.js';
const cache=new Map();
const METALS={wood:['#805630','#b9844d'],stone:['#777c7d','#b0b0a8'],iron:['#bfc5c3','#eef0e8'],gold:['#e8bd39','#fff080'],diamond:['#43bfc1','#b1fff2'],netherite:['#504354','#89728c']};
function pixel(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function stableSeed(id){let n=2166136261;for(const ch of id)n=Math.imul(n^ch.charCodeAt(0),16777619)>>>0;return n}
function drawTool(c,id){const mat=Object.keys(METALS).find(k=>id.includes(k))||'wood',[dark,light]=METALS[mat];const wooden='#76502f';if(id==='omnitrix'){pixel(c,4,2,8,12,'#22332d');pixel(c,5,3,6,10,'#171f1c');pixel(c,6,5,4,5,'#60e978');pixel(c,7,6,2,3,'#c6ff5d');pixel(c,2,6,3,4,'#4c5960');pixel(c,11,6,3,4,'#4c5960');pixel(c,5,1,6,2,'#9da9a4');pixel(c,5,13,6,2,'#6b756e');return}if(id==='bow'){pixel(c,6,1,3,2,dark);pixel(c,4,3,2,2,dark);pixel(c,3,5,2,6,dark);pixel(c,4,11,2,2,dark);pixel(c,6,13,3,2,dark);pixel(c,8,3,1,10,light);pixel(c,8,7,4,1,'#b7a17d');pixel(c,11,5,1,5,'#b7a17d');return}if(id==='shears'){pixel(c,3,3,5,5,'#c9d2d2');pixel(c,8,8,5,5,'#c9d2d2');pixel(c,5,7,6,2,'#aa7650');pixel(c,11,4,2,2,'#e8eeee');pixel(c,3,11,2,2,'#e8eeee');return}if(id==='flint_and_steel'){pixel(c,4,8,7,3,'#887258');pixel(c,8,4,3,9,'#bec8c7');pixel(c,10,3,2,3,'#e3a84a');pixel(c,6,6,2,2,'#e5d2ac');return}
 if(id.startsWith('pick_')){pixel(c,2,2,11,2,dark);pixel(c,1,4,2,2,dark);pixel(c,12,4,2,2,dark);pixel(c,7,4,2,9,wooden);pixel(c,6,10,2,4,wooden);pixel(c,6,2,6,1,light)}
 else if(id.startsWith('axe_')){pixel(c,3,2,7,2,dark);pixel(c,2,4,7,3,dark);pixel(c,7,5,2,8,wooden);pixel(c,6,11,2,3,wooden);pixel(c,3,2,4,1,light)}
 else if(id.startsWith('shovel_')){pixel(c,5,1,6,4,dark);pixel(c,6,1,4,1,light);pixel(c,7,5,2,7,wooden);pixel(c,6,12,4,2,wooden)}
 else{pixel(c,7,1,3,9,dark);pixel(c,8,2,1,6,light);pixel(c,4,9,9,2,wooden);pixel(c,6,11,5,2,wooden);pixel(c,7,13,3,2,wooden)}
}
function drawIcon(c,id){
 if(drawPixelItem(c,id))return;
 const meta=ITEM_META[id]||{};const seed=stableSeed(id);c.imageSmoothingEnabled=false;
 if(meta.tool||meta.kind==='weapon'||meta.kind==='device'||/^(pick_|axe_|shovel_|sword_)/.test(id)){drawTool(c,id);return}
 if(id==='torch'){pixel(c,7,6,3,9,'#79502f');pixel(c,7,3,3,4,'#ffb52e');pixel(c,6,1,5,3,'#ffe978');pixel(c,8,0,2,2,'#fff4b0');return}
 if(id==='stick'||id==='arrow'){pixel(c,7,3,2,11,'#99633c');pixel(c,8,2,1,10,'#c18a52');if(id==='arrow'){pixel(c,5,2,4,2,'#d8ddd4');pixel(c,4,3,2,2,'#d8ddd4');pixel(c,8,13,3,2,'#ddd8c9')}return}
 if(id==='paper'||id==='book'){pixel(c,3,2,10,12,id==='book'?'#d6c49b':'#f2efe1');pixel(c,3,2,10,1,id==='book'?'#8a5a33':'#ffffff');pixel(c,3,13,10,1,id==='book'?'#63412b':'#c7c1b2');if(id==='book'){pixel(c,3,3,2,10,'#814c31');pixel(c,6,5,5,1,'#7a756a');pixel(c,6,8,5,1,'#7a756a');pixel(c,6,11,4,1,'#7a756a')}else{pixel(c,5,5,6,1,'#c5c1b4');pixel(c,5,8,5,1,'#c5c1b4');pixel(c,5,11,6,1,'#c5c1b4')}return}
 if(/bread/.test(id)){pixel(c,3,6,10,7,'#a86d31');pixel(c,4,4,9,8,'#d7a454');pixel(c,6,3,5,2,'#edc979');pixel(c,5,6,2,1,'#f2d997');pixel(c,10,8,2,1,'#f2d997');return}
 if(/apple/.test(id)){pixel(c,4,5,8,8,'#b82e2c');pixel(c,3,7,2,4,'#d74937');pixel(c,11,7,2,4,'#d74937');pixel(c,7,3,4,2,'#54813b');pixel(c,8,1,2,3,'#795332');pixel(c,5,6,2,2,'#f17a51');return}
 if(/carrot/.test(id)){pixel(c,6,4,6,9,'#d87825');pixel(c,7,6,4,1,'#f2a345');pixel(c,8,9,3,1,'#f2a345');pixel(c,8,2,2,3,'#4e8e43');pixel(c,5,1,3,3,'#62a64d');return}
 if(/meat|fish|potato|beetroot/.test(id)){const col=/cooked/.test(id)?'#a75335':/fish/.test(id)?'#78adbd':/potato/.test(id)?'#b68d54':/beetroot/.test(id)?'#a6384a':'#cc7770';pixel(c,3,5,10,8,col);pixel(c,5,3,6,3,/cooked/.test(id)?'#d49b5d':'#e5b5a4');pixel(c,4,6,2,2,'#f1d5ad');pixel(c,10,9,2,2,'#713b38');return}
 if(/seeds|sapling/.test(id)){pixel(c,7,7,2,7,'#785333');pixel(c,4,5,4,4,'#478b40');pixel(c,8,3,4,5,'#63a84b');pixel(c,5,4,2,2,'#8bc85b');return}
 const block=id.replace(/^(raw_|cobbled_)/,'');const base=BLOCK_COLORS[block]||'#b69c6a';pixel(c,1,2,14,12,base);pixel(c,1,2,14,1,'#ffffff55');pixel(c,1,13,14,1,'#00000044');pixel(c,1,3,1,9,'#ffffff30');pixel(c,14,3,1,9,'#00000035');
 if(['coal','raw_iron','raw_gold','raw_copper','iron_ingot','gold_ingot','copper_ingot','diamond','emerald','lapis','redstone','quartz'].includes(id)){
  const col=id.includes('diamond')?'#53d8d5':id.includes('emerald')?'#4ebd75':id.includes('lapis')?'#476cbd':id.includes('redstone')?'#c94948':id.includes('gold')?'#edcf4d':id.includes('copper')?'#c97850':id.includes('iron')?'#cfad99':id==='coal'?'#303438':id==='quartz'?'#eee3d9':'#ad9e83';
  pixel(c,4,5,8,7,col);pixel(c,6,4,5,1,'#ffffffaa');pixel(c,4,11,8,1,'#00000044');pixel(c,5,6,2,2,'#ffffff66');
 }else if(id==='workbench'){pixel(c,2,3,12,3,'#d0ad72');pixel(c,3,7,4,5,'#76502f');pixel(c,9,7,4,5,'#aa7540')}
 else if(id==='furnace'){pixel(c,3,3,10,10,'#444746');pixel(c,5,5,6,6,'#252827');pixel(c,6,9,4,3,'#e07739');pixel(c,7,10,2,1,'#ffdc5d')}
 else if(id==='chest'){pixel(c,2,4,12,9,'#a16e36');pixel(c,2,7,12,2,'#503727');pixel(c,7,7,2,3,'#e0bf55');pixel(c,3,5,10,1,'#d3a060')}
 else{for(let i=0;i<5;i++){const x=2+(seed+i*7)%12,y=3+((seed>>>(i%4*4))%9);pixel(c,x,y,1,1,i%2?'#ffffff38':'#00000038')}}
}
export function drawItemIcon(canvas,id){
 const custom=getTextureCanvas('item',id);const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=false;
 if(custom){c.drawImage(custom,0,0,canvas.width,canvas.height);return}
 let img=cache.get(id);if(!img){img=document.createElement('canvas');img.width=16;img.height=16;drawIcon(img.getContext('2d'),id);cache.set(id,img)}c.drawImage(img,0,0,canvas.width,canvas.height)
}
export function paintItemIcons(root){if(root.matches?.('canvas[data-pixel-item]'))drawItemIcon(root,root.dataset.pixelItem);for(const c of root.querySelectorAll('canvas[data-pixel-item]'))drawItemIcon(c,c.dataset.pixelItem)}
export function pixelIconMarkup(id){return `<canvas class="pixel-icon" width="16" height="16" data-pixel-item="${String(id).replace(/[&"<>']/g,'')}"></canvas>`}
if(typeof window!=='undefined')window.addEventListener('ba-texture-change',()=>{cache.clear();document.querySelectorAll('canvas[data-pixel-item]').forEach(c=>drawItemIcon(c,c.dataset.pixelItem))});
