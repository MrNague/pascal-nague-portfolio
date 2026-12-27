# Pascal Nague — Portfolio

Personal website: https://portfolio.naguepc.de/

**Applied AI Engineering: LLM Evaluation, RAG and Benchmarking** is my professional focus. As a computer science student at RPTU Kaiserslautern-Landau, I build AI systems and measure whether they work, through engineering, use-case assessment and evidence-based evaluation. This portfolio documents projects, measured results and experience that support that focus.

## Projects

- [Minimal Dependency Dataset Library for PyTorch](https://github.com/MrNague/minimal-dataset-pytorch): completed DFKI Bachelor Project on Parquet-backed image loading and benchmarks. A follow-up [Food-101 study](https://github.com/MrNague/food101-dataloader-benchmark) showed that PyTorch scaled better under a different workload.
- [Speech & LLM Quality Lab](https://github.com/MrNague/speech-llm-quality-lab): ongoing ASR data validation and evaluation tooling; further features are in development.
- [ImmoLens](https://github.com/MrNague/ImmoLens): official reference price for Berlin apartments, plus a separate tree-model demo on synthetic data. Case study: `immolens.html`, with PDF versions in `pdf/`.
- [YOLO Webcam Detection](https://github.com/MrNague/yolo-webcam-detection): webcam object detection and alert logic with YOLOv8 and OpenCV.

## Website

The site uses HTML, CSS and vanilla JavaScript, without a build step. It includes English, German and French translations, responsive navigation, the existing dark visual identity, and a Netlify contact form. The visual identity is documented in `docs/brand-guide.md`.

`ai-robot.html` and `js/ai-robot.js` (the former 3D background) are kept in the repository but are no longer loaded by the site.

The homepage describes my professional positioning and areas of practice, not a claim of prior paid client consulting or production deployment experience. The six cards under *Services* describe focus areas, grounded in existing projects and ongoing learning.

## Local preview

Run `python -m http.server 8000`, then open http://localhost:8000/. Netlify Forms requires a deployment on Netlify to process submissions.

## Files

- `index.html`: HTML sections and metadata
- `css/portfolio.css`: design tokens, layout, components and motion (dark theme)
- `fonts/`: Unbounded (headings) and Inter Tight (text), self-hosted woff2
- `js/site.js`: menu, project filters, experience tabs, manual and automatic skills scrolling and language switching
- `js/i18n.js`: German and French text, keyed by the English text in `index.html`
- `img/`: local assets

[LinkedIn](https://www.linkedin.com/in/pascal-nague/) · [GitHub](https://github.com/MrNague)

## Project gallery and privacy

The homepage highlights LauternReach, the DFKI dataset library and Speech & LLM Quality Lab. `projects.html` lists all six projects with filters. The YOLO screenshot is loaded directly from `img/projects/yolo-webcam-demo.jpg` (JPEG). The uploaded demo is a static screenshot, not a live webcam request.

`privacy.html` and `impressum.html` are **drafts, not ready for publication**. Complete the provider postal address, applicable legal details, hosting and form retention, email provider, actual analytics/cookies and transfer safeguards before merging. Review Netlify's DPA and notification settings. The main pages no longer use localStorage; language is propagated via URL parameters. No optional tracking is included in the repository. No cookie banner is necessary if the deployed site actually has no nonessential browser storage; verify in DevTools.

`_headers` defines Netlify security headers, with a stricter CSP for the main pages. The unused legacy AION-7 standalone demo has external dependencies and is outside that CSP; audit it separately. Test HTTPS headers, navigation in all three languages, filters, contact form submission and responsive rendering on a deploy preview before merging.

## Security verification

Run `python scripts/audit_privacy.py` and optionally `--browser` as described in `docs/security-privacy-checklist.md`. The form now makes surname optional and includes client-side length limits; actual provider behavior, retention and legal details still require owner verification.
