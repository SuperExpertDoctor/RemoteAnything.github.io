## 选择启动方式 {#mode}

进入目标服务器的 **TensorBoard** 页面，点击 **添加日志目录**。先决定服务在断开 SSH 后是否需要继续运行。每个任务都能单独选择启动方式。

| 使用场景 | 选择 | 断开 SSH 后 |
|---|---|---|
| 晚上关电脑，第二天再看实验 | **tmux 后台常驻** | 服务留在远端。本地链接需重新建立隧道 |
| 只在使用客户端时看曲线，或服务器没有 tmux | **SSH 直连** | 客户端启动的服务随会话结束 |
| 已经有 TensorBoard，知道远端端口 | **仅转发现有 TensorBoard** | 结束转发，保留原有服务 |

**直接在列表切换**　宽窗口用 **实例管理 → 启动方式** 下拉框。窄窗口点击实验名，在下方详情选择 **tmux 后台常驻** 或 **SSH 直连**。停止的任务会保存新配置。运行中的托管任务先请求确认，明确停止旧服务后才按新模式重启。取消或无法确认停止时，保留原配置，避免重复启动。

切换会短暂中断这个实例的本地访问。训练程序、事件文件和其他实验不受影响。外部服务只提供转发。前两种启动方式均需可用的 Conda 环境与日志目录。移动端请先停止当前服务再切换，见[手机与平板](#mobile)。

## 管理多个实例 {#instances}

1. 每个日志目录保存为一个任务。填写 Conda 环境，用 **扫描并预览** 检查事件文件。两个端口可以都保留自动选择。
2. 点击 **启动**，也可勾选多个任务后点 **批量启动**。服务启动和端口转发都就绪后，状态变成 **运行中**，**打开内置看板** 与 **打开 TensorBoard** 变为可用。手动添加且没有日志目录的纯端口转发任务只提供后一个入口。
3. 点击实验名称，在下方查看路径、本地链接、启动方式和 PID。按名称、目录或端口搜索，或用 **最近使用** 找回之前打开过的任务。搜索和筛选会保留隐藏行的勾选，批量操作前请核对数量。

![同一台服务器的三个实例各自选择启动方式。下方显示所选实例的日志目录、实际端口和 PID](shot:board)

每台服务器都有单独的标签和实例列表。打开的内置看板排在左侧，**实例管理** 始终在最右侧。同一目录再打开时回到已有标签。关闭标签保留服务和隧道，需要结束时回到 **实例管理** 点 **停止**。停止操作不会删除训练日志。

## 同一个目录有哪些进程 {#related}

打开 **实例管理 → … → 关联进程管理**。若只想打开已有服务，点对应行的 **复用** 即可。勾选框用于选择要结束的进程，默认全部不选。

| 检测结果 | 启动时的处理 |
|---|---|
| 没有同目录服务 | 按任务的启动方式新建服务 |
| 只有一个可核实的服务，端口匹配或使用自动端口 | 建立本地转发，停止转发时保留远端服务 |
| 有多个候选、端口不符或监听状态无法确认 | 暂停启动，在实例详情中选择可验证的服务或重新检测 |

**设置 → 训练可视化 → 启动时弹出关联进程窗口** 默认关闭。需要每次遇到已有服务时先查看列表，可以打开此项。关闭弹窗也能从实例菜单手动检查。

列表分开显示当前 SSH 账号下指向同一日志目录的 **TensorBoard 服务** 和以可写方式打开目录内事件文件的 **写入进程**。写入进程可能是正在训练的脚本。文件已关闭或无权查看时，脚本可能不在列表中。无法确认的启动方式显示为 `-`。

**谨慎结束进程**　先核对 PID、脚本和目录。结束写入程序可能丢失未保存的训练进度，需再次确认。客户端会复查进程身份与目录关联，跳过已变化的目标。请求退出后仍未停止，才可重新选择并确认强制结束。操作不会删除事件文件。

## 断线恢复与重启 {#recover}

重新连接时，客户端检查同一账号下对应日志目录的服务，核对 tmux 会话、进程身份和实际监听端口。服务仍在时复用原进程。外部服务按[关联进程设置](#related)处理。

| 状态 | 可以做什么 |
|---|---|
| **待恢复** | 选择 **恢复连接**。会重新核对服务，避免用旧的 PID 或端口进行转发 |
| **重启中** | 已确认当前托管的 tmux 实例消失。客户端正在重新启动，期间打开按钮暂时不可用 |
| **已停止** | 点 **启动**。刚重连时也可点搜索框旁的刷新图标重新检测 |
| **失败** | 打开错误详情，核对 Conda 路径、TensorBoard 安装情况、端口和目录权限。服务反复退出时，排查后点 **重试** |

若只剩下已退出的 tmux 窗格，程序核对身份后清理并重新建立。无法确认身份时保留原会话。主动停止不触发自动重启。关闭窗口并最小化到托盘会保留 SSH 连接。

### 找不到 Conda 环境时

如果失败栏显示 **找不到指定的 Conda 环境**，在当前服务器的终端运行 `conda env list`。在 **实例管理 → … → 编辑任务** 中核对 Conda 可执行文件路径、环境名或环境完整路径。保存后再启动。若列表没有预期环境，先检查登录账号和该任务选用的 Conda 安装位置。

点 **错误详情** 可以看到最近几行远端原始输出。若提示 **该 Conda 环境缺少 TensorBoard**，请先确认选中的环境已安装 TensorBoard。切换到 SSH 直连可以绕开 tmux 依赖，仍然需要正确的 Conda 环境。

## 在哪里打开 TensorBoard {#browser}

在 **设置 → 偏好设置 → 训练可视化** 中找到 **TensorBoard 打开方式**。默认使用系统浏览器，也可以选择 **软件内浏览器**、**Google Chrome** 或 **Microsoft Edge**。指定的浏览器不可用时，程序会询问是否改用系统默认浏览器。

[查看浏览器选项截图](settings.html#training)

![同一实验的内置看板和原版 TensorBoard 在左侧并排打开，右侧固定实例管理。画面使用测试日志](shot:embedded)

选择软件内浏览器后，原版 TensorBoard 以独立标签打开，只访问当前任务的本地转发端口。需要下载插件文件或访问外部链接时，可以复制本地地址交给电脑上的浏览器。

## 内置看板 {#dashboard}

点 **打开内置看板**。上方下拉框切换本服务器上已运行的日志目录。左侧先选实验，再按路径选择指标。混合日志默认打开综合视图，点击类型栏可单独查看标量、直方图、分布、图像、视频、文本、超参数或音频。

拖动底部 **Step**，每张卡片显示该步或此前最近的有效记录。比如停在 14,850，曲线最后一个点是 14,800，回放最新一段是 12,000，各自显示实际采样位置。该步之前没有记录就保持空白。实验级超参数在所有 Step 可见。点 **最新** 恢复跟随。

## 文本表格与实验配置对比 {#text}

`add_text` 可以写普通备注、Markdown 或 JSON 字符串。打开 **内置看板 → 文本**，勾选多个实验，点同一个指标。用[示例日志](#logging)中的 `config/train/text_summary` 试试，三个实验的学习率不同，优化器名称相同。点击下方按钮切换实际截图。

<!-- text-views -->
![按完整字段路径对齐三个实验。蓝色单元格表示与第一组实验不同](shot:text-compare)

![勾选仅看差异后，优化器名称等相同字段被隐藏](shot:text-diff)

![对象数组按记录成行。当前 Step 为 15500，表格采用最近的一次评估记录 12000](shot:text-records)

![切到原文后，右上角可选实验并核对它实际记录的 Step](shot:text-raw)
<!-- /text-views -->

| 卡片右上角 | 适用内容 |
|---|---|
| **自动展示** | 默认选择。JSON 对象按字段对齐，对象数组按行显示。规整的矩阵、文本张量、Markdown 表格和简单键值配置也可转成表格 |
| **表格** | 检查结构化数据。如果内容有重复键、行列不齐或记录被截断，会说明原因并保留原文 |
| **原文** | 查看原始内容和换行。在放大视图中切换实验，核对原始记录 |

点右上角的放大图标，搜索字段名或值，展开嵌套分组。多实验配置表支持 **仅看差异**。桌面版还可复制原文或导出筛选后的 CSV。Step 滑块控制对齐时刻，每个实验使用该步或更早的最近记录，列名标明实际 Step。

### 用自己的配置试一次

```python
import json
from torch.utils.tensorboard import SummaryWriter

for name, lr in [("baseline", 0.0003), ("trial", 0.001)]:
    with SummaryWriter(f"runs/{name}") as writer:
        config = {"optimizer": {"name": "AdamW", "lr": lr}, "batch_size": 64}
        writer.add_text("config/train", json.dumps(config, ensure_ascii=False), 0)
        writer.add_text("eval/notes", "First validation complete", 100)
        results = [{"metric": "reward", "value": 75.8}, {"metric": "loss", "value": 0.1}]
        writer.add_text("eval/results", json.dumps(results), 100)
```

打开 `runs`，勾选 `baseline` 和 `trial`。看配置时勾选 **仅看差异**，只剩 `optimizer.lr`。切到 Step 100，查看评估明细和普通备注。原版 TensorBoard 的 **Text** 插件显示训练代码写入的内容。内置看板的表格转换在本机完成，不调用 AI，也不改动远端事件文件。

每条文本先预览最多 8 KiB。符合条件的记录可按需读取完整文本，单条上限为 256 KiB。若记录过大，建议把配置按模块拆成多个 Tag。

## 两种界面的实际效果 {#gallery}

切换下方视图，比较同一份[示例日志](#logging)。综合看板已选两组实验，网页显示全部三组。点击截图可以放大。

<!-- metric-views -->
![内置看板按 Step 联动回报、轨迹、梯度直方图和访问热图](shot:rich-board)

![原版 TensorBoard 的 Scalars 页面按路径前缀组织回报曲线](shot:lab-web-scalars)

![内置同步回放将两次实验并排播放，下方可切换对照曲线](shot:replay)

![原版 Images 页面将 GIF 按实验分别展示，每个实验有自己的步数滑块](shot:lab-web-images)

![内置超参数表与平行坐标图。选中一行，高亮该实验并显示备注](shot:hparams)

![原版 HParams 的表格列出三次实验及最终回报，也能切换到平行坐标和散点矩阵](shot:lab-web-hparams)
<!-- /metric-views -->

- **同步回放**　在视频卡片点 **同步对比**，选两次实验，按播放、拖动片段进度或调整倍速。下方总 Step 控制选哪次采样，片段内的进度条控制播放位置。
- **超参数对比**　在超参数卡片点 **对比**，在右上角选择回报或损失，点表格行看对应试验，按需导出 CSV。单独写入的最终成绩只在到达对应 Step 后出现。
- **原版插件**　要查看当前内置看板没有解析的插件，请在实例详情点 **打开 TensorBoard**。两种视图共享同一日志目录，无需复制数据。

## 从训练代码写入日志 {#logging}

**先试一组可复现的实验**　下载[示例脚本 training_log.py](https://github.com/SuperExpertDoctor/RemoteAnything/blob/v1.12.0/src/examples/training_log.py)，在装有 PyTorch、TensorBoard、NumPy 和 Pillow 的环境中运行。示例生成三次实验，每次一个子目录，已有同名实验时会停止，避免把记录混在一起。无需 GPU。

```sh
python training_log.py ./demo/tf-logs
```

把输出的绝对路径填入 **添加日志目录**。本地电脑生成的数据可先用[文件传输助手](files.html#transfer)上传到服务器。打开父目录即可同时看到三个实验。指标名如 `collect/rollout/env_return`，每个斜杠表示一级。

**接入自己的训练循环**　下面的 PyTorch 例子独立可运行。接入训练代码时，将示例数值替换为真实的回报、梯度、图片和音频。所有写入使用统一递增的 `step`，不同类型可采用不同记录间隔。

```python
from pathlib import Path

import numpy as np
from torch.utils.tensorboard import SummaryWriter

run = Path("my-runs") / "ppo-seed-7"
rng = np.random.default_rng(7)
with SummaryWriter(str(run)) as writer:
    for step in range(0, 1001, 100):
        score = float(1 - np.exp(-step / 300))
        writer.add_scalar("collect/rollout/env_return", score, step)
        writer.add_histogram("train/actor/gradients",
                             rng.normal(0, 1 - score / 2, 2048), step)
        if step % 500 == 0:
            rgb = rng.random((3, 64, 96), dtype=np.float32)
            writer.add_image("eval/map", rgb, step, dataformats="CHW")
            writer.add_text("eval/notes", f"score = {score:.3f}", step)
            writer.flush()

    t = np.arange(16000) / 16000
    writer.add_audio("eval/wave", 0.2 * np.sin(2 * np.pi * 220 * t),
                     step, sample_rate=16000)
    writer.add_hparams({"lr": 0.0003, "seed": 7},
                       {"eval/final_return": score},
                       run_name=".", global_step=step)
```

**写入 GIF 回放**　将下面的函数放到训练脚本中，在 writer 关闭前执行 `write_replay(writer, "rollout.gif", step)`。文件应为真正的动画 GIF。完整示例包含生成轨迹帧的代码。MP4 文件路径或普通视频附件不会自动变成事件中的回放。

```python
from pathlib import Path
from tensorboard.compat.proto.summary_pb2 import Summary

def write_replay(writer, gif_path, step):
    from PIL import Image

    with Image.open(gif_path) as clip:
        width, height = clip.size
    frame = Summary.Image(width=width, height=height, colorspace=3,
                          encoded_image_string=Path(gif_path).read_bytes())
    item = Summary.Value(tag="collect/rollout/episode_replay", image=frame)
    writer.file_writer.add_summary(Summary(value=[item]), step)
```

| 记录 | 在内置看板查看 | 在原版 TensorBoard 查看 |
|---|---|---|
| `add_scalar` | 标量曲线，多组实验、平滑、导出 | Scalars 或 Time Series |
| `add_histogram` | 在直方图看当前分桶，在分布看分位数随训练变化 | Histograms、Distributions |
| `add_image` | 按 Step 比较图片，示例为三通道 CHW，浮点范围 0 到 1 | Images |
| 动画 GIF 摘要 | 视频卡片与同步回放 | Images 中显示动图 |
| `add_audio` | WAV 试听，示例为 16 kHz 单声道 | Audio |
| `add_text` | [配置对比、评估表与原文](#text) | Text |
| `add_hparams` | 超参数表、指标列、平行坐标和 CSV | HParams |

`run_name="."` 将参数写入同一实验目录，便于内置看板把参数与指标对应起来。训练时定期执行 `flush()`，退出时关闭 writer。只要标量的写入频率高于图像和视频，浏览时就常会看到不同的实际 Step。

## 手机上查看 {#mobile}

在 **训练 → 综合看板** 读取目录，选实验后从 **指标树** 进入某个分支。在窄屏中向左右滑动类型栏，点回放或超参数卡进入详细视图。要走原版服务，切换到 TensorBoard 链接，停止当前服务后选择直连或 tmux。详见 [Android 与鸿蒙](mobile.html#training) 或 [iPhone 与 iPad](apple.html#link)。

![触屏布局中的综合看板、回放和超参数对比。图中使用示例日志和模拟触屏](shot:lab-metrics)

## 点选指标树 {#filters}

在 **实验** 中单击运行名称，聚焦这次运行，同时选择当前类型下的全部指标。勾选框用于叠加多个运行。点 **全选指标** 查看所选实验的所有 Tag，需要横向比较时可选择共有指标。点击 **恢复筛选** 回到之前的选择。大组分页绘制。

假设一个训练过程写出了 `collect/rollout/env_return`、`collect/rollout/total_return` 和 `collect/progress`。看板会按每个斜杠拆分层级。

<div id="tree-example"></div>

| 操作 | 图表变化 |
|---|---|
| 点击 **collect** | 显示三个指标 |
| 点击 **rollout** | 只显示当前路径下的两张回报曲线 |
| 点击 **env_return** | 聚焦这一条指标，保留选中的实验 |
| 勾选 **progress** | 在现有选图上增加进度曲线 |
| 点击分支左侧的箭头 | 只展开或折叠目录，图表保持不变 |

搜索完整路径或末级名称都可以。搜索时点分支会显示其中匹配的指标，清空搜索恢复原来的展开状态。大分支每页最多显示 16 张图，用图表区的上一页、下一页继续查看。

点 **筛选** 收起指标栏，点左上角 **收起侧边栏** 把主导航切换为图标。两处都可以单独恢复。 仅看标量时，双击实验可修改显示名与颜色，横轴可以切换 Step 和相对时间。曲线可叠加原始值，支持 EMA、滑动平均和 PCHIP 插值。

![收起两处侧边栏后，图表填满窗口可用宽度](shot:collapsed)

## 多目录对比与导出 {#compare}

要比较不同服务器、不同 Tag 或已离线的数据，先[归档实验](experiments.html#archives)，然后在 [数据分析](experiments.html#analysis) 按图指定各实验的 Tag。

在当前服务器的 **实例管理** 勾选 2 到 8 个已启动的日志目录，再点 **对比选中实验**。同名指标叠加，单个目录独有的指标也可查看。大组每页最多显示 16 项指标，每项最多显示 8 条曲线。点单图右上角进入对比，拖动联动读数，按住 Shift 框选范围，双击还原。若两次实验的采样步数不同，读数旁的 @ 指示最近的实际采样位置。

![实验对比页将原始统计与平滑曲线分开展示，使用演示数据](shot:compare)

统计表给出最新值、最佳值与步数，均值和标准差仅使用最近 100 个有效点。启用目标阈值后会显示达标 Step 和耗时。图表菜单可以设置单位、倍率、优化方向、纵轴范围、线宽和导出字体。导出 CSV 或 XLSX 可取得本地保留的原始点，PNG、SVG 和 PDF 输出当前图形，LaTeX 输出统计表。曲线的平滑与降采样只影响显示。

## 刷新、缓存与传输量 {#cache}

- **日志设置** 可指定递归扫描、每行图表数、刷新间隔和降采样方式。自动模式优先在远端用 Python 3 解析。远端解析不可用时可确认改用 SFTP 在电脑解码。该模式会传输原始文件数据，流量较大。
- **设置 → 偏好设置 → 训练可视化** 中，默认每 10 秒刷新，单条曲线绘制上限为 2,000 点。省流量模式下常规刷新间隔至少 60 秒。首轮或积压数据会分批追赶。未显示且未设置提醒的来源暂停轮询。
- 每个日志源保留最多 50,000 个标量点，每条序列最多 20,000 点。磁盘缓存默认上限 500 MiB，可关闭或单独清空。清空只移除电脑上的指标和读取位置，下次可能需要重新扫描。远端训练事件文件始终保留。
- 媒体按需读取。单个媒体不超过 5 MiB，含多种指标的单条事件不超过 6 MiB。桌面端最多并行读取两项，内存预览缓存限制为 52 MiB。快速拖动 Step 时会合并过期请求，离开后暂停加载并清理缓存。较长动画可能只预览部分帧。若媒体缺失，先检查编码和大小，再到原版网页核对。

## 指标提醒 {#alerts}

点 **指标提醒** 选择实验和指标，启用规则。可检查 NaN 或 Inf、阈值达标、相邻记录突增、最佳值更新和长时间无更新。按原始单位填写阈值，并设置连续样本数与冷却时间。首次回放、断线和历史追赶时暂停判断，避免把旧记录当作新的告警。

如需检查 CUDA OOM 和训练结束标志，指定程序实际写入的文本输出文件，填写结束标志。它与事件文件是两种数据源。提醒进入[通知中心](settings.html#events)，也可以在[科研工具](research.html#experiments)保存实验信息。

## 启动新实例 {#launch}

点击 **添加日志目录**。下面的示例会启动环境 `agentopsd` 中的 TensorBoard，读取 GeoOPSD 项目的训练日志。

![添加日志目录时，两个端口可以分别开启自动选择](shot:editor)

| 字段 | 示例与含义 |
|---|---|
| 任务名称 | 留空时取日志目录的父目录名称，本例为 `GeoOPSD` |
| Conda 路径 | 留空自动查找，或指定远端 `~/miniconda3/bin/conda` |
| Conda 环境 | `agentopsd` 或环境的绝对路径 |
| 远端日志目录 | `/home/train/projects/GeoOPSD/tf-logs`，应包含事件文件或各次运行的子目录 |
| 远端服务端口 | 服务器上 TensorBoard 监听的端口 |
| 本地访问端口 | 本机浏览器连接的端口 |

如需立即运行服务，勾选 **保存后启动 TensorBoard 并建立端口映射**。已有任务可直接在 **实例管理** 中点击 **启动**。显示 **运行中** 后点 **打开 TensorBoard**，浏览器会访问当前映射的本地端口。

## 转发现有实例 {#forward}

选择 **仅转发现有 TensorBoard**，如果已知服务端口，直接填入远端端口。本地端口可以自动选择。远端自动模式会尝试识别当前用户的现有实例，发现多个时需要选择，未找到时尝试 `6006`。

映射 `6006（远端）→ 16006（本地）` 表示浏览器在本机打开 `http://127.0.0.1:16006/`，流量通过 SSH 到达远端回环地址的 `6006`。实际网址以任务卡为准。

## 修改端口 {#ports}

在任务的 **… → 编辑任务** 中，远端与本地的 **自动选择** 可以独立勾选。取消勾选即可填写 1 到 65535 的端口。自动模式优先尝试上次可用的端口，手动指定的端口冲突时需要自行更换。

- 同时连接两台服务器时，两台远端可以都用 `6006`，本机应使用两个不同端口，例如 `16006` 和 `16007`。
- 运行中可选 **… → 修改端口**。只改本地端口会先测试新隧道。修改托管服务的远端端口需要确认重启。
- 先用 **端口检测** 查看占用者。优先选择其他空闲端口，确需释放时参考[端口与进程管理](processes.html#ports)。

## 查看连接教程 {#guide}

点击 **… → 连接教程** 查看当前主机、端口、浏览器地址和手动启动及转发命令。客户端已经建立隧道时，直接使用浏览器即可。想改用命令行时，先停止软件里的同端口任务，避免重复监听。
