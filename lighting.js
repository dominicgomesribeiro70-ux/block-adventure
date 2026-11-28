export function nightFactor(time){return (1-Math.cos(time*Math.PI*2))*0.5}
export function drawLighting(ctx,w,h,time,cameraY,nightVision=false){const n=nightFactor(time);if(n<.05)return;ctx.save();ctx.fillStyle=`rgba(9,13,35,${n*(nightVision ? .16 : .66)})`;ctx.fillRect(0,0,w,h);ctx.restore()}
