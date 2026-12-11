/* Jean C. Magana — E-Portfolio interactions */
(function () {
  'use strict';

  var doc = document;
  var html = doc.documentElement;

  /* ---------- mobile navigation ---------- */
  var toggle = doc.querySelector('.nav__toggle');
  var links = doc.getElementById('menu');
  if (toggle && links) {
    var closeMenu = function () {
      toggle.setAttribute('aria-expanded', 'false');
      links.classList.remove('is-open');
      doc.body.style.overflow = '';
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      links.classList.toggle('is-open', open);
      doc.body.style.overflow = open ? 'hidden' : '';
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  /* ---------- fade-up on first view ---------- */
  var reveals = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- activity filters ---------- */
  var filters = doc.querySelectorAll('[data-filter]');
  var acts = doc.querySelectorAll('[data-cat]');
  if (filters.length && acts.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filters.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        acts.forEach(function (act) {
          var show = cat === 'all' || act.getAttribute('data-cat') === cat;
          act.hidden = !show;
          if (!show && act.tagName === 'DETAILS' && act.open) act.open = false;
        });
      });
    });
  }

  /* ---------- open the linked activity ---------- */
  function openHash() {
    if (!location.hash) return;
    var el = doc.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') {
      el.open = true;
      window.setTimeout(function () {
        el.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, 80);
    }
  }
  openHash();
  window.addEventListener('hashchange', openHash);

  /* ---------- lightbox ---------- */
  var dialog = doc.getElementById('lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    var img = dialog.querySelector('img');
    var counter = dialog.querySelector('.lightbox__count');
    var prev = dialog.querySelector('.lightbox__nav--prev');
    var next = dialog.querySelector('.lightbox__nav--next');
    var group = [];
    var index = 0;

    var render = function () {
      var item = group[index];
      if (!item) return;
      img.src = item.getAttribute('data-full');
      img.alt = item.getAttribute('data-alt') || '';
      if (counter) counter.textContent = (index + 1) + ' / ' + group.length;
      var multi = group.length > 1;
      if (prev) prev.hidden = !multi;
      if (next) next.hidden = !multi;
    };
    var step = function (dir) {
      index = (index + dir + group.length) % group.length;
      render();
    };

    doc.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-full]');
      if (!trigger) return;
      e.preventDefault();
      var name = trigger.getAttribute('data-gallery') || 'default';
      group = Array.prototype.slice.call(
        doc.querySelectorAll('[data-full][data-gallery="' + name + '"]')
      );
      index = Math.max(0, group.indexOf(trigger));
      render();
      dialog.showModal();
      doc.body.style.overflow = 'hidden';
    });

    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });
    dialog.querySelector('.lightbox__close').addEventListener('click', function () {
      dialog.close();
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      doc.body.style.overflow = '';
      img.src = '';
    });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------- lazily embed the presentation deck ---------- */
  doc.querySelectorAll('[data-pdf]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var holder = doc.getElementById(btn.getAttribute('data-pdf'));
      if (!holder) return;
      var frame = doc.createElement('iframe');
      frame.src = btn.getAttribute('data-src');
      frame.title = btn.getAttribute('data-title') || 'Document preview';
      frame.loading = 'lazy';
      holder.appendChild(frame);
      holder.hidden = false;
      btn.hidden = true;
      frame.focus();
    });
  });

  /* ---------- year ---------- */
  var year = doc.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
