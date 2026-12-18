/* Shared animation lifecycle. CSS owns timing and easing; JS owns cancellation. */
(function(root){
  var animations=[], cleanups=[];
  function duration(kind){return reduced()?0:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--transition-'+kind))||550;}
  var media=matchMedia('(prefers-reduced-motion: reduce)');
  function reduced(){return matchMedia("(max-width:899px)").matches||media.matches||/[?&]still(?:[=&]|$)/.test(location.search)||document.documentElement.classList.contains('still');}
  function run(el,frames,options){
    if(reduced()||!el.animate)return null;
    var a=el.animate(frames,Object.assign({duration:550,easing:getComputedStyle(document.documentElement).getPropertyValue('--e-flow').trim(),fill:'both'},options));
    animations.push(a);return a;
  }
  function settle(){
    animations.forEach(function(a){a.cancel();});animations=[];
    cleanups.splice(0).forEach(function(c){clearTimeout(c.id);c.fn();});
  }
  function after(ms,fn){var c={fn:fn};c.id=setTimeout(function(){cleanups=cleanups.filter(function(x){return x!==c;});fn();},ms);cleanups.push(c);}
  function frames(n,transform,kind,enter,dir){
    var base={transform:transform,opacity:n.o,clipPath:'inset(0%)'};
    var edge={transform:transform,opacity:0,clipPath:'inset(0%)'};
    if(kind==='up'||kind==='down'){
      var sign=(kind==='up'?1:-1)*dir*(enter?1:-1);
      edge.transform=transform+' translateY('+sign*1200+'px)';edge.opacity=n.o;
    } else if(kind==='zoom') edge.transform=transform+' scale('+(enter?1.12:.9)+')';
    else if(kind==='mask') edge.clipPath=dir>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)';
    return enter?[edge,base]:[base,edge];
  }
  root.MOTION={run:run,settle:settle,after:after,frames:frames,reduced:reduced,duration:duration};
})(window);
