# Tap Counter

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-tap-counter/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-tap-counter/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-tap-counter/)

[日本語版 README](README.ja.md)

Tap a card to count people, inventory, or laps. Track up to 12 categories, or use **Focus** to turn most of the screen into a tap target for one counter.

## 🚀 Live demo

### [Open Tap Counter on GitHub Pages](https://ttomohisa.github.io/htmlapps-tap-counter/)

No installation or account is required. Tap Counter keeps your counts in the browser.

[![Desktop dashboard with three counters and their total](assets/screenshot-en.png)](https://ttomohisa.github.io/htmlapps-tap-counter/)

On a phone, **Add**, **Undo**, and **Share** sit above the counters. On narrow screens, **Undo** shows just the curved arrow.

[![Mobile dashboard with three counters and the Add counter tile](assets/screenshot-mobile-en.png)](https://ttomohisa.github.io/htmlapps-tap-counter/)

## Features

- Count up or down, edit a name and value together, or reorder cards.
- Check the number of counters and the total at the top of the dashboard.
- Undo up to 40 changes across all counters, including resets and deletions.
- Lock the controls in Focus mode to prevent accidental taps.
- Share a text summary or copy it when native sharing is unavailable.
- Enable vibration (off by default) or keep the screen awake in Focus on supported devices.
- Switch between English and Japanese in the same HTML file.

## Quick start

### Use the web demo

[Open the demo](https://ttomohisa.github.io/htmlapps-tap-counter/) and tap **Counter 1**. Use **JA** or **EN** in the header to change the language.

Select **?** in the header. At the end of **How to use & notes**, expand **About this app** to see the version, MIT license, and build time (UTC).

### Use the downloaded HTML

1. Open [`dist/index.html`](dist/index.html) on GitHub and choose **Download raw file**. Saving the GitHub page itself will not save the app.
2. Open the downloaded file in a browser. Counting and Focus work offline. The root [`tap-counter.html`](tap-counter.html) is the same app.
3. To resume, reopen the same file in the same browser. Storage for local files depends on the browser. If you see a save warning, record your counts before reloading or closing the page.

The smaller [`dist/index.self-extract.html`](dist/index.self-extract.html) unpacks the same app in memory. If your browser lacks `DecompressionStream`, use `index.html` instead. See [Offline verification](VERIFY_OFFLINE.md).

## Usage

1. Tap the number on a card to add one. Use **−1** to subtract one.
2. Choose **Add**, enter a name and a starting value (default: 0), then select **Save**.
3. Choose **Focus** on a card to count just that item. Use the back arrow to return to the dashboard.
4. **Undo** reverses the most recent change across all counters, even in Focus.
5. **Share** opens the system share sheet with the names, counts, and total. If sharing is unavailable or fails, the app tries to copy the summary to the clipboard. Canceling the sheet does not copy it.

### Managing counters

Use **Edit counter** in the upper-right card menu to change a counter’s name and current value together. Values must be whole numbers from -999999 to 999999. One **Undo** restores both fields to their previous values. Canceling or saving without changes adds no Undo history.

Use **Move up** or **Move down** in the same menu to swap with the adjacent counter. The first counter cannot move up, and the last cannot move down. The saved order also appears in copied/shared summaries. Each move has one Undo, preserves all counts and names, and returns keyboard focus to the moved counter’s menu.

Use **Reset to 0** or **Delete** in that menu, or **Reset all to 0** below the cards. The app asks for confirmation before changing anything. Resetting a counter already at zero adds no Undo history.

Up to 12 counters can be created. If the final remaining counter is deleted, a new empty default counter is created automatically.

### Focus mode

Focus mode hides configuration and other counters so the phone behaves more like a physical tally counter.

- Tap the center area: `+1`
- **−1**: decrement by one
- **Undo**: restore the previous action
- **Lock**: disable counting and Undo until you unlock or leave Focus
- Back button in the upper-left: exit Focus mode

When you leave Focus, keyboard focus normally returns to the same card’s **Focus** button. If Undo removed that card, focus returns to **Add** instead.

**Keep screen awake in Focus** is on by default in Settings. It requests Screen Wake Lock on supported devices.

### Keyboard shortcuts

The following shortcuts are available in Focus mode.

| Key | Action |
| --- | --- |
| `Space` / `Enter` | +1 when the tap area has focus, otherwise activate the focused button |
| `-` | -1 |
| `U` | Undo |
| `L` | Lock / unlock |
| `Esc` | Exit Focus mode |

## Publish with GitHub Pages

This repository includes a workflow that builds and verifies the standalone HTML before deploying it to GitHub Pages.

1. Push the repository to GitHub as `htmlapps-tap-counter`.
2. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push to `main`, or manually run **Deploy GitHub Pages** from the Actions tab.
4. After deployment, find the published URL under **Settings → Pages**.

Each push to `main` runs `scripts/check-repository.ps1`, regenerates `dist/index.html` and the self-extracting build, verifies them, and then deploys the `dist` directory.

## Tags and GitHub Releases after merge

[Publish GitHub Release](.github/workflows/release.yml) publishes only from `main` in `ttomohisa/htmlapps-tap-counter`. Each push to that branch, including a merge, starts the workflow. After the build and tests pass, the workflow creates a tag for the version in `app.config.json` and publishes `index.html` and `index.self-extract.html` if the release does not already exist. If only the tag exists, it must point to the same commit.

Reruns check the tag, publication status, and both HTML assets. A draft or a missing asset fails the check.

An existing release is not replaced. Update the version before merging a release PR. The [latest release](https://github.com/ttomohisa/htmlapps-tap-counter/releases/latest) can therefore differ from the Pages demo.

## Development and build layout

```text
.
├─ src/index.template.html          # Application source template
├─ app.config.json                  # App metadata, version, and build settings
├─ dependencies.json                # Dependency definition (currently empty)
├─ build-standalone.bat             # Windows build entry point
├─ build-standalone.ps1             # Standalone HTML builder
├─ scripts/
│  ├─ check-repository.ps1          # Full repository validation
│  ├─ verify-standalone.ps1         # Readable HTML validation
│  └─ verify-self-extract.ps1       # Self-extract validation
├─ dist/
│  ├─ index.html                    # Readable standalone app
│  └─ index.self-extract.html       # Self-extracting distribution
└─ .github/workflows/
   ├─ build-standalone.yml          # Build validation on push / pull request
   ├─ deploy-pages.yml              # Automatic Pages deployment from main
   └─ release.yml                   # Publish both HTML files for a new version
```

On Windows, run:

```bat
build-standalone.bat
```

To run the full repository verification:

```powershell
.\scripts\check-repository.ps1
```

The full repository check requires Node.js 24 and runs the regression suite against the freshly built readable HTML. CSS-contract and DOM-adapter tests do not replace real browser/device checks for dialog scrolling.

The build process automatically:

- Generates `dist/index.html` from `src/index.template.html`
- Embeds application configuration and build metadata
- Rejects unresolved build placeholders
- Rejects external runtime resource references
- Verifies that the CSP contains `connect-src 'none'`
- Generates `dist/index.self-extract.html`
- Verifies that the restored self-extracting output matches the readable standalone HTML

Python, Node.js, and npm packages are not required to build or use the app. The optional dependency-free behavioral test suite requires Node.js 24 or later:

```sh
node --test tests/*.test.cjs
```

CI runs these tests before building. The builder also refreshes `tap-counter.html`, the root-level copy of `dist/index.html`. Do not edit either generated copy directly.

## Privacy and runtime network protection

Tap Counter performs counting entirely in the browser.

- Counters, settings, and Undo history are saved to `localStorage` when available
- No account is required
- No analytics, advertising SDK, or telemetry
- No server-side storage for counter data
- Runtime network connections are blocked by the CSP `connect-src 'none'`
- Sharing and copying happen only after an explicit user action

The hosted demo loads the HTML from GitHub Pages. The GitHub link in the desktop footer opens an external page only when selected. Neither action sends your counters.

## Limitations

- Clearing site data removes saved counters and Undo history. The web demo and local files do not share storage.
- Private browsing modes may remove stored data sooner than normal browser sessions.
- Use one tab per page or file. If Tap Counter detects a change saved in another tab, it stops saving to avoid overwriting that change. Note your unsaved counts before reloading.
- If the app cannot read the saved data correctly, it leaves the original record untouched. You can keep counting, but the changes will not be saved.
- Vibration feedback is not available on every browser, OS, or device.
- Screen Wake Lock is available only in supporting browsers and may require HTTPS.
- Web Share and clipboard access depend on browser support and permission restrictions.
- A maximum of 12 counters can be created.
- Tap Counter does not synchronize values across devices.

## Dependencies

There are no external library dependencies. The app is implemented with HTML, CSS, JavaScript, and standard browser APIs.

The app uses `localStorage`, Web Share, Clipboard, Vibration, and Screen Wake Lock where available.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for details.

## Contributing

Bug reports and feature proposals are welcome through GitHub Issues. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance.

## License

Copyright © 2026 ttomohisa

Licensed under the [MIT License](LICENSE).

## Version and licensing

In Help, open **About this app** for the version, UTC build time, full app license and source address. This works even in a saved HTML file with no connection. **Copy version info** copies only public build details. Input and filenames stay out of the clipboard.
