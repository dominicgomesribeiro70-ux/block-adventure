const DEFAULTS={jump:0,cancel:1,inventory:2,secondary:3,prev:4,next:5,place:6,mine:7,info:8,pause:9};
const XBOX=['A','B','X','Y','LB','RB','LT','RT','VIEW','MENU','LS','RS','↑','↓','←','→'];
const PS=['✕','○','□','△','L1','R1','L2','R2','TOUCHPAD','OPTIONS','L3','R3','↑','↓','←','→'];
export class GamepadInput{
 constructor(){this.index=null;this.id='';this.family='controle';this.previous=[];this.repeat={dx:0,dy:0,timer:0};this.connected=false;this.triggerBase=null;try{this.bindings={...DEFAULTS,...JSON.parse(localStorage.getItem('ba-gamepad-bindings')||'{}')}}catch{this.bindings={...DEFAULTS}}}
 get labels(){const table=this.family==='playstation'?PS:this.family==='xbox'?XBOX:XBOX.map((_,i)=>`B${i+1}`);return {jump:table[this.bindings.jump]||'A',mine:table[this.bindings.mine]||'RT',place:table[this.bindings.place]||'LT',inventory:table[this.bindings.inventory]||'X',secondary:table[this.bindings.secondary]||'Y',cancel:table[this.bindings.cancel]||'B',next:table[this.bindings.next]||'RB',prev:table[this.bindings.prev]||'LB',pause:table[this.bindings.pause]||'MENU',info:table[this.bindings.info]||'VIEW'}}
 identify(id=''){if(/playstation|dualshock|dualsense|sony|cuh-zct|cfi-zct/i.test(id))return 'playstation';if(/xbox|microsoft|045e|028e|0e6f/i.test(id))return 'xbox';return 'generic'}
 buttonName(i){return this.labels[Object.keys(this.bindings).find(k=>this.bindings[k]===i)]||`botão ${i+1}`}
 setBinding(action,index){if(!(action in DEFAULTS))return;this.bindings[action]=Math.max(0,Math.min(15,Number(index)||0));try{localStorage.setItem('ba-gamepad-bindings',JSON.stringify(this.bindings))}catch{}}
 update(dt,cb={}){const pads=typeof navigator!=='undefined'&&navigator.getGamepads?[...navigator.getGamepads()]:[];let pad=this.index!=null?pads[this.index]:null;if(!pad||!pad.connected){pad=pads.find(x=>x?.connected)||null;if(pad){const changed=!this.connected||this.id!==(pad.id||'Gamepad');this.index=pad.index;this.previous=[];this.triggerBase=null;this._minePrev=false;this._placePrev=false;this.id=pad.id||'Gamepad';this.family=this.identify(this.id);if(changed){this.connected=true;cb.connected?.(this.id,this.labels)}}else if(this.connected){this.connected=false;this.index=null;this.id='';cb.disconnected?.()}if(!pad)return;}
 const pressed=(n)=>{const b=pad.buttons?.[n];return !!(b&&(b.pressed||b.value>.55))},was=(n)=>!!this.previous[n],action=(name)=>pressed(this.bindings[name]),edge=(name)=>action(name)&&!was(this.bindings[name]),axis=(n)=>pad.axes?.[n]||0;
 const dead=.24,ax=axis(0),ay=axis(1),left=pressed(14)||ax< -dead,right=pressed(15)||ax>dead,up=pressed(12)||ay< -dead,down=pressed(13)||ay>dead;
 // Em controles Android sem mapping "standard", LT/RT às vezes chegam como eixos analógicos.
 if(!this.triggerBase)this.triggerBase=[axis(4),axis(5)];const trigger=(i)=>{const now=axis(i+4),base=this.triggerBase[i]??0;return Math.abs(now-base)>.48&&(base<-.3?now>-.45:now>.55)};
 const mineNow=action('mine')||(!pad.mapping&&trigger(1)),placeNow=action('place')||(!pad.mapping&&trigger(0));
 cb.move?.((right?1:0)-(left?1:0),action('jump'),edge('jump'));
 cb.mine?.(mineNow,mineNow&&!this._minePrev);this._minePrev=mineNow;if(placeNow&&!this._placePrev)cb.place?.();this._placePrev=placeNow;if(edge('inventory'))cb.inventory?.();if(edge('cancel'))cb.cancel?.();if(edge('secondary'))cb.secondary?.();if(edge('pause'))cb.pause?.();if(edge('prev'))cb.prev?.();if(edge('next'))cb.next?.();if(edge('info'))cb.info?.();if(edge('jump'))cb.accept?.();
 const dx=(right?1:0)-(left?1:0),dy=(down?1:0)-(up?1:0);if(dx||dy){if(this.repeat.dx!==dx||this.repeat.dy!==dy){this.repeat={dx,dy,timer:0};cb.navigate?.(dx,dy)}else{this.repeat.timer+=dt;if(this.repeat.timer>.36){this.repeat.timer-=.13;cb.navigate?.(dx,dy)}}}else this.repeat={dx:0,dy:0,timer:0};this.previous=pad.buttons?.map(b=>!!(b&&(b.pressed||b.value>.55)))||[];
 }
}
export {DEFAULTS as GAMEPAD_DEFAULTS};
