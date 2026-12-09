import {start} from '../../core/scene-runtime.mjs';
start({maxCue:0,
markup(c,{place,credit}){return place(100,145,780,'<p class="over">Junho de 1976</p><h1 style="font-size:103px;margin-top:25px">Life no<br>computador<br>pessoal</h1><p class="lead" style="margin-top:35px">BYTE · The Game of LIFE Played in Color</p>')+credit('BYTE, vol. 1, n.º 10, junho de 1976');},
assets:()=>[{file:'history/byte-1976.jpg',alt:'Capa da BYTE de junho de 1976',style:'left:960px;top:36px;width:545px;height:828px'}],draw(){}
});
