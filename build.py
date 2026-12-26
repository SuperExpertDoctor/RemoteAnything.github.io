"""Render and check the static site. Run with Python 3.10+."""
from html import unescape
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
VERSION = "v1.5.0"
SECTIONS = {
    0: ("入门指南", "Getting started"),
    3: ("服务器工作区", "Workspace"),
    11: ("参考", "Reference"),
}
PAGES = [
    ("index", "快速上手", "Quick start",
     "通过 SSH 连接 Linux 服务器，查看远端 Git 提交和 TensorBoard 训练曲线。",
     "Connect to a Linux server over SSH, explore Git history and open TensorBoard charts."),
    ("install", "下载与安装", "Installation",
     "选择适合你的 Windows 或 Linux 版本，并检查远端环境。",
     "Choose a desktop package for Windows or Linux and check the remote host."),
    ("ssh", "SSH 与服务器管理", "SSH & servers",
     "配置三种登录方式，保存连接，批量打开服务器工作区。",
     "Sign in, save profiles and open several servers in separate tabs."),
    ("resources", "资源监视与 GPU 雷达", "Resources & GPU radar",
     "查看利用率、网速和磁盘数据，筛选多台服务器上的空闲 GPU。",
     "Read utilization, network and storage metrics and find idle GPUs across servers."),
    ("tensorboard", "TensorBoard", "TensorBoard",
     "在内置看板比较训练曲线，也可通过 SSH 转发到本机浏览器访问完整 TensorBoard。",
     "Compare training metrics in the dashboard or use an SSH tunnel to open TensorBoard in your browser."),
    ("research", "科研工具", "Research tools",
     "保存实验快照，预览数据，核查检查点并按 GPU 资源调度脚本。",
     "Capture experiments, inspect data and checkpoints, and queue jobs with GPU limits."),
    ("processes", "进程监视与任务管理", "Processes & tasks",
     "在进程监视中跟踪训练任务，在任务管理中检查端口和处理进程。",
     "Track training jobs in the process monitor and inspect ports in task management."),
    ("files", "终端与文件传输", "Terminal & files",
     "用 Bash 定位远端目录，通过 SFTP 上传代码或取回训练结果。",
     "Navigate remote folders with Bash and move scripts and model weights over SFTP."),
    ("git-graph", "Git Graph", "Git Graph",
     "通过 SSH 浏览提交与差异，订阅新提交和成功推送，按需核对 GitHub 分支。",
     "Explore commits and diffs over SSH, watch commits and pushes, and check GitHub branches on demand."),
    ("prompts", "Prompt Template", "Prompt Template",
     "在本机准备 SSH 和 TensorBoard 提示词，选择要分享的连接信息。",
     "Prepare SSH and TensorBoard prompts locally and choose which details to share."),
    ("mobile", "移动端", "Mobile",
     "连接手机上的 SSH 工作区，查看资源、训练曲线和小窗，使用终端和传输文件。",
     "Open an SSH workspace on your phone, follow resources and training metrics, and transfer files."),
    ("settings", "设置、托盘与日志", "Settings, tray & logs",
     "调整界面和关闭行为，管理登录凭据、本地存档与日志容量。",
     "Configure the desktop, credentials, data storage and session log limits."),
    ("help", "常见问题", "Troubleshooting",
     "从连接、采样和事件文件入手，定位工作区中常见的问题。",
     "Check the connection, resource samples and event files to narrow down problems."),
]
TEMPLATE = Environment(loader=FileSystemLoader(ROOT / "site"), autoescape=True,
                       undefined=StrictUndefined).get_template("page.html")


def plain(html):
    return " ".join(unescape(re.sub("<[^>]+>", " ", html)).split())


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.strip() + "\n", encoding="utf-8", newline="\n")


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
        file = f"{lang}-{name}.webp"
        with Image.open(ROOT / "assets" / file) as im:
            width, height = im.size
        return (f'<figure><a class="zoom" href="{assets}{file}">'
                f'<img src="{assets}{file}" width="{width}" height="{height}" '
                f'loading="lazy" alt="{alt}"></a><figcaption>{alt}</figcaption></figure>')

    for i, page in enumerate(pages):
        src = ROOT / "guide" / lang / (page["id"]+".md")
        md = src.read_text(encoding="utf-8-sig").replace(
            "(release:", f"({REPO}/releases/download/{VERSION}/")
        body = markdown(md, extensions=["tables", "attr_list", "fenced_code"])
        body = re.sub(r'<p><img alt="([^"]+)" src="shot:([\w-]+)" /></p>', figure, body)
        body = body.replace("<table>", '<div class="table"><table>').replace(
            "</table>", "</table></div>")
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
        write(out / page["url"], TEMPLATE.render(
            zh=zh, t=lambda a, b: a if zh else b, page=page, pages=pages, i=i,
            groups=groups, toc=toc, assets=assets, body=body, repo=REPO, version=VERSION))
    write(out / "search.js", "window.sections = " +
          json.dumps(search, ensure_ascii=False, indent=2) + ";")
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
