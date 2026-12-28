使用苹果设备？[前往 iPhone 与 iPad 指南](apple.html)，了解如何从源码构建客户端和使用实时活动。

## 安装与连接 {#install}

[下载 Android 调试 APK](release:RemoteAnything-Android-debug.apk) · [SHA-256](release:RemoteAnything-Android-debug.apk.sha256)

Android 调试版支持 Android 9 及以上版本。请先核对来源与 SHA-256。不同构建的调试签名可能不同，更新前请备份连接资料。

**HarmonyOS ARM64**　[未签名 HAP](release:RemoteAnything-HarmonyOS-arm64-unsigned.hap) · [未签名 APP（ZIP）](release:RemoteAnything-HarmonyOS-arm64-unsigned-APP.zip) · [DevEco 可签名工程与双包](release:Harmony-RemoteAything.zip) · [校验值](release:SHA256SUMS-mobile.txt)

面向 HarmonyOS 5.1 API 18。解压工程包，在 DevEco Studio 打开 `DevEcoProject`。按自己的应用标识和开发者账号配置签名，先用调试签名验证真机。发行前重新构建发布签名 APP，并按[华为上传软件包指南](https://developer.huawei.com/consumer/cn/doc/doccenter-submission/agc-help-release-app-upload-pkg-0000002277983368)核对。此处下载的两个包均未签名，不能直接上架。

**DevEco Studio 26**　[可签名工程](release:RemoteAnything-HarmonyOS-DevEco26-project.zip) · [未签名 HAP](release:RemoteAnything-HarmonyOS-DevEco26-arm64-unsigned.hap) · [未签名 APP](release:RemoteAnything-HarmonyOS-DevEco26-arm64-unsigned-APP.zip) · [校验值](release:SHA256SUMS-HarmonyOS-DevEco26.txt)。这一组使用 API 26 编译，兼容版本从 6.1.0（API 23）起。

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
- **综合看板** 在同一目录下按实验、指标树和 Step 联动曲线、图像、文本、分布与音频，点回放或超参数卡查看细节。[查看图示与样例代码](tensorboard.html#gallery)。
- **TensorBoard 链接** 启动服务器上的原版服务。填写 Conda 环境，选择 **SSH 直连** 或 **tmux 常驻**。远端和本机端口可留空。启动成功后在浏览器打开手机上的 `http://127.0.0.1:端口/`。本机的其他应用也可能访问这个端口。
- 直连随会话结束。tmux 断线后保留服务，重新连接同一服务器、目录与模式即可尝试恢复。手机上要换模式，先点 **停止**，再切换并启动。

没有曲线时先查远程日志目录权限及事件文件。链接打不开时，检查非交互 SSH 环境能否找到 `tensorboard` 或 `conda`，再核对端口是否冲突。

## 在手机上复核异常 {#review}

在 Android、HarmonyOS 或 iOS 中打开 **更多 → 进程管理**。手机横滑顶部标签，可在概览、进程、监视、启动、端口、成员、历史、复核和记录之间切换。平板横屏可以并排查看列表与证据。

![手机工作区的演示数据。概览、待复核事件与选中事件的内存趋势和分析](shot:lab-review)

1. 在 **成员** 登记项目目录。每个连接最多 24 个目录，不能相互包含。成员名留空时取最后一级文件夹名。回到 **概览**，按使用者、PID 或任务搜索，查看启动方式和资源。
2. 点齿轮进入 **采样与存储**，按需开启本机历史摘要。工作区可见、服务器连接有效时才会采样。可选 5、10、15、30 或 60 秒采样。按 UTC 日汇总，最多 340 条、最长 30 天。单次读取最多 1,000 个进程，摘要优先记录 GPU 和内存占用靠前的 260 个进程。可以导出 JSON。
3. 在 **管理规则** 为每个连接添加最多 12 条规则，设置一个或多个条件、持续时间和冷却时间。点 **复核** 查看异常。确认是哪个任务后，检查命中的阈值、实测值、持续时间和处理过程。采样中断会重新计时。
4. 要获取建议，打开 **齿轮 → AI 管理**。填写可信的 HTTPS 地址、模型名和 API Key，点 **测试连接** 后应用设置。以 DeepSeek 为例，可填写 `https://api.deepseek.com` 和账号可用的模型名。服务需兼容 [Chat Completions](https://api-docs.deepseek.com/zh-cn/)。测试会请求简短回复，可能产生费用。

手机直接调用所填服务，密钥只在本次工作区使用。仅开启 AI 不会自动分析所有异常，自动分析与规则授权需要单独打开。AI 仅给出建议，不能操作远端进程。设备中最多保留 50 条异常和 80 条操作，空间不足时优先移除较早的历史摘要。退出工作区或系统暂停应用时，不能保证持续采样。

## 终端与文件 {#tools}

终端支持逐行命令、方向键和 Ctrl+C，适合查看日志、运行短命令。全屏终端程序的显示可能不完整。

- 在 **更多 → 进程管理** 检测后台工具和 Python 环境，选脚本并决定是否自动监视。要释放端口，先查出对应的进程，核对 PID、用户和目录。若需要提升权限，可在系统原生对话框输入临时密码或取消操作。
- 在 **更多 → Git Graph** 输入工作目录。默认只读，核对仓库后再允许写入。调用终端后，检查预填的命令和当前前台任务，再手动发送。
- 小窗优先显示关键操作与读数。需要看完整表格和并排图表时，请放大窗口或横屏。系统暂停应用后，部分采样、隧道和通知可能中断。

![触屏布局的脚本启动、端口检查和 Git 提交图。图中使用演示数据](shot:lab-tools)

SFTP 需要服务器启用文件传输子系统。Android 可浏览远端目录，点文件下载，点 **上传** 选择本机文件，长按远端条目可将路径用于训练看板。鸿蒙端填写完整远程文件名后再选择方向。上传遇到重名文件请更换目标名称，中断后检查是否有未完成的文件。
