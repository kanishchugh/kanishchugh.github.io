/* Kanish Chugh portfolio: small progressive enhancements.
   1. Copy-email button with a visible status message.
   2. Open a <details> note when the URL hash points at it.
   3. Open all notes for printing.
   4. Print button on the automation one-pager.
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

  /* 3. Printing: every note readable on paper */
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });

  /* 4. Print buttons */
  document.querySelectorAll('[data-action="print"]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
  });
})();
