# DIG IT EYES — Logo Studio PRO

Standalone release candidate based on the RC24 MOBILE UX MORPH build of Logo Studio PRO from DIG IT EYES Studio.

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

A local Chromium launch was attempted, but the environment blocked file-URL navigation. Browser runtime, export, animation and mobile interaction tests remain pending. The embedded eye retains legacy variant links inside its non-interactive presentation iframe; these are not standalone navigation destinations.

## License and assets

Proposed release under the repository's MIT software license, subject to confirmation of redistribution rights for the embedded artwork and other assets. Studio branding does not imply a right to claim affiliation or endorsement. Third-party components, if any, retain their applicable licenses and notices. Asset provenance and third-party licensing have not been independently established; this candidate is not yet approved for public distribution.

[Studio](https://digiteyes.pl/)
