# Changelog

All notable changes to this theme are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.1] - 2026-07-15

### Changed

- New Half-Moon logo used as the extension icon and README header.
- Publisher id set to `melvin-design`.
- README: added a **Usage** section (manual selection and OS-driven light/dark auto-switch via `window.autoDetectColorScheme`), and preview images now served from hosted URLs.
- Slimmed the packaged `.vsix` by excluding the heavy preview images.

## [1.0.0] - 2026-07-14

### Added

- Initial release of **Half-Moon**, a pair of VS Code themes reusing the scope structure of [Dracula](https://draculatheme.com) with its own palette and backgrounds.
- **Dark Moon** (`uiTheme: vs-dark`): deep, layered black backgrounds (deepest editor `#0A0A0C`, chrome one notch up `#0C0C0F`, widgets `#17171C`), `#191A21` borders, and a warm orange accent `#F76B15`.
- **Light Moon** (`uiTheme: vs`): light variant using the same structure (editor `#FCFCFC`, chrome `#F9F9F9`), `#D9D9D9` borders, and the same orange accent.
- Custom **parallel** syntax palette across both modes: each role (text, comments, keywords, types, functions, strings, constants, parameters, errors) has its dark hue and an equivalent light hue.
- [`examples/`](examples/) folder with multi-language demo files (TypeScript, Python, Go, HTML, SCSS, JSON, YAML, Shell, Markdown) and a [color legend](examples/legend.md).
