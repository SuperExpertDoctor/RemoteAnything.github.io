[v1.15.0](https://github.com/SuperExpertDoctor/RemoteAnything/releases/tag/v1.15.0) 在[模型评估](experiments.html#evaluation)按检查点组装指标，查看成功数、到达数和下单数之间的关系。[下载练习数据](assets/model-evaluation.csv)。需要跨实验比较时，打开[指标统计](experiments.html#statistics)。桌面按 **F1** 查看当前页的使用说明。

## 下载便携版 {#download}

第一次使用，建议下载便携压缩包。解压到可写目录，保留 `_runtime` 文件夹。Windows 双击 `RemoteAnything.exe`，Linux 在解压目录运行 `./RemoteAnything`。

[Windows x64 · ZIP](release:RemoteAnything-Portable-x64.zip) [Linux x64 · tar.gz](release:RemoteAnything-Portable-x64.tar.gz)

需要安装程序、DEB 或 AppImage？查看[各版本区别和安装方法](install.html)。

使用手机或平板？查看 [Android 与鸿蒙](mobile.html) 或 [iPhone 与 iPad 的源码构建步骤](apple.html#build)。

## 连接第一台服务器 {#connect}

准备好远端 Linux 服务器的 SSH 登录信息。下面用一台示例训练机演示，请替换为你自己的地址和账号。

1. 在 **连接服务器** 中分别输入地址 `192.0.2.10`、用户名 `train`、SSH 端口 `22`。服务器名称可留空。
2. 选择密码、密钥文件或粘贴密钥。点击 **连接服务器**，选择是否存档。首次连接时，向管理员核对主机指纹。
3. 看到绿色的 **在线** 后，点击服务器地址或顶部标签。在 **资源监视** 中等待一次采样，确认能看到 CPU 和内存数据。

![连接页左侧列出服务器，右侧填写 SSH 信息。图中使用示例数据。](shot:login)

> **开关和地址有不同用途。** 点击已打开的绿色开关会断开连接。要进入工作区，点击开关左边的地址行。

## 查看远端代码历史 {#git}

连接后，在侧栏选择 **[Git Graph](git-graph.html)**。点击 **浏览**，选中项目目录并点击 **确定**，再点 **打开仓库**。也可以直接填入远端路径，例如 `/home/train/projects/GeoOPSD`。

选择提交和文件，查看逐行差异。Git Graph 默认开启只读。需要修改文件或切换分支时，先确认服务器和目录，了解[如何允许更改](git-graph.html#write)。

## 打开训练曲线 {#experiment}

1. 在目标服务器的 **TensorBoard** 面板点 **添加日志目录**，输入远端目录，例如 `/home/train/projects/GeoOPSD/tf-logs`。
2. 选 Conda 环境和[SSH 直连或 tmux 常驻](tensorboard.html#mode)，点 **扫描并预览**。保存后在 **实例管理** 点击 **启动**。
3. 显示 **运行中** 后，点 **打开内置看板**，再[点选指标分支](tensorboard.html#filters)。需要完整插件时点 **打开 TensorBoard**。还没有日志时，可以先[运行示例](tensorboard.html#logging)。

如果服务已在服务器上运行，可直接[转发现有实例](tensorboard.html#forward)。看不到曲线时，先检查[日志目录和事件文件](help.html#events)。

## 记录实验与安排训练 {#research}

要跨服务器比较数据，在顶部进入 **实验中心**，勾选实验后点 [开始分析](experiments.html#analysis)。已归档的实验在离线时也能打开。

在 **实验库 → 实验记录** 查看快照。要[比较 Conda 环境](research.html#conda)或检查权重，请进入服务器的 **科研工具**。在 **进程管理** 打开[训练队列](research.html#queue)，核对资源条件后再启用。离开页面不会中断调度。

## 结束本次操作 {#finish}

想在后台继续监视，点击窗口右上角的 **×**，选 **最小化到系统托盘**。要彻底退出，用托盘菜单的 **退出程序**。关闭单个服务器标签只收起工作区。
