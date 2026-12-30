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

## Model evaluation {#evaluation}

Open **Experiments → Evaluation** and select one experiment and one run. A report puts the measurements for one checkpoint on the same row. For a single time series, use [TensorBoard](tensorboard.html). For a comparison across runs, open [Analysis](#analysis).

![The shopping example at step 7. Both task performance and purchase decisions highlight the same checkpoint. The source label for best validation stays at step 5.](shot:exp-evaluation)

### Read a checkpoint

Choose **Example data · Shopping tasks**. This synthetic run stays outside your experiment library. At step 7, 46 of 100 tasks reached the target, 35 placed an order and 21 succeeded.

| Question | Counts | Step 7 |
| --- | --- | --- |
| What share of all tasks succeeded? | 21 / 100 | 21.00% |
| What share succeeded after reaching the target? | 21 / 46 | 45.65% |
| What share succeeded after placing an order? | 21 / 35 | 60.00% |

Switch the condition in **Success breakdown** from qualified arrival to orders. The overall rate stays at 21% while the conditional rate changes. Click a value for the raw tags, counts and trend. Select step 5 to see that more tasks reached the target at step 7, yet the number of successes fell from 24 to 21. These observations alone do not establish the cause.

### Assemble a report

1. Open **Model evaluation** from a library row or select a source on the evaluation page. The live source contains points retained by the dashboard. To work with the full archived records, [create an archive](#archives) and select the archived run.
2. Choose **Arrange metrics** and **Add group** to separate task outcomes, purchase decisions and other topics. Search for tags and check them to preview the table. Drag columns or use the arrows to reorder them. Double-click to edit the title. Each group can switch between table and trend views.
3. Choose **New ratio** to display counts, percentages or both. Check that the numerator is a subset of the denominator for the same cohort. Equal totals alone cannot establish membership.
4. In **Summary**, pin up to three readings. For a success breakdown, choose **Add path** and select a total, an intermediate count and a final success count. For example, use `task/total`, `task/reach` and `task/success`. Add another path to examine a different condition.
5. Choose **Apply to report**. All groups follow the selected step. For longer runs, enter an existing step, use the arrows or return to the latest checkpoint. Open **… → Step range** next to the data source to limit the interval, then choose **All checkpoints** to restore the full range.

![Search the original tags on the left. Arrange columns on the right and inspect the live preview below.](shot:exp-arrange)

### Data, templates and export

[Example CSV](../assets/model-evaluation.csv) · [Sample PDF](../assets/model-evaluation.pdf) · [Excel report](../assets/model-evaluation.xlsx)

Open **Import → Import evaluation logs** for a UTF-8 file, or copy headers and rows from Excel and choose **Paste table**. Use `Step` followed by numeric tags in wide tables. Use `run_id,tag,step,value` for long tables. Optional fields `model`, `run_id` and `eval_set` isolate different models, runs and datasets. Add `step_label` to identify a baseline or a validation checkpoint. The app never assumes the last step is best. JSON records and JSONL can also contain nested numbers under `metrics`.

```csv
Step,step_label,model,run_id,eval_set,task/total,task/reach,task/success
5,Best validation,Shopping,demo,validation,100,38,24
7,,Shopping,demo,validation,100,46,21
```

- Readings align at the exact step within one run. A dash indicates missing data or a zero denominator. Resolve duplicate observations before importing and keep raw values and percentages in separate columns.
- **Templates → Save layout as template** keeps field names, formulas and layout. Choose a run with the required tags to reuse it. The initial layout groups tags by prefix. Additional fields are available in the editor. A report supports up to 16 groups and 12 columns per group.
- Desktop exports include CSV, Excel and PDF. The Definitions worksheet lists group, title, raw tag, denominator and format. PDF supports up to 400 checkpoints. Imports are limited to 16 MiB and 400,000 scalar readings.
- On phones and tablets open **实验库 → 模型评估**. Use the current dashboard snapshot, a saved archive or pasted values. Small screens open on the current step and wide windows default to a table. Choose the view separately for each group. Pasted data is released when you leave the page. Each CSV or PDF export is limited to 1 MiB.

![Touch simulation on a tablet. Both metric groups highlight the selected step from the same synthetic run.](shot:lab-evaluation-tablet)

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

## Custom statistics tables {#statistics}

Open **Experiments → Statistics** to compare tasks, models and hyperparameters. Each populated result comes from one scalar tag in one run. Click any result to inspect the source curve.

**Reproduce the example**　[Download the sample bundle](../assets/statistics-example.zip) and extract it. Choose **… → Open layout**, select `statistics.json`, then locate `statistics.csv` when prompted. You can also import the CSV first. Compare your results with the included `statistics.xlsx` and `statistics.pdf`. The data is synthetic and works offline.

![Eight tasks, three models and two learning rates form 48 cells. One has no matching curve. Shading marks the best mean in each row](shot:exp-statistics)

### Build a table from your own experiments

1. Select local TensorBoard archives in the library and click **Statistics**, or pick experiments from this page. Archive any live directories first. Archives can come from different servers.
2. Drag fields or click a field to choose its position, order and values. Use **Edit run fields** to annotate several runs with missing task names or hyperparameters. The layout stores your labels and leaves the original events untouched.
3. Select one or more tags. In **Curve statistics**, set the label, statistics, window, scaling, decimals and preferred direction. Map tags separately when experiments use different names for the same measurement. Check definitions and units before comparing. Use **Copy range** for an early and a late window of the same tag.
4. Choose **Save layout**. Use **…** to export a reusable JSON file. Layouts reference the data and do not embed samples. When reopening a layout based on an external file, supply the original bytes. Reordering its rows or converting its line endings changes the checksum.

| Placement | Example | Effect |
| --- | --- | --- |
| Rows | Benchmark → Env → Task | Distinguish tasks that share names across environments |
| Columns | Model → Learning rate | Nest configurations under their model |
| Layers | Seed = 17 | Hold one value fixed and switch seeds without rebuilding the layout |
| Filters | Auxiliary loss enabled | Pick several values per field. All fields must match |

### Check a number against its curve

Click **89.60** in the upper left. Atlas run `R001` used MAPPO on SMAC / Terran / 3m at learning rate 1e-4. The winning fraction `eval/win_rate` is displayed as a percentage. The inclusive Step window from 120000 to 200000 contains 88.417, 91.048, 88.857, 90.589 and 89.085.

![The run, sampling window, calculation and individual observations behind a result. Five of ten points contribute in this example](shot:exp-statistics-trace)

- The mean is 447.996 ÷ 5 = **89.5992%**. Sample variance is 5.2915848 ÷ 4 = **1.3228962 squared percentage points**. The table displays 89.60 and 1.32. Scaling a fraction by 100 multiplies its variance by 100².
- Choose all valid points, the last N valid points or an inclusive Step interval. Each point carries equal weight. Sample variance and sample standard deviation require two or more points. Population variance divides by N. Other choices include median, minimum, maximum, first, last, change and valid count.
- Variance measures **fluctuation along one curve**. If several seeds or repeated jobs occupy the same cell, pick a run or move the seed or run ID to a row, column or layer. To compare variability across seeds, compute a result for each run first.
- Inspect missing tags, empty windows and insufficient sample counts by clicking the cell. Numeric exports leave unavailable values blank and retain true zeros. Desktop statistics read all valid archived samples in range even when the preview chart reduces the number of points drawn.

### Import and export

Use one observation per row in a UTF-8 CSV or TSV file with `run_id`, `tag`, `step` and `value`. Add `source`, `archive_id` and any non-sensitive dimensions. Keep dimensions constant within each run of a given source. Each Step must be an integer and unique within its curve. Split restarts that reset Step into distinct runs. The desktop import limit is 24 MiB and 250,000 rows.

```csv
run_id,source,benchmark,env,task,model,lr,seed,tag,step,value
R001,Atlas,SMAC,Terran,3m,MAPPO,1e-4,17,eval/win_rate,120000,0.88417
R001,Atlas,SMAC,Terran,3m,MAPPO,1e-4,17,eval/win_rate,140000,0.91048
```

The Excel workbook includes a grouped **Statistics** sheet, a **Numeric matrix** for calculations and **Statistics details** with source IDs, tags, windows, candidate counts and valid sample counts. Choose **Raw curves CSV** separately to export individual samples. Reusing a curve in several intervals exports that curve once. Use the PDF option to print a paper table.

**Phones and tablets**　Open **指标统计** from the local library and choose **字段布局** to edit the field arrangement. Tap cells to inspect them. Mobile clients save layouts and offer three CSV exports, each limited to 1 MiB. They use the history held on the device and flag partial data. Compare effective Step ranges and sample counts when archives differ.

![Tablet layout with field controls and sources on the left and a scrollable matrix on the right. A separate sample dataset is shown in touch emulation](shot:lab-statistics-tablet)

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
