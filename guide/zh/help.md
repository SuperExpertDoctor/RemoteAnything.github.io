## SSH 连不上 {#ssh}

先确认地址、用户名和 SSH 端口。若看到认证失败，核对登录方式和密钥文件位置。加密私钥需要的是私钥口令。若提示主机指纹变更，请让管理员核实服务器身份后再继续。

成功登录后才会触发[断线重连](ssh.html#retry)。多个服务器共用同一个本地端口时，SSH 可以在线，但某个 TensorBoard 转发会失败。

## 看不到 GPU 或曲线 {#metrics}

在同一账号的远端终端中运行以下命令，检查基础采集条件。

```bash
python3 --version
nvidia-smi
```

- 登录环境无法运行 `nvidia-smi` 时，向管理员确认驱动和 GPU 可见性。
- 进程图为空时，先[添加监视规则](processes.html#watch)，确认有匹配项并等待两次采样。
- 上传显示 `0 B/s` 时，先看[网络区的 SSH 状态](resources.html#connection)。连接正常时，零流量也很常见。显示 `—` 时需要等待新样本或检查采集环境。

## TensorBoard 没有曲线 {#events}

**打开按钮为灰色** 时，先启动实例，等待服务和隧道就绪。手动转发端口且没有日志目录的任务没有内置看板。要在内置看板里选图，请先添加日志目录。

**看到 tmux 启动错误** 时，查看详情。旧版本的 `unknown option -- e` 已在 v1.7.0 处理。服务器未安装 tmux 时可改用 [SSH 直连](tensorboard.html#mode)。如果已有同目录服务，先重新检测并尝试[恢复连接](tensorboard.html#recover)。

**浏览器打不开** 时，确认 SSH 在线、任务运行中，从任务卡重新打开网址。自动重连可能更改本地端口。端口冲突请先[检测占用者](processes.html#ports)。

**网页能打开但没有实验** 时，在服务器核对环境与日志路径。把下面的示例改成你的实际值。

```bash
conda activate agentopsd
python -m tensorboard.main --version
find /home/train/projects/GeoOPSD/tf-logs -name 'events.out.tfevents.*' -print | head
```

如果没有列出文件，检查训练程序的日志写入位置、目录权限和事件写入进度。如果已有文件，确认任务指向包含它们的目录，训练程序确实写入了需要的指标。应用会话日志的容量上限不影响训练事件。

**看到待选择的服务** 时，在实例详情中确认日志目录、PID 和端口后选择复用。[手动检测关联进程](tensorboard.html#related)也能找到仍在写入的任务。只想看网页无需结束训练。

**文本没有转成表格** 时，先切到原文。普通备注、重复键和不完整的 JSON 都可能保留原文。可按需读取符合条件的完整记录，再试[配置对比示例](tensorboard.html#text)。

## AI 测试未通过 {#ai}

先确认服务地址指向兼容 Chat Completions 的 HTTPS 接口。若无法取得模型列表，输入完整模型名再测试。检查使用额度和密钥权限，重新测试通过后再启用 [AI 管理](settings.html#ai)。反馈问题时请遮盖 API Key 和其他凭据。

## Git Graph 找不到仓库 {#git}

检查当前服务器标签和远端路径。如果提示 **路径不存在**，用 **浏览** 确认目录和大小写。如果目录存在却提示 **未找到 Git 仓库**，选择含 `.git` 的项目根目录，或按提示打开所属的上级仓库。详见 [Git Graph 排查步骤](git-graph.html#errors)。

## 文件传输失败 {#transfer}

SSH 能登录时仍需服务器启用 SFTP。检查目标目录写权限和剩余空间。只有覆盖失败时，尝试[保留两者](files.html#conflict)。断线后先检查已完成的文件，再重新发起剩余部分。

## 窗口关闭后找不到软件 {#window}

再次启动 RemoteAnything 会唤回同一用户的运行实例。也可以展开系统托盘，单击图标。要恢复每次关闭时的询问，参见[托盘和退出](settings.html#tray)。

## 报告问题 {#report}

请在 [GitHub Issues](https://github.com/SuperExpertDoctor/RemoteAnything/issues) 提供客户端系统、软件版本、安装包类型、最短复现步骤、预期结果和实际结果。可附[会话日志](settings.html#logs)中的相关几行。先遮盖用户名、地址和私有路径，切勿附上密码、私钥、口令或整个存档。
