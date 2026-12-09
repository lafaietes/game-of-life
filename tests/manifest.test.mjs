import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const scenes=JSON.parse(await readFile(new URL('../scenes/manifest.json',import.meta.url),'utf8'));
test('14 cenas únicas, 570 segundos + margem de 30',()=>{assert.equal(scenes.length,14);assert.equal(new Set(scenes.map(s=>s.id)).size,14);assert.equal(scenes.reduce((s,x)=>s+x.seconds,0),570);assert.equal(scenes[13].seconds,0);});
test('Cenas isoladas; revisão separada de projeção',()=>{for(const s of scenes)assert.equal(s.path,'scenes/'+s.id+'/index.html');assert.equal(scenes[0].status,'local');assert.equal(scenes.slice(1,7).every(s=>s.status==='review'),true);assert.equal(scenes.slice(7).every(s=>s.status==='draft'),true);});
