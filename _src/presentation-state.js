/* Pure navigation state, shared by browser controls and Node tests. */
(function(root){
  function PresentationState(counts,render){this.counts=counts;this.render=render;this.index=-1;this.step=0;this.busy=false;this.version=0;}
  PresentationState.prototype.commit=function(index,step,kind){
    var self=this,version=++this.version;this.index=index;this.step=step;this.busy=true;
    var rendered;try{rendered=this.render({index:index,step:step,kind:kind});}catch(error){this.busy=false;throw error;}
    return Promise.resolve(rendered).finally(function(){if(self.version===version)self.busy=false;});
  };
  PresentationState.prototype.go=function(index){if(!Number.isInteger(index)||index<0||index>=this.counts.length)return false;return this.commit(index,0,'jump');};
  PresentationState.prototype.next=function(){
    if(this.busy||this.index<0)return false;
    if(this.step<this.counts[this.index])return this.commit(this.index,this.step+1,'step');
    if(this.index+1<this.counts.length)return this.commit(this.index+1,0,'forward');return false;
  };
  PresentationState.prototype.previous=function(){
    if(this.busy||this.index<0)return false;
    if(this.step>0)return this.commit(this.index,this.step-1,'step');
    if(this.index>0)return this.commit(this.index-1,this.counts[this.index-1],'backward');return false;
  };
  PresentationState.prototype.replay=function(){if(this.busy||this.index<0)return false;return this.commit(this.index,0,'replay');};
  if(typeof module==='object')module.exports=PresentationState;else root.PresentationState=PresentationState;
})(typeof window==='object'?window:this);
