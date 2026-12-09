import {start} from '../../core/scene-runtime.mjs';
import {stateFrom} from '../../core/life-engine.mjs';
start({maxCue:1,
markup(c,{place,credit}){return c===0?place(86,72,1420,'<h1 style="font-size:76px">O Jogo da Vida dentro de si mesmo</h1><p class="lead" style="margin-top:17px">OTCA metapixel · Brice Due · 2006</p>')+place(95,300,770,'<p class="big" style="font-size:110px">2048 × 2048</p><p class="lead" style="margin-top:15px">posições por metacélula</p><p class="big" style="font-size:100px;margin-top:58px">35 328</p><p class="lead" style="margin-top:15px">gerações por passo interno</p>')+place(980,258,500,'<p class="over">Cada metacélula é um circuito de Life</p>')+place(972,687,540,'<p class="label">B3/S23 · sinais entre 8 metacélulas vizinhas</p>')+credit('Brice Due, 2006 · LifeWiki: OTCA metapixel · Ghassaei, MIT, 2016'):'';},
assets:c=>c===1?[{file:'mathematics/otca-zoom.mp4',alt:'OTCA — vídeo',style:'left:0;top:0;width:1600px;height:900px;object-fit:contain;'}]:[],
draw(c,t,{ctx,grid,ice,fg}){if(c!==0)return;const x=1035,y=346,s=99;grid(stateFrom([[-1,-1],[1,-1],[0,1]]),x,y,3,3,s,{ox:-1,oy:-1,fg,lines:true});ctx.strokeStyle=ice;ctx.lineWidth=3;ctx.strokeRect(x+s,y+s,s,s);if(Math.floor(t/2.5)%2===1){ctx.fillStyle=ice;ctx.fillRect(x+s+6,y+s+6,s-12,s-12);}}
});
