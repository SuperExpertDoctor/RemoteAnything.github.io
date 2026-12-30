[v1.15.0](https://github.com/SuperExpertDoctor/RemoteAnything/releases/tag/v1.15.0) adds [model evaluation](experiments.html#evaluation). Group metrics by checkpoint and trace a success rate back to the tasks completed, reached and ordered. [Get the example CSV](../assets/model-evaluation.csv). Use [metric statistics](experiments.html#statistics) to compare experiments. Press **F1** for desktop help.

## Choose a download {#download}

For a first run, extract the portable archive into a writable folder and keep `_runtime` beside the executable. Double-click `RemoteAnything.exe` on Windows or run `./RemoteAnything` from the extracted directory on Linux.

[Windows x64 · ZIP](release:RemoteAnything-Portable-x64.zip) [Linux x64 · tar.gz](release:RemoteAnything-Portable-x64.tar.gz)

Prefer a Windows installer, DEB or AppImage? See [installation options](install.html).

On a phone or tablet? See [Android & HarmonyOS](mobile.html) or [build the iPhone and iPad app](apple.html#build).

## Connect your first server {#connect}

Have your Linux server's SSH details ready. Replace the example account and address with your own.

1. In **Connect to server**, enter `192.0.2.10` for the address, `train` for the username and `22` for the SSH port. The name is optional.
2. Select a password, private key file or pasted key. Click **Connect to server** and choose whether to save the profile. Verify the host fingerprint with the administrator on first use.
3. When the status turns **Online**, click the address or the server tab. In **Resources**, wait for the first CPU and memory samples.

![Saved servers on the left and SSH fields on the right. All examples use demonstration data.](shot:login)

> **The switch controls the connection.** Clicking a green switch disconnects the server. To enter the workspace, click its address instead.

## Explore remote code history {#git}

Once connected, select **[Git Graph](git-graph.html)** in the sidebar. Click **Browse**, select a project folder and click **OK**, then **Open repository**. You can also type a remote path such as `/home/train/projects/GeoOPSD`.

Choose a commit and file to inspect a line diff. Git Graph starts in read-only mode. To change the working copy, verify the host and directory before you [allow changes](git-graph.html#write).

## Open training charts {#experiment}

1. On the server tab open **TensorBoard → Add log directory**. Enter a remote log path such as `/home/train/projects/GeoOPSD/tf-logs`.
2. Choose a Conda environment and [SSH direct or persistent tmux](tensorboard.html#mode). Click **Scan and preview**, save the task and select **Start** under **Instances**.
3. When the status reads **Running**, open the dashboard and [select a branch of the metric tree](tensorboard.html#filters). Choose **Open TensorBoard** for the full set of plugins. To try it without your own logs, [run the example](tensorboard.html#logging).

If the service is already running, [forward the existing instance](tensorboard.html#forward). If charts are empty, [check the event files](help.html#events).

## Record experiments and schedule training {#research}

For cross-server comparisons, open **Experiments**, select rows and [analyze them](experiments.html#analysis). Saved experiments also work offline.

Open the experiment library for saved snapshots. Use **Research tools** to [compare Conda environments](research.html#conda) or inspect weights. In **Process management**, check the GPU requirements in the [training queue](research.html#queue) before enabling it. Scheduling continues when you leave the page.

## Finish a session {#finish}

Click **×** on the main window and choose **Minimize to system tray** to keep monitoring. To stop the app, choose **Quit** from the tray menu. Closing a server tab only hides that workspace.
