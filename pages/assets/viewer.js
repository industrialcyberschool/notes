// Industrial Cyber School - OT Security Notes: in-browser PDF viewer.
// PDF.js 3.11.174 (Mozilla, Apache-2.0) is served from this site: no third-party requests.
(function () {
  'use strict';
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/vendor/pdfjs/pdf.worker.min.js';
  var $ = function (id) { return document.getElementById(id); };
  var container = $('pdfContainer');
  var pdfDoc = null, scale = 1.5, currentPage = 1;

  var params = new URLSearchParams(window.location.search);
  var file = params.get('file') || '';
  var startPage = parseInt(params.get('page'), 10) || 1;

  // Only the notes' own PDFs (e.g. 010-purdue-model.pdf, 010-purdue-model-poster.pdf)
  if (!/^[0-9]{3}-[a-z0-9-]+\.pdf$/.test(file)) {
    showError('No document selected', 'Pick a document from the list of notes.');
    return;
  }
  init(file, startPage);

  function prettyName(f) {
    var poster = /-poster\.pdf$/.test(f);
    var base = f.replace(/(-poster)?\.pdf$/, '');
    var name = base.split('-').slice(1).join(' ').replace(/\b\w/g, function (l) { return l.toUpperCase(); });
    return base.split('-')[0] + ' · ' + name + (poster ? ' (poster)' : '');
  }

  async function init(url, start) {
    var name = prettyName(url);
    $('docTitle').textContent = name;
    document.title = name + ' · OT Security Notes · Industrial Cyber School';
    $('downloadBtn').href = url;
    try {
      pdfDoc = await pdfjsLib.getDocument({ url: url, isEvalSupported: false }).promise;
      $('totalPages').textContent = pdfDoc.numPages;
      $('pageInput').max = pdfDoc.numPages;
      $('loadingState').remove();
      currentPage = Math.max(1, Math.min(start, pdfDoc.numPages));
      await fitScale();
      for (var i = 1; i <= pdfDoc.numPages; i++) await renderPage(i);
      setupControls();
      if (currentPage > 1) setTimeout(function () { scrollToPage(currentPage); }, 100);
    } catch (err) {
      showError('The document could not be loaded', String(err && err.message || err));
    }
  }

  async function fitScale() {
    var page = await pdfDoc.getPage(1);
    var vp = page.getViewport({ scale: 1 });
    var pad = window.innerWidth <= 480 ? 20 : 48;
    scale = Math.min((container.clientWidth - pad) / vp.width, (container.clientHeight - pad) / vp.height);
    scale = Math.max(0.5, Math.min(scale, 3));
    $('zoomLevel').textContent = Math.round(scale * 100) + '%';
  }

  async function renderPage(n) {
    var page = await pdfDoc.getPage(n);
    var vp = page.getViewport({ scale: scale });
    var wrap = document.createElement('div');
    wrap.className = 'page-wrapper';
    wrap.id = 'page-' + n;
    wrap.style.width = vp.width + 'px';
    wrap.style.height = vp.height + 'px';
    var canvas = document.createElement('canvas');
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(vp.width * ratio);
    canvas.height = Math.floor(vp.height * ratio);
    canvas.style.width = Math.floor(vp.width) + 'px';
    canvas.style.height = Math.floor(vp.height) + 'px';
    canvas.setAttribute('aria-label', 'Page ' + n);
    wrap.appendChild(canvas);
    container.appendChild(wrap);
    await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp,
                        transform: ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : null }).promise;
  }

  async function rerender() {
    container.querySelectorAll('.page-wrapper').forEach(function (el) { el.remove(); });
    for (var i = 1; i <= pdfDoc.numPages; i++) await renderPage(i);
  }

  async function zoom(f) {
    scale = Math.max(0.5, Math.min(scale * f, 4));
    $('zoomLevel').textContent = Math.round(scale * 100) + '%';
    await rerender();
  }

  async function fit() { await fitScale(); await rerender(); }

  function go(n) {
    if (n < 1 || n > pdfDoc.numPages) return;
    currentPage = n;
    scrollToPage(n);
  }

  function setupControls() {
    $('zoomIn').addEventListener('click', function () { zoom(1.25); });
    $('zoomOut').addEventListener('click', function () { zoom(1 / 1.25); });
    $('fitPage').addEventListener('click', fit);
    $('prevPage').addEventListener('click', function () { go(currentPage - 1); });
    $('nextPage').addEventListener('click', function () { go(currentPage + 1); });
    $('pageInput').addEventListener('change', function (e) { go(parseInt(e.target.value, 10)); });
    document.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT') return;
      var k = e.key, map = { ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': 1 };
      if (k in map) { e.preventDefault(); go(currentPage + map[k]); }
      else if (k === '+' || k === '=') { e.preventDefault(); zoom(1.25); }
      else if (k === '-') { e.preventDefault(); zoom(1 / 1.25); }
      else if (k === 'f' || k === 'F') { e.preventDefault(); fit(); }
      else if (k === 'Home') { e.preventDefault(); go(1); }
      else if (k === 'End') { e.preventDefault(); go(pdfDoc.numPages); }
    });
    container.addEventListener('scroll', function () {
      var pages = container.querySelectorAll('.page-wrapper'), top = container.scrollTop + 100;
      for (var i = 0; i < pages.length; i++) {
        if (pages[i].offsetTop + pages[i].offsetHeight > top) {
          currentPage = i + 1; $('pageInput').value = currentPage; break;
        }
      }
    }, { passive: true });
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 250); });
  }

  function scrollToPage(n) {
    var el = $('page-' + n);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    $('pageInput').value = n;
  }

  function showError(title, msg) {
    container.textContent = '';
    var box = document.createElement('div');
    box.className = 'viewer-msg';
    var t = document.createElement('strong'); t.textContent = title;
    var m = document.createElement('div'); m.textContent = msg;
    var a = document.createElement('a'); a.className = 'btn'; a.href = './'; a.textContent = 'All notes';
    a.style.marginTop = '16px';
    box.append(t, m, a);
    container.appendChild(box);
  }
})();
