## Where to find research tools {#workspace}

| Goal | Location |
|---|---|
| Check dependencies, weights or files | [Connect over SSH](ssh.html#auth) and select **Research tools**. Choose Conda, weights or data and images |
| Save an experiment | Open **Experiments → Library** and the experiment records list. Choose a connected server to edit a snapshot |
| Wait for an available GPU or verify ranks | **Process management → Job queue** or **Distributed**. Use **Back to processes** to return |
| Follow a training log | Pick a run and a text file in [Training](experiments.html#monitor). Use the [library](experiments.html#library) for cross-server comparisons |

![The server tools cover environments, checkpoints and data. A demonstration server is shown.](shot:run-tools)

Switching pages keeps the editor open. Save a snapshot before disconnecting or quitting. Browsing and downloads use SFTP. Reading experiment details requires remote `python3`.

## Record an experiment {#experiments}

1. In **Experiments → Linked task**, choose a task or select **Independent experiment**. Save any edits before switching tasks because the selection repopulates the form.
2. Check the experiment name and Conda environment. Replace the example paths below with paths on your server.

| Field | Example | How the app uses it |
|---|---|---|
| Working directory | `/home/train/projects/GeoOPSD` | Starting directory for training. Relative script and config paths resolve from here |
| Script | `train.py` | Entry point for the resume command and queue |
| Config file | `configs/train.yaml` | Passed to the script with `--config` when filled in |
| Log directory | `/home/train/projects/GeoOPSD/tf-logs` | Links the experiment to TensorBoard event files |
| Weights | `/home/train/checkpoints/run-01` | Shared with the folder in **Checkpoints** |
| Git repository | `/home/train/repos/GeoOPSD` | Can point to a separate checkout. Click **Open repository** to inspect [its history](git-graph.html#graph) |

Enter the training [PID](processes.html#gpu) and leave the field. If the current GPU sample contains that process, the app fills in its GPU indices. Enter **Best accuracy** manually or choose an accuracy series under **Metric** to use the highest value among the loaded samples. Check the run and tag first, especially when both training and validation accuracy are available.

Add your notes and click **Save snapshot**. The list shows the latest 300 local snapshots for this server account. In narrow windows the list moves below the form. Select a snapshot and click **Load** to restore its fields or **Export JSON** to save a separate copy. If you supplied a Git path and PID, the app also tries to record the commit, branch and process details. Snapshots store metadata and paths. [Download](files.html#transfer) code, weights and logs separately. Keep passwords and keys out of your notes.

![Experiment settings, metrics and local snapshots with sample data](shot:experiments)

## Inspect and compare Conda environments {#conda}

1. Open **Conda** and click **List environments**. If detection fails, enter the remote executable path, such as `~/miniconda3/bin/conda`.
2. Choose A and click **Inspect A**. The summary identifies Python, PyTorch, CUDA and TensorFlow versions from installed packages. A dash means no matching package was identified. The CUDA value describes packages in this environment. Check the server driver separately.
3. Choose B and click **Compare** to see missing packages, version differences and changes between pip and Conda installations.

Both export buttons use A. `environment.yml` lists Conda and pip packages with version pins and omits private channel URLs and environment variables. `requirements.txt` lists Python packages and versions from installed `.dist-info` metadata. Check package sources, system dependencies and drivers separately when reproducing a run.

![Check package versions and sources for the selected Conda environment](shot:conda)

## Queue training by time and GPU availability {#queue}

Open **Process management → Job queue**. Switch between **Experiments**, **Job queue** and **Distributed** at the top of the panel.

Each server has its own queue. Scheduling starts disabled. Jobs run one at a time in the order added. Later jobs wait while the first job is ineligible.

1. Under **Experiments**, verify the trusted work folder, environment, `.py` or `.sh` script and optional config file. Use an absolute work path or one starting with `~/`. The account needs permission to write logs there.
2. Open **Job queue** and check the script at the top. Use **Edit experiment** to change it. Leave GPU blank for automatic selection or enter a single index. Set the earliest start in your computer’s local time, minimum free VRAM and maximum utilization. For example, require at least 4,096 MiB free and at most 10% utilization. The app checks recent samples and cannot reserve a GPU.
3. Enter any additional arguments, such as `--epochs 30`, then click **Add to queue**. Quote values containing spaces. For another run, edit the parameters and add another job. Each entry keeps the settings in effect when you added it.
4. Click **Review and enable**. Check the SSH account, scripts, arguments and resource conditions, then click **Allow launches**. The client waits for a fresh, valid GPU sample that meets the conditions.
5. Select a job to see launch details and the log path. The process writes standard output and errors to `training-*.log` in the work folder. After a successful exit, the queue waits for another fresh sample before checking the next entry.

**An enabled queue keeps running when you switch pages or servers, or minimize to the system tray.** Click **Pause queue** to prevent further launches. Disconnecting SSH or quitting the app also stops scheduling. Jobs already running on the server can continue.

Reconnecting never replays the queue automatically. After a failure or disconnection, check the log and [remote processes](processes.html#end) before starting another copy.

![Three queued jobs with the launch command for the selected job](shot:queue)

## Inspect distributed workers {#distributed}

Open **Distributed** and click **Inspect ranks**. Group workers by master address and port, then check PID, Rank, Local, World, visible GPUs and Slurm job ID. Results cover processes on this host that belong to the current SSH user and expose the relevant training fields.

For a multi-host run, inspect each server separately. The number of local processes may be smaller than World. If the list is empty, check [Process management](processes.html#watch) to confirm the job is running, then check which training fields the launcher sets.

![Check local workers by rank and visible GPU](shot:distributed)

## Download checkpoints or prepare a resume command {#checkpoints}

In **Checkpoints**, select a folder and click **Scan**. The list shows common checkpoint files in that folder, newest first. The summary shows total and selected sizes. If a run has its own subfolder, open it and scan again.

- Select files and click **Toggle best** to protect them during cleanup on this computer. Click again to remove the local mark.
- Select one or more files, click **Download** and choose a local folder. If names conflict, choose an empty folder or use [File transfer](files.html#conflict) to resolve them.
- Fill in the script under **Experiments**, select one checkpoint and click **Resume command**. Check the environment, work folder and whether the script accepts `--config` and `--resume`. Edit the command as needed before copying it. Run the command yourself in a terminal when ready.

![Review file sizes and protection status after a checkpoint scan](shot:weights)

## Clean up old checkpoints {#cleanup}

**Confirmation permanently deletes remote files.** Download anything you need to keep first. Check the purpose of each file, particularly `.bin`, `.h5` and `.hdf5` files that may hold datasets.

1. Scan the folder again, select older files with **Ctrl** or **Shift**, and click **Clear selected**. A batch can include 1 to 100 unprotected files.
2. Verify the server, full paths, number of protected files and estimated space savings. Expand the details for longer lists. Choose **Cancel** if anything is unclear.
3. After confirmation, review the deleted and skipped counts. Click **Scan** again to verify the result. If the connection drops, check the folder after reconnecting.

Cleanup protects local best marks, names containing labels such as `best`, `last` or `latest`, the newest checkpoint, linked files and files updated in the last two minutes. The server checks file identity and usage again before deletion. It skips changed or busy files and files for which the filesystem cannot grant an exclusive lease.

## Preview research data {#datasets}

In **Data & images**, enter a remote path in A and click **Preview**. You can also right-click a file in the remote list in Terminal or File transfer and select **Research preview**. If a reader module is missing, click **Find environments**, select a trusted environment with the module under **Remote Python**, and retry.

| Format | Preview |
|---|---|
| NPY, NPZ | Shape, data type and sample values. Statistics cover up to the first 1,024 elements. NPZ checks up to 64 entries |
| MAT, H5, HDF5, Parquet | Variables, datasets or table schema. Standard MAT requires `scipy`, MAT 7.3 and HDF5 require `h5py`, and Parquet requires `pyarrow` |
| CSV, JSON, YAML | Up to the first 64 KiB of text. Large files show a partial preview |
| Safetensors | Tensor names, types and shapes from a header up to 256 KiB |
| PLY, PCD, OBJ | XY projection of up to 4,096 sampled points, coloured by Z height. Some compressed or unusual layouts provide headers only |

Previews show bounded samples or metadata. The reader skips pickled object payloads. Use **Checkpoints** to inspect sizes and download model files such as `.pt` and `.pth`.

## Compare two images {#images}

Enter remote image paths for the same scene in A and B, then click **Preview**. Leave B empty to view a single image. PNG, JPG, BMP and WebP images can each be up to 24 MiB and 16 megapixels, with a maximum side length of 16,384 pixels.

- In **Side by side**, both images zoom and pan together. Scroll over a detail to zoom around the pointer, then drag to pan. The footer shows pixel coordinates and colour at the pointer.
- Choose **Swipe** and move the slider to shift the divider. The viewer aligns image centres. Check dimensions and alignment before interpreting pixel differences.
- Click **Fit** to reset the view. **Export PNG** saves the visible comparison with the current zoom and divider position. Download the original files separately for full-resolution copies.

![Drag the divider to compare two point cloud images of the same scene](shot:swipe)
