## SSH fails to connect {#ssh}

Check the address, user and SSH port first. For authentication failures, check the sign-in method and key path. Encrypted keys require the key passphrase. If a host fingerprint changes, ask the administrator to confirm the host identity before proceeding.

[Automatic reconnect](ssh.html#retry) applies after a successful login. A local port conflict can break one TensorBoard tunnel while SSH remains online.

## Missing GPU data or charts {#metrics}

Run these commands on the remote server with the same account.

```bash
python3 --version
nvidia-smi
```

- If `nvidia-smi` fails, ask the administrator to check driver availability and GPU visibility.
- For empty process charts, [add a watch](processes.html#watch), check for matches and wait for two samples.
- When Upload reads `0 B/s`, check the [SSH badge](resources.html#connection). A healthy connection can be idle. If you see a dash, wait for another sample or check the host environment.

## TensorBoard shows no curves {#events}

**If the open buttons are disabled**, start the instance and wait for the service and the tunnel to become ready. Port forwards without a log directory have no dashboard. Add a log directory for a dashboard view.

**If tmux fails to start**, inspect the details. Version 1.7.0 addresses the older `unknown option -- e` error. Use [Direct SSH](tensorboard.html#mode) if the server lacks tmux. For an existing service, refresh and [restore the connection](tensorboard.html#recover).

**If the page does not open**, check the SSH connection and task status. Open the URL again from the task card. Automatic reconnection can change the local port. For conflicts, [inspect the listener](processes.html#ports).

**If the page opens without runs**, verify the environment and log directory on the server. Replace the sample values below.

```bash
conda activate agentopsd
python -m tensorboard.main --version
find /home/train/projects/GeoOPSD/tf-logs -name 'events.out.tfevents.*' -print | head
```

If no files appear, check the training output path, permissions and event writer. Otherwise confirm that the task points to a directory containing these files and the training code writes the expected metrics. Local session log limits do not affect training events.

**If a choice of services appears**, check the directory, PID and port in the instance details. [Inspect related processes](tensorboard.html#related) to identify event writers. Leave training running if you only need the browser view.

**If text does not become a table**, switch to the original. Plain notes, duplicate keys and incomplete JSON may stay as text. Load the full record when available and try the [configuration example](tensorboard.html#text).

## Missing training data {#training}

Check whether you selected a live run or a saved archive. An archive can only show evidence saved with it. For a live run, open [Configure](experiments.html#monitor) and check each source independently.

| Symptom | What to check |
|---|---|
| No scalars yet | Verify the event directory and run. The worker may still be loading data. Link a text log or a worker first |
| CPU empty at first | The calculation needs two valid readings. Wait one more interval |
| Blank RSS or GPU memory | Check PID identity, account permissions and GPU process reporting. Host totals include unrelated activity |
| Log stopped moving | Select the active plain text file and resume following it. Check output buffering, permissions, file rotation and SSH |
| A new run reused a folder | Archive the previous batch and choose a new batch with the correct workers |
| An event is reviewed but still active | Review records your action. Recovery needs new observations. See [server policies](processes.html#policies) for host rules |

![Linked workers and their text log remain available before the first scalar. Demonstration data.](shot:run-waiting)

## AI connection test fails {#ai}

Check that the HTTPS endpoint supports Chat Completions. If model discovery fails, enter the full model name. Check account quota and access, then retest before enabling [AI management](settings.html#ai). Remove API keys and credentials from screenshots and bug reports.

## Git Graph cannot find the repository {#git}

Check the active server tab and remote path. For **Path not found**, use **Browse** to check the folder and capitalization. For **Git repository not found**, choose the project root containing `.git` or open the parent repository when prompted. See [Git Graph troubleshooting](git-graph.html#errors).

## File transfer fails {#transfer}

An SSH login can succeed even if SFTP is disabled. Check destination permissions and free space. If only overwrites fail, try [keeping both files](files.html#conflict). After a disconnect, check completed files before resubmitting the rest.

## The window disappeared {#window}

Launch RemoteAnything again to restore the existing instance for your account, or click its icon in the tray. See [tray and exit](settings.html#tray) to restore the closing prompt.

## Report a problem {#report}

Include the desktop OS, app version, package type, steps, expected result and actual result in [GitHub Issues](https://github.com/SuperExpertDoctor/RemoteAnything/issues). Include only relevant lines of the [session log](settings.html#logs). Redact names, addresses and private paths. Never include passwords, keys, passphrases or the profile directory.
