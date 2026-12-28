// Shared deterministic arena geometry, in world metres.
export const obstacles=[];
for(let i=0;i<24;i++){
 const x=(i%6-2.5)*27,z=(Math.floor(i/6)-1.5)*36;
 if(Math.hypot(x,z)<20)continue;
 obstacles.push({x,z,w:8+(i%3)*2,d:9+(i%2)*3,h:5+(i%4)*1.5});
}
export function blocked(x,z,r=.65){return Math.abs(x)>96||Math.abs(z)>96||obstacles.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)}
export function clearLine(a,b){const n=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.7);for(let i=1;i<n;i++){let t=i/n;if(blocked(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t,.05))return false}return true}
