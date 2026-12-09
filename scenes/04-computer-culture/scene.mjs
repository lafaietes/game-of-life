import {start} from '../../core/scene-runtime.mjs';
import {stateFrom,step,coordinates} from '../../core/life-engine.mjs';
import {glider,rp,gs,rs,bs,os,ls,collision,alone} from '../../core/patterns.mjs';
start({light:true,maxCue:0,
markup(cue,{place,credit}){return place(95,105,780,'<div class="date">1976</div><h1 style="font-size:80px;margin-top:45px">Life, em cor.</h1><p class="lead" style="margin-top:32px">Ed Hall · Dazzler-LIFE</p><p class="small" style="margin-top:24px">BYTE · edição de junho</p>')+credit('BYTE, junho de 1976, “About the Cover”');},
assets:cue=>[{file:'byte-1976.jpg',alt:'BYTE, junho de 1976',style:'left:900px;top:75px;width:590px;height:750px'}],
draw(cue,t,{ctx,grid,text,line,arrow,fg,sub,ice,paper,assetReady,f,g}){if(!assetReady){grid(rs[Math.min(120,f)],920,170,44,44,12,{ox:-22,oy:-22,fg:'#495c80'});text('Visualização atual do autómato',900,740,23,sub);}}
});
