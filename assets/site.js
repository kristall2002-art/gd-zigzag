(function(){
  var d=document,h=d.documentElement;
  var b=d.querySelector('.burger'),hd=d.querySelector('.hdr');
  if(b&&hd)b.addEventListener('click',function(){hd.classList.toggle('open')});
  var fs=parseFloat(localStorage.getItem('vfs')||'1');
  function setfs(v){fs=Math.max(1,Math.min(1.3,v));h.style.setProperty('--fs',fs);localStorage.setItem('vfs',fs)}
  setfs(fs);
  if(localStorage.getItem('vhc')==='1')h.setAttribute('data-hc','1');
  var ak=d.body&&d.body.getAttribute('data-altkind'),va=localStorage.getItem('valt');
  if(va==='1'||(va===null&&ak==='dark'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))h.setAttribute('data-alt','1');
  d.addEventListener('click',function(e){
    var t=e.target.closest('[data-a]');if(!t)return;
    var a=t.getAttribute('data-a');
    if(a==='plus')setfs(fs+.15);
    if(a==='minus')setfs(fs-.15);
    if(a==='hc'){var on=h.getAttribute('data-hc')==='1';if(on)h.removeAttribute('data-hc');else h.setAttribute('data-hc','1');localStorage.setItem('vhc',on?'0':'1')}
    if(a==='alt'){var o=h.getAttribute('data-alt')==='1';if(o)h.removeAttribute('data-alt');else h.setAttribute('data-alt','1');localStorage.setItem('valt',o?'0':'1')}
    if(a==='rec'){e.preventDefault();d.getElementById('rec').classList.add('on')}
    if(a==='close'){d.getElementById('rec').classList.remove('on')}
  });
  var m=d.getElementById('rec');if(m)m.addEventListener('click',function(e){if(e.target===m)m.classList.remove('on')});
  var q=d.getElementById('pq');
  if(q)q.addEventListener('input',function(){var v=q.value.toLowerCase();d.querySelectorAll('[data-row]').forEach(function(r){r.style.display=r.textContent.toLowerCase().indexOf(v)>=0?'':'none'})});
})();
(function(){   /* 19.12: название в шапке не рвётся посреди слова — шрифт меньше, пока самое длинное слово не влезет */
  var d=document;
  function fit(){d.querySelectorAll('.logo b').forEach(function(b){
    b.style.fontSize='';b.classList.remove('fitx');if(b.offsetParent===null)return;
    var s=parseFloat(getComputedStyle(b).fontSize);
    while(b.scrollWidth>b.clientWidth+1&&s>12){s-=.5;b.style.fontSize=s+'px'}
    if(b.scrollWidth>b.clientWidth+1)b.classList.add('fitx')})}
  fit();window.addEventListener('load',fit);window.addEventListener('resize',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);
})();
