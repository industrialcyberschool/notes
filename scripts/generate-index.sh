#!/bin/bash
# Generate index.html for the Industrial Cyber School OT Security Notes site
# (https://industrialcyberschool.com/notes/, GitHub Pages of industrialcyberschool/notes).
# Run from the repository root. Expects the built PDFs, thumbnails/,
# search-index.json and the contents of pages/ in ./public (as assembled by the
# deploy job) and writes ./public/index.html.
#
# The page follows the Industrial Cyber School brand (colours, fonts, header and
# footer of the main site) and makes no third-party requests: fonts, scripts and
# the PDF viewer are served from this site.
set -e
[ -d public ] || { echo "error: ./public not found (run from repo root)" >&2; exit 1; }

PDF_COUNT=$(ls public/*.pdf 2>/dev/null | grep -v '\-poster\.pdf$' | wc -l)
POSTER_COUNT=$(ls public/*-poster.pdf 2>/dev/null | wc -l)
UPDATED=$(date -u +'%Y-%m-%d %H:%M UTC')
SITE="https://industrialcyberschool.com"
REPO="https://github.com/industrialcyberschool/notes"
OUT=public/index.html

html_escape() { sed 's/&/\&amp;/g; s/</\&lt;/g; s/>/\&gt;/g; s/"/\&quot;/g'; }

cat > "$OUT" << HTMLEOF
<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; font-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>OT Security Notes · Industrial Cyber School</title>
<meta name="description" content="Free, vendor-neutral OT/ICS security notes: short PDF documents and one-page posters on fundamentals, standards, protocols, architecture, threats, detection and response. CC BY-SA 4.0.">
<link rel="canonical" href="${SITE}/notes/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Industrial Cyber School"><meta property="og:locale" content="en_GB">
<meta property="og:url" content="${SITE}/notes/">
<meta property="og:title" content="OT Security Notes · Industrial Cyber School">
<meta property="og:description" content="Free, vendor-neutral OT/ICS security notes: short PDFs and one-page posters. CC BY-SA 4.0.">
<meta property="og:image" content="${SITE}/assets/social-preview.png">
<meta name="color-scheme" content="dark"><meta name="theme-color" content="#15191E">
<link rel="icon" href="favicon.ico" sizes="32x32"><link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="assets/fonts/Barlow-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/BarlowCondensed-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/notes.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a href="/" aria-label="Industrial Cyber School home"><img src="assets/logo-horizontal-dark.svg" alt="Industrial Cyber School" width="182" height="52"></a>
<nav aria-label="Main"><a href="/#paths">Paths</a><a href="/notes/" aria-current="page">Notes</a><a href="/how-it-is-made/">How it's made</a><a href="https://www.youtube.com/@industrialcyberschool">YouTube</a><a href="https://github.com/industrialcyberschool">GitHub</a></nav></div></header>
<main id="main">
<section class="hero"><div class="wrap">
<div class="label">Free · ${PDF_COUNT} documents · ${POSTER_COUNT} posters · CC BY-SA 4.0</div>
<h1>OT security <span class="amber">notes</span></h1>
<p class="lead">Short, vendor-neutral PDFs on industrial control system security: fundamentals, standards, protocols, architecture,
threats, detection, incident response and assessments. Each document is at most 10 pages long and comes with a one-page poster.</p>
<div class="btns"><a class="btn primary" href="ot-security-notes-all.zip" download>Download all (ZIP)</a><a class="btn" href="${REPO}">Source on GitHub</a></div>
</div></section>
<div class="wrap">
<div class="search" role="search">
<label class="vh" for="search">Search the notes</label>
<input type="search" id="search" placeholder="Search the notes, e.g. Modbus function code" autocomplete="off">
<div class="mode" role="group" aria-label="Search in"><button type="button" data-mode="content" aria-pressed="true">Full text</button><button type="button" data-mode="title" aria-pressed="false">Titles</button></div>
<button type="button" class="btn small" id="toggle-all">Expand all</button>
</div>
<p id="status-line" class="muted" role="status" aria-live="polite"></p>
<div class="results" id="results" hidden></div>
<div id="categories">
HTMLEOF

# Categories (document number ranges)
RANGES=("001-099" "100-199" "200-299" "300-399" "400-499" "500-599" "600-699" "700-799" "800-899")
NAMES=("Fundamentals" "Standards &amp; compliance" "Protocols &amp; technologies" "Architecture &amp; design" "Threats &amp; attacks" "Detection &amp; monitoring" "Incident response" "Assessments" "Solutions &amp; tools")

for i in "${!RANGES[@]}"; do
  range=${RANGES[$i]}
  start=$((10#${range%-*}))
  end=$((10#${range#*-}))
  pdfs=$(ls public/*.pdf 2>/dev/null | xargs -I {} basename {} .pdf | grep -E "^[0-9]{3}-" | grep -v '\-poster$' | while read -r name; do
    num=$((10#${name%%-*}))
    if [ "$num" -ge "$start" ] && [ "$num" -le "$end" ]; then echo "$name"; fi
  done | sort)
  [ -n "$pdfs" ] || continue
  count=$(echo "$pdfs" | wc -l)
  plural=s; [ "$count" -eq 1 ] && plural=
  {
    echo "<details class=\"cat\"><summary><h3>${NAMES[$i]}</h3><span class=\"muted\">${count} document${plural}</span><span class=\"label\">${range}</span></summary>"
    echo "<ul class=\"docs\">"
  } >> "$OUT"
  echo "$pdfs" | while read -r pdf_name; do
    doc_num=${pdf_name%%-*}
    tex_file=$(find . -path "./[0-9]*-*/${pdf_name}/document.tex" -type f 2>/dev/null | head -1)
    if [ -n "$tex_file" ]; then
      # Title: first argument after \maketitlepage, LaTeX escapes removed
      title=$(grep -A1 '\\maketitlepage' "$tex_file" | tail -1 | sed 's/.*{\(.*\)}.*/\1/' | \
        sed 's/\\&/\&/g; s/\\_/_/g; s/\\%/%/g; s/\\#/#/g; s/\\\$/$/g; s/--/–/g' | html_escape)
    else
      title=$(echo "${pdf_name#*-}" | sed 's/-/ /g' | sed 's/\b\(.\)/\u\1/g' | html_escape)
    fi
    {
      echo "<li class=\"doc\" data-title=\"$title\" data-num=\"$doc_num\">"
      echo "<img src=\"thumbnails/${pdf_name}.png\" alt=\"\" loading=\"lazy\" width=\"56\" height=\"79\">"
      echo "<div class=\"info\"><div class=\"num\">DOCUMENT ${doc_num}</div><div class=\"title\">$title</div></div>"
      echo "<div class=\"actions\"><a class=\"btn small\" href=\"viewer.html?file=${pdf_name}.pdf\">Read</a><a class=\"btn small\" href=\"${pdf_name}.pdf\" download>PDF</a>"
      if [ -f "public/${pdf_name}-poster.pdf" ]; then
        echo "<a class=\"btn small\" href=\"viewer.html?file=${pdf_name}-poster.pdf\">Poster</a>"
      fi
      echo "</div></li>"
    } >> "$OUT"
  done
  echo "</ul></details>" >> "$OUT"
done

cat >> "$OUT" << HTMLEOF
</div>
<div class="note"><strong>How these notes are made.</strong> Produced with AI (Claude). Release approved by the maintainer, Matthias Niedermaier.
They are provided on a best-effort basis: verify critical information against the cited standards and sources before you rely on it.
Sources: <a href="${REPO}">${REPO#https://}</a>. Found a mistake? See and report it on the <a href="/errata/">errata page</a>, the one place for corrections to all Industrial Cyber School material. Missing a topic? <a href="${REPO}/issues/new?template=new-document-request.yml">Request a document</a>.</div>
<p class="muted">Last updated: ${UPDATED}</p>
</div>
</main>
<footer><div class="wrap"><div>Content <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · The name and logo are not covered by that licence.<br>
Fonts: Barlow (<a href="assets/fonts/OFL-Barlow.txt">OFL</a>), IBM Plex Mono (<a href="assets/fonts/OFL-IBMPlexMono.txt">OFL</a>) · Search: Fuse.js (<a href="assets/vendor/fuse/LICENSE">Apache-2.0</a>) · Viewer: PDF.js (<a href="assets/vendor/pdfjs/LICENSE">Apache-2.0</a>).<br>
Isolated lab, for education and defence. Only test systems you own or are authorised to test.</div>
<div><a href="/errata/">Errata</a> · <a href="${REPO}">Source</a> · <a href="mailto:hello@industrialcyberschool.com">Contact</a> · <a href="/legal/">Legal notice (Impressum)</a> · <a href="/privacy/">Privacy</a></div></div></footer>
<script src="assets/vendor/fuse/fuse.min.js"></script>
<script src="assets/index.js"></script>
</body>
</html>
HTMLEOF

echo "index written: $OUT ($PDF_COUNT documents, $POSTER_COUNT posters)"
