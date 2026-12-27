## Change directories in the terminal {#terminal}

Open **Terminal**. A spinner appears while the shell starts. The remote directory is on the left and an interactive Bash session is on the right. If initialization times out, check that SSH is connected and select **Retry**. Try these commands in the shell.

```bash
cd ~/projects
pwd
```

If the directory exists, the left pane should match the output of `pwd` at the next prompt. A nested shell or a custom prompt can interrupt synchronization. After an SSH reconnect, check your path in the new shell. Commands are never replayed.

## Upload and download {#transfer}

Open **File transfer**. Your computer is on the left and the remote server is on the right. Navigate to the source and destination folders.

| Goal | Select | Direction |
|---|---|---|
| Upload a training script | Local file on the left | → To server |
| Download model weights | Remote file on the right | ← To computer |

Neither arrow is selected initially. Click an arrow to select it, click it again to clear it, or choose the opposite arrow. File selections remain. Start requires files and a direction. The direction stays locked while transferring or paused.

Confirm the direction and destination, then start the transfer. The progress area shows file count, bytes, speed and estimated time left.

![Local and remote folders with direction controls between them](shot:files)

## Resolve name conflicts {#conflict}

- **Overwrite** replaces the destination. The source stays unchanged.
- **Keep both** gives the incoming file a different name. Use it to compare model versions.
- **Skip** leaves the destination untouched and moves on. **Cancel** stops the batch and retains completed files.

The client writes a temporary file before committing the result. If the SFTP server lacks atomic replacement, keep both copies or use a new destination folder.

## Pause or interrupt {#pause}

Pause and resume within the same connection. Transfers continue while the window is in the tray. Submit unfinished transfers again after disconnecting or quitting.

Only regular files and directories are transferred. Symbolic links and devices are skipped. A folder listing is limited to 20,000 entries and a transfer to 50,000 items. Split large datasets into batches by subfolder.

## Open a remote file {#open}

Double-click a regular file in either remote list or right-click **Open with…**. SFTP downloads a cached copy. Choose a trusted local viewer for unknown extensions. Scripts are opened as text.

After saving, return to the client and let the file settle. Choose **Sync to server** or **Not now**. The client compares remote metadata and contents before replacing the original. Conflicts preserve local edits. Reopen the file and choose the local copy to reconsider, or upload separately from the folder under **Preferences → Files & cache**.

To inspect arrays, tables or images, right-click a remote file and choose **Research preview**. The app opens [Data & images](research.html#datasets) on the same server, fills in A, clears B and starts the preview. Add a second image in B for a [swipe comparison](research.html#images).

To inspect code history, right-click a remote project folder in Terminal or File transfer and select **Open in Git Graph**. See [branches, commits and diffs](git-graph.html#graph).

## Open a remote folder {#ide}

![Editor selector below the remote tree, with Bash on the right](shot:terminal)

In **Terminal**, browse to your folder on the left. Choose VS Code or PyCharm below the listing and select **Open remote folder**. The left pane determines which folder opens. Right-click the shell to copy, paste, clear, change directories or restart an exited session. Use `Ctrl+Shift+C` and `Ctrl+Shift+V` for the clipboard. `Ctrl+C` interrupts the command.

- **VS Code** requires OpenSSH and the Remote - SSH extension. With a key file or nonstandard port, the app asks before appending a dedicated Host entry to `~/.ssh/config`. Check your IDE’s SSH configuration and connection target.
- **PyCharm** needs a registered JetBrains Gateway. Initial setup may require deployment and licensing. You can specify a remote PyCharm installation directory in **Remote development**.

Editors establish independent SSH sessions and may require authentication again. The client does not pass your password or private key contents to the editor.

## Configure remote development {#editors}

Check your local editors in **Settings → Preferences → Remote development**. When a path is blank, the client searches the environment in this order.

| Local editor | First | Second | Last |
|---|---|---|---|
| VS Code | `VSCODE_PATH` | `VSCODE_HOME` | `PATH` |
| PyCharm | `PYCHARM_PATH` | `PYCHARM_HOME` | `PATH` |

![Remote development detects VS Code and shows that PyCharm still needs configuration](shot:ide)

To choose a version or resolve a missing editor, click **Browse** and select the local executable. An explicit path takes priority. Clear it to restore automatic detection. Click **Detect again** to check the result. After changing environment variables, you may need to quit from the tray and restart. The optional remote IDE directory takes a Linux path on the server.
