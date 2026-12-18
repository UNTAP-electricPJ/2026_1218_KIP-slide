/* A presentation without visible controls. Space advances; Shift+Space returns. */
(function(){
  var state,status=document.getElementById('status');
  function index(){var m=/^#(\d+)$/.exec(location.hash);return m?Math.min(SLIDES.length-1,Math.max(0,Number(m[1])-1)):0;}
  DECK.ready.then(function(){
    state=new PresentationState(SLIDES.map(function(s){return s.steps.length;}),function(change){
      var page=change.kind!=='step',duration=page?DECK.render(change.index,change.kind==='jump'||change.kind==='replay'):240;
      duration=Math.max(duration,DECK.step(change.step,!page)||0);
      status.textContent=(change.index+1)+' / '+SLIDES.length+' · '+SLIDES[change.index].title+' · 表示 '+change.step+' / '+SLIDES[change.index].steps.length;
      document.title='UNTAP — '+(change.index+1)+' / '+SLIDES.length+' · '+SLIDES[change.index].title;
      var hash='#'+(change.index+1);if(location.hash!==hash)history.replaceState(null,'',hash);
      return new Promise(function(resolve){setTimeout(resolve,MOTION.reduced()?20:duration+20);});
    });
    document.documentElement.classList.add('ready');window.PRESENTATION=state;state.go(index());
  });
  function fullscreen(){try{var d=document,p=d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen&&d.documentElement.requestFullscreen();if(p&&p.catch)p.catch(function(){status.textContent='全画面表示は利用できません';});}catch(e){status.textContent='全画面表示は利用できません';}}
  addEventListener('keydown',function(ev){
    if(!state||ev.metaKey||ev.ctrlKey||ev.altKey||ev.repeat)return;
    var k=ev.key;
    if(k===' '&&ev.shiftKey)state.previous();
    else if([' ','ArrowRight','ArrowDown','PageDown','Enter'].includes(k))state.next();
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k))state.previous();
    else if(k==='Home')state.go(0);else if(k==='End')state.go(SLIDES.length-1);
    else if(k.toLowerCase()==='r')state.replay();else if(k.toLowerCase()==='f')fullscreen();else return;
    ev.preventDefault();
  });
  var touch;
  document.getElementById('presentation').addEventListener('pointerdown',function(e){if(e.pointerType==='touch')touch={x:e.clientX,y:e.clientY};});
  document.getElementById('presentation').addEventListener('pointerup',function(e){if(!touch||!state)return;var dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))state[dx<0?'next':'previous']();});
  document.getElementById('presentation').addEventListener('pointercancel',function(){touch=null;});
  addEventListener('hashchange',function(){if(state)state.go(index());});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',function(){DECK.finish();});
})();
