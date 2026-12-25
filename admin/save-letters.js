// Keeps every version of the letter shapes for the /admin page.
//   node admin/save-letters.js <name> "<note>"   save the app's current letters as a new set
//   node admin/save-letters.js                   just rebuild the list of sets
// Each set is the complete geometry section of the app's index.html, so it can be pasted straight back in.
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'letters');
const sets=()=>fs.readdirSync(dir).filter(f=>/^set-\d+.*\.js$/.test(f)).sort();
const [name,note]=process.argv.slice(2);
if(name){
  if(!/^[a-z0-9-]+$/.test(name)||!note) throw new Error('usage: save-letters.js <lowercase-name> "<note>"');
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'), a=html.indexOf('const L = {'), b=html.indexOf('/* ---------- Storage');
  if(a<0||b<0) throw new Error('letter section not found');
  const n=String(sets().length+1).padStart(2,'0');
  fs.writeFileSync(path.join(dir,`set-${n}-${name}.js`),`// ${new Date().toISOString().slice(0,10)} | ${note.replace(/\n/g,' ')}\n`+html.slice(a,b),{flag:'wx'});
}
const list=sets().map(file=>{const [date,text]=fs.readFileSync(path.join(dir,file),'utf8').split('\n')[0].slice(3).split(' | '); return {file,date,note:text};});
fs.writeFileSync(path.join(dir,'sets.json'),JSON.stringify(list,null,1)+'\n');
console.log(`${list.length} sets`);
