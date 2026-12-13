// Industrial Cyber School - OT Security Notes: title and full-text search for the index page.
// No third-party requests: Fuse.js is served from this site (assets/vendor/fuse, Apache-2.0).
(function () {
  'use strict';
  var input = document.getElementById('search');
  var modeButtons = document.querySelectorAll('.mode button');
  var cats = document.getElementById('categories');
  var results = document.getElementById('results');
  var statusLine = document.getElementById('status-line');
  var toggle = document.getElementById('toggle-all');
  var mode = 'content';
  var fuse = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  fetch('search-index.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var pages = [];
      data.forEach(function (doc) {
        (doc.pages || []).forEach(function (p) {
          pages.push({ id: doc.id, num: doc.num, title: doc.title, category: doc.category,
                       page: p.page, totalPages: doc.totalPages, text: p.text });
        });
      });
      fuse = new Fuse(pages, { keys: ['text'], threshold: 0.3, ignoreLocation: true,
                               includeMatches: true, minMatchCharLength: 3 });
      if (input.value) run();
    })
    .catch(function () { statusLine.textContent = 'Full-text search is unavailable; title search still works.'; });

  modeButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.dataset.mode;
      modeButtons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      run();
    });
  });

  toggle.addEventListener('click', function () {
    var all = document.querySelectorAll('details.cat');
    var open = Array.prototype.some.call(all, function (d) { return !d.open; });
    all.forEach(function (d) { d.open = open; });
    toggle.textContent = open ? 'Collapse all' : 'Expand all';
  });

  input.addEventListener('input', run);

  function run() {
    var q = input.value.trim().toLowerCase();
    var docs = document.querySelectorAll('li.doc');
    var catList = document.querySelectorAll('details.cat');
    results.innerHTML = '';
    if (!q) {
      cats.hidden = false; results.hidden = true; statusLine.textContent = '';
      docs.forEach(function (li) { li.hidden = false; });
      catList.forEach(function (c) { c.hidden = false; });
      return;
    }
    if (mode === 'title') {
      cats.hidden = false; results.hidden = true;
      var n = 0;
      catList.forEach(function (c) {
        var any = false;
        c.querySelectorAll('li.doc').forEach(function (li) {
          var m = li.dataset.title.toLowerCase().indexOf(q) !== -1 || li.dataset.num.indexOf(q) !== -1;
          li.hidden = !m; if (m) { any = true; n++; }
        });
        c.hidden = !any; if (any) c.open = true;
      });
      statusLine.textContent = n ? n + ' document' + (n === 1 ? '' : 's') + ' match.' : 'No documents match.';
      return;
    }
    cats.hidden = true; results.hidden = false;
    if (!fuse) { statusLine.textContent = 'Loading the search index…'; return; }
    var hits = fuse.search(q, { limit: 20 });
    statusLine.textContent = hits.length ? 'Top ' + hits.length + ' matching pages.' : 'No content matches.';
    var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    hits.forEach(function (h) {
      var it = h.item, text = it.text, snippet = text.substring(0, 200);
      if (h.matches && h.matches[0]) {
        var i = h.matches[0].indices[0];
        var start = Math.max(0, i[0] - 50), end = Math.min(text.length, i[1] + 150);
        snippet = (start > 0 ? '…' : '') + text.substring(start, end) + (end < text.length ? '…' : '');
      }
      var a = document.createElement('a');
      a.className = 'result';
      a.href = 'viewer.html?file=' + encodeURIComponent(it.id + '.pdf') + '&page=' + it.page;
      a.innerHTML = '<div class="head"><span class="label">' + esc(it.num) + '</span><strong>' + esc(it.title) +
        '</strong><span class="label">Page ' + esc(it.page) + '/' + esc(it.totalPages) + ' · ' + esc(it.category) + '</span></div>' +
        '<div class="snippet">' + esc(snippet).replace(re, '<mark>$1</mark>') + '</div>';
      results.appendChild(a);
    });
  }
})();
