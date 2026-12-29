Start with the job and the people sharing the server. Check resource history before acting on an alert. Press **F1** on desktop to open the guide for your current view. The screenshots use sample data.

## Task manager and launch methods {#tasks}

Open [Job queue](research.html#queue) to schedule jobs by GPU memory and time, or [Distributed](research.html#distributed) to check ranks, GPUs and Slurm IDs. Use [Experiments → Training](experiments.html#monitor) for a run’s metrics and text log.

Open **Process management → Task manager**. Expand a training job to see its workers and select it to inspect recent VRAM and RSS. Double-click for details. On compact screens open [Process monitor](#watch) for larger charts.

![Task manager groups jobs by their main process. Sample data shows GPU usage, memory and runtime.](shot:tasks)

| Question | Where to look |
|---|---|
| How many GPUs does it use? | Check GPU IDs. A GPU used by two workers in the same job counts once |
| Where did it start? | Inspect the mode and evidence in details. A dash (`-`) means the session, markers or process ancestry could not establish a launch method |
| Why is memory high? | Compare each worker's RSS. Shared pages may be counted multiple times. Whole-device utilization can also include other jobs |
| Is it still running? | Check **Task manager**, add a live [watch](#watch) or consult [Process history](#history) |

Use **Managed** to find scripts started here. **External** includes detected tmux and screen jobs and other training processes. A standalone nohup launch can leave no reliable marker. Check the [process list](#list) for individual PIDs before acting.

**History** includes ended jobs and failed starts. You can run a script again or remove its local record. For a verified managed job, **Restart** opens the script settings for review. After confirmation the client requests termination of the existing group. If the original job keeps running, the replacement is not started.

## Share a login and register folders {#members}

Suppose three people use one Linux account, `train`. Open **Users → Register folder** and assign `/data/team/lin` to one person. Leave the name empty to use `lin`. A person can have several project folders.

On first use the panel shows instructions and a **Register folder** button. Enter a name or part of a registered path in the search box. Directory search also finds members with no running jobs. Clear the search to show all members again.

![Members with their resource usage, registered directories and processes. Names and paths are examples](shot:team)

- The client uses the working directory to assign a job. Each connection can have up to 128 folders. The remote path is checked before registration. The app rejects duplicate, parent and child paths. If `/data/team/lin` is registered, leave `/data/team` and `/data/team/lin/run1` out. Check ambiguous or unassigned entries before making a decision.
- **Disk** measures directory space. **RSS** is resident host memory. **VRAM** is GPU memory. Disk scans have their own slower schedule.
- Select a member to inspect processes and open history. These labels are local. Server accounts and permissions stay unchanged. A regular account and root may see different sets of processes.

## Record and export process history {#history}

1. Enable recording under [Sampling & storage](settings.html#sampling) or use **Record history** for this server in **Process history**.
2. Choose the last 24 hours, 7 days, 30 days, the current month or a custom range. Filter by start time to find new jobs. Choose **Ran in range** to include training that started before the range.
3. Group by job or process, then filter by member, launch method or state. Inspect the time range, peaks and gaps in details.
4. Select **Export report**. Choose XLSX for a report, CSV for a spreadsheet or JSON for further analysis. Review usernames, script names and paths before sharing.

![Process history with date range, status, memory peaks and export action](shot:history)

Recording starts off. The client can miss jobs that finish between samples. Disconnects, closed clients and insufficient permissions can leave gaps. If a process is present at 10:00:05 and absent at the next valid sample at 10:00:10, the exit can only be placed within that interval. **Last seen** can also indicate a lost connection.

## Review an incident {#policies}

Imagine a job's resident memory stays above 32 GiB for 120 seconds. The rule opens an incident for review. In this local example, compare a brief spike, a sustained increase and a gap at the same threshold.

<div id="rule-demo"></div>

1. Select the notification or open **Incidents → Pending**. Search by job, person or rule. In a narrow window, open a row and return to the list when done.
2. Check the server, PID, job, rule version and trigger time. The solid line shows samples and the dashed line marks the threshold. For several conditions check if all or any are required.
3. Check workers in **Job details**. Optional [AI analysis](settings.html#ai) describes the evidence, uncertainties and a suggested next step. The model cannot execute commands.
4. Choose **Dismiss** if no action is needed. To request a stop, save a checkpoint, verify the target and impact, then confirm **Request exit**. Contact the owner when you lack authorization.

![Incidents with filters, a sample memory trend, the threshold, an analysis and the timeline. The example names and analysis are in Chinese](shot:incident)

[Rules](settings.html#rules) decide when to open an incident. [Incident alerts](settings.html#ai) control pop-ups. Clearing notifications leaves the incidents available.

## Inspect the activity log {#audit}

Use **Activity log** to review the timeline, affected jobs and action results. Follow an incident ID through detection, analysis, manual decisions and execution. A sent signal only confirms a request. Check the process list for the outcome. If a disconnect leaves an action unverified, reconnect and check the target's identity and current state before trying again.

## Run Python or Bash scripts {#launch}

1. Select a remote `.py` or `.sh` file, or enter its absolute path. Leave the working directory empty to use the script folder. Set the project root if the script expects dataset paths relative to it.
2. Wait for remote detection. Only available launchers can be selected. Refresh after changing directories. If neither is available, check PATH in the [remote terminal](files.html#terminal).
3. For Python, select a detected interpreter or enter its absolute path. The probe checks for Conda, Mamba, Micromamba, uv, Poetry, pip and common virtual environment locations. Finding a package manager does not imply the project environment exists. The selected Python executable runs the script. Shell scripts run with Bash.
4. Enter arguments such as `--epochs 80 --run-name "test 01"`. Pipes, redirects and command substitutions are not expanded here. Put more complex launch logic in your own Bash script.
5. Choose whether to watch the new PID automatically. Run the script and check **Task manager** for its PID, mode, working directory and status. Only a process verified as still running can be watched automatically.

![Starting train.py with a detected Conda environment, tmux and automatic monitoring](shot:launcher)

| Launcher | After disconnecting SSH | Output |
|---|---|---|
| tmux | The session stays alive | Use **View tmux** to attach read-only, **Output** to read the recent pane contents, or copy the attach command from details |
| nohup | The script can continue in the background | New launches keep two output segments of up to 256 KiB each in the remote user’s `~/.cache/remoteanything-output/`. View up to the last 32 KiB. Configure file logging for full training history |

Desktop retains up to 64 launch records per server. Reconnection checks the server boot ID, user, PID, start tick and task marker. Unverified records cannot control a process. Two complete samples without the original process mark it ended at the confirmation time. Re-enter script arguments after reopening the app. Launch records omit arguments and automation grants. After a timeout refresh the list before retrying.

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

In **Processes**, search by PID, parent PID, name or working directory. Enable **Process tree** to see the parent chain. Search preserves ancestors of matching rows. Other users’ processes are subject to server permissions. Double-click to copy details.

![Filter a process list and select a row to watch or stop it](shot:proc-list)

![Process details keep the directory visible and can be copied](shot:proc-details)

## Stop a process and authorize access {#end}

Save a checkpoint first. In **Task manager**, verify the script and PID and choose **Stop** for the managed group. For a single PID choose **End process** in **Processes** after checking its owner and start time. Confirm to send TERM. Force a stop only if a normal stop fails and you accept losing unsaved results.

The client rechecks the target. It skips protected processes, reused PIDs and changed port owners. The panel reports success or failure. Failures also appear in the [notification center](settings.html#events). Refresh to confirm that the process has exited.

Supported operations requiring extra privileges display the server and scope before proceeding. Cancel, or enter the remote user’s sudo password. A passwordless policy can accept an empty field. Authorization is limited to one request. The SSH login password is never reused automatically. Script launches and Git actions run as the current SSH user.

## Inspect and release ports {#ports}

In **Ports**, enter the remote and local TCP port numbers. You can leave one blank. Check to see the process name, PID and working directory. Double-click a readable folder to open it in [File transfer](files.html#transfer). On mobile, the port check applies to the server.

![Local and remote listener information with example data](shot:ports)

> **Releasing a port attempts to stop its listener. Unsaved data may be lost.** For a TensorBoard conflict, [choose a different port](tensorboard.html#ports) first. Stop a managed TensorBoard from its instance row.

Verify the owner, request a release and confirm. The client skips shared listeners and ambiguous or changed process identities. Run the check again to verify that the port is free.
