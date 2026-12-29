## Choose a launch mode {#mode}

On a server tab, open **TensorBoard → Add log directory**. Choose a launch mode for each directory based on how long you want the service to run.

| Use case | Mode | After SSH disconnects |
|---|---|---|
| Leave the server running overnight | **Persistent tmux** | TensorBoard stays on the server. Restore the tunnel before using its local URL |
| Work only while connected, or use a host without tmux | **Direct SSH** | The service started by the client ends with the session |
| Access a service that is already running | **Forward existing TensorBoard** | Forwarding stops and the existing service keeps running |

**Switch modes in the list.** Use the **Launch mode** selector under **Instances**. In a narrow window select the experiment name and pick **Persistent tmux** or **Direct SSH** in its details. A stopped task saves the selection immediately. For a managed service that is already running, review the restart prompt. RemoteAnything applies the new mode only after it verifies that the old service stopped. Cancelling or a failed stop keeps the original configuration.

A restart interrupts this instance’s local link briefly. Training, event files and the other instances are unaffected. External services only support forwarding. The first two modes require a usable Conda environment and a log directory. On [mobile](#mobile), stop the service before switching.

## Manage multiple instances {#instances}

1. Save a separate task for each log directory. Enter the Conda environment, then use **Scan and preview** to check the event files. Both ports can be automatic.
2. Select **Start**, or check several tasks and click **Start selected**. Once the service and tunnel are ready, **Open dashboard** and **Open TensorBoard** become available. A manually added port forward with no log directory offers only the TensorBoard view.
3. Select a task name to check its path, local URL, launch mode and PID. Search by name, path or port. Use **Recent** to find a previous task. Filters retain checked rows even when hidden, so check the selection count before a batch action.

![Three independent launch modes on one server. The selected row shows its real ports, directory and PID below](shot:board)

Each server has its own tabs and instance list. Open dashboards appear on the left. **Instances** stays on the right. Opening the same directory again returns to its existing tab. Closing a tab keeps the service and tunnel running. Select **Stop** under **Instances** to end the service. Training logs stay intact.

## Inspect related processes {#related}

Open **Instances → … → Related processes**. To open an existing service, select **Reuse** on its row. Checkboxes select processes to stop. All start unchecked.

| What the scan finds | When you select Start |
|---|---|
| No existing service for this log directory | Start a service using the selected mode |
| One verified service with a matching port, or automatic port selection | Forward its port. Stopping the tunnel leaves the original service running |
| Several candidates, a different port or an unverified listener | Pause startup. Choose a verified service in the instance details or rescan |

The related-process dialog is off by default. To review the list during startup when an existing service is found, enable it under **Settings → Training dashboard**. Manual inspection remains available from the instance menu.

The list separates **TensorBoard services** for this directory from **writers** that hold an event file open for writing in this directory or a subdirectory. Results cover the current SSH user. Processes with closed files or restricted access may be absent. A dash means the launch method could not be verified.

**Before stopping anything**, check the PID, program and directory. Stopping a writer can interrupt training and lose unsaved progress. Writers require an extra confirmation. The client rechecks the process identity and directory and skips targets that changed. If a process remains after a graceful exit request, select it again and confirm a forced stop separately. Event files are preserved.

## Recover after an interruption {#recover}

After reconnecting, RemoteAnything checks the directory, tmux session, process identity and listening port for the current user. It reuses a running instance. See [related processes](#related) for services started outside the app.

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

Choose **Open dashboard**. Switch between running log directories on this server using the top-left selector. Choose experiments and tags on the left. Logs with mixed data open in a combined view. Use the type bar to isolate scalars, histograms, distributions, images, video, text, hyperparameters or audio.

Drag the bottom **Step** slider to align the cards. Each card uses its latest observation at or before the cursor. At 14,850 a curve may show step 14,800 and the nearest earlier replay may be from 12,000. Cards display their actual sample positions. If a series has no earlier observation the card stays empty. Run metadata remains available throughout. Select **Latest** to resume following new events.

## Compare text and run settings {#text}

`add_text` accepts notes, Markdown and JSON strings. In **Dashboard → Text**, select multiple runs and the same tag. Try `config/train/text_summary` in the [example logs](#logging). All three runs use the same optimizer but have different learning rates. Switch between the screenshots below.

<!-- text-views -->
![Fields align by path. Blue cells mark differences from the first run](shot:text-compare)

![Differences only hides shared values such as the optimizer name](shot:text-diff)

![An array of objects becomes one row per record. At step 15,500 the latest evaluation was at 12,000](shot:text-records)

![Select a run to see its original text and recorded step](shot:text-raw)
<!-- /text-views -->

| Card menu | When to use it |
|---|---|
| **Auto** | The default. Compare JSON objects by field and arrays of objects by record. Regular matrices, text tensors, Markdown tables and simple key-value lists can also become tables |
| **Table** | Inspect structured text. Duplicate keys, inconsistent rows or truncated data keep the original text visible with an explanation |
| **Original** | Check the stored text and line breaks. Select a run in the expanded view |

Expand the card to search fields or values and collapse nested groups. With multiple configurations, enable **Differences only**. On desktop, copy the original text or export filtered rows to CSV. Each column shows the actual step of the most recent record at or before the slider position.

### Try two configurations

```python
import json
from torch.utils.tensorboard import SummaryWriter

for name, lr in [("baseline", 0.0003), ("trial", 0.001)]:
    with SummaryWriter(f"runs/{name}") as writer:
        config = {"optimizer": {"name": "AdamW", "lr": lr}, "batch_size": 64}
        writer.add_text("config/train", json.dumps(config, ensure_ascii=False), 0)
        writer.add_text("eval/notes", "First validation complete", 100)
        results = [{"metric": "reward", "value": 75.8}, {"metric": "loss", "value": 0.1}]
        writer.add_text("eval/results", json.dumps(results), 100)
```

Open `runs` and select `baseline` and `trial`. Enable **Differences only** for the configuration. Only `optimizer.lr` should remain. Move to step 100 for evaluation records and a plain note. The TensorBoard **Text** plugin shows the summary content. RemoteAnything builds its tables locally without calling AI or rewriting event files.

Each preview reads up to 8 KiB per entry. Eligible entries up to 256 KiB can be loaded in full on demand. Split larger settings into several tags.

## Compare the two viewers {#gallery}

These screenshots use the same [example log](#logging). The dashboard compares two selected runs. TensorBoard shows all three. Choose a view or select any screenshot to enlarge it.

<!-- metric-views -->
![The dashboard aligns episode return, replay, gradient distribution and a heatmap by step](shot:rich-board)

![TensorBoard groups the two return curves by prefix under Scalars](shot:lab-web-scalars)

![Synchronized playback compares two trajectories above the selected scalar series](shot:replay)

![TensorBoard Images shows an animated GIF per run with its own step slider](shot:lab-web-images)

![The built-in parameter table and parallel coordinates. Selecting a row highlights a run and shows its notes](shot:hparams)

![TensorBoard HParams lists all three runs and their final scores, with tabs for parallel coordinates and a scatterplot matrix](shot:lab-web-hparams)
<!-- /metric-views -->

- **Synchronized playback.** Open the comparison from a video card, choose two runs, and play or scrub the clip. The main Step slider chooses a sample. The playback control moves within the selected clip.
- **Hyperparameters.** Open the comparison from a hyperparameter card, switch the score column to a return or loss, inspect individual runs and export CSV. A final score logged at the end appears only when the cursor reaches that step.
- **Other plugins.** Select **Open TensorBoard** in the instance details to inspect plugins beyond the built-in dashboard. Both viewers use the same directory.

## Log events from training code {#logging}

**Reproduce the screenshots.** Download [training_log.py](https://github.com/SuperExpertDoctor/RemoteAnything/blob/v1.12.0/src/examples/training_log.py) and run it in an environment with PyTorch, TensorBoard, NumPy and Pillow. It writes three runs into separate subdirectories. The script stops if any of those run directories already exists. No GPU is required.

```sh
python training_log.py ./demo/tf-logs
```

Paste the printed absolute path into **Add log directory**. If you generated the logs locally, [upload the directory](files.html#transfer) before opening it on the server. Use the parent folder to see all three runs. A slash in a tag like `collect/rollout/env_return` defines a tree level.

**Instrument a training loop.** Run this PyTorch example as written, then replace the generated arrays with your returns, gradients, images and audio. Share one increasing step counter across metrics, even when logging them at different intervals.

```python
from pathlib import Path

import numpy as np
from torch.utils.tensorboard import SummaryWriter

run = Path("my-runs") / "ppo-seed-7"
rng = np.random.default_rng(7)
with SummaryWriter(str(run)) as writer:
    for step in range(0, 1001, 100):
        score = float(1 - np.exp(-step / 300))
        writer.add_scalar("collect/rollout/env_return", score, step)
        writer.add_histogram("train/actor/gradients",
                             rng.normal(0, 1 - score / 2, 2048), step)
        if step % 500 == 0:
            rgb = rng.random((3, 64, 96), dtype=np.float32)
            writer.add_image("eval/map", rgb, step, dataformats="CHW")
            writer.add_text("eval/notes", f"score = {score:.3f}", step)
            writer.flush()

    t = np.arange(16000) / 16000
    writer.add_audio("eval/wave", 0.2 * np.sin(2 * np.pi * 220 * t),
                     step, sample_rate=16000)
    writer.add_hparams({"lr": 0.0003, "seed": 7},
                       {"eval/final_return": score},
                       run_name=".", global_step=step)
```

**Add a replay.** Define the following function and call `write_replay(writer, "rollout.gif", step)` before the writer closes. The GIF must contain multiple frames. The complete example generates the frames as well. A file path or a separate MP4 does not embed the clip in an event.

```python
from pathlib import Path
from tensorboard.compat.proto.summary_pb2 import Summary

def write_replay(writer, gif_path, step):
    from PIL import Image

    with Image.open(gif_path) as clip:
        width, height = clip.size
    frame = Summary.Image(width=width, height=height, colorspace=3,
                          encoded_image_string=Path(gif_path).read_bytes())
    item = Summary.Value(tag="collect/rollout/episode_replay", image=frame)
    writer.file_writer.add_summary(Summary(value=[item]), step)
```

| Event | Dashboard | TensorBoard |
|---|---|---|
| `add_scalar` | Compare curves, smooth and export values | Scalars or Time Series |
| `add_histogram` | Current bins and distributions over time | Histograms and Distributions |
| `add_image` | Compare images by step. The example uses CHW floats in the range 0–1 | Images |
| Animated GIF summary | Replay and synchronized comparison | Images |
| `add_audio` | WAV preview, here at 16 kHz mono | Audio |
| `add_text` | [Configuration comparison, records and original text](#text) | Text |
| `add_hparams` | Parameter table, metric, parallel coordinates and CSV | HParams |

`run_name="."` writes parameters into the same run folder as the metrics. Flush the writer regularly and close it when training finishes. Images and clips typically have a lower logging frequency than scalars.

## On phones and tablets {#mobile}

Open **Training → 综合看板**, select runs and navigate through **指标树**. On small screens swipe the type selector horizontally. Use the replay and parameter cards to open larger views. For the original service, open the TensorBoard link tab. Stop any active service before choosing direct SSH or tmux. See [Android and HarmonyOS](mobile.html#training) or [iPhone and iPad](apple.html#link).

![Touchscreen dashboard, replay and parameter comparison using example logs and simulated touch input](shot:lab-metrics)

## Navigate the metric tree {#filters}

Click a run name to focus that run and show all its tags of the current type. Use the checkboxes to overlay runs. Select all metrics for the union of the selected tags, or use shared metrics for their intersection. Restore the filter to go back to the previous selection. Large sets are paginated.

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

Select **Filters** to hide the metric panel and **Collapse sidebar** for icon-only navigation. Both panels can be restored independently. In the scalar view, double-click a run to edit its label and color. Choose step or elapsed time, overlay raw values and select EMA, moving average or PCHIP interpolation.

![Two charts using the full workspace with the filters and navigation collapsed](shot:collapsed)

## Comparing and exporting {#compare}

For different servers, different tag names or offline data, [archive the experiments](experiments.html#archives), then [map tags for each chart](experiments.html#analysis).

Under **Instances** on the current server, select two to eight running log directories and click **Compare selected**. Matching tags share a chart. Tags present in just one directory are also available. Each page displays up to 16 metrics with eight curves per metric. Expand a chart to compare runs. Drag for linked readouts, Shift-drag to zoom and double-click to reset. The @ annotation identifies the nearest actual observation when steps differ.

![Run comparison with raw statistics and smoothed curves using sample data](shot:compare)

The table shows the latest value, best value and best step. Mean and standard deviation use the most recent 100 valid points. Target step and time appear for target rules. The chart menu includes units, scaling, optimization direction, axis limits, line width and export fonts. CSV and XLSX export retained raw samples. PNG, SVG and PDF export the current plot. LaTeX exports a summary. Smoothing and downsampling affect the plot only.

## Refresh, cache and traffic {#cache}

- Use **Log settings** for recursive scanning, columns, intervals and downsampling. Auto mode uses remote Python 3 first. If unavailable, you can approve local SFTP decoding. This transfers raw file data and can use more bandwidth.
- Under **Settings → Preferences → Training dashboard**, the defaults are a 10-second interval and 2,000 plotted points per curve. Data saver extends routine intervals to at least 60 seconds. Initial scans and backlogs catch up in batches. Inactive sources with no alert rules pause polling.
- A source retains up to 50,000 points, with at most 20,000 per series. Local disk caching defaults to 500 MiB. Disable or clear it independently. Clearing cached observations and offsets may require a rescan. Remote event files are kept.
- Media is loaded on demand. The reader accepts media up to 5 MiB and individual mixed records up to 6 MiB. Desktop loads up to two previews concurrently, with a 52 MiB preview cache. Rapid seeks discard outdated requests. Leaving the dashboard pauses loading and releases idle previews. Long clips may be shortened. For missing media, check its size and encoding and compare with the original TensorBoard page.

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
