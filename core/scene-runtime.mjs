import {coordinates} from './life-engine.mjs';
const stage=document.querySelector('#stage'), canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),copy=document.querySelector('#copy');
const W=1600,H=900,paper='#f0eee7',ice='#a7b9dd',muted='#a9adba';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function resize(){stage.style.setProperty('--scale',Math.min(innerWidth/W,innerHeight/H));}addEventListener('resize',resize);resize();
function place(x,y,width,html,extra=''){return `<div class="pos ${extra}" style="left:${x}px;top:${y}px;width:${width}px">${html}</div>`;}
function credit(text){return `<div class="credit">${text}</div>`;}
function text(s,x,y,size=25,color=muted){ctx.fillStyle=color;ctx.font=`${size}px Helvetica, Arial, sans-serif`;ctx.fillText(s,x,y);}
function line(x1,y1,x2,y2,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function grid(state,x,y,nx,ny,cell,opt={}){const {ox=0,oy=0,lines=false,fg=paper,bg='rgba(155,165,190,.13)',accent,clip=true}=opt;ctx.save();if(clip){ctx.beginPath();ctx.rect(x,y,nx*cell,ny*cell);ctx.clip();}if(lines){ctx.strokeStyle=bg;ctx.lineWidth=1;for(let i=0;i<=nx;i++)line(x+i*cell,y,x+i*cell,y+ny*cell,bg);for(let j=0;j<=ny;j++)line(x,y+j*cell,x+nx*cell,y+j*cell,bg);}for(const k of state){const [i,j]=coordinates(k);ctx.fillStyle=accent?.has(k)?ice:fg;const gap=Math.max(1,cell*.12);ctx.fillRect(x+(i-ox)*cell+gap/2,y+(j-oy)*cell+gap/2,cell-gap,cell-gap);}ctx.restore();}
function arrow(x,y,x2,y2,color=muted){line(x,y,x2,y2,color,2);const a=Math.atan2(y2-y,x2-x);line(x2,y2,x2-13*Math.cos(a-.5),y2-13*Math.sin(a-.5),color,2);line(x2,y2,x2-13*Math.cos(a+.5),y2-13*Math.sin(a+.5),color,2);}
export function start(config){
 let cue=0,t=0,last=performance.now(),paused=false,assetReady=false;
 stage.classList.toggle('light',!!config.light);
 const api={ctx,place,credit,text,line,grid,arrow,paper,ice,muted};
 function show(){assetReady=false;copy.innerHTML=config.markup(cue,api);copy.classList.remove('fade');void copy.offsetWidth;copy.classList.add('fade');
  for(const a of config.assets?.(cue)||[]){const img=new Image();img.className='media';img.alt=a.alt;img.style.cssText=a.style;img.onload=()=>{img.classList.add('ready');assetReady=true;};img.src='../../assets/local/'+a.file;copy.append(img);}}
 function draw(){ctx.clearRect(0,0,W,H);const fg=config.light?'#262933':paper,sub=config.light?'#5e6069':muted;config.draw(cue,t,{...api,fg,sub,assetReady,f:Math.floor(t*9),g:Math.floor(t*3)});}
 function nextCue(delta){const next=clamp(cue+delta,0,config.maxCue);if(next===cue)return;cue=next;t=0;show();draw();}
 function tick(now){let dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;if(!paused)t+=dt;draw();requestAnimationFrame(tick);}
 addEventListener('keydown',e=>{if(e.repeat)return;if(e.key==='Enter'){e.preventDefault();nextCue(1);}else if(e.key==='Backspace'){e.preventDefault();nextCue(-1);}else if(e.key===' '){e.preventDefault();paused=!paused;}else if(e.key.toLowerCase()==='r'){t=0;}else if(e.key.toLowerCase()==='f'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});}});
 window.scene={seek(c,time){cue=clamp(c,0,config.maxCue);t=Math.max(0,time);paused=true;show();draw();},get cue(){return cue;}};show();requestAnimationFrame(tick);
}
