import {start} from '../../core/scene-runtime.mjs';
import {stateFrom,step,coordinates} from '../../core/life-engine.mjs';
import {glider,rp,gs,rs,bs,os,ls,collision,alone} from '../../core/patterns.mjs';
start({light:true,maxCue:1,
markup(cue,{place,credit}){return cue===0?place(95,85,750,'<div class="date">1970</div><h2 style="margin-top:40px">Scientific American</h2><p class="lead" style="margin-top:20px">Martin Gardner · outubro</p><p class="small" style="margin-top:48px">Divulgação pública do Jogo da Vida</p>')+credit('Gardner, Scientific American, outubro de 1970 · Lifeline, 1971'):place(95,76,1250,'<h2>Novembro de 1970</h2><h1 style="margin-top:12px">Crescimento ilimitado.</h1>')+place(100,710,1000,'<p class="lead">Bill Gosper · emissão de um glider a cada 30 gerações</p>')+place(1080,575,435,'<h2>1971</h2><p class="lead">Lifeline</p><p class="small">Robert Wainwright</p>')+credit('Gosper glider gun — LifeWiki; Johnston & Greene, 2022');},
assets:cue=>cue===0?[{file:'gardner-1970.jpg',alt:'Scientific American, outubro de 1970',style:'left:845px;top:80px;width:650px;height:720px'}]:[],
draw(cue,t,{ctx,grid,text,line,arrow,fg,sub,ice,paper,assetReady,f,g}){if(cue===0&&!assetReady){grid(stateFrom(glider),965,215,5,5,94,{ox:-1,oy:-1,fg,lines:true,bg:'#d0ccc2'});text('Glider · exemplo de um padrão móvel',870,725,25,sub);}if(cue===1){grid(gs[Math.min(240,f*2)],110,292,104,34,13,{fg,lines:false});}}
});
