import {start} from '../../core/scene-runtime.mjs';
start({maxCue:0,
markup(c,{place,credit}){return place(95,55,1420,'<h2>SimCity · 1989</h2>')+place(95,672,1420,'<h1 style="font-size:67px">Da grelha celular à dinâmica urbana</h1>')+place(100,775,1400,'<p class="lead" style="font-size:31px">Will Wright · influência de Conway e de Urban Dynamics (1969).</p>')+credit('Entrevista a Will Wright, Game Developer, 2011 · Strong National Museum of Play');},
assets:()=>[{file:'culture/simcity.png',alt:'SimCity — imagem do jogo original',style:'left:95px;top:145px;width:1410px;height:495px;object-fit:contain;image-rendering:pixelated'}],draw(){}
});
