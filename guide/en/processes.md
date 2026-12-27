**Process management** brings monitoring, processes, launch history and ports together for the current server. Select **Run script** to start a training job. Open **Monitor** or **Processes** for an existing job. Use the question mark or F1 for the active tab.

## Run Python or Bash scripts {#launch}

1. Select a remote `.py` or `.sh` file, or enter its absolute path. Leave the working directory empty to use the script folder. Set the project root if the script expects dataset paths relative to it.
2. Wait for remote detection. Only available launchers can be selected. Refresh after changing directories. If neither is available, check PATH in the [remote terminal](files.html#terminal).
3. For Python, select a detected interpreter or enter its absolute path. The probe checks for Conda, Mamba, Micromamba, uv, Poetry, pip and common virtual environment locations. Finding a package manager does not imply the project environment exists. The selected Python executable runs the script. Shell scripts run with Bash.
4. Enter arguments such as `--epochs 80 --run-name "test 01"`. Pipes, redirects and command substitutions are not expanded here. Put more complex launch logic in your own Bash script.
5. Choose whether to watch the new PID automatically. Run the script and check **Launch history** for its PID, mode, working directory and status. Only a process verified as still running can be watched automatically.

![Starting train.py with a detected Conda environment, tmux and automatic monitoring](shot:launcher)

| Launcher | After disconnecting SSH | Output |
|---|---|---|
| tmux | The remote session stays alive | Copy the attach command from details into the terminal. Press Ctrl+B, release, then D to detach |
| nohup | The script can continue in the background | Standard output and error are discarded. Configure file logging in the script if needed |

Launch history keeps up to 64 entries for this session. A successful start does not predict whether training will finish. For early exits, check the arguments, interpreter, working directory and training logs. After a timeout refresh the process list before retrying.

## Read the GPU table {#gpu}

**Monitor** groups GPUs by PID. Here the process uses 444 MiB on GPU 1 and 462 MiB on GPU 2. Host resident memory (RSS) appears once.

| PID | Name | GPUs | GPU memory (MiB) | RSS (MiB) |
|---|---|---|---|---|
| 4491 | python | 1/2 | 444 / 462 | 3872 |

A dash means that no value was available. This table only includes processes reported by the NVIDIA driver. For CPU-only jobs use [Processes](#list).

## Watch a training process {#watch}

1. Double-click a GPU process or select a row and watch its PID. You can also add rules by name, script, PID or remote working directory. Folder matching includes subdirectories.
2. Pick a rule and time window. Charts remain empty until the first sample, which appears as a single point.
3. The left chart sums GPU memory across cards per process. The right chart shows host RSS. If memory stays flat, check the last sample time, CPU and I/O to assess activity.

![Two watches and the selected process’s GPU memory and host RSS history](shot:process)

Watches track processes owned by the current SSH user. After the first match, PID and start time identify the process. An exit is recorded after two complete samples confirm it. Low activity, a temporary disconnect or a directory change alone cannot trigger an exit. Exits during a disconnect may be missed.

Each server supports 16 rules and up to 64 historical series. Narrow rules that match over 256 processes. Removing a rule leaves the process running.

## Find a process and inspect details {#list}

In **Processes**, filter by PID, name or working directory. Start with your own processes. Selecting all users still respects server permissions. Double-click for copyable details. Long values wrap in their column, and longer lists scroll.

![Filter a process list and select a row to watch or stop it](shot:proc-list)

![Process details keep the directory visible and can be copied](shot:proc-details)

## Stop a process and authorize access {#end}

Save a checkpoint first. In **Processes** or **Launch history**, verify the server, user, PID and start time. Select **End process** and confirm to send TERM. Force a stop only if a normal stop fails and you accept losing unsaved results. Stopping a verified, detached job group created by the client may stop its children as well.

The client rechecks the target. It skips protected processes, reused PIDs and changed port owners. The panel reports success or failure. Failures also appear in the [notification center](settings.html#events). Refresh to confirm that the process has exited.

Supported operations requiring extra privileges display the server and scope before proceeding. Cancel, or enter the remote user’s sudo password. A passwordless policy can accept an empty field. Authorization is limited to one request. The SSH login password is never reused automatically. Script launches and Git actions run as the current SSH user.

## Inspect and release ports {#ports}

In **Ports**, enter the remote and local TCP port numbers. You can leave one blank. Check to see the process name, PID and working directory. Double-click a readable folder to open it in [File transfer](files.html#transfer). On mobile, the port check applies to the server.

![Local and remote listener information with example data](shot:ports)

> **Releasing a port attempts to stop its listener. Unsaved data may be lost.** For a TensorBoard conflict, [choose a different port](tensorboard.html#ports) first. Stop a managed TensorBoard from its instance row.

Verify the owner, request a release and confirm. The client skips shared listeners and ambiguous or changed process identities. Run the check again to verify that the port is free.
