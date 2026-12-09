import {start} from '../../core/scene-runtime.mjs';
import {stateFrom,step,coordinates} from '../../core/life-engine.mjs';
import {glider,rp,gs,rs,bs,os,ls,collision,alone} from '../../core/patterns.mjs';
start({light:false,maxCue:1,
markup(cue,{place,credit}){return cue===0?place(95,80,1400,'<h1>Do glider ao sinal</h1>')+place(100,225,1200,'<p class="lead">Canhão de Gosper · emissão a cada 30 gerações</p>')+place(100,735,1100,'<p class="math" style="font-size:39px">P(30k) = 36 + 5k &nbsp; (k ≥ 0)</p><p class="small" style="margin-top:10px">P(t): número de células vivas · sinal presente = 1; ausente = 0</p>'):place(95,75,1400,'<h1>Colisões e operações lógicas</h1>')+place(100,235,1300,'<p class="lead">NOT B · sinal de referência A = 1</p>')+place(120,725,650,'<h2>B = 0 → ¬B = 1</h2>')+place(870,725,650,'<h2>B = 1 → ¬B = 0</h2>');},
assets:cue=>[],
draw(cue,t,{ctx,grid,text,line,arrow,fg,sub,ice,paper,assetReady,f,g}){{if(cue===0){grid(gs[Math.min(240,f*2)],100,300,108,32,13,{lines:false});text('Geração '+Math.min(240,f*2),100,705,23);}else{let n=Math.min(32,Math.floor(t*5));line(205,365,448,608,'rgba(167,185,221,.35)',2);line(955,365,1198,608,'rgba(167,185,221,.35)',2);grid(alone[n],150,310,16,16,23,{ox:-2,oy:-2,lines:true});grid(collision[n],900,310,16,16,23,{ox:-2,oy:-2,lines:true});text('t = '+n,700,685,22);}}}
});
