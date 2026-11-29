# DIG IT EYES — Technical Toolkit V30.1 FIX 1

![Technical Toolkit — studio project preview](https://digiteyes.pl/demo/technical-toolkit-preview.webp)

[← Open Toolkit](../README.md) · [Launch live](https://studiodigiteyes.github.io/digiteyes-open-toolkit/technical-toolkit/index.html) · [Source](index.html) · [Report an issue](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/issues/new)

## Overview

A console of 33 tools across six categories, from bicycle and workshop estimates to everyday calculations and organizers.

**Build:** V30.1 FIX 1  
**Scope:** 33 tools · Node.js regression tests · EN / PL

**Known limitation:** Estimates only; exhaustive accuracy and live service behavior are not validated.

Standalone published build derived from the studio's V30 hosting backup. It contains 33 embedded tools in six categories, including bicycle/workshop calculators, energy and battery estimates, financial utilities and everyday organizers. English is the first-run language for the public edition; Polish remains available. The language preference is stored separately from earlier versions. An explicit valid `?lang=pl` or `?lang=en` overrides that preference.

## Run

Extract the complete `technical-toolkit` directory and open `index.html` in a modern browser. Keep the `assets` directory next to it: it contains the original animated studio badge and its styles. There is no package installation or server build step. Internet access is required for current exchange rates (NBP), weather and location searches (Open-Meteo), and any external resources such as web fonts. Weather queries transmit the selected location to the provider. Weather initially uses the original Luboń demonstration default. Notes, contacts, bookmarks and calendar entries are browser-local; they are not synchronized. Calendar reminders require the calendar to be open.

## V30.1 changes

- Reject invalid measured wheel circumference, invalid resting battery voltage, nonnumeric or missing charging inputs, fractional gear tooth counts and invalid cadence.
- Reject loaded voltage greater than resting voltage rather than calculating negative apparent resistance.
- Give reported brake faults an urgent stop-riding warning.
- Resolve internal endpoint identifiers independently of `about:srcdoc`, so embedded weather and exchange-rate tools can invoke their public-data adapters.
- Default to English, preserve the original console, tool catalog, graphics and animation badge; remove unavailable hosting-only resources.

## FIX 1

- Remove portfolio navigation from the console and all 33 embedded tool pages. The animated studio badge is retained without an outbound link; the studio link remains in this README.
- Isolate the language preference from the hosting/older toolkit builds. Default to English when no preference for the public edition exists.
- No changes to embedded calculator scripts, rendering engines, or assets.

## Verification

Run `node tests/core.test.cjs` with Node.js. The tests extract the actual embedded calculation code from `index.html`; no dependencies are required.

- 30/30 regression checks passed in FIX 1, including the original 24 checks plus six language/navigation checks.
- 33/33 tools opened in isolated Chromium with no JavaScript page errors, after the changes.
- 315/315 inline executable script occurrences in the main document and 33 embedded tool documents passed syntax checks (21 unique scripts). The bundled badge was not included in this count.
- VAT UI calculation, language switch and tool close passed. Currency and weather display tests passed with controlled mock API responses, not live service data.
- Direct file navigation was blocked by the test environment. GPU rendering, visual behavior of the locally bundled animated badge, live API access, long-term browser storage, full English coverage and exhaustive calculation accuracy have not been independently validated. Some dynamic weather messages remain in Polish.

The studio owner subsequently confirmed that the FIX 1 build works locally, including the corrected startup language and removal of portfolio navigation. This is a user-reported check, not an exhaustive independent validation.

## Safety and scope

These tools provide estimates and mathematical assistance, not certification of mechanical or electrical safety. Manufacturer specifications and measurements take precedence. In particular, pressure, torque, battery condition, chain length and other workshop calculations require appropriate domain-specific validation before being relied upon. The regression tests are a limited technical check, not a complete accuracy or safety audit.

## License and assets

Software: [MIT](../LICENSE). The studio owner approved publication of FIX 1. The studio owner states that the studio's original code was developed from scratch and artwork generated for the studio using ChatGPT. This is a provenance declaration, not an independent rights audit. External services and fonts remain subject to their own terms. Studio branding does not imply affiliation or endorsement.

[Studio](https://digiteyes.pl/) · [Open Toolkit](https://github.com/StudioDigItEyes/digiteyes-open-toolkit)
