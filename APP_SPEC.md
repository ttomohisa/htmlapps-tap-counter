# APP_SPEC.md

## 1. Product identity

- **Name:** Tap Counter
- **Version:** 1.0.5
- **Purpose:** Replace simple tally-counter apps with an installation-free, smartphone-first multi-counter that works entirely in the browser.
- **Primary users:** People counting visitors, inventory, repetitions, laps, events, observations, or any repeated item on a phone.
- **Release artifacts:** `dist/index.html` (also copied to `tap-counter.html`) and `dist/index.self-extract.html`

## 2. Core outcome

A user can create one or more named counters, increment them quickly with large touch targets, open one counter in a distraction-free full-screen tap mode, recover accidental taps with Undo, and keep all state on the device.

## 3. Core flow

1. Open the page and use the default counter immediately.
2. Tap a counter card to increment it.
3. Add and name additional counters when separate categories are needed.
4. Open a counter in Focus mode for full-screen counting.
5. Undo the most recent change if a tap was accidental.
6. Reset or delete counters only after in-app confirmation.
7. Copy or share a text summary when needed.

## 4. Functional requirements

- Default counter is available immediately on first load.
- Multiple named counters, up to 12.
- Large card tap target increments by one.
- Dedicated decrement and focus controls do not trigger an increment.
- Focus mode uses most of the screen as a +1 tap target.
- Focus mode includes decrement, undo, lock/unlock, and exit controls.
- Exiting Focus restores keyboard focus to that counter's current Focus launcher after rerendering, or an available Add control if the launcher is gone. A newer focus owner or active modal is not interrupted, and stale entry frames cannot focus a closed or superseded Focus view.
- While Focus is open, Tab and Shift+Tab cannot reach the covered header, dashboard, or footer, even when locked. Escape restores dashboard interaction and focus as described above.
- Lock disables counting and Undo until the user unlocks or exits Focus.
- Global Undo restores the most recent increment, decrement, reset, add, edit, reorder, or delete across all counters. The dashboard and Focus share the same 40-entry history.
- Card-menu Move up / Move down swaps one counter with its immediate neighbor. Native disabled controls prevent moving past an edge; both are disabled with one counter.
- The counter array is the single ordering source for cards, summaries, persistence, and Undo. Moves preserve counter fields and create exactly one Undo snapshot; invalid moves create none.
- A move closes the menu, restores focus to that same counter’s menu control, and announces its current position.
- An unnamed default counter, including the replacement after deleting the last counter, retains its localized “Counter 1” identity after moves, reloads, and language changes without changing stored names or schema.
- Per-counter nonzero reset and delete use the reusable in-app confirmation pattern. Resetting an already-zero counter is a no-op without confirmation, timestamp changes, saves, or Undo history.
- Add / edit UI uses native `<dialog>` with mobile bottom-sheet behavior.
- While a native modal dialog is open, the root page and body do not scroll; its existing inner body remains scrollable. Closing the modal restores normal dashboard scrolling without changing Focus mode's independent body lock.
- Optional haptic feedback uses `navigator.vibrate()` only when supported and enabled; lack of support must not block counting.
- Optional Screen Wake Lock is requested in Focus mode when supported and enabled; failure must be silent except for a non-blocking status message.
- Share sends a text summary (counter names and counts in display order, plus the total) to the system share sheet. Unavailable or failed sharing falls back to clipboard copy, except when the user cancels. A failed copy is reported.
- Counts, preferences, and Undo history persist when `localStorage` is available. If the initial record cannot be read or the saved record has changed in another tab, warn the user and do not overwrite it. Tabs are not synchronized.
- Japanese and English UI in the same HTML.
- Light-only editor/dashboard; Focus mode may use a high-contrast dark presentation surface for functional visibility.
- The app makes no runtime network requests. Following the GitHub link is an explicit navigation outside the app.

## 5. Data and privacy

- Counter names, values, settings, and the local undo history remain in localStorage and memory only.
- No analytics, telemetry, accounts, remote APIs, or server-side storage.
- Sharing occurs only after an explicit user action through the browser share sheet or clipboard.

## 6. UX decisions

- Mobile-first from 320px upward.
- Use the app name as the sole page heading in the header. Do not display a version badge or repeat the title above the counters. Keep the language, Settings, and Help controls accessible on both desktop and mobile.
- Keep the short introduction above 520px. Show the version and GitHub link in the footer above 820px. Preserve the summary, actions and save status at every width.
- The question-mark button opens “使い方と注意事項” / “How to use & notes”. End Help with an expandable “アプリ情報” / “About this app” section: app version, MIT license with full text, and build time in UTC. All remain available offline and on phones. Close with the close button, Escape, or a backdrop click.
- Use an 8px spacing scale with 16px mobile and 24px desktop gutters, allowing safe-area insets. Counter cards have subtle borders without raised shadows. The totals are inline, not separate cards.
- One-handed use is prioritized: primary tap target is large and increment feedback is immediate.
- Multi-counter cards remain compact enough to scan at a glance.
- Focus mode hides configuration and treats the screen as a physical tally counter.
- Undo is available in the dashboard toolbar and at the bottom of Focus.
- Lock is explicit rather than gesture-based so users understand why counting stopped.
- Haptics are optional because browser support is limited.

## 7. Browser target

Current stable Chromium, Firefox, and Safari on desktop and mobile.

Core counting and Focus mode work via `file://`. Persistence depends on browser storage for the specific page or file. The compressed wrapper requires `DecompressionStream`; use the readable HTML otherwise. Vibration and Screen Wake Lock are progressive enhancements and depend on browser/device support; Wake Lock may require HTTPS.

## 8. Accessibility

- Visible focus indicators.
- Every icon button has an accessible name.
- Keyboard operation: Enter/Space activate the focused button, incrementing only on a card’s main target or the Focus tap area. Focus also supports Minus to decrement, U to undo, L to toggle Lock, and Esc to exit.
- Count changes are announced through an `aria-live` region without flooding announcements during rapid tapping.
- Reduced-motion preference disables nonessential transitions.
- Destructive actions use in-app confirmation dialogs.

## 9. Acceptance criteria

- Both release HTML variants build successfully.
- No unresolved placeholders or external runtime assets.
- Both languages show version and UTC build time from the embedded metadata, plus the MIT license at the end of Help, with no version in the header. At 320px, users can scroll to the last line of Help without scrolling the background.
- CSP contains `connect-src 'none'`.
- Default counter works with one tap after first load.
- Add, edit name/current value, reorder, increment, decrement, reset, delete, undo, lock, Focus mode, copy summary, and language switch work.
- An edit accepts only whole numbers from -999999 to 999999, changes name and value atomically, and creates one Undo entry. Invalid edits, cancellation, and unchanged saves do not change counters or Undo history.
- State survives reload when localStorage is available; failed reads or writes display a visible storage warning.
- A card's decrement/focus/menu controls never increment the counter accidentally.
- Rapid tapping does not select text or zoom the page unexpectedly.
- Japanese and English fit at 320px without horizontal page overflow. Five-digit values fit two-column cards at 351px, and values up to −999999 fit cards and short landscape Focus views.
- A 40-character name without spaces must not obscure the menu close button, actions, confirmation controls, or the count and Lock button in Focus.

## Offline application information

- Keep the app title, language switch and Help in the header. Use the desktop footer for the version, the app license and the configured GitHub link. At 820 CSS pixels or less hide the informational footer, preserving controls and operational notices.
- Finish Help with a collapsed **アプリ情報 / About this app** section. Show the same release version, a UTC build timestamp and the original license. Keep the source address readable offline. A repository link opens only at the user's request.
- Copy only the public app name, version, build time, variant and source revision when available. If clipboard access fails, offer the same text for manual copying. Never read the clipboard or include file paths or user input in this operation.
- Test both languages with a keyboard, a narrow viewport and a clean offline browser. Verify the last line of the license is reachable, Escape closes Help and keyboard focus returns to the trigger.
- Keep `src/app-info.json` aligned with `LICENSE`, the repository configuration and the actual distributed components. The builder reads these files locally through `scripts/expand-app-info.ps1`. Review the original attribution, license, notice, applicable source and distribution terms before changing a component or its recorded digest. Bundled text hashes use UTF-8 without BOM, trimmed and with LF line endings.
