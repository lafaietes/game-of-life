import {loadScenes} from "./registry.js";
const frame=document.querySelector("iframe"),error=document.querySelector("#error");let scenes=[],index=0;
function show(i){if(i<0||i>=scenes.length)return;index=i;frame.src=scenes[index].url;frame.hidden=false;}
function keys(e){if(e.repeat)return;if(e.key==="PageDown"||e.key==="PageUp"){e.preventDefault();show(index+(e.key==="PageDown"?1:-1));}else if(e.key==="Escape"&&!document.fullscreenElement&&!frame.contentDocument?.fullscreenElement){location.href="index.html";}}
window.addEventListener("keydown",keys);frame.addEventListener("load",()=>{try{frame.contentWindow.addEventListener("keydown",keys);frame.contentWindow.focus();}catch{}});
try{const params=new URLSearchParams(location.search);scenes=(await loadScenes({review:params.get("review")==="1"})).filter(s=>s.ready);if(!scenes.length)throw Error("Nenhuma cena disponível neste modo.");const target=scenes.findIndex(s=>s.id===params.get("scene"));show(target<0?0:target);}catch(e){error.hidden=false;error.textContent=e.message;const a=document.createElement("a");a.href="index.html";a.style.color="inherit";a.textContent=" Voltar";error.append(a);}
