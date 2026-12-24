(function () {
  'use strict';

  // Horloge en direct — fuseau de Cotonou (Bénin)
  var clockEl = document.getElementById('clock');
  var dateEl = document.getElementById('date');
  var TZ = 'Africa/Porto-Novo';

  var timeFmt = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false, timeZone: TZ
  });
  var dateFmt = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ
  });

  function tick() {
    var now = new Date();
    if (clockEl) { clockEl.textContent = timeFmt.format(now); }
    if (dateEl) { dateEl.textContent = dateFmt.format(now); }
  }

  tick();
  setInterval(tick, 1000);

  // Menu mobile
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
  }
})();
