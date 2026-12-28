(() => {
  "use strict";
  const root = document.getElementById("rule-example");
  if (!root) return;
  const $ = id => root.querySelector("#rd-" + id);
  const zh = document.documentElement.lang.startsWith("zh");
  const t = (a, b) => zh ? a : b;
  const buttons = root.querySelectorAll("[data-scene]");
  const slider = $("slider"), duration = $("duration");
  let mode = "rise";

  // 37 readings over three minutes. Missing readings break the line and timer.
  function samples() {
    return Array.from({length: 37}, (_, i) => {
      const noise = Math.sin(i * 1.9) * 0.3;
      if (mode === "steady") return 26 + Math.cos(i * 0.5) + noise;
      if (mode === "spike") return 27 + Math.max(0, 1 - Math.abs(i - 19) / 3) * 17 + noise;
      if (mode === "gap" && i >= 20 && i <= 25) return null;
      if (i < 12) return 26 + i / 2 + noise;
      return i === 36 ? 42.6 : 32.7 + (i - 12) * 0.41 + noise;
    });
  }

  function update() {
    const values = samples(), limit = Number(slider.value), hold = Number(duration.value);
    const x = i => (600 * i / 36).toFixed(1);
    const y = v => ((50 - v) * 5).toFixed(1);
    let line = "", fill = "", since = null, first = null;
    let longest = 0, elapsed = 0, peak = 0;
    values.forEach((v, i) => {
      if (v === null || v <= limit) since = null;
      else if (since === null) since = i;
      elapsed = since === null ? 0 : (i - since) * 5;
      longest = Math.max(longest, elapsed);
      if (v === null) return;
      peak = Math.max(peak, v);
      if (first === null) {
        first = i;
        line += "M";
        fill += "M" + x(i) + " 150L";
      } else {
        line += "L";
        fill += "L";
      }
      const point = x(i) + " " + y(v);
      line += point;
      fill += point;
      if (values[i + 1] == null) {
        fill += "L" + x(i) + " 150Z";
        first = null;
      }
    });
    $("trace").setAttribute("d", line);
    $("fill").setAttribute("d", fill);
    $("break").setAttribute("d", mode === "gap" ? "M" + x(19) + " 0H" + x(26) + "V150H" + x(19) + "Z" : "");
    $("blind").hidden = mode !== "gap";
    $("limit").setAttribute("d", "M0 " + y(limit) + "H600");

    const last = values[values.length - 1];
    const hit = elapsed >= hold;
    $("last").textContent = last.toFixed(1) + " GiB";
    $("time").textContent = elapsed + " s";
    $("number").textContent = limit + " GiB";
    slider.setAttribute("aria-valuetext", limit + " GiB");
    $("state").dataset.hit = String(hit);
    let state, hint;
    if (hit) {
      state = t("待复核", "Review");
      hint = t("连续超限 " + elapsed + " 秒，已达到复核条件。", "The job has exceeded the limit for " + elapsed + " seconds and needs review.");
    } else if (last > limit) {
      state = t("计时中", "Timing");
      hint = t("还需连续超限 " + (hold - elapsed) + " 秒。", "Needs " + (hold - elapsed) + " more seconds above the limit.");
    } else if (longest >= hold) {
      state = t("已恢复", "Recovered");
      hint = t("曾达到触发条件，当前读数已回落。", "A previous interval qualified. The latest value is back within the limit.");
    } else if (peak > limit) {
      state = t("未触发", "No alert");
      hint = t("最长连续超限 " + longest + " 秒，未达到持续时间。", "The longest uninterrupted interval above the limit lasted " + longest + " seconds.");
    } else {
      state = t("正常", "Normal");
      hint = t("全部读数都在阈值以内。", "All readings are within the limit.");
    }
    if (mode === "gap") hint = t("灰色区间没有采样，恢复后重新计时。", "The shaded gap resets the timer. ") + hint;
    $("state").textContent = state;
    $("note").textContent = hint;
    for (const button of buttons) button.setAttribute("aria-pressed", String(mode === button.dataset.scene));
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      mode = button.dataset.scene;
      update();
    });
  }
  slider.addEventListener("input", update);
  duration.addEventListener("change", update);
  $("reset").addEventListener("click", () => {
    mode = "rise";
    slider.value = "32";
    duration.value = "120";
    update();
  });
  update();
})();
