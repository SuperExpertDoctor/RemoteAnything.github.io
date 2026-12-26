本文档对应 [main 分支](https://github.com/SuperExpertDoctor/RemoteAnything/tree/main)。[Git 监视与网络辅助](git-graph.html#watch)、[字体与在线红点](settings.html#fonts) 等更新尚未包含在下载页的 v1.4.0 中。

## 下载便携版 {#download}

第一次使用，建议下载便携压缩包。解压到可写目录，保留 `_runtime` 文件夹。Windows 双击 `RemoteAnything.exe`，Linux 在解压目录运行 `./RemoteAnything`。

[Windows x64 · ZIP](release:RemoteAnything-Portable-x64.zip) [Linux x64 · tar.gz](release:RemoteAnything-Portable-x64.tar.gz)

需要安装程序、DEB 或 AppImage？查看[各版本区别和安装方法](install.html)。

## 连接第一台服务器 {#connect}

准备好远端 Linux 服务器的 SSH 登录信息。下面用一台示例训练机演示，请替换为你自己的地址和账号。

1. 在 **连接服务器** 中分别输入地址 `192.0.2.10`、用户名 `train`、SSH 端口 `22`。服务器名称可留空。
2. 选择密码、密钥文件或粘贴密钥。点击 **连接服务器**，选择是否存档。首次连接时，向管理员核对主机指纹。
3. 看到绿色的 **在线** 后，点击服务器地址或顶部标签。在 **资源监视** 中等待一次采样，确认能看到 CPU 和内存数据。

![连接页左侧列出服务器，右侧填写 SSH 信息。图中使用示例数据。](shot:login)

> **开关和地址有不同用途。** 点击已打开的绿色开关会断开连接。要进入工作区，点击开关左边的地址行。

## 查看远端代码历史 {#git}

连接后，在侧栏选择 **[Git Graph](git-graph.html)**。点击 **浏览**，选中项目目录并点击 **确定**，再点 **打开仓库**。也可以直接填入远端路径，例如 `/home/train/projects/GeoOPSD`。

点选一条提交，再选择文件，即可查看逐行差异。Git Graph 只读取服务器上已有的提交，查看历史不会改变训练目录里的代码。

## 打开训练曲线 {#experiment}

假设远端 Conda 环境 `agentopsd` 已安装 TensorBoard，事件文件位于 `/home/train/projects/GeoOPSD/tf-logs`。

1. 打开 **TensorBoard → 添加日志目录**，选择 **启动并转发 TensorBoard**。
2. 填写上面的环境名和远端日志目录。两端都保留 **自动选择**，勾选 **保存后启动此任务**。
3. 看到 **运行中** 后点击 **在本地浏览器打开**。任务卡会显示实际端口和实验名 `GeoOPSD`。

如果服务已在服务器上运行，可直接[转发现有实例](tensorboard.html#forward)。看不到曲线时，先检查[日志目录和事件文件](help.html#events)。

## 结束本次操作 {#finish}

想在后台继续监视，点击窗口右上角的 **×**，选 **最小化到系统托盘**。要彻底退出，用托盘菜单的 **退出程序**。关闭单个服务器标签只收起工作区。
