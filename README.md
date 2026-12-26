# RemoteAnything 文档

[中文手册](https://superexpertdoctor.github.io/RemoteAnything.github.io/) · [English documentation](https://superexpertdoctor.github.io/RemoteAnything.github.io/en/) · [应用源码](https://github.com/SuperExpertDoctor/RemoteAnything) · [下载 v1.5.0](https://github.com/SuperExpertDoctor/RemoteAnything/releases/tag/v1.5.0)

本手册对应 RemoteAnything 的 main 分支。下载链接对应 v1.5.0。新版[科研工具](https://superexpertdoctor.github.io/RemoteAnything.github.io/research.html)可从服务器侧边栏进入，另见[训练看板的筛选和折叠操作](https://superexpertdoctor.github.io/RemoteAnything.github.io/tensorboard.html#filters)及[移动端指南](https://superexpertdoctor.github.io/RemoteAnything.github.io/mobile.html)。手册介绍中英文字体、在线角标、安装、SSH、多服务器管理、GPU 监视、TensorBoard、进程、终端、SFTP、[Git Graph](https://superexpertdoctor.github.io/RemoteAnything.github.io/git-graph.html)、提示词模板、通知中心、存档和日志管理、托盘及常见问题。中英文截图均来自客户端，使用演示数据。

## 维护文档

在仓库根目录使用 Python 3.10 或更高版本运行以下命令。

```sh
python -m pip install -r requirements.txt
python build.py
python -m http.server 8000 --bind 127.0.0.1
```

访问 [本地预览](http://127.0.0.1:8000/)。修改 `guide/zh` 与 `guide/en` 的 Markdown 后重新生成，并提交源文件、生成的 HTML 与搜索索引。两种语言的小节 ID 需对应，语言切换会沿用当前锚点。

- `site/page.html` 为页面模板，`assets` 包含图片、样式和浏览器脚本。
- `![说明](shot:login)` 按语言载入截图。`[下载](release:RemoteAnything.exe)` 链接到 `build.py` 中指定的版本。
- `build.py` 检查语言间的小节 ID、站内链接和资源文件。搜索在浏览器本地执行。
- GitHub Pages 从 `main` 根目录直接发布。保留 `.nojekyll`，无需在服务器安装 Python。
