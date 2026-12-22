/* Блок «Фото»: нажали на снимок — он во весь экран; стрелки, свайп, Esc. Большая копия — тот же файл без -s. */
(function () {
  'use strict';
  var imgs = [].slice.call(document.querySelectorAll('.gal img, .photos img')); if (!imgs.length) return;
  var box = document.createElement('div'); box.className = 'lbx'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Фото');
  box.innerHTML = '<button class="lx" aria-label="Закрыть">×</button><button class="lp" aria-label="Назад">‹</button><img alt=""><button class="ln" aria-label="Дальше">›</button><span class="lc"></span>';
  document.body.appendChild(box);
  var big = box.querySelector('img'), cnt = box.querySelector('.lc'), i = 0, x0 = null;
  function show(k) { i = (k + imgs.length) % imgs.length; big.src = imgs[i].src.replace('-s.webp', '.webp'); big.alt = imgs[i].alt; cnt.textContent = (i + 1) + ' / ' + imgs.length; }
  function open(k) { show(k); box.classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
  function close() { box.classList.remove('on'); document.documentElement.style.overflow = ''; }
  imgs.forEach(function (im, k) { im.style.cursor = 'zoom-in'; im.addEventListener('click', function () { open(k); }); });
  box.querySelector('.lx').onclick = close; box.querySelector('.lp').onclick = function () { show(i - 1); }; box.querySelector('.ln').onclick = function () { show(i + 1); };
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (!box.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) show(i + (d < 0 ? 1 : -1)); x0 = null; });
  var st = document.createElement('style');
  st.textContent = '.lbx{position:fixed;inset:0;z-index:200;background:rgba(10,12,16,.92);display:none;align-items:center;justify-content:center}.lbx.on{display:flex}'
    + '.lbx img{max-width:94vw;max-height:86vh;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5)}'
    + '.lbx button{position:absolute;background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:999px;width:48px;height:48px;font-size:30px;line-height:1;cursor:pointer}'
    + '.lbx .lx{top:16px;right:16px}.lbx .lp{left:14px;top:50%;transform:translateY(-50%)}.lbx .ln{right:14px;top:50%;transform:translateY(-50%)}'
    + '.lbx .lc{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);color:#ddd;font-size:14px}';
  document.head.appendChild(st);
})();
