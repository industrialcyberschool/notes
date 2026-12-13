#!/usr/bin/env python3
"""Fail if amber is used as a text colour in the LaTeX sources.

Industrial Cyber School brand rule: amber_dk (`warning`, `otwarning`, `zone35`, raw `icsamberdk`)
is for graphics only (fills, rules, frames, icons) and never for text, and the
bright amber (`highlight`, raw `icsamber`) is unreadable as text on white. Text that the sources
mark as a warning uses `warningtext`.

Checked patterns (comments are ignored):
  1. text=<amber> and color=<amber> in any option list
  2. \\textcolor{<amber>}{...} unless the argument is only an icon (\\faIcon)
  3. \\color{<amber>}
  4. a TikZ node whose options name an amber colour (bare, e.g. \\node[otwarning],
     or through a style with a fixed amber colour),
     or a node on a path drawn in amber (\\draw[otwarning] ... node {label}),
     without an explicit text= colour, and with text in it
  5. a TikZ style that passes its argument to the text (bare #1, text=#1,
     color=#1) used with an amber argument, without a text= override, on a
     node or on a path that carries node labels (\\draw[flowline=highlight])

Usage: check-amber-text.py [files or directories ...]   (default: the repo)
Exit status 1 if anything is found.
"""
import re
import sys
from pathlib import Path

AMBER = r"(?:ot)?warning(?!text)(?:![\w!.]+)?|zone35(?:![\w!.]+)?|highlight(?:![\w!.]+)?|icsamber(?:dk)?(?:![\w!.]+)?"
AMBER_RE = re.compile(rf"^\s*(?:{AMBER})\s*$")


def strip_comments(src):
    return "\n".join(re.sub(r"(?<!\\)%.*", "", line) for line in src.split("\n"))


def split_top(s, sep=","):
    """Split an option list at top-level separators (ignoring {...} and [...])."""
    parts, depth, cur = [], 0, ""
    for ch in s:
        if ch in "{[":
            depth += 1
        elif ch in "}]":
            depth -= 1
        if ch == sep and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += ch
    parts.append(cur)
    return [p.strip() for p in parts]


def balanced(s, i, open_ch, close_ch):
    """Return (content, end_index) of the group starting at s[i] == open_ch."""
    depth = 0
    for j in range(i, len(s)):
        if s[j] == open_ch:
            depth += 1
        elif s[j] == close_ch:
            depth -= 1
            if depth == 0:
                return s[i + 1:j], j + 1
    return s[i + 1:], len(s)


def line_of(src, pos):
    return src.count("\n", 0, pos) + 1


def has_text(content):
    """True if a node body shows text (anything besides icons and spacing)."""
    c = re.sub(r"\\faIcon\*?\{[^}]*\}|\\hspace\*?\{[^}]*\}|\\(?:scriptsize|tiny|footnotesize|small|bfseries)|[{}\s~]", "", content)
    return c != ""


def collect_styles(src):
    """Styles that hand #1 to the text colour, and styles with a fixed amber colour."""
    text_styles, amber_styles = set(), set()
    for m in re.finditer(r"([A-Za-z][\w ]*)/\.style\s*=\s*\{", src):
        body, _ = balanced(src, m.end() - 1, "{", "}")
        opts = split_top(body)
        if any(o == "#1" or o.startswith("#1!") or re.match(r"(?:text|color)\s*=\s*#1", o) for o in opts):
            text_styles.add(m.group(1).strip())
        # a style with a fixed amber colour (e.g. an arrow style): only a problem
        # when a node or a node label on the path uses it without text=
        if any(AMBER_RE.match(o) for o in opts) and not any(o.startswith("text") and "=" in o for o in opts):
            amber_styles.add(m.group(1).strip())
    return text_styles, amber_styles


def check_file(path, base_styles=(frozenset(), frozenset())):
    src = strip_comments(path.read_text(encoding="utf-8"))
    hits = []

    def hit(pos, msg):
        hits.append(f"{path}:{line_of(src, pos)}: {msg}")

    # 1. text= / color= amber
    for m in re.finditer(rf"\b(?:text|color)\s*=\s*({AMBER})(?=\s*[,\]}}])", src):
        hit(m.start(), f"amber text colour '{m.group(0)}'")
    # 2. \textcolor{amber}{...} with text
    for m in re.finditer(rf"\\textcolor\{{({AMBER})\}}\s*\{{", src):
        body, _ = balanced(src, m.end() - 1, "{", "}")
        if has_text(body):
            hit(m.start(), f"\\textcolor{{{m.group(1)}}} on text")
    # 3. \color{amber}
    for m in re.finditer(rf"\\color\{{({AMBER})\}}", src):
        hit(m.start(), f"\\color{{{m.group(1)}}}")

    # Styles from the shared .sty files (posters inherit flownum, zonebox, ...)
    # plus the styles this file defines
    text_styles, amber_styles = collect_styles(src)
    text_styles |= base_styles[0]
    amber_styles |= base_styles[1]

    def is_amber(o):
        return bool(AMBER_RE.match(o)) or o in amber_styles

    # 4./5. TikZ statements
    for m in re.finditer(r"\\(node|draw|path|fill|filldraw)\b", src):
        end = src.find(";", m.end())
        stmt = src[m.end():end if end != -1 else len(src)]
        kind = m.group(1)
        path_opts = []
        if stmt.lstrip().startswith("["):
            k = stmt.index("[")
            o, _ = balanced(stmt, k, "[", "]")
            path_opts = split_top(o)
        def passes_amber(o):
            sm = re.match(rf"([A-Za-z][\w ]*)\s*=\s*({AMBER})$", o)
            return bool(sm) and sm.group(1).strip() in text_styles

        # a path drawn in amber, directly, through an amber style, or through a
        # style that takes an amber argument (\draw[flowline=highlight] ...)
        path_amber = any(is_amber(o) or passes_amber(o) for o in path_opts) and kind != "node"
        # nodes: the statement itself if \node, plus every "node[...]{...}" on a path
        nodes = []
        if kind == "node":
            rest = stmt
            k = rest.find("[")
            opts = []
            if k != -1 and rest[:k].strip() == "":
                o, after = balanced(rest, k, "[", "]")
                opts = split_top(o)
                rest = rest[after:]
            b = rest.find("{")
            content = balanced(rest, b, "{", "}")[0] if b != -1 else ""
            nodes.append((opts, content, False))
        for nm in re.finditer(r"\bnode\s*(\[)?", stmt):
            opts = []
            p = nm.end()
            if nm.group(1):
                o, p = balanced(stmt, nm.end() - 1, "[", "]")
                opts = split_top(o)
            q = stmt.find("{", p)
            content = balanced(stmt, q, "{", "}")[0] if q != -1 else ""
            nodes.append((opts, content, path_amber))
        for opts, content, inherits in nodes:
            if any(o.startswith("text") and "=" in o for o in opts) or not has_text(content):
                continue
            if any(is_amber(o) for o in opts):
                hit(m.start(), f"node in amber without text= ({content.strip()[:40]!r})")
            elif inherits:
                hit(m.start(), f"node label inherits the amber path colour ({content.strip()[:40]!r})")
            else:
                for o in opts:
                    if passes_amber(o):
                        hit(m.start(), f"style '{o.split('=')[0].strip()}' passes amber to text ({content.strip()[:40]!r})")
    return hits


def main(args):
    root = Path(__file__).resolve().parent.parent
    targets = [Path(a) for a in args] or [root]
    files = []
    for t in targets:
        if t.is_dir():
            files += sorted(p for p in t.rglob("*.tex") if "build" not in p.parts)
            files += sorted(p for p in t.rglob("*.sty") if "build" not in p.parts)
        else:
            files.append(t)
    base = [set(), set()]
    for sty in sorted((root / "templates").glob("*.sty")):
        t, a = collect_styles(strip_comments(sty.read_text(encoding="utf-8")))
        base[0] |= t
        base[1] |= a
    hits = [h for f in files for h in check_file(f, base)]
    for h in hits:
        print(h)
    print(f"check-amber-text: {len(hits)} amber-as-text finding(s) in {len(files)} file(s)")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
