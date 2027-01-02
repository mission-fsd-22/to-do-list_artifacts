# Installed package and advisory check

Code commit: 1ce6543e850039f25a804cb5d5e99bf90859b2ad
Node v24.19.0; npm 11.17.0; @playwright/test 1.66.1; ESLint 10.17.0; Prettier 3.10.3; Quill 2.0.3 (`npm ls ... --depth=0`, exit 0).
GitHub Advisory GHSA-v3m3-f69x-jf25 checked during this gate: https://github.com/advisories/GHSA-v3m3-f69x-jf25 . It lists Quill 2.0.3 as affected, no patched version, and the HTML export feature as the XSS path. The application serves Quill locally and uses bounded Delta rendering; repository search finds no `getSemanticHTML` call or task HTML export. This is bounded path evidence, not a claim that the package is vulnerability-free.
