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
    "Once connected, select Git Graph in the sidebar. Click Browse , select a project folder and click OK , then Open repository . You can also type a remote path such as /home/train/projects/GeoOPSD . Choose a commit and file to inspect a line diff. Git Graph starts in read-only mode. To change the working copy, verify the host and directory before you allow changes ."
  ],
  [
    "index.html#experiment",
    "Quick start",
    "Open training charts",
    "On the server tab open TensorBoard → Add log directory . Enter a remote log path such as /home/train/projects/GeoOPSD/tf-logs . Choose a Conda environment and SSH direct or persistent tmux . Click Scan and preview , save the task and select Start under Instances . When the status reads Running , open the dashboard and select a branch of the metric tree . Choose Open TensorBoard for the full set of plugins. To try it without your own logs, run the example . If the service is already running, forward the existing instance . If charts are empty, check the event files ."
  ],
  [
    "index.html#research",
    "Quick start",
    "Record experiments and schedule training",
    "For cross-server comparisons, open Experiments , select rows and analyze them . Saved experiments also work offline. Open the experiment library for saved snapshots. Use Research tools to compare Conda environments or inspect weights. In Process management , check the GPU requirements in the training queue before enabling it. Scheduling continues when you leave the page."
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
    "Android and HarmonyOS includes the Android debug APK, unsigned ARM64 HAP and APP, the DevEco project, checksums and installation steps. iPhone and iPad includes the unsigned ARM64 IPA, simulator build and signing instructions."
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
    "experiments.html#library",
    "Experiments",
    "Open the global library",
    "Choose Experiments next to Servers at the top of the window. You can open it before connecting over SSH. Registered server experiments, imported folders and independent snapshots share a single table. Use the pencil to rename the workspace. Seven experiments from two SSH servers and a local folder. The names, addresses and measurements in these screenshots are examples. Question Where to look How much have I captured? Check total experiments, source servers, archived experiments, run count and local disk usage above the table. Which experiment is this? Compare the folder, server label and user@host:port . Local imports have a separate label. Credentials stay out of the table. What was saved? Check the archive status, counts of runs, scalar tags, event files and weights, local size and archive time. Open Details to inspect settings, weights and notes. Where are my project results? Search by name, address, path or label. Filter by project, source and status or sort by a column heading. How do I compare them? Tick several rows and click Analyze . Clicking a row changes the focus without replacing the checked set. The library also lists snapshots from saved servers. Choose a connected server to edit a record. Open Training for a single run or Analysis for comparisons. Inspect the environment and weights in Research tools or schedule work in Process management ."
  ],
  [
    "experiments.html#archives",
    "Experiments",
    "Archive training data",
    "Choose Library → Archive from servers to pick log folders on connected hosts. You can also select tasks in TensorBoard . For event files already on this machine, choose Import folder . Archiving reads files directly, so no TensorBoard web service is required. Expand the experiment and select the runs to retain. Keep repeated seeds for one method in one group. Archive different methods separately if you want a line for each. An incremental update preserves previously saved runs outside your selection. A snapshot keeps an independent copy of just this selection, useful when freezing a result for publication. Include hyperparameters, available resource samples, configuration or training output as needed. If checkpoints are elsewhere, specify a separate folder. Review file counts and storage before starting. The default weights option saves a file list only. To keep model files, choose the latest file in each folder, names containing best or all weights. A filename match does not validate the model score. Keep every required shard and configuration file for a sharded checkpoint. Open Archives to inspect saved data. Use the row menu to update a local archive when its source changes. Check the name and date before deleting a local copy. Other snapshots and remote logs are preserved. Inspect event files and optional raw logs for private text before sharing them."
  ],
  [
    "experiments.html#evaluation",
    "Experiments",
    "Model evaluation",
    "Open Experiments → Evaluation and select one experiment and one run. A report puts the measurements for one checkpoint on the same row. For a single time series, use TensorBoard . For a comparison across runs, open Analysis . The shopping example at step 7. Both task performance and purchase decisions highlight the same checkpoint. The source label for best validation stays at step 5. Read a checkpoint Choose Example data · Shopping tasks . This synthetic run stays outside your experiment library. At step 7, 46 of 100 tasks reached the target, 35 placed an order and 21 succeeded. Question Counts Step 7 What share of all tasks succeeded? 21 / 100 21.00% What share succeeded after reaching the target? 21 / 46 45.65% What share succeeded after placing an order? 21 / 35 60.00% Switch the condition in Success breakdown from qualified arrival to orders. The overall rate stays at 21% while the conditional rate changes. Click a value for the raw tags, counts and trend. Select step 5 to see that more tasks reached the target at step 7, yet the number of successes fell from 24 to 21. These observations alone do not establish the cause. Assemble a report Open Model evaluation from a library row or select a source on the evaluation page. The live source contains points retained by the dashboard. To work with the full archived records, create an archive and select the archived run. Choose Arrange metrics and Add group to separate task outcomes, purchase decisions and other topics. Search for tags and check them to preview the table. Drag columns or use the arrows to reorder them. Double-click to edit the title. Each group can switch between table and trend views. Choose New ratio to display counts, percentages or both. Check that the numerator is a subset of the denominator for the same cohort. Equal totals alone cannot establish membership. In Summary , pin up to three readings. For a success breakdown, choose Add path and select a total, an intermediate count and a final success count. For example, use task/total , task/reach and task/success . Add another path to examine a different condition. Choose Apply to report . All groups follow the selected step. For longer runs, enter an existing step, use the arrows or return to the latest checkpoint. Open … → Step range next to the data source to limit the interval, then choose All checkpoints to restore the full range. Search the original tags on the left. Arrange columns on the right and inspect the live preview below. Data, templates and export Example CSV · Sample PDF · Excel report Open Import → Import evaluation logs for a UTF-8 file, or copy headers and rows from Excel and choose Paste table . Use Step followed by numeric tags in wide tables. Use run_id,tag,step,value for long tables. Optional fields model , run_id and eval_set isolate different models, runs and datasets. Add step_label to identify a baseline or a validation checkpoint. The app never assumes the last step is best. JSON records and JSONL can also contain nested numbers under metrics . Step,step_label,model,run_id,eval_set,task/total,task/reach,task/success 5,Best validation,Shopping,demo,validation,100,38,24 7,,Shopping,demo,validation,100,46,21 Readings align at the exact step within one run. A dash indicates missing data or a zero denominator. Resolve duplicate observations before importing and keep raw values and percentages in separate columns. Templates → Save layout as template keeps field names, formulas and layout. Choose a run with the required tags to reuse it. The initial layout groups tags by prefix. Additional fields are available in the editor. A report supports up to 16 groups and 12 columns per group. Desktop exports include CSV, Excel and PDF. The Definitions worksheet lists group, title, raw tag, denominator and format. PDF supports up to 400 checkpoints. Imports are limited to 16 MiB and 400,000 scalar readings. On phones and tablets open 实验库 → 模型评估 . Use the current dashboard snapshot, a saved archive or pasted values. Small screens open on the current step and wide windows default to a table. Choose the view separately for each group. Pasted data is released when you leave the page. Each CSV or PDF export is limited to 1 MiB. Touch simulation on a tablet. Both metric groups highlight the selected step from the same synthetic run."
  ],
  [
    "experiments.html#analysis",
    "Experiments",
    "Compare a group of metrics in one view",
    "Use Analysis → Experiments to add sources. Click Map metrics and name the view, for example Performance . Each row creates one chart. Each column represents one experiment. Choose the original tag separately in every cell. Four charts for three experiments. HAPPO records success as test/success and MAPPO records loss as fit/loss. Chart LatentSkills MAPPO HAPPO Success rate eval/success_rate eval/success_rate test/success Policy loss train/policy_loss fit/loss train/policy_loss Episode return eval/reward eval/reward Excluded from this chart Check definitions, units and sampling conditions before mapping tags to the same chart. Excluding one cell leaves the experiment in other charts. Apply the mapping, then check the legend and raw tags in the details table. The four charts keep a consistent color for each experiment. Select a different view at the top to change the entire set of charts. Use Choose runs to check the seeds included in each group. Summarize by experiment or plot individual runs. Use Step to see training progress, a numeric hyperparameter to explore its relationship with the result, or another metric to compare paired values from the same run. The shared step is the earliest final step among the selected series with data. You can also enter a target. Each run uses the last observation at or before the target, or the mean of up to five recent observations. Out-of-range and missing values appear as — . Group statistics are calculated after evaluating each run. Sample standard deviation requires at least two valid runs. Enable the difference from a reference to compare against a baseline. Export the per-run CSV for the original tags, target steps and observed steps. LaTeX tables are also available. Choose Save view , then New view to create another metric group. Save a copy to reuse a mapping. Each view keeps its experiments, tags and statistical settings. Removing a view preserves its source data. Desktop supports 12 experiments and 24 charts per view, with up to six charts per page."
  ],
  [
    "experiments.html#statistics",
    "Experiments",
    "Custom statistics tables",
    "Open Experiments → Statistics to compare tasks, models and hyperparameters. Each populated result comes from one scalar tag in one run. Click any result to inspect the source curve. Reproduce the example Download the sample bundle and extract it. Choose … → Open layout , select statistics.json , then locate statistics.csv when prompted. You can also import the CSV first. Compare your results with the included statistics.xlsx and statistics.pdf . The data is synthetic and works offline. Eight tasks, three models and two learning rates form 48 cells. One has no matching curve. Shading marks the best mean in each row Build a table from your own experiments Select local TensorBoard archives in the library and click Statistics , or pick experiments from this page. Archive any live directories first. Archives can come from different servers. Drag fields or click a field to choose its position, order and values. Use Edit run fields to annotate several runs with missing task names or hyperparameters. The layout stores your labels and leaves the original events untouched. Select one or more tags. In Curve statistics , set the label, statistics, window, scaling, decimals and preferred direction. Map tags separately when experiments use different names for the same measurement. Check definitions and units before comparing. Use Copy range for an early and a late window of the same tag. Choose Save layout . Use … to export a reusable JSON file. Layouts reference the data and do not embed samples. When reopening a layout based on an external file, supply the original bytes. Reordering its rows or converting its line endings changes the checksum. Placement Example Effect Rows Benchmark → Env → Task Distinguish tasks that share names across environments Columns Model → Learning rate Nest configurations under their model Layers Seed = 17 Hold one value fixed and switch seeds without rebuilding the layout Filters Auxiliary loss enabled Pick several values per field. All fields must match Check a number against its curve Click 89.60 in the upper left. Atlas run R001 used MAPPO on SMAC / Terran / 3m at learning rate 1e-4. The winning fraction eval/win_rate is displayed as a percentage. The inclusive Step window from 120000 to 200000 contains 88.417, 91.048, 88.857, 90.589 and 89.085. The run, sampling window, calculation and individual observations behind a result. Five of ten points contribute in this example The mean is 447.996 ÷ 5 = 89.5992% . Sample variance is 5.2915848 ÷ 4 = 1.3228962 squared percentage points . The table displays 89.60 and 1.32. Scaling a fraction by 100 multiplies its variance by 100². Choose all valid points, the last N valid points or an inclusive Step interval. Each point carries equal weight. Sample variance and sample standard deviation require two or more points. Population variance divides by N. Other choices include median, minimum, maximum, first, last, change and valid count. Variance measures fluctuation along one curve . If several seeds or repeated jobs occupy the same cell, pick a run or move the seed or run ID to a row, column or layer. To compare variability across seeds, compute a result for each run first. Inspect missing tags, empty windows and insufficient sample counts by clicking the cell. Numeric exports leave unavailable values blank and retain true zeros. Desktop statistics read all valid archived samples in range even when the preview chart reduces the number of points drawn. Import and export Use one observation per row in a UTF-8 CSV or TSV file with run_id , tag , step and value . Add source , archive_id and any non-sensitive dimensions. Keep dimensions constant within each run of a given source. Each Step must be an integer and unique within its curve. Split restarts that reset Step into distinct runs. The desktop import limit is 24 MiB and 250,000 rows. run_id,source,benchmark,env,task,model,lr,seed,tag,step,value R001,Atlas,SMAC,Terran,3m,MAPPO,1e-4,17,eval/win_rate,120000,0.88417 R001,Atlas,SMAC,Terran,3m,MAPPO,1e-4,17,eval/win_rate,140000,0.91048 The Excel workbook includes a grouped Statistics sheet, a Numeric matrix for calculations and Statistics details with source IDs, tags, windows, candidate counts and valid sample counts. Choose Raw curves CSV separately to export individual samples. Reusing a curve in several intervals exports that curve once. Use the PDF option to print a paper table. Phones and tablets Open 指标统计 from the local library and choose 字段布局 to edit the field arrangement. Tap cells to inspect them. Mobile clients save layouts and offer three CSV exports, each limited to 1 MiB. They use the history held on the device and flag partial data. Compare effective Step ranges and sample counts when archives differ. Tablet layout with field controls and sources on the left and a scrollable matrix on the right. A separate sample dataset is shown in touch emulation"
  ],
  [
    "experiments.html#monitor",
    "Experiments",
    "Monitor and replay a training run",
    "Open Experiments → Training . Select an experiment by name and source, then pick a run. Each run keeps its own metrics, workers and incidents. Select an archived run to replay saved evidence without SSH. Success rate, loss, linked workers, logs and hyperparameters from one example run. Set up a run Connect to the server and register the event directory in TensorBoard . Monitoring reads the event files independently of the TensorBoard web service. Return to Training , choose the online entry and open Configure . You can read startup logs and watch workers before a scalar arrives. In Processes , check the PID and working directory. A single confirmed writer can be linked automatically. When there are several candidates, select the relevant workers yourself. For distributed training, include all workers you want to measure, up to 32. Child processes are counted only if selected. In Data sources , browse for a readable remote text log. Choose a JSON, YAML or TOML file to capture supported parameters, or leave that field empty for TensorBoard HParams. Check the original file for complex structures. In Health rules , specify thresholds, duration, target tag and notification preferences. Save the profile. When reusing a folder, archive the previous run before starting a new batch. Choose a remote log and configuration file. Permission to archive log excerpts is separate. Read the timeline Panel What the values mean Training metrics Pick two scalar tags. The timeline uses event times and preserves recorded steps. Click a curve to inspect that time. Choose Latest to follow new points Process resources Sampled every five seconds by default. One CPU core is 100%. Summed RSS can count shared pages twice. Open details for memory on each GPU. Use the server resource page for host totals Training log Follow a text file, scroll back or pause, then expand to search the buffered text. Records use receipt times. Log lines do not need to be JSON Health checks Review worker health, sustained limits, stalled steps, missing updates and non-finite values. Inspect parameter versions for values, source and time The first read takes up to 200 lines or 256 KiB from the end of the file. Each subsequent read takes up to 64 KiB of appended bytes. The desktop preview holds at most 2,000 lines or 2 MiB. A separator marks replacement or truncation. The reader uses the connected account's permissions. Open binary event files in TensorBoard . Offline review To keep text excerpts, enable Allow archiving read excerpts in Configure , then check Include excerpts from selected files in the archive dialog. Log text is excluded by default. Including training output files is a separate option. Check the text and configuration for sensitive information before sharing. Drag the replay slider or start playback in a saved run. Each stream retains its own clock. Later worker activity or log output can remain visible after the final scalar. Gaps stay empty. An old archive cannot supply observations it never recorded. Past batches keeps summaries for eight recent batches, up to 32 entries each. Archive first for a detailed replay."
  ],
  [
    "experiments.html#incidents",
    "Experiments",
    "Incidents and notifications",
    "Open Incidents from the run or select an experiment and run in the timeline. Pick an entry to see the trigger, duration, PIDs, parameter snapshot, trend and any retained logs. The compact layout switches from list to details with a back button. An example incident on GPU 4, with the device threshold, parameter version and log context. Resource limits require consecutive valid observations. Each GPU threshold compares the selected workers’ memory on that device with its capacity. A high percentage alone cannot establish an out-of-memory failure. Health distinguishes worker exits, stalled steps, missing metric updates and non-finite values. A gap or SSH outage interrupts confirmation. Recheck the identity if the process changes. Missing samples alone do not establish an exit. Parameter changes are versioned separately. Mark reviewed records a decision. Recovery requires new observations. The experiment monitor never terminates a worker automatically. Notifications appear in the lower right of the active application. When minimized or in the system tray, enabled alerts use system notifications. Open the notification center to revisit an incident. Archive playback does not issue new alerts. Use server policies to manage users and host quotas. For missing metrics, logs or worker data, see Troubleshooting training ."
  ],
  [
    "experiments.html#storage",
    "Experiments",
    "Manage local storage",
    "Go to Settings → Preferences → Storage to see the data root. Choose a separate empty local folder and confirm the move. On the next launch, the app copies and checks the data and retains the original. Verify the new copy before cleaning up the old one. See sampling and storage and log limits . The archive limit defaults to 100 GiB. Reaching the limit pauses new writes and preserves existing archives. Remove unneeded archives, increase the limit or move to a larger disk."
  ],
  [
    "experiments.html#mobile",
    "Experiments",
    "Use the library on a phone or tablet",
    "Open the dashboard and tap Training . Choose the run, then use the gear to set workers, log paths and thresholds. Switch between metrics, resources, logs and health on a phone. Wider screens show panels side by side. Keep the page in the foreground while sampling. Training monitor in a landscape tablet viewport with simulated touch input and sample data. In the dashboard, archive the loaded data to this device. The offline library on the servers page lets you choose saved experiments across hosts. Phones use compact rows, while landscape tablets show a statistics table. Each device keeps its own data. There is no automatic synchronization with the desktop. The landscape tablet library distinguishes live data from archives. Select rows and use the action at the bottom to compare them. A mobile archive keeps bounded scalar history, with optional parameters, recent host samples and weights. Each view supports eight experiments and eight charts. Tap a legend for raw tags and run records. Export CSV, LaTeX or JSON before clearing app data."
  ],
  [
    "resources.html#charts",
    "Resources & GPU radar",
    "Read the charts",
    "Open Resources on a server tab. Select the last 1, 5, 15 or 60 minutes and hover to see measured values. The charts use shape-preserving PCHIP interpolation. Values between samples are estimates. SSH status and probe time above the upload chart, with storage and CPU readings below Metric What it measures CPU and system memory Host totals. For one program, use Process management GPU utilization and VRAM Per GPU. High memory use can coexist with low compute utilization Receive and send Combined rates across non-loopback interfaces, including other processes and virtual interfaces Storage One bar per filesystem, split into used, available and reserved space Plan dataset and checkpoint storage around Available space. The default checks all monitored disks on the same server. If a job depends on one disk, open Resource alerts , choose that server and manually select just that disk."
  ],
  [
    "resources.html#connection",
    "Resources & GPU radar",
    "Check upload speed and SSH status",
    "The Send chart on the right measures uploads from the server. The badge above it shows the current SSH session and the time taken by the last SSH probe. RemoteAnything uses the existing session. It does not contact an external website or test internet access. SSH connected Recent samples are available. An upload rate of 0 B/s means no bytes were sent during that interval. Sampling The first rate after login or a counter reset requires two valid readings. Stale sample If no sample arrives for 15 seconds or three sampling intervals, whichever is longer, the current rate changes to — . Historical points remain visible. Probe timed out RemoteAnything retries the probe. One timeout is insufficient to declare the session disconnected. If No rate data appears, check access to interface counters on the host. For a confirmed disconnect, see automatic reconnect ."
  ],
  [
    "resources.html#mini",
    "Resources & GPU radar",
    "Keep one metric in view",
    "Press Ctrl + Shift + M in a server workspace to open a small always-on-top window. Pick GPU utilization, GPU memory, CPU, system memory or a synchronized training scalar. The window reuses the connection and samples. Check the current value and trend, then choose Main window for the full chart. Server status, metric picker and recent trend in the small window"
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
    "On a server tab, open TensorBoard → Add log directory . Choose a launch mode for each directory based on how long you want the service to run. Use case Mode After SSH disconnects Leave the server running overnight Persistent tmux TensorBoard stays on the server. Restore the tunnel before using its local URL Work only while connected, or use a host without tmux Direct SSH The service started by the client ends with the session Access a service that is already running Forward existing TensorBoard Forwarding stops and the existing service keeps running Switch modes in the list. Use the Launch mode selector under Instances . In a narrow window select the experiment name and pick Persistent tmux or Direct SSH in its details. A stopped task saves the selection immediately. For a managed service that is already running, review the restart prompt. RemoteAnything applies the new mode only after it verifies that the old service stopped. Cancelling or a failed stop keeps the original configuration. A restart interrupts this instance’s local link briefly. Training, event files and the other instances are unaffected. External services only support forwarding. The first two modes require a usable Conda environment and a log directory. On mobile , stop the service before switching."
  ],
  [
    "tensorboard.html#instances",
    "TensorBoard",
    "Manage multiple instances",
    "Save a separate task for each log directory. Enter the Conda environment, then use Scan and preview to check the event files. Both ports can be automatic. Select Start , or check several tasks and click Start selected . Once the service and tunnel are ready, Open dashboard and Open TensorBoard become available. A manually added port forward with no log directory offers only the TensorBoard view. Select a task name to check its path, local URL, launch mode and PID. Search by name, path or port. Use Recent to find a previous task. Filters retain checked rows even when hidden, so check the selection count before a batch action. Three independent launch modes on one server. The selected row shows its real ports, directory and PID below Each server has its own tabs and instance list. Open dashboards appear on the left. Instances stays on the right. Opening the same directory again returns to its existing tab. Closing a tab keeps the service and tunnel running. Select Stop under Instances to end the service. Training logs stay intact."
  ],
  [
    "tensorboard.html#related",
    "TensorBoard",
    "Inspect related processes",
    "Open Instances → … → Related processes . To open an existing service, select Reuse on its row. Checkboxes select processes to stop. All start unchecked. What the scan finds When you select Start No existing service for this log directory Start a service using the selected mode One verified service with a matching port, or automatic port selection Forward its port. Stopping the tunnel leaves the original service running Several candidates, a different port or an unverified listener Pause startup. Choose a verified service in the instance details or rescan The related-process dialog is off by default. To review the list during startup when an existing service is found, enable it under Settings → Training dashboard . Manual inspection remains available from the instance menu. The list separates TensorBoard services for this directory from writers that hold an event file open for writing in this directory or a subdirectory. Results cover the current SSH user. Processes with closed files or restricted access may be absent. A dash means the launch method could not be verified. Before stopping anything , check the PID, program and directory. Stopping a writer can interrupt training and lose unsaved progress. Writers require an extra confirmation. The client rechecks the process identity and directory and skips targets that changed. If a process remains after a graceful exit request, select it again and confirm a forced stop separately. Event files are preserved."
  ],
  [
    "tensorboard.html#recover",
    "TensorBoard",
    "Recover after an interruption",
    "After reconnecting, RemoteAnything checks the directory, tmux session, process identity and listening port for the current user. It reuses a running instance. See related processes for services started outside the app. Status Next step Ready to restore Restore the connection. The client verifies the service again before forwarding Restarting The managed tmux instance ended. The client is starting it again. Wait for both open buttons to become available Stopped Select Start . After reconnecting, you can also refresh the list using the button beside search Failed Open the error details. Check the Conda path, TensorBoard installation, port and directory permissions before retrying If tmux retains a dead pane, the client verifies ownership before replacing it. Sessions with an uncertain identity are left alone. Stopping a task explicitly disables recovery for that run. Minimizing to the tray keeps SSH connected. When Conda cannot find the environment If you see Conda environment not found , run conda env list in the terminal on this server. Under Instances → … → Edit task , check the Conda executable and the environment name or full directory path. Save the changes and start again. If an environment is missing from the list, check your SSH account and the Conda installation selected for the task. Open Error details to inspect the last few lines from the server. If TensorBoard is missing, check that it is installed in the selected environment. Direct SSH removes the tmux dependency and still requires a valid environment."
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
    "Choose Open dashboard . Switch between running log directories on this server using the top-left selector. Choose experiments and tags on the left. Logs with mixed data open in a combined view. Use the type bar to isolate scalars, histograms, distributions, images, video, text, hyperparameters or audio. Drag the bottom Step slider to align the cards. Each card uses its latest observation at or before the cursor. At 14,850 a curve may show step 14,800 and the nearest earlier replay may be from 12,000. Cards display their actual sample positions. If a series has no earlier observation the card stays empty. Run metadata remains available throughout. Select Latest to resume following new events."
  ],
  [
    "tensorboard.html#text",
    "TensorBoard",
    "Compare text and run settings",
    "add_text accepts notes, Markdown and JSON strings. In Dashboard → Text , select multiple runs and the same tag. Try config/train/text_summary in the example logs . All three runs use the same optimizer but have different learning rates. Switch between the screenshots below. Fields align by path. Blue cells mark differences from the first run Differences only hides shared values such as the optimizer name An array of objects becomes one row per record. At step 15,500 the latest evaluation was at 12,000 Select a run to see its original text and recorded step Card menu When to use it Auto The default. Compare JSON objects by field and arrays of objects by record. Regular matrices, text tensors, Markdown tables and simple key-value lists can also become tables Table Inspect structured text. Duplicate keys, inconsistent rows or truncated data keep the original text visible with an explanation Original Check the stored text and line breaks. Select a run in the expanded view Expand the card to search fields or values and collapse nested groups. With multiple configurations, enable Differences only . On desktop, copy the original text or export filtered rows to CSV. Each column shows the actual step of the most recent record at or before the slider position. Try two configurations import json from torch.utils.tensorboard import SummaryWriter for name, lr in [(\"baseline\", 0.0003), (\"trial\", 0.001)]: with SummaryWriter(f\"runs/{name}\") as writer: config = {\"optimizer\": {\"name\": \"AdamW\", \"lr\": lr}, \"batch_size\": 64} writer.add_text(\"config/train\", json.dumps(config, ensure_ascii=False), 0) writer.add_text(\"eval/notes\", \"First validation complete\", 100) results = [{\"metric\": \"reward\", \"value\": 75.8}, {\"metric\": \"loss\", \"value\": 0.1}] writer.add_text(\"eval/results\", json.dumps(results), 100) Open runs and select baseline and trial . Enable Differences only for the configuration. Only optimizer.lr should remain. Move to step 100 for evaluation records and a plain note. The TensorBoard Text plugin shows the summary content. RemoteAnything builds its tables locally without calling AI or rewriting event files. Each preview reads up to 8 KiB per entry. Eligible entries up to 256 KiB can be loaded in full on demand. Split larger settings into several tags."
  ],
  [
    "tensorboard.html#gallery",
    "TensorBoard",
    "Compare the two viewers",
    "These screenshots use the same example log . The dashboard compares two selected runs. TensorBoard shows all three. Choose a view or select any screenshot to enlarge it. The dashboard aligns episode return, replay, gradient distribution and a heatmap by step TensorBoard groups the two return curves by prefix under Scalars Synchronized playback compares two trajectories above the selected scalar series TensorBoard Images shows an animated GIF per run with its own step slider The built-in parameter table and parallel coordinates. Selecting a row highlights a run and shows its notes TensorBoard HParams lists all three runs and their final scores, with tabs for parallel coordinates and a scatterplot matrix Synchronized playback. Open the comparison from a video card, choose two runs, and play or scrub the clip. The main Step slider chooses a sample. The playback control moves within the selected clip. Hyperparameters. Open the comparison from a hyperparameter card, switch the score column to a return or loss, inspect individual runs and export CSV. A final score logged at the end appears only when the cursor reaches that step. Other plugins. Select Open TensorBoard in the instance details to inspect plugins beyond the built-in dashboard. Both viewers use the same directory."
  ],
  [
    "tensorboard.html#logging",
    "TensorBoard",
    "Log events from training code",
    "Reproduce the screenshots. Download training_log.py and run it in an environment with PyTorch, TensorBoard, NumPy and Pillow. It writes three runs into separate subdirectories. The script stops if any of those run directories already exists. No GPU is required. python training_log.py ./demo/tf-logs Paste the printed absolute path into Add log directory . If you generated the logs locally, upload the directory before opening it on the server. Use the parent folder to see all three runs. A slash in a tag like collect/rollout/env_return defines a tree level. Instrument a training loop. Run this PyTorch example as written, then replace the generated arrays with your returns, gradients, images and audio. Share one increasing step counter across metrics, even when logging them at different intervals. from pathlib import Path import numpy as np from torch.utils.tensorboard import SummaryWriter run = Path(\"my-runs\") / \"ppo-seed-7\" rng = np.random.default_rng(7) with SummaryWriter(str(run)) as writer: for step in range(0, 1001, 100): score = float(1 - np.exp(-step / 300)) writer.add_scalar(\"collect/rollout/env_return\", score, step) writer.add_histogram(\"train/actor/gradients\", rng.normal(0, 1 - score / 2, 2048), step) if step % 500 == 0: rgb = rng.random((3, 64, 96), dtype=np.float32) writer.add_image(\"eval/map\", rgb, step, dataformats=\"CHW\") writer.add_text(\"eval/notes\", f\"score = {score:.3f}\", step) writer.flush() t = np.arange(16000) / 16000 writer.add_audio(\"eval/wave\", 0.2 * np.sin(2 * np.pi * 220 * t), step, sample_rate=16000) writer.add_hparams({\"lr\": 0.0003, \"seed\": 7}, {\"eval/final_return\": score}, run_name=\".\", global_step=step) Add a replay. Define the following function and call write_replay(writer, \"rollout.gif\", step) before the writer closes. The GIF must contain multiple frames. The complete example generates the frames as well. A file path or a separate MP4 does not embed the clip in an event. from pathlib import Path from tensorboard.compat.proto.summary_pb2 import Summary def write_replay(writer, gif_path, step): from PIL import Image with Image.open(gif_path) as clip: width, height = clip.size frame = Summary.Image(width=width, height=height, colorspace=3, encoded_image_string=Path(gif_path).read_bytes()) item = Summary.Value(tag=\"collect/rollout/episode_replay\", image=frame) writer.file_writer.add_summary(Summary(value=[item]), step) Event Dashboard TensorBoard add_scalar Compare curves, smooth and export values Scalars or Time Series add_histogram Current bins and distributions over time Histograms and Distributions add_image Compare images by step. The example uses CHW floats in the range 0–1 Images Animated GIF summary Replay and synchronized comparison Images add_audio WAV preview, here at 16 kHz mono Audio add_text Configuration comparison, records and original text Text add_hparams Parameter table, metric, parallel coordinates and CSV HParams run_name=\".\" writes parameters into the same run folder as the metrics. Flush the writer regularly and close it when training finishes. Images and clips typically have a lower logging frequency than scalars."
  ],
  [
    "tensorboard.html#mobile",
    "TensorBoard",
    "On phones and tablets",
    "Open Training → 综合看板 , select runs and navigate through 指标树 . On small screens swipe the type selector horizontally. Use the replay and parameter cards to open larger views. For the original service, open the TensorBoard link tab. Stop any active service before choosing direct SSH or tmux. See Android and HarmonyOS or iPhone and iPad . Touchscreen dashboard, replay and parameter comparison using example logs and simulated touch input"
  ],
  [
    "tensorboard.html#filters",
    "TensorBoard",
    "Navigate the metric tree",
    "Click a run name to focus that run and show all its tags of the current type. Use the checkboxes to overlay runs. Select all metrics for the union of the selected tags, or use shared metrics for their intersection. Restore the filter to go back to the previous selection. Large sets are paginated. Suppose a run logs collect/rollout/env_return , collect/rollout/total_return and collect/progress . Each slash adds a level to the metric tree. Action Result Select collect See all three metrics Select rollout See both return charts under that branch Select env_return Focus on one metric for the selected runs Check progress Add a progress chart to the current selection Click the disclosure arrow Expand or collapse a branch while keeping the same charts Search by full tag or leaf name. Selecting a branch during search displays its matching descendants. Clearing the query restores the previous tree layout. Large branches display up to 16 charts per page. Use the page controls to continue. Select Filters to hide the metric panel and Collapse sidebar for icon-only navigation. Both panels can be restored independently. In the scalar view, double-click a run to edit its label and color. Choose step or elapsed time, overlay raw values and select EMA, moving average or PCHIP interpolation. Two charts using the full workspace with the filters and navigation collapsed"
  ],
  [
    "tensorboard.html#compare",
    "TensorBoard",
    "Comparing and exporting",
    "For different servers, different tag names or offline data, archive the experiments , then map tags for each chart . Under Instances on the current server, select two to eight running log directories and click Compare selected . Matching tags share a chart. Tags present in just one directory are also available. Each page displays up to 16 metrics with eight curves per metric. Expand a chart to compare runs. Drag for linked readouts, Shift-drag to zoom and double-click to reset. The @ annotation identifies the nearest actual observation when steps differ. Run comparison with raw statistics and smoothed curves using sample data The table shows the latest value, best value and best step. Mean and standard deviation use the most recent 100 valid points. Target step and time appear for target rules. The chart menu includes units, scaling, optimization direction, axis limits, line width and export fonts. CSV and XLSX export retained raw samples. PNG, SVG and PDF export the current plot. LaTeX exports a summary. Smoothing and downsampling affect the plot only."
  ],
  [
    "tensorboard.html#cache",
    "TensorBoard",
    "Refresh, cache and traffic",
    "Use Log settings for recursive scanning, columns, intervals and downsampling. Auto mode uses remote Python 3 first. If unavailable, you can approve local SFTP decoding. This transfers raw file data and can use more bandwidth. Under Settings → Preferences → Training dashboard , the defaults are a 10-second interval and 2,000 plotted points per curve. Data saver extends routine intervals to at least 60 seconds. Initial scans and backlogs catch up in batches. Inactive sources with no alert rules pause polling. A source retains up to 50,000 points, with at most 20,000 per series. Local disk caching defaults to 500 MiB. Disable or clear it independently. Clearing cached observations and offsets may require a rescan. Remote event files are kept. Media is loaded on demand. The reader accepts media up to 5 MiB and individual mixed records up to 6 MiB. Desktop loads up to two previews concurrently, with a 52 MiB preview cache. Rapid seeks discard outdated requests. Leaving the dashboard pauses loading and releases idle previews. Long clips may be shortened. For missing media, check its size and encoding and compare with the original TensorBoard page."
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
    "Where to find research tools",
    "Goal Location Check dependencies, weights or files Connect over SSH and select Research tools . Choose Conda, weights or data and images Save an experiment Open Experiments → Library and the experiment records list. Choose a connected server to edit a snapshot Wait for an available GPU or verify ranks Process management → Job queue or Distributed . Use Back to processes to return Follow a training log Pick a run and a text file in Training . Use the library for cross-server comparisons The server tools cover environments, checkpoints and data. A demonstration server is shown. Switching pages keeps the editor open. Save a snapshot before disconnecting or quitting. Browsing and downloads use SFTP. Reading experiment details requires remote python3 ."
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
    "Open Process management → Job queue . Switch between Experiments , Job queue and Distributed at the top of the panel. Each server has its own queue. Scheduling starts disabled. Jobs run one at a time in the order added. Later jobs wait while the first job is ineligible. Under Experiments , verify the trusted work folder, environment, .py or .sh script and optional config file. Use an absolute work path or one starting with ~/ . The account needs permission to write logs there. Open Job queue and check the script at the top. Use Edit experiment to change it. Leave GPU blank for automatic selection or enter a single index. Set the earliest start in your computer’s local time, minimum free VRAM and maximum utilization. For example, require at least 4,096 MiB free and at most 10% utilization. The app checks recent samples and cannot reserve a GPU. Enter any additional arguments, such as --epochs 30 , then click Add to queue . Quote values containing spaces. For another run, edit the parameters and add another job. Each entry keeps the settings in effect when you added it. Click Review and enable . Check the SSH account, scripts, arguments and resource conditions, then click Allow launches . The client waits for a fresh, valid GPU sample that meets the conditions. Select a job to see launch details and the log path. The process writes standard output and errors to training-*.log in the work folder. After a successful exit, the queue waits for another fresh sample before checking the next entry. An enabled queue keeps running when you switch pages or servers, or minimize to the system tray. Click Pause queue to prevent further launches. Disconnecting SSH or quitting the app also stops scheduling. Jobs already running on the server can continue. Reconnecting never replays the queue automatically. After a failure or disconnection, check the log and remote processes before starting another copy. Three queued jobs with the launch command for the selected job"
  ],
  [
    "research.html#distributed",
    "Research tools",
    "Inspect distributed workers",
    "Open Distributed and click Inspect ranks . Group workers by master address and port, then check PID, Rank, Local, World, visible GPUs and Slurm job ID. Results cover processes on this host that belong to the current SSH user and expose the relevant training fields. For a multi-host run, inspect each server separately. The number of local processes may be smaller than World. If the list is empty, check Process management to confirm the job is running, then check which training fields the launcher sets. Check local workers by rank and visible GPU"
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
    "processes.html#tasks",
    "Process management",
    "Task manager and launch methods",
    "Open Job queue to schedule jobs by GPU memory and time, or Distributed to check ranks, GPUs and Slurm IDs. Use Experiments → Training for a run’s metrics and text log. Open Process management → Task manager . Expand a training job to see its workers and select it to inspect recent VRAM and RSS. Double-click for details. On compact screens open Process monitor for larger charts. Task manager groups jobs by their main process. Sample data shows GPU usage, memory and runtime. Question Where to look How many GPUs does it use? Check GPU IDs. A GPU used by two workers in the same job counts once Where did it start? Inspect the mode and evidence in details. A dash ( - ) means the session, markers or process ancestry could not establish a launch method Why is memory high? Compare each worker's RSS. Shared pages may be counted multiple times. Whole-device utilization can also include other jobs Is it still running? Check Task manager , add a live watch or consult Process history Use Managed to find scripts started here. External includes detected tmux and screen jobs and other training processes. A standalone nohup launch can leave no reliable marker. Check the process list for individual PIDs before acting. History includes ended jobs and failed starts. You can run a script again or remove its local record. For a verified managed job, Restart opens the script settings for review. After confirmation the client requests termination of the existing group. If the original job keeps running, the replacement is not started."
  ],
  [
    "processes.html#members",
    "Process management",
    "Share a login and register folders",
    "Suppose three people use one Linux account, train . Open Users → Register folder and assign /data/team/lin to one person. Leave the name empty to use lin . A person can have several project folders. On first use the panel shows instructions and a Register folder button. Enter a name or part of a registered path in the search box. Directory search also finds members with no running jobs. Clear the search to show all members again. Members with their resource usage, registered directories and processes. Names and paths are examples The client uses the working directory to assign a job. Each connection can have up to 128 folders. The remote path is checked before registration. The app rejects duplicate, parent and child paths. If /data/team/lin is registered, leave /data/team and /data/team/lin/run1 out. Check ambiguous or unassigned entries before making a decision. Disk measures directory space. RSS is resident host memory. VRAM is GPU memory. Disk scans have their own slower schedule. Select a member to inspect processes and open history. These labels are local. Server accounts and permissions stay unchanged. A regular account and root may see different sets of processes."
  ],
  [
    "processes.html#history",
    "Process management",
    "Record and export process history",
    "Enable recording under Sampling & storage or use Record history for this server in Process history . Choose the last 24 hours, 7 days, 30 days, the current month or a custom range. Filter by start time to find new jobs. Choose Ran in range to include training that started before the range. Group by job or process, then filter by member, launch method or state. Inspect the time range, peaks and gaps in details. Select Export report . Choose XLSX for a report, CSV for a spreadsheet or JSON for further analysis. Review usernames, script names and paths before sharing. Process history with date range, status, memory peaks and export action Recording starts off. The client can miss jobs that finish between samples. Disconnects, closed clients and insufficient permissions can leave gaps. If a process is present at 10:00:05 and absent at the next valid sample at 10:00:10, the exit can only be placed within that interval. Last seen can also indicate a lost connection."
  ],
  [
    "processes.html#policies",
    "Process management",
    "Review an incident",
    "Imagine a job's resident memory stays above 32 GiB for 120 seconds. The rule opens an incident for review. In this local example, compare a brief spike, a sustained increase and a gap at the same threshold. Select the notification or open Incidents → Pending . Search by job, person or rule. In a narrow window, open a row and return to the list when done. Check the server, PID, job, rule version and trigger time. The solid line shows samples and the dashed line marks the threshold. For several conditions check if all or any are required. Check workers in Job details . Optional AI analysis describes the evidence, uncertainties and a suggested next step. The model cannot execute commands. Choose Dismiss if no action is needed. To request a stop, save a checkpoint, verify the target and impact, then confirm Request exit . Contact the owner when you lack authorization. Incidents with filters, a sample memory trend, the threshold, an analysis and the timeline. The example names and analysis are in Chinese Rules decide when to open an incident. Incident alerts control pop-ups. Clearing notifications leaves the incidents available."
  ],
  [
    "processes.html#audit",
    "Process management",
    "Inspect the activity log",
    "Use Activity log to review the timeline, affected jobs and action results. Follow an incident ID through detection, analysis, manual decisions and execution. A sent signal only confirms a request. Check the process list for the outcome. If a disconnect leaves an action unverified, reconnect and check the target's identity and current state before trying again."
  ],
  [
    "processes.html#launch",
    "Process management",
    "Run Python or Bash scripts",
    "Select a remote .py or .sh file, or enter its absolute path. Leave the working directory empty to use the script folder. Set the project root if the script expects dataset paths relative to it. Wait for remote detection. Only available launchers can be selected. Refresh after changing directories. If neither is available, check PATH in the remote terminal . For Python, select a detected interpreter or enter its absolute path. The probe checks for Conda, Mamba, Micromamba, uv, Poetry, pip and common virtual environment locations. Finding a package manager does not imply the project environment exists. The selected Python executable runs the script. Shell scripts run with Bash. Enter arguments such as --epochs 80 --run-name \"test 01\" . Pipes, redirects and command substitutions are not expanded here. Put more complex launch logic in your own Bash script. Choose whether to watch the new PID automatically. Run the script and check Task manager for its PID, mode, working directory and status. Only a process verified as still running can be watched automatically. Starting train.py with a detected Conda environment, tmux and automatic monitoring Launcher After disconnecting SSH Output tmux The session stays alive Use View tmux to attach read-only, Output to read the recent pane contents, or copy the attach command from details nohup The script can continue in the background New launches keep two output segments of up to 256 KiB each in the remote user’s ~/.cache/remoteanything-output/ . View up to the last 32 KiB. Configure file logging for full training history Desktop retains up to 64 launch records per server. Reconnection checks the server boot ID, user, PID, start tick and task marker. Unverified records cannot control a process. Two complete samples without the original process mark it ended at the confirmation time. Re-enter script arguments after reopening the app. Launch records omit arguments and automation grants. After a timeout refresh the list before retrying."
  ],
  [
    "processes.html#gpu",
    "Process management",
    "Read the GPU table",
    "Monitor groups GPUs by PID. Here the process uses 444 MiB on GPU 1 and 462 MiB on GPU 2. Host resident memory (RSS) appears once. PID Name GPUs GPU memory (MiB) RSS (MiB) 4491 python 1/2 444 / 462 3872 A dash means that no value was available. This table only includes processes reported by the NVIDIA driver. For CPU-only jobs use Processes ."
  ],
  [
    "processes.html#watch",
    "Process management",
    "Watch a training process",
    "Double-click a GPU process or select a row and watch its PID. You can also add rules by name, script, PID or remote working directory. Folder matching includes subdirectories. Pick a rule and time window. Charts remain empty until the first sample, which appears as a single point. The left chart sums GPU memory across cards per process. The right chart shows host RSS. If memory stays flat, check the last sample time, CPU and I/O to assess activity. Two watches and the selected process’s GPU memory and host RSS history Watches track processes owned by the current SSH user. After the first match, PID and start time identify the process. An exit is recorded after two complete samples confirm it. Low activity, a temporary disconnect or a directory change alone cannot trigger an exit. Exits during a disconnect may be missed. Each server supports 16 rules and up to 64 historical series. Narrow rules that match over 256 processes. Removing a rule leaves the process running."
  ],
  [
    "processes.html#list",
    "Process management",
    "Find a process and inspect details",
    "In Processes , search by PID, parent PID, name or working directory. Enable Process tree to see the parent chain. Search preserves ancestors of matching rows. Other users’ processes are subject to server permissions. Double-click to copy details. Filter a process list and select a row to watch or stop it Process details keep the directory visible and can be copied"
  ],
  [
    "processes.html#end",
    "Process management",
    "Stop a process and authorize access",
    "Save a checkpoint first. In Task manager , verify the script and PID and choose Stop for the managed group. For a single PID choose End process in Processes after checking its owner and start time. Confirm to send TERM. Force a stop only if a normal stop fails and you accept losing unsaved results. The client rechecks the target. It skips protected processes, reused PIDs and changed port owners. The panel reports success or failure. Failures also appear in the notification center . Refresh to confirm that the process has exited. Supported operations requiring extra privileges display the server and scope before proceeding. Cancel, or enter the remote user’s sudo password. A passwordless policy can accept an empty field. Authorization is limited to one request. The SSH login password is never reused automatically. Script launches and Git actions run as the current SSH user."
  ],
  [
    "processes.html#ports",
    "Process management",
    "Inspect and release ports",
    "In Ports , enter the remote and local TCP port numbers. You can leave one blank. Check to see the process name, PID and working directory. Double-click a readable folder to open it in File transfer . On mobile, the port check applies to the server. Local and remote listener information with example data Releasing a port attempts to stop its listener. Unsaved data may be lost. For a TensorBoard conflict, choose a different port first. Stop a managed TensorBoard from its instance row. Verify the owner, request a release and confirm. The client skips shared listeners and ambiguous or changed process identities. Run the check again to verify that the port is free."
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
    "Each row represents a commit. Follow the colored lines down to its parents. A double circle marks a merge. Commits appear in topological order, so check timestamps when comparing branches. The graph marks main, feature and the v1 tag. The bottom pane shows the selected commit Label Meaning HEAD → main The server working tree has main checked out origin/main A remote-tracking branch recorded on this server. It may lag behind the hosting service feature A local branch for work in progress v1 A tag that identifies an earlier revision"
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
    "Select a commit to open Commit details . Click the copy icon beside the short hash to copy the full hash. Select a file on the left. The diff shows both sets of line numbers. Red - lines were removed and green + lines were added. Select a merge commit and use Compare to switch parents. Comparing with the first parent usually shows what the merge brought into the original branch. Drag the dividers to resize the graph, file list and diff. Use the arrow on the right to collapse or expand details. The client loads files and diffs on demand and caches the last eight items in memory. Binary files show status only. A comparison can list up to 2,000 changed files. Previews are limited to 192 KiB, 4,000 lines and 2,048 characters per line."
  ],
  [
    "git-graph.html#write",
    "Git Graph",
    "Commit changes in the working tree",
    "Every repository opens in Read-only mode. You can inspect commits, diffs, local changes and references. To edit the working copy on the SSH server, check the host and full directory, turn off Read-only , then allow changes. Only do this for repositories you trust. Git may run their hooks. Open Working tree in the bottom panel. Select a file to see the staged or unstaged diff. Stage adds changes to the next commit. Unstage takes them out. Both keep your edits on disk. Type a commit message and click Commit . Check the branch and staged files in the confirmation. A commit updates the repository on the server. Use Push separately to publish it. Check the result. If another user changed the same working copy, refresh and read the new diff before retrying. Restoring changes can discard unstaged edits. Choose a staged or unstaged file to review its diff before committing"
  ],
  [
    "git-graph.html#refs",
    "Git Graph",
    "Branches, tags and synchronization",
    "Select a target in Branches / tags . Switching branches changes files that a running experiment may use. Commit or stash edits before switching. Goal Actions Manage branches Create, switch, rename, merge into the current branch or delete a merged branch Mark a revision Create or delete a local tag. Cherry-pick and revert apply changes to the current branch Set work aside Stash changes. Apply keeps the stash and a successful pop removes it Synchronize Choose a remote. Fetch updates refs, pull requires a fast-forward and push targets the same branch name. There is no force push button The lower panel lists local branches and tags. Sync actions are disabled because this example has no remote For merge, cherry-pick or revert conflicts, check git status in the terminal before resolving or aborting the operation. Git uses the server's credentials for network commands. Local network access only checks public branches."
  ],
  [
    "git-graph.html#terminal",
    "Git Graph",
    "Use a terminal in the repository",
    "After allowing changes, open Terminal in the bottom panel. On desktop a dedicated SSH terminal starts at the repository root. Type git sta and press Tab to complete a command. After git add src/ , use Tab to complete paths. Use the panel size control for a larger terminal, or switch back to commit details. Finish foreground work before turning read-only back on. Doing so closes this terminal. Read-only applies to Git Graph. It does not control the separate Terminal page, other SSH sessions or completed changes. On mobile, check the existing terminal for active tasks before sending the prefilled command to change directory."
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
    "Refresh reads the history already present on the server. Filtering branches only changes the view. Fetch, pull, push and checkout require explicit actions after you disable read-only. Check the permission again if you switch repositories or reconnect. The graph omits uncommitted changes. To see training curves, select an event directory separately in TensorBoard ."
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
    "Save loaded results to this device during training. The offline library on the servers page lets you compare runs from different hosts and pick tags separately for each chart. Open model evaluation to combine counts, rates and other readings for one run at a time. Download the Android debug APK · SHA-256 The Android debug APK requires Android 9 or later. Verify the source and SHA-256 checksum. Different builds may use different signing keys. Back up connection details before upgrading. HarmonyOS ARM64 Unsigned HAP · Unsigned APP (ZIP) · DevEco project and both packages · Checksums Targeted at HarmonyOS 5.1 API 18. Extract the archive and open DevEcoProject in DevEco Studio. Configure your own application identity and signing credentials, then use debug signing for device tests. Build a release-signed APP and follow the Huawei upload guide before distribution. Neither unsigned package is ready for store submission. DevEco Studio 26 Project · Unsigned HAP · Unsigned APP · Checksums . This set targets API 26 with compatibility starting at 6.1.0 (API 23). On Servers (服务器) , tap ＋ . Enter the host, SSH port and username separately. Choose a password, a private key file or a pasted private key. Include the BEGIN and END lines. Supply a passphrase for an encrypted key. Long-press an input to use the system editing menu. Verify the server fingerprint before signing in. The app saves connection details and host fingerprints. It does not store passwords, private keys or passphrases in profiles. Keep clipboard and keyboard history in mind when pasting sensitive text."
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
    "Open the dashboard, select Training , then choose a run. Tap the gear to link workers, select a text log and an optional configuration file, and set a confirmation period for thresholds. Worker data and logs remain available while a run is waiting for its first scalar. Phones switch between metrics, resources, logs and health. A wide tablet can show all four panels. Keep the monitor in the foreground. Backgrounding or disconnecting can interrupt collection. Previewed log text stays in memory unless you choose to archive an excerpt. Each run can retain 240 recent process samples. Offline replay uses saved evidence only. Metrics, worker resources, log and settings in simulated touch viewports with example data. Open Training (训练) and enter the absolute path on the server, such as /home/train/project/tf-logs . Built-in charts (内置看板) read new scalar events about every ten seconds. Open collect and then rollout to see that branch, select a leaf for a single metric, or tap 上一级 to return to the parent. Android supports comparing runs, dragging to inspect and pinching to zoom. On HarmonyOS, switch metrics within a branch. Statistics cover samples retained in memory. 综合看板 links curves, images, text, distributions and audio by run, metric and step. Open the replay or hyperparameter card for details. Compare views and sample code . TensorBoard 链接 starts TensorBoard on the server. Enter the Conda environment, choose SSH direct or persistent tmux and leave ports empty for automatic allocation. Once ready, open the phone's loopback URL in a browser. Other apps on the device may be able to reach that port. Direct mode ends with the session. For tmux, reconnect to the same server, log directory and mode to recover the service. To change modes on mobile, stop the service first and then start it in the new mode. Under 综合看板 → 文本 , choose automatic detection, a table or the original text. Expand the card to search fields or values. Swipe to see more columns. Generate two runs for comparison . Compare fields, expand a table and inspect services and writers. Simulated touch screen with sample data The related-process dialog on the TensorBoard 链接 page starts off. A single verified match can be reused. When several services match, select one. Inspect event writers and services under 综合看板 → 关联进程 . Ending a tunnel leaves the reused service intact. What to check before stopping a process . If the charts are empty, check directory permissions and event files. If the URL fails, check whether the noninteractive SSH environment can find tensorboard or conda and whether the remote port is available."
  ],
  [
    "mobile.html#review",
    "Android & HarmonyOS",
    "Review incidents on a phone",
    "On Android, HarmonyOS or iOS open More → Process management (更多 → 进程管理). Filter 任务管理 by managed, external or historical jobs. Tap a job for workers or 启动脚本 to start a script. Each workspace keeps up to 32 job and watch records. Check 进程列表 for PIDs and parent PIDs and 进程监视 for live watches. Filters, worker details and incident review with sample data Open the gear in the process workspace to select writable filesystems, a free-space threshold, a disk count and consecutive samples. See disk alert examples . Alerts require active workspace samples. Locking the device or backgrounding the app can interrupt sampling. Register up to 24 non-overlapping folders per connection in 成员 . A blank name defaults to the last path component. In the task manager search by member, PID or job to check launch methods and usage. In the gear menu open 采样与存储 to enable local history. Sampling needs a visible workspace and active connection. Choose a 5, 10, 15, 30 or 60 second interval. Summaries use UTC days. Keep up to 340 entries in private app storage for 1, 7, 30 or 90 days. Each sample covers up to 1,000 processes. Summaries prioritize the first 260 by GPU and memory usage. Export as JSON. In 管理规则 add up to 12 rules per connection. Choose one or more conditions, a duration and a cooldown. Open 复核 to check the job, threshold, observed values, duration and timeline. A sampling gap resets the timer. For advice, open the gear and AI 管理 . Enter a trusted HTTPS URL and API key. Choose automatic detection or enter a model. Test the connection, enable AI and apply the settings. For DeepSeek, try https://api.deepseek.com with a model available to your account. Use a Chat Completions compatible service. The test requests a short response and can use credits. Your phone contacts the configured service directly. The key lasts for the current workspace. AI and result pop-ups both start off. Automatic analysis requires both the automation option and permission on the rule. AI can give advice only. The workspace retains up to 50 incidents and 80 actions and discards older history first under storage pressure. Sampling can pause if you leave the workspace or the system suspends the app."
  ],
  [
    "mobile.html#tools",
    "Android & HarmonyOS",
    "Terminal and files",
    "Use the terminal for line input, arrow keys and Ctrl+C. Full-screen programs may render incompletely. Under 更多 → 进程管理 , detect background tools and Python environments, choose a script and decide whether to monitor it. Before releasing a port, verify the PID, account and directory. If an action needs elevated rights, enter a one-time credential in the native prompt or cancel. Under 更多 → Git Graph , enter the working directory. Verify the repository before leaving read-only mode. When switching to the terminal, check its foreground task and the prefilled command before sending it. Compact windows prioritize readings and frequent actions. Enlarge the window or rotate the device to read detailed tables or side-by-side charts. System suspension can pause sampling, tunnels and alerts. Launching a script, inspecting a port and reviewing Git history in simulated touch layouts File transfers require SFTP on the server. On Android, browse a remote folder, tap a file to download it or tap Upload (上传) to select a local file. Long-press an entry to use its path for training logs. On HarmonyOS, enter the full remote filename before choosing a direction. Choose a new name if the destination exists. Check for partial files after an interrupted transfer."
  ],
  [
    "apple.html#build",
    "iPhone & iPad",
    "Download and run",
    "Save loaded results to this device during training. The offline library on the servers page lets you compare runs from different hosts and pick tags separately for each chart. Open model evaluation to combine counts, rates and other readings for one run at a time. Requires iOS 17 or iPadOS 17 or later . Verify the SHA-256 checksum after downloading. Device Download How to use it iPhone or iPad simulator on a Mac Universal simulator ZIP Works on Apple silicon and Intel Macs. Extract RemoteAnything.app from the ZIP. Physical iPhone or iPad Unsigned ARM64 IPA Sign both the app and the Monitor extension before installing. Try the simulator. Start one simulator in Xcode, then open a terminal in the directory containing the extracted RemoteAnything.app . Run these commands to explore the demo without SSH credentials. xcrun simctl install booted RemoteAnything.app xcrun simctl launch booted io.remoteanything.mobile.ios -demo"
  ],
  [
    "apple.html#evaluation",
    "iPhone & iPad",
    "Read one checkpoint across the report",
    "From the servers screen, open the offline library → Model evaluation and select the shopping example. At Step 3 , 18 of 100 tasks succeeded. Tap Step 7 to see 21 successes. Every group follows the selection, while the best validation marker stays at Step 5. iPhone opens the selected step as a list of readings. Tap a value to inspect its inputs, or choose Trends to see the metric at other steps. iPad shows both tables together. Switch the denominator from tasks that reached the target to tasks that placed an order. The conditional rate changes from 21 / 46 to 21 / 35. Overall success stays at 21 / 100. Shopping demo on the iPhone and iPad simulators, both showing Step 7. The phone shows the selected step and the tablet shows all checkpoints."
  ],
  [
    "apple.html#source",
    "iPhone & iPad",
    "Build from source",
    "For device testing, download the full project and configure signing in Xcode. Install Xcode 16 or later, CMake and XcodeGen. Keep the repository layout intact. The app uses shared sampling code and a TensorBoard event reader from adjacent directories. From the repository root, run these commands. The preparation script downloads and verifies native SSH dependencies and builds a library for devices and simulators. cd src/mobile/ios bash Native/prepare.sh xcodegen generate open RemoteAnything.xcodeproj Select the RemoteAnything scheme and an iPhone or iPad simulator in Xcode. To try sample data without SSH credentials, add -demo under Edit Scheme → Run → Arguments and run the app. Disable this argument and relaunch before connecting to your server. To run on a physical device, assign RemoteAnything and Monitor to the same development team and set a unique APP_ID in the project. The app uses that identifier and the extension adds .monitor . Run xcodegen generate again after editing project.yml . You can also launch the app and tap 查看演示数据 on the server list. Demo sessions use local samples. They do not run commands on a server or transfer files. In the demo you can use 标量曲线 (scalar charts). The rich dashboard, process management and Git workspace need a live SSH session, so the demo hides those entries. Return to the server list and connect to try them."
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
    "After connecting over SSH, tap 综合看板 above the scalar charts to link metric types by step and explore replay or hyperparameters. Swipe the type bar on a narrow screen or expand the window on iPad. Compare the views and try sample code . In Training (训练看板) , tap 添加日志目录 and enter a remote path such as /home/train/project/tf-logs . Enable 包含子目录 to include nested runs. Tap 开始同步 . Scalar charts (标量曲线) read event files directly. Choose up to five runs. Open collect and then rollout to see the metrics in one branch. Select a leaf to focus on one tag, or tap 上一级 to move up a level. Drag on a chart to inspect the sample nearest to a step. Dashboard settings (看板设置) lets you overlay raw values and adjust exponential smoothing. Tap 原始记录 to check extrema. Each connection keeps up to 128 series and 80,000 points. Statistics cover only the retained samples. After a memory warning each session trims its history to at most 16,000 training points and 60 resource snapshots. A maximum of two sessions can read and decode training logs at once. Tap the pencil below a chart to freeze the current view. Mark up the image with a finger or Apple Pencil, then tap 导出图片 to open the system share sheet. Markup leaves the original event logs intact. Scroll through metrics on iPhone. On a sufficiently wide iPad, use the sidebar to switch tools and compare charts side by side. A group with a single metric uses the full row. Training dashboard in iPad Simulator with demo data Under 综合看板 → 文本 , pick the same tag for several runs to compare their settings. Expand the card to search by field or value. Swipe wide tables horizontally. Try a text example ."
  ],
  [
    "apple.html#link",
    "iPhone & iPad",
    "Open TensorBoard in the browser",
    "Select TensorBoard 链接 and choose SSH direct or persistent tmux. Specify the Conda environment or leave it empty to use tensorboard from the SSH session. Specify the remote and local ports, or leave them blank for automatic selection. Tap 启动并转发 , wait for the loopback URL and tap 在浏览器中打开 . The related-process dialog starts off. Use 综合看板 → 关联进程 for a manual check. Ending a tunnel to an existing external service keeps that service running. Keep the app active while browsing. Direct mode ends with the session. Reconnect to the same directory to recover a tmux service after a disconnect. Other apps may reach the local port. Tap 停止转发 before changing modes or to stop the service."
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
    "After connecting to a real SSH server, open More → Process management for jobs, members, history, rules and incident review. The -demo workspace provides example inspectors only. iPhone and iPad use the HTTPS endpoint you configure. See review and API setup . In 更多 → 进程管理 , launch or watch scripts, check a PID, stop a process and inspect ports. Git Graph opens read-only. Allow changes to edit the working tree. See the mobile layout . Tap the bell to open 通知中心 . Open a message to mark it read or choose 全部已读 . This list keeps up to 80 messages from the current session. To receive system notifications, enable 允许系统通知 under 更多 and grant permission. While background sampling is paused, the client has no new readings to trigger idle alerts. iPhone Simulator with demo data. SSH terminal, remote files and notifications"
  ],
  [
    "settings.html#language",
    "Settings, tray & logs",
    "Language and layout",
    "Choose Simplified Chinese or English from Settings → 界面语言 / Language . Use View to change the theme or restore the default layout. Drag dividers to resize the sidebar, terminal, file transfer and server manager panes. Click Collapse sidebar above the navigation list to show icons only. Expand sidebar restores the previous width. The TensorBoard filters collapse independently. The app remembers both choices across restarts. Use Preferences → Remote development to check VS Code and PyCharm paths . In Git Graph you can also resize the history, file list and diff panes independently."
  ],
  [
    "settings.html#rendering",
    "Settings, tray & logs",
    "GPU rendering and wallpaper",
    "Choose GPU rendering under Settings → General . Restart the desktop app and check the window composition status. Switch back to compatibility mode if the display flickers or the driver has trouble. Try Aurora or Tides , or add a local animated GIF or WebP. PNG and JPEG work as still images. Adjust intensity from 10% to 90%. Removing a wallpaper from the app keeps the original file on disk. GPU rendering takes effect after restart. The live wallpaper preview shows Aurora at 45% intensity."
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
    "Open Settings → Preferences → Training dashboard → Open TensorBoard in . Choose In-app browser to keep the original TensorBoard page next to the built-in dashboard in the tab bar. This choice applies the next time you open TensorBoard. Choose the system default browser, the in-app browser, Google Chrome or Microsoft Edge The related-process dialog on startup is off by default. Enable it here to review existing services before connecting or inspect them manually . You can also adjust the refresh interval, points per curve, charts per row and cache size . Clearing local metrics can require a fresh scan. Your remote training files remain in place."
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
    "settings.html#sampling",
    "Settings, tray & logs",
    "Sampling and storage",
    "To move profiles, logs, samples and experiment archives together, use Preferences → Storage . The default root contains archive/ , logs/ , samples/ , tensorboard/ , cache/ and exports/ . The experiment quota is independent of per-server log limits. Open Settings → Sampling & storage . Leave recording off for live checks. For historical reports, enable recording by default on connection or turn it on for a single server. Check the recorded range in Process history . Setting Default Tip Process and folder scans 5 seconds and 30 minutes Increase the folder interval for large directory trees Raw samples and history 24 hours and 30 days Aggregates cover longer periods. Use short intervals for brief jobs Sampling capacity per server and overall 512 MiB and 2048 MiB Leave space for writes. Oldest samples are removed first at capacity Incidents and activity log 180 days Adjust in advance if you need to keep records across terms Pick a local drive or browse for separate sample and session log directories. Original files stay in place. To keep old data in the new location, leave Copy and verify selected. With that option off, new writes start at the new location and the previous sampling database stays available for read-only queries in history. Verify that the destination is writable. Under cleanup, choose a scope and record type. Preview the count before confirming. Cleanup is irreversible and applies to the active sampling directory. Manage session logs, archives, notifications and training files separately."
  ],
  [
    "settings.html#rules",
    "Settings, tray & logs",
    "Set up rules",
    "Choose Rules → New rule . Start with manual review to check the effect on your lab's shared server. Select the server and scope. Use a Training job to combine workers, one process for a single PID or a member for a personal quota. Directory usage applies to members only. Set Memory > 32 GiB , a duration of 120 seconds and a cooldown of 600 seconds . Combine one to eight conditions, requiring all or any. Use separate rules for independent timers or actions. Select Review . Test against the available history from the last 24 hours or try the interactive example . Enable and save the rule once the matches look right. Open Incidents to inspect measured values, conditions and actions. A sampling gap resets the duration. The cooldown limits repeated alerts. Sample rules for a training job and its resources. Check the conditions, duration and action before enabling a rule Automatic exit requests apply only to jobs launched by this client with explicit authorization for the specific rule. This requires autonomous mode and a fresh local recheck. A model recommendation alone is insufficient. Cancel during the grace period if needed. A changed process identity, an interrupted sample stream or invalid authorization blocks the automatic signal. Whole-GPU utilization and disk usage cannot authorize an automatic stop. The client cannot automatically escalate privileges or force a stop."
  ],
  [
    "settings.html#ai",
    "Settings, tray & logs",
    "AI connection and incident alerts",
    "AI starts off. Sampling, rules and manual review work independently. Starting with v1.11.0, desktop and mobile use an HTTPS service compatible with Chat Completions. After upgrading, enter your API settings even if your previous desktop command-line tool is already signed in. AI settings with the service connection and three review modes. Manual review is selected. No credentials are shown. Go to Settings → AI settings and enter your provider's URL and API key. Use the base URL, such as https://api.example.com/v1 , or a full /chat/completions endpoint. Leave the model empty to query /models . If the service does not list models, enter a model available to your account. Choose whether to Save API key in system keyring . Clear the checkbox for this session only. Select Test and save for a short model response. Tests and analysis requests may incur charges. For failures, check the URL, credentials, model access and quota. Retest after changing the URL, key or model. Results older than five minutes are rechecked before analysis. After a successful test, select Enable AI management . If the system keyring is unavailable, the key stays in memory. See mobile settings on a phone. Select the desktop review mode and grant access per rule . Check the evidence in manual mode before enabling automation. Desktop review mode Who decides Manual You review each incident. Only Analyze incident requests a model assessment. AI-assisted Low-risk events can be reviewed automatically. Higher risk, insufficient evidence, exit requests and rules requiring a person come to you. Autonomous Automatic review covers low and medium risk. A sustained high-risk event can start a grace period only if both the rule and the managed task at launch have explicit permission and the model recommends exit. The app rechecks the task identity and rule before requesting a graceful exit. More options sets the request timeout, hourly analysis limit and optional instructions. If the service is unavailable or evidence or output validation fails, the incident stays with the human reviewer. Changing mode cancels pending automatic actions. Show AI results in a pop-up starts off. See Incidents at any time. With pop-ups enabled the app uses an in-app message when open and a system notification when minimized to the taskbar or tray. Analysis sends numeric evidence, thresholds and durations to your provider. Your optional instructions and rule draft requests may also be sent. Leave out credentials and personal information. The app validates the response against a fixed set of fields. The model cannot directly run commands, elevate privileges or force a process to quit."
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
    "Choose a server under Settings → Logs . Each host, user and SSH port combination has one logs/server-*.log covering connections, forwarding, alerts, terminal events and transfers. Session logs exclude terminal input and output text. The default is 1 MiB per file . Choose a preset or enter a size in KiB between 64 KiB and 1 GiB . New entries are appended and the oldest complete entries are trimmed to stay in bounds. logs/session.log contains application events and legacy logs. Manage manual snapshots and remote training event files separately. The app appends logs in the background. At the size limit it removes the oldest complete lines to make room. Pending buffers for inactive sessions are bounded. Resolve write failures promptly to avoid losing entries. Logs shows the selected source, storage usage, size limit and recent entries Change Size limit and click Apply . Clear logs at the top right affects the current source. Clear log cache at the bottom right affects all local logs."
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
    "Click the bell next to Settings at the lower left. Git watches add commit and push events to the inbox. SSH notifications cover connections, failed attempts, unreachable servers after an interruption and successful reconnections. Each SSH card shows the server name, user@IP, status and local event time. See the server’s session log for process exits and idle GPU events . SSH events in the inbox with a red dot on each unread card A red dot on the bell indicates unread messages. A red dot on the app icon means at least one server is online. Opening the list preserves unread messages. Click a card to mark it as read, or choose Mark all as read . Click × to close the list. The broom clears all read and unread messages after confirmation. Session logs are kept. The inbox holds the latest 100 messages until you quit. When in-app alerts are enabled, a card appears at the bottom right for five seconds. Hover to pause or click × to dismiss it. The message stays in the inbox. Opening details takes you to the related view. When minimized to the taskbar or the tray, the operating system handles notification timing. Confirmation prompts still wait for your choice. Disk notification with a countdown bar, shown with sample data Manage alerts and retries under Settings → Preferences → SSH connections . Each server has an independent timer. Manual disconnects are silent. SSH connections lets you set the interruption threshold, recovery notices and maximum retries The default alert threshold is 30 seconds (range 1–3,600). An earlier recovery avoids the interruption alert. The client retries five times by default (range 1–100) with delays capped at 48 seconds. If attempts run out first, it reports the failure immediately. Each interruption generates at most one failure notice. Recovery notices have their own switch."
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
    "After a remote operation, check its success or failure on the current panel. Failed process, port and Git actions also appear in the notification center. Open the bell to review the cause. Canceling a confirmation leaves the action unexecuted. In Settings → Preferences → Notifications , choose SSH, Git, GPU idle, process exit, training, transfer, storage and GPU memory alerts separately. Quiet hours run from 22:00 until 08:00 local time and retain inbox messages. Allow critical alerts to keep system notifications for failed SSH, exited processes, invalid metrics and CUDA OOM. Clearing alerts keeps watches running."
  ],
  [
    "settings.html#disk-alerts",
    "Settings, tray & logs",
    "Select disks for alerts",
    "Open Settings → Resource alerts . Choose global defaults or a specific server. This list shows remote mounts. To change the local drive for logs, use Sampling and storage . Two of three disks are low. Requiring all selected disks means no alert yet All writable disks includes newly mounted writable filesystems. To track only training data, switch to manual selection and check the data and checkpoint drives. Repeated mounts count once. Available space excludes blocks reserved by the system. Set the free-space threshold per disk. Require all selected disks or a minimum count, then set the number of consecutive samples. You can restore global settings for a server. Check the preview against the drives you intended to monitor. Each server counts separately. When to alert What to choose Every monitored disk is low Keep the default. All writable disks below 5 GiB for 3 consecutive samples Training drive below 10 GiB Manually select only this drive and enter 10 GiB At least two of four disks under 10 GiB Set the minimum to 2 and enter 10 GiB Every selected disk is full Require all selected disks and enter 0 to count only 0 B free Positive thresholds use a strict less-than comparison. Missing samples never count as full. Incomplete data cannot establish that all disks are low. A continuing incident triggers once and rearms after recovery. The desktop GPU memory alert uses a separate threshold of 98%. Set metric alerts per run and tag."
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
    "If the open buttons are disabled , start the instance and wait for the service and the tunnel to become ready. Port forwards without a log directory have no dashboard. Add a log directory for a dashboard view. If tmux fails to start , inspect the details. Version 1.7.0 addresses the older unknown option -- e error. Use Direct SSH if the server lacks tmux. For an existing service, refresh and restore the connection . If the page does not open , check the SSH connection and task status. Open the URL again from the task card. Automatic reconnection can change the local port. For conflicts, inspect the listener . If the page opens without runs , verify the environment and log directory on the server. Replace the sample values below. conda activate agentopsd python -m tensorboard.main --version find /home/train/projects/GeoOPSD/tf-logs -name 'events.out.tfevents.*' -print | head If no files appear, check the training output path, permissions and event writer. Otherwise confirm that the task points to a directory containing these files and the training code writes the expected metrics. Local session log limits do not affect training events. If a choice of services appears , check the directory, PID and port in the instance details. Inspect related processes to identify event writers. Leave training running if you only need the browser view. If text does not become a table , switch to the original. Plain notes, duplicate keys and incomplete JSON may stay as text. Load the full record when available and try the configuration example ."
  ],
  [
    "help.html#training",
    "Troubleshooting",
    "Missing training data",
    "Check whether you selected a live run or a saved archive. An archive can only show evidence saved with it. For a live run, open Configure and check each source independently. Symptom What to check No scalars yet Verify the event directory and run. The worker may still be loading data. Link a text log or a worker first CPU empty at first The calculation needs two valid readings. Wait one more interval Blank RSS or GPU memory Check PID identity, account permissions and GPU process reporting. Host totals include unrelated activity Log stopped moving Select the active plain text file and resume following it. Check output buffering, permissions, file rotation and SSH A new run reused a folder Archive the previous batch and choose a new batch with the correct workers An event is reviewed but still active Review records your action. Recovery needs new observations. See server policies for host rules Linked workers and their text log remain available before the first scalar. Demonstration data."
  ],
  [
    "help.html#ai",
    "Troubleshooting",
    "AI connection test fails",
    "Check that the HTTPS endpoint supports Chat Completions. If model discovery fails, enter the full model name. Check account quota and access, then retest before enabling AI management . Remove API keys and credentials from screenshots and bug reports."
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
