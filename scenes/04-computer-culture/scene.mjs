import {start} from '../../core/scene-runtime.mjs';
start({maxCue:1,
markup(c,{place,credit}){return c===0?place(100,115,770,'<div class="date">1976</div><h1 style="font-size:83px;margin-top:55px">Life, em cor.</h1><p class="lead" style="margin-top:26px">Da revista ao computador pessoal.</p>')+credit('BYTE, junho de 1976 · The Game of LIFE Played in Color'):place(95,630,1400,'<h1 style="font-size:91px">1984.</h1><p class="lead" style="margin-top:12px">A cultura do computador pessoal.</p>')+credit('Bandersnatch, 2018 · representação ficcional retrospetiva');},
assets:c=>c===0?[{file:'history/byte-1976.jpg',alt:'Capa da BYTE de junho de 1976',style:'left:955px;top:45px;width:525px;height:800px'}]:[{file:'culture/bandersnatch.jpg',alt:'Fotograma promocional de Bandersnatch',style:'left:95px;top:60px;width:1410px;height:540px;object-fit:cover;object-position:center 42%;'}],draw(){}
});
