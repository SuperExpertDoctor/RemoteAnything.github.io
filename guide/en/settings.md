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
