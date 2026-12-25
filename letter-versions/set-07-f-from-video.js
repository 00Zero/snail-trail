// 2026-12-25 | f redrawn from the video
const L = {
  a:{in:"w",d:"M 70,-92 C 56,-106 34,-100 24,-58 C 16,-16 30,-2 46,-2 C 62,-2 68,-34 72,-98 L 70,-24 C 70,-6 78,0 88,0",w:88},
  b:{in:"l",d:"M 58,-168 C 66,-194 54,-204 46,-196 C 34,-184 32,-115 32,-30 C 32,-8 46,-1 60,-1 C 82,-1 95,-26 95,-50 C 95,-66 92,-80 86,-90 C 90,-85 96,-84 102,-84",w:102,hi:-84},
  c:{in:"w",d:"M 70,-92 C 56,-106 34,-100 24,-58 C 16,-14 36,3 62,0",w:62},
  d:{in:"w",d:"M 70,-92 C 56,-106 34,-100 24,-58 C 16,-16 30,-2 46,-2 C 62,-2 68,-34 72,-98 L 72,-200 L 70,-24 C 70,-6 78,0 88,0",w:88},
  e:{in:"e",d:"M 52,-64 C 60,-84 52,-100 40,-100 C 26,-100 20,-70 22,-36 C 24,-8 36,2 56,0",w:56},
  f:{in:"f",d:"M 88,-160 C 90,-186 82,-200 71,-200 C 56,-200 49,-160 48,-100 C 47,-60 45,40 45,70 C 45,90 52,100 62,100 C 78,100 88,76 88,48 C 88,14 66,-18 48,-34 C 58,-31 68,-31 78,-33",w:92,up:[14,-3]},
  g:{in:"w",d:"M 70,-92 C 56,-106 34,-100 24,-58 C 16,-16 30,-2 46,-2 C 62,-2 68,-34 72,-98 L 72,76 C 72,100 58,104 50,92 C 40,74 52,20 72,0",w:90,up:1},
  h:{in:"l",d:"M 58,-168 C 66,-194 54,-204 46,-196 C 34,-184 32,-110 32,0 C 32,-56 44,-100 60,-100 C 74,-100 76,-78 76,-28 C 76,-6 84,0 96,0",w:96},
  i:{d:"M 34,-100 L 34,-26 C 34,-6 44,0 60,0",w:60,x:["M 34,-146 L 35,-139"]},
  j:{d:"M 38,-100 L 38,76 C 38,100 24,104 16,92 C 6,74 18,20 38,0",w:56,up:1,x:["M 38,-146 L 39,-139"]},
  k:{in:"l",d:"M 58,-168 C 66,-194 54,-204 46,-196 C 34,-184 32,-110 32,0 C 32,-52 44,-92 58,-92 C 70,-92 68,-60 44,-50 C 38,-48 35,-47 34,-46 C 48,-44 56,-26 60,-12 C 64,0 74,0 90,0",w:90},
  l:{in:"l",d:"M 58,-168 C 66,-194 54,-204 46,-196 C 34,-184 32,-110 32,-26 C 32,-6 44,0 64,0",w:64},
  m:{in:"h",d:"M 28,-100 C 42,-100 44,-78 44,0 C 44,-56 56,-100 70,-100 C 84,-100 84,-78 84,0 C 84,-56 96,-100 110,-100 C 124,-100 124,-78 124,-26 C 124,-6 130,0 140,0",w:140},
  n:{in:"h",d:"M 28,-100 C 42,-100 44,-78 44,0 C 44,-56 56,-100 70,-100 C 84,-100 84,-78 84,-26 C 84,-6 90,0 100,0",w:100},
  o:{in:"o",d:"M 52,-100 C 34,-94 26,-56 30,-22 C 34,-2 54,-2 68,-16 C 80,-34 78,-80 56,-100 C 66,-97 78,-95 90,-95",w:90,hi:1},
  p:{d:"M 34,-100 L 34,100 L 34,-100 C 50,-104 80,-96 80,-52 C 80,-12 60,-2 36,-4 C 52,-2 72,0 90,0",w:90},
  q:{in:"w",d:"M 70,-92 C 56,-106 34,-100 24,-58 C 16,-16 30,-2 46,-2 C 62,-2 68,-34 72,-98 L 72,80 C 72,102 86,104 92,84 C 98,60 92,10 73,-16 C 78,-4 88,0 98,0",w:98},
  r:{d:"M 28,-100 C 40,-100 50,-102 62,-104 L 62,-26 C 62,-6 72,0 86,0",w:86},
  s:{d:"M 50,-102 C 58,-76 68,-44 64,-20 C 60,-2 36,2 22,-14 C 34,0 58,2 80,0",w:80},
  t:{d:"M 36,-176 L 36,-26 C 36,-6 48,0 66,0",w:66,x:["M 10,-112 L 64,-112"]},
  u:{d:"M 30,-100 L 30,-28 C 30,-2 46,-2 56,-2 C 66,-2 72,-34 74,-100 L 74,-26 C 74,-6 84,0 94,0",w:94},
  v:{in:"h",d:"M 28,-100 C 42,-100 44,-78 44,-28 C 44,-2 58,-2 68,-2 C 78,-2 84,-34 84,-95 C 90,-95 96,-95 102,-95",w:102,hi:1},
  w:{d:"M 30,-100 L 30,-28 C 30,-2 44,-2 54,-2 C 64,-2 70,-34 70,-100 L 70,-28 C 70,-2 84,-2 94,-2 C 104,-2 110,-34 110,-95 C 116,-95 122,-95 128,-95",w:128,hi:1},
  x:{in:"h",d:"M 28,-100 C 42,-100 48,-76 52,-36 C 56,-6 72,0 96,0",w:96,x:["M 82,-98 L 22,-2"]},
  y:{in:"h",d:"M 28,-100 C 42,-100 44,-78 44,-28 C 44,-2 58,-2 68,-2 C 76,-2 80,-34 82,-100 L 82,76 C 82,100 68,104 60,92 C 50,74 62,20 82,0",w:100,up:1},
  z:{in:"h",d:"M 28,-100 C 42,-100 44,-78 40,-18 C 48,-36 56,-44 64,-38 C 70,-32 68,-10 68,76 C 68,100 54,104 46,92 C 36,74 48,20 68,0",w:86,up:1}
};
/* Capitals: s = strokes in order. j = the last stroke ends on the baseline and joins the next letter. */
const U = {
  A:{s:["M 92,-180 C 80,-205 35,-200 22,-150 C 10,-100 15,-10 45,-5 C 70,0 88,-60 96,-200 L 94,-40 C 93,-10 100,0 116,0"],w:116,j:1},
  B:{s:["M 42,-195 L 30,0 L 38,-180 C 50,-205 100,-205 100,-160 C 100,-125 75,-110 58,-108 C 105,-102 115,-55 100,-25 C 85,2 50,4 30,0"],w:150},
  C:{s:["M 100,-170 C 104,-195 80,-205 60,-198 C 25,-185 12,-120 14,-80 C 16,-25 40,-2 65,-2 C 80,-2 92,0 104,0"],w:104,j:1},
  D:{s:["M 50,-195 C 48,-130 44,-60 36,-10 C 30,8 10,4 12,-8 C 14,-18 30,-14 44,-6 C 80,10 118,-30 118,-100 C 118,-160 90,-200 50,-200 C 30,-200 22,-190 26,-182"],w:155},
  E:{s:["M 92,-180 C 90,-200 60,-205 45,-190 C 30,-175 38,-130 70,-120 C 76,-118 74,-112 66,-112 C 30,-108 12,-80 14,-50 C 16,-15 45,0 70,0 C 84,0 94,0 104,0"],w:104,j:1},
  F:{s:["M 20,-185 C 45,-205 80,-180 115,-198","M 74,-195 C 72,-130 66,-50 52,-15 C 42,8 18,6 12,-10","M 40,-100 L 95,-100"],w:138},
  G:{s:["M 100,-170 C 104,-195 80,-205 60,-198 C 25,-185 12,-120 14,-80 C 16,-25 40,-2 62,-2 C 90,-2 104,-40 104,-90 L 102,40 C 102,90 88,98 76,96 C 62,94 56,75 64,55 C 72,35 84,19 103,0"],w:121,j:1,up:1},
  H:{s:["M 10,-170 C 20,-200 45,-205 45,-170 C 45,-110 40,-50 32,0","M 110,-200 C 106,-130 100,-60 96,0","M 40,-100 C 60,-110 80,-95 102,-100"],w:138},
  I:{s:["M 10,-120 C 20,-150 60,-200 90,-200 C 110,-200 100,-170 85,-140 C 70,-100 62,-40 50,-12 C 40,8 15,6 8,-10"],w:118},
  J:{s:["M 10,-120 C 20,-150 60,-200 90,-200 C 110,-200 100,-170 85,-140 C 70,-100 62,-20 55,40 C 50,90 30,98 22,85 C 12,68 36,23 59,0"],w:77,j:1,up:1},
  K:{s:["M 10,-170 C 20,-200 45,-205 45,-170 C 45,-110 40,-50 32,0","M 110,-190 C 90,-150 60,-110 45,-100 C 70,-90 80,-40 86,-15 C 90,-2 98,0 112,0"],w:112,j:1},
  L:{s:["M 95,-170 C 100,-195 80,-205 66,-192 C 50,-178 48,-120 40,-60 C 34,-20 24,-4 12,-6 C 0,-8 4,-22 18,-18 C 40,-12 60,0 80,0 C 92,0 100,0 110,0"],w:110,j:1},
  M:{s:["M 10,-5 C 18,-120 32,-195 48,-195 C 62,-195 55,-100 50,0 C 58,-110 72,-195 90,-195 C 106,-195 100,-100 95,0 C 103,-110 118,-195 134,-195 C 150,-195 145,-100 142,-40 C 140,-12 148,0 162,0"],w:162,j:1},
  N:{s:["M 10,-5 C 18,-120 32,-195 48,-195 C 62,-195 55,-100 50,0 C 58,-110 72,-195 90,-195 C 106,-195 100,-100 97,-40 C 95,-12 103,0 117,0"],w:117,j:1},
  O:{s:["M 75,-195 C 40,-200 14,-150 14,-100 C 14,-35 38,0 62,0 C 92,0 110,-50 108,-110 C 106,-165 88,-200 72,-198 C 60,-196 58,-182 72,-180 C 86,-178 100,-182 112,-188"],w:140},
  P:{s:["M 42,-195 L 30,0 L 38,-160 C 46,-200 110,-210 108,-150 C 106,-110 70,-95 40,-100"],w:138},
  Q:{s:["M 22,-150 C 30,-200 110,-205 108,-130 C 106,-60 70,-4 38,-2 C 18,0 14,-22 32,-22 C 55,-22 75,0 110,0"],w:110,j:1},
  R:{s:["M 42,-195 L 30,0 L 38,-160 C 46,-200 110,-210 108,-150 C 106,-110 70,-98 46,-100 C 70,-90 80,-40 86,-15 C 90,-2 98,0 112,0"],w:112,j:1},
  S:{s:["M 10,-30 C 30,-90 60,-170 92,-200 C 100,-206 104,-196 96,-184 C 80,-160 62,-140 70,-110 C 80,-75 102,-60 98,-30 C 94,0 50,6 30,-5 C 18,-12 22,-25 34,-20"],w:124},
  T:{s:["M 15,-185 C 40,-205 85,-180 120,-198","M 78,-195 C 76,-130 70,-50 56,-15 C 46,8 22,6 16,-10"],w:134},
  U:{s:["M 15,-170 C 20,-200 40,-205 42,-180 C 44,-120 36,-40 50,-12 C 62,10 92,-10 100,-60 L 104,-200 L 101,-40 C 100,-10 106,0 122,0"],w:122,j:1},
  V:{s:["M 15,-170 C 20,-200 40,-205 42,-180 C 44,-120 50,-30 62,-4 C 70,8 85,0 92,-40 C 98,-90 104,-160 110,-198 C 116,-196 122,-196 130,-198"],w:142},
  W:{s:["M 15,-170 C 20,-200 40,-205 42,-180 C 44,-120 44,-30 54,-6 C 62,10 80,-20 84,-110 C 88,-20 100,6 110,-4 C 124,-20 128,-150 132,-198 C 138,-196 144,-196 152,-198"],w:166},
  X:{s:["M 12,-160 C 20,-200 50,-205 58,-170 C 66,-120 70,-50 84,-14 C 90,-2 98,0 112,0","M 110,-190 L 22,-5"],w:128},
  Y:{s:["M 15,-170 C 20,-200 40,-205 42,-180 C 44,-120 36,-40 50,-12 C 62,10 92,-10 100,-60 L 104,-200 L 98,40 C 96,90 80,98 70,96 C 56,94 50,75 58,55 C 66,35 80,21 101,0"],w:119,j:1,up:1},
  Z:{s:["M 18,-170 C 30,-205 100,-205 100,-160 C 100,-120 70,-100 50,-95 C 80,-90 100,-60 98,-10 C 96,50 80,96 62,95 C 42,93 68,30 98,0"],w:116,j:1,up:1}
};
const NAMES={a:"ay",b:"bee",c:"see",d:"dee",e:"ee",f:"eff",g:"gee",h:"aitch",i:"eye",j:"jay",k:"kay",l:"ell",m:"em",n:"en",o:"oh",p:"pee",q:"queue",r:"are",s:"ess",t:"tee",u:"you",v:"vee",w:"double you",x:"ex",y:"why",z:"zee"};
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
const CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DIGITS = "0123456789".split("");
const LISTS = [
  {id:"names", name:"Names", words:["Ava","Leo","Mia","Sam","Kai","Zoe","Jack","Ella"]},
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
function leadsOf(g,S,ey,first){
  const E=[0,ey], dx=S[0]-E[0], k=g.in;
  if(ey===0){
    if(k==="w") return [[E,[12,0],[18,-26],[24,-58]],[[24,-58],[34,-100],[56,-106],S]];
    if(k==="h") return [first?[E,[6,-38],[14,-100],S]:[E,[12,0],[14,-100],S]];
    if(k==="l") return [[E,[18,-4],[34,-104],S]];
    if(k==="f") return [[E,[18,-4],[34,-20],[47,-36]],[[47,-36],[66,-59],[86,-120],S]];
    if(k==="o") return [first?[E,[16,-24],[32,-66],S]:[E,[16,-4],[30,-58],S]];
    if(k==="e") return [[E,[24,0],[42,-28],S]];
    return [[E,[E[0]+.48*dx,0],[S[0]-.14*dx,S[1]*.45],S]];
  }
  if(k==="w") return [[E,[E[0]+.38*dx,ey],[S[0]-.32*dx,-106],S]];
  if(k==="h") return [[E,[E[0]+.35*dx,ey+16],[S[0]-.35*dx,-104],S]];
  if(k==="l") return [[E,[20,ey],[38,-122],S]];
  if(k==="f") return [[E,[44,ey+4],[84,-118],S]];
  if(k==="e") return [[E,[18,ey+28],[40,-50],S]];
  if(k==="o") return [[E,[18,ey+12],[36,-104],S]];
  return [[E,[E[0]+.35*dx,ey+20],[S[0]-.25*dx,ey+20],S]];
}
function model(text){
  if(cache.has(text)) return cache.get(text);
  let strokes;
  if(/^[0-9]$/.test(text)){ strokes=DIG[text].map(d=>parse(d).segs); }
  else{
    // A "run" is one continuous pen stroke of joined letters. Capitals that don't join end the run.
    const done=[],extras=[]; let run=null,ox=0,ey=0,up=false;
    // After a descender loop, keep rising from where the pen is instead of flattening onto the baseline.
    const rise=segs=>{ if(!up) return segs; const l=run[run.length-1][3], e=[l[0]-ox,l[1]]; const t=up===true?[12,-12]:up; segs[0]=[e,[e[0]+t[0],e[1]+t[1]],segs[0][2],segs[0][3]]; return segs; };
    const endRun=()=>{ if(!run) return; run.push(mv(rise([up?(y=>[[0,y],[8,y],[18,y-28],[28,y-44]])(run[run.length-1][3][1]):ey===0?[[0,0],[8,0],[20,-14],[32,-42]]:[[0,ey],[10,ey],[18,(ey-97)/2],[24,-99]]])[0],ox)); done.push(run); run=null; };
    for(const ch of text){
      const cap=U[ch];
      if(cap){ endRun();
        cap.s.forEach((d,k)=>{ const segs=parse(d).segs.map(s=>mv(s,ox)); if(cap.j&&k===cap.s.length-1) run=segs; else done.push(segs); });
        ey=0; up=cap.up?true:false; ox+=cap.w; continue; }
      const g=L[ch]; if(!g) continue;
      const first=!run;
      if(!run){ run=[]; ey=0; up=false; }
      const b=parse(g.d), S=b.start;
      rise(leadsOf(g,S,ey,first)).forEach(seg=>run.push(mv(seg,ox)));
      b.segs.forEach(s=>run.push(mv(s,ox)));
      (g.x||[]).forEach(d=>extras.push(parse(d).segs.map(s=>mv(s,ox))));
      ey=!g.hi?0:g.hi<0?g.hi:-95; up=!g.up?false:g.up===1?true:g.up; ox+=g.w;
    }
    endRun();
    strokes=[...done,...extras].map(st=>st.map(seg=>seg.map(p=>[p[0]-p[1]*SHEAR,p[1]])));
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

