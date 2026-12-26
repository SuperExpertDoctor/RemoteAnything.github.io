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

The single-server header counts GPUs with valid readings, including busy ones. A dash indicates unavailable data. Idle GPUs must meet both limits, initially 5% utilization and 1 GiB of used memory. A new sample or threshold change updates the counts for matching devices. Changing the view does not create another sample or repeat an idle event.

1. Open **Monitor all → GPU radar** for all online servers, or open the radar inside one server tab.
2. Enter a model keyword such as `4090`, set minimum free memory to `16 GiB` and select **Idle**.
3. Check the host, GPU index and free memory. Double-click a row to open that server.

![Filter GPUs by model, free memory, utilization and state](shot:radar)

## Log idle GPUs {#alerts}

The default limits are **5%** utilization and **1 GiB** used memory. Set both thresholds and enable **Log idle GPUs**. The model, minimum free memory and idle thresholds apply across all online servers.

After two consecutive qualifying samples, the client records the event in the server’s [session log](settings.html#logs). It records each idle period once and skips samples with unknown utilization or memory. Keep the app running while monitoring. Check availability again before launching a job, as logging does not reserve a GPU.
