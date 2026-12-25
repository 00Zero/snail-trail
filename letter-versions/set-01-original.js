// 2026-11-08 | Original lowercase letters
const L = {
  a:{ov:1,d:"M 68,-88 C 60,-102 32,-100 24,-78 C 16,-55 20,-8 40,-5 C 56,-3 66,-35 70,-100 L 68,-30 C 67,-8 76,0 88,0",w:88},
  b:{d:"M 60,-150 C 66,-185 50,-200 42,-188 C 32,-172 33,-100 33,-25 C 34,-5 52,-2 64,-15 C 76,-30 76,-70 64,-92 C 70,-90 78,-90 88,-90",w:88,hi:1},
  c:{d:"M 62,-92 C 52,-102 28,-98 22,-72 C 16,-45 22,-5 45,-2 C 55,0 62,0 72,0",w:72},
  d:{ov:1,d:"M 64,-88 C 56,-102 30,-100 22,-78 C 14,-55 18,-8 38,-5 C 54,-3 64,-35 68,-100 L 70,-195 L 68,-30 C 67,-8 76,0 88,0",w:88},
  e:{d:"M 55,-55 C 66,-70 62,-96 46,-95 C 28,-94 22,-65 24,-40 C 26,-12 40,0 66,0",w:66},
  f:{d:"M 60,-150 C 66,-185 50,-200 42,-188 C 32,-172 33,-100 34,55 C 34,90 52,92 56,70 C 60,48 46,18 36,4 C 44,1 54,0 70,0",w:70},
  g:{ov:1,d:"M 68,-88 C 60,-102 32,-100 24,-78 C 16,-55 20,-8 40,-5 C 56,-3 66,-35 70,-100 L 68,55 C 68,90 58,98 48,96 C 36,94 30,75 38,55 C 46,35 60,12 75,4 C 82,1 86,0 92,0",w:92},
  h:{d:"M 60,-150 C 66,-185 50,-200 42,-188 C 32,-172 33,-100 32,0 C 34,-50 44,-95 62,-96 C 78,-97 80,-70 78,-40 C 77,-14 84,0 98,0",w:98},
  i:{d:"M 35,-100 C 36,-60 35,-25 40,-10 C 44,-2 52,0 62,0",w:62,x:["M 37,-150 L 39,-141"]},
  j:{d:"M 35,-100 L 36,55 C 36,90 26,98 18,92 C 8,84 14,60 26,40 C 36,22 52,4 72,0",w:72,x:["M 37,-150 L 39,-141"]},
  k:{d:"M 60,-150 C 66,-185 50,-200 42,-188 C 32,-172 33,-100 32,0 C 34,-50 50,-100 70,-92 C 86,-84 70,-55 46,-52 C 60,-48 70,-30 74,-12 C 77,-3 84,0 96,0",w:96},
  l:{d:"M 60,-150 C 66,-185 50,-200 42,-188 C 32,-172 34,-100 36,-40 C 37,-12 44,0 64,0",w:64},
  m:{d:"M 18,-90 C 22,-100 36,-102 38,-80 C 39,-55 37,-25 36,0 C 38,-55 46,-100 62,-98 C 74,-96 74,-75 73,-50 C 72,-25 72,-10 72,0 C 74,-55 82,-100 98,-98 C 110,-96 110,-75 109,-45 C 108,-15 114,0 128,0",w:128},
  n:{d:"M 18,-90 C 22,-100 36,-102 38,-80 C 39,-55 37,-25 36,0 C 38,-55 46,-100 62,-98 C 74,-96 74,-75 73,-45 C 72,-15 78,0 92,0",w:92},
  o:{ov:1,d:"M 60,-92 C 50,-102 26,-98 20,-72 C 14,-45 22,-4 42,-3 C 62,-2 72,-50 62,-92 C 68,-90 76,-90 86,-90",w:86,hi:1},
  p:{d:"M 30,-100 L 28,95 L 29,-55 C 34,-92 62,-104 72,-82 C 82,-60 76,-10 54,-4 C 44,-1 36,-4 33,-8 C 44,0 60,0 78,0",w:78},
  q:{ov:1,d:"M 68,-88 C 60,-102 32,-100 24,-78 C 16,-55 20,-8 40,-5 C 56,-3 66,-35 70,-100 L 68,60 C 68,88 90,86 90,62 C 90,40 76,14 70,6 C 74,2 84,0 96,0",w:96},
  r:{d:"M 36,-110 C 42,-100 52,-98 58,-100 C 56,-70 54,-30 58,-12 C 61,-3 68,0 80,0",w:80},
  s:{d:"M 40,-105 C 56,-75 70,-45 62,-18 C 56,0 34,2 26,-12 C 34,-2 50,0 70,0",w:70},
  t:{d:"M 35,-150 C 36,-100 35,-40 38,-15 C 41,-3 50,0 64,0",w:64,x:["M 14,-108 L 62,-108"]},
  u:{d:"M 30,-100 C 29,-55 28,-12 42,-5 C 58,2 68,-30 72,-100 L 71,-30 C 70,-8 78,0 92,0",w:92},
  v:{d:"M 28,-95 C 32,-60 38,-4 54,-4 C 70,-4 78,-50 72,-92 C 78,-90 86,-90 96,-90",w:96,hi:1},
  w:{d:"M 30,-100 C 29,-55 28,-12 42,-5 C 56,2 66,-40 68,-100 L 67,-40 C 66,-12 74,-3 86,-5 C 100,-8 108,-50 104,-92 C 110,-90 118,-90 128,-90",w:128,hi:1},
  x:{d:"M 18,-90 C 24,-100 36,-100 40,-82 C 46,-50 50,-8 64,-3 C 70,-1 76,0 84,0",w:84,x:["M 66,-100 L 24,-2"]},
  y:{d:"M 18,-90 C 22,-100 36,-102 38,-80 C 38,-50 36,-15 46,-6 C 58,3 68,-30 72,-100 L 70,55 C 70,90 60,98 50,96 C 38,94 32,75 40,55 C 48,35 62,12 77,4 C 84,1 88,0 94,0",w:94},
  z:{d:"M 18,-90 C 30,-102 62,-100 62,-75 C 62,-45 40,-10 30,-4 C 52,-12 70,0 70,30 C 70,70 52,96 40,94 C 26,92 28,70 42,50 C 54,34 70,8 86,2 C 90,1 94,0 98,0",w:98}
};
const DIG = {
  "0":["M 50,-200 C 12,-200 5,-130 5,-100 C 5,-40 20,0 50,0 C 80,0 95,-40 95,-100 C 95,-160 85,-200 50,-200"],
  "1":["M 28,-168 L 56,-200 L 56,0"],
  "2":["M 12,-160 C 16,-194 44,-202 58,-200 C 90,-196 98,-160 85,-130 C 70,-96 30,-45 8,0 L 95,0"],
  "3":["M 12,-182 C 30,-204 86,-206 86,-160 C 86,-122 58,-106 40,-106 C 76,-106 96,-80 94,-50 C 91,-4 40,8 8,-22"],
  "4":["M 68,-200 L 8,-62 L 98,-62","M 72,-132 L 72,0"],
  "5":["M 86,-200 L 26,-200 L 18,-116 C 40,-132 92,-130 93,-64 C 94,-10 40,10 10,-22"],
  "6":["M 80,-196 C 40,-196 10,-140 8,-80 C 6,-25 30,0 52,0 C 80,0 95,-25 95,-58 C 95,-90 75,-115 50,-115 C 25,-115 10,-95 9,-75"],
  "7":["M 8,-200 L 95,-200 L 35,0"],
  "8":["M 85,-170 C 85,-195 65,-200 50,-200 C 25,-200 12,-185 12,-160 C 12,-130 40,-116 50,-110 C 70,-100 95,-85 95,-50 C 95,-15 72,0 50,0 C 28,0 5,-15 5,-50 C 5,-85 30,-100 50,-110 C 62,-116 88,-130 85,-170"],
  "9":["M 90,-166 C 85,-192 65,-200 50,-200 C 25,-200 10,-180 10,-150 C 10,-118 30,-102 50,-102 C 72,-102 90,-120 92,-150 L 92,0"]
};
const ALPHA = "abcdefghijklmnopqrstuvwxyz".split("");
const DIGITS = "0123456789".split("");
const LISTS = [
  {id:"first", name:"First words", words:["cat","sun","dog","hat","mom","dad","bug","cup"]},
  {id:"sight", name:"Sight words", words:["the","and","see","can","you","look","play","said","here","jump"]},
  {id:"joins", name:"Tricky joins", words:["on","boat","love","wow","box","bee","vine"]},
  {id:"garden", name:"In the garden", words:["snail","leaf","seed","rain","worm","tree","grow"]}
];
const STICKERS = ["🐞","🦋","🌻","🍄","🐝","🌈","🍓","🐛","🌷","🐸","🌙","⭐","🍀","🐢","🦔","🌵","🍉","🐌","🦊","🐿️","🌼","🍎","🐦","🦉","🐟","🐙","🦕","🚂","🎈","🪁","🧁","🍪","🌞","❄️","🐳","🦄"];

/* ---------- Geometry ---------- */
const SP = 1.5, SHEAR = 0.2;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const mv=(seg,ox)=>seg.map(p=>[p[0]+ox,p[1]]);
function parse(d){
  const t=d.match(/[MLC]|-?\d*\.?\d+/g); let i=0,cmd="M",cur=[0,0],start=null; const segs=[];
  const n=()=>parseFloat(t[i++]);
  while(i<t.length){
    if(/[MLC]/.test(t[i])) cmd=t[i++];
    if(cmd==="M"){cur=[n(),n()]; if(!start) start=cur; cmd="L";}
    else if(cmd==="L"){const p=[n(),n()]; segs.push([cur,mix(cur,p,1/3),mix(cur,p,2/3),p]); cur=p;}
    else {const a=[n(),n()],b=[n(),n()],p=[n(),n()]; segs.push([cur,a,b,p]); cur=p;}
  }
  return {start,segs};
}
function bez(s,t){const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;return [a*s[0][0]+b*s[1][0]+c*s[2][0]+d*s[3][0],a*s[0][1]+b*s[1][1]+c*s[2][1]+d*s[3][1]];}
function sample(segs){
  const dense=[];
  segs.forEach((s,k)=>{const ap=dist(s[0],s[1])+dist(s[1],s[2])+dist(s[2],s[3]);const n=Math.max(6,Math.ceil(ap/0.6));
    for(let i=(k===0?0:1);i<=n;i++) dense.push(bez(s,i/n));});
  const out=[dense[0]]; let acc=0, prev=dense[0];
  for(let i=1;i<dense.length;i++){const cur=dense[i]; let d=dist(prev,cur);
    while(acc+d>=SP){const r=(SP-acc)/d; const np=mix(prev,cur,r); out.push(np); prev=np; d=dist(prev,cur); acc=0;}
    acc+=d; prev=cur;}
  const last=dense[dense.length-1]; if(dist(out[out.length-1],last)>0.3) out.push(last);
  return out;
}
function keypts(pts){
  const n=pts.length, k=4, cands=[]; let run=null;
  for(let i=k;i<n-k;i++){
    const a=[pts[i][0]-pts[i-k][0],pts[i][1]-pts[i-k][1]], b=[pts[i+k][0]-pts[i][0],pts[i+k][1]-pts[i][1]];
    const c=(a[0]*b[0]+a[1]*b[1])/((Math.hypot(a[0],a[1])*Math.hypot(b[0],b[1]))||1);
    if(c<-0.1){ if(!run||c<run.c) run={i,c}; } else if(run){cands.push(run.i); run=null;}
  }
  if(run) cands.push(run.i);
  const gap=Math.round(80/SP), parts=Math.max(1,Math.round((n-1)/gap)), even=[];
  for(let j=1;j<parts;j++) even.push(Math.round(j*(n-1)/parts));
  const all=[...cands.map(i=>({i,p:1})),...even.map(i=>({i,p:0}))].sort((x,y)=>x.i-y.i);
  const minGap=Math.round(25/SP), res=[];
  for(const c of all){ if(c.i<minGap||c.i>n-1-minGap) continue; const last=res[res.length-1];
    if(last&&c.i-last.i<minGap){ if(c.p>last.p) res[res.length-1]=c; continue; } res.push(c); }
  return [...res.map(c=>c.i), n-1];
}
function finalize(strokes){
  let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
  const out=strokes.map(segs=>{const pts=sample(segs);
    pts.forEach(p=>{minX=Math.min(minX,p[0]);maxX=Math.max(maxX,p[0]);minY=Math.min(minY,p[1]);maxY=Math.max(maxY,p[1]);});
    return {segs,pts,len:(pts.length-1)*SP,cks:keypts(pts)};});
  return {strokes:out,minX,maxX,minY,maxY,total:out.reduce((a,s)=>a+s.len,0)};
}
const cache=new Map();
function model(text){
  if(cache.has(text)) return cache.get(text);
  let strokes;
  if(/^[0-9]$/.test(text)){ strokes=DIG[text].map(d=>parse(d).segs); }
  else{
    const main=[],extras=[]; let ox=0,ey=0;
    for(const ch of text){ const g=L[ch]; if(!g) continue;
      const b=parse(g.d), S=b.start, E=[0,ey], dx=S[0]-E[0];
      main.push(mv(g.ov&&ey===0?[E,[E[0]+.72*dx,E[1]],[S[0]+5,E[1]+.5*(S[1]-E[1])],S]:[E,[E[0]+.45*dx,E[1]],[S[0]-.12*dx,E[1]+.5*(S[1]-E[1])],S],ox));
      b.segs.forEach(s=>main.push(mv(s,ox)));
      (g.x||[]).forEach(d=>extras.push(parse(d).segs.map(s=>mv(s,ox))));
      ey=g.hi?-90:0; ox+=g.w;
    }
    main.push(mv(ey===0?[[0,0],[12,0],[22,-12],[28,-30]]:[[0,-90],[8,-90],[14,-89],[20,-87]],ox));
    strokes=[main,...extras].map(st=>st.map(seg=>seg.map(p=>[p[0]-p[1]*SHEAR,p[1]])));
  }
  const m=finalize(strokes); cache.set(text,m); return m;
}
const f1=v=>Math.round(v*10)/10;
function dOf(segs){return segs.map((s,i)=>(i?"":`M${f1(s[0][0])} ${f1(s[0][1])}`)+`C${f1(s[1][0])} ${f1(s[1][1])} ${f1(s[2][0])} ${f1(s[2][1])} ${f1(s[3][0])} ${f1(s[3][1])}`).join("");}
function svgOf(text,lines){
  const m=model(text), pad=16, x0=m.minX-pad, w=(m.maxX-m.minX)+pad*2, y0=-212, h=322;
  const r=lines?`<g stroke-width="3" opacity=".55"><line x1="${f1(x0)}" x2="${f1(x0+w)}" y1="-200" y2="-200" stroke="var(--rule)"/><line x1="${f1(x0)}" x2="${f1(x0+w)}" y1="-100" y2="-100" stroke="var(--rule)" stroke-dasharray="10 10"/><line x1="${f1(x0)}" x2="${f1(x0+w)}" y1="0" y2="0" stroke="var(--base)"/></g>`:"";
  return `<svg class="cur" viewBox="${f1(x0)} ${y0} ${f1(w)} ${h}" aria-hidden="true">${r}<path d="${m.strokes.map(s=>dOf(s.segs)).join("")}" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

