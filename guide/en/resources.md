## Read the charts {#charts}

Open **Resources** on a server tab. Select the last 1, 5, 15 or 60 minutes and hover to see measured values. The charts use shape-preserving PCHIP interpolation. Values between samples are estimates.

![Resource monitor with network traffic, storage by filesystem and CPU readings](shot:resource)

| Metric | What it measures |
|---|---|
| CPU and system memory | Host totals. For one program, use [Process monitor](processes.html) |
| GPU utilization and VRAM | Per GPU. High memory use can coexist with low compute utilization |
| Receive and send | Combined rates across non-loopback interfaces, including other processes and virtual interfaces |
| Storage | One bar per filesystem, split into used, available and reserved space |

The first network reading needs a second sample. A gap after a counter reset or missing reading does not imply zero traffic. Plan dataset and checkpoint storage around **Available** space.

## Find a free GPU {#radar}

1. Open **Monitor all → GPU radar** for all online servers, or open the radar inside one server tab.
2. Enter a model keyword such as `4090`, set minimum free memory to `16 GiB` and select **Idle**.
3. Check the host, GPU index and free memory. Double-click a row to open that server.

![Filter GPUs by model, free memory, utilization and state](shot:radar)

## Set idle alerts {#alerts}

The default limits are **5%** utilization and **1 GiB** used memory. Set both thresholds and enable **Idle GPU alerts**. Alerts cover all online servers and respect the model and minimum free memory filters.

A GPU must qualify twice in a row. It won't trigger repeated alerts while idle. Unknown utilization or memory suppresses an alert. Keep the app running, for example in the system tray. An alert does not reserve the device. Check availability before launching a job.
