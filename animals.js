const ANIMALS=['cow','pig','sheep','chicken','rabbit'];
const EXTRA=['fox','deer'];
export class Animal{
 constructor(x,y,more=false){this.x=x;this.y=y;this.vx=0;this.vy=0;this.phase=Math.random()*6;const types=[...ANIMALS,...(more?EXTRA:[])];this.type=types[Math.floor(Math.random()*types.length)];this.cool=0;this.w=(this.type==='chicken'||this.type==='rabbit') ? .72 : .92;this.h=(this.type==='chicken'||this.type==='rabbit') ? .9 : 1.15}
 update(dt,player,world){
  this.phase+=dt;this.cool-=dt;
  if(Math.random()<dt*.3)this.vx=(Math.random()-.5)*1.1;
  if(Math.abs(player.x-this.x)<2)this.vx=Math.sign(this.x-player.x)*1.4;
  const nextX=this.x+this.vx*dt,feet=this.y+this.h*.8;
  if(this.vx&&(world.isSolid(Math.floor(nextX+.08),Math.floor(feet))||world.isSolid(Math.floor(nextX+this.w-.08),Math.floor(feet))))this.vx=0;else this.x=nextX;
  this.vy=Math.min(10,this.vy+20*dt);const nextY=this.y+this.vy*dt;
  if(this.vy>=0){const foot=Math.floor(nextY+this.h),left=Math.floor(this.x+.08),right=Math.floor(this.x+this.w-.08);
   if(world.isSolid(left,foot)||world.isSolid(right,foot)){this.y=foot-this.h;this.vy=0;return}}
  this.y=nextY;
 }
}
