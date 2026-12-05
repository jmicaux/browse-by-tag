# browse-by-tag

An unofficial userscript for Netflix that makes the tags on Netflix hover cards clickable: one click searches Netflix for that tag.

[![CI](https://github.com/jmicaux/browse-by-tag/actions/workflows/ci.yml/badge.svg)](https://github.com/jmicaux/browse-by-tag/actions/workflows/ci.yml) ![version](https://img.shields.io/badge/version-0.1.0-blue) ![vanilla](https://img.shields.io/badge/stack-vanilla_JS-f7df1e) ![no build](https://img.shields.io/badge/build-none-brightgreen) ![browsers](https://img.shields.io/badge/browsers-Firefox_+_Chrome_+_Edge-3b82f6)

**🔗 Live preview: [jmicaux.github.io/browse-by-tag](https://jmicaux.github.io/browse-by-tag/)**

![Demo cards with clickable tags](screenshot.png)

If you enjoy this script, you can support it:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy_me_a_coffee-ffdd00?style=flat-square&logo=buymeacoffee&logoColor=1a1a1a)](https://buymeacoffee.com/jmicaux)

## Features

- Click a tag to search it; the rest of the card still opens the title.
- Ctrl/Cmd click or middle click opens a new tab; Enter works on a focused tag.
- No dependencies, no permissions (`@grant none`), no storage, no tracking.

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) (tested) or [Violentmonkey](https://violentmonkey.github.io/) (not tested).
2. [Install the script](https://raw.githubusercontent.com/jmicaux/browse-by-tag/main/browse-by-tag.user.js).
3. Chrome and Edge: in `chrome://extensions` (or `edge://extensions`), open Tampermonkey details and enable "Allow user scripts" (or developer mode).
4. Reload netflix.com and enjoy Netflix.

Tried on Firefox Developer Edition, Chrome and Edge.

## Known limitations

- A search is not the official list for a tag: results may include related titles or miss some.
- A tag is an interactive element inside the card link, which is not strictly valid HTML.
- Hover cards need a pointer; keyboard access to the card itself depends on Netflix.
- Netflix may change its markup at any time.

## Project structure

```
browse-by-tag.user.js   # the userscript
test/                       # node --test
index.html, demo.js/.css    # live-preview page (GitHub Pages)
```

See [CHANGELOG.md](CHANGELOG.md).

## Quality

This project follows a documented quality review process covering accessibility, security, performance and code quality.

See [QUALITY.md](QUALITY.md).

## License

[PolyForm Noncommercial License 1.0.0](LICENSE.md): fork, modify and share **for noncommercial purposes**, keeping the attribution (`Required Notice: Copyright jmicaux`).

## Credits

Not affiliated with, endorsed by, or certified by Netflix. Netflix is a trademark of Netflix, Inc.

Built with the help of [Claude](https://claude.ai/code).
