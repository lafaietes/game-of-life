import {loadScenes} from "./registry.js";
const list=document.querySelector("#scenes"),summary=document.querySelector("#summary"),play=document.querySelector("#play");
try{
 const scenes=await loadScenes();
 const ready=scenes.filter(s=>s.ready);
 summary.textContent=ready.length+" de "+scenes.length+" cenas disponíveis para projeção. Os rascunhos estão excluídos.";
 play.hidden=ready.length===0;
 for(const scene of scenes){
  const li=document.createElement("li"),title=document.createElement("strong"),detail=document.createElement("p");
  title.textContent=scene.number+" — "+scene.title+" ("+scene.seconds+" s)";
  detail.textContent=scene.description+" "+(scene.ready?"Disponível.":scene.status==="local"?"Importação local pendente.":"Por produzir ou validar.");
  li.append(title,detail);
  if(scene.ready){const link=document.createElement("a");link.href="viewer.html?scene="+encodeURIComponent(scene.id);link.textContent="Abrir cena";li.append(link);}
  list.append(li);
 }
}catch(error){summary.textContent=error.message+" Utiliza um servidor HTTP local, não file://."}
