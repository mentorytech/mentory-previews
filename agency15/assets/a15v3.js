(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
// reveal
var rv=$$('.rv');
if(RM||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});rv.forEach(function(e){io.observe(e)})}
// hero conversation
var box=document.getElementById('msgs');
if(box){
 var st=$$('.step',box);
 if(RM){st.forEach(function(s){if(!s.querySelector('.typing'))s.classList.add('on')})}
 else{
  var i=0;
  var tick=function(){
   if(i>=st.length){setTimeout(function(){st.forEach(function(s){s.classList.remove('on')});i=0;tick()},5200);return}
   var s=st[i];
   if(i>0&&st[i-1].querySelector('.typing'))st[i-1].classList.remove('on');
   s.classList.add('on');
   while(box.scrollHeight>box.clientHeight+2){var f=st.filter(function(x){return x.classList.contains('on')})[0];if(!f||f===s)break;f.classList.remove('on')}
   var typ=!!s.querySelector('.typing');i++;
   setTimeout(tick,typ?1300:(i===1?1400:2100));
  };
  setTimeout(tick,500);
 }
}
// carousel
var trk=document.getElementById('trk'),dots=document.getElementById('dots');
if(trk){
 var n=trk.children.length,k=0,ds=[];
 for(var j=0;j<n;j++){var d=document.createElement('i');dots.appendChild(d);ds.push(d)}
 var go=function(x){k=x;trk.style.transform='translateX('+(-100*k)+'%)';ds.forEach(function(d,m){d.classList.toggle('on',m===k)})};
 go(0);
 if(!RM)setInterval(function(){if(!document.hidden)go((k+1)%n)},2600);
}
// videos play only in view
var vids=$$('video');
if(!RM&&'IntersectionObserver' in window){
 var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.15});
 vids.forEach(function(v){vio.observe(v)});
}
// sticky mobile CTA after hero, hidden at offer
var sk=document.querySelector('.sticky'),hero=document.querySelector('.hero'),off=document.getElementById('offer');
if(sk&&hero){
 var upd=function(){var h=hero.getBoundingClientRect().bottom<0;var o=off?off.getBoundingClientRect():null;var inO=o&&o.top<innerHeight&&o.bottom>0;sk.classList.toggle('on',h&&!inO)};
 addEventListener('scroll',upd,{passive:true});upd();
}
})();
