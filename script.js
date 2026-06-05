/* =========================================================
   灯 / TOMOSHIBI — interactions
   ========================================================= */

(function () {
  'use strict';

  var header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'メニューを開く');
  }
  function toggleMenu() {
    var open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  burger.addEventListener('click', toggleMenu);
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  var docEl = document.documentElement;
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));

  function checkReveals() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = reveals.length - 1; i >= 0; i--) {
      var el = reveals[i];
      if (el.getBoundingClientRect().top < vh * 0.92) {
        el.classList.add('in');
        reveals.splice(i, 1);
      }
    }
    if (reveals.length === 0) {
      window.removeEventListener('scroll', onCheck);
      window.removeEventListener('resize', onCheck);
    }
  }
  var ticking = false;
  function onCheck() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { checkReveals(); ticking = false; });
  }

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      docEl.classList.add('reveal-armed');
      [].slice.call(document.querySelectorAll('.hero .reveal')).forEach(function (el) {
        el.classList.add('in');
        var k = reveals.indexOf(el);
        if (k > -1) reveals.splice(k, 1);
      });
      requestAnimationFrame(checkReveals);
      window.addEventListener('scroll', onCheck, { passive: true });
      window.addEventListener('resize', onCheck);
    });
  });
})();
