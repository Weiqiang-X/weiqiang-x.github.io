/* Observe real visibility, including clipping by the outer browser viewport. */
const embedded = location.search.includes('inline');
if(embedded)document.documentElement.classList.add('embedded');
function viewActivity(target,callback){
  let visible=false;
  // Wait for the illustration to enter view. Once it starts, allow scrolling
  // down to the controls without restarting a tall mobile figure.
  new IntersectionObserver(([entry])=>{
    const next=entry.intersectionRatio>=(visible ? .1 : .25);
    if(next===visible)return;
    visible=next;
    callback(visible&&!document.hidden,visible);
  },{threshold:[.1,.25]}).observe(target);
  document.addEventListener('visibilitychange',()=>callback(visible&&!document.hidden,false));
}
if(embedded)addEventListener('DOMContentLoaded',()=>{
  const figure=document.querySelector('.diffusion main,.heart .panel');
  const compact=document.body.classList.contains('heart')?920:736;
  const measure=()=>{
    const height=Math.ceil(figure.getBoundingClientRect().height);
    parent.postMessage({figureHeight:innerWidth<compact?height:0},'*');
  };
  new ResizeObserver(measure).observe(figure);
  addEventListener('resize',measure);
  document.fonts.ready.then(measure);
});
