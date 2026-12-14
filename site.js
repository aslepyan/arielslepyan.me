// Progressive enhancement for index.html. Without JavaScript every list is shown in
// full and the videos show their still posters.
(function () {
  // "Show all" buttons for the long lists.
  document.querySelectorAll('.toggle-button').forEach(function (button) {
    var rows = document.querySelectorAll('.' + button.dataset.target);
    if (!rows.length) return;
    var collapsed = 'Show all ' + button.dataset.label + ' (' + rows.length + ' more) ▾';
    button.textContent = collapsed;
    button.hidden = false;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') !== 'true';
      rows.forEach(function (row) { row.classList.toggle('open', open); });
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Show less ▴' : collapsed;
      if (open) rows.forEach(function (row) { row.querySelectorAll('video.loop').forEach(observe); });
    });
  });

  // Looping videos: load only when near the viewport, pause when scrolled away or the
  // tab is hidden, and never autoplay for visitors who prefer reduced motion.
  var videos = Array.prototype.slice.call(document.querySelectorAll('video.loop'));
  if (!videos.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var visible = new Set();

  // Videos carry preload="none", so nothing downloads until play() is first called.
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function wantsAutoplay(v) { return !reduce.matches && v.dataset.play !== 'hover'; }

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { visible.add(v); if (wantsAutoplay(v) && !document.hidden) play(v); }
      else { visible.delete(v); if (!v.paused) v.pause(); }
    });
  }, { rootMargin: '150px 0px' }) : null;

  function observe(v) { if (io) io.observe(v); }

  function applyMotionPreference() {
    videos.forEach(function (v) {
      // With reduced motion, keep the poster and offer native controls instead.
      v.controls = reduce.matches;
      if (reduce.matches && !v.paused) v.pause();
    });
  }

  videos.forEach(function (v) {
    observe(v);
    if (v.dataset.play === 'hover') {
      v.addEventListener('mouseenter', function () { if (!reduce.matches) play(v); });
      v.addEventListener('mouseleave', function () { v.pause(); });
    }
    // Clicking the controls of a video inside a link should not follow the link.
    v.addEventListener('click', function (e) { if (v.controls) e.preventDefault(); });
  });
  applyMotionPreference();
  if (reduce.addEventListener) reduce.addEventListener('change', function () {
    applyMotionPreference();
    if (!reduce.matches) visible.forEach(function (v) { if (wantsAutoplay(v)) play(v); });
  });

  document.addEventListener('visibilitychange', function () {
    visible.forEach(function (v) {
      if (document.hidden) v.pause();
      else if (wantsAutoplay(v)) play(v);
    });
  });
})();
