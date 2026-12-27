## Language and layout {#language}

Choose Simplified Chinese or English from **Settings → 界面语言 / Language**. Use **View** to change the theme or restore the default layout. Drag dividers to resize the sidebar, terminal, file transfer and server manager panes.

Click **Collapse sidebar** above the navigation list to show icons only. **Expand sidebar** restores the previous width. The TensorBoard [filters](tensorboard.html#filters) collapse independently. The app remembers both choices across restarts.

Use **Preferences → Remote development** to check [VS Code and PyCharm paths](files.html#editors). In [Git Graph](git-graph.html#diff) you can also resize the history, file list and diff panes independently.

## Fonts and online indicator {#fonts}

Open **Settings → Preferences → Display & language**. Pick a **Chinese font** and an **English font** independently. The menus list compatible fonts installed on the local Windows or Linux computer. Check the mixed-language preview. Choices apply immediately and survive restarts. **Reset fonts** restores both defaults. Restart after installing new fonts. Unavailable faces fall back automatically. Terminal and code diffs keep their fixed-width layout.

![Separate font selectors, mixed-language preview and four corners for the online indicator](shot:appearance)

Click a corner preview to move the red dot. The default is bottom right. The dot requires at least one online server. Pending connections and retries alone leave it off. Windows supports native taskbar overlays at bottom right. Other corners use a composite icon. Pinning and grouping may affect its appearance.

## Training dashboard {#training}

Open **Settings → Preferences → Training dashboard → Open TensorBoard in**. Choose **In-app browser** to keep the original TensorBoard page next to the [built-in dashboard](tensorboard.html#dashboard) in the tab bar. This choice applies the next time you open TensorBoard.

![Choose the system default browser, the in-app browser, Google Chrome or Microsoft Edge](shot:browser)

You can also adjust the refresh interval, points per curve, charts per row and [cache size](tensorboard.html#cache). Clearing local metrics can require a fresh scan. Your remote training files remain in place.

## Vault and profiles {#vault}

The vault is enabled by default under **Settings → Preferences**. Credentials are remembered after a successful login with a saved profile. Selecting a matching entry fills both the connection settings and available credentials.

| Goal | Action |
|---|---|
| Use a temporary session | Decline to save the new connection |
| Pause vault use | Disable saving and automatic use. Existing secrets remain stored. Active sessions and reconnects continue |
| Clear only the secrets | In **Settings → Archives**, select the profile and forget its credentials |
| Remove the connection | Delete the profile. Host fingerprints and session logs remain separate |

Windows protects credentials with the current user’s DPAPI. Linux uses an unlocked Secret Service keyring. For a key file, the client remembers the path and available passphrase. Keep the original file. If the vault is unavailable, enter credentials manually.

## Manage profiles and snapshots {#archives}

Go to **Settings → Preferences → Archives**. Select **SSH profiles** or **Snapshots** at the top left.

![The Archives table shows the server name, account, port, connection status and available actions](shot:archives)

- Click **New profile** to enter connection details. To keep a temporary connection, choose **Save profile** on its row.
- Filter by name, host, user or port. Check the rows you want to remove and click **Clear selected**. **Select all** covers saved entries in the current results. Check the count again after changing filters.
- Deleting an active profile leaves the connection running as a temporary session. To keep the profile and remove only its credentials, use the row’s action menu.
- Switch to **Snapshots** to inspect saved monitoring data. You can select and clear snapshots independently of SSH profiles.

## Locate local data {#storage}

| Client | Data directory |
|---|---|
| Windows installed | `%LOCALAPPDATA%\RemoteAnything` |
| Linux DEB or AppImage | `$XDG_DATA_HOME/RemoteAnything` or, if unset, `~/.local/share/RemoteAnything` |
| Portable archives and standalone binaries | Beside the executable |

`archive/profiles` holds connection settings, trusted host fingerprints and preferences. Profiles may include addresses, usernames and private paths. Avoid posting this folder publicly.

## Limit log size {#logs}

Choose a server under **Settings → Logs**. Each host, user and SSH port combination has one `logs/server-*.log` covering connections, forwarding, alerts, terminal events and transfers. Session logs exclude terminal input and output text.

The default is **1024 KiB per file**, adjustable from **64 to 4096 KiB**. New entries are appended and the oldest complete entries are trimmed to stay in bounds. `logs/session.log` contains application events and legacy logs. Manage manual snapshots and remote training event files separately.

The app appends logs in the background. At the size limit it removes the oldest complete lines to make room. Pending buffers for inactive sessions are bounded. Resolve write failures promptly to avoid losing entries.

![Logs shows the selected source, storage usage, size limit and recent entries](shot:logs)

Change **Size limit** and click **Apply**. **Clear logs** at the top right affects the current source. **Clear log cache** at the bottom right affects all local logs.

## Tray and exit {#tray}

![Remember a preferred action when closing the main window](shot:close)

- **Minimize to system tray** keeps SSH, monitoring, forwarding and transfers active. Click the icon to restore the window. Right-click for the online count, settings and exit. Check hidden Windows notification icons first. With no tray, the client falls back to the taskbar.
- **Quit** closes the client and its connections. Press Esc to cancel. Reset a remembered choice in the window closing options under **Settings → Preferences**.
- Packaged builds can start in the tray at sign-in. Disable this before moving a portable build and enable it again at the new location. Launching another copy restores the existing window.

## SSH interruptions and notifications {#notifications}

Click the bell next to **Settings** at the lower left. [Git watches](git-graph.html#watch) add commit and push events to the inbox. SSH notifications cover connections, failed attempts, unreachable servers after an interruption and successful reconnections. Each SSH card shows the server name, user@IP, status and local event time. See the server’s [session log](#logs) for [process exits](processes.html#watch) and [idle GPU events](resources.html#alerts).

![SSH events in the inbox with a red dot on each unread card](shot:notice)

- A red dot on the **bell** indicates unread messages. A red dot on the **app icon** means at least one server is online.
- Opening the list preserves unread messages. Click a card to mark it as read, or choose **Mark all as read**. Click **×** to close the list.
- The broom clears all read and unread messages after confirmation. Session logs are kept. The inbox holds the latest 100 messages until you quit.
- With the window open, messages stay in the inbox. In the tray, the app uses system notifications. Click one to reopen the list. If the system blocks delivery, you can still check the inbox.

Manage alerts and retries under **Settings → Preferences → SSH connections**. Each server has an independent timer. Manual disconnects are silent.

![SSH connections lets you set the interruption threshold, recovery notices and maximum retries](shot:alert-settings)

The default alert threshold is 30 seconds (range 1–3,600). An earlier recovery avoids the interruption alert. The client retries five times by default (range 1–100) with delays capped at 48 seconds. If attempts run out first, it reports the failure immediately. Each interruption generates at most one failure notice. Recovery notices have their own switch.

## Clear logs, remove saved data or reset settings {#cleanup}

Choose an action under **Settings → Preferences**. The confirmation defaults to **Cancel**. **These actions cannot be undone.** Back up anything you need to keep.

| Location | Cleared or reset | Kept |
|---|---|---|
| Logs → Clear log cache | Local application and server logs, including pending entries | Log limits, profiles and remote training events. New entries continue to be logged |
| Archives → Reset saved data | All saved SSH profiles, associated credentials, task settings and monitoring snapshots | Active connections continue as temporary sessions. Host fingerprints, original key files, preferences, logs and remote files remain |
| General → Reset configuration | Language, theme, layout, startup, close behavior, SSH retries, editor paths, radar filters and cache preferences. Credential saving returns to its enabled default | Active connections, SSH profiles, credentials, host fingerprints, snapshots, logs and size limits |

![The confirmation lists which settings will reset and which data will remain](shot:confirm)

If credentials cannot be removed, the associated profiles are retained. Check folder permissions and unlock the system keyring before trying again.

## Preview cache {#cache}

Default limits are 512 MiB total, confirmation above 50 MiB per file and a 24-hour retention period. Active previews and unsynced edits are protected. Close your editor and back up edits before clearing the cache. External edits can grow files beyond the configured limit. Free space before downloading more files.


## Notification categories and quiet hours {#events}

After a remote operation, check its success or failure on the current panel. Failed process, port and Git actions also appear in the notification center. Open the bell to review the cause. Canceling a confirmation leaves the action unexecuted.

In **Settings → Preferences → Notifications**, choose SSH, Git, GPU idle, process exit, training, transfer, storage and GPU memory alerts separately. Quiet hours run from 22:00 until 08:00 local time and retain inbox messages. Allow critical alerts to keep system notifications for failed SSH, exited processes, invalid metrics and CUDA OOM. Clearing alerts keeps watches running.

**Resource alerts** uses free disk space, GPU memory utilization and consecutive samples. Defaults are 5 GiB, 98% and 3 samples. Configure [metric alerts](tensorboard.html#alerts) by run and tag. Text fields have a right-click editing menu. Password fields restrict copy and cut.
