## Language and layout {#language}

Choose Simplified Chinese or English from **Settings → 界面语言 / Language**. Use **View** to change the theme or restore the default layout. Drag dividers to resize the sidebar, terminal, file transfer and server manager panes.

## Vault and profiles {#vault}

The vault is enabled by default under **Settings → Preferences**. Credentials are remembered after a successful login with a saved profile. Selecting a matching entry fills both the connection settings and available credentials.

| Goal | Action |
|---|---|
| Use a temporary session | Decline to save the new connection |
| Pause vault use | Disable saving and automatic use. Existing secrets remain stored. Active sessions and reconnects continue |
| Clear only the secrets | In **Settings → Archives**, select the profile and forget its credentials |
| Remove the connection | Delete the profile. Host fingerprints and session logs remain separate |

Windows protects credentials with the current user’s DPAPI. Linux uses an unlocked Secret Service keyring. For a key file, the client remembers the path and available passphrase. Keep the original file. If the vault is unavailable, enter credentials manually.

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

## Tray and exit {#tray}

![Remember a preferred action when closing the main window](shot:close)

- **Minimize to system tray** keeps SSH, monitoring, forwarding and transfers active. Click the icon to restore the window. Right-click for the online count, settings and exit. Check hidden Windows notification icons first. With no tray, the client falls back to the taskbar.
- **Quit** closes the client and its connections. Press Esc to cancel. Reset a remembered choice in the window closing options under **Settings → Preferences**.
- Packaged builds can start in the tray at sign-in. Disable this before moving a portable build and enable it again at the new location. Launching another copy restores the existing window.

## Interruptions and notifications {#notifications}

Under **Settings → Preferences → SSH connections**, interruptions are timed separately per server. Each unexpected interruption produces one alert after 30 seconds by default (1–3600 seconds). Recovery notices are independent. The default is five retries (1–100), with delays capped at 48 seconds. Exhaustion produces a final failure notice. Manual disconnects are silent.

![SSH interruption threshold and retry limit](shot:alert-settings)

While the window is open, the bell beside **Settings** collects SSH interruptions, recoveries, process exits and idle GPU alerts. A red dot on the bell means unread notifications. The dot on the application icon means at least one server is online.

![The notification list with a read action and a broom icon](shot:notice)

- Opening the list preserves unread messages. Select a message to read it and mark only that entry as read. Choose **View server** if the server is still available.
- **Mark all as read** keeps the messages. The broom immediately clears read and unread messages from the list. Session logs are separate. The list retains the latest 100 messages until you quit.
- When minimized to the tray, alerts use system notifications. Click a notification to reopen the list. If the system blocks delivery, restore the window to check your inbox. The client has no notification timer. Overwriting files and revealing credentials still require confirmation.

## Clear logs and reset saved data {#cleanup}

Open **Settings → Preferences** and choose one of the actions below. The confirmation defaults to **Cancel**. **Clearing data cannot be undone.** Back up anything you need to keep.

| Location | Cleared | Kept |
|---|---|---|
| Logs → Clear log cache | Local application and server logs, including pending entries | Log limits, profiles and remote training events. New entries continue to be logged |
| Archives → Reset saved data | All saved SSH profiles, associated credentials, task settings and monitoring snapshots | Active connections continue as temporary sessions. Host fingerprints, original key files, preferences, logs and remote files remain |

![Review the scope before resetting saved profiles](shot:archives)

If credentials cannot be removed, their profiles are retained. Check folder permissions and unlock your system keyring before retrying. For a single log, choose the server under **Settings → Logs** and click **Clear logs**.

## Preview cache {#cache}

Default limits are 512 MiB total, confirmation above 50 MiB per file and a 24-hour retention period. Active previews and unsynced edits are protected. Close your editor and back up edits before clearing the cache. External edits can grow files beyond the configured limit. Free space before downloading more files.
