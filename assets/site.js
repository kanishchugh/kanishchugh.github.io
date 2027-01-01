/* Kanish Chugh resume page: small progressive enhancements.
   1. Copy-email button with a visible status message.
   2. Open a note when the URL hash points at it.
   3. Print buttons.
   4. Count-up figures: the final number is in the HTML; this only animates
      from 0 up to it, once, when the figure scrolls into view, inside the
      width measured at its final value.
   5. Moving figures (the plan-gate pulse, the fleet schematic): they run only
      while on screen, and only when reduced motion has not been asked for.
   Everything else is plain HTML and CSS. */
(function () {
  'use strict';

  /* 1. Copy email */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(area);
    });
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (button) {
    var status = document.getElementById(button.getAttribute('aria-describedby'));
    var label = button.textContent;
    var timer;
    button.addEventListener('click', function () {
      var email = button.getAttribute('data-copy-email');
      copyText(email).then(function () {
        button.textContent = 'Copied';
        if (status) status.textContent = 'Email address copied to clipboard';
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          button.textContent = label;
          if (status) status.textContent = '';
        }, 2400);
      }).catch(function () {
        button.textContent = 'Copy failed';
        if (status) status.textContent = 'Could not copy. Select the address instead.';
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          button.textContent = label;
          if (status) status.textContent = '';
        }, 3200);
      });
    });
  });

  /* 2. Hash links into a note open it */
  function openFromHash() {
    var id = window.location.hash.slice(1);
    if (!id) return;
    var target = document.getElementById(decodeURIComponent(id));
    if (target && target.tagName === 'DETAILS' && !target.open) {
      target.open = true;
    }
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();

  /* 3. Print buttons */
  document.querySelectorAll('[data-action="print"]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
  });

  /* 4. Count-up figures */
  var figs = Array.prototype.slice.call(document.querySelectorAll('.fig[data-count]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var figsStopped = false;

  function figText(el, value) {
    var n = Math.round(value);
    if (el.getAttribute('data-fmt') === 'usd') {
      return '$' + n.toLocaleString('en-US');
    }
    return String(n);
  }

  function animateFig(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var finalText = el.dataset.final;
    var target = parseFloat(el.getAttribute('data-count'));
    if (!finalText || motionQuery.matches || !isFinite(target)) return;
    var dur = 650;
    var start = null;
    el.textContent = figText(el, 0);
    function frame(now) {
      if (figsStopped) { el.textContent = finalText; return; }
      if (start === null) start = now;
      var t = (now - start) / dur;
      if (t >= 1) { el.textContent = finalText; return; }
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = figText(el, target * eased);
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function finaliseFigs() {
    figsStopped = true;
    figs.forEach(function (el) {
      el.dataset.done = '1';
      if (el.dataset.final) el.textContent = el.dataset.final;
    });
  }

  if (figs.length) {
    figs.forEach(function (el) { el.dataset.final = el.textContent; });
    window.addEventListener('beforeprint', finaliseFigs);
    if (window.matchMedia) {
      var printQuery = window.matchMedia('print');
      if (printQuery && printQuery.addEventListener) {
        printQuery.addEventListener('change', function (event) { if (event.matches) finaliseFigs(); });
      }
    }
    var startFigs = function () {
      /* hold the width of each figure at its final value so counting never shifts the line */
      figs.forEach(function (el) { el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + 'px'; });
      if (motionQuery.matches || !('IntersectionObserver' in window)) return;
      var figIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            figIO.unobserve(entry.target);
            animateFig(entry.target);
          }
        });
      }, { threshold: 0.5 });
      figs.forEach(function (el) { figIO.observe(el); });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startFigs);
    } else {
      startFigs();
    }
  }

  /* 5. Moving figures: on screen only, never under reduced motion */
  var liveEls = Array.prototype.slice.call(document.querySelectorAll('[data-anim]'));
  if (liveEls.length && !motionQuery.matches && 'IntersectionObserver' in window) {
    var liveIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-live', entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    liveEls.forEach(function (el) { liveIO.observe(el); });
  }
})();
