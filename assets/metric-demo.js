// This interactive manual example uses fixed observations and needs no SSH session.
(() => {
  const demo = document.querySelector('.metric-demo');
  if (!demo) return;
  const branches = [...demo.querySelectorAll('[data-branch]')];
  const leaves = [...demo.querySelectorAll('[data-tag]')];
  const boxes = [...demo.querySelectorAll('input')];
  const folds = [...demo.querySelectorAll('[data-fold]')];
  const charts = [...demo.querySelectorAll('[data-chart]')];
  const samples = {
    env_return: [2, 2.2, 3.8, 3, 5, 4.8, 5.9, 5.4, 6.2, 6, 6.7, 6.1, 6.4, 8.2, 7.8, 9, 8.6, 8.8, 8.3, 9.3, 9, 9.8, 9.3, 10.6, 9.4, 10.2, 9.1, 11, 10, 10.88],
    total_return: [3.2, 4.8, 3.9, 5.4, 6, 5.8, 7.7, 6.9, 8.4, 8.9, 8.4, 9.4, 10.3, 9.8, 10.6, 11.5, 10.4, 12.2, 11.8, 12.9, 11.7, 12.4, 13.4, 12.7, 13.3, 12.6, 13.8, 12.9, 13.6, 14.47],
    progress: [0, .25, .5, .75, 1],
  };
  for (const chart of charts) {
    const series = samples[chart.dataset.chart];
    const max = Math.max(...series);
    chart.querySelector('strong').textContent = series[series.length - 1].toFixed(2);
    chart.querySelector('polyline').setAttribute('points', series.map((v, i) =>
      [i * 320 / (series.length - 1), 63 - v * 57 / max].join(',')).join(' '));
  }
  function expand(toggle, expanded) {
    document.getElementById(toggle.getAttribute('aria-controls')).hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
  }
  function render(active) {
    const selected = new Set(boxes.filter(box => box.checked).map(box => box.value));
    for (const chart of charts) chart.hidden = !selected.has(chart.dataset.chart);
    for (const item of [...branches, ...leaves]) {
      item.setAttribute('aria-pressed', String(item === active));
    }
    for (const box of boxes) box.disabled = box.checked && selected.size === 1;
  }
  function choose(item) {
    const branch = item.dataset.branch;
    const group = branch && document.getElementById('group-' + branch);
    if (group) expand(item.previousElementSibling, true);
    for (const box of boxes) box.checked = group ? group.contains(box) : box.value === item.dataset.tag;
    render(item);
  }
  function reset() {
    for (const toggle of folds) expand(toggle, true);
    choose(branches[1]);
  }
  for (const toggle of folds) toggle.onclick = () => expand(toggle, toggle.getAttribute('aria-expanded') !== 'true');
  for (const item of [...branches, ...leaves]) item.onclick = () => choose(item);
  for (const box of boxes) box.onchange = () => render(null);
  demo.querySelector('[data-reset]').onclick = reset;
  reset();
  demo.hidden = false;
})();
