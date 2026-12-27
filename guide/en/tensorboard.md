## Choose a mode {#mode}

After SSH connects, open **TensorBoard** on the server tab. Each task has its own log directory and port mapping. You can monitor multiple experiments on several machines.

| Situation | Mode | When stopped |
|---|---|---|
| Compare scalars | Dashboard | Reading stops, training continues |
| Logs exist, but the service needs starting | Start and forward TensorBoard | Stops the managed instance and its tunnel |
| TensorBoard is already running | Forward existing TensorBoard | Closes the tunnel and leaves the service running |

## Manage multiple instances {#instances}

1. Select **Add log directory** for each experiment. Save the directory, Conda environment and ports. Automatic allocation helps avoid local port conflicts.
2. Under **Instances**, check the tasks you want and select **Start selected**. Use **Open** or **Stop** on one row, or **Stop selected** for a batch. Check the count before confirming. Search and status filters preserve selections in hidden rows.
3. Select an experiment name to reveal the full path, managed session and local URL. Use **…** to edit the task, copy its path, check ports or read session logs. Use **Recent** to locate saved tasks by experiment, host, path or port.
4. To view training curves, check directories and select **Compare selected**. Switching views leaves the services running. Forward-only tasks have no log directory to compare.

![Port mappings, service states and batch controls for five sample experiments](shot:board)

## Recover after an interruption {#recover}

With `tmux` on the remote Linux host, each directory runs in its own session. Before launch, the client checks the actual directory for an existing TensorBoard process under the same account. If another program owns it, you can confirm forwarding only. The client leaves that process running.

| State | Next step |
|---|---|
| Running | Select **Open** to launch the local browser. **Stop** ends this tunnel and the corresponding service managed by this client. |
| Detached | After a crash, reconnect over SSH with your original client profile. Check the PID and remote port, then select **Restore** to reuse the service. |
| Stopped | Select **Start** to use TensorBoard plugins. After reconnecting, you can select **Detect again** first. |
| Failed | Check the details and session log. If TensorBoard is missing, edit the task and choose an environment with the package installed. |

Disconnecting or quitting normally attempts to stop the active managed services. Minimizing to the tray keeps connections open. Without tmux, a service is tied to the SSH session and may need a restart after a disconnect. Stopping a service leaves training and event files intact.

## Dashboard {#dashboard}

Read scalars over SSH without installing or starting TensorBoard. In a new task, choose **Start and forward TensorBoard** to enter a remote log folder. Leave the start checkbox clear. Use **Scan and preview** to inspect the first batch, then save and select **Dashboard**. Use the top selector to choose which directory to configure and the checkboxes on the left to choose which directories to compare.

![Training and validation curves from three sample directories](shot:studio)

Double-click a run to change its name or color. Use Step or elapsed time for the X axis. Overlay raw points, smooth with EMA or moving average, or interpolate with PCHIP. Learning rates keep their raw values. Use **Instances → Open** for images, histograms or other plugins. Switching views keeps running tunnels open.

## Filter metrics and collapse the sidebar {#filters}

1. If the run and metric pane is hidden, click **Filters**. Select the runs to compare and search by name or tag. For example, `loss` matches both `train/loss` and `val/loss`.
2. Metrics are grouped by the first part of each tag. Collapse groups you are not using. Checking or unchecking metrics keeps the current search, group state and list position.
3. Click **Filters** to hide the pane. Click **Collapse sidebar** at the top left to keep just the navigation icons and give the charts more room. You can expand each pane independently. Both settings survive a restart.

![Four wider charts with the navigation sidebar collapsed and the filters hidden](shot:collapsed)

## Comparing and exporting {#compare}

Select **All servers**. Under **Instances**, check up to eight log directories and select **Compare selected**. Matching tags share a chart. Tags present in just one directory are also available. The dashboard displays up to 16 metrics and eight curves per metric. Expand a chart to compare runs. Drag for linked readouts, Shift-drag to zoom and double-click to reset. The @ annotation identifies the nearest actual observation when steps differ.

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

Select **Start TensorBoard and forward the port after saving**, or save the task and click **Start** under **Instances**. Once the service is running, select **Open** to visit the forwarded URL.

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
