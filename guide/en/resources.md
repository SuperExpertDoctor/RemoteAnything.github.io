## Read the charts {#charts}

Open **Resources** on a server tab. Select the last 1, 5, 15 or 60 minutes and hover to see measured values. The charts use shape-preserving PCHIP interpolation. Values between samples are estimates.

![SSH status and probe time above the upload chart, with storage and CPU readings below](shot:resource)

| Metric | What it measures |
|---|---|
| CPU and system memory | Host totals. For one program, use [Process management](processes.html#watch) |
| GPU utilization and VRAM | Per GPU. High memory use can coexist with low compute utilization |
| Receive and send | Combined rates across non-loopback interfaces, including other processes and virtual interfaces |
| Storage | One bar per filesystem, split into used, available and reserved space |

Plan dataset and checkpoint storage around **Available** space. The default checks all monitored disks on the same server. If a job depends on one disk, open [Resource alerts](settings.html#disk-alerts), choose that server and manually select just that disk.

## Check upload speed and SSH status {#connection}

The **Send** chart on the right measures uploads from the server. The badge above it shows the current SSH session and the time taken by the last SSH probe. RemoteAnything uses the existing session. It does not contact an external website or test internet access.

<dl class="network-key">
  <div><dt class="ok">SSH connected</dt><dd>Recent samples are available. An upload rate of <code>0 B/s</code> means no bytes were sent during that interval.</dd></div>
  <div><dt>Sampling</dt><dd>The first rate after login or a counter reset requires two valid readings.</dd></div>
  <div><dt class="warn">Stale sample</dt><dd>If no sample arrives for 15 seconds or three sampling intervals, whichever is longer, the current rate changes to <code>—</code>. Historical points remain visible.</dd></div>
  <div><dt class="warn">Probe timed out</dt><dd>RemoteAnything retries the probe. One timeout is insufficient to declare the session disconnected.</dd></div>
</dl>

If **No rate data** appears, check access to interface counters on the host. For a confirmed disconnect, see [automatic reconnect](ssh.html#retry).

## Keep one metric in view {#mini}

Press **Ctrl + Shift + M** in a server workspace to open a small always-on-top window. Pick GPU utilization, GPU memory, CPU, system memory or a synchronized training scalar. The window reuses the connection and samples. Check the current value and trend, then choose **Main window** for the full chart.

![Server status, metric picker and recent trend in the small window](shot:mini)

## Find a free GPU {#radar}

The single-server header counts GPUs with valid readings, including busy ones. A dash indicates unavailable data. Idle GPUs must meet both limits, initially 5% utilization and 1 GiB of used memory. A new sample or threshold change updates the counts for matching devices. Changing the view does not create another sample or repeat an idle event.

1. Open **Monitor all → GPU radar** for all online servers, or open the radar inside one server tab.
2. Enter a model keyword such as `4090`, set minimum free memory to `16 GiB` and select **Idle**.
3. Check the host, GPU index and free memory. Double-click a row to open that server.

![Filter GPUs by model, free memory, utilization and state](shot:radar)

## Log idle GPUs {#alerts}

The default limits are **5%** utilization and **1 GiB** used memory. Set both thresholds and enable **Log idle GPUs**. The model, minimum free memory and idle thresholds apply across all online servers.

After two consecutive qualifying samples, the client records the event in the server’s [session log](settings.html#logs). It records each idle period once and skips samples with unknown utilization or memory. Keep the app running while monitoring. Check availability again before launching a job, as logging does not reserve a GPU.
