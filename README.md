<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/readme-header-dark.png">
  <img alt="Industrial Cyber School" src=".github/assets/readme-header-light.png">
</picture>

# OT Security Notes

### Industrial Cyber School · short, vendor-neutral OT/ICS security documents

[![Build PDFs](https://github.com/industrialcyberschool/notes/actions/workflows/build-pdfs.yml/badge.svg)](https://github.com/industrialcyberschool/notes/actions/workflows/build-pdfs.yml)
[![Read online](https://img.shields.io/badge/read-industrialcyberschool.com%2Fnotes-15191E.svg)](https://industrialcyberschool.com/notes/)
[![License: CC BY-SA 4.0](https://img.shields.io/badge/License-CC%20BY--SA%204.0-5A6672.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![YouTube: launching soon](https://img.shields.io/badge/YouTube-launching%20soon-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@industrialcyberschool)

**[Read the documents at industrialcyberschool.com/notes](https://industrialcyberschool.com/notes/)**

No download or build required: every document and poster opens in the browser.

</div>

---

## About

OT Security Notes are part of **[Industrial Cyber School](https://industrialcyberschool.com/)** (hands-on OT security, from PLC to policy), a free OT security video course on [YouTube](https://www.youtube.com/@industrialcyberschool) (launching soon).
This repository contains the **LaTeX sources** of the notes; the PDFs are built by CI and published at
[industrialcyberschool.com/notes](https://industrialcyberschool.com/notes/).

The documents provide clear, vendor-neutral educational content on **Operational Technology (OT)** and **Industrial Control System (ICS)** security for security professionals, engineers and students. Topics range from foundational concepts like the Purdue Model to incident response and security assessments. The series references established standards including **IEC 62443** and **NIST SP 800-82**, and real-world case studies. Every document is **at most 10 pages** and comes with a **one-page poster** (cheat sheet).

| | |
|:---|:---|
| **Vendor-neutral** | Concepts and standards, not products |
| **Standards-based** | IEC 62443, NIST SP 800-82, NERC CIP, NIS2, CRA and more |
| **Case studies** | Stuxnet, TRITON, the attacks on Ukraine's grid |
| **Open licence** | Content CC BY-SA 4.0, code MIT (the Industrial Cyber School name and logo are excluded) |

---

## Document Categories

Documents are organized by category using a three-digit numbering scheme:

| Range | Category | Description |
|:------|:---------|:------------|
| **001-099** | Fundamentals | Core concepts, models, and OT basics |
| **100-199** | Standards & Compliance | IEC 62443, NIST 800-82, NERC CIP, etc. |
| **200-299** | Protocols & Technologies | Modbus, DNP3, OPC UA, EtherNet/IP, etc. |
| **300-399** | Architecture & Design | Network segmentation, DMZ design, secure remote access |
| **400-499** | Threats & Attacks | Attack vectors, case studies, threat landscape |
| **500-599** | Detection & Monitoring | OT IDS, network monitoring, anomaly detection |
| **600-699** | Incident Response | IR procedures, forensics, recovery |
| **700-799** | Assessments | Penetration testing, risk assessment, audits |
| **800-899** | Solutions & Tools | Firewalls, data diodes, practical implementations |

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/industrialcyberschool/notes.git
cd notes

# Build all documents
make all

# Or build in parallel for faster compilation
make parallel

# Create a new document
make new NAME=250-new-protocol
```

---

## Project Structure

```
notes/
├── 000-fundamentals/           # Core concepts, models
├── 100-standards/              # Standards & compliance
├── 200-protocols/              # Industrial protocols
├── 300-architecture/           # Network design
├── 400-threats/                # Threats & attacks
├── 500-monitoring/             # Detection & monitoring
├── 600-incident-response/      # IR procedures
├── 700-assessments/            # Security assessments
├── 800-solutions/              # Tools & implementations
├── templates/
│   ├── otsec-template.sty      # Shared LaTeX style (documents)
│   ├── otsec-poster.sty        # Poster / cheat sheet style
│   ├── fonts/                  # Barlow, IBM Plex Mono (SIL OFL 1.1, licences included)
│   ├── brand/                  # Industrial Cyber School logo and mark (PDF)
│   └── skeleton/               # Starting files used by `make new`
├── scripts/
│   ├── check-amber-text.py     # Brand rule: amber is never a text colour
│   ├── check-poster-fill.py    # Poster fill-percentage check
│   ├── generate-search-index.sh  # Full-text search index for the website
│   └── generate-index.sh       # GitHub Pages index page
├── pages/                      # Website files: PDF viewer, styles, fonts, logo, favicons,
│                               # vendored Fuse.js and PDF.js (no third-party requests)
├── .github/workflows/
│   └── build-pdfs.yml          # CI/CD pipeline
├── Makefile                    # Build system
└── README.md

# Each document folder contains:
category/XXX-topic-name/
├── document.tex                # Full document source (max. 10 pages)
├── poster.tex                  # One-page A4 cheat sheet
├── images/                     # Document-specific images
├── XXX-topic-name.pdf          # Generated document PDF
└── XXX-topic-name-poster.pdf   # Generated poster PDF
```

---

## Building Documents

### Prerequisites

- TeX Live with **LuaLaTeX** (the brand fonts are loaded with `fontspec`)
- Required packages: fontspec, tikz, tcolorbox, fontawesome5, fancyhdr, etc. On Debian/Ubuntu:
  `texlive-latex-extra texlive-fonts-extra texlive-fonts-recommended texlive-pictures texlive-latex-recommended texlive-luatex`
- The fonts (Barlow, IBM Plex Mono) ship in `templates/fonts/`; nothing to install

### Build Commands

```bash
# Build all documents (auto-detected)
make all

# Build all documents in parallel
make parallel

# Build a specific document
make 010-purdue-model

# Build with verbose output (for debugging)
make verbose-010-purdue-model

# Clean auxiliary files
make clean

# Clean everything including PDFs
make distclean

# Watch for changes and auto-rebuild
make watch

# List all available topics (auto-detected)
make list

# Build and open all PDFs
make view

# Posters (one-page cheat sheets)
make poster-010-purdue-model   # Build a single poster
make posters                   # Build all posters
make posters-parallel          # Build all posters in parallel

# Validation
make check-poster-fill         # Check posters are >= 85% filled
make check-missing-posters     # Find documents without poster.tex
make check-amber-text          # Brand rule: amber is never a text colour
```

### Creating a New Document

```bash
make new NAME=XXX-topic-name
```

This creates `document.tex` and `poster.tex` from `templates/skeleton/` with the required structure (introduction, summary, further reading, footer). New documents are automatically detected on the next build - no need to edit the Makefile.

---

## Template Features

The shared template (`templates/otsec-template.sty`) provides:

- Industrial Cyber School branding: HMI colour palette ("grey is normal, colour means something"), Barlow and IBM Plex Mono, logo on the title page and header
- Custom colored boxes: `infobox`, `warningbox`, `dangerbox`, `successbox`, `tipbox`, `definitionbox`, `conceptbox`
- Risk level badges: `\riskcritical`, `\riskhigh`, `\riskmedium`, `\risklow`
- Security level indicators: `\slone`, `\sltwo`, `\slthree`, `\slfour`
- Purdue zone indicators: `\zonezero`, `\zoneone`, `\zonetwo`, `\zonethree`, `\zonedmz`, `\zonefour`
- Code listings with dark theme
- FontAwesome icons

### Title Page

```latex
\maketitlepage
    {Document Title}
    {Subtitle description}
    {\otsecseries}
    {Document XXX \quad|\quad Month Year}
    {Contributor}
```

---

## Contributing

1. Create a new document using `make new NAME=XXX-topic-name`
   - Documents are automatically placed in the correct category folder based on their number
2. Add your content to the generated `document.tex` and `poster.tex` files
3. Build and verify with `make XXX-topic-name` and `make poster-XXX-topic-name`
4. Check the limits enforced by CI: documents max. 10 pages, posters exactly 1 page (and >= 85% filled)
5. Run `make list` to see all detected documents

---

## CI/CD

PDFs and posters are automatically built on every push to `main` using GitHub Actions. New documents are auto-detected. The build fails if a document or poster does not compile, a document exceeds 10 pages, or a poster is longer than 1 page.

### Accessing PDFs

- **Website**: latest PDFs at [industrialcyberschool.com/notes](https://industrialcyberschool.com/notes/) (GitHub Pages of this repository, under the organisation's custom domain)
- **Artifacts**: Download from the Actions tab (retained for 30 days)

### GitHub Pages

Settings → Pages → Source: "GitHub Actions". The site is served under the `industrialcyberschool.com` custom domain of the organisation's Pages site, so this repository needs no CNAME of its own.

---

## License

The content (documents and posters) is licensed under a [Creative Commons Attribution-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/); the code (Makefile, scripts, LaTeX styles, website code) under the MIT License (see [LICENSE](LICENSE)).
**The Industrial Cyber School name, logo and mark are not covered by that licence**: when you reuse the notes, credit "Industrial Cyber School", but do not use the logo or imply endorsement.
Bundled third-party files keep their own licences: Barlow and IBM Plex Mono (SIL Open Font License 1.1, `templates/fonts/`, `pages/assets/fonts/`), Fuse.js and PDF.js (Apache License 2.0, `pages/assets/vendor/`).
PDF.js is pinned at 3.11.174; it is affected by CVE-2024-4367, which the viewer avoids by disabling eval and only opening the site's own PDFs (see `pages/assets/vendor/pdfjs/VENDORED.txt`).

---

## How these notes are made

> Produced with AI. Release approved by the maintainer, Matthias Niedermaier. The notes are provided on a best-effort basis without any guarantee of correctness or completeness: verify critical information against the cited standards and official sources before you apply it in production environments. Sources: this repository. Found a mistake? Corrections for all Industrial Cyber School material are collected in one place: [industrialcyberschool.com/errata](https://industrialcyberschool.com/errata/).

---

## Support the course

The course is free. If it helps you, you can buy the author a coffee.

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-support-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/mniedermaier)

---

<div align="center">

**[Browse documents](https://industrialcyberschool.com/notes/)** · **[Request document](https://github.com/industrialcyberschool/notes/issues/new?template=new-document-request.yml)**

**Part of [Industrial Cyber School](https://industrialcyberschool.com/)** · made with AI, reviewed by a human OT security expert

[Lab](https://github.com/industrialcyberschool/labs) · [Portfolio template](https://github.com/industrialcyberschool/portfolio-template) · [OT Security Notes](https://github.com/industrialcyberschool/notes) · [Errata](https://github.com/industrialcyberschool/errata) · [Website](https://industrialcyberschool.com) · [YouTube (launching soon)](https://www.youtube.com/@industrialcyberschool)

</div>
