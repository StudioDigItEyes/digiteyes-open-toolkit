<div align="center">

<a href="https://studiodigiteyes.github.io/digiteyes-open-toolkit/"><img src="https://digiteyes.pl/demo/logo-original.png" alt="DIG IT EYES" width="250"></a>

[**Launch the live toolkit**](https://studiodigiteyes.github.io/digiteyes-open-toolkit/) · [Explore the modules](#the-toolkit) · [Get started](#get-started) · [Validation](#validation--limitations) · [Contribute](CONTRIBUTING.md) · [Studio](https://digiteyes.pl/)

</div>

# DIG IT EYES Open Toolkit

**Four browser-based applications, built to be explored, used and adapted.** This public collection brings together interactive optics, motion graphics, beauty visualization and practical technical utilities. Each released application can run in a modern browser without a build step or a studio account.

The collection is an early public release of selected studio projects, not a claim of production-grade certification or established community adoption.

## The toolkit

<table>
<tr>
<td width="50%" valign="top">

[![Living Eye — studio project preview](https://digiteyes.pl/demo/living-eye-preview-v383.png)](https://studiodigiteyes.github.io/digiteyes-open-toolkit/living-eye/index.html)

### [Living Eye](living-eye/)

Interactive gaze, pupils, blinking and optical behaviors. WebGL2 animation with a static fallback.

**v3.8.3 · FIX 1** · [Launch](https://studiodigiteyes.github.io/digiteyes-open-toolkit/living-eye/index.html) · [Source](living-eye/index.html) · [Guide](living-eye/README.md)

</td>
<td width="50%" valign="top">

[![Logo Studio PRO — studio project preview](https://digiteyes.pl/demo/logo-studio-preview.webp)](https://studiodigiteyes.github.io/digiteyes-open-toolkit/logo-studio/index.html)

### [Logo Studio PRO](logo-studio/)

Import artwork, explore geometry, particles, materials, morphs and motion timelines.

**RC24** · [Launch](https://studiodigiteyes.github.io/digiteyes-open-toolkit/logo-studio/index.html) · [Source](logo-studio/index.html) · [Guide](logo-studio/README.md)

</td>
</tr>
<tr>
<td width="50%" valign="top">

[![LUMÉ Beauty Mirror PRO — studio project preview](https://digiteyes.pl/demo/lume-preview-20261031.webp)](https://studiodigiteyes.github.io/digiteyes-open-toolkit/lume-beauty-mirror/index.html)

### [LUMÉ Beauty Mirror](lume-beauty-mirror/)

Canvas-based makeup styling and comparisons on a fixed reference portrait; PNG export.

**Standalone** · [Launch](https://studiodigiteyes.github.io/digiteyes-open-toolkit/lume-beauty-mirror/index.html) · [Source](lume-beauty-mirror/index.html) · [Guide](lume-beauty-mirror/README.md)

</td>
<td width="50%" valign="top">

[![Technical Toolkit — studio project preview](https://digiteyes.pl/demo/technical-toolkit-preview.webp)](https://studiodigiteyes.github.io/digiteyes-open-toolkit/technical-toolkit/index.html)

### [Technical Toolkit](technical-toolkit/)

33 utilities in six categories, including bicycle, workshop, energy and financial estimates.

**V30.1 FIX 1** · [Launch](https://studiodigiteyes.github.io/digiteyes-open-toolkit/technical-toolkit/index.html) · [Source](technical-toolkit/index.html) · [Guide](technical-toolkit/README.md)

</td>
</tr>
</table>

*Original product previews from the studio's public website; previews may show earlier builds. Launch links run the current standalone releases in this repository.*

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
