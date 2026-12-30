![iPhone Simulator with demo data. Resource monitoring, training charts and dark mode](shot:apple-iphone)

## Download and run {#build}

Save loaded results to this device during training. The [offline library](experiments.html#mobile) on the servers page lets you compare runs from different hosts and pick tags separately for each chart. Open [model evaluation](experiments.html#evaluation) to combine counts, rates and other readings for one run at a time.

Requires **iOS 17 or iPadOS 17 or later**. [Verify the SHA-256 checksum](release:SHA256SUMS-mobile.txt) after downloading.

| Device | Download | How to use it |
|---|---|---|
| iPhone or iPad simulator on a Mac | [Universal simulator ZIP](release:RemoteAnything-iOS-Simulator-universal.zip) | Works on Apple silicon and Intel Macs. Extract `RemoteAnything.app` from the ZIP. |
| Physical iPhone or iPad | [Unsigned ARM64 IPA](release:RemoteAnything-iOS-arm64-unsigned.ipa) | Sign both the app and the Monitor extension before installing. |

**Try the simulator.** Start one simulator in Xcode, then open a terminal in the directory containing the extracted `RemoteAnything.app`. Run these commands to explore the demo without SSH credentials.

```bash
xcrun simctl install booted RemoteAnything.app
xcrun simctl launch booted io.remoteanything.mobile.ios -demo
```

## Read one checkpoint across the report {#evaluation}

From the servers screen, open the **offline library → Model evaluation** and select the shopping example. At **Step 3**, 18 of 100 tasks succeeded. Tap **Step 7** to see 21 successes. Every group follows the selection, while the best validation marker stays at Step 5.

- **iPhone** opens the selected step as a list of readings. Tap a value to inspect its inputs, or choose Trends to see the metric at other steps.
- **iPad** shows both tables together. Switch the denominator from tasks that reached the target to tasks that placed an order. The conditional rate changes from 21 / 46 to 21 / 35. Overall success stays at 21 / 100.

![Shopping demo on the iPhone and iPad simulators, both showing Step 7. The phone shows the selected step and the tablet shows all checkpoints.](shot:apple-evaluation)

## Build from source {#source}

For device testing, download the [full project](https://github.com/SuperExpertDoctor/RemoteAnything/tree/v1.15.0) and configure signing in Xcode.

1. Install Xcode 16 or later, CMake and XcodeGen. Keep the repository layout intact. The app uses shared sampling code and a TensorBoard event reader from adjacent directories.
2. From the repository root, run these commands. The preparation script downloads and verifies native SSH dependencies and builds a library for devices and simulators.

```bash
cd src/mobile/ios
bash Native/prepare.sh
xcodegen generate
open RemoteAnything.xcodeproj
```

3. Select the **RemoteAnything** scheme and an iPhone or iPad simulator in Xcode. To try sample data without SSH credentials, add `-demo` under **Edit Scheme → Run → Arguments** and run the app. Disable this argument and relaunch before connecting to your server.
4. To run on a physical device, assign **RemoteAnything** and **Monitor** to the same development team and set a unique `APP_ID` in the project. The app uses that identifier and the extension adds `.monitor`. Run `xcodegen generate` again after editing `project.yml`.

You can also launch the app and tap **查看演示数据** on the server list. Demo sessions use local samples. They do not run commands on a server or transfer files. In the demo you can use **标量曲线** (scalar charts). The rich dashboard, process management and Git workspace need a live SSH session, so the demo hides those entries. Return to the server list and connect to try them.

## Add an SSH server {#connect}

1. Under **Servers (服务器)**, tap **添加 SSH 服务器** and enter the host, username and SSH port. Leave the name empty to use a combination of those fields.
2. Choose a password, a private key file or a pasted private key. Supply the passphrase for an encrypted key. Allow local network access when connecting to a server on your LAN.
3. To save credentials, enable **在本机钥匙串中保存凭据**. Unlock them with Face ID, Touch ID or the device passcode when prompted. Saved credentials are tied to the original host, port, account and fingerprint.
4. Tap **连接服务器** and [verify the SSH fingerprint](mobile.html#fingerprint). Tap **确认并连接** only for an exact match. If the key has changed, check with your server administrator before proceeding.

Keep up to six SSH sessions open. Tap the server name at the top to switch hosts. If the **打开服务器** action appears in Shortcuts, use it to reopen an active workspace. Offline hosts still require manual login. Shortcuts integration has yet to be tested on a physical device. Use the server list if the action is missing.

## Monitor GPUs and host resources {#resources}

Under **Resources (资源)**, select a GPU by index to view utilization and memory use. The total includes busy GPUs. The idle count depends on utilization and memory thresholds. CPU and network rates require two valid samples. If readings are missing, check the [server requirements](install.html#server).

The **badge above Upload** reports the SSH connection to the host. Green means a sample arrived. A failed sample or 15 seconds without an update brings up a warning. Rates show `—` until fresh readings arrive. The time in milliseconds includes execution of the remote sampling command.

Tap **空闲** to adjust alerts. The default rule requires at most 5% utilization and 1024 MiB of used GPU memory for two consecutive samples. Open **更多 → GPU 资源雷达** to filter GPUs on the current server by model, free memory or idle status.

## Compare training runs {#training}

After connecting over SSH, tap **综合看板** above the scalar charts to link metric types by step and explore replay or hyperparameters. Swipe the type bar on a narrow screen or expand the window on iPad. [Compare the views and try sample code](tensorboard.html#gallery).

In **Training (训练看板)**, tap **添加日志目录** and enter a remote path such as `/home/train/project/tf-logs`. Enable **包含子目录** to include nested runs. Tap **开始同步**.

- **Scalar charts (标量曲线)** read event files directly. Choose up to five runs. Open `collect` and then `rollout` to see the metrics in one branch. Select a leaf to focus on one tag, or tap **上一级** to move up a level. Drag on a chart to inspect the sample nearest to a step.
- **Dashboard settings (看板设置)** lets you overlay raw values and adjust exponential smoothing. Tap **原始记录** to check extrema. Each connection keeps up to 128 series and 80,000 points. Statistics cover only the retained samples. After a memory warning each session trims its history to at most 16,000 training points and 60 resource snapshots. A maximum of two sessions can read and decode training logs at once.

Tap the pencil below a chart to freeze the current view. Mark up the image with a finger or Apple Pencil, then tap **导出图片** to open the system share sheet. Markup leaves the original event logs intact.

Scroll through metrics on iPhone. On a sufficiently wide iPad, use the sidebar to switch tools and compare charts side by side. A group with a single metric uses the full row.

![Training dashboard in iPad Simulator with demo data](shot:apple-ipad)

Under **综合看板 → 文本**, pick the same tag for several runs to compare their settings. Expand the card to search by field or value. Swipe wide tables horizontally. [Try a text example](tensorboard.html#text).

## Open TensorBoard in the browser {#link}

1. Select **TensorBoard 链接** and choose SSH direct or persistent tmux. Specify the Conda environment or leave it empty to use `tensorboard` from the SSH session.
2. Specify the remote and local ports, or leave them blank for automatic selection. Tap **启动并转发**, wait for the loopback URL and tap **在浏览器中打开**.
3. The [related-process dialog](tensorboard.html#related) starts off. Use **综合看板 → 关联进程** for a manual check. Ending a tunnel to an existing external service keeps that service running.
4. Keep the app active while browsing. Direct mode ends with the session. Reconnect to the same directory to recover a tmux service after a disconnect. Other apps may reach the local port. Tap **停止转发** before changing modes or to stop the service.

## Lock Screen and Dynamic Island {#activity}

![Design illustration of the Dynamic Island and the Lock Screen card. Appearance varies by device and OS.](shot:apple-lock)

Allow Live Activities, then tap the pin on a GPU card. For a training metric, tap its pin and select one run. You can follow one reading at a time. The Lock Screen card includes a metric, a trend and the last update time. Devices with Dynamic Island can show a compact reading.

**Check the timestamp first.** The client samples over SSH in the foreground. After 35 seconds without an update the card marks the last reading as stale. When the app is in the background, updates can pause and the last reading may remain visible even after connectivity changes. Reopen the app to check the connection and recent samples. Server names and metrics may be visible on the Lock Screen. Choose a non-sensitive name if needed.

To remove the card, open **More (更多)** and tap **结束锁屏实时活动**.

## Terminal and files {#files}

Use the terminal to inspect logs or enter commands. Quick commands run immediately. Control keys include Esc, Tab, Ctrl+C and arrow keys. Before leaving the device, check that long-running work can continue independently of this terminal session.

Under **Remote files (远程文件)**, tap a file to download it or use the upload button to choose a file from the system picker. Long-press a log directory or open its menu and choose **用于训练看板** to use its path in Training. The server must support SFTP. Check for incomplete files before retrying an interrupted transfer.

Opening a document from Files in RemoteAnything prompts you to confirm the server and upload path. Uploads stop when a file with the same name already exists.

## More tools and notifications {#tools}

After connecting to a real SSH server, open **More → Process management** for jobs, members, history, rules and incident review. The `-demo` workspace provides example inspectors only. iPhone and iPad use the HTTPS endpoint you configure. See [review and API setup](mobile.html#review).

- In **更多 → 进程管理**, launch or watch scripts, check a PID, stop a process and inspect ports. **Git Graph** opens read-only. Allow changes to edit the working tree. See the [mobile layout](mobile.html#tools).
- Tap the bell to open **通知中心**. Open a message to mark it read or choose **全部已读**. This list keeps up to 80 messages from the current session. To receive system notifications, enable **允许系统通知** under **更多** and grant permission. While background sampling is paused, the client has no new readings to trigger idle alerts.

![iPhone Simulator with demo data. SSH terminal, remote files and notifications](shot:apple-tools)
