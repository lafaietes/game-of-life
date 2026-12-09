export async function loadScenes({review=false}={}){
 const response=await fetch(new URL("../scenes/manifest.json",import.meta.url),{cache:"no-store"});
 if(!response.ok)throw Error("Não foi possível carregar o manifesto.");
 const scenes=await response.json();
 return Promise.all(scenes.map(async scene=>{
  const playable=["approved","local",...(review?["review"]:[])].includes(scene.status);
  let path=new URL("../"+scene.path,import.meta.url),exists=false;
  if(playable){try{let r=await fetch(path,{method:"HEAD",cache:"no-store"});exists=r.ok;if(scene.id==="01-opening"){const preferred=new URL("../scenes/01-opening/presentation.html",import.meta.url);const preferredResponse=await fetch(preferred,{method:"HEAD",cache:"no-store"});if(preferredResponse.ok){path=preferred;exists=true;}}if(!exists&&scene.id==="01-opening"){path=new URL("../scenes/01-opening/public.html",import.meta.url);r=await fetch(path,{method:"HEAD",cache:"no-store"});exists=r.ok;}}catch{}}
  return {...scene,url:path.href,ready:playable&&exists};
 }));
}
