(function () {
  // Deep links must reveal papers and CV entries inside native disclosures.
  function revealTarget() {
    var id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (e) { return; }
    var target = document.getElementById(id);
    if (!target) return;
    var opened = false;
    var parent = target.parentElement;
    while (parent) {
      if (parent.tagName === 'DETAILS' && !parent.open) { parent.open = true; opened = true; }
      parent = parent.parentElement;
    }
    if (opened) requestAnimationFrame(function () { target.scrollIntoView({ block: 'start', behavior: 'instant' }); });
  }
  window.addEventListener('hashchange', revealTarget);
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href*="#"]');
    if (link && link.hash && link.hash === window.location.hash) revealTarget();
  });
  if (window.location.hash) revealTarget();

  var links = Array.prototype.slice.call(document.querySelectorAll('.section-links a'));
  var sections = links.map(function (link) { return document.getElementById(link.hash.slice(1)); });
  var ticking = false;
  function updateNav() {
    var active = -1;
    sections.forEach(function (section, i) {
      if (section && section.getBoundingClientRect().top <= 150) active = i;
    });
    // Sections without a navigation link keep the preceding section active.
    links.forEach(function (link, i) {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateNav); }
  }, { passive: true });
  updateNav();
})();
