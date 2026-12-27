## Read the GPU process table {#gpu}

Filter **Process monitor** by PID or name. Refreshing the sample preserves the search and any rule being typed. Each PID appears once per server, even when it uses multiple GPUs.

| PID | Name | GPU IDs | VRAM (MiB) | RSS (MiB) |
|---|---|---|---|---|
| 4491 | python | 1/2 | 444 / 462 | 3872 |

PID 4491 uses 444 MiB on GPU 1 and 462 MiB on GPU 2. The last column shows resident system memory (RSS). A dash indicates unavailable data. The table lists processes reported by the NVIDIA driver. Find CPU-only processes under **Task manager → Process control**.

## Watch a training job {#watch}

1. Double-click a row or select it and click **Watch PID**. You can also add a rule by process name, script name, PID or working directory. A directory rule includes subdirectories.
2. Select a rule in the table and choose a time range at the top right. The charts stay empty until you add a rule. The first sample produces a single point.
3. The left chart sums VRAM across GPUs for each process. The right chart tracks RSS. A flat line can mean stable allocations. Check the latest sample time, CPU and I/O activity to see whether work is progressing.

![Multiple watch rules and the selected process history](shot:process)

Rules track processes owned by the SSH user. After the first match, PID and start time identify the original process. The client writes an exit to the server’s [session log](settings.html#logs) after two complete samples confirm it. Low activity, changing directory or a lost connection alone cannot establish an exit. Exits during a disconnect may go undetected.

Each server supports 16 rules and up to 64 history series. Narrow a rule that matches over 256 processes. Removing a rule leaves the training job running.

## Inspect or free a port {#ports}

Open **Task manager → Ports**. Enter remote and local TCP ports in the table. Only port numbers are editable. Click **Check ports** at the bottom right to populate PID, name and working directory. Permissions can limit visibility. Double-click a valid directory to open it in file transfer.

![Port checks show remote and local listeners separately](shot:ports)

> **Freeing a port can terminate a process.** Check the machine, PID and directory first. For a TensorBoard conflict, try [changing the mapping](tensorboard.html#ports). Stop a managed instance from its own task card.

## Manage remote processes {#end}

Refresh the process list under **Task manager → Process control**. Filter your remote account’s processes by PID, name or directory. Select a row to add a watch. If you need to stop a job, save a checkpoint, request termination and review the confirmation. Force termination only if normal shutdown fails and you can accept data loss.
