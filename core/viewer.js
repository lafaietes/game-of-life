import {loadScenes} from "./registry.js";
const frame=document.querySelector("iframe"),error=document.querySelector("#error"),jump=document.querySelector("#jump");let scenes=[],index=0,started=false;
function show(i){if(i<0||i>=scenes.length)return;index=i;loading=true;frame.src=scenes[index].url;frame.hidden=false;jump.hidden=true;}
function start(){}
let loading=false;
function move(delta,whole=false){if(loading)return;const scene=frame.contentWindow?.scene;if(!whole&&scene?.advance?.(delta))return;show(index+delta);}
function keys(e){if(e.repeat)return;const key=e.key,k=key.toLowerCase();if(!started){if(key==='Enter'||key===' '){e.preventDefault();start();}return;}
 if(jump.hidden===false){if(k==='h'||key==='Escape'){e.preventDefault();e.stopImmediatePropagation();jump.hidden=true;frame.contentWindow.focus();}return;}
 if(['ArrowRight','ArrowLeft','Enter','Backspace','PageDown','PageUp','ArrowDown','ArrowUp'].includes(key)){
  e.preventDefault();e.stopImmediatePropagation();const delta=['ArrowRight','Enter','PageDown','ArrowDown'].includes(key)?1:-1;move(delta,['PageDown','PageUp','ArrowDown','ArrowUp'].includes(key));
 }else if(k==='h'){e.preventDefault();e.stopImmediatePropagation();jump.hidden=false;jump.querySelector('button').focus();}
 else if(k==='f'){e.preventDefault();e.stopImmediatePropagation();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{});}
 else if(e.currentTarget===window&&[' ','r'].includes(k)){e.preventDefault();try{frame.contentWindow.dispatchEvent(new frame.contentWindow.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));}catch{}}
}
window.addEventListener('keydown',keys,true);frame.addEventListener('load',()=>{loading=false;try{frame.contentWindow.addEventListener('keydown',keys,true);frame.contentWindow.focus();}catch{}});
try{const params=new URLSearchParams(location.search);scenes=(await loadScenes({review:params.get("approved")!=="1"})).filter(s=>s.ready);if(!scenes.length)throw Error("Nenhuma cena disponível neste modo.");for(const s of scenes){const b=document.createElement('button');b.textContent=s.number+' — '+s.title;b.onclick=()=>show(scenes.indexOf(s));jump.append(b);}const target=scenes.findIndex(s=>s.id===params.get("scene"));started=true;show(target<0?0:target);}catch(e){error.hidden=false;error.textContent=e.message;const a=document.createElement("a");a.href="index.html";a.style.color="inherit";a.textContent=" Voltar";error.append(a);}
