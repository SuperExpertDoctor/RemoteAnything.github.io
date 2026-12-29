const $ = s => document.querySelector(s);
const zh = document.documentElement.lang.startsWith('zh');
const finder = $('#finder');
const input = $('#finder input');
const results = $('#results');
const preview = $('#preview');
const menu = $('#menu');
const chapters = $('#chapters');
const nav = $('#nav');
const layout = $('.layout');
const compact = $('.compact');
const narrow = window.matchMedia('(max-width:880px)');
const dark = window.matchMedia('(prefers-color-scheme:dark)');
const theme = $('#theme');

function setTheme(value) {
  document.documentElement.dataset.theme = value;
  theme.setAttribute('aria-pressed', String(value === 'dark'));
}
const preferred = () => dark.matches ? 'dark' : 'light';
let manual = document.documentElement.dataset.theme;
setTheme(manual || preferred());
dark.onchange = () => { if (!manual) setTheme(preferred()); };
theme.onclick = () => {
  manual = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(manual);
  try { localStorage.setItem('ra-doc-theme', manual); } catch {}
};

// Reuse the chapter list inside a modal drawer on narrow screens.
function placeNavigation() {
  if (narrow.matches) chapters.append(nav);
  else {
    chapters.close();
    layout.prepend(nav);
    const link = nav.querySelector('[aria-current=page]');
    if (link.offsetTop + link.offsetHeight > nav.clientHeight)
      nav.scrollTop = link.offsetTop - nav.clientHeight / 2;
  }
}
narrow.onchange = placeNavigation;
placeNavigation();
menu.onclick = () => {
  chapters.showModal();
  nav.querySelector('[aria-current=page]').scrollIntoView({block:'nearest'});
};
compact.querySelectorAll('a').forEach(a => {
  a.onclick = () => { compact.open = false; };
});
const language = $('#lang');
const target = language.getAttribute('href');
const syncHash = () => language.setAttribute('href', target + location.hash);
window.addEventListener('hashchange', syncHash);
syncHash();

const headings = Array.from(document.querySelectorAll('article h2'));
const toc = document.querySelectorAll('.outline a');
let pending = false;
let active = -1;
function current() {
  pending = false;
  const bottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 3;
  const index = bottom ? toc.length - 1 :
    Math.max(0, headings.filter(h => h.getBoundingClientRect().top <= 116).length - 1);
  if (index === active) return;
  toc[active]?.removeAttribute('aria-current');
  active = index;
  toc[index].setAttribute('aria-current', 'location');
}
function trackSection() {
  if (!pending) requestAnimationFrame(current);
  pending = true;
}
window.addEventListener('scroll', trackSection, {passive:true});
window.addEventListener('resize', trackSection);
current();

const statusLine = $('#matches');
const entries = (window.sections || []).map(([url, page, heading, body]) => ({
  url, title:page + ' · ' + heading, body,
  headingKey:heading.toLowerCase(), pageKey:page.toLowerCase(), bodyKey:body.toLowerCase()
}));
function showResults() {
  const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = [];
  for (const row of entries) {
    const ranks = words.map(w => row.headingKey.includes(w) ? 3 :
      row.pageKey.includes(w) ? 2 : row.bodyKey.includes(w) ? 1 : 0);
    if (!ranks.includes(0)) found.push({row, score:ranks.reduce((a,b) => a+b, 0)});
    if (!words.length && found.length === 6) break;
  }
  results.replaceChildren();
  for (const {row} of found.sort((a,b) => b.score-a.score)) {
    const a = document.createElement('a');
    a.href = row.url;
    a.textContent = row.title;
    if (words.length) {
      const start = Math.max(0, row.bodyKey.indexOf(words[0]) - 24);
      const snippet = document.createElement('small');
      snippet.textContent = (start ? '…' : '') + row.body.slice(start,start+110) +
        (row.body.length > start+110 ? '…' : '');
      a.append(snippet);
    }
    a.onclick = () => finder.close();
    results.append(a);
  }
  if (!words.length) statusLine.textContent = zh ? '快速上手' : 'Quick start';
  else if (!found.length) statusLine.textContent = zh ? '没有匹配结果，请试试其他关键词。' : 'No matches. Try another keyword.';
  else statusLine.textContent = zh ? '找到 ' + found.length + ' 个章节' :
    found.length + (found.length === 1 ? ' section' : ' sections');
  results.scrollTop = 0;
}
function search() {
  showResults();
  finder.showModal();
  input.select();
}
if (/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd').textContent = '⌘ K';
$('#search').onclick = search;
input.oninput = showResults;
finder.onkeydown = e => {
  if (e.isComposing) return;
  if (e.key === 'Enter' && e.target === input) return results.firstElementChild?.click();
  if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  if (e.target === input) results.firstElementChild?.focus();
  else if (e.key === 'ArrowUp') (e.target.previousElementSibling || input).focus();
  else (e.target.nextElementSibling || input).focus();
};
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (!$('dialog[open]')) search();
  }
});
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('.close,button:not(#scale)').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); };
});

// A single image carries the entire desktop group. On narrow screens,
// expose each equal-width frame as a scroll-snap target with its own label.
document.querySelectorAll('figure[data-frames]').forEach(figure => {
  const labels = figure.dataset.frames.split('|');
  const original = figure.querySelector('.zoom');
  const source = original.querySelector('img');
  const width = Math.round(Number(source.getAttribute('width')) / labels.length);
  const height = Number(source.getAttribute('height'));
  const controls = document.createElement('div');
  controls.className = 'switcher';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', zh ? '切换截图' : 'Select screen');
  const strip = document.createElement('div');
  strip.className = 'strip';
  function selected(index) {
    Array.from(controls.children).forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
    });
  }
  labels.forEach((label, i) => {
    const button = document.createElement('button');
    button.textContent = label;
    const tile = original.cloneNode(true);
    tile.classList.add('frame');
    const image = tile.querySelector('img');
    image.width = width;
    image.alt = label + ' · ' + source.alt;
    image.style.aspectRatio = width + '/' + height;
    image.style.objectPosition = (i * 100 / (labels.length - 1)) + '% center';
    button.onclick = () => {
      strip.scrollLeft = i * strip.clientWidth;
      selected(i);
    };
    controls.append(button);
    strip.append(tile);
  });
  strip.onscroll = () => {
    if (strip.clientWidth) selected(Math.round(strip.scrollLeft / strip.clientWidth));
  };
  selected(0);
  original.after(controls, strip);
});

const picture = $('#preview img');
const scale = $('#scale');
const pane = $('.picture');
scale.onclick = () => {
  const large = preview.classList.toggle('large');
  scale.setAttribute('aria-pressed', String(large));
  if (large) pane.scrollTo((pane.scrollWidth-pane.clientWidth)/2, 0);
};
picture.onclick = () => scale.click();
preview.onclose = () => {
  if (preview.open) return;
  preview.classList.remove('large', 'single');
  picture.removeAttribute('style');
  scale.setAttribute('aria-pressed', 'false');
  picture.removeAttribute('src');
};
document.querySelectorAll('.zoom').forEach(a => {
  a.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const source = a.querySelector('img');
    if (a.classList.contains('frame')) {
      preview.classList.add('single');
      picture.style.objectPosition = source.style.objectPosition;
      picture.style.aspectRatio = source.style.aspectRatio;
      picture.style.setProperty('--full-width', source.getAttribute('width') + 'px');
    }
    picture.src = a.href;
    picture.alt = source.alt;
    $('#caption').textContent = source.alt;
    preview.showModal();
  };
});
document.querySelectorAll('pre code').forEach(code => {
  const button = document.createElement('button');
  const label = zh ? '复制' : 'Copy';
  button.textContent = label;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      button.textContent = zh ? '已复制' : 'Copied';
    } catch {
      window.getSelection().selectAllChildren(code);
      button.textContent = zh ? '已选中，请手动复制' : 'Selected. Copy manually.';
    }
    setTimeout(() => button.textContent = label,2000);
  };
  code.before(button);
});

// Figures stay readable in document order if scripting is unavailable.
document.querySelectorAll('.metric-views').forEach(group => {
  const figures = Array.from(group.querySelectorAll('figure'));
  const textViews = group.classList.contains('text-views');
  if (figures.length !== (textViews ? 4 : 6)) return;
  const controls = document.createElement('div');
  controls.className = 'viewer-controls';
  const caption = document.createElement('span');
  caption.className = 'viewer-live';
  caption.setAttribute('role', 'status');
  const selected = [0, 0];
  const entries = textViews ? [
    [zh ? '文本示例' : 'Text examples',
      zh ? ['配置对比', '仅看差异', '评估明细', '原文'] : ['Compare', 'Differences', 'Records', 'Original']]
  ] : [
    [zh ? '查看内容' : 'Metric', zh ? ['综合指标', '同步回放', '超参数'] : ['Overview', 'Replay', 'HParams']],
    [zh ? '显示方式' : 'Viewer', zh ? ['内置看板', 'TensorBoard'] : ['Dashboard', 'TensorBoard']]
  ];
  function show() {
    const target = textViews ? selected[0] : selected[0] * 2 + selected[1];
    figures.forEach((fig, i) => { fig.hidden = i !== target; });
    caption.textContent = figures[target].querySelector('figcaption').textContent;
    Array.from(controls.children).forEach((row, i) => {
      Array.from(row.children).forEach((button, j) => {
        button.setAttribute('aria-pressed', String(j === selected[i]));
      });
    });
  }
  entries.forEach(([title, names], i) => {
    const row = document.createElement('div');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', title);
    names.forEach((name, j) => {
      const button = document.createElement('button');
      button.textContent = name;
      button.type = 'button';
      button.onclick = () => { selected[i] = j; show(); };
      button.onkeydown = e => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault();
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? names.length - 1 :
          (j + (e.key === 'ArrowLeft' ? -1 : 1) + names.length) % names.length;
        row.children[next].focus();
        row.children[next].click();
      };
      row.append(button);
    });
    controls.append(row);
  });
  group.prepend(controls);
  group.append(caption);
  show();
});
