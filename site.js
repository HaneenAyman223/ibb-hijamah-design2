// Menu, herb filters, review carousel, form feedback, scroll reveal. No dependencies.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var chips = document.querySelectorAll('.chip[data-filter]');
  var items = document.querySelectorAll('.product[data-cat]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      items.forEach(function (p) { p.hidden = !(f === 'all' || p.getAttribute('data-cat') === f); });
    });
  });

  var rail = document.querySelector('.rail');
  if (rail) {
    document.querySelectorAll('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        var step = rail.firstElementChild ? rail.firstElementChild.getBoundingClientRect().width + 16 : 380;
        rail.scrollBy({ left: b.getAttribute('data-rail') === 'next' ? step : -step, behavior: 'smooth' });
      });
    });
    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var step = rail.firstElementChild.getBoundingClientRect().width + 16;
        rail.scrollBy({ left: e.key === 'ArrowRight' ? step : -step, behavior: 'smooth' });
      }
    });
  }

  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.note');
      if (note) note.textContent = 'Thank you. Your message is ready to send once this form is connected to the site mailer.';
    });
  });

  // Scroll reveal
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var sel = '.tile,.panel,.quote,.value,.product,.post,.person,.head,.split>*,.filters,.marquee';
  var els = Array.prototype.slice.call(document.querySelectorAll(sel));
  els.forEach(function (el) {
    var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--d', (Math.min(sib, 5) * 0.08).toFixed(2) + 's');
    el.classList.add('rv');
  });
  function show(el) {
    el.classList.add('in');
    setTimeout(function () { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 1500);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
  setTimeout(function () { els.forEach(function (el) { if (el.classList.contains('rv') && !el.classList.contains('in')) show(el); }); }, 6000);
})();
