# Contributing to DIG IT EYES Open Toolkit

Thank you for exploring the toolkit. This is an early public collection of standalone applications. Contributions, reproducible reports and well-scoped proposals are welcome.

## Report a problem

[Open an issue](https://github.com/StudioDigItEyes/digiteyes-open-toolkit/issues/new) and include the module and version, operating system, browser and version, reproducible steps, expected behavior, actual behavior and any relevant sanitized screenshots or console output. For graphics or exports, include GPU/codec information if available. Do not upload secrets, personal data or confidential source code.

## Work on a change

- Clone the repository and keep changes focused on a single module.
- Reproduce the issue first. Describe the affected behavior and the evidence that the change addresses it.
- Preserve existing controls, local-first operation, language selection and published feature scope unless explicitly agreed.
- Do not silently remove assets, rewrite a rendering engine or change formulas while fixing unrelated issues.
- For Technical Toolkit, run `node technical-toolkit/tests/core.test.cjs`; add a targeted regression check for calculation changes and explain domain assumptions.
- For visual changes, compare before/after on desktop and a narrow mobile viewport, and describe untested GPU/browser combinations.
- Submit a pull request explaining the change, validation and known limitations.

The current applications use embedded scripts and artwork for easy local distribution. More modular interfaces may be considered later. Do not introduce external libraries or assets without identifying their license and why they are necessary. Contributions must be compatible with the repository's MIT software license.

For safety-relevant technical estimates, do not claim certification or complete accuracy based only on the regression suite.
