export async function loadScenes({review=false}={}){
 const response=await fetch(new URL("../scenes/manifest.json",import.meta.url),{cache:"no-store"});
 if(!response.ok)throw Error("Não foi possível carregar o manifesto.");
 const scenes=await response.json();
 return Promise.all(scenes.map(async scene=>{
  const playable=["approved","local",...(review?["review"]:[])].includes(scene.status);
  const path=new URL("../"+scene.path,import.meta.url);let exists=false;
  if(playable){try{const r=await fetch(path,{method:"HEAD",cache:"no-store"});exists=r.ok;}catch{}}
  return {...scene,url:path.href,ready:playable&&exists};
 }));
}
