// Keeps every version of the letter shapes, and draws them all on one page.
//   node letter-versions/build.js                      redraw index.html from the saved sets
//   node letter-versions/build.js save <name> "<note>" save the app's current letters as a new set, then redraw
// Each saved set is the complete geometry section of the app's index.html, so it can be pasted straight back in.
const fs=require('fs'),path=require('path'),dir=__dirname;
const cut=html=>{const a=html.indexOf('const L = {'),b=html.indexOf('/* ---------- Storage'); if(a<0||b<0) throw new Error('letter section not found'); return html.slice(a,b);};
const sets=()=>fs.readdirSync(dir).filter(f=>/^set-\d+.*\.js$/.test(f)).sort();
const [cmd,name,note]=process.argv.slice(2);
if(cmd==='save'){
  if(!/^[a-z0-9-]+$/.test(name||'')||!note) throw new Error('usage: save <lowercase-name> "<note>"');
  const n=String(sets().length+1).padStart(2,'0'), f=path.join(dir,`set-${n}-${name}.js`);
  fs.writeFileSync(f,`// ${new Date().toISOString().slice(0,10)} | ${note.replace(/\n/g,' ')}\n`+cut(fs.readFileSync(path.join(dir,'../index.html'),'utf8')),{flag:'wx'});
}
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const all=sets().map((f,i)=>{const t=fs.readFileSync(path.join(dir,f),'utf8'), [date,note]=t.split('\n')[0].slice(3).split(' | ');
  const api=new Function(t+'\n;return {svgOf,has:c=>!!(L[c]||(typeof U!=="undefined"&&U[c]))};')(); return {n:i+1,f,date,note,...api};});
let changed=0;
const letters=chars=>chars.split('').map(c=>{const vs=[];
  for(const s of all){ if(!s.has(c)) continue; const svg=s.svgOf(c,true), old=vs.find(v=>v.svg===svg); if(old) old.sets.push(s.n); else vs.push({svg,sets:[s.n]}); }
  if(vs.length>1) changed++;
  const last=all.length;
  return `<section><h3>${c}</h3><div class="r">${vs.map((v,i)=>`<figure${v.sets.includes(last)?' class="now"':''}>${v.svg}<figcaption><b>${c}${i+1}</b><br>set${v.sets.length>1?'s':''} ${v.sets.join(', ')}${v.sets.includes(last)?'<br>newest':''}</figcaption></figure>`).join('')}</div></section>`;}).join('');
const low=letters('abcdefghijklmnopqrstuvwxyz'), cap=letters('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Snail Trail letter versions</title>
<style>:root{--rule:#8DB0DD;--base:#DE7B72}body{font-family:system-ui,sans-serif;color:#213047;background:#fff;max-width:1000px;margin:0 auto;padding:20px;line-height:1.45}
h1{margin:0 0 4px}h2{margin:32px 0 10px}h3{margin:0;font-size:22px;width:28px}section{display:flex;gap:12px;align-items:center;border-top:1px solid #D2DCCD;padding:10px 0;break-inside:avoid}
.r{display:flex;gap:12px;flex-wrap:wrap}figure{margin:0;padding:8px;border:2px solid #D2DCCD;border-radius:12px;text-align:center;color:#2B3A8F}figure.now{border-color:#2F7D4A}
figure svg{height:130px;width:auto;display:block;margin:0 auto}figcaption{font-size:13px;color:#56655C}figcaption b{font-size:17px;color:#213047}li{margin:4px 0}</style></head><body>
<h1>Letter versions</h1><p>Every version of each letter, oldest first. Each has a name, like <b>b2</b>, so you can say which one you want. A green border marks the newest.</p>
<h2>Sets</h2><ol>${all.map(s=>`<li><b>${esc(s.date)}</b>: ${esc(s.note)}</li>`).join('')}</ol>
<h2>Lowercase</h2>${low}<h2>Capitals</h2>${cap}</body></html>
`);
console.log(`${all.length} sets, ${changed} letters with more than one version`);
