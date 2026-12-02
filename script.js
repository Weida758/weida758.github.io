// Mobile nav toggle + small page helpers
(function () {
  var nav = document.getElementById('nav');
  if (nav) {
    var toggle = nav.querySelector('.nav-toggle');
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    };
    if (toggle) {
      toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('open'));
      });
    }
    // Close the menu after picking a link
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // Clickable flow diagrams: each step opens its code panel, one at a time.
  // Without JS every panel simply stays visible.
  document.querySelectorAll('[data-flow]').forEach(function (flow) {
    var steps = Array.prototype.slice.call(flow.querySelectorAll('.flow-step[aria-controls]'));
    var panels = steps.map(function (s) { return document.getElementById(s.getAttribute('aria-controls')); });
    panels.forEach(function (p) { if (p) p.hidden = true; });

    steps.forEach(function (step, i) {
      step.addEventListener('click', function () {
        var wasOpen = step.getAttribute('aria-expanded') === 'true';
        steps.forEach(function (s, j) {
          s.setAttribute('aria-expanded', 'false');
          if (panels[j]) panels[j].hidden = true;
        });
        if (!wasOpen && panels[i]) {
          step.setAttribute('aria-expanded', 'true');
          panels[i].hidden = false;
          var r = panels[i].getBoundingClientRect();
          if (r.top > window.innerHeight - 80) panels[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  });

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
