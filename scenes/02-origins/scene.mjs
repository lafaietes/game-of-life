import {start} from '../../core/scene-runtime.mjs';
import {stateFrom} from '../../core/life-engine.mjs';
import {rp,rs} from '../../core/patterns.mjs';
start({maxCue:1,
markup(c,{place,credit}){return c===0?place(90,65,1410,'<h2>A procura de um sistema universal simples.</h2>')+place(88,625,650,'<h2>John von Neumann</h2><p class="lead" style="margin-top:12px">29 estados por célula</p>')+place(850,625,650,'<h2>John Horton Conway</h2><p class="lead" style="margin-top:12px">2 estados por célula</p>')+credit('Von Neumann, 1966 · Entrevista de Conway a Rachel Thomas, 2002'):place(90,77,1420,'<h1>Um jogo sem jogadores.</h1>')+place(100,735,650,'<p class="lead">Configuração inicial</p>')+place(840,735,650,'<p class="lead">Evolução autónoma</p>');},
assets:c=>c===0?[{file:'history/von-neumann.jpg',alt:'John von Neumann',style:'left:90px;top:170px;width:655px;height:423px;object-fit:contain;object-position:left center;'},{file:'history/conway.jpg',alt:'John Horton Conway',style:'left:850px;top:170px;width:655px;height:423px;object-fit:contain;object-position:left center;'}]:[],
draw(c,t,{ctx,grid,arrow,sub,f,fg}){if(c===0){ctx.strokeStyle='#777b86';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(800,168);ctx.lineTo(800,755);ctx.stroke();}else{grid(stateFrom(rp),100,260,7,7,55,{ox:-3,oy:-3,fg,lines:true});grid(rs[Math.min(120,f)],840,220,38,34,14,{ox:-19,oy:-17,fg});arrow(505,435,745,435,sub);}}
});
