<div align="center">

![DIG IT EYES Open Toolkit — creative technology and practical tools](presentation/cover.svg)

[Explore the modules](#the-toolkit) · [Get started](#get-started) · [Validation](#validation--limitations) · [Contribute](CONTRIBUTING.md) · [Studio](https://digiteyes.pl/)

</div>

# DIG IT EYES Open Toolkit

**Four browser-based applications, built to be explored, used and adapted.** This public collection brings together interactive optics, motion graphics, beauty visualization and practical technical utilities. Each released application can run in a modern browser without a build step or a studio account.

The collection is an early public release of selected studio projects, not a claim of production-grade certification or established community adoption.

## The toolkit

<table>
<tr>
<td width="50%" valign="top">

[![Living Eye conceptual illustration](presentation/living-eye.svg)](living-eye/)

### [Living Eye](living-eye/)

Interactive gaze, pupils, blinking and optical behaviors. WebGL2 animation with a static fallback.

**v3.8.3 · FIX 1** · [Source](living-eye/index.html) · [Guide](living-eye/README.md)

</td>
<td width="50%" valign="top">

[![Logo Studio conceptual illustration](presentation/logo-studio.svg)](logo-studio/)

### [Logo Studio PRO](logo-studio/)

Import artwork, explore geometry, particles, materials, morphs and motion timelines.

**RC24** · [Source](logo-studio/index.html) · [Guide](logo-studio/README.md)

</td>
</tr>
<tr>
<td width="50%" valign="top">

[![LUMÉ conceptual illustration](presentation/lume-beauty-mirror.svg)](lume-beauty-mirror/)

### [LUMÉ Beauty Mirror](lume-beauty-mirror/)

Canvas-based makeup styling and comparisons on a fixed reference portrait; PNG export.

**Standalone** · [Source](lume-beauty-mirror/index.html) · [Guide](lume-beauty-mirror/README.md)

</td>
<td width="50%" valign="top">

[![Technical Toolkit conceptual illustration](presentation/technical-toolkit.svg)](technical-toolkit/)

### [Technical Toolkit](technical-toolkit/)

33 utilities in six categories, including bicycle, workshop, energy and financial estimates.

**V30.1 FIX 1** · [Source](technical-toolkit/index.html) · [Guide](technical-toolkit/README.md)

</td>
</tr>
</table>

*The module artwork is illustrative, not a screenshot or evidence of a runtime test.*

## Get started

1. [Download the repository ZIP](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/archive/refs/heads/main.zip) and extract it, or clone the repository.
2. Open the root `index.html` to browse the collection and launch an application, or open a module's `index.html` directly.
3. For Technical Toolkit, keep the `assets` directory alongside its HTML. Some utilities require an internet connection; see the module guide.

```sh
git clone https://github.com/StudioDigItEyes/digiteyes-open-toolkit.git
cd digiteyes-open-toolkit
```

The self-contained applications prioritize easy distribution. Their large embedded assets and scripts are intentionally kept intact in this release. They are not yet modular SDKs.

## Validation & limitations

| Module | Evidence | Known limits |
| --- | --- | --- |
| Living Eye | Owner-confirmed Windows launch; inline script syntax checks | WebGL2 for animation; independent full runtime testing incomplete |
| Logo Studio PRO | Owner-confirmed launch; inline script syntax checks | GPU and codec dependent; exhaustive export and mobile testing incomplete |
| LUMÉ Beauty Mirror | Owner-confirmed launch; inline script syntax checks | Fixed portrait only; no live-camera AR or booking backend |
| Technical Toolkit | Owner-confirmed launch; 30 reproducible core regression checks | Estimates only; full accuracy, live API and GPU verification incomplete |

Run the existing dependency-free tests against the published Technical Toolkit code:

```sh
node technical-toolkit/tests/core.test.cjs
```

See the individual guides for detailed test scope and limitations. Passing the regression suite does not establish accuracy of every calculator or safety of a mechanical/electrical system.

## Roadmap

| Project | Status |
| --- | --- |
| Living Eye, Logo Studio PRO, LUMÉ, Technical Toolkit | Published |
| QA Studio | In development; public release deferred |
| QA Engine | In development; public release deferred |

No date or functionality guarantee is implied. Feedback and reproducible bug reports are welcome: [open an issue](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/issues/new) or read the [contribution guide](CONTRIBUTING.md).

## License & provenance

Software: [MIT](LICENSE). The studio owner confirms development from scratch and artwork generated for the studio using ChatGPT, without knowingly reusing third-party code or artwork in these published modules. This is the studio's provenance declaration, not an independent rights audit. Third-party components, external services and fonts retain their applicable terms. Studio names and logos do not grant any right to imply affiliation or endorsement.

## Studio

[ DIG IT EYES ](https://digiteyes.pl/) · [Interactive demonstrations](https://digiteyes.pl/demo/index.html?lang=en)
