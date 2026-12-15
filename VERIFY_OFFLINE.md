# Offline verification

Tap Counter runs from a single HTML file. For a source checkout on Windows, run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-repository.ps1` with Node.js 24 installed. This builds and checks both variants. Skip the build if testing downloaded files.

## Files

- `dist/index.html` is the readable app. The root `tap-counter.html` is a byte-for-byte copy.
- `dist/index.self-extract.html` expands the same app in memory using `DecompressionStream`. Use the readable file in browsers without that API.

## Manual checks

Use a clean browser profile and sample data. Disconnect from the network or enable offline mode in DevTools **before** opening each file via `file://`. Repeat the following checks for both variants:

1. Verify that **Counter 1** starts at 0. Tap five times, then use **−1**. Expect 4. Open and close the card menu without changing the count.
2. Add a second counter starting at 3. Expect two counters and a total of 7. Move the second one up. If `localStorage` is available, reload the same file in the same browser and check the order and counts. With storage blocked, expect a warning and continue without reloading.
3. Open **Focus** on the counter at 4. Tap twice, press **Undo**, and check that it reads 5. Undo is global, so use it immediately after the change you intend to reverse.
4. Enable **Lock**. Check that tapping, **−1**, and **Undo** cannot change the value. Tab and Shift+Tab must not reach the hidden header, dashboard, or footer. Press Esc and verify that focus returns to the same card’s **Focus** button and that the dashboard works again.
5. Open **?** in both languages. Expand **アプリ情報** / **About this app** at the bottom of Help, then open **ライセンス全文** / **Full license text**. Check the version, UTC build time, and full MIT license against the embedded metadata and [LICENSE](LICENSE). The header should not show a version. Close Help using ×, the backdrop, and Esc on separate attempts.
6. At 320px width, confirm the introduction, local-processing indicator, and footer are hidden, but the toolbar, counters, and save status are accessible. On desktop check that the description, indicator, and footer are visible. Verify the footer version and the GitHub link destination without opening the external page. Help must scroll independently of the page.
7. At 351px width, edit a card to use a name of 40 consecutive `W` characters and a value of `99999`. Check that all five digits fit. Open its menu, verify that the close button is visible, then choose **Delete** and **Cancel**. The confirmation must fit without horizontal scrolling, and the counter must remain unchanged.
8. Inspect the Network panel. Loading and using the file, including opening the license, must not require HTTP or HTTPS requests.

Storage for local files varies by browser. Do not assume that a different file path, the other variant, or the hosted demo will reopen the same data. Vibration, wake lock, sharing, and clipboard access depend on device support and permissions. Repeat rapid tapping, Lock, Undo, and the adjacent controls on a physical phone before release.
