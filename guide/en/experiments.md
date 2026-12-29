## Open the global library {#library}

Choose **Experiments** next to **Servers** at the top of the window. You can open it before connecting over SSH. Registered server experiments, imported folders and independent snapshots share a single table. Use the pencil to rename the workspace.

![Seven experiments from two SSH servers and a local folder. The names, addresses and measurements in these screenshots are examples.](shot:exp-library)

| Question | Where to look |
|---|---|
| How much have I captured? | Check total experiments, source servers, archived experiments, run count and local disk usage above the table. |
| Which experiment is this? | Compare the folder, server label and `user@host:port`. Local imports have a separate label. Credentials stay out of the table. |
| What was saved? | Check the archive status, counts of runs, scalar tags, event files and weights, local size and archive time. Open **Details** to inspect settings, weights and notes. |
| Where are my project results? | Search by name, address, path or label. Filter by project, source and status or sort by a column heading. |
| How do I compare them? | Tick several rows and click **Analyze**. Clicking a row changes the focus without replacing the checked set. |

The library also lists snapshots from saved servers. Choose a connected server to edit a record. Open [Training](#monitor) for a single run or [Analysis](#analysis) for comparisons. Inspect the environment and weights in [Research tools](research.html#workspace) or schedule work in [Process management](research.html#queue).

## Archive training data {#archives}

1. Choose **Library → Archive from servers** to pick log folders on connected hosts. You can also select tasks in [TensorBoard](tensorboard.html#dashboard). For event files already on this machine, choose **Import folder**. Archiving reads files directly, so no TensorBoard web service is required.
2. Expand the experiment and select the runs to retain. Keep repeated seeds for one method in one group. Archive different methods separately if you want a line for each.
3. An incremental update preserves previously saved runs outside your selection. A snapshot keeps an independent copy of just this selection, useful when freezing a result for publication.
4. Include hyperparameters, available resource samples, configuration or training output as needed. If checkpoints are elsewhere, specify a separate folder. Review file counts and storage before starting.

The default weights option saves a file list only. To keep model files, choose the latest file in each folder, names containing `best` or all weights. A filename match does not validate the model score. Keep every required shard and configuration file for a sharded checkpoint.

Open **Archives** to inspect saved data. Use the row menu to update a local archive when its source changes. Check the name and date before deleting a local copy. Other snapshots and remote logs are preserved. Inspect event files and optional raw logs for private text before sharing them.

## Compare a group of metrics in one view {#analysis}

Use **Analysis → Experiments** to add sources. Click **Map metrics** and name the view, for example *Performance*. **Each row creates one chart. Each column represents one experiment.** Choose the original tag separately in every cell.

![Four charts for three experiments. HAPPO records success as test/success and MAPPO records loss as fit/loss.](shot:exp-matrix)

| Chart | LatentSkills | MAPPO | HAPPO |
|---|---|---|---|
| Success rate | `eval/success_rate` | `eval/success_rate` | `test/success` |
| Policy loss | `train/policy_loss` | `fit/loss` | `train/policy_loss` |
| Episode return | `eval/reward` | `eval/reward` | Excluded from this chart |

Check definitions, units and sampling conditions before mapping tags to the same chart. Excluding one cell leaves the experiment in other charts. Apply the mapping, then check the legend and raw tags in the details table.

![The four charts keep a consistent color for each experiment. Select a different view at the top to change the entire set of charts.](shot:exp-compare)

- Use **Choose runs** to check the seeds included in each group. Summarize by experiment or plot individual runs.
- Use **Step** to see training progress, a numeric hyperparameter to explore its relationship with the result, or another metric to compare paired values from the same run.
- The shared step is the earliest final step among the selected series with data. You can also enter a target. Each run uses the last observation at or before the target, or the mean of up to five recent observations. Out-of-range and missing values appear as `—`.
- Group statistics are calculated after evaluating each run. Sample standard deviation requires at least two valid runs. Enable the difference from a reference to compare against a baseline. Export the per-run CSV for the original tags, target steps and observed steps. LaTeX tables are also available.
- Choose **Save view**, then **New view** to create another metric group. Save a copy to reuse a mapping. Each view keeps its experiments, tags and statistical settings. Removing a view preserves its source data. Desktop supports 12 experiments and 24 charts per view, with up to six charts per page.

## Monitor and replay a training run {#monitor}

Open **Experiments → Training**. Select an experiment by name and source, then pick a run. Each run keeps its own metrics, workers and incidents. Select an archived run to replay saved evidence without SSH.

![Success rate, loss, linked workers, logs and hyperparameters from one example run.](shot:exp-monitor)

### Set up a run

1. Connect to the server and register the event directory in **TensorBoard**. Monitoring reads the event files independently of the TensorBoard web service.
2. Return to **Training**, choose the online entry and open **Configure**. You can read startup logs and watch workers before a scalar arrives.
3. In **Processes**, check the PID and working directory. A single confirmed writer can be linked automatically. When there are several candidates, select the relevant workers yourself. For distributed training, include all workers you want to measure, up to 32. Child processes are counted only if selected.
4. In **Data sources**, browse for a readable remote text log. Choose a JSON, YAML or TOML file to capture supported parameters, or leave that field empty for TensorBoard HParams. Check the original file for complex structures.
5. In **Health rules**, specify thresholds, duration, target tag and notification preferences. Save the profile. When reusing a folder, archive the previous run before starting a new batch.

![Choose a remote log and configuration file. Permission to archive log excerpts is separate.](shot:run-config)

### Read the timeline

| Panel | What the values mean |
|---|---|
| Training metrics | Pick two scalar tags. The timeline uses event times and preserves recorded steps. Click a curve to inspect that time. Choose **Latest** to follow new points |
| Process resources | Sampled every five seconds by default. One CPU core is 100%. Summed RSS can count shared pages twice. Open details for memory on each GPU. Use the server resource page for host totals |
| Training log | Follow a text file, scroll back or pause, then expand to search the buffered text. Records use receipt times. Log lines do not need to be JSON |
| Health checks | Review worker health, sustained limits, stalled steps, missing updates and non-finite values. Inspect parameter versions for values, source and time |

The first read takes up to 200 lines or 256 KiB from the end of the file. Each subsequent read takes up to 64 KiB of appended bytes. The desktop preview holds at most 2,000 lines or 2 MiB. A separator marks replacement or truncation. The reader uses the connected account's permissions. Open binary event files in [TensorBoard](tensorboard.html#dashboard).

### Offline review

To keep text excerpts, enable **Allow archiving read excerpts** in **Configure**, then check **Include excerpts from selected files** in the archive dialog. Log text is excluded by default. Including training output files is a separate option. Check the text and configuration for sensitive information before sharing.

Drag the replay slider or start playback in a saved run. Each stream retains its own clock. Later worker activity or log output can remain visible after the final scalar. Gaps stay empty. An old archive cannot supply observations it never recorded. **Past batches** keeps summaries for eight recent batches, up to 32 entries each. Archive first for a detailed replay.

## Incidents and notifications {#incidents}

Open **Incidents** from the run or select an experiment and run in the timeline. Pick an entry to see the trigger, duration, PIDs, parameter snapshot, trend and any retained logs. The compact layout switches from list to details with a back button.

![An example incident on GPU 4, with the device threshold, parameter version and log context.](shot:run-incidents)

- **Resource limits** require consecutive valid observations. Each GPU threshold compares the selected workers’ memory on that device with its capacity. A high percentage alone cannot establish an out-of-memory failure.
- **Health** distinguishes worker exits, stalled steps, missing metric updates and non-finite values. A gap or SSH outage interrupts confirmation. Recheck the identity if the process changes. Missing samples alone do not establish an exit.
- **Parameter changes** are versioned separately. **Mark reviewed** records a decision. Recovery requires new observations. The experiment monitor never terminates a worker automatically.
- **Notifications** appear in the lower right of the active application. When minimized or in the system tray, enabled alerts use system notifications. Open the notification center to revisit an incident. Archive playback does not issue new alerts.

Use [server policies](processes.html#policies) to manage users and host quotas. For missing metrics, logs or worker data, see [Troubleshooting training](help.html#training).

## Manage local storage {#storage}

Go to **Settings → Preferences → Storage** to see the data root. Choose a separate empty local folder and confirm the move. On the next launch, the app copies and checks the data and retains the original. Verify the new copy before cleaning up the old one. See [sampling and storage](settings.html#sampling) and [log limits](settings.html#logs).

The archive limit defaults to 100 GiB. Reaching the limit pauses new writes and preserves existing archives. Remove unneeded archives, increase the limit or move to a larger disk.

## Use the library on a phone or tablet {#mobile}

Open the dashboard and tap **Training**. Choose the run, then use the gear to set workers, log paths and thresholds. Switch between metrics, resources, logs and health on a phone. Wider screens show panels side by side. Keep the page in the foreground while sampling.

![Training monitor in a landscape tablet viewport with simulated touch input and sample data.](shot:lab-run-tablet)

In the dashboard, archive the loaded data to this device. The offline library on the servers page lets you choose saved experiments across hosts. Phones use compact rows, while landscape tablets show a statistics table. Each device keeps its own data. There is no automatic synchronization with the desktop.

![The landscape tablet library distinguishes live data from archives. Select rows and use the action at the bottom to compare them.](shot:lab-archive-tablet)

A mobile archive keeps bounded scalar history, with optional parameters, recent host samples and weights. Each view supports eight experiments and eight charts. Tap a legend for raw tags and run records. Export CSV, LaTeX or JSON before clearing app data.
