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

Open [Training](#monitor) for curves from one experiment and [Analysis](#analysis) to compare several experiments. The [research tools](research.html#workspace) in each server workspace remain available for environment checks and scheduling.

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

Select an experiment, a run and two training metrics. Drag the step slider or start playback to examine GPU use, memory and other recorded samples from the same interval. Event timestamps align training steps with resource samples. Missing or distant samples leave gaps. Host totals may include other jobs.

![Success rate, policy loss, GPU use and host memory on a shared timeline with example data.](shot:exp-monitor)

After disconnecting, use **Offline board** to read archived event files. When reviewing incidents from the same interval, check the source server and time. Several jobs may have been active.

## Incidents and notifications {#incidents}

Select a server at the top of **Incidents**. If none is available, open **Servers** first. Check whether rules are enabled and whether samples are available. Open an event to inspect the job, conditions, duration and observations. Add a review note or choose an action. Adjust thresholds and durations under [management rules](processes.html#policies).

When enabled, alerts appear at the bottom right of the open desktop window. Minimizing to the taskbar or hiding in the system tray routes them to the operating system. Messages remain available in the notification center. Reading a message leaves the incident open for review.

## Manage local storage {#storage}

Go to **Settings → Preferences → Storage** to see the data root. Choose a separate empty local folder and confirm the move. On the next launch, the app copies and checks the data and retains the original. Verify the new copy before cleaning up the old one. See [sampling and storage](settings.html#sampling) and [log limits](settings.html#logs).

The archive limit defaults to 100 GiB. Reaching the limit pauses new writes and preserves existing archives. Remove unneeded archives, increase the limit or move to a larger disk.

## Use the library on a phone or tablet {#mobile}

In the dashboard, archive the loaded data to this device. The offline library on the servers page lets you choose saved experiments across hosts. Phones use compact rows, while landscape tablets show a statistics table. Each device keeps its own data. There is no automatic synchronization with the desktop.

![The landscape tablet library distinguishes live data from archives. Select rows and use the action at the bottom to compare them.](shot:lab-archive-tablet)

A mobile archive keeps bounded scalar history, with optional parameters, recent host samples and weights. Each view supports eight experiments and eight charts. Tap a legend for raw tags and run records. Export CSV, LaTeX or JSON before clearing app data.
