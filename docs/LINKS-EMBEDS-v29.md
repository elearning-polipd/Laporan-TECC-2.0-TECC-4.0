# Broken-link and external-embed verification (v29)

## Local files (verified and passed)
`python3 docs/tools/check_links_v29.py` scanned 59 files and 191 local references (images, PDFs, CSS, JS, data): **0 missing**. Internal page anchors (`page.html#id`) all exist in static HTML. JavaScript syntax (`node --check`) passed for every file in `js/` and `data/`. Browser runs (7 pages x 3 sizes) logged 0 console errors and 0 failed local requests.

## External hosts (Blocked by external permissions/environment)
The test sandbox cannot reach the internet, so NO external link or embed was tested. Do not state that any of these works until checked on the deployed site.

| Host | URLs found | Example | Embed method in site | Risk |
|---|---|---|---|---|
| cheazlinapoli-tech.github.io | 1 | https://cheazlinapoli-tech.github.io/canvas-magic/ | iframe (click to load) | depends on host |
| deq1a-week9-enquiry-lab.jules2511.chatgpt.site | 1 | https://deq1a-week9-enquiry-lab.jules2511.chatgpt.site/ | iframe (click to load) | depends on host |
| docs.google.com | 6 | https://docs.google.com/document/d/1FpfK-bMix9gidCASrzAdDpu0gRt-4Ps6Zh | link / modal | needs public share; may block iframes |
| drive.google.com | 16 | https://drive.google.com/drive/folders/ | link / modal | needs public share; may block iframes |
| elearning-polipd.github.io | 2 | https://elearning-polipd.github.io/PoliPD-Digital-Discovery-2026/ | iframe (click to load) | depends on host |
| fonts.googleapis.com | 1 | https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700; | link / modal | needs public share; may block iframes |
| juliemarlina-collab.github.io | 10 | https://juliemarlina-collab.github.io/ | iframe (click to load) | depends on host |
| padlet.com | 1 | https://padlet.com/elearningpolipd/bengkel-pembangunan-video-kreatif-a | iframe (click to load) | needs public share; may block iframes |
| polipdtecc.my.canva.site | 1 | https://polipdtecc.my.canva.site/tecc-2-0-part-1-about-us | iframe (click to load) | needs public share; may block iframes |
| powerful-flow-webinar-nhmy.afisza229801.chatgpt.site | 1 | https://powerful-flow-webinar-nhmy.afisza229801.chatgpt.site/ | iframe (click to load) | depends on host |
| sites.google.com | 2 | https://sites.google.com/polipd.edu.my/teccppd/tecc | link / modal | needs public share; may block iframes |
| www.canva.com | 3 | https://www.canva.com/design/DAGcEP6BQEs/-STfccumEB_Maplh5pp_Wg/view | iframe (click to load) | needs public share; may block iframes |
| www.youtube-nocookie.com | 1 | https://www.youtube-nocookie.com/embed/ | iframe (click to load) | depends on host |
| youtu.be | 1 | https://youtu.be/S5u1iQeVmVY | link only | depends on host |

## Rules applied
- Embeds load only on click (heavy platforms are not loaded on page open).
- Every embed has an original-link fallback.
- SKT/KPI page previews only github.io, chatgpt.site, YouTube-nocookie and Canva hosts, in a sandboxed iframe.
- Google Fonts (`fonts.googleapis.com`) is the only third-party dependency needed for typography; pages fall back to Arial if it is blocked.
- Drive links (16) must be shared as "anyone with the link" to open for BIPD/JPPKK assessors. Confirm each one while logged out.
- Do not embed files that contain IC numbers or staff names (see handoff privacy rules).
