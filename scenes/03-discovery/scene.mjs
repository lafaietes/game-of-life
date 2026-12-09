import {start} from '../../core/scene-runtime.mjs';
import {gs} from '../../core/patterns.mjs';
start({light:true,maxCue:1,
markup(c,{place,credit}){return c===0?place(90,135,710,'<div class="date">1970</div><h2 style="margin-top:50px">Scientific American</h2><p class="lead" style="margin-top:20px">Martin Gardner · outubro</p><p class="small" style="margin-top:55px">Da matemática recreativa a uma comunidade de investigação.</p>')+credit('Gardner, Scientific American, outubro de 1970'):place(90,75,1420,'<h1 style="font-size:89px">Crescimento ilimitado.</h1>')+place(90,205,1300,'<p class="lead">Gosper · 1970</p>')+place(90,718,1000,'<p class="lead">Um glider a cada 30 gerações.</p>')+place(1110,630,395,'<h2>1971</h2><p class="lead">Lifeline</p><p class="small">Robert Wainwright</p>');},
assets:c=>c===0?[{file:'history/gardner-1970.jpg',alt:'Primeira página do artigo original de Martin Gardner',style:'left:900px;top:43px;width:610px;height:800px;object-fit:contain'}]:[],
draw(c,t,{grid,fg,f}){if(c===1)grid(gs[Math.min(240,f*2)],90,275,104,34,13,{fg,lines:false});}
});
