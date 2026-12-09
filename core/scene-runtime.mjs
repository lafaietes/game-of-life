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
 let cue=0,t=0,last=performance.now(),paused=false,assetReady=false,loaded=new Set(),revision=0;
 stage.classList.toggle('light',!!config.light);
 const api={ctx,place,credit,text,line,grid,arrow,paper,ice,muted};
 const videos=()=>[...copy.querySelectorAll('video')];
 function syncMedia(){for(const v of videos()){if(paused)v.pause();else if(!v.ended)v.play().catch(()=>{});}}
 function show(){revision++;const current=revision;assetReady=false;loaded=new Set();for(const v of videos())v.pause();copy.innerHTML=config.markup(cue,api);copy.classList.remove('fade');void copy.offsetWidth;copy.classList.add('fade');
  for(const a of config.assets?.(cue)||[]){const video=a.file.endsWith('.mp4'),el=video?document.createElement('video'):new Image();el.className='media';el.style.cssText=a.style;el.setAttribute('aria-label',a.alt||'');if(video){el.muted=true;el.playsInline=true;el.preload='auto';el.loop=!!a.loop;el.playbackRate=a.rate||1;}else el.alt=a.alt||'';
   const ready=()=>{if(current!==revision)return;el.classList.add('ready');assetReady=true;loaded.add(a.file);if(video){el.defaultPlaybackRate=a.rate||1;el.playbackRate=a.rate||1;if(a.offset)el.currentTime=a.offset;syncMedia();}};
   el.addEventListener(video?'loadeddata':'load',ready,{once:true});el.src='../../assets/local/'+a.file;copy.append(el);if(video){el.load();} }
 }
 function draw(){ctx.clearRect(0,0,W,H);const fg=config.light?'#262933':paper,sub=config.light?'#5e6069':muted;config.draw?.(cue,t,{...api,fg,sub,assetReady,loaded,f:Math.floor(t*9),g:Math.floor(t*3)});}
 function nextCue(delta){const next=clamp(cue+delta,0,config.maxCue);if(next===cue)return false;cue=next;t=0;paused=false;show();draw();return true;}
 function tick(now){let dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;if(!paused)t+=dt;draw();requestAnimationFrame(tick);}
 addEventListener('keydown',e=>{if(e.repeat)return;if(e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();nextCue(1);}else if(e.key==='Backspace'||e.key==='ArrowLeft'){e.preventDefault();nextCue(-1);}else if(e.key===' '){e.preventDefault();paused=!paused;syncMedia();}else if(e.key.toLowerCase()==='r'){t=0;paused=false;show();}else if(e.key.toLowerCase()==='f'){const d=window.parent===window?document:window.parent.document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen().catch(()=>{});}});
 window.scene={advance:nextCue,seek(c,time){cue=clamp(c,0,config.maxCue);t=Math.max(0,time);paused=true;show();draw();},get cue(){return cue;},get maxCue(){return config.maxCue;}};show();requestAnimationFrame(tick);
}
