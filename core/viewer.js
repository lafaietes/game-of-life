import {loadScenes} from "./registry.js";
const frame=document.querySelector("iframe"),error=document.querySelector("#error");
let scenes=[],index=0;
function show(i){
 if(i<0||i>=scenes.length)return;
 index=i;frame.src=scenes[index].url;frame.hidden=false;
}
function keys(e){
 if(e.key==="PageDown"||e.key==="PageUp"){e.preventDefault();show(index+(e.key==="PageDown"?1:-1));}
 else if(e.key==="Escape"&&!document.fullscreenElement){location.href="index.html";}
}
window.addEventListener("keydown",keys);
frame.addEventListener("load",()=>{try{frame.contentWindow.addEventListener("keydown",keys);frame.contentWindow.focus();}catch{}});
try{
 scenes=(await loadScenes()).filter(s=>s.ready);
 if(!scenes.length)throw Error("Nenhuma cena aprovada disponível. Regressa ao painel de produção.");
 const requested=new URLSearchParams(location.search).get("scene");
 const target=scenes.findIndex(s=>s.id===requested);
 show(target<0?0:target);
}catch(e){error.hidden=false;error.textContent=e.message;const a=document.createElement("a");a.href="index.html";a.style.color="inherit";a.textContent=" Voltar";error.append(a);}
