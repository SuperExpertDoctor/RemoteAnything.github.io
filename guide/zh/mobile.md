使用苹果设备？[前往 iPhone 与 iPad 指南](apple.html)，了解如何从源码构建客户端和使用实时活动。

## 安装与连接 {#install}

[下载 Android 调试 APK](release:RemoteAnything-Android-debug.apk) · [SHA-256](release:RemoteAnything-Android-debug.apk.sha256)

Android 调试版支持 Android 9 及以上版本。请先核对来源与 SHA-256。不同构建的调试签名可能不同，更新前请备份连接资料。

[下载鸿蒙 ARM64 未签名 HAP](release:RemoteAnything-HarmonyOS-arm64-unsigned.hap) · [校验值](release:SHA256SUMS-mobile.txt) · [构建说明](https://github.com/SuperExpertDoctor/RemoteAnything/blob/main/src/mobile/README.md#构建-harmonyos)

HAP 以 HarmonyOS 5.1 API 18 为目标，安装前需用自己的开发者证书和设备配置签名。真机兼容性仍需验证。

1. 在 **服务器** 页点 **＋**，分别填写主机地址、端口和用户名。
2. 选择密码、密钥文件或粘贴密钥。选择本机私钥，保留完整的 BEGIN 和 END 行。加密私钥还需要填写口令。长按输入框可使用系统编辑菜单。
3. 核对服务器指纹后登录。手机保存连接资料和主机指纹。密码、私钥与口令不会写入应用存档。使用粘贴功能时，留意系统剪贴板和输入法的历史记录。

## 首次核对主机指纹 {#fingerprint}

请管理员通过可信渠道提供服务器 SSH 主机公钥的 SHA256 指纹。能访问独立管理控制台时，可在控制台运行以下命令，查看 OpenSSH 默认位置的主机公钥指纹。命令只读取公钥。自定义密钥位置或端口时，请确认对应的 SSH 服务。参见 [OpenSSH 主机密钥](https://man.openbsd.org/sshd#FILES)和 [ssh-keygen](https://man.openbsd.org/ssh-keygen.1)。

```bash
for key in /etc/ssh/ssh_host_*_key.pub; do
  ssh-keygen -E sha256 -lf "$key"
done
```

逐字核对手机弹窗中以 `SHA256:` 开头的完整字符串。**只有完全一致才点信任**。如果不匹配或无法核实，请取消。主机重装或管理员轮换密钥后，先独立确认新指纹。Android 可长按离线服务器卡片，选择 **重置主机信任**，再连接并核对。

## 多台服务器、提醒与小窗 {#monitor}

资源页约每 5 秒从远程 Linux 采集一次数据，CPU 和网络速率需等待两个样本。服务器需要 Python 3，NVIDIA 显卡监测还需要 `nvidia-smi`。返回服务器页添加下一台即可保留已有连接。

**上传速度旁的状态** 表示当前 SSH 会话能否取得新数据。`0 B/s` 表示本次没有流量。`—` 表示暂时无法计算速率。采样失败或 15 秒没有新样本时会显示 **采样异常** 或 **采样延迟**。切回前台后，等新样本到达再判断网速。

![Android 网络速率卡片的在线、采样延迟与断开状态，使用演示数据](shot:android-network)

| 操作 | Android | HarmonyOS 工程 |
|---|---|---|
| 查看 GPU | **GPU 雷达** 汇总多台主机，点单卡查看近期曲线 | 切换主机查看显卡和显存 |
| 接收提醒 | **设置 → 系统通知**，可调空闲阈值 | **消息 → 开启系统通知** |
| 保留小窗 | 在资源或训练页点 **小窗**，允许画中画 | 在支持自由窗口的设备上缩窄应用，自动显示精简视图 |

默认空闲条件为 GPU 利用率不超过 5%，已用显存不超过 1024 MiB。连续两次都满足才提醒。Android 在前台和画中画期间轮询。手机系统可能暂停后台进程，锁屏或退出后不保证持续告警。请核对小窗里的更新时间和断线提示。

## 查看训练日志 {#training}

进入 **训练**，填写服务器上的绝对路径，例如 `/home/train/project/tf-logs`。

- **内置看板** 每约 10 秒读取一次新增标量。按 `collect → rollout` 逐级查看指标，点叶子只看一项，点 **上一级** 返回。Android 支持多实验叠加、滑动读数和双指缩放。鸿蒙端可在分支内切换指标。统计仅覆盖内存保留的记录。
- **TensorBoard 链接** 启动服务器上的原版服务，可指定 Conda 环境名。应用通过 SSH 生成手机本地的 `http://127.0.0.1:端口/` 链接。等待服务启动后在浏览器打开。Android 可选端口，鸿蒙端使用远程 6006。保持 SSH 连接，用完点 **停止**。本机其他应用也可能访问这个端口。

没有曲线时先查远程日志目录权限及事件文件。链接打不开时，检查非交互 SSH 环境能否找到 `tensorboard` 或 `conda`，再核对端口是否冲突。

## 终端与文件 {#tools}

终端支持逐行命令、方向键和 Ctrl+C，适合查看日志、运行短命令。全屏终端程序的显示可能不完整。Android 的 **更多** 提供进程、端口、Conda 环境和只读 Git 提交图。

SFTP 需要服务器启用文件传输子系统。Android 可浏览远端目录，点文件下载，点 **上传** 选择本机文件，长按远端条目可将路径用于训练看板。鸿蒙端填写完整远程文件名后再选择方向。上传遇到重名文件请更换目标名称，中断后检查是否有未完成的文件。
