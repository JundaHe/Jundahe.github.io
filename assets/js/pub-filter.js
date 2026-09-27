/* Publications page filters: authorship group + venue type + free-text search.
   Progressive enhancement: the toolbar stays hidden if this script never runs. */
(function () {
  var toolbar = document.getElementById('pub-toolbar');
  if (!toolbar) { return; }

  var items = Array.prototype.slice.call(document.querySelectorAll('.pub-group .pub-item'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.pub-group'));
  var chips = Array.prototype.slice.call(toolbar.querySelectorAll('.chip'));
  var search = document.getElementById('pub-search');
  var count = document.getElementById('pub-count');
  var empty = document.getElementById('pub-empty');
  var state = { category: 'all', type: null, q: '' };

  function apply() {
    var shown = 0;
    items.forEach(function (li) {
      var ok = (state.category === 'all' || li.getAttribute('data-category') === state.category) &&
               (!state.type || li.getAttribute('data-type') === state.type) &&
               (!state.q || (li.getAttribute('data-search') || '').indexOf(state.q) !== -1);
      li.hidden = !ok;
      if (ok) { shown += 1; }
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector('.pub-item:not([hidden])');
    });
    count.textContent = shown + ' of ' + items.length + ' papers';
    empty.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-filter');
      var value = chip.getAttribute('data-value');
      if (key === 'type') {
        state.type = (state.type === value) ? null : value;
      } else {
        state.category = value;
      }
      chips.forEach(function (c) {
        var k = c.getAttribute('data-filter');
        var v = c.getAttribute('data-value');
        var active = (k === 'type') ? (state.type === v) : (state.category === v);
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      apply();
    });
  });

  search.addEventListener('input', function () {
    state.q = search.value.trim().toLowerCase();
    apply();
  });

  toolbar.hidden = false;
  apply();
})();
