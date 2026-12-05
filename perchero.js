/* PULSE · inclinación 3D de las prendas siguiendo el ratón */
(function(){
  var rail=document.querySelector('.perchero-rail');
  if(!rail||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  rail.querySelectorAll('.pch').forEach(function(el){
    var t=el.querySelector('.pch-tilt');
    el.addEventListener('pointermove',function(e){
      if(e.pointerType==='touch')return;
      var r=el.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      el.classList.add('live');
      t.style.setProperty('--ry',(x*40).toFixed(1)+'deg');
      t.style.setProperty('--rx',(-y*14).toFixed(1)+'deg');
    });
    el.addEventListener('pointerleave',function(){
      el.classList.remove('live');
      t.style.setProperty('--ry','0deg');t.style.setProperty('--rx','0deg');
    });
  });
})();
