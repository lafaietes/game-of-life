import {loadScenes} from "./registry.js";
const list=document.querySelector("#scenes"),summary=document.querySelector("#summary"),play=document.querySelector("#play"),review=document.querySelector("#review");
try{
 const scenes=await loadScenes({review:true});const ready=scenes.filter(s=>s.ready);
 const approved=ready.filter(s=>s.status!=="review");
 summary.textContent=ready.length+" de "+scenes.length+" cenas disponíveis para revisão; "+approved.length+" para projeção.";
 play.hidden=!approved.length;review.hidden=!ready.length;
 for(const scene of scenes){const li=document.createElement("li"),title=document.createElement("strong"),detail=document.createElement("p");
  title.textContent=scene.number+" — "+scene.title+" ("+scene.seconds+" s)";
  detail.textContent=scene.description+" "+(scene.ready?scene.status==="review"?"Em revisão.":"Disponível.":scene.status==="local"?"Importação local pendente.":"Por produzir.");li.append(title,detail);
  if(scene.ready){const link=document.createElement("a");link.href="viewer.html?review=1&scene="+encodeURIComponent(scene.id);link.textContent="Abrir cena";li.append(link);}list.append(li);
 }
}catch(error){summary.textContent=error.message+" Utiliza um servidor HTTP local, não file://."}
