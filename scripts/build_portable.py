from pathlib import Path
import json,base64,mimetypes,re
r=Path(__file__).resolve().parents[1];manifest=json.loads((r/'scenes/manifest.json').read_text())
engine=(r/'core/life-engine.mjs').read_text();patterns=(r/'core/patterns.mjs').read_text();runtime=(r/'core/scene-runtime.mjs').read_text();css=(r/'design/scene.css').read_text()
# Browser-independent static bundling: module declarations are kept private inside each iframe.
def strip_modules(s):
 return re.sub(r'^import\s+[^;]+;\s*','',s,flags=re.M).replace('export ','')
base='\n'.join(strip_modules(x) for x in [engine,patterns,runtime]).replace("el.src='../../assets/local/'+a.file;","el.src=window.mediaSources[a.file]||'';")
# Avoid embedding duplicate encoded video/image bytes in scenes: wrapper holds assets once.
media={}
for f in (r/'assets/local').rglob('*'):
 if f.is_file() and f.suffix.lower() in ['.jpg','.jpeg','.png','.gif','.mp4']:
  mime=mimetypes.guess_type(f.name)[0];media[str(f.relative_to(r/'assets/local'))]='data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode()
# DOM injection is confined to the source files of our project; no externally sourced script runs.
def scene_doc(s):
 if s['number']=='01':
  p=r/'scenes/01-opening/presentation.html'
  return (p if p.exists() else r/'scenes/01-opening/public.html').read_text()
 p=r/s['path'];html=p.read_text();code=strip_modules((p.parent/'scene.mjs').read_text());html=html.replace('<link rel="stylesheet" href="../../design/scene.css">','<style>'+css+'</style>');html=html.replace('<script type="module" src="scene.mjs"></script>', '<script>\nwindow.mediaSources=parent.mediaSources;\n'+base+'\n'+code+'\n</script>');return html
scene_docs=[scene_doc(s) for s in manifest]
# JSON inside script must escape script-ending sequences in the scene documents.
def jsjson(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
wrapper='''<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>O Jogo da Vida — v1.2</title><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#050609;color:#f0eee7}iframe{display:block;width:100%;height:100%;border:0}#launcher{position:fixed;inset:0;display:grid;place-items:center;background:#0c0e13;font:18px/1.5 system-ui;z-index:5}#launcher[hidden]{display:none}#launcher button{font:500 24px system-ui;border:1px solid #676d80;background:transparent;color:inherit;padding:18px 34px;border-radius:4px;cursor:pointer}#launcher p{font-size:15px;text-align:center;color:#a9adba;margin:24px 0 0}#launcher h1{font-size:42px;font-weight:450;margin:0 0 20px;letter-spacing:-.04em}#launcher div{text-align:center}#jump{position:fixed;z-index:10;right:16px;bottom:16px;color:#f0eee7;background:#141720;border:1px solid #505666;padding:12px 16px;font:15px system-ui;max-height:80vh;overflow:auto}#jump[hidden]{display:none}#jump button{display:block;border:0;background:none;color:inherit;text-align:left;width:100%;padding:5px 0;cursor:pointer}</style></head><body><iframe title="Apresentação" allow="fullscreen; autoplay"></iframe><div id="launcher"><div><h1>O Jogo da Vida</h1><button id="start">Iniciar apresentação</button><p>← / → ou Enter: passos e cenas · ↑ / ↓ ou Page Up / Page Down: cenas<br>F: ecrã inteiro · Espaço: pausa · R: reiniciar · H: índice</p></div></div><div id="jump" hidden></div><script>'''
# No video bytes in the public repo; portable is for local private use only.
wrapper+='window.mediaSources='+jsjson(media)+';const docs='+jsjson(scene_docs)+';const scenes='+jsjson([s['number']+' — '+s['title'] for s in manifest])+';'
wrapper+='''const frame=document.querySelector('iframe'),launch=document.querySelector('#launcher'),jump=document.querySelector('#jump');let index=0,started=false;
function show(i){if(i<0||i>=docs.length)return;index=i;loading=true;frame.srcdoc=docs[i];jump.hidden=true;}
function start(){if(started)return;started=true;launch.hidden=true;show(0);}
let loading=false;
function move(delta,whole=false){if(loading)return;const scene=frame.contentWindow?.scene;if(!whole&&scene?.advance?.(delta))return;show(index+delta);}
function keys(e){if(e.repeat)return;const key=e.key,k=key.toLowerCase();if(!started){if(key==='Enter'||key===' '){e.preventDefault();start();}return;}
 if(jump.hidden===false){if(k==='h'||key==='Escape'){e.preventDefault();e.stopImmediatePropagation();jump.hidden=true;frame.contentWindow.focus();}return;}
 if(['ArrowRight','ArrowLeft','Enter','Backspace','PageDown','PageUp','ArrowDown','ArrowUp'].includes(key)){
  e.preventDefault();e.stopImmediatePropagation();const delta=['ArrowRight','Enter','PageDown','ArrowDown'].includes(key)?1:-1;move(delta,['PageDown','PageUp','ArrowDown','ArrowUp'].includes(key));
 }else if(k==='h'){e.preventDefault();e.stopImmediatePropagation();jump.hidden=false;jump.querySelector('button').focus();}
 else if(k==='f'){e.preventDefault();e.stopImmediatePropagation();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{});}
 else if(e.currentTarget===window&&[' ','r'].includes(k)){e.preventDefault();try{frame.contentWindow.dispatchEvent(new frame.contentWindow.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));}catch{}}
}
window.addEventListener('keydown',keys,true);frame.addEventListener('load',()=>{loading=false;try{frame.contentWindow.addEventListener('keydown',keys,true);frame.contentWindow.focus();}catch{}});document.querySelector('#start').addEventListener('click',start);
scenes.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{show(i);};jump.append(b);});
window.deck={start,show,get index(){return index},get length(){return docs.length}};
</script></body></html>'''
# use launcher only in portable; local images/video stay in project for modular development
(r/'apresentacao.html').write_text(wrapper)
print('portable:',(r/'apresentacao.html').stat().st_size,'bytes',len(scene_docs),'scenes,',len(media),'media')
