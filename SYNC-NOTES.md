# Live sync notes — 26 Dec 2026 (DO NOT MERGE / DO NOT UNLOCK NETLIFY AUTO-PUBLISH YET)

Mirror crawled from https://www.uaeapprovalhub.com (sitemap 29 URLs + referenced assets).
Netlify production deploy reported 147 files + 1 function. Public crawl discovered 100 files.
This commit pushes 41 UTF-8 text files only (GitHub connector limit: no binary contents, no deletions).
59 binary asset files are NOT in this commit — see SYNC-MANIFEST.json for paths/sizes/SHA-256. They exist in the local mirror and must be uploaded (git push with binary support / Netlify deploy download) before merge.
The 1 Netlify function source is not publicly served and no /.netlify/functions/ reference was found in HTML/JS (forms POST to / — Netlify Forms). Function source must be obtained from the original deploy source.
Old pre-sync repo files (about.html, dewa.html, css/, js/, images/ etc.) remain on this branch because snapshot push cannot delete; remove them in the binary-upload step.
Unreferenced live files (147 reported vs 100 discovered) cannot be enumerated from public crawl; _redirects/_headers/netlify.toml/404.html returned 404 publicly (may still exist in deploy but not served, or headers/redirects set in Netlify UI).
