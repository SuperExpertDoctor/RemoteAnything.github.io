## Choose a launch mode {#mode}

On a server tab, open **TensorBoard → Add log directory**. Choose a launch mode for each directory based on how long you want the service to run.

| Use case | Mode | After SSH disconnects |
|---|---|---|
| Leave the server running overnight | **Persistent tmux** | TensorBoard stays on the server. Restore the tunnel before using its local URL |
| Work only while connected, or use a host without tmux | **Direct SSH** | The service started by the client ends with the session |
| Access a service that is already running | **Forward existing TensorBoard** | Forwarding stops and the existing service keeps running |

For the first two modes, specify a remote log directory and a Conda environment with TensorBoard installed. Stop a task before changing its mode in the details panel or under **… → Edit task**.

## Manage multiple instances {#instances}

1. Save a separate task for each log directory. Enter the Conda environment, then use **Scan and preview** to check the event files. Both ports can be automatic.
2. Select **Start**, or check several tasks and click **Start selected**. Once the service and tunnel are ready, **Open dashboard** and **Open TensorBoard** become available. A forward-only task has no log directory, so it offers only the TensorBoard view.
3. Select a task name to check its path, local URL, launch mode and PID. Search by name, path or port. Use **Recent** to find a previous task. Filters retain checked rows even when hidden, so check the selection count before a batch action.

![Direct SSH and persistent tmux running on one server, with both view buttons available for PPO](shot:board)

Each server has its own tabs and instance list. Open dashboards appear on the left. **Instances** stays on the right. Opening the same directory again returns to its existing tab. Closing a tab keeps the service and tunnel running. Select **Stop** under **Instances** to end the service. Training logs stay intact.

## Recover after an interruption {#recover}

After reconnecting, RemoteAnything checks the directory, tmux session, process identity and listening port for the current user. It reuses a running instance. If a different program owns the service, you can choose to forward it.

| Status | Next step |
|---|---|
| Ready to restore | Restore the connection. The client verifies the service again before forwarding |
| Restarting | The managed tmux instance ended. The client is starting it again. Wait for both open buttons to become available |
| Stopped | Select **Start**. After reconnecting, you can also refresh the list using the button beside search |
| Failed | Open the error details. Check the Conda path, TensorBoard installation, port and directory permissions before retrying |

If tmux retains a dead pane, the client verifies ownership before replacing it. Sessions with an uncertain identity are left alone. Stopping a task explicitly disables recovery for that run. Minimizing to the tray keeps SSH connected.

### When Conda cannot find the environment

If you see **Conda environment not found**, run `conda env list` in the terminal on this server. Under **Instances → … → Edit task**, check the Conda executable and the environment name or full directory path. Save the changes and start again. If an environment is missing from the list, check your SSH account and the Conda installation selected for the task.

Open **Error details** to inspect the last few lines from the server. If TensorBoard is missing, check that it is installed in the selected environment. Direct SSH removes the tmux dependency and still requires a valid environment.

## Choose a browser {#browser}

Go to **Settings → Preferences → Training dashboard → Open TensorBoard in**. Keep the system default or choose **In-app browser**, **Google Chrome** or **Microsoft Edge**. If a chosen browser is unavailable the client asks before falling back to the system default.

[View the browser menu](settings.html#training)

![The dashboard and the original TensorBoard open in two tabs on the left. Instances stays on the right. The charts use test data.](shot:embedded)

The in-app browser opens TensorBoard in a dedicated tab and restricts network access to that task’s loopback port. Copy the local URL to a desktop browser if you need file downloads or external links.

## Dashboard {#dashboard}

Select **Open dashboard**. Use the top-left selector to switch to another running directory on this server. Check directories and runs on the left to compare them. The dashboard reads scalar data directly from event files. Select **Instances → Open TensorBoard** for images, histograms and other plugins.

![Select rollout under collect to plot env_return and total_return together](shot:studio)

Double-click a run to edit its display name and color. Switch between step and elapsed time. Overlay raw samples, use EMA or a moving average, or apply PCHIP interpolation.

## Navigate the metric tree {#filters}

Suppose a run logs `collect/rollout/env_return`, `collect/rollout/total_return` and `collect/progress`. Each slash adds a level to the metric tree.

<div id="tree-example"></div>

| Action | Result |
|---|---|
| Select **collect** | See all three metrics |
| Select **rollout** | See both return charts under that branch |
| Select **env_return** | Focus on one metric for the selected runs |
| Check **progress** | Add a progress chart to the current selection |
| Click the disclosure arrow | Expand or collapse a branch while keeping the same charts |

Search by full tag or leaf name. Selecting a branch during search displays its matching descendants. Clearing the query restores the previous tree layout. Large branches display up to 16 charts per page. Use the page controls to continue.

Select **Filters** to hide the metric panel and **Collapse sidebar** for icon-only navigation. Both panels can be restored independently.

![Two charts using the full workspace with the filters and navigation collapsed](shot:collapsed)

## Comparing and exporting {#compare}

Under **Instances** on the current server, select two to eight running log directories and click **Compare selected**. Matching tags share a chart. Tags present in just one directory are also available. The dashboard displays up to 16 metrics and eight curves per metric. Expand a chart to compare runs. Drag for linked readouts, Shift-drag to zoom and double-click to reset. The @ annotation identifies the nearest actual observation when steps differ.

![Run comparison with raw statistics and smoothed curves using sample data](shot:compare)

The table shows the latest value, best value and best step. Mean and standard deviation use the most recent 100 valid points. Target step and time appear for target rules. The chart menu includes units, scaling, optimization direction, axis limits, line width and export fonts. CSV and XLSX export retained raw samples. PNG, SVG and PDF export the current plot. LaTeX exports a summary. Smoothing and downsampling affect the plot only.

## Refresh, cache and traffic {#cache}

- Use **Log settings** for recursive scanning, columns, intervals and downsampling. Auto mode uses remote Python 3 first. If unavailable, you can approve local SFTP decoding. This transfers raw file data and can use more bandwidth.
- Under **Settings → Preferences → Training dashboard**, the defaults are a 10-second interval and 2,000 plotted points per curve. Data saver extends routine intervals to at least 60 seconds. Initial scans and backlogs catch up in batches. Inactive sources with no alert rules pause polling.
- A source retains up to 50,000 points, with at most 20,000 per series. Local disk caching defaults to 500 MiB. Disable or clear it independently. Clearing cached observations and offsets may require a rescan. Remote event files are kept.

## Metric alerts {#alerts}

Open **Metric alerts**, choose a run and metric, then enable a rule. Watch for NaN or Inf, targets, sudden increases, new records or stalled updates. Configure raw thresholds, consecutive samples and cooldown. Rules pause during initial loading, disconnects and backlog replay.

To detect CUDA OOM or completion markers, specify the separate text file used for training output and set a completion marker. See [Notifications](settings.html#events) for delivery settings or [Research tools](research.html#experiments) for experiment records.

## Start a new instance {#launch}

Click **Add log directory**. This example uses TensorBoard from the `agentopsd` environment to read logs for GeoOPSD.

![Adding a directory with independent automatic port options](shot:editor)

| Field | Example and meaning |
|---|---|
| Task name | Blank uses the parent directory name, `GeoOPSD` here |
| Conda path | Blank for discovery or specify the remote `~/miniconda3/bin/conda` executable |
| Conda environment | `agentopsd` or an absolute environment path |
| Remote log folder | `/home/train/projects/GeoOPSD/tf-logs`, containing event files or per-run subdirectories |
| Remote port | Listening port on the server |
| Local port | The port the local browser connects to |

Select **Start TensorBoard and forward the port after saving**, or save the task and click **Start** under **Instances**. Once the service is running, select **Open TensorBoard** to visit the forwarded URL.

## Forward an existing instance {#forward}

Choose **Forward existing TensorBoard** and enter the remote port if known. The local port can remain automatic. Remote discovery looks for instances owned by the current user. Choose a port if there are multiple instances. If none are found, the app tries `6006`.

With `6006 (remote) → 16006 (local)`, the browser opens `http://127.0.0.1:16006/`. SSH forwards the traffic to port `6006` on the remote loopback interface. Use the actual URL on the task card.

## Change ports {#ports}

Under **… → Edit task**, set each port independently. Clear **Automatic** to enter a number from 1 to 65535. Automatic allocation tries the previous port first. A conflict on a fixed port requires a different choice.

- Two servers can both use `6006` remotely. Assign different local ports, such as `16006` and `16007`.
- Use **… → Change ports** on a running task. A local port change tests a new tunnel first. Changing a managed remote port requires confirming a restart.
- Use **Check ports** to identify the owner. Prefer a free port. See [port and process controls](processes.html#ports) if you need to release one.

## Use the connection guide {#guide}

Select **… → Connection guide** for the actual host, ports, URL and manual startup and forwarding commands. While the app's tunnel is active, just open the browser. Stop the task before running a manual tunnel on the same port.
