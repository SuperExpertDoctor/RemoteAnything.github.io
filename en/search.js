window.sections = [
  [
    "index.html#download",
    "Quick start",
    "Choose a download",
    "For a first run, extract the portable archive into a writable folder and keep _runtime beside the executable. Double-click RemoteAnything.exe on Windows or run ./RemoteAnything from the extracted directory on Linux. Windows x64 · ZIP Linux x64 · tar.gz Prefer a Windows installer, DEB or AppImage? See installation options . On a phone or tablet? See Android & HarmonyOS or build the iPhone and iPad app ."
  ],
  [
    "index.html#connect",
    "Quick start",
    "Connect your first server",
    "Have your Linux server's SSH details ready. Replace the example account and address with your own. In Connect to server , enter 192.0.2.10 for the address, train for the username and 22 for the SSH port. The name is optional. Select a password, private key file or pasted key. Click Connect to server and choose whether to save the profile. Verify the host fingerprint with the administrator on first use. When the status turns Online , click the address or the server tab. In Resources , wait for the first CPU and memory samples. Saved servers on the left and SSH fields on the right. All examples use demonstration data. The switch controls the connection. Clicking a green switch disconnects the server. To enter the workspace, click its address instead."
  ],
  [
    "index.html#git",
    "Quick start",
    "Explore remote code history",
    "Once connected, select Git Graph in the sidebar. Click Browse , select a project folder and click OK , then Open repository . You can also type a remote path such as /home/train/projects/GeoOPSD . Select a commit and a file to see the line-by-line diff. Git Graph reads existing commits on the server and leaves the training code in place."
  ],
  [
    "index.html#experiment",
    "Quick start",
    "Open training charts",
    "On the server tab open TensorBoard → Add log directory . Enter a remote log path such as /home/train/projects/GeoOPSD/tf-logs . Choose a Conda environment and launch mode. Click Scan and preview , save the task and select Start under Instances . When the status reads Running , select Open dashboard to explore metric branches or Open TensorBoard for the full plugin interface. If the service is already running, forward the existing instance . If charts are empty, check the event files ."
  ],
  [
    "index.html#research",
    "Quick start",
    "Record experiments and schedule training",
    "Select Research tools in the server sidebar to save an experiment or compare Conda environments . To schedule training, review the GPU requirements in the job queue before enabling it. Scheduling continues when you leave the page."
  ],
  [
    "index.html#finish",
    "Quick start",
    "Finish a session",
    "Click × on the main window and choose Minimize to system tray to keep monitoring. To stop the app, choose Quit from the tray menu. Closing a server tab only hides that workspace."
  ],
  [
    "install.html#windows",
    "Installation",
    "Windows x64",
    "Download Best for Launch Setup EXE A regular workstation Run the installer, then use the Start menu Portable ZIP Fast startup with a self-contained folder Extract everything and run RemoteAnything.exe Single EXE Occasional use Open directly. It unpacks on each launch Desktop shortcuts and starting at sign-in are optional. Launching a second copy under the same OS account restores the existing window."
  ],
  [
    "install.html#linux",
    "Installation",
    "Linux x86_64",
    "Use a machine with a graphical desktop. Run the commands for your chosen package from the download directory. DEB package for compatible Debian or Ubuntu desktops. Start from the application menu or run remoteanything . sudo apt install ./RemoteAnything-amd64.deb Portable archive for a separate working folder. tar -xzf RemoteAnything-Portable-x64.tar.gz cd RemoteAnything ./RemoteAnything AppImage requires execute permission. chmod +x RemoteAnything-x86_64.AppImage ./RemoteAnything-x86_64.AppImage The standalone Linux binary also needs execute permission. For Chinese text, install a font such as Noto Sans CJK SC."
  ],
  [
    "install.html#server",
    "Installation",
    "Remote requirements",
    "Basic monitoring requires Linux, SSH, Python 3 and readable /proc data. The terminal uses Bash. NVIDIA metrics require nvidia-smi on the server. Other tools can work without a GPU. File transfer requires the SFTP subsystem. Port mapping requires TCP forwarding on the SSH server. Git Graph requires git and python3 on the server under your SSH account. Browse also uses SFTP. You can enter a known path manually. Starting TensorBoard requires Conda on the server and TensorBoard in the selected environment. Forwarding an existing service does not start another instance."
  ],
  [
    "install.html#upgrade",
    "Installation",
    "Verify and upgrade",
    "Download SHA256SUMS.txt from the same release. Compare the hash for the exact filename. Examples for Windows PowerShell and Linux follow. Get-FileHash .\\RemoteAnything-Setup-x64.exe -Algorithm SHA256 sha256sum RemoteAnything-amd64.deb Quit from the tray before upgrading. For portable builds, preserve archive and logs and extract the matching runtime and executable together. Check data locations before changing package type. Moving to a different computer may require entering your credentials again."
  ],
  [
    "install.html#maintenance",
    "Installation",
    "Windows maintenance",
    "Finish transfers and quit from the tray. Reopening the installer checks your account’s installation record. Update an older build or repair the same build. Downgrades are blocked. You can also start the uninstaller. Updates preserve data and uninstall keeps it by default. Back up local edits before explicitly removing the preview cache. Portable builds remain separate."
  ],
  [
    "install.html#mobile",
    "Installation",
    "Mobile",
    "Android and HarmonyOS includes the Android debug APK, unsigned ARM64 HAP, checksums and installation steps. iPhone and iPad includes the unsigned ARM64 IPA, simulator build and signing instructions."
  ],
  [
    "ssh.html#auth",
    "SSH & servers",
    "Choose a sign-in method",
    "Enter the address , username and SSH port separately. Do not paste train@host:22 into the address box. A blank name becomes IP-User-Port , for example 192.0.2.10-train-22 . Method What to enter Notes Password SSH password Use the remote account password Private key file Local private key Do not select a .pub file. Enter a passphrase if encrypted Pasted private key Entire key text Include BEGIN and END lines, plus a passphrase if encrypted RSA, Ed25519 and ECDSA keys in OpenSSH or PEM format are supported. Leave the Key passphrase blank for unencrypted keys. On the first connection, confirm the host fingerprint with your administrator."
  ],
  [
    "ssh.html#profiles",
    "SSH & servers",
    "Profiles and autofill",
    "When prompted, choose whether to save the new connection. Select No for a temporary session. Saved profiles remember credentials only after successful authentication with the vault enabled. Type at least four characters in the name, address, username, port or key path field to see suggestions. You can also click an offline address on the left. Selecting a profile fills in the connection and available credentials. Passwords, private keys and passphrases are masked and excluded from suggestions. File login still needs the original key file. Changing the host, user, SSH port or sign-in method clears filled secrets. In Servers , click a name in the connection table to rename it or clear it to restore the default. Right-click the row to edit or remove a server. Workspace tabs show the name only. See credential vault settings and adding or clearing profiles ."
  ],
  [
    "ssh.html#multiple",
    "SSH & servers",
    "Connect multiple servers",
    "Open Servers in the top bar. Select a host or user to include all ports underneath, or select individual ports. Check the table, click Connect selected and complete each sign-in. Server tree and connection table with matching selections The same host, user and port reuse an active connection. Different users or ports get separate tabs. A DNS name and IP address can be treated as separate hosts. Control Result Switch in My servers Connect, disconnect or cancel a retry without leaving the page Online server address Enter its workspace × on a tab Hide the workspace and keep the connection and tasks Monitor all Combine data from multiple servers"
  ],
  [
    "ssh.html#retry",
    "SSH & servers",
    "Reconnecting",
    "A red dot means at least one server is online. Windows also receives a taskbar badge request. Pending connections alone do not count. By default retries follow delays of 3, 6, 12, 24 and 48 seconds. The client stops retrying after five failures and reports each interruption at most once. Adjust alert and retry settings as needed. Manual disconnects, authentication failures and host key mismatches require manual action. The app resumes sampling and tries to restore TensorBoard tasks. Automatic ports may change. Terminals start new sessions without replaying commands. Restart incomplete transfers manually."
  ],
  [
    "resources.html#charts",
    "Resources & GPU radar",
    "Read the charts",
    "Open Resources on a server tab. Select the last 1, 5, 15 or 60 minutes and hover to see measured values. The charts use shape-preserving PCHIP interpolation. Values between samples are estimates. SSH status and probe time above the upload chart, with storage and CPU readings below Metric What it measures CPU and system memory Host totals. For one program, use Process monitor GPU utilization and VRAM Per GPU. High memory use can coexist with low compute utilization Receive and send Combined rates across non-loopback interfaces, including other processes and virtual interfaces Storage One bar per filesystem, split into used, available and reserved space Plan dataset and checkpoint storage around Available space."
  ],
  [
    "resources.html#connection",
    "Resources & GPU radar",
    "Check upload speed and SSH status",
    "The Send chart on the right measures uploads from the server. The badge above it shows the current SSH session and the time taken by the last SSH probe. RemoteAnything uses the existing session. It does not contact an external website or test internet access. SSH connected Recent samples are available. An upload rate of 0 B/s means no bytes were sent during that interval. Sampling The first rate after login or a counter reset requires two valid readings. Stale sample If no sample arrives for 15 seconds or three sampling intervals, whichever is longer, the current rate changes to — . Historical points remain visible. Probe timed out RemoteAnything retries the probe. One timeout is insufficient to declare the session disconnected. If No rate data appears, check access to interface counters on the host. For a confirmed disconnect, see automatic reconnect ."
  ],
  [
    "resources.html#radar",
    "Resources & GPU radar",
    "Find a free GPU",
    "The single-server header counts GPUs with valid readings, including busy ones. A dash indicates unavailable data. Idle GPUs must meet both limits, initially 5% utilization and 1 GiB of used memory. A new sample or threshold change updates the counts for matching devices. Changing the view does not create another sample or repeat an idle event. Open Monitor all → GPU radar for all online servers, or open the radar inside one server tab. Enter a model keyword such as 4090 , set minimum free memory to 16 GiB and select Idle . Check the host, GPU index and free memory. Double-click a row to open that server. Filter GPUs by model, free memory, utilization and state"
  ],
  [
    "resources.html#alerts",
    "Resources & GPU radar",
    "Log idle GPUs",
    "The default limits are 5% utilization and 1 GiB used memory. Set both thresholds and enable Log idle GPUs . The model, minimum free memory and idle thresholds apply across all online servers. After two consecutive qualifying samples, the client records the event in the server’s session log . It records each idle period once and skips samples with unknown utilization or memory. Keep the app running while monitoring. Check availability again before launching a job, as logging does not reserve a GPU."
  ],
  [
    "tensorboard.html#mode",
    "TensorBoard",
    "Choose a launch mode",
    "On a server tab, open TensorBoard → Add log directory . Choose a launch mode for each directory based on how long you want the service to run. Use case Mode After SSH disconnects Leave the server running overnight Persistent tmux TensorBoard stays on the server. Restore the tunnel before using its local URL Work only while connected, or use a host without tmux Direct SSH The service started by the client ends with the session Access a service that is already running Forward existing TensorBoard Forwarding stops and the existing service keeps running For the first two modes, specify a remote log directory and a Conda environment with TensorBoard installed. Stop a task before changing its mode in the details panel or under … → Edit task ."
  ],
  [
    "tensorboard.html#instances",
    "TensorBoard",
    "Manage multiple instances",
    "Save a separate task for each log directory. Enter the Conda environment, then use Scan and preview to check the event files. Both ports can be automatic. Select Start , or check several tasks and click Start selected . Once the service and tunnel are ready, Open dashboard and Open TensorBoard become available. A forward-only task has no log directory, so it offers only the TensorBoard view. Select a task name to check its path, local URL, launch mode and PID. Search by name, path or port. Use Recent to find a previous task. Filters retain checked rows even when hidden, so check the selection count before a batch action. Direct SSH and persistent tmux running on one server, with both view buttons available for PPO Each server has its own tabs and instance list. Open dashboards appear on the left. Instances stays on the right. Opening the same directory again returns to its existing tab. Closing a tab keeps the service and tunnel running. Select Stop under Instances to end the service. Training logs stay intact."
  ],
  [
    "tensorboard.html#recover",
    "TensorBoard",
    "Recover after an interruption",
    "After reconnecting, RemoteAnything checks the directory, tmux session, process identity and listening port for the current user. It reuses a running instance. If a different program owns the service, you can choose to forward it. Status Next step Ready to restore Restore the connection. The client verifies the service again before forwarding Restarting The managed tmux instance ended. The client is starting it again. Wait for both open buttons to become available Stopped Select Start . After reconnecting, you can also refresh the list using the button beside search Failed Open the error details. Check the Conda path, TensorBoard installation, port and directory permissions before retrying If tmux retains a dead pane, the client verifies ownership before replacing it. Sessions with an uncertain identity are left alone. Stopping a task explicitly disables recovery for that run. Minimizing to the tray keeps SSH connected. When Conda cannot find the environment If you see Conda environment not found , run conda env list in the terminal on this server. Under Instances → … → Edit task , check the Conda executable and the environment name or full directory path. Save the changes and start again. If an environment is missing from the list, check your SSH account and the Conda installation selected for the task. Open Error details to inspect the last few lines from the server. If TensorBoard is missing, check that it is installed in the selected environment. Direct SSH removes the tmux dependency and still requires a valid environment."
  ],
  [
    "tensorboard.html#browser",
    "TensorBoard",
    "Choose a browser",
    "Go to Settings → Preferences → Training dashboard → Open TensorBoard in . Keep the system default or choose In-app browser , Google Chrome or Microsoft Edge . If a chosen browser is unavailable the client asks before falling back to the system default. View the browser menu The dashboard and the original TensorBoard open in two tabs on the left. Instances stays on the right. The charts use test data. The in-app browser opens TensorBoard in a dedicated tab and restricts network access to that task’s loopback port. Copy the local URL to a desktop browser if you need file downloads or external links."
  ],
  [
    "tensorboard.html#dashboard",
    "TensorBoard",
    "Dashboard",
    "Select Open dashboard . Use the top-left selector to switch to another running directory on this server. Check directories and runs on the left to compare them. The dashboard reads scalar data directly from event files. Select Instances → Open TensorBoard for images, histograms and other plugins. Select rollout under collect to plot env_return and total_return together Double-click a run to edit its display name and color. Switch between step and elapsed time. Overlay raw samples, use EMA or a moving average, or apply PCHIP interpolation."
  ],
  [
    "tensorboard.html#filters",
    "TensorBoard",
    "Navigate the metric tree",
    "Suppose a run logs collect/rollout/env_return , collect/rollout/total_return and collect/progress . Each slash adds a level to the metric tree. Action Result Select collect See all three metrics Select rollout See both return charts under that branch Select env_return Focus on one metric for the selected runs Check progress Add a progress chart to the current selection Click the disclosure arrow Expand or collapse a branch while keeping the same charts Search by full tag or leaf name. Selecting a branch during search displays its matching descendants. Clearing the query restores the previous tree layout. Large branches display up to 16 charts per page. Use the page controls to continue. Select Filters to hide the metric panel and Collapse sidebar for icon-only navigation. Both panels can be restored independently. Two charts using the full workspace with the filters and navigation collapsed"
  ],
  [
    "tensorboard.html#compare",
    "TensorBoard",
    "Comparing and exporting",
    "Under Instances on the current server, select two to eight running log directories and click Compare selected . Matching tags share a chart. Tags present in just one directory are also available. The dashboard displays up to 16 metrics and eight curves per metric. Expand a chart to compare runs. Drag for linked readouts, Shift-drag to zoom and double-click to reset. The @ annotation identifies the nearest actual observation when steps differ. Run comparison with raw statistics and smoothed curves using sample data The table shows the latest value, best value and best step. Mean and standard deviation use the most recent 100 valid points. Target step and time appear for target rules. The chart menu includes units, scaling, optimization direction, axis limits, line width and export fonts. CSV and XLSX export retained raw samples. PNG, SVG and PDF export the current plot. LaTeX exports a summary. Smoothing and downsampling affect the plot only."
  ],
  [
    "tensorboard.html#cache",
    "TensorBoard",
    "Refresh, cache and traffic",
    "Use Log settings for recursive scanning, columns, intervals and downsampling. Auto mode uses remote Python 3 first. If unavailable, you can approve local SFTP decoding. This transfers raw file data and can use more bandwidth. Under Settings → Preferences → Training dashboard , the defaults are a 10-second interval and 2,000 plotted points per curve. Data saver extends routine intervals to at least 60 seconds. Initial scans and backlogs catch up in batches. Inactive sources with no alert rules pause polling. A source retains up to 50,000 points, with at most 20,000 per series. Local disk caching defaults to 500 MiB. Disable or clear it independently. Clearing cached observations and offsets may require a rescan. Remote event files are kept."
  ],
  [
    "tensorboard.html#alerts",
    "TensorBoard",
    "Metric alerts",
    "Open Metric alerts , choose a run and metric, then enable a rule. Watch for NaN or Inf, targets, sudden increases, new records or stalled updates. Configure raw thresholds, consecutive samples and cooldown. Rules pause during initial loading, disconnects and backlog replay. To detect CUDA OOM or completion markers, specify the separate text file used for training output and set a completion marker. See Notifications for delivery settings or Research tools for experiment records."
  ],
  [
    "tensorboard.html#launch",
    "TensorBoard",
    "Start a new instance",
    "Click Add log directory . This example uses TensorBoard from the agentopsd environment to read logs for GeoOPSD. Adding a directory with independent automatic port options Field Example and meaning Task name Blank uses the parent directory name, GeoOPSD here Conda path Blank for discovery or specify the remote ~/miniconda3/bin/conda executable Conda environment agentopsd or an absolute environment path Remote log folder /home/train/projects/GeoOPSD/tf-logs , containing event files or per-run subdirectories Remote port Listening port on the server Local port The port the local browser connects to Select Start TensorBoard and forward the port after saving , or save the task and click Start under Instances . Once the service is running, select Open TensorBoard to visit the forwarded URL."
  ],
  [
    "tensorboard.html#forward",
    "TensorBoard",
    "Forward an existing instance",
    "Choose Forward existing TensorBoard and enter the remote port if known. The local port can remain automatic. Remote discovery looks for instances owned by the current user. Choose a port if there are multiple instances. If none are found, the app tries 6006 . With 6006 (remote) → 16006 (local) , the browser opens http://127.0.0.1:16006/ . SSH forwards the traffic to port 6006 on the remote loopback interface. Use the actual URL on the task card."
  ],
  [
    "tensorboard.html#ports",
    "TensorBoard",
    "Change ports",
    "Under … → Edit task , set each port independently. Clear Automatic to enter a number from 1 to 65535. Automatic allocation tries the previous port first. A conflict on a fixed port requires a different choice. Two servers can both use 6006 remotely. Assign different local ports, such as 16006 and 16007 . Use … → Change ports on a running task. A local port change tests a new tunnel first. Changing a managed remote port requires confirming a restart. Use Check ports to identify the owner. Prefer a free port. See port and process controls if you need to release one."
  ],
  [
    "tensorboard.html#guide",
    "TensorBoard",
    "Use the connection guide",
    "Select … → Connection guide for the actual host, ports, URL and manual startup and forwarding commands. While the app's tunnel is active, just open the browser. Stop the task before running a manual tunnel on the same port."
  ],
  [
    "research.html#workspace",
    "Research tools",
    "Open Research tools from the sidebar",
    "Connect over SSH and select Research tools just below TensorBoard in the server sidebar. Check the server and SSH account at the top right, then choose a tool. You can start an independent experiment without adding a log directory or starting TensorBoard. When you switch pages or server tabs, return to the same server to continue editing. Click Save snapshot before disconnecting or quitting to keep a record. Browsing folders and downloading files use SFTP. Reading experiment details requires python3 on the server. Since v1.5.1, Research tools has its own entry in the sidebar. In v1.5.0, open TensorBoard → Research tools in a separate window. Closing that window stops further launches in that version."
  ],
  [
    "research.html#experiments",
    "Research tools",
    "Record an experiment",
    "In Experiments → Linked task , choose a task or select Independent experiment . Save any edits before switching tasks because the selection repopulates the form. Check the experiment name and Conda environment. Replace the example paths below with paths on your server. Field Example How the app uses it Working directory /home/train/projects/GeoOPSD Starting directory for training. Relative script and config paths resolve from here Script train.py Entry point for the resume command and queue Config file configs/train.yaml Passed to the script with --config when filled in Log directory /home/train/projects/GeoOPSD/tf-logs Links the experiment to TensorBoard event files Weights /home/train/checkpoints/run-01 Shared with the folder in Checkpoints Git repository /home/train/repos/GeoOPSD Can point to a separate checkout. Click Open repository to inspect its history Enter the training PID and leave the field. If the current GPU sample contains that process, the app fills in its GPU indices. Enter Best accuracy manually or choose an accuracy series under Metric to use the highest value among the loaded samples. Check the run and tag first, especially when both training and validation accuracy are available. Add your notes and click Save snapshot . The list shows the latest 300 local snapshots for this server account. In narrow windows the list moves below the form. Select a snapshot and click Load to restore its fields or Export JSON to save a separate copy. If you supplied a Git path and PID, the app also tries to record the commit, branch and process details. Snapshots store metadata and paths. Download code, weights and logs separately. Keep passwords and keys out of your notes. Experiment settings, metrics and local snapshots with sample data"
  ],
  [
    "research.html#conda",
    "Research tools",
    "Inspect and compare Conda environments",
    "Open Conda and click List environments . If detection fails, enter the remote executable path, such as ~/miniconda3/bin/conda . Choose A and click Inspect A . The summary identifies Python, PyTorch, CUDA and TensorFlow versions from installed packages. A dash means no matching package was identified. The CUDA value describes packages in this environment. Check the server driver separately. Choose B and click Compare to see missing packages, version differences and changes between pip and Conda installations. Both export buttons use A. environment.yml lists Conda and pip packages with version pins and omits private channel URLs and environment variables. requirements.txt lists Python packages and versions from installed .dist-info metadata. Check package sources, system dependencies and drivers separately when reproducing a run. Check package versions and sources for the selected Conda environment"
  ],
  [
    "research.html#queue",
    "Research tools",
    "Queue training by time and GPU availability",
    "Each server has its own queue. Scheduling starts disabled. Jobs run one at a time in the order added. Later jobs wait while the first job is ineligible. Under Experiments , verify the trusted work folder, environment, .py or .sh script and optional config file. Use an absolute work path or one starting with ~/ . The account needs permission to write logs there. Open Job queue and check the script at the top. Use Edit experiment to change it. Leave GPU blank for automatic selection or enter a single index. Set the earliest start in your computer’s local time, minimum free VRAM and maximum utilization. For example, require at least 4,096 MiB free and at most 10% utilization. The app checks recent samples and cannot reserve a GPU. Enter any additional arguments, such as --epochs 30 , then click Add to queue . Quote values containing spaces. For another run, edit the parameters and add another job. Each entry keeps the settings in effect when you added it. Click Review and enable . Check the SSH account, scripts, arguments and resource conditions, then click Allow launches . The client waits for a fresh, valid GPU sample that meets the conditions. Select a job to see launch details and the log path. The process writes standard output and errors to training-*.log in the work folder. After a successful exit, the queue waits for another fresh sample before checking the next entry. An enabled queue keeps running when you switch pages or servers, or minimize to the system tray. Click Pause queue to prevent further launches. Disconnecting SSH or quitting the app also stops scheduling. Jobs already running on the server can continue. Reconnecting never replays the queue automatically. After a failure or disconnection, check the log and remote processes before starting another copy. Three queued jobs with the launch command for the selected job"
  ],
  [
    "research.html#distributed",
    "Research tools",
    "Inspect distributed workers",
    "Open Distributed and click Inspect ranks . Group workers by master address and port, then check PID, Rank, Local, World, visible GPUs and Slurm job ID. Results cover processes on this host that belong to the current SSH user and expose the relevant training fields. For a multi-host run, inspect each server separately. The number of local processes may be smaller than World. If the list is empty, check Process monitoring to confirm the job is running, then check which training fields the launcher sets. Check local workers by rank and visible GPU"
  ],
  [
    "research.html#checkpoints",
    "Research tools",
    "Download checkpoints or prepare a resume command",
    "In Checkpoints , select a folder and click Scan . The list shows common checkpoint files in that folder, newest first. The summary shows total and selected sizes. If a run has its own subfolder, open it and scan again. Select files and click Toggle best to protect them during cleanup on this computer. Click again to remove the local mark. Select one or more files, click Download and choose a local folder. If names conflict, choose an empty folder or use File transfer to resolve them. Fill in the script under Experiments , select one checkpoint and click Resume command . Check the environment, work folder and whether the script accepts --config and --resume . Edit the command as needed before copying it. Run the command yourself in a terminal when ready. Review file sizes and protection status after a checkpoint scan"
  ],
  [
    "research.html#cleanup",
    "Research tools",
    "Clean up old checkpoints",
    "Confirmation permanently deletes remote files. Download anything you need to keep first. Check the purpose of each file, particularly .bin , .h5 and .hdf5 files that may hold datasets. Scan the folder again, select older files with Ctrl or Shift , and click Clear selected . A batch can include 1 to 100 unprotected files. Verify the server, full paths, number of protected files and estimated space savings. Expand the details for longer lists. Choose Cancel if anything is unclear. After confirmation, review the deleted and skipped counts. Click Scan again to verify the result. If the connection drops, check the folder after reconnecting. Cleanup protects local best marks, names containing labels such as best , last or latest , the newest checkpoint, linked files and files updated in the last two minutes. The server checks file identity and usage again before deletion. It skips changed or busy files and files for which the filesystem cannot grant an exclusive lease."
  ],
  [
    "research.html#datasets",
    "Research tools",
    "Preview research data",
    "In Data & images , enter a remote path in A and click Preview . You can also right-click a file in the remote list in Terminal or File transfer and select Research preview . If a reader module is missing, click Find environments , select a trusted environment with the module under Remote Python , and retry. Format Preview NPY, NPZ Shape, data type and sample values. Statistics cover up to the first 1,024 elements. NPZ checks up to 64 entries MAT, H5, HDF5, Parquet Variables, datasets or table schema. Standard MAT requires scipy , MAT 7.3 and HDF5 require h5py , and Parquet requires pyarrow CSV, JSON, YAML Up to the first 64 KiB of text. Large files show a partial preview Safetensors Tensor names, types and shapes from a header up to 256 KiB PLY, PCD, OBJ XY projection of up to 4,096 sampled points, coloured by Z height. Some compressed or unusual layouts provide headers only Previews show bounded samples or metadata. The reader skips pickled object payloads. Use Checkpoints to inspect sizes and download model files such as .pt and .pth ."
  ],
  [
    "research.html#images",
    "Research tools",
    "Compare two images",
    "Enter remote image paths for the same scene in A and B, then click Preview . Leave B empty to view a single image. PNG, JPG, BMP and WebP images can each be up to 24 MiB and 16 megapixels, with a maximum side length of 16,384 pixels. In Side by side , both images zoom and pan together. Scroll over a detail to zoom around the pointer, then drag to pan. The footer shows pixel coordinates and colour at the pointer. Choose Swipe and move the slider to shift the divider. The viewer aligns image centres. Check dimensions and alignment before interpreting pixel differences. Click Fit to reset the view. Export PNG saves the visible comparison with the current zoom and divider position. Download the original files separately for full-resolution copies. Drag the divider to compare two point cloud images of the same scene"
  ],
  [
    "processes.html#gpu",
    "Processes & tasks",
    "Read the GPU process table",
    "Filter Process monitor by PID or name. Refreshing the sample preserves the search and any rule being typed. Each PID appears once per server, even when it uses multiple GPUs. PID Name GPU IDs VRAM (MiB) RSS (MiB) 4491 python 1/2 444 / 462 3872 PID 4491 uses 444 MiB on GPU 1 and 462 MiB on GPU 2. The last column shows resident system memory (RSS). A dash indicates unavailable data. The table lists processes reported by the NVIDIA driver. Find CPU-only processes under Task manager → Process control ."
  ],
  [
    "processes.html#watch",
    "Processes & tasks",
    "Watch a training job",
    "Double-click a row or select it and click Watch PID . You can also add a rule by process name, script name, PID or working directory. A directory rule includes subdirectories. Select a rule in the table and choose a time range at the top right. The charts stay empty until you add a rule. The first sample produces a single point. The left chart sums VRAM across GPUs for each process. The right chart tracks RSS. A flat line can mean stable allocations. Check the latest sample time, CPU and I/O activity to see whether work is progressing. Multiple watch rules and the selected process history Rules track processes owned by the SSH user. After the first match, PID and start time identify the original process. The client writes an exit to the server’s session log after two complete samples confirm it. Low activity, changing directory or a lost connection alone cannot establish an exit. Exits during a disconnect may go undetected. Each server supports 16 rules and up to 64 history series. Narrow a rule that matches over 256 processes. Removing a rule leaves the training job running."
  ],
  [
    "processes.html#ports",
    "Processes & tasks",
    "Inspect or free a port",
    "Open Task manager → Ports . Enter remote and local TCP ports in the table. Only port numbers are editable. Click Check ports at the bottom right to populate PID, name and working directory. Permissions can limit visibility. Double-click a valid directory to open it in file transfer. Port checks show remote and local listeners separately Freeing a port can terminate a process. Check the machine, PID and directory first. For a TensorBoard conflict, try changing the mapping . Stop a managed instance from its own task card."
  ],
  [
    "processes.html#end",
    "Processes & tasks",
    "Manage remote processes",
    "Refresh the process list under Task manager → Process control . Filter your remote account’s processes by PID, name or directory. Select a row to add a watch. If you need to stop a job, save a checkpoint, request termination and review the confirmation. Force termination only if normal shutdown fails and you can accept data loss."
  ],
  [
    "files.html#terminal",
    "Terminal & files",
    "Change directories in the terminal",
    "Open Terminal . A spinner appears while the shell starts. The remote directory is on the left and an interactive Bash session is on the right. If initialization times out, check that SSH is connected and select Retry . Try these commands in the shell. cd ~/projects pwd If the directory exists, the left pane should match the output of pwd at the next prompt. A nested shell or a custom prompt can interrupt synchronization. After an SSH reconnect, check your path in the new shell. Commands are never replayed."
  ],
  [
    "files.html#transfer",
    "Terminal & files",
    "Upload and download",
    "Open File transfer . Your computer is on the left and the remote server is on the right. Navigate to the source and destination folders. Goal Select Direction Upload a training script Local file on the left → To server Download model weights Remote file on the right ← To computer Neither arrow is selected initially. Click an arrow to select it, click it again to clear it, or choose the opposite arrow. File selections remain. Start requires files and a direction. The direction stays locked while transferring or paused. Confirm the direction and destination, then start the transfer. The progress area shows file count, bytes, speed and estimated time left. Local and remote folders with direction controls between them"
  ],
  [
    "files.html#conflict",
    "Terminal & files",
    "Resolve name conflicts",
    "Overwrite replaces the destination. The source stays unchanged. Keep both gives the incoming file a different name. Use it to compare model versions. Skip leaves the destination untouched and moves on. Cancel stops the batch and retains completed files. The client writes a temporary file before committing the result. If the SFTP server lacks atomic replacement, keep both copies or use a new destination folder."
  ],
  [
    "files.html#pause",
    "Terminal & files",
    "Pause or interrupt",
    "Pause and resume within the same connection. Transfers continue while the window is in the tray. Submit unfinished transfers again after disconnecting or quitting. Only regular files and directories are transferred. Symbolic links and devices are skipped. A folder listing is limited to 20,000 entries and a transfer to 50,000 items. Split large datasets into batches by subfolder."
  ],
  [
    "files.html#open",
    "Terminal & files",
    "Open a remote file",
    "Double-click a regular file in either remote list or right-click Open with… . SFTP downloads a cached copy. Choose a trusted local viewer for unknown extensions. Scripts are opened as text. After saving, return to the client and let the file settle. Choose Sync to server or Not now . The client compares remote metadata and contents before replacing the original. Conflicts preserve local edits. Reopen the file and choose the local copy to reconsider, or upload separately from the folder under Preferences → Files & cache . To inspect arrays, tables or images, right-click a remote file and choose Research preview . The app opens Data & images on the same server, fills in A, clears B and starts the preview. Add a second image in B for a swipe comparison . To inspect code history, right-click a remote project folder in Terminal or File transfer and select Open in Git Graph . See branches, commits and diffs ."
  ],
  [
    "files.html#ide",
    "Terminal & files",
    "Open a remote folder",
    "Editor selector below the remote tree, with Bash on the right In Terminal , browse to your folder on the left. Choose VS Code or PyCharm below the listing and select Open remote folder . The left pane determines which folder opens. Right-click the shell to copy, paste, clear, change directories or restart an exited session. Use Ctrl+Shift+C and Ctrl+Shift+V for the clipboard. Ctrl+C interrupts the command. VS Code requires OpenSSH and the Remote - SSH extension. With a key file or nonstandard port, the app asks before appending a dedicated Host entry to ~/.ssh/config . Check your IDE’s SSH configuration and connection target. PyCharm needs a registered JetBrains Gateway. Initial setup may require deployment and licensing. You can specify a remote PyCharm installation directory in Remote development . Editors establish independent SSH sessions and may require authentication again. The client does not pass your password or private key contents to the editor."
  ],
  [
    "files.html#editors",
    "Terminal & files",
    "Configure remote development",
    "Check your local editors in Settings → Preferences → Remote development . When a path is blank, the client searches the environment in this order. Local editor First Second Last VS Code VSCODE_PATH VSCODE_HOME PATH PyCharm PYCHARM_PATH PYCHARM_HOME PATH Remote development detects VS Code and shows that PyCharm still needs configuration To choose a version or resolve a missing editor, click Browse and select the local executable. An explicit path takes priority. Clear it to restore automatic detection. Click Detect again to check the result. After changing environment variables, you may need to quit from the tray and restart. The optional remote IDE directory takes a Linux path on the server."
  ],
  [
    "git-graph.html#open",
    "Git Graph",
    "Open a remote repository",
    "Connect over SSH and select Git Graph in the server tab. Check the selected server tab and connection status. Enter a project folder such as /home/train/projects/GeoOPSD in Remote path , or click Browse to explore folders over SFTP. Click once to select a folder or twice to enter it. Leave the list unselected to use the current folder. Check Selected folder at the bottom. Click OK to fill in the path, then Open repository to read the history. Selecting GeoOPSD under projects puts its full path in the Selected folder field In Terminal or File transfer , you can also right-click a remote folder and choose Open in Git Graph . The path dropdown remembers the last 10 repository roots per saved server. Temporary connections keep paths for the current session only."
  ],
  [
    "git-graph.html#graph",
    "Git Graph",
    "Read branches and merges",
    "Each row represents a commit. Follow the colored lines down to its parents. A double circle marks a merge. Commits appear in topological order, so check timestamps when comparing branches. Selecting a commit on feat/amp shows changes to train.py below the sample graph Label Meaning HEAD → main The server working tree has main checked out origin/main A remote-tracking branch recorded on this server. It may lag behind the hosting service feat/amp The branch that introduced mixed precision in this example v0.4.0 A tag on the baseline commit"
  ],
  [
    "git-graph.html#commits",
    "Git Graph",
    "Filter branches and search commits",
    "Choose a branch from All branches to narrow the history. Type part of a commit message, author or hash to find matches on the current page. Press Enter or use the up and down arrows beside the search field to search across pages. Each page holds up to 200 commits. Use the left and right arrows next to the range, or scroll down again at the bottom of the list to load the next page."
  ],
  [
    "git-graph.html#diff",
    "Git Graph",
    "Compare file changes",
    "Select a commit to open Commit details . Click the copy icon beside the short hash to copy the full hash. Choose train.py on the left. The right pane shows old and new line numbers, red - lines for deletions and green + lines for additions. In the example, the training loop introduces torch.autocast . Select a merge commit and use Compare to switch parents. Comparing with the first parent usually shows what the merge brought into the original branch. Drag the dividers to resize the graph, file list and diff. Use the arrow on the right to collapse or expand details. The client loads files and diffs on demand and caches the last eight items in memory. Binary files show status only. A comparison can list up to 2,000 changed files. Previews are limited to 192 KiB, 4,000 lines and 2,048 characters per line."
  ],
  [
    "git-graph.html#watch",
    "Git Graph",
    "Watch commits and pushes",
    "Open a repository and click Watch . Choose a local branch or all local branches, enable Local commit , Push succeeded , or both, then click Start watching . Checks run every 30 seconds by default. The range is 5 to 3600 seconds. The first check establishes a baseline. Select a branch, check interval and events or stop an active watch Local refers to the checkout on the SSH server. A commit followed by a successful push can generate two messages. Use the bell while the window is open. When minimized to the tray, the app sends a system notification. Refresh updates the graph and clears the new event count on the watch button. Inbox read status is independent. Separate notifications for a commit and a push Watches continue across tabs. They pause offline, resume from the last successful check and end when you quit. Use Settings → Preferences → Git activity to stop a watch or set defaults for new watches. Each check reads up to 256 recent reflog entries. Pushes require an update by push entry for a remote-tracking ref. Branch switches, failed pushes and pushes with no changes produce no success event. Direct URL pushes, missing reflogs and high activity can leave gaps. A push elsewhere on GitHub does not update the server’s reflog automatically."
  ],
  [
    "git-graph.html#network",
    "Git Graph",
    "Check GitHub and allow local access",
    "Browsing history and watching a repository work without contacting GitHub. For recognized github.com origins, click Check GitHub to read public branch tips over HTTPS from the SSH server. Click the status for details and the time of the last check. Local access requires confirmation for the current repository Status What you can do Server direct Check the number of public branches and whether the checked-out branch matches GitHub. Server unreachable After a network error or timeout, choose Use local network or Cancel . Existing history stays available. Click the status to reconsider. If minimized, return to the repository to confirm. Local network Your computer queries public branches for this repository only. SSH credentials remain private. Terminal commands are unaffected. Click to retry direct access or stop local access. Check failed Check the origin, public read permissions and certificate. Certificate or authorization failures do not trigger local fallback. Once enabled, Refresh repeats the check. The client tries the server first by default. Permission ends when you change repositories, restore direct connectivity or disconnect SSH. Adjust timeouts, attempts, prompts and automatic return or revoke access under Settings → Preferences → GitHub access . GitHub connection options and permission controls"
  ],
  [
    "git-graph.html#refresh",
    "Git Graph",
    "Refresh and read-only access",
    "Refresh rereads Git history already on the SSH server. Selecting a branch only filters the view. The client never runs fetch , pull or push or switches the checked-out branch. The graph omits uncommitted changes. To see training curves, select an event directory separately in TensorBoard ."
  ],
  [
    "git-graph.html#errors",
    "Git Graph",
    "Troubleshoot a repository",
    "Message or symptom What to check Path not found Verify the server, spelling and case of the remote folder. Use Browse to select it again Git repository not found The folder exists. Choose a project root containing .git . If the app finds a parent repository, verify the path and click Open parent repository Browse fails Check SFTP access for this account. If you know the path, enter it manually and click Open repository Git missing or query failed Confirm that SSH is online and the remote account can run git and python3 and read the repository This repository has no commits yet The repository opened successfully. Refresh after its first commit Repository references changed Click Refresh and select the branch and commit again Run these read-only checks in the server’s Terminal , substituting your project folder. The last command prints the repository root that contains the folder. git --version python3 --version git -C /home/train/projects/GeoOPSD rev-parse --show-toplevel"
  ],
  [
    "prompts.html#ssh",
    "Prompt Template",
    "SSH access",
    "Open Prompt Template on a server tab or pick a server under Monitor all . Choose SSH access . The preview includes the host, account, SSH port and authentication method. The prompt asks an AI tool on your machine to verify the fingerprint, connect and report the current user, host and working directory. Copy prompt only writes to your clipboard. RemoteAnything does not contact an AI service or run the prompt. Use a trusted tool with access to your local terminal."
  ],
  [
    "prompts.html#tensorboard",
    "Prompt Template",
    "Local TensorBoard",
    "Choose Local TensorBoard and select a saved experiment or Custom experiment . Enter the Conda environment and remote log directory for a new experiment. Leave the Conda binary blank for discovery. Select automatic or fixed ports independently. Review the preview. A running task includes its actual mapping and instructions to verify and reuse it. Forward-only tasks preserve the existing remote service. Copy the prompt into a local AI tool. It asks the tool to check the HTTP response, return a clickable local link and mapping, and explain how to stop the session. TensorBoard prompt with an example server and hidden credentials"
  ],
  [
    "prompts.html#secrets",
    "Prompt Template",
    "Control credential disclosure",
    "Secrets default to <redacted> . Prefer a local SSH agent, key path or interactive authentication. If you need the full credentials, verify the recipient before confirming Include credentials . Sign-in method Information included after confirmation Password Login password Pasted key Private key text and passphrase Key file Path and passphrase. Confirm Include private key text separately to read the file The app can use an active connection or an available saved credential when the vault is enabled. Copying, leaving the page or waiting 60 seconds masks the preview again. This cannot revoke copied or pasted data . Clipboard history, sync services, AI logs and chats may retain copies. Never post full prompts in issue reports."
  ],
  [
    "mobile.html#install",
    "Android & HarmonyOS",
    "Install and connect",
    "Download the Android debug APK · SHA-256 The Android debug APK requires Android 9 or later. Verify the source and SHA-256 checksum. Different builds may use different signing keys. Back up connection details before upgrading. Download the unsigned HarmonyOS ARM64 HAP · Checksums · Build instructions The package targets HarmonyOS 5.1 API 18. Sign it with a developer certificate and device profile before installation. Physical device verification is pending. The mobile interface uses Chinese labels. On Servers (服务器) , tap ＋ . Enter the host, SSH port and username separately. Choose a password, a private key file or a pasted private key. Include the BEGIN and END lines. Supply a passphrase for an encrypted key. Long-press an input to use the system editing menu. Verify the server fingerprint before signing in. The app saves connection details and host fingerprints. It does not store passwords, private keys or passphrases in profiles. Keep clipboard and keyboard history in mind when pasting sensitive text."
  ],
  [
    "mobile.html#fingerprint",
    "Android & HarmonyOS",
    "Verify the host fingerprint",
    "Ask the administrator for the SSH host key fingerprint through a trusted channel. If you have access to an independent server console, run the following command there to list the fingerprints of public host keys in the default OpenSSH directory. For custom host key locations or ports, confirm which SSH service is in use. See OpenSSH host keys and ssh-keygen . for key in /etc/ssh/ssh_host_*_key.pub; do ssh-keygen -E sha256 -lf \"$key\" done Compare the full string beginning with SHA256: on your phone. Trust only an exact match. Cancel if you cannot verify it. After a server rebuild or key rotation, verify the new fingerprint independently. On Android, long-press the offline server card, tap Reset host trust (重置主机信任) , reconnect and check the fingerprint again."
  ],
  [
    "mobile.html#monitor",
    "Android & HarmonyOS",
    "Multiple servers, alerts and compact windows",
    "Resources refresh about every five seconds. CPU and network rates require two samples. The Linux host needs Python 3 and NVIDIA monitoring requires nvidia-smi . Return to the server list to add another host while keeping existing connections open. The badge next to Upload shows whether the SSH session is receiving fresh data. 0 B/s means no traffic during the interval. A dash means the rate is unavailable. Failures or 15 seconds without a new sample trigger a warning. After returning to the foreground, wait for a fresh sample. Android network card with demo data showing online, delayed and disconnected states Action Android HarmonyOS project Check GPUs GPU 雷达 combines all hosts. Tap a GPU for recent trends Switch hosts to view GPU load and memory Enable alerts Open 设置 → 系统通知 . Idle thresholds are adjustable Open 消息 → 开启系统通知 Use a small window Tap 小窗 in Resources or Training and allow picture-in-picture Resize the app on a device that supports freeform windows The default idle rule requires at most 5% GPU utilization and 1024 MiB of used GPU memory for two consecutive samples. Android polls in the foreground and picture-in-picture. The phone may suspend background work. Alerts can stop after locking the screen or closing the app. Check the update time and connection status."
  ],
  [
    "mobile.html#training",
    "Android & HarmonyOS",
    "View training logs",
    "Open Training (训练) and enter the absolute path on the server, such as /home/train/project/tf-logs . Built-in charts (内置看板) read new scalar events about every ten seconds. Open collect and then rollout to see that branch, select a leaf for a single metric, or tap 上一级 to return to the parent. Android supports comparing runs, dragging to inspect and pinching to zoom. On HarmonyOS, switch metrics within a branch. Statistics cover samples retained in memory. TensorBoard link (TensorBoard 链接) starts TensorBoard on the server, optionally in a named Conda environment. SSH forwards it to a phone-local URL such as http://127.0.0.1:16006/ . Wait for startup, then open it in the browser. Android offers custom ports. HarmonyOS uses remote port 6006. Keep SSH connected and tap Stop (停止) when finished. Other apps on the phone may also be able to reach the local port. If the charts are empty, check directory permissions and event files. If the URL fails, check whether the noninteractive SSH environment can find tensorboard or conda and whether the remote port is available."
  ],
  [
    "mobile.html#tools",
    "Android & HarmonyOS",
    "Terminal and files",
    "The terminal supports line input, arrow keys and Ctrl+C. Full-screen terminal programs may render incorrectly. Android also offers process, port, Conda environment and read-only Git history views under More (更多) . File transfers require SFTP on the server. On Android, browse a remote folder, tap a file to download it or tap Upload (上传) to select a local file. Long-press an entry to use its path for training logs. On HarmonyOS, enter the full remote filename before choosing a direction. Choose a new name if the destination exists. Check for partial files after an interrupted transfer."
  ],
  [
    "apple.html#build",
    "iPhone & iPad",
    "Download and run",
    "Requires iOS 17 or iPadOS 17 or later . Verify the SHA-256 checksum after downloading. Device Download How to use it iPhone or iPad simulator on a Mac Universal simulator ZIP Works on Apple silicon and Intel Macs. Extract RemoteAnything.app from the ZIP. Physical iPhone or iPad Unsigned ARM64 IPA Sign both the app and the Monitor extension before installing. Try the simulator. Start one simulator in Xcode, then open a terminal in the directory containing the extracted RemoteAnything.app . Run these commands to explore the demo without SSH credentials. xcrun simctl install booted RemoteAnything.app xcrun simctl launch booted io.remoteanything.mobile.ios -demo"
  ],
  [
    "apple.html#source",
    "iPhone & iPad",
    "Build from source",
    "For device testing, download the full project and configure signing in Xcode. Install Xcode 16 or later, CMake and XcodeGen. Keep the repository layout intact. The app uses shared sampling code and a TensorBoard event reader from adjacent directories. From the repository root, run these commands. The preparation script downloads and verifies native SSH dependencies and builds a library for devices and simulators. cd src/mobile/ios bash Native/prepare.sh xcodegen generate open RemoteAnything.xcodeproj Select the RemoteAnything scheme and an iPhone or iPad simulator in Xcode. To try sample data without SSH credentials, add -demo under Edit Scheme → Run → Arguments and run the app. Disable this argument and relaunch before connecting to your server. To run on a physical device, assign RemoteAnything and Monitor to the same development team and set a unique APP_ID in the project. The app uses that identifier and the extension adds .monitor . Run xcodegen generate again after editing project.yml . You can also launch the app and tap 查看演示数据 on the server list. Demo sessions use local samples. They do not run commands on a server or transfer files."
  ],
  [
    "apple.html#connect",
    "iPhone & iPad",
    "Add an SSH server",
    "Under Servers (服务器) , tap 添加 SSH 服务器 and enter the host, username and SSH port. Leave the name empty to use a combination of those fields. Choose a password, a private key file or a pasted private key. Supply the passphrase for an encrypted key. Allow local network access when connecting to a server on your LAN. To save credentials, enable 在本机钥匙串中保存凭据 . Unlock them with Face ID, Touch ID or the device passcode when prompted. Saved credentials are tied to the original host, port, account and fingerprint. Tap 连接服务器 and verify the SSH fingerprint . Tap 确认并连接 only for an exact match. If the key has changed, check with your server administrator before proceeding. Keep up to six SSH sessions open. Tap the server name at the top to switch hosts. If the 打开服务器 action appears in Shortcuts, use it to reopen an active workspace. Offline hosts still require manual login. Shortcuts integration has yet to be tested on a physical device. Use the server list if the action is missing."
  ],
  [
    "apple.html#resources",
    "iPhone & iPad",
    "Monitor GPUs and host resources",
    "Under Resources (资源) , select a GPU by index to view utilization and memory use. The total includes busy GPUs. The idle count depends on utilization and memory thresholds. CPU and network rates require two valid samples. If readings are missing, check the server requirements . The badge above Upload reports the SSH connection to the host. Green means a sample arrived. A failed sample or 15 seconds without an update brings up a warning. Rates show — until fresh readings arrive. The time in milliseconds includes execution of the remote sampling command. Tap 空闲 to adjust alerts. The default rule requires at most 5% utilization and 1024 MiB of used GPU memory for two consecutive samples. Open 更多 → GPU 资源雷达 to filter GPUs on the current server by model, free memory or idle status."
  ],
  [
    "apple.html#training",
    "iPhone & iPad",
    "Compare training runs",
    "In Training (训练看板) , tap 添加日志目录 and enter a remote path such as /home/train/project/tf-logs . Enable 包含子目录 to include nested runs. Tap 开始同步 . Dashboard (内置看板) reads event files directly. Choose up to five runs. Open collect and then rollout to see the metrics in one branch. Select a leaf to focus on one tag, or tap 上一级 to move up a level. Drag on a chart to inspect the sample nearest to a step. Dashboard settings (看板设置) lets you overlay raw values and adjust exponential smoothing. Tap 原始记录 to check extrema. Each connection keeps up to 128 series and 80,000 points. Statistics cover only the retained samples. After a memory warning each session trims its history to at most 16,000 training points and 60 resource snapshots. A maximum of two sessions can read and decode training logs at once. Tap the pencil below a chart to freeze the current view. Mark up the image with a finger or Apple Pencil, then tap 导出图片 to open the system share sheet. Markup leaves the original event logs intact. Scroll through metrics on iPhone. On a sufficiently wide iPad, use the sidebar to switch tools and compare charts side by side. A group with a single metric uses the full row. Training dashboard in iPad Simulator with demo data"
  ],
  [
    "apple.html#link",
    "iPhone & iPad",
    "Open TensorBoard in the browser",
    "Select TensorBoard 链接 . Enter a remote Conda environment, or leave it blank to use tensorboard from the SSH environment. Specify the remote and local ports, or leave them blank for automatic selection. Tap 启动并转发 , wait for the loopback URL and tap 在浏览器中打开 . Keep the app in the foreground. Other apps on the device may be able to access the local port. Tap 停止转发 before switching log directories."
  ],
  [
    "apple.html#activity",
    "iPhone & iPad",
    "Lock Screen and Dynamic Island",
    "Design illustration of the Dynamic Island and the Lock Screen card. Appearance varies by device and OS. Allow Live Activities, then tap the pin on a GPU card. For a training metric, tap its pin and select one run. You can follow one reading at a time. The Lock Screen card includes a metric, a trend and the last update time. Devices with Dynamic Island can show a compact reading. Check the timestamp first. The client samples over SSH in the foreground. After 35 seconds without an update the card marks the last reading as stale. When the app is in the background, updates can pause and the last reading may remain visible even after connectivity changes. Reopen the app to check the connection and recent samples. Server names and metrics may be visible on the Lock Screen. Choose a non-sensitive name if needed. To remove the card, open More (更多) and tap 结束锁屏实时活动 ."
  ],
  [
    "apple.html#files",
    "iPhone & iPad",
    "Terminal and files",
    "Use the terminal to inspect logs or enter commands. Quick commands run immediately. Control keys include Esc, Tab, Ctrl+C and arrow keys. Before leaving the device, check that long-running work can continue independently of this terminal session. Under Remote files (远程文件) , tap a file to download it or use the upload button to choose a file from the system picker. Long-press a log directory or open its menu and choose 用于训练看板 to use its path in Training. The server must support SFTP. Check for incomplete files before retrying an interrupted transfer. Opening a document from Files in RemoteAnything prompts you to confirm the server and upload path. Uploads stop when a file with the same name already exists."
  ],
  [
    "apple.html#tools",
    "iPhone & iPad",
    "More tools and notifications",
    "Open More (更多) to inspect your processes, GPU memory, listening ports and Conda environments. Under Git Graph , enter a remote repository path and tap 打开 to read the history already on the server. Tap the bell to open 通知中心 . Open a message to mark it read or choose 全部已读 . This list keeps up to 80 messages from the current session. To receive system notifications, enable 允许系统通知 under 更多 and grant permission. While background sampling is paused, the client has no new readings to trigger idle alerts. iPhone Simulator with demo data. SSH terminal, remote files and notifications"
  ],
  [
    "settings.html#language",
    "Settings, tray & logs",
    "Language and layout",
    "Choose Simplified Chinese or English from Settings → 界面语言 / Language . Use View to change the theme or restore the default layout. Drag dividers to resize the sidebar, terminal, file transfer and server manager panes. Click Collapse sidebar above the navigation list to show icons only. Expand sidebar restores the previous width. The TensorBoard filters collapse independently. The app remembers both choices across restarts. Use Preferences → Remote development to check VS Code and PyCharm paths . In Git Graph you can also resize the history, file list and diff panes independently."
  ],
  [
    "settings.html#fonts",
    "Settings, tray & logs",
    "Fonts and online indicator",
    "Open Settings → Preferences → Display & language . Pick a Chinese font and an English font independently. The menus list compatible fonts installed on the local Windows or Linux computer. Check the mixed-language preview. Choices apply immediately and survive restarts. Reset fonts restores both defaults. Restart after installing new fonts. Unavailable faces fall back automatically. Terminal and code diffs keep their fixed-width layout. Separate font selectors, mixed-language preview and four corners for the online indicator Click a corner preview to move the red dot. The default is bottom right. The dot requires at least one online server. Pending connections and retries alone leave it off. Windows supports native taskbar overlays at bottom right. Other corners use a composite icon. Pinning and grouping may affect its appearance."
  ],
  [
    "settings.html#training",
    "Settings, tray & logs",
    "Training dashboard",
    "Open Settings → Preferences → Training dashboard → Open TensorBoard in . Choose In-app browser to keep the original TensorBoard page next to the built-in dashboard in the tab bar. This choice applies the next time you open TensorBoard. Choose the system default browser, the in-app browser, Google Chrome or Microsoft Edge You can also adjust the refresh interval, points per curve, charts per row and cache size . Clearing local metrics can require a fresh scan. Your remote training files remain in place."
  ],
  [
    "settings.html#vault",
    "Settings, tray & logs",
    "Vault and profiles",
    "The vault is enabled by default under Settings → Preferences . Credentials are remembered after a successful login with a saved profile. Selecting a matching entry fills both the connection settings and available credentials. Goal Action Use a temporary session Decline to save the new connection Pause vault use Disable saving and automatic use. Existing secrets remain stored. Active sessions and reconnects continue Clear only the secrets In Settings → Archives , select the profile and forget its credentials Remove the connection Delete the profile. Host fingerprints and session logs remain separate Windows protects credentials with the current user’s DPAPI. Linux uses an unlocked Secret Service keyring. For a key file, the client remembers the path and available passphrase. Keep the original file. If the vault is unavailable, enter credentials manually."
  ],
  [
    "settings.html#archives",
    "Settings, tray & logs",
    "Manage profiles and snapshots",
    "Go to Settings → Preferences → Archives . Select SSH profiles or Snapshots at the top left. The Archives table shows the server name, account, port, connection status and available actions Click New profile to enter connection details. To keep a temporary connection, choose Save profile on its row. Filter by name, host, user or port. Check the rows you want to remove and click Clear selected . Select all covers saved entries in the current results. Check the count again after changing filters. Deleting an active profile leaves the connection running as a temporary session. To keep the profile and remove only its credentials, use the row’s action menu. Switch to Snapshots to inspect saved monitoring data. You can select and clear snapshots independently of SSH profiles."
  ],
  [
    "settings.html#storage",
    "Settings, tray & logs",
    "Locate local data",
    "Client Data directory Windows installed %LOCALAPPDATA%\\RemoteAnything Linux DEB or AppImage $XDG_DATA_HOME/RemoteAnything or, if unset, ~/.local/share/RemoteAnything Portable archives and standalone binaries Beside the executable archive/profiles holds connection settings, trusted host fingerprints and preferences. Profiles may include addresses, usernames and private paths. Avoid posting this folder publicly."
  ],
  [
    "settings.html#logs",
    "Settings, tray & logs",
    "Limit log size",
    "Choose a server under Settings → Logs . Each host, user and SSH port combination has one logs/server-*.log covering connections, forwarding, alerts, terminal events and transfers. Session logs exclude terminal input and output text. The default is 1024 KiB per file , adjustable from 64 to 4096 KiB . New entries are appended and the oldest complete entries are trimmed to stay in bounds. logs/session.log contains application events and legacy logs. Manage manual snapshots and remote training event files separately. The app appends logs in the background. At the size limit it removes the oldest complete lines to make room. Pending buffers for inactive sessions are bounded. Resolve write failures promptly to avoid losing entries. Logs shows the selected source, storage usage, size limit and recent entries Change Size limit and click Apply . Clear logs at the top right affects the current source. Clear log cache at the bottom right affects all local logs."
  ],
  [
    "settings.html#tray",
    "Settings, tray & logs",
    "Tray and exit",
    "Remember a preferred action when closing the main window Minimize to system tray keeps SSH, monitoring, forwarding and transfers active. Click the icon to restore the window. Right-click for the online count, settings and exit. Check hidden Windows notification icons first. With no tray, the client falls back to the taskbar. Quit closes the client and its connections. Press Esc to cancel. Reset a remembered choice in the window closing options under Settings → Preferences . Packaged builds can start in the tray at sign-in. Disable this before moving a portable build and enable it again at the new location. Launching another copy restores the existing window."
  ],
  [
    "settings.html#notifications",
    "Settings, tray & logs",
    "SSH interruptions and notifications",
    "Click the bell next to Settings at the lower left. Git watches add commit and push events to the inbox. SSH notifications cover connections, failed attempts, unreachable servers after an interruption and successful reconnections. Each SSH card shows the server name, user@IP, status and local event time. See the server’s session log for process exits and idle GPU events . SSH events in the inbox with a red dot on each unread card A red dot on the bell indicates unread messages. A red dot on the app icon means at least one server is online. Opening the list preserves unread messages. Click a card to mark it as read, or choose Mark all as read . Click × to close the list. The broom clears all read and unread messages after confirmation. Session logs are kept. The inbox holds the latest 100 messages until you quit. With the window open, messages stay in the inbox. In the tray, the app uses system notifications. Click one to reopen the list. If the system blocks delivery, you can still check the inbox. Manage alerts and retries under Settings → Preferences → SSH connections . Each server has an independent timer. Manual disconnects are silent. SSH connections lets you set the interruption threshold, recovery notices and maximum retries The default alert threshold is 30 seconds (range 1–3,600). An earlier recovery avoids the interruption alert. The client retries five times by default (range 1–100) with delays capped at 48 seconds. If attempts run out first, it reports the failure immediately. Each interruption generates at most one failure notice. Recovery notices have their own switch."
  ],
  [
    "settings.html#cleanup",
    "Settings, tray & logs",
    "Clear logs, remove saved data or reset settings",
    "Choose an action under Settings → Preferences . The confirmation defaults to Cancel . These actions cannot be undone. Back up anything you need to keep. Location Cleared or reset Kept Logs → Clear log cache Local application and server logs, including pending entries Log limits, profiles and remote training events. New entries continue to be logged Archives → Reset saved data All saved SSH profiles, associated credentials, task settings and monitoring snapshots Active connections continue as temporary sessions. Host fingerprints, original key files, preferences, logs and remote files remain General → Reset configuration Language, theme, layout, startup, close behavior, SSH retries, editor paths, radar filters and cache preferences. Credential saving returns to its enabled default Active connections, SSH profiles, credentials, host fingerprints, snapshots, logs and size limits The confirmation lists which settings will reset and which data will remain If credentials cannot be removed, the associated profiles are retained. Check folder permissions and unlock the system keyring before trying again."
  ],
  [
    "settings.html#cache",
    "Settings, tray & logs",
    "Preview cache",
    "Default limits are 512 MiB total, confirmation above 50 MiB per file and a 24-hour retention period. Active previews and unsynced edits are protected. Close your editor and back up edits before clearing the cache. External edits can grow files beyond the configured limit. Free space before downloading more files."
  ],
  [
    "settings.html#events",
    "Settings, tray & logs",
    "Notification categories and quiet hours",
    "In Settings → Preferences → Notifications , choose SSH, Git, GPU idle, process exit, training, transfer, storage and GPU memory alerts separately. Quiet hours run from 22:00 until 08:00 local time and retain inbox messages. Allow critical alerts to keep system notifications for failed SSH, exited processes, invalid metrics and CUDA OOM. Clearing alerts keeps watches running. Resource alerts uses free disk space, GPU memory utilization and consecutive samples. Defaults are 5 GiB, 98% and 3 samples. Configure metric alerts by run and tag. Text fields have a right-click editing menu. Password fields restrict copy and cut."
  ],
  [
    "help.html#ssh",
    "Troubleshooting",
    "SSH fails to connect",
    "Check the address, user and SSH port first. For authentication failures, check the sign-in method and key path. Encrypted keys require the key passphrase. If a host fingerprint changes, ask the administrator to confirm the host identity before proceeding. Automatic reconnect applies after a successful login. A local port conflict can break one TensorBoard tunnel while SSH remains online."
  ],
  [
    "help.html#metrics",
    "Troubleshooting",
    "Missing GPU data or charts",
    "Run these commands on the remote server with the same account. python3 --version nvidia-smi If nvidia-smi fails, ask the administrator to check driver availability and GPU visibility. For empty process charts, add a watch , check for matches and wait for two samples. When Upload reads 0 B/s , check the SSH badge . A healthy connection can be idle. If you see a dash, wait for another sample or check the host environment."
  ],
  [
    "help.html#events",
    "Troubleshooting",
    "TensorBoard shows no curves",
    "If the open buttons are disabled , start the instance and wait for the service and the tunnel to become ready. Forward-only tasks have no dashboard. Add a log directory for a dashboard view. If tmux fails to start , inspect the details. Version 1.7.0 addresses the older unknown option -- e error. Use Direct SSH if the server lacks tmux. For an existing service, refresh and restore the connection . If the page does not open , check the SSH connection and task status. Open the URL again from the task card. Automatic reconnection can change the local port. For conflicts, inspect the listener . If the page opens without runs , verify the environment and log directory on the server. Replace the sample values below. conda activate agentopsd python -m tensorboard.main --version find /home/train/projects/GeoOPSD/tf-logs -name 'events.out.tfevents.*' -print | head If no files appear, check the training output path, permissions and event writer. Otherwise confirm that the task points to a directory containing these files and the training code writes the expected metrics. Local session log limits do not affect training events."
  ],
  [
    "help.html#git",
    "Troubleshooting",
    "Git Graph cannot find the repository",
    "Check the active server tab and remote path. For Path not found , use Browse to check the folder and capitalization. For Git repository not found , choose the project root containing .git or open the parent repository when prompted. See Git Graph troubleshooting ."
  ],
  [
    "help.html#transfer",
    "Troubleshooting",
    "File transfer fails",
    "An SSH login can succeed even if SFTP is disabled. Check destination permissions and free space. If only overwrites fail, try keeping both files . After a disconnect, check completed files before resubmitting the rest."
  ],
  [
    "help.html#window",
    "Troubleshooting",
    "The window disappeared",
    "Launch RemoteAnything again to restore the existing instance for your account, or click its icon in the tray. See tray and exit to restore the closing prompt."
  ],
  [
    "help.html#report",
    "Troubleshooting",
    "Report a problem",
    "Include the desktop OS, app version, package type, steps, expected result and actual result in GitHub Issues . Include only relevant lines of the session log . Redact names, addresses and private paths. Never include passwords, keys, passphrases or the profile directory."
  ]
];
