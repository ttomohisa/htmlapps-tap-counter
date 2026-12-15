# Architecture

Tap Counter follows the `htmlapps-template` repository model.

```text
app.config.json
APP_SPEC.md
dependencies.json
src/index.template.html
build-standalone.ps1
scripts/build-self-extract.ps1
scripts/verify-standalone.ps1
scripts/check-repository.ps1
dist/index.html
dist/index.self-extract.html
```

## Runtime

The release is one HTML document. Counter cards, Focus mode, local persistence, undo history, translations, dialogs, vibration feedback, Web Share / Clipboard integration, and optional Screen Wake Lock are implemented inline. No third-party package is currently embedded.

The CSP blocks runtime network connections with `connect-src 'none'`.

The last section of Help (“アプリ情報” / “About this app”) displays the embedded app version, MIT license, and UTC build time (`generatedAt`). It does not fetch metadata or use the viewer’s clock. The header has no version badge.

## Dialog scrolling

The `html:has(dialog:modal)` and `body:has(dialog:modal)` rules stop background scrolling only while a native modal is active, including confirmation dialogs. Native close and cancellation automatically remove that state. Existing dialog dimensions and inner scroll regions are unchanged, and Focus mode retains its independent inline body lock. CSS-contract and DOM-adapter tests cover the rule and existing event flows; actual wheel/touch containment and short-screen content reachability require browser/device checks.

## State model

Each counter has an ID, display name, integer count, creation timestamp, and update timestamp. Up to 12 counters are stored.

The Edit counter dialog preloads the current name and value. A validated name/value edit is one atomic mutation and creates one Undo snapshot. Unchanged saves and canceled or invalid edits do not mutate state, timestamps, or history.

Before a mutating action, the current counter array is copied into a bounded undo stack. Undo restores the previous snapshot. The dashboard and Focus share the last 40 snapshots.

The array order is also the dashboard and summary order. Menu moves swap immediate neighbors after one existing Undo snapshot, without changing IDs, names, counts, or timestamps. Persistence and Undo need no new fields. An unnamed initial counter or its unnamed replacement after deleting the last counter resolves to the localized “Counter 1” regardless of position. After rerendering a move, focus is restored by counter ID to its new menu button; the delayed announcement resolves the current position so an immediate Undo cannot announce a discarded position.

Per-counter reset checks for zero before requesting confirmation. A no-op reset preserves timestamps, storage, and the last meaningful Undo snapshot. Nonzero resets retain confirmation and one Undo.

Focus mode updates only its visible count and summary state during rapid tapping. The covered header, dashboard, and footer stay out of the keyboard focus order until Focus closes, including while locked. The dashboard cards are rendered again when Focus mode closes, avoiding unnecessary DOM work on every tap. Exit resolves the same counter’s newly rendered Focus launcher by ID and restores focus synchronously; a connected, enabled, visible Add button is the fallback. Restoration requires Focus to still own focus and no native modal to be active, and ordinary focus reveals an offscreen target. A generation guard prevents queued entry frames from reclaiming focus after exit or a newer Focus session. Active modals retain Escape and other keyboard handling.

## Progressive browser capabilities

- Vibration feedback uses `navigator.vibrate()` only when available and enabled.
- Screen Wake Lock is requested only while Focus mode is open and the setting is enabled.
- Share first tries Web Share when available. An `AbortError` ends the operation without copying. Unsupported or failed sharing falls back to the Clipboard API or a legacy copy attempt, and the app reports the result.
- Core counting does not depend on these capabilities.

## Persistence

Counters, preferences, and bounded undo history are serialized to localStorage when available. The saved record is compared with its last read or successful write before each save, including preference changes. If it differs, the current tab stops writing and warns the user to note unsaved counts before reloading. This is a stale-write check, not atomic locking or cross-tab synchronization.

A failed initial read or malformed record also prevents overwriting the original data. The app retains usable counts in memory and skips incomplete Undo snapshots. A normal write failure can be retried on the next change. A warning appears on the dashboard and in Focus when changes cannot be saved.

## Build placeholders

`src/index.template.html` contains exactly one of each:

- `__APP_CONFIG_JSON__`
- `__BUILD_MANIFEST_JSON__`
- `__EMBEDDED_ASSET_BUNDLE_BASE64__`
