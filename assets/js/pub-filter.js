/* Search the full bibliography without leaving the homepage. */
(function () {
  var toolbar = document.getElementById('pub-toolbar');
  if (!toolbar) return;
  var items = Array.prototype.slice.call(document.querySelectorAll('#paper-results .pub-item'));
  var search = document.getElementById('pub-search');
  var count = document.getElementById('pub-count');
  var empty = document.getElementById('pub-empty');
  var more = document.getElementById('more-publications');
  var wasOpen = more.open;
  var searching = false;

  function updateCount() {
    var shown = items.filter(function (item) {
      return !item.hidden && (!more.contains(item) || more.open);
    }).length;
    count.textContent = shown + ' of ' + items.length + ' papers';
  }

  function apply() {
    var query = search.value.trim().toLowerCase();
    if (query && !searching) wasOpen = more.open;
    items.forEach(function (item) {
      item.hidden = !!query && (item.getAttribute('data-search') || '').indexOf(query) === -1;
    });
    var remaining = more.querySelectorAll('.pub-item:not([hidden])').length;
    more.hidden = !!query && remaining === 0;
    if (query) more.open = true;
    else if (searching) more.open = wasOpen;
    searching = !!query;
    // Keep matching results visible while searching; the native summary returns on clearing.
    more.querySelector('summary').hidden = searching;
    empty.hidden = items.some(function (item) { return !item.hidden; });
    updateCount();
  }

  search.addEventListener('input', apply);
  more.addEventListener('toggle', updateCount);
  window.addEventListener('hashchange', function () {
    if (document.getElementById(window.location.hash.slice(1)) && search.value) {
      search.value = '';
      apply();
    }
  });
  toolbar.hidden = false;
  apply();
})();
