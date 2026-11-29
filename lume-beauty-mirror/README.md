# LUMÉ — Beauty Mirror PRO | DIG IT EYES

![LUMÉ Beauty Mirror PRO — studio project preview](https://digiteyes.pl/demo/lume-preview-20261031.webp)

[← Open Toolkit](../README.md) · [Launch live](https://studiodigiteyes.github.io/digiteyes-open-toolkit/lume-beauty-mirror/index.html) · [Source](index.html) · [Report an issue](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/issues/new)

## Overview

Explore makeup colors, intensity, presets and A/B comparisons on a calibrated reference portrait. Export a styled PNG locally.

**Build:** Standalone  
**Scope:** Canvas · PNG export · EN / PL / NL

**Known limitation:** Fixed reference portrait; no live camera, own-photo AR or booking service.

Standalone published build extracted from the studio hosting backup.

## Run locally

Extract the folder and open `index.html` in a modern browser. No installation, build step or external server is required for the makeup visualization. The language initializer defaults to English on first use; Polish and Dutch remain available. A saved preference or URL language parameter may take precedence.

## Scope

- Interactive Canvas-based makeup visualization on one fixed, embedded reference portrait.
- Color and intensity controls, presets, zoom and comparison, A/B styling variants, and PNG export (1410 × 1180 pixels).
- The booking control is a demonstration; it does not create appointments in standalone mode.
- This is not a live-camera AR filter or a tool for processing the user's own face.

## Preparation and validation

Only the hosting-specific brand/navigation ribbon, its stylesheet and external scripts were removed. The local language initializer defaults to English. The main rendering script and embedded image data are unchanged. Both remaining inline scripts pass Node.js syntax checks. No external HTTP URLs or common API-key/private-key signatures were detected by a static scan. The embedded reference portrait was decoded and checked as a 1410 × 1180 WebP image.

Local Chromium navigation was blocked by the test environment. The studio owner subsequently confirmed that the standalone build works. Detailed independent browser, language and PNG export tests have not been completed.

## License and assets

Software: [MIT](../LICENSE). The studio owner confirms that the software was developed from scratch and the embedded artwork was generated for the studio using ChatGPT, without knowingly reusing third-party code or artwork. The owner has authorized public distribution. This is the studio's provenance declaration, not an independent rights audit. Third-party components, if any, retain their applicable licenses and notices. Studio names and logos do not grant any right to imply affiliation or endorsement.

[Studio](https://digiteyes.pl/)
