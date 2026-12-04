const els=document.querySelectorAll('.div');
if('IntersectionObserver' in window){
  const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.6});
  els.forEach(e=>o.observe(e));
}else els.forEach(e=>e.classList.add('in'));
