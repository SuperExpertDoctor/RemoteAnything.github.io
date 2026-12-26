## Choose a mode {#mode}

After SSH connects, open **TensorBoard** on the server tab. Each task has its own log directory and port mapping. You can monitor multiple experiments on several machines.

| Situation | Mode | When stopped |
|---|---|---|
| Logs exist, but the service needs starting | Start and forward TensorBoard | Stops the managed instance and its tunnel |
| TensorBoard is already running | Forward existing TensorBoard | Closes the tunnel and leaves the service running |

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

Check **Start after saving** and save. Once the task is **Running**, select **Open in browser**. The card separates the Conda environment from the port mapping. Use the copy buttons for the full log directory or local URL. Forwarding an existing instance has its own label.

![A running experiment with its port mapping, log folder and process status](shot:board)

## Forward an existing instance {#forward}

Choose **Forward existing TensorBoard** and enter the remote port if known. The local port can remain automatic. Remote discovery looks for instances owned by the current user. Choose a port if there are multiple instances. If none are found, the app tries `6006`.

With `6006 (remote) → 16006 (local)`, the browser opens `http://127.0.0.1:16006/`. SSH forwards the traffic to port `6006` on the remote loopback interface. Use the actual URL on the task card.

## Change ports {#ports}

Under **… → Edit task**, set each port independently. Clear **Automatic** to enter a number from 1 to 65535. Automatic allocation tries the previous port first. A conflict on a fixed port requires a different choice.

- Two servers can both use `6006` remotely. Assign different local ports, such as `16006` and `16007`.
- Use **… → Change ports** on a running task. A local port change tests a new tunnel first. Changing a managed remote port requires confirming a restart.
- Use **Check ports** to identify the owner. Prefer a free port. See [port and process controls](processes.html#ports) if you need to release one.

## Use the connection guide {#guide}

Select **Connection guide** for the actual host, ports, URL and manual startup and forwarding commands. While the app's tunnel is active, just open the browser. Stop the task before running a manual tunnel on the same port.
