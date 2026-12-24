const $ = s => document.querySelector(s);
const zh = document.documentElement.lang.startsWith('zh');
const finder = $('#finder');
const input = $('#finder input');
const results = $('#results');
const preview = $('#preview');
const menu = $('#menu');

function toggleMenu(open) {
  $('#nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!$('#nav').classList.contains('open'));
window.matchMedia('(max-width:820px)').addEventListener('change', () => toggleMenu(false));

const language = $('#lang');
const target = language.getAttribute('href');
const syncHash = () => language.setAttribute('href', target + location.hash);
window.addEventListener('hashchange', syncHash);
syncHash();

const sections = Array.from(document.querySelectorAll('article h2'));
const toc = document.querySelectorAll('aside a[href^="#"]');
function current() {
  const i = sections.filter(h => h.getBoundingClientRect().top <= 110).length;
  const bottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
  toc.forEach((a, n) => a.classList.toggle('active', n === (bottom ? toc.length-1 : Math.max(i-1, 0))));
}
window.addEventListener('scroll', current, {passive:true});
window.addEventListener('resize', current);
current();

function showResults() {
  const query = input.value.trim().toLowerCase();
  const words = query.split(/\s+/);
  const found = [];
  for (const [url,page,heading,body] of window.sections) {
    const title = page+' · '+heading;
    const haystack = (title+' '+body).toLowerCase();
    if (!words.every(w => haystack.includes(w))) continue;
    const score = words.reduce((n,w) => n + (heading.toLowerCase().includes(w) ? 3 :
      page.toLowerCase().includes(w) ? 2 : 1),0);
    const start = Math.max(0, body.toLowerCase().indexOf(words[0])-24);
    const a = document.createElement('a');
    a.href = url;
    a.textContent = title;
    const snippet = document.createElement('small');
    snippet.textContent = (start ? '…' : '') + body.slice(start,start+105) +
      (body.length>start+105 ? '…' : '');
    a.append(snippet);
    a.onclick = () => finder.close();
    found.push({score,a});
  }
  results.replaceChildren(...found.sort((a,b) => b.score-a.score).map(row => row.a));
  if (!found.length) results.textContent = zh ? '没有匹配结果，请试试其他关键词。' : 'No matches. Try another keyword.';
  results.scrollTop = 0;
}
function search() {
  toggleMenu(false);
  showResults();
  finder.showModal();
  input.select();
}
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
  if (e.key === 'Escape') toggleMenu(false);
});
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('button').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); };
});
document.querySelectorAll('.zoom').forEach(a => {
  a.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const img = $('#preview img');
    img.src = a.href;
    img.alt = a.firstElementChild.alt;
    img.onclick = () => preview.close();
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
