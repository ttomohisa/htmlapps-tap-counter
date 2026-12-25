# Changelog

## Unreleased

- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a version-only copy action with a manual fallback when clipboard access is denied.

## 1.0.5 - 2026-12-15

- Move the version out of the header. Show the version, MIT license, and UTC build time at the end of Help in Japanese and English.
- Shorten the desktop introduction and update the footer. Keep the introduction, local-processing label, and footer hidden on phones.
- Keep keyboard focus off the covered dashboard, header, and footer in Focus mode so that Shift+Tab cannot reach Undo while locked.
- Fit five-digit counts on narrow two-column cards and keep Focus, menu and confirmation controls reachable with long, unbroken names.
- Prevent held Lock shortcuts from immediately unlocking Focus, and show +1 only when the count can increase.
- Keep a quick second edit from becoming an added counter, reject blank names inside the form, and preserve literal names in confirmations. Keep the replacement counter’s name when reordered.
- Block stale saves when another tab has already changed the stored record. Keep readable counts in memory without overwriting malformed data.
- Limit automated publication to the upstream main branch and verify the release tag and both HTML assets.
- Refresh the desktop and phone screenshots in both READMEs and clarify how to use each HTML file offline.

## 1.0.4 - 2026-11-20

- Align layout padding, margins and gaps to 8px increments and make cards flatter, more compact and visually quieter.
- Remove the redundant desktop hero heading while retaining the desktop explanation and local-processing label; continue hiding the whole introduction on phones.
- Refine the intro-to-dashboard spacing and replace the boxed summary tiles with compact inline totals and a clean mobile action row.
- Update the Japanese header subtitle to 「画面をタップしてすぐ数える」.

- Preserve keyboard focus through count changes and Undo; let Enter/Space activate focused Focus-mode buttons correctly.
- Fit six- and seven-character values on narrow screens and keep short landscape Focus screens readable.
- Release stale asynchronous Wake Locks after Focus exits or settings change.
- Warn when localStorage is unavailable instead of claiming unsaved counts were stored.
- Keep replacement default counter names localized after deleting the final counter.
- Localize accessible labels on dialog close controls and Focus exit.
- Add Node and Chromium regression coverage for the corrected interactions.
- Hide the informational footer at phone widths while preserving action controls and the wider-screen footer.
- Hide the introduction (heading, description, local-processing badge) at the existing 520px phone breakpoint, while keeping counting controls visible.
- Publish versioned Git tags and GitHub Releases with both single-HTML builds automatically after merging into main.

## 1.0.3 - 2026-10-11

- Stop background page scrolling while Help, settings, counter forms, menus, or confirmations are open; preserve their existing inner scrolling and Focus mode behavior.
- Restore keyboard focus to the same counter’s current Focus launcher after exiting, including count/Undo rerenders; guard newer focus/modal ownership and stale entry callbacks.
- 集中モード終了時に同じカウンターの「集中」ボタンへキーボードフォーカスを戻し、新しい操作やモーダルへの割り込みを防止。
- Added Japanese/English small-screen guidance and modal CSS/event regression tests; retained the decorative local-processing shield.
- ダイアログ表示中の背景スクロールを防ぎ、内部のスクロールと集中モードを維持しました。小さい画面向けの案内と回帰テストを追加しました。

- Keep EN / JA target-language controls consistent with localized accessible names and tooltips; localize the Help action.
- Localize the Help close control in Japanese and English.

- Added Japanese/English Move up and Move down menu actions with saved summary order, one Undo per move, edge disabling, focus restoration, and position announcements.
- Kept the unnamed initial counter’s localized identity stable after reordering without changing stored names or the data schema.
- Fixed already-zero resets consuming Undo history and changing timestamps; real resets still require confirmation.
- Added behavioral regressions for ordering, boundaries, reload, interleaved edits/counts/deletion, default names, storage failure, and reset cancellation.

- Added direct editing of a counter’s name and current value, with integer validation and one Undo for the complete edit.
- Kept canceled and unchanged edits out of Undo history.
- Added dependency-free behavior tests and synchronized the root HTML distribution during builds.

## 1.0.1 - 2026-08-27

- Changed vibration feedback to default off, including migration from the v1.0.0 default.
- Improved supported-device vibration reliability by triggering feedback earlier in the tap handler and using a clearer short pulse.
- Fixed the missing dot in the header Help icon.
- Renamed the local-processing badge to "完全ローカル処理" / "Fully local processing".
- Improved summary sharing fallback so unsupported or failed native sharing quietly falls back to copying the summary.

## 1.0.0 - 2026-08-17

- Initial release of Tap Counter.
- Added up to 12 locally stored named counters.
- Added full-screen Focus mode with large tap target, decrement, undo, and lock.
- Added global undo, reset/delete confirmation, copy/share summary, optional haptics, and optional Screen Wake Lock.
- Added Japanese/English UI and self-contained standalone builds.
- Refined the desktop grid to use horizontal space better while preserving the compact mobile layout.
