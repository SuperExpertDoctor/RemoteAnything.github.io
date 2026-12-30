# RemoteAnything 文档

[中文手册](https://superexpertdoctor.github.io/RemoteAnything.github.io/) · [English documentation](https://superexpertdoctor.github.io/RemoteAnything.github.io/en/) · [应用源码](https://github.com/SuperExpertDoctor/RemoteAnything) · [下载 v1.13.0](https://github.com/SuperExpertDoctor/RemoteAnything/releases/tag/v1.13.0)

本手册对应 RemoteAnything v1.15.0。[模型评估](https://superexpertdoctor.github.io/RemoteAnything.github.io/experiments.html#evaluation)包含购物任务示例、组装步骤和 CSV、Excel、PDF 下载。先看[按运行监控训练与日志](https://superexpertdoctor.github.io/RemoteAnything.github.io/experiments.html#monitor)，再看[实验事件与复核](https://superexpertdoctor.github.io/RemoteAnything.github.io/experiments.html#incidents)。进入[跨服务器实验库](https://superexpertdoctor.github.io/RemoteAnything.github.io/experiments.html#library)，了解如何[保存多组指标对比视图](https://superexpertdoctor.github.io/RemoteAnything.github.io/experiments.html#analysis)。查看[文本表格与差异对比](https://superexpertdoctor.github.io/RemoteAnything.github.io/tensorboard.html#text)、[关联进程管理](https://superexpertdoctor.github.io/RemoteAnything.github.io/tensorboard.html#related)和[AI 接口设置](https://superexpertdoctor.github.io/RemoteAnything.github.io/settings.html#ai)。

查看[任务管理与进程树](https://superexpertdoctor.github.io/RemoteAnything.github.io/processes.html#tasks)和[多磁盘预警](https://superexpertdoctor.github.io/RemoteAnything.github.io/settings.html#disk-alerts)。试用[异常复核示例](https://superexpertdoctor.github.io/RemoteAnything.github.io/processes.html#policies)，了解[采样与存储](https://superexpertdoctor.github.io/RemoteAnything.github.io/settings.html#sampling)和[手机端 AI 配置](https://superexpertdoctor.github.io/RemoteAnything.github.io/mobile.html#review)。查看 [两种 TensorBoard 视图](https://superexpertdoctor.github.io/RemoteAnything.github.io/tensorboard.html#gallery)、[指标示例代码](https://superexpertdoctor.github.io/RemoteAnything.github.io/tensorboard.html#logging)、[Git 工作区](https://superexpertdoctor.github.io/RemoteAnything.github.io/git-graph.html#write)、[进程管理](https://superexpertdoctor.github.io/RemoteAnything.github.io/processes.html)、[Android 与鸿蒙](https://superexpertdoctor.github.io/RemoteAnything.github.io/mobile.html) 和 [iPhone 与 iPad](https://superexpertdoctor.github.io/RemoteAnything.github.io/apple.html)。手册使用示例训练日志，提供内置看板与原版 TensorBoard 对照，手机端综合看板在模拟触屏环境中截取。移动端发行文件供测试使用。鸿蒙提供 DevEco 工程，APP、HAP 和 iOS IPA 均需自行签名。

## 维护文档

在仓库根目录使用 Python 3.10 或更高版本运行以下命令。

```sh
python -m pip install -r requirements.txt
python build.py
python -m http.server 8000 --bind 127.0.0.1
```

访问 [本地预览](http://127.0.0.1:8000/)。修改 `guide/zh` 与 `guide/en` 的 Markdown 后重新生成，并提交源文件、生成的 HTML 与搜索索引。两种语言的小节 ID 需对应，语言切换会沿用当前锚点。

- `site/page.html` 为页面模板，`assets` 包含图片、样式和浏览器脚本。
- `![说明](shot:login)` 按语言载入截图。以 `apple-` 开头的图片名由中英文页面共用，分别提供图注。并排截图的主题和顺序在 `build.py` 的 `FRAME_LABELS` 中配置，每张图等宽，窄屏下可滑动或轻点标签切换。`[下载](release:RemoteAnything.exe)` 链接到 `build.py` 中指定的版本。
- `build.py` 检查语言间的小节 ID、站内链接和资源文件。搜索在浏览器本地执行。改动 `assets/style.css` 或 `assets/app.js` 后也要运行构建，以更新各页的资源版本。
- GitHub Pages 从 `main` 根目录直接发布。保留 `.nojekyll`，无需在服务器安装 Python。
