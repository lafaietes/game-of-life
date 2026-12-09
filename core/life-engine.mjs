// Conway B3/S23, universo infinito esparso. Não depende da renderização.
export const cellKey=(x,y)=>x+","+y;
export const coordinates=key=>key.split(",").map(Number);
export const stateFrom=points=>new Set(points.map(([x,y])=>cellKey(x,y)));
export function step(state){
 const counts=new Map();
 for(const key of state){
  const [x,y]=coordinates(key);
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   if(dx===0&&dy===0)continue;
   const neighbor=cellKey(x+dx,y+dy);
   counts.set(neighbor,(counts.get(neighbor)||0)+1);
  }
 }
 return new Set([...counts].filter(([key,n])=>n===3||(n===2&&state.has(key))).map(([key])=>key));
}
export function evolve(initial,generations){
 if(!Number.isSafeInteger(generations)||generations<0)throw RangeError("Número de gerações inválido");
 const result=[new Set(initial)];
 for(let i=0;i<generations;i++)result.push(step(result.at(-1)));
 return result;
}
export function translate(state,dx,dy){return new Set([...state].map(coordinates).map(([x,y])=>cellKey(x+dx,y+dy)));}
