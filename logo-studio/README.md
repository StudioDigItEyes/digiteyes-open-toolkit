# DIG IT EYES — Logo Studio PRO

![Logo Studio PRO — studio project preview](https://digiteyes.pl/demo/logo-studio-preview.webp)

[← Open Toolkit](../README.md) · [Launch live](https://studiodigiteyes.github.io/digiteyes-open-toolkit/logo-studio/index.html) · [Source](index.html) · [Report an issue](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/issues/new)

## Overview

Import artwork and experiment with geometry, materials, particles, morphing and motion. A standalone visual studio with project and export controls.

**Build:** RC24  
**Scope:** WebGL2 · Motion · EN / PL

**Known limitation:** Animation and export depend on graphics and codec support; fallback is static.

Standalone published build based on the RC24 MOBILE UX MORPH build of Logo Studio PRO from DIG IT EYES Studio.

## Getting started

Download `index.html` and open it directly in a modern desktop or mobile browser. No installation, build step or external server is required by the standalone code. A WebGL2-capable browser and graphics device are recommended; the original GPU fallback is retained. The interface defaults to English on first use and supports Polish. A saved preference or explicit `?lang=pl` / `?lang=en` URL parameter takes precedence.

## Features

- Import logo artwork (PNG, WebP, JPG, SVG), including separate back artwork.
- Interactive optical and material treatments, 3D geometry, particle reconstruction, fracture and morph animations.
- Motion timelines, presets, projects and export controls.
- Integrated Living Eye presentation and dedicated mobile preview/edit controls.

Export availability and performance depend on browser, GPU and codec support.

## Standalone preparation and validation

Only the studio-site navigation and its host-specific language script were removed. The local language initializer now defaults to English; the document title reflects the RC24 build identifier. The graphics, embedded Living Eye payload and core rendering, animation and export scripts remain unchanged from the supplied hosting backup. All six executable inline scripts pass Node.js syntax checks. No external HTTP URLs or common API-key/private-key signatures were detected by a static scan of the main HTML and decoded embedded eye source (this is not a comprehensive security audit).

A local Chromium launch was attempted, but the environment blocked file-URL navigation. The studio owner subsequently reported that the standalone build works. Detailed independent browser, export, animation and mobile interaction tests have not been completed. The embedded eye retains legacy variant links inside its non-interactive presentation iframe; these are not standalone navigation destinations.

## License and assets

Software: [MIT](../LICENSE). The studio owner confirms that the software was developed from scratch and the embedded artwork was generated for the studio using ChatGPT, without knowingly reusing third-party code or artwork. The owner has authorized public distribution. This is the studio's provenance declaration, not an independent rights audit. Third-party components, if any, retain their applicable licenses and notices. Studio names and logos do not grant any right to imply affiliation or endorsement.

[Studio](https://digiteyes.pl/)
