# Living Eye — DIG IT EYES

![Living Eye — studio project preview](https://digiteyes.pl/demo/living-eye-preview-v383.png)

[← Open Toolkit](../README.md) · [Launch live](https://studiodigiteyes.github.io/digiteyes-open-toolkit/living-eye/index.html) · [Source](index.html) · [Report an issue](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/issues/new)

## Overview

An interactive optical visualization with controllable gaze, pupil, blinking and behavioral presets. Explore an animated eye with a WebGL2 renderer and static fallback.

**Build:** v3.8.3 · FIX 1  
**Scope:** WebGL2 · Embedded assets · EN / PL / NL

**Known limitation:** Animated rendering requires WebGL2; no independent exhaustive runtime validation.

Standalone interactive optical visualization from DIG IT EYES Studio (v3.8.3).

Open `index.html` directly in a modern browser. All rendering assets are embedded. WebGL2 is needed for the animated optical renderer; a static fallback is provided. Built-in language selection remains available.

## Review status
The preceding local review version was reported working on Windows by the studio owner. The standalone build removes only the site-specific return link and its navigation stylesheet/script. All inline scripts and embedded images are unchanged. Inline JavaScript syntax checks passed. The studio owner confirmed the standalone build runs on Windows. The FIX1 build adjusts only the collapsed desktop/landscape toolbar dimensions and first-run language (English, with saved user preference or URL parameter taking priority). All five inline scripts pass syntax checks. The studio owner subsequently confirmed that FIX1 works correctly on Windows, including the two corrected interface behaviors. This is a user-reported runtime check, not an independent browser test.

## Licensing
Software: [MIT](../LICENSE). The studio owner confirms that the software was developed from scratch and the embedded artwork was generated for the studio using ChatGPT, without knowingly reusing third-party code or artwork. The owner has authorized public distribution. This is the studio's provenance declaration, not an independent rights audit. Third-party components, if any, retain their applicable licenses and notices. Studio names and logos do not grant any right to imply affiliation or endorsement.

[Studio](https://digiteyes.pl/)
