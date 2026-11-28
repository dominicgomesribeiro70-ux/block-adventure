import {itemName,itemMaxStack,ITEM_META} from './blocks.js';import {paintItemIcons,pixelIconMarkup} from './textures.js';
export class Inventory{
 constructor(){this.slots=Array(36).fill(null);this.selected=0;this.cursor=null}
 make(id,count){const meta=ITEM_META[id]||{};return {id,count,durability:meta.durability||null}}
 add(id,n=1,durability=null){const max=itemMaxStack(id);if(max>1)for(let i=0;i<this.slots.length&&n>0;i++){let s=this.slots[i];if(s?.id===id&&s.count<max){let a=Math.min(n,max-s.count);s.count+=a;n-=a}}for(let i=0;i<this.slots.length&&n>0;i++)if(!this.slots[i]){let a=Math.min(n,max);this.slots[i]=this.make(id,a);if(durability!==null&&this.slots[i].durability!==null)this.slots[i].durability=durability;n-=a}return n===0}
 count(id){return this.slots.reduce((a,s)=>a+(s?.id===id?s.count:0),0)}
 take(id,n){for(let i=0;i<this.slots.length&&n>0;i++){let s=this.slots[i];if(s?.id===id){let a=Math.min(n,s.count);s.count-=a;n-=a;if(!s.count)this.slots[i]=null}}return n===0}
 selectedItem(){return this.slots[this.selected]}
 consumeSelected(n=1){let s=this.selectedItem();if(!s||s.count<n)return false;s.count-=n;if(s.count<=0)this.slots[this.selected]=null;return true}
 damageSelected(n=1){const s=this.selectedItem();if(!s||!s.durability)return false;s.durability-=n;if(s.durability<=0){this.slots[this.selected]=null;return true}return false}
 swap(i){if(this.cursor){const t=this.slots[i];if(t&&t.id===this.cursor.id&&itemMaxStack(t.id)>1){const n=Math.min(this.cursor.count,itemMaxStack(t.id)-t.count);t.count+=n;this.cursor.count-=n;if(this.cursor.count<=0)this.cursor=null}else{this.slots[i]=this.cursor;this.cursor=t}}else{this.cursor=this.slots[i];this.slots[i]=null}}
}
export function renderInventory(inv,root,click){root.innerHTML='';for(let i=0;i<36;i++){const s=inv.slots[i],el=document.createElement('button');el.className='slot '+(i<9?'hot-slot ':'')+(i===inv.selected?' selected':'');el.dataset.slot=i;el.innerHTML=s?`${pixelIconMarkup(s.id)}<small>${s.count>1?s.count:''}</small>${s.durability?`<i class="durability"><b style="width:${Math.max(0,s.durability/(ITEM_META[s.id]?.durability||100)*100)}%"></b></i>`:''}<em>${itemName(s.id)}</em>`:'';el.title=s?itemName(s.id):`Slot ${i+1}`;el.addEventListener('click',()=>click(i));root.append(el)}paintItemIcons(root)}
