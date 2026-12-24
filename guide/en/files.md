## Change directories in the terminal {#terminal}

Open **Terminal**. The remote directory is on the left and an interactive Bash session is on the right. Try these commands in the shell.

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
