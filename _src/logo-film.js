// UNTAP ロゴ演出「一撃×衝撃波」。logo-animation/strike-wave.html から描画と音の部分だけを取り出したもの
// 元の演出を直したら、python3 slides-v3/_work/film.py で作り直す
window.untapFilm=(()=>{
/* ===== 調整用の値(秒) ===== */
const CFG={
  duration:5.3,
  run:.34,            // 回路が走り込む時間
  drain:[1.22,1.5],   // 光がすべて稲妻へ吸い込まれる
  cut:1.5,            // 完全な暗転・無音
  slit:1.98,          // 闇に一筋の光
  strike:2.2,         // 一撃
  quake:[[0,1],[.4,.42]], // 稲妻の脈動 [一撃からの秒, 強さ]。脈動のたびに衝撃波が外へ広がる
  shake:.5,           // 文字の揺れの大きさ(0で揺れなし)
  // 静止したロゴに残る放電 [開始, 長さ, 道筋]。本物の放電のように、不規則な間隔で同じ道を数回瞬いて消える
  zaps:[[3.9,.05,0],[3.97,.03,0],[4.01,.04,0],[4.24,.04,1],[4.5,.03,2],[4.55,.05,2],[4.63,.03,3],[4.69,.02,2]],
  speed:1500,         // 振動が伝わる速さ
  letters:{foot:[2.22,.2],top:[2.22,.28],T:[2.26,.42],P:[2.28,.55],N:[2.46,.55],U:[2.7,.6]} // 電気が届く [開始, 長さ]
};
const THEMES={dark:{bg:'#0b1415',wire:[38,56,57],wireBody:[13,23,24],boltBody:[9,16,17],ink:[255,255,255],accent:[172,227,86],body:[27,44,46],metal:[86,116,112],waste:[165,190,184],hot:[242,255,220]},
              light:{bg:'#ffffff',wire:[208,214,212],wireBody:[255,255,255],boltBody:[238,241,240],ink:[11,20,21],accent:[255,79,0],body:[222,230,227],metal:[206,170,150],waste:[105,124,118],hot:[255,190,120]}};
/* ===== 正式ロゴのパス(電力PJ＿UNTAP_ロゴ.svg から無加工) ===== */
const D={
 U:'M428.2,371.02l-88.95,162.02q-15.13,27.56-23.16,38.71t-23.89,22.91-34.54,17.82-39.56,6.07q-23.1,0-36.82-7.19-13.74-7.19-16.16-18.72-2.43-11.53,3-24.33,5.44-12.81,27.97-53.83l78.76-143.46h67.04l-99.81,181.79q-8.71,15.87-9.3,20.29-.6,4.42,4.98,4.42,6.36,0,10.87-4.87,4.5-4.86,14.45-22.98l98.08-178.65H428.2Z',
 N:'M595.7,371.02l-133.1,242.44h-58.76l25.63-110.22-60.51,110.22h-56.05l133.1-242.44h56.05l-22.35,109.16,59.94-109.16H595.7Z',
 T:'M749.51,371.02l-26.64,48.52h-39.81l-106.47,193.92h-67.04s106.46-193.92,106.46-193.92h-39.65s26.64-48.52,26.64-48.52H749.51Z',
 P:'M901.05,371.02h67.52q27.39,0,39.9,4.04t15.73,11.68-.12,18.5-15.83,33.62l-11.59,21.11q-12.75,23.21-23.68,33.84-10.94,10.63-27.67,16.32-16.74,5.7-38.72,5.69h-18s-53.6,97.64-53.6,97.64h-67.04L901.05,371.02ZM945.32,412.5l-33.87,61.69q2.78.16,4.85.15,9.24,0,15.17-4.26,5.92-4.27,13.32-17.75l10.94-19.91q6.82-12.43,4.73-16.18Q958.37,412.5,945.32,412.5Z',
 foot:'M621.26,575.8L595.27,613.46L664.59,613.46L688.74,575.8Z',
 bolt:'M723.8,526.9h-8.52q15.18-24.07,46.12-69.08l58.7-86.8h-57.53l-137.23,198.86h67.2s23.98,0,23.98,0l-20.32,43.58h68.52l33.83-86.56H723.8Z',
 top:'M827.25,371.02l-57.38,84.84q-16.83,36.84-28.98,65.12h59.97l58.62-149.96H827.25Z'
};
/* 電流が通る道筋(文字の芯線)。文字の形で切り抜いて使う */
const FLOW={
 U:[['M410,340L307,530Q262,612,215,600Q170,590,205,535L318,330',88,0,1]],
 N:[['M584,340L433,613L474,371L325,642',66,0,1]],
 T:[['M780,395L560,395',60,0,.45],['M675,371L528,640',84,.2,1]],
 P:[['M786,640L934,371L985,392Q1035,392,985,465Q962,507,915,505L850,505',82,0,1]],
 foot:[['M700,595L585,595',50,0,1]],
 top:[['M770,535L852,355',100,0,1]],
 bolt:[['M805,350L668,549L775,549L722,640',110,0,1]]
};
const P={};for(const k in D)P[k]=new Path2D(D[k]);
const flow={};
for(const k in FLOW)flow[k]=FLOW[k].map(([d,w,a,b])=>{
  const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);
  return{p:new Path2D(d),e,w,a,b,len:e.getTotalLength()}});

const C={x:595,y:495},B={x:712,y:492},SL=133.1/242.44; // ロゴ中心・稲妻中心・文字の傾き
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const prog=(t,a,b)=>clamp((t-a)/(b-a)),smooth=(t,a,b)=>{const x=prog(t,a,b);return x*x*(3-2*x)};
const out=x=>1-(1-x)**3,expo=x=>x>=1?1:1-2**(-10*x),inOut=x=>x<.5?4*x**3:1-(-2*x+2)**3/2;
const mix=(a,b,t)=>a.map((v,i)=>Math.round(lerp(v,b[i],t))),rgb=(c,a=1)=>`rgba(${c},${a})`;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* 粒子と火花は固定シード:どの時刻へ飛んでも同じ絵になる */
const r=rng(7),probe=document.createElement('canvas').getContext('2d');
/* ===== 回路 =====
   稲妻の側から外へ向かって道順を書く。s=ロゴと同じ傾きに進む(縦の距離) h=横に進む。
   同じ口から出る線は途中まで重なるので、枝が幹に合流する形になる */
const PORT={top:[791,384],left:[652,549],right:[778,566],bottom:[730,602]};
const ROUTES=[
  ['top',['s',66],['h',120],['s',86],['h',1000]],
  ['left',['h',-1150]],
  ['right',['h',250],['s',96],['h',1000]],
  ['bottom',['s',-64],['h',-150],['s',-70],['h',-1000]],
  ['top',['s',900]],
  ['left',['h',-120],['s',-58],['h',-1000]],
  ['right',['h',1150]],
  ['top',['s',152],['h',-190],['s',44],['h',-1000]],
  ['left',['h',-250],['s',92],['h',-1000]],
  ['bottom',['s',-900]],
  ['right',['h',160],['s',148],['h',1000]],
  ['top',['s',120],['h',105],['s',84],['h',1000]],
  ['right',['h',130],['s',-150],['h',1000]],
  ['left',['h',-165],['s',144],['h',-1000]]
];
const WIDE=32,CORE=18,BEND=26;
const traces=ROUTES.map(([port,...steps],i)=>{
  const pts=[PORT[port]];for(const[k,v]of steps){const[x,y]=pts[pts.length-1];pts.push(k==='s'?[x+SL*v,y-v]:[x+v,y])}
  pts.reverse();let d='M'+pts[0]; // 外→稲妻の向き。角は丸める
  for(let j=1;j<pts.length;j++){const a=pts[j-1],c=pts[j],n=pts[j+1];if(!n){d+='L'+c;break}
    const la=Math.hypot(c[0]-a[0],c[1]-a[1]),ln=Math.hypot(n[0]-c[0],n[1]-c[1]),m=Math.min(BEND,la/2,ln/2);
    d+='L'+[c[0]+(a[0]-c[0])/la*m,c[1]+(a[1]-c[1])/la*m]+'Q'+c+' '+[c[0]+(n[0]-c[0])/ln*m,c[1]+(n[1]-c[1])/ln*m]}
  const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);
  const o=(i*5)%ROUTES.length; // 光る順番を散らす
  return{p:new Path2D(d),len:e.getTotalLength(),port,in:-.14+i*.018,hits:[[.2+o*.012,.28],[.52+o*.011,.24],[.8+o*.01,.22]]}; // 3回電気が流れ、3回目で点いたままになる
});
function seg(g,tr,a,b){if(b<=a)return;g.setLineDash([0,a*tr.len,(b-a)*tr.len,9e3]);g.stroke(tr.p)}
function comet(g,tr,x,len,c,al){g.strokeStyle=rgb(c,al);for(let i=0;i<14;i++)seg(g,tr,Math.max(0,x-len*(1-i/14)**1.5/tr.len),x)} // 後ろほど淡くなる光の尾
const runAt=(tr,t)=>{const x=prog(t,tr.in,tr.in+CFG.run);return 1-(1-x)**2.2};
function circuit(g,t,th){
  if(t>=CFG.drain[1])return;
  const dr=prog(t,...CFG.drain),cut0=dr>0?lerp(.3,1,dr**1.5):0; // 画面の外の分は飛ばして、端から引き込まれる様子を見せる
  g.save();g.lineJoin='round';
  // 縁 → 本体の順に全部を重ねると、合流した所の縁が自然につながる
  for(const[w,c]of[[WIDE+3.4,mix(th.metal,th.accent,.35+.65*smooth(t,.5,1.4))],[WIDE,th.body]]){g.lineWidth=w;g.strokeStyle=rgb(c);for(const tr of traces)seg(g,tr,cut0,runAt(tr,t))}
  // 走り込む先頭の光
  for(const tr of traces){const x=runAt(tr,t);if(x<=0||x>=1)continue;g.lineWidth=WIDE;comet(g,tr,x,380,th.accent,.2)}
  // 流れる電気。通るたびに芯に光が残り、だんだん明るくなる
  for(const tr of traces){
    let left=0;g.lineWidth=CORE;
    tr.hits.forEach(([s,d],k)=>{const x=prog(t,s,s+d),e=x*x*(1.6-.6*x);if(x<=0)return;
      const after=[.2,.48,1][k];
      if(x<1){g.strokeStyle=rgb(th.accent,left);seg(g,tr,Math.max(e,cut0),1);g.strokeStyle=rgb(th.accent,after);seg(g,tr,cut0,e);
        comet(g,tr,e,300,mix(th.accent,th.hot,.6),.2)}
      left=after});
    if(tr.hits.every(([s,d])=>t<=s||t>=s+d)&&t>tr.hits[0][0]){const n=tr.hits.filter(([s,d])=>t>=s+d).length;g.strokeStyle=rgb(th.accent,[0,.2,.48,1][n]);seg(g,tr,cut0,1)}
  }
  g.setLineDash([]);g.restore();
}
const PORTS=Object.entries(PORT).map(([k,[x,y]])=>({x,y,list:traces.filter(tr=>tr.port===k)}));
const filled=(ports,t)=>{let n=0,N=0;for(const tr of ports.flatMap(p=>p.list))tr.hits.forEach(([s,d],k)=>{const w=[1,1.3,2.2][k];N+=w;n+=w*smooth(t,s+d-.06,s+d+.14)});return n/N};
/* 満ち方は「稲妻」案と同じ:電気が届いた接続点から、縁がゆらぐ光が広がり、つながって稲妻の形になる */
PORTS.forEach((p,k)=>{p.from=Math.min(...p.list.map(tr=>tr.hits[0][0]+tr.hits[0][1]))-.03;p.ph=k*1.7+.4});
const FULL=Math.max(...PORTS.flatMap(p=>p.list.map(tr=>tr.hits[2][0]+tr.hits[2][1])))+.14;
function vessel(g,t,th){
  g.save();g.clip(P.bolt);
  for(const[ex,al,c]of[[15,.45,mix(th.accent,th.hot,.6)],[0,1,th.accent]])for(const p of PORTS){
    const x=prog(t,p.from,FULL);if(x<=0)continue;
    const R=128*x**1.3+ex*Math.min(1,x*8),wv=Math.min(13,R*.22);
    g.fillStyle=rgb(c,al);g.beginPath();
    for(let i=0;i<=60;i++){const a=i/60*6.2832,d=R+Math.sin(a*3+t*6+p.ph)*wv+Math.sin(a*5-t*8+p.ph*2)*wv*.5; // 縁はゆらぎながら進む
      g.lineTo(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d)}
    g.fill();
  }
  g.restore();
}
/* 光のぼかしは重いので、文字ごとに一度だけ作って使い回す */
const glows={};
function glowImg(k,accent){const id=k+accent;if(glows[id])return glows[id];
  const c=document.createElement('canvas');c.width=1000;c.height=440;const q=c.getContext('2d');
  q.translate(-113,-275);q.shadowColor=rgb(accent);q.shadowBlur=34;q.fillStyle=rgb(accent);q.fill(P[k],'evenodd');
  return glows[id]=c}
function drawFlow(g,k,x,color,hot,glow){ // x:0→1 で文字に電流が満ちる
  if(x<=0)return;
  g.save();g.clip(P[k],'evenodd');
  for(const f of flow[k]){
    const y=prog(x,f.a,f.b);if(y<=0)continue;
    g.lineWidth=f.w;g.lineJoin='miter';g.strokeStyle=color;
    g.setLineDash([f.len*y,f.len*2]);g.stroke(f.p);
    if(y<1){const a0=g.globalAlpha;g.strokeStyle=hot;for(let i=0;i<26;i++){const h=96*(1-i/26)**1.3;g.globalAlpha=a0*.09;g.setLineDash([h,f.len*3]);g.lineDashOffset=h-f.len*y;g.stroke(f.p)}g.lineDashOffset=0;g.globalAlpha=a0}
  }
  g.setLineDash([]);g.restore();
  const full=smooth(x,.9,1);if(full>0){g.save();const a=g.globalAlpha;if(glow){g.globalAlpha=a*full*glow[1];g.drawImage(glowImg(k,glow[0]),113,275)}g.globalAlpha=a*full;g.fillStyle=color;g.fill(P[k],'evenodd');g.restore()}
}

/* 光のにじみ:明るい所だけを縮小→拡大して重ねる */
const bl=[4,16,48].map(()=>document.createElement('canvas'));
function bloom(g,W,H,bg,al){
  let src=g.canvas;[4,16,48].forEach((d,i)=>{const c=bl[i],w=Math.max(1,Math.round(W/d)),h=Math.max(1,Math.round(H/d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}
    const k=c.getContext('2d');k.globalCompositeOperation='copy';k.imageSmoothingQuality='high';k.drawImage(src,0,0,w,h);
    if(i===0){k.globalCompositeOperation='difference';k.fillStyle=bg;k.fillRect(0,0,w,h)}src=c});
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.imageSmoothingQuality='high';g.globalAlpha=al*.5;g.drawImage(bl[1],0,0,W,H);g.globalAlpha=al*.75;g.drawImage(bl[2],0,0,W,H);g.restore();
}
/* 稲妻の傾きに沿った帯 */
function slab(g,x,half,vh){g.beginPath();g.moveTo(x-half+SL*vh,C.y-vh);g.lineTo(x+half+SL*vh,C.y-vh);g.lineTo(x+half-SL*vh,C.y+vh);g.lineTo(x-half-SL*vh,C.y+vh);g.closePath()}

/* 回路:帯は闇に沈め、縁と芯の細い光だけで見せる */
function wires(g,t,th){
  const d=prog(t,...CFG.drain),c0=d>0?lerp(.3,1,d**2.2):0,lit=smooth(t,.3,1.2);if(d>=1)return;
  g.save();g.lineJoin='round';
  for(const[w,c]of[[WIDE+2.6,mix(th.wire,th.accent,lit*.55)],[WIDE,th.wireBody]]){g.lineWidth=w;g.strokeStyle=rgb(c);for(const tr of traces)seg(g,tr,c0,runAt(tr,t))}
  const tail=(tr,x,len,w,c)=>{g.strokeStyle=rgb(c,.075);g.lineWidth=w;for(let i=0;i<36;i++)seg(g,tr,Math.max(c0,x-len*(1-i/36)**1.7/tr.len),x)};
  for(const tr of traces){const x=runAt(tr,t);if(x>0&&x<1){tail(tr,x,520,WIDE,mix(th.wireBody,th.accent,.22));tail(tr,x,620,4.5,mix(th.accent,th.hot,.5))}}
  for(const tr of traces){let left=0;tr.hits.forEach(([s,l],k)=>{const x=prog(t,s,s+l),e=x*x;if(x<=0)return;const after=[.12,.34,1][k];
      g.lineWidth=3+k*1.6;g.strokeStyle=rgb(th.accent,left);if(x<1)seg(g,tr,Math.max(e,c0),1);g.strokeStyle=rgb(mix(th.accent,th.hot,d*.8),after);
      const last=k===2||t<tr.hits[k+1][0];if(last)seg(g,tr,c0,x<1?e:1);if(x<1)tail(tr,e,460,5+k*2,th.hot);left=after})}
  g.setLineDash([]);g.restore();
}

const sparks=Array.from({length:90},()=>({a:r()*6.283,v:lerp(180,950,r()**2),life:lerp(.3,.95,r()),w:lerp(1,3.2,r()),o:r()}));
function arc(g,a,b,seed,amp){ // ギザギザの放電
  const n=rng(seed);let pts=[a,b];
  for(let k=0;k<5;k++){const o=[pts[0]];for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];
    o.push([(p[0]+q[0])/2+(n()-.5)*amp,(p[1]+q[1])/2+(n()-.5)*amp],q)}pts=o;amp*=.52}
  g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();
}
/* ===== 振動 =====
   一撃が一定の速さで外へ伝わり、届いた文字から順に一度だけ小さく弾んで止まる */
const tame=q=>1-smooth(q,1.5,2.2);
function quake(q,dist){const k=q-dist/CFG.speed;return k>0?CFG.shake*Math.exp(-k*8.5)*Math.sin(k*30)*tame(q):0}
const SPOT={U:[315,503],N:[454,492],T:[630,492],foot:[650,600],top:[805,440],P:[911,492]};
function shaken(g,k,q,fn){const[x,y]=SPOT[k],dx=x-B.x,dist=Math.abs(dx),u=quake(q,dist),dir=Math.sign(dx);
  g.save();g.translate(x+dir*u*25,y+u*10);g.transform(1,0,-u*.1*dir,1,0,0);g.scale(1+u*.055,1+u*.055);g.translate(-x,-y);fn();g.restore()}
function frame4(g,R){const h=R*.62;g.moveTo(B.x-R+h*SL,B.y-h);g.lineTo(B.x+R+h*SL,B.y-h);g.lineTo(B.x+R-h*SL,B.y+h);g.lineTo(B.x-R-h*SL,B.y+h);g.closePath()}

/* 余韻の放電:道筋は毎回同じで、瞬くたびに細かい形だけが変わる */
const ZAPS=[[[742,374],[836,366],3],[[598,622],[496,618],9],[[824,612],[904,624],5],[[440,352],[528,340],12]];
function bolt(a,b,seed,tk){const base=rng(seed),jit=rng(seed*997+tk);let pts=[a,b],amp=Math.hypot(b[0]-a[0],b[1]-a[1])*.34;
  for(let k=0;k<5;k++){const o=[pts[0]];for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],r=(base()-.5)*.8+(jit()-.5)*.2;
    o.push([(p[0]+q[0])/2-(q[1]-p[1])*r*amp/Math.hypot(q[0]-p[0],q[1]-p[1]||1),(p[1]+q[1])/2+(q[0]-p[0])*r*amp/Math.hypot(q[0]-p[0]||1,q[1]-p[1])],q)}pts=o;amp*=.55}
  return pts}

function render(g,W,H,t,th){
  const S=CFG.strike,q=t-S,dark=th===THEMES.dark,vig=(a)=>{const v=g.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,Math.hypot(W,H)*.55);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${a})`);g.setTransform(1,0,0,1,0,0);g.fillStyle=v;g.fillRect(0,0,W,H)};
  const fit=Math.min(W*.7/822,H*.52/248);g.globalAlpha=1;

  if(q<0){ // ===== 一撃の前は、どちらの配色も闇 =====
    const n=dark?{...THEMES.dark,accent:th.accent,hot:th.hot}:{...th,hot:[255,128,40]},bg=dark?'#05090a':th.bg;
    g.setTransform(1,0,0,1,0,0);g.fillStyle=bg;g.fillRect(0,0,W,H);
    const d=prog(t,...CFG.drain);
    if(t<CFG.cut){ // カメラ:至近距離から一気に引き、じわじわ寄り、最後に吸い込まれる
      const z=fit*(1+1.9*Math.exp(-t*5.2)+.16*smooth(t,.4,1.3)+.5*d**3),sh=smooth(t,.9,1.4)*.8;
      g.setTransform(z,0,0,z,W/2-(B.x+Math.sin(t*91)*sh)*z,H/2-(B.y+Math.cos(t*77)*sh)*z);
      wires(g,t,n);
      g.fillStyle=rgb(n.boltBody);g.fill(P.bolt);vessel(g,t,n);
      const hot=smooth(t,1.1,1.45);if(hot>0){g.globalAlpha=hot;g.fillStyle=rgb(n.hot);g.fill(P.bolt);g.globalAlpha=1}
      g.strokeStyle=rgb(mix(n.wire,n.accent,smooth(t,.3,1)));g.lineWidth=1.4;g.stroke(P.bolt);
      if(dark)bloom(g,W,H,bg,.42+.5*hot);if(hot<1){g.globalAlpha=(1-hot)*.92;vessel(g,t,n);g.globalAlpha=1} // にじみで色が転ばないよう、稲妻だけ塗り直す
      if(dark)vig(.75);
    }else if(t>CFG.slit){ // 闇に一筋
      const x=prog(t,CFG.slit,S),vh=H/2/fit*1.2,a=1-x**3*2.4,z=fit;g.setTransform(z,0,0,z,W/2-C.x*z,H/2-C.y*z);
      const y0=C.y-vh,y1=lerp(y0,C.y+vh,inOut(Math.min(1,x*1.25)));g.lineCap='butt';g.strokeStyle=rgb(dark?n.hot:n.accent);g.lineWidth=dark?1.8:2.4;g.beginPath();g.moveTo(B.x+SL*(C.y-y0),y0);g.lineTo(B.x+SL*(C.y-y1),y1);g.stroke();
      if(dark)bloom(g,W,H,bg,.8);
    }
    return;
  }

  // ===== 一撃:闇が裂け、振動が外へ伝わる =====
  const pull=expo(prog(q,0,.8)),jolt=quake(q,0),sh=5*Math.exp(-q*11)*tame(q);
  const z=fit*(lerp(1.75,1,pull)+jolt*.05),cx=lerp(B.x,C.x,pull),cy=lerp(B.y,C.y,pull),vw=W/2/z+300,vh=H/2/z+80;
  const open=expo(prog(q,0,.24)),back=.82*Math.exp(-q*6.5)*tame(q);
  g.setTransform(1,0,0,1,0,0);g.fillStyle=th.bg;g.fillRect(0,0,W,H);
  g.setTransform(z,0,0,z,W/2-(cx+Math.sin(t*97)*sh)*z,H/2-(cy+Math.cos(t*83)*sh)*z);
  if(open<1){g.fillStyle=dark?'#05090a':th.bg;g.fillRect(C.x-vw,C.y-vh,vw*2,vh*2);g.save();slab(g,B.x,open*(vw*1.5+SL*vh),vh);g.clip();g.fillStyle=th.bg;g.fillRect(C.x-vw,C.y-vh,vw*2,vh*2)}
  if(back>.003){const r=g.createRadialGradient(B.x,B.y,0,B.x,B.y,vw);r.addColorStop(0,rgb(mix(th.accent,th.hot,dark?.5*back:0),Math.min(1,back)));r.addColorStop(.3,rgb(th.accent,back*.7));r.addColorStop(.65,rgb(th.accent,back*.24));r.addColorStop(1,rgb(th.accent,0));g.fillStyle=r;g.fillRect(C.x-vw,C.y-vh,vw*2,vh*2)}
  // 衝撃波:ロゴと同じ傾き。通り過ぎる一瞬だけ、闇に隠れた回路が光る
  CFG.quake.forEach(([s,a],i)=>{const k=q-s;if(k<=0)return;
    const R=70+k*CFG.speed,fade=Math.exp(-k*2.7)*a*(1-smooth(k,.75,1.1));if(fade<.004)return;
    g.save();g.beginPath();frame4(g,R);frame4(g,Math.max(1,R-330));g.clip('evenodd');g.lineJoin='round';
    g.strokeStyle=rgb(th.accent,fade*.1);g.lineWidth=WIDE;for(const tr of traces)g.stroke(tr.p);
    g.strokeStyle=rgb(th.accent,fade*.75);g.lineWidth=4;for(const tr of traces)g.stroke(tr.p);g.restore();
    for(let n=0;n<3-i;n++){const r=R-n*150*(1+k*.4);if(r<60)continue;g.beginPath();frame4(g,r);g.strokeStyle=rgb(n?th.accent:mix(th.accent,th.hot,dark?.5:0),Math.min(1,fade*(1.1-n*.34)));g.lineWidth=Math.max(1.4,(20-n*6)*a*Math.exp(-k*1.9));g.stroke()}});
  if(open<1)g.restore();
  for(const p of sparks){const k=q/p.life;if(k>=1)continue;const d=p.v*(1-Math.exp(-q*4))/2,d0=Math.max(0,d-p.v*.055*(1-k)),c=Math.cos(p.a),s=Math.sin(p.a),ox=B.x+(.5-p.o)*130,oy=B.y+(p.o-.5)*230;
    g.strokeStyle=rgb(dark?mix(th.hot,th.accent,k):th.accent,1-k);g.lineWidth=p.w*.8;g.beginPath();g.moveTo(ox+c*d0,oy+s*d0);g.lineTo(ox+c*d,oy+s*d);g.stroke()}
  // 文字:輪郭が震え、電気が届いて満ち、冷えて定着する
  for(const k in CFG.letters){const[a,d]=CFG.letters[k],x=prog(t,a,a+d),cool=smooth(t,a+d*.8,a+d+.5),ghost=smooth(q,0,.08)*(1-x);
    shaken(g,k,q,()=>{
      if(ghost>0){const u=0;for(const m of[0]){g.save();g.translate(m*u*26,0);g.strokeStyle=rgb(th.accent,(m?.3:.65)*ghost);g.lineWidth=1.3;g.stroke(P[k]);g.restore()}}
      drawFlow(g,k,1-(1-x)**1.6,rgb(mix(th.accent,th.ink,cool)),rgb(th.hot),cool<1?[th.accent,(1-cool)*(dark?.8:.35)]:null)})}
  // 稲妻:振動の源。脈打つたびに光る
  {const beat=CFG.quake.reduce((v,[s,a])=>q>=s?Math.max(v,a*Math.exp(-(q-s)*7)):v,0)*tame(q),sc=1+.17*beat+jolt*.05,live=Math.exp(-q*1.6)*tame(q);
    g.save();g.translate(B.x,B.y);g.scale(sc,sc);g.translate(-B.x,-B.y);if(live>.01){g.globalAlpha=live*(dark?.9:.4);g.drawImage(glowImg('bolt',th.accent),113,275);g.globalAlpha=1}
    g.fillStyle=rgb(mix(th.accent,dark?th.hot:[255,255,255],Math.min(1,dark?beat*1.1:beat**4)));g.fill(P.bolt);g.restore()}
  // 文字から文字へ飛ぶ放電
  const tick=Math.floor(t*26);[[[790,360],[1010,390],0,.26,80],[[640,570],[360,600],0,.28,100],[[590,395],[566,385],.26,.3,26],[[440,600],[300,560],.46,.32,50]].forEach(([a,b,s,d,amp],i)=>{const k=prog(q,s,s+d);if(k<=0||k>=1)return;
    for(const[w,al]of[[8,.2],[2.4,1]]){g.lineWidth=w;g.strokeStyle=rgb(dark&&w<4?th.hot:th.accent,al*(1-k*k));arc(g,a,b,tick*31+i*977,amp)}});
  // 余韻:文字と文字のすき間を、短い放電が不規則に瞬く
  CFG.zaps.forEach(([s0,d,k])=>{const x=prog(t,s0,s0+d);if(x<=0||x>=1)return;
    const[a,b,seed]=ZAPS[k],tk=Math.floor(t*60),fl=(1-x*.6)*(tk%2?1:.7);
    const main=bolt(a,b,seed,tk);g.save();g.lineJoin='round';g.lineCap='round';
    const paint=(pts,w,al)=>{for(const[ww,aa,c]of[[w*7,.1,th.accent],[w*2.6,.45,th.accent],[w,1,dark?th.hot:[255,255,255]]]){g.lineWidth=ww;g.strokeStyle=rgb(c,aa*al*fl);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}};
    paint(main,1.7,1);
    const n=rng(seed*7);for(let i=0;i<2;i++){const o=main[3+Math.floor(n()*(main.length-6))],an=Math.atan2(b[1]-a[1],b[0]-a[0])+(n()<.5?-1:1)*lerp(.5,1.2,n()),L=lerp(18,40,n());
      paint(bolt(o,[o[0]+Math.cos(an)*L,o[1]+Math.sin(an)*L],seed+i*31,tk),.9,.6)}
    for(const p of[a,b]){g.fillStyle=rgb(dark?th.hot:[255,255,255],fl);g.beginPath();g.arc(p[0],p[1],2.4,0,7);g.fill()}
    g.restore()});
  // 稲妻を貫く横一線
  const f=Math.exp(-q*6)*(1-smooth(q,.5,.9));if(f>.004){const L=vw*lerp(.5,1.3,expo(prog(q,0,.35))),c=dark?th.hot:[255,255,255];for(const[h,al]of[[14*f,.2],[2.4*f+.4,.9]]){const r=g.createLinearGradient(B.x-L,0,B.x+L,0);r.addColorStop(0,rgb(c,0));r.addColorStop(.5,rgb(c,al*Math.min(1,f*1.6)));r.addColorStop(1,rgb(c,0));g.fillStyle=r;g.fillRect(B.x-L,B.y-h,L*2,h*2)}}
  const gl=.34*Math.exp(-q*1.9)*tame(q);if(dark&&gl>.004)bloom(g,W,H,th.bg,gl);
  if(dark){const v=.45*(1-smooth(q,.6,1.9));if(v>0)vig(v)}
}

/* ===== 効果音:すべてこの場で合成。旋律は使わず、低音・風圧・無音・一撃だけ ===== */
async function compose(){
  const R=44100,o=new OfflineAudioContext(2,Math.ceil(R*CFG.duration),R),S=CFG.strike,X=CFG.cut;
  const out=o.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=6;out.attack.value=.001;const master=o.createGain();master.gain.value=.6;out.connect(master).connect(o.destination);
  const nr=rng(5),nb=o.createBuffer(2,R*2.4,R);for(let c=0;c<2;c++){const d=nb.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=nr()*2-1}
  const ir=o.createBuffer(2,R*1.9,R);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<d.length;i++){const u=i/d.length;y+=((nr()*2-1)-y)*lerp(.5,.06,u);d[i]=y*(1-u)**3}}
  const hall=o.createConvolver();hall.buffer=ir;const hg=o.createGain();hg.gain.value=.55;hall.connect(hg).connect(out);
  const env=(t,pts,to)=>{const n=o.createGain();n.gain.setValueAtTime(0,0);pts.forEach(([d,v],i)=>i?n.gain.exponentialRampToValueAtTime(Math.max(1e-4,v),t+d):n.gain.setValueAtTime(Math.max(1e-4,v),t+d));for(const x of to)n.connect(x);return n};
  const osc=(type,t,d,f0,f1,pts,to=[out],det=0)=>{const n=o.createOscillator();n.type=type;n.detune.value=det;n.frequency.setValueAtTime(f0,t);n.frequency.exponentialRampToValueAtTime(f1,t+d);n.connect(env(t,pts,to));n.start(t);n.stop(t+d+.01)};
  const air=(t,d,f0,f1,pts,type='bandpass',Q=.8,to=[out])=>{const n=o.createBufferSource();n.buffer=nb;const f=o.createBiquadFilter();f.type=type;f.Q.value=Q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);n.connect(f).connect(env(t,pts,to));n.start(t);n.stop(t+d+.01)};
  // 緊張:低いうなりが太り、空気が吸い込まれていく。暗転で断ち切る
  const lp=o.createBiquadFilter();lp.Q.value=3;lp.frequency.setValueAtTime(90,0);lp.frequency.exponentialRampToValueAtTime(1500,X);lp.connect(out);
  for(const[f,d]of[[41.2,-8],[41.2,8],[82.4,5]])osc('sawtooth',0,X,f,f*1.06,[[0,.02],[.5,.16],[X-.004,.34],[X,1e-4]],[lp],d);
  air(0,X,300,7000,[[0,1e-4],[.6,.04],[X-.004,.42],[X,1e-4]]);
  for(const[t,v]of[[0,.5],[.46,.4],[.74,.5],[1,.6]]){osc('sine',t,.3,78,38,[[0,1e-4],[.008,v],[.3,1e-4]]);air(t,.26,2600,260,[[0,1e-4],[.03,v*.3],[.26,1e-4]])}
  // 闇の一筋:ごく細い高音
  osc('sine',CFG.slit,S-CFG.slit,2960,3100,[[0,1e-4],[S-CFG.slit-.01,.035],[S-CFG.slit,1e-4]]);
  // 一撃:重低音と打撃、長い余韻
  osc('sine',S,1.7,118,29,[[0,1e-4],[.004,1.15],[.35,.75],[1.7,1e-4]]);osc('triangle',S,.16,300,60,[[0,1e-4],[.002,.7],[.16,1e-4]],[out,hall]);
  air(S,.09,5000,1600,[[0,1e-4],[.001,.8],[.09,1e-4]],'lowpass',.5,[out,hall]);air(S,1.3,3800,120,[[0,1e-4],[.004,.4],[1.3,1e-4]],'lowpass',.5,[out,hall]);
  const l2=o.createBiquadFilter();l2.frequency.setValueAtTime(2600,S);l2.frequency.exponentialRampToValueAtTime(110,S+1.6);l2.connect(out);l2.connect(hall);
  for(const f of[41.2,61.7,82.4])for(const d of[-9,9])osc('sawtooth',S,1.75,f,f,[[0,1e-4],[.005,.24],[1.75,1e-4]],[l2],d);
  // 脈動:振動が外へ伝わるたびの低い打撃と、文字に電気が走る音
  for(const[d,a]of CFG.quake.slice(1)){osc('sine',S+d,.5,96,32,[[0,1e-4],[.005,a*1.5],[.5,1e-4]]);air(S+d,.4,2400,160,[[0,1e-4],[.01,a*.5],[.4,1e-4]],'lowpass',.5,[out,hall])}
  for(const k in CFG.letters)for(let i=0;i<5;i++){const t=CFG.letters[k][0]+i*CFG.letters[k][1]/6+nr()*.03;air(t,.035,6500,4200,[[0,1e-4],[.002,.16],[.035,1e-4]],'bandpass',2)}
  // 余韻の放電:瞬くたびに、短く乾いたパチッという音
  for(const[s0,d]of CFG.zaps){const v=.3*(1-(s0-3.9)*.6);air(s0,d+.02,9000,3500,[[0,1e-4],[.001,v],[d+.02,1e-4]],'highpass',.7);air(s0,.05,1800,600,[[0,1e-4],[.001,v*.5],[.05,1e-4]],'bandpass',1.2)}
  return o.startRendering();
}
return{render,compose,CFG,THEMES};
})();
