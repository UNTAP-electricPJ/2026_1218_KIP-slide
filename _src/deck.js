/* 進む：→ / Space / クリック　戻る：← / 画面左端クリック　F：全画面　R：このスライドの演出をもう一度 */
(function(){
var stage=document.getElementById("stage"),EASE="cubic-bezier(.7,0,.2,1)",D=550,kind="horizontal",step=0;
var RM=MOTION.reduced();

var els={},cur=-1,mx=0,my=0;

function fit(){
  var s=Math.min(stage.parentElement.clientWidth/1920,stage.parentElement.clientHeight/1080); mx=0; my=0;
  stage.style.transform="scale("+s+") translate(-50%,-50%)";
  if(cur>=0) SLIDES[cur].n.forEach(function(n){place(els[n.k],n);});
}
/* Fixed 16:9 stage; decorations are clipped by the presentation viewport. */
function Y(n){return n.y+(n.pin||0)*my;}
function tf(n,dx,s){return "translate("+(n.x+(dx||0))+"px,"+Y(n)+"px)"+(s&&s!=1?" scale("+s+")":"");}
function place(e,n){
  var st=e.style; st.transform=tf(n); st.opacity=n.o;
  if(n.w){st.width=n.w+"px";st.height=n.h+"px";}
  if(n.type=="text"){st.fontSize=n.fs+"px";st.lineHeight=n.lh+"px";st.letterSpacing=n.ls/100+"em";st.color=n.c;}
  if(n.type=="dot"||n.type=="box"||n.type=="impact"){st.backgroundColor=n.c;st.borderRadius=(n.r||0)+"px";}
}
var DIG=[0,1,2,3,4,5,6,7,8,9,0,1];
function make(n){
  var e=document.createElement(n.type==='film'?"canvas":"div"); e.className="n "+({text:"t",ill:"img ill",img:"img"}[n.type]||n.type);
  switch(n.type){
    case "text": e.className+=" "+n.cls; e.innerHTML=n.html; break;
    case "photo": e.innerHTML='<img alt="" draggable="false" src="'+n.src+'">'; break;
    case "impact": e.innerHTML='<i></i>'; break;
    case "film": e.width=1920;e.height=1080;e.setAttribute('role','img');e.setAttribute('aria-label','UNTAP');break;
    case "ill": case "img": e.innerHTML='<img alt="" draggable="false" src="'+n.src+'">'; break;
    case "logo": e.innerHTML=LOGO; break;
    case "half": e.innerHTML='<svg width="1659" height="508" aria-hidden="true"><path fill="#FF5F00" d="'+SHAPES.halftone+'"/></svg>'; break;
    case "chart": e.innerHTML='<svg width="1098" height="440" fill="none" aria-hidden="true"><path class="gap" fill="#FF5F00" d="'+SHAPES.gap+'"/><path class="ln" pathLength="1" stroke="#0B1415" stroke-width="10" d="'+SHAPES.supply+'"/><path class="ln" pathLength="1" stroke="#FF5F00" stroke-width="14" d="'+SHAPES.demand+'"/></svg>'; break;
    case "spine": e.innerHTML='<i class="mission-line"></i>'; break;
    case "roll": e.innerHTML='<div class="strip" style="--k:'+(n.d?11:10)+'">'+DIG.map(function(d){return "<i>"+d+"</i>";}).join("")+"</div>"; break;
    case "stairs": e.innerHTML='<svg width="1920" height="1080" fill="none" aria-hidden="true"><path d="M120 908H612V708H1096V488H1812" stroke="#FF5F00" stroke-width="16" stroke-dasharray="2112 4000"/></svg><u></u>'; break;
    case "field": e.innerHTML='<svg width="1920" height="1600" aria-hidden="true"><defs><path id="edge" fill="#FF5F00" d="'+SHAPES.edge+'"/></defs><use href="#edge" x="-51.6" y="16"/><use href="#edge" x="-1971.6" y="16"/><use href="#edge" x="1868.4" y="16"/><rect x="-1920" y="260" width="5760" height="1700" fill="#FF5F00"/></svg>'; break;
  }
  e.dataset.key=n.k; stage.appendChild(e); place(e,n); return e;
}
/* 中央ぞろえ：文字の余白ではなく、実際に見える形の中心を (cx,cy) に合わせる */
function center(n){
  var e=document.createElement("div"),s=e.style,g=document.createElement("canvas").getContext("2d"); e.className="n t "+n.cls; e.innerHTML=n.html;
  s.visibility="hidden"; s.fontSize=n.fs+"px"; s.lineHeight=n.lh+"px"; s.letterSpacing=n.ls/100+"em"; document.body.appendChild(e);
  var b=document.createElement("span"); b.style.cssText="display:inline-block;width:0;height:0"; e.appendChild(b);
  var o=e.getBoundingClientRect(),base=b.getBoundingClientRect().bottom-o.top,l=1e9,r=-1e9,up=0,dn=-1e9,w=document.createTreeWalker(e,4),t,q=document.createRange();
  while(t=w.nextNode()){
    var c=getComputedStyle(t.parentNode),x=t.data,ls=parseFloat(c.letterSpacing)||0; g.font=c.fontWeight+" "+c.fontSize+" "+c.fontFamily; q.selectNodeContents(t);
    var k=q.getBoundingClientRect(),m=g.measureText(x),a=g.measureText(x[0]),z=g.measureText(x[x.length-1]);
    l=Math.min(l,k.left-o.left-a.actualBoundingBoxLeft); r=Math.max(r,k.right-o.left-ls-z.width+z.actualBoundingBoxRight);
    up=Math.max(up,m.actualBoundingBoxAscent); dn=Math.max(dn,m.actualBoundingBoxDescent);
  }
  e.remove(); n.x=n.cx-(l+r)/2; n.y=n.cy-(base+(dn-up)/2);
}
function run(e,f,o){return MOTION.run(e,f,Object.assign({duration:D,easing:EASE},o||{}));}
function after(ms,f){MOTION.after(ms,f);}
function settle(){MOTION.settle();stage.querySelectorAll('.logo').forEach(function(e){clearTimeout(e._t);e.classList.remove('play','idle');});}
/* Commit 8db4a7f logo film: the canvas owns visuals; deck navigation owns start/stop/replay. */
var FILM=(function(){
  var F=window.untapFilm,raf=0,src=null,ac=null,buf=null,t0=0,cv=null;
  function calm(){return MOTION.reduced();}
  function draw(t){if(F&&cv)F.render(cv.getContext('2d'),cv.width,cv.height,Math.min(t,F.CFG.duration),F.THEMES.light);}
  if(F&&!MOTION.reduced())F.compose().then(function(b){buf=b;},function(){});
  function audio(){if(ac||!F)return;try{ac=new AudioContext();}catch(e){}}
  function loop(){var t=src?ac.currentTime-t0:(performance.now()-t0)/1000;draw(t);if(t<F.CFG.duration)raf=requestAnimationFrame(loop);}
  addEventListener('pointerdown',audio,true);addEventListener('keydown',audio,true);
  return{
    start:function(canvas){this.stop();cv=canvas;if(!cv||!F)return;if(calm()){draw(F.CFG.duration);return;}
      if(ac&&buf){ac.resume();src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);t0=ac.currentTime+.03;src.start(t0);}else t0=performance.now();
      draw(0);raf=requestAnimationFrame(loop);},
    stop:function(){cancelAnimationFrame(raf);if(src){try{src.stop();}catch(e){}src=null;}cv=null;},
    finish:function(){if(cv&&F&&calm())draw(F.CFG.duration);}
  };
})();
function setP(e,p){e.querySelector("path").style.strokeDashoffset=2112-p; e.querySelector("u").style.offsetDistance=p+"px";}

function logoPlay(e,delay){
  e.classList.remove("play","idle"); void e.offsetWidth; e.style.setProperty("--t0",delay+"ms"); if(MOTION.reduced()) return;
  e.classList.add("play"); clearTimeout(e._t); e._t=setTimeout(function(){e.classList.remove("play");e.classList.add("idle");},delay+2200);
}
function enterFx(e,n,moved){
  e.classList.remove("in"); if(MOTION.reduced()) return; void e.offsetWidth; e.style.setProperty("--flow",(moved?D:0)+"ms"); e.classList.add("in");
  if(n.type=="logo") logoPlay(e,moved?620:200);
}
function go(i,jump){
  if(i<0||i>=SLIDES.length) return 0; FILM.stop();settle(); fit(); RM=MOTION.reduced();
  var from=cur<0?null:SLIDES[cur],to=SLIDES[i],dir=i>cur?1:-1,moved=!!from&&!jump&&!RM;
  kind=dir>0?to.transition:from.transition; D=MOTION.duration(kind);
  var A={},B={}; if(from) from.n.forEach(function(n){A[n.k]=n;}); to.n.forEach(function(n){B[n.k]=n;});
  cur=i;
  document.body.dataset.scheme=to.bg===INK?'dark':'light';document.body.style.backgroundColor=to.bg; document.body.style.transition=moved?"":"none";
  var inc=to.n.filter(function(n){return !A[n.k]&&!n.on;}).sort(byX), out=from?from.n.filter(function(n){return !B[n.k]&&!n.on;}).sort(byX):[];
  function byX(a,b){return (a.x+.4*a.y)-(b.x+.4*b.y);}
  function wide(n,e){return n.w||e.offsetWidth;}
  /* 右側の待機位置・左側の退場位置。前の列ほど先に着く＝距離の差で奥行きを出す */
  function R(n,r,c){return 1940+2*mx-Math.min(0,n.x)+1300*(c>1?r/(c-1):0);}
  function L(n,r,c,e){return -Math.max(1940+2*mx,n.x+wide(n,e)+mx+20)-700*(c>1?1-r/(c-1):0);}
  /* on：土台の部品に乗っている部品（？と円）。土台が動くときは一緒に動き、土台が残るときはその場で消える・現れる */
  if(from) from.n.forEach(function(n){if(n.on&&!B[n.k]) leave(n,out.indexOf(A[n.on]));});
  out.forEach(leave);
  function leave(n,r){
    var e=els[n.k],m=n.on?A[n.on]:n; delete els[n.k]; if(!moved){e.remove();return;}
    if(kind==="morph"&&n.k==='solo-question')run(e,[{opacity:1},{opacity:0}],{duration:250,easing:'linear'});
    else if(kind!=="horizontal") run(e,MOTION.frames(n,tf(n),kind,false,dir));
    else if(r<0){ e.style.zIndex=7; run(e,[{opacity:n.o},{opacity:n.o,offset:.8},{opacity:0}],{easing:"linear"}); }
    else if(n.up) run(e,[{transform:tf(n)},{transform:"translate(0,"+(1120+2*my)+"px)"}]);
    else run(e,[{transform:tf(n)},{transform:tf(n,dir>0?L(m,r,out.length,e):R(m,r,out.length))}]);
    var f=function(){e.remove();}; f.end=1; after(D,f);
  }
  to.n.forEach(function(n,z){
    var e=els[n.k],a=A[n.k];
    if(!e){
      e=els[n.k]=make(n); e.style.zIndex=z;
      if(n.type=="stairs") setP(e,n.p);
      if(moved){ var m=n.on?B[n.on]:n,r=inc.indexOf(m);
        if(kind!=="horizontal") run(e,MOTION.frames(n,tf(n),kind,true,dir));
        else if(r<0) run(e,[{opacity:0},{opacity:0,offset:.7},{opacity:n.o}],{easing:"linear"});
        else if(n.up) run(e,[{transform:"translate(0,"+(1120+2*my)+"px)"},{transform:tf(n)}]);
        else run(e,[{transform:tf(n,dir>0?R(m,r,inc.length):L(m,r,inc.length,e))},{transform:tf(n)}]);
      }
      enterFx(e,n,moved); return;
    }
    e.style.zIndex=z; place(e,n); if(n.type=="text"&&e._h!==n.html) e.innerHTML=n.html;
    if(n.type==='impact'){
      run(e,[{transform:tf(a),width:a.w+'px',height:a.h+'px',borderRadius:(a.r||0)+'px'},{transform:tf(n),width:n.w+'px',height:n.h+'px',borderRadius:(n.r||0)+'px'}],{duration:850,delay:250});
      return;
    }
    if(n.type=="stairs"){ setP(e,n.p); if(moved){
      run(e.querySelector("path"),[{strokeDashoffset:2112-a.p},{strokeDashoffset:2112-n.p}]);
      run(e.querySelector("u"),[{offsetDistance:a.p+"px"},{offsetDistance:n.p+"px"}]); } return; }
    if(!moved){enterFx(e,n,false);return;}
    var s=1; if(n.type=="dot"){ s=a.w/n.w;
      /* 小さくなる点は、大きいまま描いてから縮める（にじみ防止） */
      if(s>1){ var b=a.w/n.w; e.style.width=e.style.height=a.w+"px";
        run(e,[{transform:tf(a),backgroundColor:a.c,opacity:a.o},{transform:tf(n,0,1/b),backgroundColor:n.c,opacity:n.o}]);
        var g=function(){place(e,n);}; g.end=1; after(D,g); return; } }
    else if(n.type=="text") s=a.fs/n.fs;
    if(a.o!=n.o) run(e,[{opacity:a.o},{opacity:n.o}]);
    if(n.type!="text"&&a.c!=n.c) run(e,[{backgroundColor:a.c},{backgroundColor:n.c}],{duration:380,easing:"linear"});
    run(e,[{transform:tf(a,0,s)},{transform:tf(n)}]);
  });
  if(moved){var h=function(){MOTION.settle();}; after(D+30,h);}
  if(els['logo-film'])FILM.start(els['logo-film']);
  return moved?D+40:0;
}
function clearImpact(){stage.querySelectorAll('.impact-fx').forEach(function(e){e.remove();});}
function impactStamp(){
  clearImpact();if(MOTION.reduced())return;
  var slide=SLIDES[cur],shape=slide.n.find(function(n){return n.k==='impact-shape';}),circle=els['impact-shape'];if(!shape||!circle)return;
  var fx=document.createElement('div');fx.className='impact-fx';fx.style.transform='translate('+(shape.x+shape.w/2)+'px,'+(shape.y+shape.h/2)+'px)';
  for(var w=0;w<4;w++){var wave=document.createElement('i');wave.className='impact-wave';wave.style.setProperty('--delay',w*90+'ms');fx.appendChild(wave);}
  for(var i=0;i<72;i++){var p=document.createElement('b'),angle=(i*137.508)%360,distance=470+(i%9)*42;p.className='impact-particle p'+(i%3);p.style.setProperty('--a',angle+'deg');p.style.setProperty('--d',distance+'px');p.style.setProperty('--delay',(i%8)*12+'ms');p.style.setProperty('--size',(8+(i%5)*3)+'px');fx.appendChild(p);}
  stage.appendChild(fx);
  MOTION.run(circle,[{translate:'0 0'},{translate:'-3px 2px'},{translate:'3px -2px'},{translate:'-2px -1px'},{translate:'0 0'}],{duration:140,easing:'linear'});
  after(1300,function(){fx.remove();});
}
function applyStep(value,animate){
  var previous=step;step=value;var slide=SLIDES[cur],order={},sequence=slide.missionSequence&&animate&&!MOTION.reduced(),delay=sequence&&step>previous?480:0;
  if(slide.impactStory&&step<2)clearImpact();
  if(slide.missionSequence){var line=els.spine.firstElementChild,scale=step===0?0:step===1?264/640:1,old=line.style.transform||'scaleY(0)';line.style.transform='scaleY('+scale+')';if(sequence)MOTION.run(line,[{transform:old},{transform:line.style.transform}],{duration:480});}
  slide.steps.forEach(function(keys,i){keys.forEach(function(k){order[k]=i+1;});});
  slide.n.forEach(function(n){var e=els[n.k],hidden=(order[n.k]||0)>step,was=e.hidden;e.hidden=hidden;
    if(!hidden&&was){enterFx(e,n,false);if(animate&&!(slide.impactStory&&n.k==='take'))MOTION.run(e,[{opacity:0,transform:tf(n)+' translateY(24px)'},{opacity:n.o,transform:tf(n)}],{duration:slide.impactStory&&n.k==='top'?500:240,delay:delay});}
  });
  document.querySelectorAll('.transcript').forEach(function(section,i){section.hidden=i!==cur;
    if(i===cur){var chart=section.querySelector('[data-chart]');if(chart&&els.chart)chart.innerHTML=els.chart.innerHTML;}
    if(i===cur)section.querySelectorAll('[data-key]').forEach(function(el){el.hidden=(order[el.dataset.key]||0)>step;});
  });
  if(slide.impactStory&&animate&&previous<2&&step===2)impactStamp();
  var impactDuration=slide.impactStory&&animate&&!MOTION.reduced()?(step===1?500:step===2?1300:0):0;
  return Math.max(sequence?720:0,impactDuration);
}
function finish(){settle();FILM.finish();if(cur>=0){SLIDES[cur].n.forEach(function(n){place(els[n.k],n);if(n.type==='stairs')setP(els[n.k],n.p);});applyStep(step,false);}}
addEventListener('resize',function(){finish();fit();});
/* 次で使う画像を先に読み、切り替え中に欠けないようにする */
SLIDES.forEach(function(s){s.n.forEach(function(n){if(n.src){(new Image()).src=n.src;}});});
fit(); var ready=Promise.all(["700 40px \"Noto Sans JP\"","700 40px \"Space Grotesk\"","500 40px \"IBM Plex Mono\""].map(function(f){return document.fonts.load(f,"Aあ").catch(function(){return [];});})).then(function(){SLIDES.forEach(function(s){s.n.forEach(function(n){if(n.cx!=null)center(n);});});});
window.DECK={ready:ready,render:go,step:applyStep,finish:finish,seek:function(t){document.getAnimations().forEach(function(a){a.pause();a.currentTime=t;});}};
})();
