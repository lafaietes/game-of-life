import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {stateFrom,evolve,coordinates,translate} from '../core/life-engine.mjs';import {glider,gun,gs,collision,alone,rs} from '../core/patterns.mjs';
const eq=(a,b)=>assert.deepEqual([...a].sort(),[...b].sort());
test('Block e blinker',()=>{const b=stateFrom([[0,0],[1,0],[0,1],[1,1]]),o=stateFrom([[-1,0],[0,0],[1,0]]);eq(evolve(b,1)[1],b);eq(evolve(o,2)[2],o);});
test('Glider translada (1,1) após 4 gerações',()=>{const s=stateFrom(glider);eq(evolve(s,4)[4],translate(s,1,1));});
test('Canhão de Gosper mantém o núcleo e acrescenta 5 células a cada 30 gerações',()=>{for(let n=0;n<=240;n+=30){assert.equal(gs[n].size,36+n/6);eq(new Set([...gs[n]].filter(k=>coordinates(k)[1]<=8)),stateFrom(gun));}});
test('Colisão NOT: ausência de B mantém A; presença de B aniquila os dois',()=>{assert.equal(alone[32].size,5);assert.equal(collision.findIndex(s=>s.size===0),20);assert.equal(collision[32].size,0);});
test('R-pentominó: 5 células iniciais e 121 estados calculados',()=>{assert.equal(rs[0].size,5);assert.equal(rs.length,121);});
test('Manifesto: 14 cenas, 570 segundos, 13 em revisão',async()=>{const m=JSON.parse(await readFile(new URL('../scenes/manifest.json',import.meta.url),'utf8'));assert.equal(m.length,14);assert.equal(m.reduce((s,x)=>s+x.seconds,0),570);assert.equal(m.filter(s=>s.status==='review').length,13);assert.equal(m[0].status,'local');});
