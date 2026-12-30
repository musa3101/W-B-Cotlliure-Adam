(function () {
  // 1. Pestañas Safari / Google + Navegación móvil de pasos (1 / 3)
  var tabs = document.querySelectorAll('[data-os-tab]');
  var ios = document.getElementById('steps-ios');
  var android = document.getElementById('steps-android');
  var prevBtn = document.getElementById('app-step-prev');
  var nextBtn = document.getElementById('app-step-next');
  var currentStepEl = document.getElementById('app-step-current');

  function getActiveGrid() {
    return ios && !ios.hidden ? ios : android;
  }

  function updateNav() {
    var grid = getActiveGrid();
    if (!grid || !currentStepEl || !prevBtn || !nextBtn) return;
    var w = grid.clientWidth || 1;
    var idx = Math.round(grid.scrollLeft / w);
    idx = Math.max(0, Math.min(2, idx));
    currentStepEl.textContent = String(idx + 1);
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === 2;
  }

  [ios, android].forEach(function (grid) {
    if (!grid) return;
    grid.addEventListener('scroll', updateNav, { passive: true });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      var grid = getActiveGrid();
      if (!grid) return;
      grid.scrollBy({ left: -grid.clientWidth, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      var grid = getActiveGrid();
      if (!grid) return;
      grid.scrollBy({ left: grid.clientWidth, behavior: 'smooth' });
    });
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var os = btn.getAttribute('data-os-tab');
      tabs.forEach(function (t) {
        var active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (ios && android) {
        ios.hidden = os !== 'ios';
        android.hidden = os !== 'android';
        var activeGrid = getActiveGrid();
        if (activeGrid) activeGrid.scrollLeft = 0;
        updateNav();
      }
    });
  });

  updateNav();

  // 2. Cinta marquesina intermedia con boost al scroll (cinta.js adaptado)
  var ribbon = document.getElementById('ca-ribbon-section');
  var track = ribbon ? ribbon.querySelector('.ca-ribbon-track') : null;
  var firstGroup = track ? track.querySelector('.ca-ribbon-group') : null;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (ribbon && track && firstGroup && !reducedMotion) {
    var groupWidth = 0;

    function ensureCopies() {
      groupWidth = firstGroup.getBoundingClientRect().width;
      if (!groupWidth) return;
      var needed = Math.ceil((window.innerWidth * 2) / groupWidth) + 1;
      var current = track.querySelectorAll('.ca-ribbon-group').length;
      for (var i = current; i < needed; i++) {
        var clone = firstGroup.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      }
    }

    var x = 0;
    var scrollBoost = 0;
    var lastScrollY = window.scrollY;
    var lastTime = performance.now();
    var isVisible = true;
    var isHovered = false;
    var rafId = null;
    var baseSpeedPxPerSec = 58;

    window.addEventListener(
      'scroll',
      function () {
        var dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        scrollBoost = Math.max(-220, Math.min(220, scrollBoost + dy * 1.1));
      },
      { passive: true }
    );

    ribbon.addEventListener('mouseenter', function () {
      isHovered = true;
    });
    ribbon.addEventListener('mouseleave', function () {
      isHovered = false;
    });
    window.addEventListener('resize', ensureCopies, { passive: true });

    function tick(now) {
      var dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!groupWidth) ensureCopies();

      scrollBoost *= Math.pow(0.08, dt);
      var speed = (isHovered ? baseSpeedPxPerSec * 0.25 : baseSpeedPxPerSec) + scrollBoost;

      if (groupWidth > 0) {
        x -= speed * dt;
        if (x <= -groupWidth) x += groupWidth;
        if (x > 0) x -= groupWidth;
        track.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
      }

      if (isVisible) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    ensureCopies();
    rafId = requestAnimationFrame(tick);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          isVisible = entries[0] ? entries[0].isIntersecting : true;
          if (isVisible && rafId === null) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(tick);
          }
        },
        { rootMargin: '80px 0px' }
      );
      io.observe(ribbon);
    }
  }

  // 3. Reveal suave del visual del bloque CTA
  var showcase = document.querySelector('.app-cta-showcase');
  if (showcase) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      showcase.classList.add('is-revealed');
    } else {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              showcase.classList.add('is-revealed');
              obs.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );
      obs.observe(showcase);
    }
  }
})();
