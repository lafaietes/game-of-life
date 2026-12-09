import {start} from '../../core/scene-runtime.mjs';
import {coordinates} from '../../core/life-engine.mjs';
import {rs} from '../../core/patterns.mjs';
start({maxCue:1,
markup(c,{place,credit}){return c===0?place(100,210,860,'<h1 style="font-size:82px">Dois estados.<br>Regras locais.<br>Computação universal.</h1>'):place(95,165,730,'<p class="lead">A música da apresentação</p><h1 style="font-size:96px;margin-top:35px">Cellular<br>Automata.</h1><p class="lead" style="margin-top:27px">Pondskater · 2010</p><p class="small" style="margin-top:38px">Gerada com algoritmos baseados no Jogo da Vida.</p>')+credit('Pondskater, Cellular Automata · Bandcamp · descrição do próprio artista');},
assets:c=>c===1?[{file:'culture/pondskater.jpg',alt:'Capa de Cellular Automata de Pondskater',style:'left:890px;top:130px;width:560px;height:560px;object-fit:contain'}]:[],
draw(c,t,{ctx,fg,ice}){if(c!==0)return;const n=Math.min(120,Math.floor(t*24)+10);for(let g=0;g<=n;g++){ctx.fillStyle=g===n?fg:'rgba(167,185,221,.32)';for(const k of rs[g]){const [x,y]=coordinates(k),u=930+g*3.65+x*4.6-y*3.6,v=407+g*.8+x*2.6+y*3.5;ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+4.6,v+2.6);ctx.lineTo(u+1,v+6.1);ctx.lineTo(u-3.6,v+3.5);ctx.closePath();ctx.fill();}}}
});
