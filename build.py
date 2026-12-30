"""Render and check the static site. Run with Python 3.10+."""
from hashlib import sha256
from html import escape, unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from jinja2 import Environment, FileSystemLoader, StrictUndefined
from markdown import markdown
from PIL import Image

ROOT = Path(__file__).resolve().parent
REPO = "https://github.com/SuperExpertDoctor/RemoteAnything"
VERSION = "v1.15.0"
SECTIONS = {
    0: ("入门指南", "Getting started"),
    4: ("服务器工作区", "Workspace"),
    11: ("移动端", "Mobile"),
    13: ("参考", "Reference"),
}
PAGES = [
    ("index", "快速上手", "Quick start",
     "连接 Linux 服务器，启动训练脚本，在同一 Step 比较曲线和回放，查看代码变动。",
     "Start a training script over SSH, compare curves and replays at the same step, and inspect code changes."),
    ("install", "下载与安装", "Installation",
     "选择适合你的 Windows 或 Linux 版本，并检查远端环境。",
     "Choose a desktop package for Windows or Linux and check the remote host."),
    ("ssh", "SSH 与服务器管理", "SSH & servers",
     "配置三种登录方式，保存连接，批量打开服务器工作区。",
     "Sign in, save profiles and open several servers in separate tabs."),
    ("experiments", "实验中心", "Experiments",
     "按检查点查看同一模型的多项表现。跟踪训练、回看归档，用统计表比较不同模型和超参数。",
     "Inspect a model checkpoint by checkpoint. Monitor training, revisit archives and compare models and hyperparameters in a statistics table."),
    ("resources", "资源监视与 GPU 雷达", "Resources & GPU radar",
     "查看利用率、网速和磁盘数据，筛选多台服务器上的空闲 GPU。",
     "Read utilization, network and storage metrics and find idle GPUs across servers."),
    ("tensorboard", "TensorBoard", "TensorBoard",
     "复用已有服务，核对写入日志的进程。用示例日志比较多组实验的参数、曲线与回放。",
     "Reuse a running service, identify event writers and compare settings, curves and replays across runs."),
    ("research", "科研工具", "Research tools",
     "在科研工具中检查环境、权重与图像，在进程管理中调度训练，在实验库中查看记录。",
     "Inspect environments, data and weights. Schedule training in Process management and find snapshots in the experiment library."),
    ("processes", "进程管理", "Process management",
     "找出谁在用 GPU，核对脚本启动方式，导出进程历史并复核异常。",
     "Identify GPU users, trace how a job started, export process history and review incidents."),
    ("files", "终端与文件传输", "Terminal & files",
     "用 Bash 定位远端目录，通过 SFTP 上传代码或取回训练结果。",
     "Navigate remote folders with Bash and move scripts and model weights over SFTP."),
    ("git-graph", "Git Graph", "Git Graph",
     "浏览提交和差异。确认可写后，在同一界面暂存、提交、管理分支和使用仓库终端。",
     "Inspect history and diffs. Unlock the current repository to stage, commit, manage branches and open a terminal."),
    ("prompts", "Prompt Template", "Prompt Template",
     "在本机准备 SSH 和 TensorBoard 提示词，选择要分享的连接信息。",
     "Prepare SSH and TensorBoard prompts locally and choose which details to share."),
    ("mobile", "Android 与鸿蒙", "Android & HarmonyOS",
     "连接手机上的 SSH 工作区，查看资源、训练曲线和小窗，使用终端和传输文件。",
     "Open an SSH workspace on your phone, follow resources and training metrics, and transfer files."),
    ("apple", "iPhone 与 iPad", "iPhone & iPad",
     "用 SwiftUI 客户端连接服务器，查看 GPU 和训练指标，在锁屏上关注一项实验。",
     "Connect over SSH, compare training runs and follow a metric on the Lock Screen with the SwiftUI client."),
    ("settings", "设置、托盘与日志", "Settings, tray & logs",
     "选择采样盘与告警范围，配置可选的 AI 接口，管理通知、存档与日志。",
     "Choose storage locations, configure disk alerts and optional AI analysis, and manage notifications and logs."),
    ("help", "常见问题", "Troubleshooting",
     "从连接、采样和事件文件入手，定位工作区中常见的问题。",
     "Check the connection, resource samples and event files to narrow down problems."),
]
# Each row uses equal-width frames in a single WebP. The browser reuses that
# image as individually labelled, swipeable crops on small screens.
FRAME_LABELS = {
    "lab-watch": (("训练指标", "进程资源", "训练日志", "监控配置"), ("Metrics", "Workers", "Log", "Settings")),
    "lab-text": (("字段对比", "放大表格", "关联进程"), ("Compare", "Inspect", "Processes")),
    "lab-review": (("任务管理", "任务详情", "异常复核"), ("Tasks", "Job details", "Incident review")),
    "lab-metrics": (("综合看板", "同步回放", "超参数"), ("Dashboard", "Replay", "Parameters")),
    "lab-tools": (("启动脚本", "检测端口", "Git Graph"), ("Run script", "Check port", "Git Graph")),
    "android-network": (("在线", "采样延迟", "已断开"), ("Online", "Delayed", "Offline")),
    "apple-iphone": (("资源监视", "训练看板", "深色模式"), ("Resources", "Training", "Dark mode")),
    "apple-tools": (("终端", "文件", "通知"), ("Terminal", "Files", "Notifications")),
    "apple-metrics": (("资源监视", "训练看板"), ("Resources", "Training")),
}
ENV = Environment(loader=FileSystemLoader(ROOT / "site"), autoescape=True,
                  undefined=StrictUndefined, trim_blocks=True)
TEMPLATE = ENV.get_template("page.html")
DEMO = ENV.get_template("metric-demo.html")
RULE_DEMO = ENV.get_template("rule-demo.html")


def plain(html):
    return " ".join(unescape(re.sub("<[^>]+>", " ", html)).split())


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.strip() + "\n", encoding="utf-8", newline="\n")


def revision(filename):
    return sha256((ROOT / "assets" / filename).read_bytes()).hexdigest()[:10]


def label_metrics(match):
    """Reuse column names in compact layouts without hard-coding experiment names."""
    table = match.group()
    names = re.findall(r"<th>([^<]+)</th>", table)
    if len(names) <= 2:
        return table
    count = table.count("<td>")
    headings = [escape(unescape(n), quote=True) for n in names]
    labels = iter(headings * (count // len(headings)))
    table = re.sub("<td>", lambda _: f'<td data-column="{next(labels)}">', table)
    return table.replace('class="table"', 'class="table metric-map"', 1)


def render(lang):
    zh = lang == "zh"
    out = ROOT if zh else ROOT / "en"
    assets = "assets/" if zh else "../assets/"
    pick = 0 if zh else 1
    groups = {i: pair[pick] for i, pair in SECTIONS.items()}
    pages = [dict(id=row[0], url=row[0]+".html", title=row[1+pick], lead=row[3+pick])
             for row in PAGES]
    search = []

    def figure(match):
        alt, name = match.groups()
        file = f"{name}.webp" if name.startswith(("apple-", "android-", "lab-")) else f"{lang}-{name}.webp"
        with Image.open(ROOT / "assets" / file) as im:
            width, height = im.size
        gallery = ""
        if name in FRAME_LABELS:
            labels = "|".join(FRAME_LABELS[name][pick])
            gallery = f' data-frames="{labels}"'
        url = assets + file + "?v=" + revision(file)
        return (f'<figure{gallery}><a class="zoom" href="{url}">'
                f'<img src="{url}" width="{width}" height="{height}" '
                f'loading="lazy" decoding="async" alt="{alt}"><span aria-hidden="true">'
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
                'stroke-linecap="round"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>'
                f'</span></a><figcaption>{alt}</figcaption></figure>')

    css_rev, js_rev = revision("style.css"), revision("app.js")
    outputs = []
    for i, page in enumerate(pages):
        src = ROOT / "guide" / lang / (page["id"]+".md")
        md = src.read_text(encoding="utf-8-sig").replace(
            "(release:", f"({REPO}/releases/download/{VERSION}/")
        body = markdown(md, extensions=["tables", "attr_list", "fenced_code", "sane_lists"])
        body = re.sub(r'<p><img alt="([^"]+)" src="shot:([\w-]+)" /></p>', figure, body)
        body = body.replace("<table>", '<div class="table"><table>').replace(
            "</table>", "</table></div>")
        if page["id"] == "experiments":
            body = re.sub(r'<div class="table"><table>.*?</table></div>', label_metrics, body, flags=re.S)
        if not i:
            body = body.replace('<p><a href="https://github.com/',
                                '<p class="packages"><a href="https://github.com/', 1)
        parts = re.split(r'<h2 id="([\w-]+)">([^<]+)</h2>', body)
        toc = list(zip(parts[1::3], parts[2::3]))
        assert toc and len(toc) == body.count("<h2"), src
        if not zh:
            assert toc_ids[page["id"]] == [a for a, _ in toc], src
        else:
            toc_ids[page["id"]] = [a for a, _ in toc]
        for (anchor, title), content in zip(toc, parts[3::3]):
            search.append([page["url"]+"#"+anchor, page["title"],
                           unescape(title), plain(content)])
        outputs.append((page, toc, body))

    index = "window.sections = " + json.dumps(search, ensure_ascii=False, indent=2) + ";"
    write(out / "search.js", index)
    index_rev = sha256(index.encode("utf-8")).hexdigest()[:10]
    for i, (page, toc, body) in enumerate(outputs):
        if page["id"] == "tensorboard":
            assert '<div id="tree-example"></div>' in body
            assert body.count('<!-- metric-views -->') == 1
            body = body.replace('<!-- metric-views -->', '<div class="metric-views">')
            body = body.replace('<!-- /metric-views -->', '</div>')
            assert body.count('<!-- text-views -->') == body.count('<!-- /text-views -->') == 1
            body = body.replace('<!-- text-views -->', '<div class="metric-views text-views">')
            body = body.replace('<!-- /text-views -->', '</div>')
            demo = DEMO.render(t=lambda a, b: a if zh else b)
            demo = "\n".join(x.rstrip() for x in demo.splitlines() if x.strip())
            body = body.replace('<div id="tree-example"></div>', demo)
        if page["id"] == "processes":
            marker = '<div id="rule-demo"></div>'
            assert body.count(marker) == 1
            body = body.replace(marker, RULE_DEMO.render(t=lambda a, b: a if zh else b))
        write(out / page["url"], TEMPLATE.render(
            rule_css=revision("rule-demo.css"), rule_js=revision("rule-demo.js"),
            demo_css=revision("metric-demo.css"), demo_js=revision("metric-demo.js"),
            zh=zh, t=lambda a, b: a if zh else b, page=page, pages=pages, i=i,
            group=groups[max(n for n in groups if n <= i)], groups=groups,
            toc=toc, assets=assets, body=body, repo=REPO, version=VERSION,
            css_rev=css_rev, js_rev=js_rev, index_rev=index_rev))
    print(f"{lang}: {len(pages)} pages, {len(search)} sections")


class Check(HTMLParser):
    def __init__(self, src):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(src)

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if "id" in attr:
            assert attr["id"] not in self.ids, f"Duplicate HTML id: {attr['id']}"
            self.ids.add(attr["id"])
        for key in ("href", "src"):
            if key in attr:
                self.links.append(attr[key])


def check():
    docs = {path: Check(path.read_text(encoding="utf-8"))
            for folder in (ROOT, ROOT / "en") for path in folder.glob("*.html")}
    for path, doc in docs.items():
        for link in doc.links:
            url = urlsplit(link)
            if url.scheme == "https":
                continue
            target = (path.parent / url.path).resolve() if url.path else path
            assert not url.scheme and target.is_relative_to(ROOT) and target.is_file(), (path, link)
            if url.fragment:
                assert url.fragment in docs[target].ids, (path, link)
    print(f"Checked {sum(len(d.links) for d in docs.values())} links and assets")


if __name__ == "__main__":
    toc_ids = {}
    render("zh")
    render("en")
    check()
