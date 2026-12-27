## Windows x64 {#windows}

| 下载 | 适用场景 | 打开方式 |
|---|---|---|
| [安装包 EXE](release:RemoteAnything-Setup-x64.exe) | 常用电脑 | 运行安装向导，之后从开始菜单启动 |
| [便携版 ZIP](release:RemoteAnything-Portable-x64.zip) | 快速启动，数据随目录存放 | 完整解压，再双击 `RemoteAnything.exe` |
| [单文件 EXE](release:RemoteAnything.exe) | 临时使用 | 直接打开，每次启动需要先解包 |

安装向导中的桌面快捷方式和登录时自动启动均为可选项。同一系统用户重复打开客户端时，会唤回原窗口。

## Linux x86_64 {#linux}

在有图形桌面的电脑上使用客户端。以下命令在下载文件所在目录执行，选一种安装方式即可。

**[DEB 安装包](release:RemoteAnything-amd64.deb)** 适合兼容的 Debian / Ubuntu 桌面。安装后可从应用菜单打开，或运行 `remoteanything`。

```bash
sudo apt install ./RemoteAnything-amd64.deb
```

**[便携压缩包](release:RemoteAnything-Portable-x64.tar.gz)** 适合保留独立的工作目录。

```bash
tar -xzf RemoteAnything-Portable-x64.tar.gz
cd RemoteAnything
./RemoteAnything
```

**[AppImage](release:RemoteAnything-x86_64.AppImage)** 下载后增加执行权限。

```bash
chmod +x RemoteAnything-x86_64.AppImage
./RemoteAnything-x86_64.AppImage
```

另提供 [Linux 单文件程序](release:RemoteAnything-linux-x86_64)，同样需要执行权限。缺少中文字体时可安装 Noto Sans CJK SC，或切到英文。

## 远端服务器要求 {#server}

- 基础监视需要 Linux、SSH、Python 3 和可读取的 `/proc`。终端使用 Bash。
- NVIDIA 显卡监视需要远端的 `nvidia-smi`。没有 GPU 时仍可使用终端等功能。
- 文件传输依赖 SSH 的 SFTP 子系统。端口映射需要服务器允许 TCP 转发。
- [Git Graph](git-graph.html) 需要 SSH 登录账号能执行 `git` 和 `python3`。使用 **浏览** 还需要 SFTP，知道路径时可以手动填写。
- 启动 TensorBoard 需要远端 Conda 和目标环境内的 TensorBoard。仅转发已有服务时，不需要重新启动它。

## 校验与升级 {#upgrade}

下载 [SHA256SUMS.txt](release:SHA256SUMS.txt)，对照同一版本、同一文件名的哈希值。Windows PowerShell 和 Linux 分别可用以下命令。

```powershell
Get-FileHash .\RemoteAnything-Setup-x64.exe -Algorithm SHA256
```

```bash
sha256sum RemoteAnything-amd64.deb
```

升级前从托盘退出程序。便携版保留原 `archive` 和 `logs`，把新版程序和配套运行库一起解压到新目录。切换到安装版前请核对[数据位置](settings.html#storage)。凭据受系统账户保护，换电脑后可能需要重新输入。

## Windows 安装维护 {#maintenance}

先完成传输并从系统托盘退出。重新打开安装包后，安装程序会检查当前用户的正式安装记录。有旧版本时可更新，相同版本可修复，更高版本会阻止降级。可从维护页面启动卸载。更新保留用户数据，卸载默认保留数据，选择清除预览缓存前请备份本地修改。便携版独立管理。


## 移动端 {#mobile}

- [Android 与鸿蒙](mobile.html) 提供沿用的 v1.5.1 Android 测试包下载、SSH 指纹核对步骤和 HarmonyOS 工程说明。
- [iPhone 与 iPad](apple.html#build) 提供 iOS 17 与 iPadOS 17 及以上版本的源码构建步骤。v1.6.0 未提供 IPA。
