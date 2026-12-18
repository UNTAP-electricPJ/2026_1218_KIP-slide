/* スライドの中身。文字・位置・色を変えるときはこのファイルだけを直す。
   座標は 1920×1080。隣り合うスライドで同じ名前(key)の部品は、消えずに次の位置へ動く。
   違う名前の部品は、右から流れ込み、左へ抜ける。 */
var INK="#0B1415",INK2="#3A3532",ACC="#FF5F00",BG="#F7F5F2",DT="#F5F7F6",D2="#C9D3D0",LIME="#B9F65C";
/* T(名前, x, y, 高さ(1行), 文字, サイズ, {c:色, cls:書体, ls:字間%, o:濃さ}) */
function T(k,x,y,lh,html,fs,o){o=o||{};return {k:k,x:x,y:y,type:"text",html:html,fs:fs,lh:lh,c:o.c||INK,cls:o.cls||"",ls:o.ls||0,o:o.o==null?1:o.o};}
/* C(名前, 中心x, 中心y, 文字, サイズ, {…})：文字の見た目の中心を、その点にぴったり合わせる（deck.js の center が計算） */
function C(k,cx,cy,html,fs,o){var n=T(k,0,0,Math.round(fs*1.2),html,fs,o);n.cx=cx;n.cy=cy;return n;}
function dot(k,x,y,s,c,o){return {k:k,x:x,y:y,w:s,h:s,type:"dot",c:c,o:o==null?1:o};}
function box(k,x,y,w,h,c,o,r){return {k:k,x:x,y:y,w:w,h:h,type:"box",c:c,o:o==null?1:o,r:r||0};}
function ill(k,x,y,w,h,pin){return {k:k,x:x,y:y,w:w,h:h,type:"ill",src:"assets/"+k+".svg",o:1,pin:pin};}
function photo(k,x,y){return {k:"ph-"+k,x:x,y:y,w:272,h:272,type:"photo",src:"assets/"+k+".jpg",o:1};}
function sm(n){return '<span class="sm">'+n+'</span>';}
function range(n,f){for(var a=[],i=0;i<n;i++)a.push(f(i));return a;}

var WORDS=[["ゲーム開発",0,0],["デザイン",1,0],["教育",3,0],["葬儀",0,1],["獣害",2,1],["服",3,1],["挑戦",0,2],["アフリカ",1,2],["隣の高専生",2,2],["ソフトウェア開発",3,2],["情弱ビジネス",0,3],["Hanabi",1,3],["ハードウェア開発",3,3]];
function grid(line,word,dots,dotO){
  var a=[];
  [479,959,1439].forEach(function(x,i){a.push(box("v"+i,x,-500,2,2080,INK,line));});
  [269,539,809].forEach(function(y,i){a.push(box("h"+i,-1000,y,3920,2,INK,line));});
  WORDS.forEach(function(w,i){
    a.push(T("w"+i,36+480*w[1],172+270*w[2],59,w[0],50,{o:word,cls:w[0]=="Hanabi"?"g":""}));
    a.push(dot("p"+i,40+480*w[1],40+270*w[2],28,dots,dotO));});
  return a;
}
function row(c){return range(13,function(i){return dot("p"+i,120+137.6*i,900,28,c);});}
var SPOT=range(8,function(i){return [540+336*(i%4),110+480*(i>>2)];});
var WHO=[["naka","Nakamoto Ryosuke","software"],["miya","Miyachi Asuka","software"],["haka","Hakamada Taito","Hardware"],["mura","Murata Tomoki","Design"],["mizu","Mizutani Yuta","software"],["saka","Sakaguchi Michitaka","Hardware"],["hika","Hikawa Hayato","Hardware"],["hina","Hinata Miyaji","Sale,Design"]];
function who(i,role){var p=SPOT[i];return [photo(WHO[i][0],p[0],p[1]),T("name"+i,p[0],p[1]+294,37,WHO[i][1],31,{cls:"gm",ls:-1}),T("role"+i,p[0],p[1]+338,32,role||WHO[i][2],27,{cls:"mono",c:INK2})];}
var ONE=[T("no",100,40,460,"1",460,{cls:"g",ls:-4}),T("member",116,510,111,"member",94,{cls:"g",ls:-3.5})];
function stairs(p){return {k:"stairs",x:0,y:0,w:1920,h:1080,type:"stairs",p:p,o:1};}
var S15=[T("gen",116,90,85,"現状",72),T("s-a",116,792,85,"仲間集まる",72)], S15b=[T("s-b",640,592,85,"何する",72)];
function qdots(big,c){return range(13,function(i){var x=134+137.6*i,y=975,b=big===true||big===i,s=b?72:28;return dot("q"+i,x-s/2,y-s/2,s,b?LIME:DT,b?1:.28);});}
function field(y){return {k:"field",x:0,y:y,w:1920,h:1600,type:"field",o:1,up:1};}

var SLIDES=[
 {bg:BG,n:[{k:"half",x:261.8,y:-150,w:1659,h:508,type:"half",o:1,pin:-1},C("hello",960,540,"こんにちは",336)]},
 {bg:BG,note:"突然ですが",n:[ill("questions",1040,344,760,535.8),T("minna",112,110,236,"皆さん、、",200)].concat(row(INK))},
 {bg:BG,n:[C("minna",960,210,"皆さん、、",96),C("pj1",960,420,"プロジェクト",208),C("pj2",960,670,"何していますか？",208)].concat(row(ACC))},
 {bg:BG,n:grid(.18,1,ACC,1)},
 {bg:ACC,n:grid(.18,.45,INK,1)},
 {bg:ACC,n:grid(.1,.1,INK,.14).concat([C("solo1",960,375,"ソロプレナー",278),C("solo2",960,705,"多くないか？",278)])},
 {bg:BG,n:range(13,function(i){i=12-i;return i?dot("p"+i,946,606,28,ACC):dot("p0",560,220,800,ACC);}).concat([
   C("top",960,112,"4"+sm("期生内")+'<span style="margin-left:.3em">1</span>'+sm("番の団体で世界を"),160,{cls:"g"}),C("take",960,620,"獲る",330)])},
 {bg:BG,n:[{k:"logo",x:142,y:250,w:1636.7,h:470.3,type:"logo",o:1},T("tag",140,800,76,"Waste nothing. Power everything.",64,{cls:"gm",ls:-2})]},
 {bg:BG,n:ONE.concat([].concat.apply([],range(7,function(i){return [dot("disc"+i,SPOT[i][0],SPOT[i][1],272,ACC),Object.assign(T("what"+i,SPOT[i][0]+92.5,SPOT[i][1]+61,150,"?",150,{cls:"g"}),{on:"disc"+i})];})),who(7,"sale,design"))},
 {bg:BG,n:range(7,function(i){return dot("disc"+i,SPOT[i][0]+4,SPOT[i][1]+4,264,ACC);}).concat(ONE,[].concat.apply([],range(8,function(i){return who(i);})))},
 {bg:BG,n:[Object.assign(ill("server-cluster",1220,690,240,240),{src:"assets/lucide-server.svg"}),Object.assign(ill("factory",350,690,240,240,1),{src:"assets/lucide-factory.svg"}),T("kuwashiku",114,80,142,"詳しく",120),box("split",820,280,2,730,INK,.18),
   T("la",120,300,42,"事業内容",36,{cls:"m",c:INK2}),T("ta",118,364,71,"使用されてないエネルギーを\n活用する",50),
   T("lb",880,300,42,"背景",36,{cls:"m",c:INK2}),T("tb",878,364,71,"急速な<b>AI</b>需要によってどんどんと\n電力の供給が間に合わないため",50),
   {k:"chart",x:822,y:640,w:1098,h:440,type:"chart",o:1,pin:1}]},
 {bg:INK,n:[{k:"spine",x:438,y:190,w:4,h:640,type:"spine",o:1},dot("n0",426,170,28,LIME),dot("n1",414,428,52,LIME),dot("n2",398,782,84,LIME),
   T("l0",120,155,57,"misson",48,{cls:"mono",c:D2}),T("t0",540,136,94,"社会に眠るエネルギーを、価値に変える。",66,{c:DT}),
   T("l1",120,425,57,"vision",48,{cls:"mono",c:D2}),T("t1",540,406,94,"あらゆる社会インフラが\nエネルギー資産となる世界をつくる。",66,{c:DT}),
   T("l2",120,795,57,"Purpose",48,{cls:"mono",c:D2}),T("t2",540,776,94,"エネルギーの可能性を再定義する。",66,{c:DT})]},
 {bg:BG,n:[ill("saving-money",1330,110,470,506.2),T("goal",116,90,85,"私的目標",72),{k:"d1",x:100,y:240,w:460,h:760,type:"roll",d:1,o:1},{k:"d0",x:600,y:240,w:460,h:760,type:"roll",d:0,o:1},T("unit",1130,700,264,"億稼ぐ",224)]},
 {bg:BG,n:[box("panel",960,120,840,840,"#FFFFFF",1,26),{k:"qr",x:1050,y:210,w:660,h:660,type:"img",src:"assets/qr.png",o:1},T("web",96,150,334,"web",380,{cls:"g",ls:-5.5}),T("site",96,484.4,334,"site",380,{cls:"g",ls:-5.5})]},
 {bg:BG,n:[stairs(492)].concat(S15)},
 {bg:BG,n:[stairs(1176)].concat(S15,S15b)},
 {bg:BG,n:[ill("conversation",1260,540,500,500.5),stairs(2112)].concat(S15,S15b,[T("s-c",1120,276,165,"ヒアリング",140)])},
 {bg:INK,n:qdots(7).concat([C("want1",960,265,"何が",380,{c:DT}),C("want2",960,680,"したい？",380,{c:DT})])},
 {bg:BG,n:[ill("shared-goals",1130,108,660,384.9)].concat(range(13,function(i){return dot("q"+i,1120+56*i,506,24,ACC);}),[T("idea1",112,540,226,"アイデア案を",182),T("idea2",112,765.7,226,"共に考えてほしです",182)])},
 {bg:INK,n:qdots(true).concat([C("say1",960,285,"何が",330,{c:DT}),C("say2",960,670,"言いたい？",330,{c:DT})])},
 {bg:BG,n:[field(860),C("go1",960,370,"これからも",264),C("go2",960,690,"挑戦しようぜ",264)]},
 {bg:BG,n:[field(440),C("to1",960,345,"そして共に",264),C("to2",960,735,"刺激しあおう",264)]},
 {bg:BG,n:[field(-380),C("grow1",960,350,"4"+'<span class="sm" style="font-size:1em">期生を</span>',404,{cls:"g"}),C("grow2",960,765,"成長させよう",284)]}
];

/* Page-level choreography: each step is one semantic unit, never a timer. */
var CHOREOGRAPHY=[
 ['こんにちは','fade',[['half']]],
 ['皆さん、、','down',[['questions']]],
 ['プロジェクト、何していますか？','horizontal',[['pj1'],['pj2']]],
 ['皆さんのプロジェクト','horizontal',[WORDS.slice(0,5).map(function(_,i){return 'w'+i;}),WORDS.slice(5,9).map(function(_,i){return 'w'+(i+5);}),WORDS.slice(9).map(function(_,i){return 'w'+(i+9);})]],
 ['一人ひとりの活動','fade',[WORDS.map(function(_,i){return 'w'+i;})]],
 ['ソロプレナー、多くないか？','zoom',[['solo2']]],
 ['4期生で世界を獲る','up',[['take']]],
 ['UNTAP','mask',[['tag']]],
 ['1 member','horizontal',[['ph-hina','name7','role7']]],
 ['8人の仲間','horizontal',range(8,function(i){return ['ph-'+WHO[i][0],'name'+i,'role'+i];})],
 ['事業内容と背景','down',[['la','ta','factory'],['lb','tb','server-cluster'],['chart']]],
 ['Mission / Vision / Purpose','up',[['l1','t1','n1'],['l2','t2','n2']]],
 ['私的目標','zoom',[['saving-money'],['d1','d0','unit']]],
 ['web site','fade',[['panel','qr']]],
 ['現状：仲間集まる','down',[['s-a']]],
 ['何する','up',[['s-b']]],
 ['ヒアリング','mask',[['conversation']]],
 ['何がしたい？','zoom',[['want2']]],
 ['アイデアを共に考える','horizontal',[['shared-goals'],['idea2']]],
 ['何が言いたい？','down',[['say2']]],
 ['これからも挑戦しようぜ','up',[['go2']]],
 ['そして共に刺激しあおう','horizontal',[['to2']]],
 ['4期生を成長させよう','zoom',[['grow2']]]
];
SLIDES.forEach(function(slide,i){var c=CHOREOGRAPHY[i];slide.title=c[0];slide.transition=c[1];slide.steps=c[2];});
/* New official unDraw illustration; confined to previously unused space. */
SLIDES[14].n.push({k:'office-collaboration',x:1190,y:120,w:560,h:400,type:'ill',src:'assets/office-collaboration.svg',o:1});
SLIDES[14].steps.push(['office-collaboration']);
/* Presenter revisions: keep a single light palette and a continuous story. */
SLIDES[1].n=[T('minna',112,100,150,'皆さん、、',126),ill('questions',1080,300,700,520),T('pj1',112,370,150,'プロジェクト',126),T('pj2',112,550,150,'何していますか？',112)];
SLIDES[1].title='皆さん、プロジェクト何していますか？';
SLIDES[1].steps=[['pj1'],['pj2']];
// No black dot entrance in the activity/solo scenes.
[4,5].forEach(function(i){SLIDES[i].n=SLIDES[i].n.filter(function(n){return n.type!=='dot';});});
SLIDES[4].steps=[];
// The orange field is one shared element: full bleed -> circle -> headline -> impact stamp.
SLIDES[5].bg=BG;
SLIDES[5].n=[{k:'impact-shape',x:0,y:0,w:1920,h:1080,type:'impact',c:ACC,r:0,o:1},C('solo-question',960,540,'ソロプレナー多くないか？',176)];
SLIDES[5].title='ソロプレナー多くないか？';SLIDES[5].steps=[];
SLIDES[6].n=[{k:'impact-shape',x:560,y:210,w:800,h:800,type:'impact',c:ACC,r:400,o:1},C('top',960,105,'4期生内一番の団体で',104),C('take',960,610,'世界を獲る',150,{c:'#FFFFFF'})];
SLIDES[6].title='4期生内一番の団体で、世界を獲る';SLIDES[6].transition='morph';SLIDES[6].steps=[['top'],['take']];SLIDES[6].impactStory=true;
// Exact canvas film from commit 8db4a7f replaces the older SVG letter entrance.
SLIDES[7].n=[{k:'logo-film',x:0,y:0,w:1920,h:1080,type:'film',o:1},T('tag',140,930,76,'Waste nothing. Power everything.',64,{cls:'gm',ls:-2})];
SLIDES[7].steps=[['tag']];SLIDES[7].logoFilm=true;
// All members are introduced together; the previous single-person page is omitted.
SLIDES[9].n=SLIDES[9].n.filter(function(n){return n.k!=='no'&&n.k!=='member'&&!n.k.startsWith('disc');});
SLIDES[9].n.push(T('team',100,90,110,'8 members',90,{cls:'g'}));
SLIDES[9].n.filter(function(n){return n.k==='team';}).forEach(function(n){n.x=100;n.y=450;n.fs=70;});
SLIDES[11].n.find(function(n){return n.k==='l0';}).html='Mission';
SLIDES[11].n.find(function(n){return n.k==='l1';}).html='Vision';
SLIDES[11].n.find(function(n){return n.k==='l2';}).html='Purpose';
SLIDES[11].missionSequence=true;
SLIDES[13].n=SLIDES[13].n.filter(function(n){return n.k!=='qr'&&n.k!=='panel';});
SLIDES[13].n.push(T('slack',1000,450,110,'スラックで流します',80));
SLIDES[13].steps=[['slack']];
SLIDES=SLIDES.filter(function(_,i){return i!==2&&i!==8;});
SLIDES.forEach(function(slide){slide.bg=BG;slide.n.forEach(function(n){if(n.c===DT)n.c=INK;if(n.c===D2)n.c=INK2;if(n.c===LIME)n.c=ACC;});});
/* Images resolve next to this script, both from the public entry and _src preview. */
if(typeof document!=='undefined'){
  var ASSET_BASE=document.currentScript.getAttribute('src').replace(/[^/]*$/, '')+'assets/';
  SLIDES.forEach(function(s){s.n.forEach(function(n){if(n.src)n.src=n.src.replace(/^assets\//,ASSET_BASE);});});
}
