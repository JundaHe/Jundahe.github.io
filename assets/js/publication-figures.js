/* Progressive enhancement: image links still work without dialog support. */
(function () {
  var dialog = document.getElementById('figure-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var image = document.getElementById('figure-dialog-image');
  var trigger = null;
  document.querySelectorAll('.pub-preview').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      trigger = link;
      document.getElementById('figure-dialog-title').textContent = link.getAttribute('data-figure-title');
      document.getElementById('figure-dialog-caption').textContent = link.getAttribute('data-figure-caption');
      document.getElementById('figure-dialog-source').href = link.getAttribute('data-figure-source');
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      dialog.showModal();
      document.documentElement.classList.add('figure-open');
    });
  });
  dialog.querySelector('button').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) {
    if (event.target !== dialog) return;
    var rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('figure-open');
    if (trigger) trigger.focus({ preventScroll: true });
    image.removeAttribute('src');
  });
})();
