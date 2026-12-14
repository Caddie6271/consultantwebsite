(function () {
  var sections = Array.prototype.slice.call(document.querySelectorAll('details.folio-section'));
  var expandAll = document.getElementById('folio-expand-all');
  var collapseAll = document.getElementById('folio-collapse-all');
  if (!sections.length || !expandAll || !collapseAll) return;

  function syncBulk() {
    var openCount = sections.filter(function (section) { return section.open; }).length;
    expandAll.disabled = openCount === sections.length;
    collapseAll.disabled = openCount === 0;
  }

  function setAll(open) {
    sections.forEach(function (section) { section.open = open; });
    syncBulk();
  }

  expandAll.addEventListener('click', function () { setAll(true); });
  collapseAll.addEventListener('click', function () { setAll(false); });
  sections.forEach(function (section) {
    section.addEventListener('toggle', syncBulk);
  });

  function openForHash() {
    var id = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    var section = target.closest('details.folio-section');
    if (!section) return;
    if (!section.open) section.open = true;
    window.requestAnimationFrame(function () {
      target.scrollIntoView({ block: 'start' });
    });
  }

  window.addEventListener('hashchange', openForHash);
  openForHash();
  syncBulk();
})();
