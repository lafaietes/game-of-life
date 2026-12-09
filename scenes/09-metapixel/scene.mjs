import {start} from '../../core/scene-runtime.mjs';
import {stateFrom,step} from '../../core/life-engine.mjs';
import {glider} from '../../core/patterns.mjs';
start({maxCue:1,
markup(c,{place,credit}){return c===0?'':place(86,83,1420,'<h1 style="font-size:86px">Uma célula feita de células.</h1>')+place(96,275,795,'<p class="big" style="font-size:123px">2048 × 2048</p><p class="lead" style="margin-top:18px">posições por metacélula</p><p class="big" style="font-size:111px;margin-top:65px">35 328</p><p class="lead" style="margin-top:16px">gerações por passo interno</p>')+place(970,725,500,'<p class="small">Brice Due · 2006</p>')+credit('Life in Life · Phillip Bradbury (vídeo) · OTCA metapixel: LifeWiki; Ghassaei, MIT, 2016');},
assets:c=>c===0?[{file:'mathematics/otca-zoom.mp4',alt:'OTCA — vídeo',style:'left:0;top:0;width:1600px;height:900px;object-fit:contain;'}]:[{file:'mathematics/otca-frame.jpg',alt:'Fotograma ampliado do vídeo de OTCA',style:'left:930px;top:245px;width:600px;height:450px;object-fit:contain;image-rendering:pixelated;'}],
draw(c,t,{ctx,grid,fg,ice,loaded}){if(c===1&&!loaded.has('mathematics/otca-frame.jpg')){grid(stateFrom(glider),1010,350,7,7,60,{ox:-2,oy:-2,fg,lines:true});}}
});
