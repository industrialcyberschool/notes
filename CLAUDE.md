# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
**Industrial Cyber School · OT Security Notes**: a collection of LaTeX documents covering Operational Technology (OT) and Industrial Control System (ICS) security topics. Documents use a shared template for consistent styling.

- Repository: https://github.com/industrialcyberschool/notes
- Published at: https://industrialcyberschool.com/notes/ (GitHub Pages of this repo, under the Industrial Cyber School org domain)
- Brand: Industrial Cyber School. Colours, fonts and logo follow the Industrial Cyber School brand guide; the template maps them onto the colour names the documents use. In running text always write the full name "Industrial Cyber School" (never "ICS School" or "ICS" for the school).
- Licence: content CC BY-SA 4.0; the Industrial Cyber School name and logo are excluded.

## Document Numbering Scheme
Documents are organized by category using three-digit numbers:

| Range | Category | Description |
|-------|----------|-------------|
| 001-099 | Fundamentals | Core concepts, models, OT basics |
| 100-199 | Standards & Compliance | IEC 62443, NIST, regional regulations |
| 200-299 | Protocols & Technologies | Modbus, DNP3, OPC UA, EtherNet/IP |
| 300-399 | Architecture & Design | Network segmentation, DMZ, remote access |
| 400-499 | Threats & Attacks | Attack vectors, case studies |
| 500-599 | Detection & Monitoring | IDS, network monitoring, SIEM |
| 600-699 | Incident Response | IR procedures, forensics |
| 700-799 | Assessments | Pentesting, risk assessment, audits |
| 800-899 | Solutions & Tools | Practical implementations |

## Current Documents

Documents are auto-detected by the Makefile. Run `make list` to see all available documents.

**000-fundamentals/** (10 documents)
- `001-it-vs-ot` - IT vs OT
- `010-purdue-model` - The Purdue Model
- `020-plc-basics` - PLC Basics
- `030-hmi-scada-basics` - HMI and SCADA Basics
- `040-safety-systems` - Safety Instrumented Systems
- `050-ot-terminology` - OT Terminology
- `060-ot-lifecycle` - OT System Lifecycle
- `070-industrial-networks` - Industrial Networks
- `075-historian-systems` - Historian Systems
- `080-rtu-basics` - RTU Basics

**100-standards/** (7 documents)
- `100-standards-overview` - Global OT Security Standards Overview
- `110-iec-62443-intro` - Introduction to IEC 62443
- `111-nist-800-82` - NIST SP 800-82
- `120-iec-62443-sl-mapping` - IEC 62443 Security Level Mapping
- `130-nerc-cip` - NERC CIP Standards
- `140-nis2-directive` - EU NIS2 Directive
- `145-cyber-resilience-act` - EU Cyber Resilience Act

**200-protocols/** (8 documents)
- `200-modbus` - Modbus Protocol
- `201-opc-ua` - OPC UA
- `202-dnp3` - DNP3 Protocol
- `203-ethernet-ip` - EtherNet/IP
- `204-profinet` - PROFINET
- `205-bacnet` - BACnet
- `206-iec-61850` - IEC 61850
- `207-s7comm` - S7comm Protocol

**300-architecture/** (10 documents)
- `300-network-segmentation` - OT Network Segmentation
- `301-secure-remote-access` - Secure Remote Access
- `302-dmz-design` - Industrial DMZ Design
- `303-zone-conduit-model` - Zone and Conduit Model
- `304-data-diodes` - Data Diodes
- `305-wireless-in-ot` - Wireless in OT Environments
- `306-ot-cloud-connectivity` - OT Cloud Connectivity
- `307-industrial-firewalls` - Industrial Firewalls
- `308-zero-trust-ot` - Zero Trust for OT
- `309-purdue-model-limitations` - Purdue Model Limitations

**400-threats/** (11 documents)
- `400-ot-incidents-overview` - OT Security Incidents Overview
- `410-stuxnet` - Stuxnet
- `411-ukraine-power-grid` - Ukraine Power Grid Attacks
- `412-triton-trisis` - TRITON/TRISIS
- `413-industroyer` - Industroyer/CrashOverride
- `414-colonial-pipeline` - Colonial Pipeline Attack
- `415-oldsmar` - Oldsmar Water Treatment Attack
- `420-ot-attack-vectors` - OT Attack Vectors
- `421-cyber-kill-chain` - ICS Cyber Kill Chain
- `422-supply-chain-attacks` - OT Supply Chain Attacks
- `423-ransomware-ot` - Ransomware in OT Environments

**500-monitoring/** (6 documents)
- `500-ot-monitoring` - OT Network Monitoring
- `510-asset-discovery` - OT Asset Discovery
- `520-ids-ips-ot` - Intrusion Detection for OT
- `530-siem-for-ot` - SIEM for OT Environments
- `540-anomaly-detection` - Anomaly Detection in OT
- `560-ot-soc-design` - OT Security Operations Center

**600-incident-response/** (5 documents)
- `600-ot-incident-response` - OT Incident Response
- `610-ot-forensics` - OT Forensics
- `620-containment-strategies` - Containment Strategies
- `630-recovery-procedures` - Recovery Procedures
- `650-tabletop-exercises` - OT Tabletop Exercises

**700-assessments/** (6 documents)
- `700-ot-risk-assessment` - OT Risk Assessment
- `710-ot-pentesting` - OT Penetration Testing
- `720-vulnerability-management` - OT Vulnerability Management
- `730-security-audits` - OT Security Audits
- `740-security-maturity` - OT Security Maturity Models
- `750-security-testbeds` - Industrial Security Testbeds

**800-solutions/** (12 documents)
- `810-application-whitelisting` - Application Whitelisting & System Lockdown
- `820-network-access-control` - Network Access Control
- `830-endpoint-protection` - Endpoint Protection
- `835-epp-edr` - Endpoint Protection Platforms
- `840-secure-media-handling` - Secure Media Handling
- `841-it-ot-file-transfer` - IT/OT File Transfer
- `850-backup-recovery` - Backup and Recovery
- `860-patch-management` - Patch Management
- `870-encryption-in-ot` - Encryption in OT Environments
- `880-privileged-access` - Privileged Access Management
- `890-device-management` - Device Management in OT
- `895-security-awareness` - Security Awareness Training for OT

## Project Structure
```
notes/
├── 000-fundamentals/         # Category folders contain documents
│   ├── 001-it-vs-ot/
│   │   ├── document.tex
│   │   ├── poster.tex        # Required: 1-page cheat sheet
│   │   ├── images/
│   │   ├── 001-it-vs-ot.pdf
│   │   └── 001-it-vs-ot-poster.pdf
│   └── ...
├── 100-standards/
├── 200-protocols/
├── 300-architecture/
├── 400-threats/
├── 500-monitoring/
├── 600-incident-response/
├── 700-assessments/
├── 800-solutions/
├── templates/
│   ├── otsec-template.sty    # Shared LaTeX style - ALL docs use this
│   ├── otsec-poster.sty      # Poster template - loads otsec-template.sty
│   ├── fonts/                # Barlow + IBM Plex Mono (SIL OFL 1.1, licences included)
│   ├── brand/                # Industrial Cyber School logo + small mark (PDF, from the brand SVGs)
│   └── skeleton/             # document.tex / poster.tex used by `make new`
├── scripts/
│   ├── check-poster-fill.py  # Poster fill check (CI + make check-poster-fill)
│   ├── generate-search-index.sh  # Website full-text search index
│   └── generate-index.sh     # Website index.html (called by CI deploy job)
├── pages/                    # Website files copied to the site root by CI
│   ├── viewer.html           # PDF viewer (PDF.js, served from the site)
│   ├── favicon.*, apple-touch-icon.png
│   └── assets/               # notes.css, index.js, viewer.js, logo, woff2 fonts,
│                             # vendor/ (Fuse.js, PDF.js; Apache-2.0, licences included)
├── .github/workflows/
│   └── build-pdfs.yml        # GitHub Actions CI/CD
├── Makefile                  # Build system
├── README.md                 # User documentation
└── CLAUDE.md                 # This file
```

## Template Usage (otsec-template.sty)

### Required Packages for TikZ Figures
When using TikZ figures with `[H]` placement, add at the document preamble:
```latex
\usepackage{float}
```

### Title Page Command
```latex
\maketitlepage
    {Document Title}
    {Subtitle description}
    {\otsecseries}
    {Document XXX \quad|\quad January 2026}
    {Matthias Niedermaier}
```

**Note:** Use "Matthias Niedermaier" as the contributor for consistency.

### Available Boxes
- `\begin{infobox}` - Blue info box (use in Introduction)
- `\begin{warningbox}` - Amber warning box (risks, cautions)
- `\begin{dangerbox}` - Red critical/danger box (critical warnings)
- `\begin{successbox}` - Teal key point box (recommendations)
- `\begin{tipbox}` - Grey tip box (helpful hints)
- `\begin{definitionbox}{Title}` - Definition with custom title (use in Summary)
- `\begin{conceptbox}{Title}` - Concept explanation box
- `\begin{quotebox}` - Gray quote box

### Badges and Indicators
- Risk levels: `\riskcritical`, `\riskhigh`, `\riskmedium`, `\risklow`
- Security levels (IEC 62443): `\slone`, `\sltwo`, `\slthree`, `\slfour`
- Purdue zones: `\zonezero`, `\zoneone`, `\zonetwo`, `\zonethree`, `\zonedmz`, `\zonefour`

### Icons (FontAwesome5)
Use `\faIcon{icon-name}` for icons. Pre-defined shortcuts:
- `\iconShield`, `\iconWarning`, `\iconInfo`, `\iconNetwork`
- `\iconBook`, `\iconLock`, `\iconSuccess`, `\iconDanger`, `\iconTip`

## Poster Template (otsec-poster.sty)

Every document MUST have a one-page A4 portrait poster/cheat sheet alongside its main multi-page PDF. Posters are manually curated with only key highlights.

### Poster Rules
- **MUST be exactly 1 page** -- CI enforces this; posters exceeding 1 page will fail the build
- **MUST be at least 85% filled** -- CI checks content fill percentage; underfilled posters will warn
- A4 portrait format with compact margins
- Spacious layout with only the most important content
- Use 2 columns (default) or 3 columns for content-dense topics
- Build frequently with `make poster-XXX` and check page count stays at 1
- Run `make check-poster-fill` to verify fill percentage locally
- If content overflows, trim the least essential sections first

### Critical Technical Constraints
- Do NOT use `\begin{figure}[H]` floats inside `multicols` -- use `\begin{center}` instead
- Do NOT use tcolorbox environments (`infobox`, `warningbox`, etc.) from the main template -- they break inside `multicols`. Use the poster-specific box commands below
- Do NOT use `\footnotesize`, `\scriptsize`, or other font size overrides in poster content -- the template sets `\small` globally for consistent sizing. Only exception: `\scriptsize` for TikZ annotation labels (e.g., byte sizes below diagram fields)
- Do NOT wrap tables in `\footnotesize` -- they inherit the global `\small` size automatically

### Poster Document Structure
```latex
\documentclass[9pt,a4paper]{extarticle}
\usepackage{otsec-poster}
\usepackage{float}

% Define colors for TikZ (only needed if poster has TikZ figures)
\colorlet{otprimary}{primary}
\colorlet{otaccent}{accent}
\colorlet{otsuccess}{success}
\colorlet{otwarning}{warning}
\colorlet{otdanger}{danger}
\colorlet{otinfo}{info}

\begin{document}

\makepostertitle
    {Document Title}
    {Subtitle}
    {Poster XXX}
    {Matthias Niedermaier}

\begin{multicols}{2}

\section{Overview}
Your content here.

\end{multicols}

\end{document}
```

### Poster Title Command
```latex
\makepostertitle{Title}{Subtitle}{Document Number}{Contributor}
```
Creates the header bar with shield icon, title centered, and document number badge. The contributor name appears in the footer.

### Poster Box Commands
Compact boxes with colored left accent bars, designed for multicol compatibility. These are **commands** (not environments) -- use `\posterinfo{content}`, NOT `\begin{posterinfo}`:
- `\posterinfo{content}` -- Blue info box
- `\posterwarning{content}` -- Yellow/amber warning box
- `\posterdanger{content}` -- Red critical box
- `\postersuccess{content}` -- Green key point box
- `\postertip{content}` -- Cyan tip box
- `\posterdefinition{Title}{content}` -- Definition box with custom title

Content can include itemize/enumerate lists, bold text, etc.:
```latex
\posterdanger{
\textbf{No built-in security:}
\begin{itemize}
    \item No authentication -- any client can connect
    \item No encryption -- all data in plaintext
\end{itemize}
}
```

### Poster Table Styling
Tables in posters do not need explicit font size commands. Use the standard table pattern without `\small` or `\footnotesize`:
```latex
\begin{center}
\rowcolors{2}{lightgray}{white}
\begin{tabular}{p{2cm}p{2cm}p{3cm}}
\rowcolor{primary}
\textcolor{white}{\bfseries Col 1} & \textcolor{white}{\bfseries Col 2} & \textcolor{white}{\bfseries Col 3} \\
\midrule
Data & Data & Data \\
\end{tabular}
\end{center}
```

### Poster Font Size Hierarchy
The template manages font sizes automatically. Do not override them in poster content.
- **9pt** (`\normalsize`): Section headings only
- **8pt** (`\small`): All content -- body text, lists, tables, boxes (set globally by template)
- **6pt** (`\scriptsize`): TikZ annotation labels and footer chrome only

### File Structure Per Document
```
200-protocols/200-modbus/
├── document.tex              # Full document (unchanged)
├── poster.tex            # Manually curated poster
├── images/               # Shared images
├── 200-modbus.pdf        # From document.tex
└── 200-modbus-poster.pdf # From poster.tex
```

## TikZ Graphics Guidelines

### Color Aliases
Always define these color aliases at the start of documents with TikZ graphics:
```latex
% Define colors for TikZ
\colorlet{otprimary}{primary}
\colorlet{otaccent}{accent}
\colorlet{otsuccess}{success}
\colorlet{otwarning}{warning}
\colorlet{otdanger}{danger}
\colorlet{otinfo}{info}
```

### Reserved Style Names - AVOID
Do NOT use these names for TikZ styles (they conflict with built-in TikZ keys):
- `step` - Use `stepbox` instead
- `node` - Use `nodebox` instead
- `path` - Use `pathbox` instead

### Common TikZ Patterns
**Box style:**
```latex
box/.style={rectangle, draw, thick, rounded corners=3pt, minimum width=2.5cm,
            minimum height=1cm, align=center, font=\small}
```

**Arrow style:**
```latex
arrow/.style={->, thick, >=stealth}
```

**Numbered step list:**
```latex
stepbox/.style={rectangle, draw, thick, fill=otaccent!15, minimum width=8cm,
                minimum height=0.7cm, rounded corners=3pt, font=\small},
num/.style={circle, fill=otprimary, text=white, font=\small\bfseries, minimum size=0.6cm}
```

### Figure Placement
Use `[H]` for precise placement (requires `\usepackage{float}`):
```latex
\begin{figure}[H]
\centering
\begin{tikzpicture}[...]
...
\end{tikzpicture}
\caption{Description}
\end{figure}
```

## Table Styling

### Standard Table Format
```latex
\begin{table}[H]
\centering
\small
\rowcolors{2}{lightgray}{white}
\begin{tabular}{p{4cm}p{9cm}}
\rowcolor{primary}
\textcolor{white}{\bfseries Column 1} & \textcolor{white}{\bfseries Column 2} \\
\midrule
Row 1 data & Description \\
Row 2 data & Description \\
\end{tabular}
\caption{Table caption}
\end{table}
```

## Build Commands
```bash
make all                    # Build all documents (auto-detected)
make parallel               # Build in parallel
make list                   # List all auto-detected documents by category
make XXX-topic-name         # Build specific document (e.g., make 200-modbus)
make verbose-XXX-topic-name # Build with full output (debugging)
make clean                  # Remove build artifacts
make distclean              # Remove all generated files including PDFs
make new NAME=XXX-topic     # Create new document (auto-placed in category)

# Poster commands
make poster-XXX-topic       # Build poster for specific topic (e.g., make poster-200-modbus)
make posters                # Build all posters
make posters-parallel       # Build all posters in parallel

# Validation commands
make check-poster-fill      # Check poster content fill >= 85%
make check-missing-posters  # Find documents without poster.tex
```

**Note:** When creating a new document with `make new`, it is automatically placed in the correct category folder based on its number prefix (e.g., `203-topic` goes into `200-protocols/`). `document.tex` and `poster.tex` are generated from `templates/skeleton/` (number and current month filled in), already containing the required structure.

## Style Guidelines

### Content Rules
- Do NOT reference specific vendor solutions/products
- Do NOT include training programs or certifications (this includes Further Reading links to commercial courses)
- Do NOT reference other documents in the series (e.g., "See Document 410") - each document must be standalone to avoid maintenance complexity
- Do NOT exceed 10 pages per document - keep content focused and concise
- DO include standards, government resources, and books in Further Reading
- Use `\url{}` for links (xurl package handles line breaks)

### URL Accessibility Requirements
All URLs in the Further Reading sections must be verified as accessible before inclusion:
- **Verify before adding:** Check that URLs return HTTP 200 status
- **Use official sources:** Prefer official organization URLs over third-party mirrors
- **Avoid deep links:** Use stable top-level pages when possible (e.g., `/standards/` instead of `/standards/page/123`)
- **Periodic review:** URLs should be checked periodically as websites restructure
- **Common working URLs:**
  - NIST publications: `https://csrc.nist.gov/pubs/sp/...`
  - IEC standards: `https://webstore.iec.ch/publication/...`
  - ISA standards: `https://www.isa.org/standards-and-publications/isa-standards/...`
  - CISA resources: `https://www.cisa.gov/topics/...` or `https://www.cisa.gov/resources-tools/...`
  - SANS ICS: `https://www.sans.org/cybersecurity-focus-areas/industrial-control-systems-security`
  - NERC CIP: `https://www.nerc.com/standards/reliability-standards/cip`
  - Modbus: `https://www.modbus.org/modbus-specifications`

### Further Reading Section Structure
```latex
\section{Further Reading}

\subsection*{Standards and Guidelines}
\begin{itemize}
    \item \textbf{Standard Name} -- Description\\
          \url{https://...}
\end{itemize}

\subsection*{Resources}
...

\subsection*{Books}
\begin{itemize}
    \item Author -- \textit{Book Title} (Publisher)
\end{itemize}
```

### Document Structure
Each document should have:
1. Title page with contributors
2. Table of contents followed by `\newpage`
3. Introduction section with `infobox`
4. Main content sections with figures and tables
5. Summary section with `definitionbox` titled "Key Takeaways"
6. Further Reading section
7. Footer: `\textit{\otsecpartof}` (renders "Part of Industrial Cyber School · OT Security Notes · industrialcyberschool.com/notes")
8. A companion `poster.tex` cheat sheet (see Poster Template section)

### Summary Section Template
```latex
\section{Summary}

\begin{definitionbox}{Key Takeaways}
\begin{itemize}
    \item \textbf{Point 1:} Description
    \item \textbf{Point 2:} Description
    ...
\end{itemize}
\end{definitionbox}
```

### Footer Template
```latex
\vfill
\begin{center}
\textit{\otsecpartof}
\end{center}
```

## Design Notes

### Build engine and fonts
Documents compile with **LuaLaTeX** (`TEX = lualatex` in the Makefile) because the brand fonts are not in TeX Live: Barlow (text) and IBM Plex Mono (code, numbers, labels) are vendored in `templates/fonts/` and loaded with `fontspec`. The Makefile puts `templates/`, `templates/brand/` and `templates/fonts/` on the search paths. Do not add `fontenc`/`inputenc`, and do not switch back to pdfLaTeX.

### Series identity macros (otsec-template.sty)
- `\otsecseries` = "Industrial Cyber School · OT Security Notes" (title page series line)
- `\otsecpartof` = closing line of every document
- `\otsecaishort` / `\otsecailong` = AI disclosure, adapted from the channel's canonical copy (the title page shows `\otsecailong`, the poster footer `\otsecaishort`; do not remove them)
- `\otsecurl`, `\otsecrepo`, `\otsecerrata` = site, repository (sources) and errata addresses; corrections go to the one Industrial Cyber School errata page (industrialcyberschool.com/errata), not to this repository's issues
- `pdfauthor` is "Industrial Cyber School"; `pdftitle` is the document's own `pdftitle` or the `\maketitlepage` / `\makepostertitle` title, always followed by " - OT Security Notes".

### Title page
Graphite background with the brand's grid, the horizontal Industrial Cyber School lockup top left, the site address top right, a Plex Mono "OT SECURITY NOTES" label above the title, and the licence note at the bottom. No other artwork (no shields or "hacker" imagery).

### Colours
Only the Industrial Cyber School palette ("grey is normal, colour means something"). The template defines the brand tokens as `icsgraphite`, `icsslate`, `icsline`, `icsgrid`, `icssteel`, `icsmuted`, `icspanel`, `icspaper`, `icsamber`, `icsamberdk`, `icsred`, `icsreddk`, `icsteal`, `icstealdk`, `icstealbg`, `icsblue`, `icsbluedk`, and maps the semantic names documents use onto them (on white paper the `_dk` variants carry colour):
- `primary` graphite `#15191E` (title page, header, headings); `secondary` slate `#262D35`
- `accent` muted `#5A6672` (neutral structure: rules, diagram lines); `highlight` amber `#FFB000` (the one thing to look at)
- `success` teal_dk `#0E7568` (detect / defend / OK); `danger` red_dk `#B3262B` (attack / critical)
- `warning` amber_dk `#A86F00` (graphics; avoid it for small text, 3.9:1 on white); `info` blue_dk `#2F64B5` (standards, governance, links)
- Never use raw xcolor names (`red`, `blue`, `orange`, `gray`, ...) in documents; use the semantic names above.

### Zone Colors (Purdue Model)
OT levels are a grey ramp, labelled in every diagram; the DMZ is the boundary that matters; enterprise IT is blue:
- Zone 0: graphite `#15191E` · Zone 1: slate `#262D35` · Zone 2: line `#333C46` · Zone 3: muted `#5A6672`
- Zone 3.5/DMZ: amber_dk `#A86F00`
- Zone 4/5: blue_dk `#2F64B5`

## GitHub Actions
- Builds PDFs and posters on push to main; fails if any document/poster does not build, a document exceeds 10 pages, or a poster exceeds 1 page (poster fill < 85% only warns)
- Uploads as artifacts (30 day retention)
- Deploys to GitHub Pages (https://industrialcyberschool.com/notes/): copies `pages/` to the site root and generates `index.html` with `scripts/generate-index.sh`. The site follows the main site's brand, header and footer (legal notice and privacy links) and makes **no third-party requests** (no CDNs, no external fonts, no GitHub API calls), as the main site's privacy statement promises
- Enable Pages in repo Settings → Source: "GitHub Actions"

## Updating This File
When adding new documents, update the "Current Documents" section to maintain an accurate reference. The document count per category is shown in parentheses.
