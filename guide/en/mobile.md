Using an Apple device? See [iPhone and iPad](apple.html) for source builds and Live Activities.

## Install and connect {#install}

[Download the Android debug APK](release:RemoteAnything-Android-debug.apk) · [SHA-256](release:RemoteAnything-Android-debug.apk.sha256)

The Android debug APK requires Android 9 or later. Verify the source and SHA-256 checksum. Different builds may use different signing keys. Back up connection details before upgrading.

[Download the unsigned HarmonyOS ARM64 HAP](release:RemoteAnything-HarmonyOS-arm64-unsigned.hap) · [Checksums](release:SHA256SUMS-mobile.txt) · [Build instructions](https://github.com/SuperExpertDoctor/RemoteAnything/blob/main/src/mobile/README.md#构建-harmonyos)

The package targets HarmonyOS 5.1 API 18. Sign it with a developer certificate and device profile before installation. Physical device verification is pending. The mobile interface uses Chinese labels.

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

Open **Training (训练)** and enter the absolute path on the server, such as `/home/train/project/tf-logs`.

- **Built-in charts (内置看板)** read new scalar events about every ten seconds. Open `collect` and then `rollout` to see that branch, select a leaf for a single metric, or tap **上一级** to return to the parent. Android supports comparing runs, dragging to inspect and pinching to zoom. On HarmonyOS, switch metrics within a branch. Statistics cover samples retained in memory.
- **TensorBoard link (TensorBoard 链接)** starts TensorBoard on the server, optionally in a named Conda environment. SSH forwards it to a phone-local URL such as `http://127.0.0.1:16006/`. Wait for startup, then open it in the browser. Android offers custom ports. HarmonyOS uses remote port 6006. Keep SSH connected and tap **Stop (停止)** when finished. Other apps on the phone may also be able to reach the local port.

If the charts are empty, check directory permissions and event files. If the URL fails, check whether the noninteractive SSH environment can find `tensorboard` or `conda` and whether the remote port is available.

## Terminal and files {#tools}

The terminal supports line input, arrow keys and Ctrl+C. Full-screen terminal programs may render incorrectly. Android also offers process, port, Conda environment and read-only Git history views under **More (更多)**.

File transfers require SFTP on the server. On Android, browse a remote folder, tap a file to download it or tap **Upload (上传)** to select a local file. Long-press an entry to use its path for training logs. On HarmonyOS, enter the full remote filename before choosing a direction. Choose a new name if the destination exists. Check for partial files after an interrupted transfer.
