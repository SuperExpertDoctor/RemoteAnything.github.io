Using an Apple device? See [iPhone and iPad](apple.html) for source builds and Live Activities.

## Install and connect {#install}

Save loaded results to this device during training. The [offline library](experiments.html#mobile) on the servers page lets you compare runs from different hosts and pick tags separately for each chart. Open [model evaluation](experiments.html#evaluation) to combine counts, rates and other readings for one run at a time.

[Download the Android debug APK](release:RemoteAnything-Android-debug.apk) · [SHA-256](release:RemoteAnything-Android-debug.apk.sha256)

The Android debug APK requires Android 9 or later. Verify the source and SHA-256 checksum. Different builds may use different signing keys. Back up connection details before upgrading.

**HarmonyOS ARM64**　[Unsigned HAP](release:RemoteAnything-HarmonyOS-arm64-unsigned.hap) · [Unsigned APP (ZIP)](release:RemoteAnything-HarmonyOS-arm64-unsigned-APP.zip) · [DevEco project and both packages](release:Harmony-RemoteAything.zip) · [Checksums](release:SHA256SUMS-mobile.txt)

Targeted at HarmonyOS 5.1 API 18. Extract the archive and open `DevEcoProject` in DevEco Studio. Configure your own application identity and signing credentials, then use debug signing for device tests. Build a release-signed APP and follow the [Huawei upload guide](https://developer.huawei.com/consumer/cn/doc/doccenter-submission/agc-help-release-app-upload-pkg-0000002277983368) before distribution. Neither unsigned package is ready for store submission.

**DevEco Studio 26**　[Project](release:RemoteAnything-HarmonyOS-DevEco26-project.zip) · [Unsigned HAP](release:RemoteAnything-HarmonyOS-DevEco26-arm64-unsigned.hap) · [Unsigned APP](release:RemoteAnything-HarmonyOS-DevEco26-arm64-unsigned-APP.zip) · [Checksums](release:SHA256SUMS-HarmonyOS-DevEco26.txt). This set targets API 26 with compatibility starting at 6.1.0 (API 23).

1. On **Servers (服务器)**, tap **＋**. Enter the host, SSH port and username separately.
2. Choose a password, a private key file or a pasted private key. Include the BEGIN and END lines. Supply a passphrase for an encrypted key. Long-press an input to use the system editing menu.
3. Verify the server fingerprint before signing in. The app saves connection details and host fingerprints. It does not store passwords, private keys or passphrases in profiles. Keep clipboard and keyboard history in mind when pasting sensitive text.

## Verify the host fingerprint {#fingerprint}

Ask the administrator for the SSH host key fingerprint through a trusted channel. If you have access to an independent server console, run the following command there to list the fingerprints of public host keys in the default OpenSSH directory. For custom host key locations or ports, confirm which SSH service is in use. See [OpenSSH host keys](https://man.openbsd.org/sshd#FILES) and [ssh-keygen](https://man.openbsd.org/ssh-keygen.1).

```bash
for key in /etc/ssh/ssh_host_*_key.pub; do
  ssh-keygen -E sha256 -lf "$key"
done
```

Compare the full string beginning with `SHA256:` on your phone. **Trust only an exact match.** Cancel if you cannot verify it. After a server rebuild or key rotation, verify the new fingerprint independently. On Android, long-press the offline server card, tap **Reset host trust (重置主机信任)**, reconnect and check the fingerprint again.

## Multiple servers, alerts and compact windows {#monitor}

Resources refresh about every five seconds. CPU and network rates require two samples. The Linux host needs Python 3 and NVIDIA monitoring requires `nvidia-smi`. Return to the server list to add another host while keeping existing connections open.

The badge next to **Upload** shows whether the SSH session is receiving fresh data. `0 B/s` means no traffic during the interval. A dash means the rate is unavailable. Failures or 15 seconds without a new sample trigger a warning. After returning to the foreground, wait for a fresh sample.

![Android network card with demo data showing online, delayed and disconnected states](shot:android-network)

| Action | Android | HarmonyOS project |
|---|---|---|
| Check GPUs | **GPU 雷达** combines all hosts. Tap a GPU for recent trends | Switch hosts to view GPU load and memory |
| Enable alerts | Open **设置 → 系统通知**. Idle thresholds are adjustable | Open **消息 → 开启系统通知** |
| Use a small window | Tap **小窗** in Resources or Training and allow picture-in-picture | Resize the app on a device that supports freeform windows |

The default idle rule requires at most 5% GPU utilization and 1024 MiB of used GPU memory for two consecutive samples. Android polls in the foreground and picture-in-picture. The phone may suspend background work. Alerts can stop after locking the screen or closing the app. Check the update time and connection status.

## View training logs {#training}

Open the dashboard, select **Training**, then choose a run. Tap the gear to link workers, select a text log and an optional configuration file, and set a confirmation period for thresholds. Worker data and logs remain available while a run is waiting for its first scalar.

Phones switch between metrics, resources, logs and health. A wide tablet can show all four panels. Keep the monitor in the foreground. Backgrounding or disconnecting can interrupt collection. Previewed log text stays in memory unless you choose to archive an excerpt. Each run can retain 240 recent process samples. Offline replay uses saved evidence only.

![Metrics, worker resources, log and settings in simulated touch viewports with example data.](shot:lab-watch)

Open **Training (训练)** and enter the absolute path on the server, such as `/home/train/project/tf-logs`.

- **Built-in charts (内置看板)** read new scalar events about every ten seconds. Open `collect` and then `rollout` to see that branch, select a leaf for a single metric, or tap **上一级** to return to the parent. Android supports comparing runs, dragging to inspect and pinching to zoom. On HarmonyOS, switch metrics within a branch. Statistics cover samples retained in memory.
- **综合看板** links curves, images, text, distributions and audio by run, metric and step. Open the replay or hyperparameter card for details. [Compare views and sample code](tensorboard.html#gallery).
- **TensorBoard 链接** starts TensorBoard on the server. Enter the Conda environment, choose SSH direct or persistent tmux and leave ports empty for automatic allocation. Once ready, open the phone's loopback URL in a browser. Other apps on the device may be able to reach that port.
- Direct mode ends with the session. For tmux, reconnect to the same server, log directory and mode to recover the service. To change modes on mobile, stop the service first and then start it in the new mode.

Under **综合看板 → 文本**, choose automatic detection, a table or the original text. Expand the card to search fields or values. Swipe to see more columns. [Generate two runs for comparison](tensorboard.html#text).

![Compare fields, expand a table and inspect services and writers. Simulated touch screen with sample data](shot:lab-text)

The related-process dialog on the **TensorBoard 链接** page starts off. A single verified match can be reused. When several services match, select one. Inspect event writers and services under **综合看板 → 关联进程**. Ending a tunnel leaves the reused service intact. [What to check before stopping a process](tensorboard.html#related).

If the charts are empty, check directory permissions and event files. If the URL fails, check whether the noninteractive SSH environment can find `tensorboard` or `conda` and whether the remote port is available.

## Review incidents on a phone {#review}

On Android, HarmonyOS or iOS open **More → Process management** (更多 → 进程管理). Filter **任务管理** by managed, external or historical jobs. Tap a job for workers or **启动脚本** to start a script. Each workspace keeps up to 32 job and watch records. Check **进程列表** for PIDs and parent PIDs and **进程监视** for live watches.

![Filters, worker details and incident review with sample data](shot:lab-review)

Open the gear in the process workspace to select writable filesystems, a free-space threshold, a disk count and consecutive samples. See [disk alert examples](settings.html#disk-alerts). Alerts require active workspace samples. Locking the device or backgrounding the app can interrupt sampling.

1. Register up to 24 non-overlapping folders per connection in **成员**. A blank name defaults to the last path component. In the task manager search by member, PID or job to check launch methods and usage.
2. In the gear menu open **采样与存储** to enable local history. Sampling needs a visible workspace and active connection. Choose a 5, 10, 15, 30 or 60 second interval. Summaries use UTC days. Keep up to 340 entries in private app storage for 1, 7, 30 or 90 days. Each sample covers up to 1,000 processes. Summaries prioritize the first 260 by GPU and memory usage. Export as JSON.
3. In **管理规则** add up to 12 rules per connection. Choose one or more conditions, a duration and a cooldown. Open **复核** to check the job, threshold, observed values, duration and timeline. A sampling gap resets the timer.
4. For advice, open the gear and **AI 管理**. Enter a trusted HTTPS URL and API key. Choose automatic detection or enter a model. Test the connection, enable AI and apply the settings. For DeepSeek, try `https://api.deepseek.com` with a model available to your account. Use a [Chat Completions](https://api-docs.deepseek.com/) compatible service. The test requests a short response and can use credits.

Your phone contacts the configured service directly. The key lasts for the current workspace. AI and result pop-ups both start off. Automatic analysis requires both the automation option and permission on the rule. AI can give advice only. The workspace retains up to 50 incidents and 80 actions and discards older history first under storage pressure. Sampling can pause if you leave the workspace or the system suspends the app.

## Terminal and files {#tools}

Use the terminal for line input, arrow keys and Ctrl+C. Full-screen programs may render incompletely.

- Under **更多 → 进程管理**, detect background tools and Python environments, choose a script and decide whether to monitor it. Before releasing a port, verify the PID, account and directory. If an action needs elevated rights, enter a one-time credential in the native prompt or cancel.
- Under **更多 → Git Graph**, enter the working directory. Verify the repository before leaving read-only mode. When switching to the terminal, check its foreground task and the prefilled command before sending it.
- Compact windows prioritize readings and frequent actions. Enlarge the window or rotate the device to read detailed tables or side-by-side charts. System suspension can pause sampling, tunnels and alerts.

![Launching a script, inspecting a port and reviewing Git history in simulated touch layouts](shot:lab-tools)

File transfers require SFTP on the server. On Android, browse a remote folder, tap a file to download it or tap **Upload (上传)** to select a local file. Long-press an entry to use its path for training logs. On HarmonyOS, enter the full remote filename before choosing a direction. Choose a new name if the destination exists. Check for partial files after an interrupted transfer.
