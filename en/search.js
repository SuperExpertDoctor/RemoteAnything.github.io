window.sections = [
  [
    "index.html#download",
    "Quick start",
    "Choose a download",
    "For a first run, extract the portable archive into a writable folder and keep _runtime beside the executable. Double-click RemoteAnything.exe on Windows or run ./RemoteAnything from the extracted directory on Linux. Windows x64 · ZIP Linux x64 · tar.gz Prefer a Windows installer, DEB or AppImage? See installation options ."
  ],
  [
    "index.html#connect",
    "Quick start",
    "Connect your first server",
    "Have your Linux server's SSH details ready. Replace the example account and address with your own. In Connect to server , enter 192.0.2.10 for the address, train for the username and 22 for the SSH port. The name is optional. Select a password, private key file or pasted key. Click Connect to server and choose whether to save the profile. Verify the host fingerprint with the administrator on first use. When the status turns Online , click the address or the server tab. In Resources , wait for the first CPU and memory samples. Saved servers on the left and SSH fields on the right. All examples use demonstration data. The switch controls the connection. Clicking a green switch disconnects the server. To enter the workspace, click its address instead."
  ],
  [
    "index.html#experiment",
    "Quick start",
    "Open training charts",
    "Assume the remote Conda environment agentopsd has TensorBoard installed and the event files are in /home/train/projects/GeoOPSD/tf-logs . Open TensorBoard → Add log directory and choose Start and forward TensorBoard . Enter the environment and remote log path. Leave both ports on Automatic and select Start after saving . When the card shows Running , click Open in browser . The card displays the actual port mapping and the experiment name GeoOPSD . If the service is already running, forward the existing instance . If charts are empty, check the event files ."
  ],
  [
    "index.html#finish",
    "Quick start",
    "Finish a session",
    "Click × on the main window and choose Minimize to system tray to keep monitoring. To stop the app, choose Quit from the tray menu. Closing a server tab only hides that workspace."
  ],
  [
    "install.html#windows",
    "Installation",
    "Windows x64",
    "Download Best for Launch Setup EXE A regular workstation Run the installer, then use the Start menu Portable ZIP Fast startup with a self-contained folder Extract everything and run RemoteAnything.exe Single EXE Occasional use Open directly. It unpacks on each launch Desktop shortcuts and starting at sign-in are optional. Launching a second copy under the same OS account restores the existing window."
  ],
  [
    "install.html#linux",
    "Installation",
    "Linux x86_64",
    "Use a machine with a graphical desktop. Run the commands for your chosen package from the download directory. DEB package for compatible Debian or Ubuntu desktops. Start from the application menu or run remoteanything . sudo apt install ./RemoteAnything-amd64.deb Portable archive for a separate working folder. tar -xzf RemoteAnything-Portable-x64.tar.gz cd RemoteAnything ./RemoteAnything AppImage requires execute permission. chmod +x RemoteAnything-x86_64.AppImage ./RemoteAnything-x86_64.AppImage The standalone Linux binary also needs execute permission. For Chinese text, install a font such as Noto Sans CJK SC."
  ],
  [
    "install.html#server",
    "Installation",
    "Remote requirements",
    "Basic monitoring requires Linux, SSH, Python 3 and readable /proc data. The terminal uses Bash. NVIDIA metrics require nvidia-smi on the server. Other tools can work without a GPU. File transfer requires the SFTP subsystem. Port mapping requires TCP forwarding on the SSH server. Starting TensorBoard requires Conda on the server and TensorBoard in the selected environment. Forwarding an existing service does not start another instance."
  ],
  [
    "install.html#upgrade",
    "Installation",
    "Verify and upgrade",
    "Download SHA256SUMS.txt from the same release. Compare the hash for the exact filename. Examples for Windows PowerShell and Linux follow. Get-FileHash .\\RemoteAnything-Setup-x64.exe -Algorithm SHA256 sha256sum RemoteAnything-amd64.deb Quit from the tray before upgrading. For portable builds, preserve archive and logs and extract the matching runtime and executable together. Check data locations before changing package type. Moving to a different computer may require entering your credentials again."
  ],
  [
    "install.html#maintenance",
    "Installation",
    "Windows maintenance",
    "Finish transfers and quit from the tray. Reopening the installer checks your account’s installation record. Update an older build or repair the same build. Downgrades are blocked. You can also start the uninstaller. Updates preserve data and uninstall keeps it by default. Back up local edits before explicitly removing the preview cache. Portable builds remain separate."
  ],
  [
    "ssh.html#auth",
    "SSH & servers",
    "Choose a sign-in method",
    "Enter the address , username and SSH port separately. Do not paste train@host:22 into the address box. A blank name becomes IP-User-Port , for example 192.0.2.10-train-22 . Method What to enter Notes Password SSH password Use the remote account password Private key file Local private key Do not select a .pub file. Enter a passphrase if encrypted Pasted private key Entire key text Include BEGIN and END lines, plus a passphrase if encrypted RSA, Ed25519 and ECDSA keys in OpenSSH or PEM format are supported. Leave the Key passphrase blank for unencrypted keys. On the first connection, confirm the host fingerprint with your administrator."
  ],
  [
    "ssh.html#profiles",
    "SSH & servers",
    "Profiles and autofill",
    "When prompted, choose whether to save the new connection. Select No for a temporary session. Saved profiles remember credentials only after successful authentication with the vault enabled. Type at least four characters in the name, address, username, port or key path field to see suggestions. You can also click an offline address on the left. Selecting a profile fills in the connection and available credentials. Passwords, private keys and passphrases are masked and excluded from suggestions. File login still needs the original key file. Changing the host, user, SSH port or sign-in method clears filled secrets. Click a server name to rename it or clear the name to restore the default. Manage the credential vault and profiles"
  ],
  [
    "ssh.html#multiple",
    "SSH & servers",
    "Connect multiple servers",
    "Open Servers in the top bar. Select a host or user to include all ports underneath, or select individual ports. Check the table, click Connect selected and complete each sign-in. Server tree and connection table with matching selections The same host, user and port reuse an active connection. Different users or ports get separate tabs. A DNS name and IP address can be treated as separate hosts. Control Result Switch in My servers Connect, disconnect or cancel a retry without leaving the page Online server address Enter its workspace × on a tab Hide the workspace and keep the connection and tasks Monitor all Combine data from multiple servers"
  ],
  [
    "ssh.html#retry",
    "SSH & servers",
    "Reconnecting",
    "A red dot means at least one server is online. Windows also receives a taskbar badge request. Pending connections alone do not count. By default retries follow delays of 3, 6, 12, 24 and 48 seconds. After five failures the app stops and alerts you. Adjust alert and retry settings as needed. Manual disconnects, authentication failures and host key mismatches require manual action. The app resumes sampling and tries to restore TensorBoard tasks. Automatic ports may change. Terminals start new sessions without replaying commands. Restart incomplete transfers manually."
  ],
  [
    "resources.html#charts",
    "Resources & GPU radar",
    "Read the charts",
    "Open Resources on a server tab. Select the last 1, 5, 15 or 60 minutes and hover to see measured values. The charts use shape-preserving PCHIP interpolation. Values between samples are estimates. Resource monitor with network traffic, storage by filesystem and CPU readings Metric What it measures CPU and system memory Host totals. For one program, use Process monitor GPU utilization and VRAM Per GPU. High memory use can coexist with low compute utilization Receive and send Combined rates across non-loopback interfaces, including other processes and virtual interfaces Storage One bar per filesystem, split into used, available and reserved space The first network reading needs a second sample. A gap after a counter reset or missing reading does not imply zero traffic. Plan dataset and checkpoint storage around Available space."
  ],
  [
    "resources.html#radar",
    "Resources & GPU radar",
    "Find a free GPU",
    "Open Monitor all → GPU radar for all online servers, or open the radar inside one server tab. Enter a model keyword such as 4090 , set minimum free memory to 16 GiB and select Idle . Check the host, GPU index and free memory. Double-click a row to open that server. Filter GPUs by model, free memory, utilization and state"
  ],
  [
    "resources.html#alerts",
    "Resources & GPU radar",
    "Set idle alerts",
    "The default limits are 5% utilization and 1 GiB used memory. Set both thresholds and enable Idle GPU alerts . Alerts cover all online servers and respect the model and minimum free memory filters. A GPU must qualify twice in a row. It won't trigger repeated alerts while idle. Unknown utilization or memory suppresses an alert. Keep the app running, for example in the system tray. An alert does not reserve the device. Check availability before launching a job."
  ],
  [
    "tensorboard.html#mode",
    "TensorBoard",
    "Choose a mode",
    "After SSH connects, open TensorBoard on the server tab. Each task has its own log directory and port mapping. You can monitor multiple experiments on several machines. Situation Mode When stopped Logs exist, but the service needs starting Start and forward TensorBoard Stops the managed instance and its tunnel TensorBoard is already running Forward existing TensorBoard Closes the tunnel and leaves the service running"
  ],
  [
    "tensorboard.html#launch",
    "TensorBoard",
    "Start a new instance",
    "Click Add log directory . This example uses TensorBoard from the agentopsd environment to read logs for GeoOPSD. Adding a directory with independent automatic port options Field Example and meaning Task name Blank uses the parent directory name, GeoOPSD here Conda path Blank for discovery or specify the remote ~/miniconda3/bin/conda executable Conda environment agentopsd or an absolute environment path Remote log folder /home/train/projects/GeoOPSD/tf-logs , containing event files or per-run subdirectories Remote port Listening port on the server Local port The port the local browser connects to Check Start after saving and save. Once the task is Running , select Open in browser . The card's TensorBoard path shows the Conda environment. The Log directory is where training writes events. A running experiment with its port mapping, log folder and process status"
  ],
  [
    "tensorboard.html#forward",
    "TensorBoard",
    "Forward an existing instance",
    "Choose Forward existing TensorBoard and enter the remote port if known. The local port can remain automatic. Remote discovery looks for instances owned by the current user. Choose a port if there are multiple instances. If none are found, the app tries 6006 . With 6006 (remote) → 16006 (local) , the browser opens http://127.0.0.1:16006/ . SSH forwards the traffic to port 6006 on the remote loopback interface. Use the actual URL on the task card."
  ],
  [
    "tensorboard.html#ports",
    "TensorBoard",
    "Change ports",
    "Under … → Edit task , set each port independently. Clear Automatic to enter a number from 1 to 65535. Automatic allocation tries the previous port first. A conflict on a fixed port requires a different choice. Two servers can both use 6006 remotely. Assign different local ports, such as 16006 and 16007 . Use … → Change ports on a running task. A local port change tests a new tunnel first. Changing a managed remote port requires confirming a restart. Use Check ports to identify the owner. Prefer a free port. See port and process controls if you need to release one."
  ],
  [
    "tensorboard.html#guide",
    "TensorBoard",
    "Use the connection guide",
    "Select Connection guide for the actual host, ports, URL and manual startup and forwarding commands. While the app's tunnel is active, just open the browser. Stop the task before running a manual tunnel on the same port."
  ],
  [
    "processes.html#gpu",
    "Processes & tasks",
    "Read the GPU process table",
    "Open Process monitor . Each PID appears once per server, even when a process uses several GPUs. PID Name GPUs VRAM Memory 4491 python 1/2 444 MiB/462 MiB 3872 MiB PID 4491 uses 444 MiB on GPU 1 and 462 MiB on GPU 2. The last column shows resident system memory (RSS). A dash indicates unavailable data. The table lists processes reported by the NVIDIA driver. Find CPU-only processes under Task manager → Process control ."
  ],
  [
    "processes.html#watch",
    "Processes & tasks",
    "Watch a training job",
    "Double-click a row to watch its PID. You can also add a rule by process name, script name fragment, PID or working directory. Directory matching includes subdirectories and uses the current working directory of the process. Select the rule, processes and time range below the list. Both charts start empty. The first sample gives you a single point. The left chart sums VRAM across GPUs for each process. The right chart tracks RSS. A flat line can mean stable allocations. Check the latest sample time, CPU and I/O activity to see whether work is progressing. Multiple watch rules and the selected process history Rules track processes owned by the SSH user. After the first match, PID and start time identify the original process. An alert requires two complete samples confirming exit. Low activity, changing directory or a lost connection alone cannot trigger an exit alert. Exits during a disconnect may go undetected. Each server supports 16 rules and up to 64 history series. Narrow a rule that matches over 256 processes. Removing a rule leaves the training job running."
  ],
  [
    "processes.html#ports",
    "Processes & tasks",
    "Inspect or free a port",
    "Open Task manager → Ports . Enter remote and local TCP ports in the table. Only port numbers are editable. Click Check ports at the bottom right to populate PID, name and working directory. Permissions can limit visibility. Double-click a valid directory to open it in file transfer. Port checks show remote and local listeners separately Freeing a port can terminate a process. Check the machine, PID and directory first. For a TensorBoard conflict, try changing the mapping . Stop a managed instance from its own task card."
  ],
  [
    "processes.html#end",
    "Processes & tasks",
    "Manage remote processes",
    "Refresh the process list under Task manager → Process control . Filter your remote account’s processes by PID, name or directory. Select a row to add a watch. If you need to stop a job, save a checkpoint, request termination and review the confirmation. Force termination only if normal shutdown fails and you can accept data loss."
  ],
  [
    "files.html#terminal",
    "Terminal & files",
    "Change directories in the terminal",
    "Open Terminal . The remote directory is on the left and an interactive Bash session is on the right. Try these commands in the shell. cd ~/projects pwd If the directory exists, the left pane should match the output of pwd at the next prompt. A nested shell or a custom prompt can interrupt synchronization. After an SSH reconnect, check your path in the new shell. Commands are never replayed."
  ],
  [
    "files.html#transfer",
    "Terminal & files",
    "Upload and download",
    "Open File transfer . Your computer is on the left and the remote server is on the right. Navigate to the source and destination folders. Goal Select Direction Upload a training script Local file on the left → To server Download model weights Remote file on the right ← To computer Confirm the direction and destination, then start the transfer. The progress area shows file count, bytes, speed and estimated time left. Local and remote folders with direction controls between them"
  ],
  [
    "files.html#conflict",
    "Terminal & files",
    "Resolve name conflicts",
    "Overwrite replaces the destination. The source stays unchanged. Keep both gives the incoming file a different name. Use it to compare model versions. Skip leaves the destination untouched and moves on. Cancel stops the batch and retains completed files. The client writes a temporary file before committing the result. If the SFTP server lacks atomic replacement, keep both copies or use a new destination folder."
  ],
  [
    "files.html#pause",
    "Terminal & files",
    "Pause or interrupt",
    "Pause and resume within the same connection. Transfers continue while the window is in the tray. Submit unfinished transfers again after disconnecting or quitting. Only regular files and directories are transferred. Symbolic links and devices are skipped. A folder listing is limited to 20,000 entries and a transfer to 50,000 items. Split large datasets into batches by subfolder."
  ],
  [
    "files.html#open",
    "Terminal & files",
    "Open a remote file",
    "Double-click a regular file in either remote list or right-click Open with… . SFTP downloads a cached copy. Choose a trusted local viewer for unknown extensions. Scripts are opened as text. After saving, return to the client and let the file settle. Choose Sync to server or Not now . The client compares remote metadata and contents before replacing the original. Conflicts preserve local edits. Reopen the file and choose the local copy to reconsider, or upload separately from the folder under Preferences → Files & cache ."
  ],
  [
    "files.html#ide",
    "Terminal & files",
    "Open a remote folder",
    "Editor selector below the remote tree, with Bash on the right In Terminal , browse to your folder on the left. Choose VS Code or PyCharm below the listing and select Open remote folder . The left pane determines which folder opens. Right-click the shell to copy, paste, clear, change directories or restart an exited session. Use Ctrl+Shift+C and Ctrl+Shift+V for the clipboard. Ctrl+C interrupts the command. VS Code requires a valid installation on PATH, OpenSSH and Remote - SSH. With a key file or nonstandard port, the app asks before appending a dedicated Host entry to ~/.ssh/config . Check your IDE’s SSH config and the actual connection target. PyCharm needs a valid launcher on PATH and a registered JetBrains Gateway. Initial setup may require deployment and licensing. Specify a remote PyCharm installation directory under Preferences → Remote development if needed. IDEs establish independent SSH sessions and may require authentication again. The client does not pass your password or private key contents to the IDE. Check disabled entries under Remote development and detect again. After changing PATH, you may need to quit and restart the app."
  ],
  [
    "prompts.html#ssh",
    "Prompt Template",
    "SSH access",
    "Open Prompt Template on a server tab or pick a server under Monitor all . Choose SSH access . The preview includes the host, account, SSH port and authentication method. The prompt asks an AI tool on your machine to verify the fingerprint, connect and report the current user, host and working directory. Copy prompt only writes to your clipboard. RemoteAnything does not contact an AI service or run the prompt. Use a trusted tool with access to your local terminal."
  ],
  [
    "prompts.html#tensorboard",
    "Prompt Template",
    "Local TensorBoard",
    "Choose Local TensorBoard and select a saved experiment or Custom experiment . Enter the Conda environment and remote log directory for a new experiment. Leave the Conda binary blank for discovery. Select automatic or fixed ports independently. Review the preview. A running task includes its actual mapping and instructions to verify and reuse it. Forward-only tasks preserve the existing remote service. Copy the prompt into a local AI tool. It asks the tool to check the HTTP response, return a clickable local link and mapping, and explain how to stop the session. TensorBoard prompt with an example server and hidden credentials"
  ],
  [
    "prompts.html#secrets",
    "Prompt Template",
    "Control credential disclosure",
    "Secrets default to <redacted> . Prefer a local SSH agent, key path or interactive authentication. If you need the full credentials, verify the recipient before confirming Include credentials . Sign-in method Information included after confirmation Password Login password Pasted key Private key text and passphrase Key file Path and passphrase. Confirm Include private key text separately to read the file The app can use an active connection or an available saved credential when the vault is enabled. Copying, leaving the page or waiting 60 seconds masks the preview again. This cannot revoke copied or pasted data . Clipboard history, sync services, AI logs and chats may retain copies. Never post full prompts in issue reports."
  ],
  [
    "settings.html#language",
    "Settings, tray & logs",
    "Language and layout",
    "Choose Simplified Chinese or English from Settings → 界面语言 / Language . Use View to change the theme or restore the default layout. Drag dividers to resize the sidebar, terminal, file transfer and server manager panes."
  ],
  [
    "settings.html#vault",
    "Settings, tray & logs",
    "Vault and profiles",
    "The vault is enabled by default under Settings → Preferences . Credentials are remembered after a successful login with a saved profile. Selecting a matching entry fills both the connection settings and available credentials. Goal Action Use a temporary session Decline to save the new connection Pause vault use Disable saving and automatic use. Existing secrets remain stored. Active sessions and reconnects continue Clear only the secrets In Settings → Archives , select the profile and forget its credentials Remove the connection Delete the profile. Host fingerprints and session logs remain separate Windows protects credentials with the current user’s DPAPI. Linux uses an unlocked Secret Service keyring. For a key file, the client remembers the path and available passphrase. Keep the original file. If the vault is unavailable, enter credentials manually."
  ],
  [
    "settings.html#storage",
    "Settings, tray & logs",
    "Locate local data",
    "Client Data directory Windows installed %LOCALAPPDATA%\\RemoteAnything Linux DEB or AppImage $XDG_DATA_HOME/RemoteAnything or, if unset, ~/.local/share/RemoteAnything Portable archives and standalone binaries Beside the executable archive/profiles holds connection settings, trusted host fingerprints and preferences. Profiles may include addresses, usernames and private paths. Avoid posting this folder publicly."
  ],
  [
    "settings.html#logs",
    "Settings, tray & logs",
    "Limit log size",
    "Choose a server under Settings → Logs . Each host, user and SSH port combination has one logs/server-*.log covering connections, forwarding, alerts, terminal events and transfers. Session logs exclude terminal input and output text. The default is 1024 KiB per file , adjustable from 64 to 4096 KiB . New entries are appended and the oldest complete entries are trimmed to stay in bounds. logs/session.log contains application events and legacy logs. Manage manual snapshots and remote training event files separately."
  ],
  [
    "settings.html#tray",
    "Settings, tray & logs",
    "Tray and exit",
    "Remember a preferred action when closing the main window Minimize to system tray keeps SSH, monitoring, forwarding and transfers active. Click the icon to restore the window. Right-click for the online count, settings and exit. Check hidden Windows notification icons first. With no tray, the client falls back to the taskbar. Quit closes the client and its connections. Press Esc to cancel. Reset a remembered choice in the window closing options under Settings → Preferences . Packaged builds can start in the tray at sign-in. Disable this before moving a portable build and enable it again at the new location. Launching another copy restores the existing window."
  ],
  [
    "settings.html#notifications",
    "Settings, tray & logs",
    "Interruptions and notifications",
    "Under Settings → Preferences → SSH connections , interruptions are timed separately per server. Each unexpected interruption produces one alert after 30 seconds by default (1–3600 seconds). Recovery notices are independent. The default is five retries (1–100), with delays capped at 48 seconds. Exhaustion produces a final failure notice. Manual disconnects are silent. SSH interruption threshold and retry limit While the window is open, the bell beside Settings collects SSH interruptions, recoveries, process exits and idle GPU alerts. A red dot on the bell means unread notifications. The dot on the application icon means at least one server is online. The notification list with a read action and a broom icon Opening the list preserves unread messages. Select a message to read it and mark only that entry as read. Choose View server if the server is still available. Mark all as read keeps the messages. The broom immediately clears read and unread messages from the list. Session logs are separate. The list retains the latest 100 messages until you quit. When minimized to the tray, alerts use system notifications. Click a notification to reopen the list. If the system blocks delivery, restore the window to check your inbox. The client has no notification timer. Overwriting files and revealing credentials still require confirmation."
  ],
  [
    "settings.html#cleanup",
    "Settings, tray & logs",
    "Clear logs and reset saved data",
    "Open Settings → Preferences and choose one of the actions below. The confirmation defaults to Cancel . Clearing data cannot be undone. Back up anything you need to keep. Location Cleared Kept Logs → Clear log cache Local application and server logs, including pending entries Log limits, profiles and remote training events. New entries continue to be logged Archives → Reset saved data All saved SSH profiles, associated credentials, task settings and monitoring snapshots Active connections continue as temporary sessions. Host fingerprints, original key files, preferences, logs and remote files remain Review the scope before resetting saved profiles If credentials cannot be removed, their profiles are retained. Check folder permissions and unlock your system keyring before retrying. For a single log, choose the server under Settings → Logs and click Clear logs ."
  ],
  [
    "settings.html#cache",
    "Settings, tray & logs",
    "Preview cache",
    "Default limits are 512 MiB total, confirmation above 50 MiB per file and a 24-hour retention period. Active previews and unsynced edits are protected. Close your editor and back up edits before clearing the cache. External edits can grow files beyond the configured limit. Free space before downloading more files."
  ],
  [
    "help.html#ssh",
    "Troubleshooting",
    "SSH fails to connect",
    "Check the address, user and SSH port first. For authentication failures, check the sign-in method and key path. Encrypted keys require the key passphrase. If a host fingerprint changes, ask the administrator to confirm the host identity before proceeding. Automatic reconnect applies after a successful login. A local port conflict can break one TensorBoard tunnel while SSH remains online."
  ],
  [
    "help.html#metrics",
    "Troubleshooting",
    "Missing GPU data or charts",
    "Run these commands on the remote server with the same account. python3 --version nvidia-smi If nvidia-smi fails, ask the administrator to check driver availability and GPU visibility. For empty process charts, add a watch , check for matches and wait for two samples. Network throughput measures server traffic. Check probe latency for SSH responsiveness."
  ],
  [
    "help.html#events",
    "Troubleshooting",
    "TensorBoard shows no curves",
    "If the page does not open , check the SSH connection and task status. Open the URL again from the task card. Automatic reconnection can change the local port. For conflicts, inspect the listener . If the page opens without runs , verify the environment and log directory on the server. Replace the sample values below. conda activate agentopsd python -m tensorboard.main --version find /home/train/projects/GeoOPSD/tf-logs -name 'events.out.tfevents.*' -print | head If no files appear, check the training output path, permissions and event writer. Otherwise confirm that the task points to a directory containing these files and the training code writes the expected metrics. Local session log limits do not affect training events."
  ],
  [
    "help.html#transfer",
    "Troubleshooting",
    "File transfer fails",
    "An SSH login can succeed even if SFTP is disabled. Check destination permissions and free space. If only overwrites fail, try keeping both files . After a disconnect, check completed files before resubmitting the rest."
  ],
  [
    "help.html#window",
    "Troubleshooting",
    "The window disappeared",
    "Launch RemoteAnything again to restore the existing instance for your account, or click its icon in the tray. See tray and exit to restore the closing prompt."
  ],
  [
    "help.html#report",
    "Troubleshooting",
    "Report a problem",
    "Include the desktop OS, app version, package type, steps, expected result and actual result in GitHub Issues . Include only relevant lines of the session log . Redact names, addresses and private paths. Never include passwords, keys, passphrases or the profile directory."
  ]
];
