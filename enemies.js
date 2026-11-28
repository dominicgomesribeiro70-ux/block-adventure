import {IMPLEMENTED_DIMENSION_MOBS} from './dimensions.js';
const MOB_STATS={
 piglin:{hp:44,speed:3.4,damage:8},piglin_brute:{hp:70,speed:3.8,damage:15},zombified_piglin:{hp:50,speed:3.2,damage:10},hoglin:{hp:58,speed:3.8,damage:13},magma_cube:{hp:38,speed:2.8,damage:8},strider:{hp:40,speed:1.6,damage:0},blaze:{hp:42,speed:3.1,damage:8,ranged:true},ghast:{hp:60,speed:2.1,damage:12,ranged:true,flying:true},wither_skeleton:{hp:55,speed:3.5,damage:12},zombie:{hp:40,speed:2.6,damage:6},enderman:{hp:80,speed:4.2,damage:14},shulker:{hp:60,speed:0,damage:10,ranged:true},ender_dragon:{hp:300,speed:3,damage:18,boss:true},
 slime:{hp:32,speed:3.2,damage:5},
 'night-stalker':{hp:46,speed:3.7,damage:9},
 creeper:{hp:36,speed:2.8,damage:0},
 skeleton:{hp:38,speed:3.1,damage:7},
 spider:{hp:34,speed:4.4,damage:8},
 bat:{hp:20,speed:5.2,damage:3}
};
export class Creature{
 constructor(x,y,type='slime'){
  const stats=MOB_STATS[type]||MOB_STATS.slime;
  this.x=x;this.y=y;this.type=type;this.hp=stats.hp;this.maxHp=stats.hp;
  this.speed=stats.speed;this.attackDamage=stats.damage;this.aggressionScale=1;this.explosionScale=0;
  this.vx=0;this.vy=0;this.w=.9;this.h=1.42;this.cool=0;this.fuse=0;
  this.phase=Math.random()*6;this.dead=false;this.exploded=false;this.hitFlash=0;this.ranged=!!stats.ranged;this.flying=!!stats.flying;this.boss=!!stats.boss;this.neutral=['zombified_piglin','enderman','strider'].includes(type);this.provoked=false;this.witherTimer=0;
 }
 update(dt,player,world,night,lessAggressive=false,saferCreepers=false,difficulty='normal'){
  this.phase+=dt;this.hitFlash=Math.max(0,this.hitFlash-dt);this.aggressionScale=lessAggressive ? .52 : 1;this.explosionScale=saferCreepers ? .55 : 0;this.cool-=dt;
  const dx=player.x-this.x,dist=Math.abs(dx);if(this.neutral&&!this.provoked){if(Math.random()<dt*.2)this.vx=(Math.random()-.5)*(this.type==='strider'?1.2:.45);this.x+=this.vx*dt;this.vx*=Math.max(0,1-dt*2);this.applyGravity(dt,world);return}if(difficulty==='peaceful'){this.vx=0;this.fuse=0;this.applyGravity(dt,world);return}
  if(this.type==='night-stalker'&&!night&&dist>7){this.vx*=.85;this.applyGravity(dt,world);return}if(this.ranged&&dist<10&&dist>2&&this.cool<=0&&difficulty!=='peaceful'){const scale=difficulty==='hard'?1.5:difficulty==='easy' ? .65 : 1;player.hurt(this.attackDamage*scale);this.cool=this.type==='ghast'?2.4:1.8;return}if(this.flying){this.vx+=Math.sign(dx)*dt*this.speed*.8;this.vx=Math.max(-2.5,Math.min(2.5,this.vx));this.x+=this.vx*dt;this.y+=Math.sin(this.phase*1.4)*dt*.65;if(dist<1.2&&this.cool<=0&&difficulty!=='peaceful'){player.hurt(this.attackDamage*(difficulty==='hard'?1.5:difficulty==='easy'?.65:1));this.cool=1.5}return}if(this.witherTimer>0){this.witherTimer=Math.max(0,this.witherTimer-dt);if(this.witherTimer===0&&difficulty!=='peaceful')player.hurt(2)}
  if(this.type==='creeper'&&dist<(saferCreepers?1.4:2.2)){
   this.vx=0;this.fuse+=dt;
   if(this.fuse>=1.4){this.exploded=true;this.dead=true;const radius=saferCreepers?2.2:3.6,d=Math.max(0,radius-dist);player.hurt((saferCreepers?16:30)*d/radius*(difficulty==='hard'?1.5:difficulty==='easy' ? .65 : 1));player.vx+=Math.sign(player.x-this.x)*(player.safeFallEnabled?1.2:saferCreepers?2.4:5);return}
  }else if(this.type==='creeper')this.fuse=Math.max(0,this.fuse-dt*.6);
  if(dist<11*this.aggressionScale){this.vx+=Math.sign(dx)*dt*(this.type==='night-stalker'?7:this.speed);this.vx=Math.max(-2.4,Math.min(2.4,this.vx))}else this.vx*=Math.max(0,1-dt*3);
  const nextX=this.x+this.vx*dt,probeY=this.y+this.h*.72;
  if(this.vx&& (world.isSolid(Math.floor(nextX+.08),Math.floor(probeY))||world.isSolid(Math.floor(nextX+this.w-.08),Math.floor(probeY)))){this.vx=-this.vx*.35}else this.x=nextX;
  this.applyGravity(dt,world);
  if(dist<.9&&this.cool<=0&&this.type!=='creeper'&&difficulty!=='peaceful'){const scale=difficulty==='hard'?1.5:difficulty==='easy' ? .65 : 1;player.hurt(this.attackDamage*(lessAggressive ? .7 : 1)*scale);if(this.type==='wither_skeleton')this.witherTimer=3;this.cool=1.1}
 }
 applyGravity(dt,world){
  this.vy=Math.min(12,this.vy+22*dt);const nextY=this.y+this.vy*dt;
  if(this.vy>=0){const foot=Math.floor(nextY+this.h),left=Math.floor(this.x+.08),right=Math.floor(this.x+this.w-.08);
   if(world.isSolid(left,foot)||world.isSolid(right,foot)){this.y=foot-this.h;this.vy=0;return}}
  else{const head=Math.floor(nextY),left=Math.floor(this.x+.08),right=Math.floor(this.x+this.w-.08);
   if(world.isSolid(left,head)||world.isSolid(right,head)){this.y=head+1;this.vy=0;return}}
  this.y=nextY;
 }
 hit(d,world=null){if(this.dead)return;this.provoked=true;this.hp=Math.max(0,this.hp-Math.max(1,Number(d)||1));this.hitFlash=.12;if(this.hp<=0){this.dead=true;return}if(this.type==='enderman'&&world){for(let i=0;i<8;i++){const x=Math.floor(this.x+(Math.random()<.5?-1:1)*(3+Math.random()*5)),s=world.surface(x);if(world.isSolid(x,s)&&world.get(x,s-1)==='air'&&world.get(x,s-2)==='air'){this.x=x+.05;this.y=s-this.h;this.vx=0;break}}}}
}
export function spawnCreature(world,px,night,more=false){
 let type='slime';const hostile=night&&Math.random()<.7;
 if(world.dimension==='nether'){const roster=IMPLEMENTED_DIMENSION_MOBS.nether;type=roster[Math.floor(Math.random()*roster.length)]}else if(world.dimension==='end'){const roster=IMPLEMENTED_DIMENSION_MOBS.end;type=roster[Math.floor(Math.random()*roster.length)]}else if(hostile){const roster=IMPLEMENTED_DIMENSION_MOBS.overworld.filter(id=>id!=='slime'&&id!=='bat'&&id!=='night-stalker');type=roster[Math.floor(Math.random()*roster.length)];if(more&&Math.random()<.18)type='night-stalker'}
 const side=Math.random()<.5?-1:1,desired=Math.round(px+side*(8+Math.random()*12));
 for(let offset=0;offset<12;offset++)for(const sign of [1,-1]){
  const x=desired+offset*sign,s=world.surface(x),ground=world.get(x,s),head=world.get(x,s-1),upper=world.get(x,s-2);
  if(world.isSolid(x,s)&&head==='air'&&upper==='air'&&ground!=='water'&&ground!=='lava'){const mob=new Creature(x+.05,s-1.42,type);if(mob.flying)mob.y=Math.max(3,s-8-Math.random()*10);return mob}
 }
 const s=world.surface(desired),mob=new Creature(desired+.05,s-1.42,type);if(mob.flying)mob.y=Math.max(3,s-8-Math.random()*10);return mob;
}
