(function () {
  let DATA = window.MEMORY_DATA || null;
  let A = DATA ? DATA.aName : "";
  let B = DATA ? DATA.bName : "";
  let entries = DATA && DATA.entries ? DATA.entries.slice() : []; // chronological

  let filter = "all";
  let activeKeyword = "";
  let searchQ = "";
  let visibleIds = [];
  let currentId = null;

  const $ = (id) => document.getElementById(id);
  const hasData = () => !!(DATA && DATA.entries && DATA.entries.length);

  function setData(d) {
    DATA = d;
    A = d.aName;
    B = d.bName;
    entries = (d.entries || []).slice();
  }

  /* ---------- cover ---------- */
  function paintCover() {
    // 歌单名 / 日记本名只存在于数据里，页面上不硬编码
    if (DATA && DATA.playlist) {
      $("coverKicker").textContent = DATA.playlist;
      $("barMark").textContent = DATA.playlist;
    }
    if (!hasData()) {
      $("coverStats").innerHTML =
        `<div class="stat"><strong>还没有数据</strong><span>复制 data.sample.js 改名为 data.js，或直接导入 Markdown 日记</span></div>`;
      $("enterBtn").disabled = true;
      return;
    }
    $("enterBtn").disabled = false;
    const days = entries.length;
    const both = entries.filter((e) => e.both).length;
    const talk = entries.filter((e) => e.thread && e.thread.length).length;
    $("coverStats").innerHTML =
      `<div class="stat"><strong>${days}</strong><span>个日子</span></div>` +
      `<div class="stat"><strong>${both}</strong><span>天都写了</span></div>` +
      `<div class="stat"><strong>${talk}</strong><span>天有人回复</span></div>`;
  }

  function enterApp() {
    $("cover").classList.add("hidden");
    $("app").classList.remove("hidden");
    requestAnimationFrame(() => {
      renderMap();
      renderKeywords();
      renderMiniStats();
      updateBar();
    });
  }

  $("enterBtn").addEventListener("click", () => {
    if (!hasData()) return;
    enterApp();
  });

  $("randomBtn").addEventListener("click", () => {
    const pool = visibleIds.length ? visibleIds : entries.map((e) => e.id);
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openDay(pick);
  });

  function fortuneBadge(kind) {
    const map = {
      lucky: ["偏幸运", "fortune-lucky"],
      "mostly-lucky": ["大体顺利", "fortune-ok"],
      mixed: ["好坏参半", "fortune-mixed"],
      "mostly-unlucky": ["有点背", "fortune-bad"],
      unlucky: ["今日不宜", "fortune-unlucky"],
    };
    const pair = map[kind] || map.mixed;
    return `<span class="fortune-pill ${pair[1]}">${pair[0]}</span>`;
  }

  function renderFortune(e) {
    const f = e.fortune;
    if (!f) return "";
    return (
      `<div class="nongli">` +
      `<div class="nongli-head">` +
      `<span class="nongli-title">这一日黄历</span>` +
      fortuneBadge(f.kind) +
      `</div>` +
      `<p class="nongli-note">${escapeHtml(f.note)}</p>` +
      `<div class="nongli-grid">` +
      `<div><span class="nongli-label">宜</span><span class="nongli-yi">${escapeHtml((f.yi || []).join(" · ") || "随心")}</span></div>` +
      `<div><span class="nongli-label ji">忌</span><span>${escapeHtml((f.ji || []).join(" · ") || "无")}</span></div>` +
      `</div>` +
      `</div>`
    );
  }

  function renderMiniStats() {
    if (!hasData()) return;
    const s = DATA.stats || {};
    const box = $("miniStats");
    if (!box) return;
    const d = (s.maxThreadDate || "").slice(5).replace("-", "/");
    const parts = [
      `两人都写 ${s.bothDays || 0} 天`,
      `有人回复 ${s.replyDays || 0} 天`,
      `偏幸运 ${s.luckyDays || 0} 天`,
      `有点背 ${s.unluckyDays || 0} 天`,
    ];
    if (d && s.maxThread) {
      parts.push(`聊得最多 ${d} · ${s.maxThread} 条`);
    }
    box.innerHTML = parts
      .map((t) => `<span class="mini-item">${escapeHtml(t)}</span>`)
      .join('<span class="mini-sep">·</span>');
  }

  /* ---------- filters / search / keywords ---------- */
  function matches(e) {
    if (filter === "both" && !e.both) return false;
    if (filter === "talk" && !(e.thread && e.thread.length)) return false;
    if (filter === "special" && !e.special) return false;
    if (filter === "lucky") {
      const k = e.fortune && e.fortune.kind;
      if (k !== "lucky" && k !== "mostly-lucky") return false;
    }
    if (filter === "unlucky") {
      const k = e.fortune && e.fortune.kind;
      if (k !== "unlucky" && k !== "mostly-unlucky") return false;
    }

    if (activeKeyword) {
      const blob = blobOf(e);
      if (!blob.includes(activeKeyword)) return false;
    }

    if (searchQ) {
      const blob = blobOf(e).toLowerCase();
      if (!blob.includes(searchQ)) return false;
    }
    return true;
  }

  function blobOf(e) {
    return [e.date, e.aText, e.bText, (e.keywords || []).join(" ")]
      .concat((e.thread || []).map((t) => t.text))
      .join(" ");
  }

  document.querySelectorAll(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filter = btn.dataset.filter || "all";
      // 地图若被清空/异常，重建后再筛选
      if (!$("map").querySelector(".day")) renderMap();
      else applyFilter();
    });
  });

  $("search").addEventListener("input", (e) => {
    searchQ = (e.target.value || "").trim().toLowerCase();
    applyFilter();
  });

  function renderKeywords() {
    const box = $("keywordChips");
    const list = ((DATA && DATA.keywords) || []).slice(0, 30);
    if (!list.length) {
      box.innerHTML = "";
      return;
    }
    const max = Math.max(...list.map((k) => k.count), 1);
    const min = Math.min(...list.map((k) => k.count), max);

    function sizeOf(count) {
      const t = (count - min) / Math.max(max - min, 1);
      return Math.round(13 + Math.pow(t, 1.15) * 23); // 13–36，大小对比拉开
    }
    function toneOf(count) {
      const t = (count - min) / Math.max(max - min, 1);
      return t > 0.6 ? "tone-hot" : t > 0.3 ? "tone-mid" : "tone-cool";
    }
    // rough width: CJK ~1em, latin/digits ~0.55em, plus count chip
    function widthOf(k) {
      const size = sizeOf(k.count);
      const digitW = String(k.count).length * size * 0.42;
      return size * k.word.length * 0.95 + digitW + size * 0.55;
    }

    const sorted = list.slice().sort((a, b) => b.count - a.count);
    // interleave: put large words on alternating rows so lines stay full
    const rows = [[], [], []];
    const rowW = [0, 0, 0];
    sorted.forEach((k) => {
      // pick the currently shortest row
      let mi = 0;
      for (let r = 1; r < rows.length; r++) if (rowW[r] < rowW[mi]) mi = r;
      rows[mi].push(k);
      rowW[mi] += widthOf(k);
    });

    box.innerHTML = rows
      .filter((r) => r.length)
      .map((row) => {
        const words = row
          .map((k) => {
            const size = sizeOf(k.count);
            const tone = toneOf(k.count);
            const rot = Math.round((hash(k.word) - 0.5) * 14);        // -7…7°
            const dy = Math.round((hash(k.word + "~y") - 0.5) * 10);  // -5…5px 错落
            return (
              `<button type="button" class="wc-word ${tone}" data-kw="${escapeAttr(k.word)}"` +
              ` style="font-size:${size}px;--rot:${rot}deg;--dy:${dy}px"` +
              ` title="${escapeAttr(k.word)} · ${k.count} 天">` +
              escapeHtml(k.word) +
              `<span class="wc-n">${k.count}</span>` +
              `</button>`
            );
          })
          .join("");
        return `<div class="wc-row">${words}</div>`;
      })
      .join("");

    box.querySelectorAll(".wc-word").forEach((chip) => {
      chip.addEventListener("click", () => {
        const w = chip.dataset.kw;
        if (activeKeyword === w) {
          activeKeyword = "";
          chip.classList.remove("active");
          $("clearKw").classList.add("hidden");
        } else {
          activeKeyword = w;
          box.querySelectorAll(".wc-word").forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
          $("clearKw").classList.remove("hidden");
        }
        applyFilter();
      });
    });
  }

  $("clearKw").addEventListener("click", () => {
    activeKeyword = "";
    $("clearKw").classList.add("hidden");
    $("keywordChips").querySelectorAll(".wc-word").forEach((c) => c.classList.remove("active"));
    applyFilter();
  });

  /* ---------- map: timeline layout ---------- */
  function parseTs(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function monthLabel(ts) {
    const d = new Date(ts);
    return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  function monthKey(dateStr) {
    return dateStr.slice(0, 7); // YYYY-MM
  }

  function renderMap() {
    const map = $("map");
    const axis = $("mapAxis");
    map.innerHTML = "";
    axis.innerHTML = "";

    if (!entries.length) return;

    // collect continuous month columns
    const months = [];
    const seen = new Set();
    entries.forEach((e) => {
      const k = monthKey(e.date);
      if (!seen.has(k)) {
        seen.add(k);
        months.push(k);
      }
    });
    months.sort();

    const W = map.clientWidth || 900;
    const padL = 28;
    const padR = 28;
    const padT = 18;
    const padB = 30;
    const colCount = months.length;
    const colW = (W - padL - padR) / Math.max(colCount, 1);

    // month axis: labels pinned to column centers (thin out when tight)
    axis.innerHTML = "";
    months.forEach((k, i) => {
      if (colW < 52 && i % 2 === 1 && i !== colCount - 1) return;
      const x = padL + i * colW + colW / 2;
      const s = document.createElement("span");
      s.textContent = k.replace("-", ".");
      s.style.left = x + "px";
      axis.appendChild(s);
    });

    // height: fill the viewport (one-page layout); slots compress as needed
    const H = Math.max(map.clientHeight || 620, 460);
    map.style.minHeight = H + "px";

    // vertical guides
    months.forEach((k, i) => {
      const x = padL + i * colW + colW / 2;
      const g = document.createElement("div");
      g.style.cssText = `position:absolute;left:${x}px;top:${padT}px;bottom:${padB}px;width:1px;background:rgba(244,236,224,0.05);pointer-events:none;`;
      map.appendChild(g);
    });

    // group by month, place in column with beeswarm
    const byMonth = {};
    entries.forEach((e) => {
      const k = monthKey(e.date);
      (byMonth[k] = byMonth[k] || []).push(e);
    });

    months.forEach((k, mi) => {
      const list = (byMonth[k] || []).slice().sort((a, b) => a.date.localeCompare(b.date));
      const cx = padL + mi * colW + colW / 2;
      const innerTop = padT + 12;
      const innerBot = H - padB - 12;
      const slotH = (innerBot - innerTop) / Math.max(list.length, 1);

      list.forEach((e, idx) => {
        // base vertical stack; horizontal beeswarm offset
        let y = innerTop + slotH * idx + slotH / 2;
        // x offset: her left, me right, both center — then slight hash jitter
        let xOff = 0;
        if (e.both) xOff = 0;
        else if (e.aText && !e.bText) xOff = -colW * 0.18;
        else if (e.bText && !e.aText) xOff = colW * 0.18;
        xOff += (hash(e.id) - 0.5) * Math.min(colW * 0.22, 22);

        // resolve collisions within column
        let x = cx + xOff;
        const size = 8 + (e.importance || 1) * 1.5;
        const hasTalk = e.thread && e.thread.length > 0;
        const kindClass = e.both ? "both" : e.aText && !e.bText ? "her" : "me";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `day ${kindClass}${hasTalk ? " talk" : ""}${e.special ? " special" : ""}`;
        btn.style.left = x + "px";
        btn.style.top = y + "px";
        btn.style.zIndex = String(1 + idx);
        btn.dataset.id = e.id;
        btn.dataset.kind = kindClass;
        btn.dataset.talk = hasTalk ? "1" : "0";
        btn.setAttribute("role", "listitem");
        btn.setAttribute(
          "aria-label",
          `${e.date}${e.both ? " 两人都写了" : ""}${hasTalk ? " 有人回复" : ""}`
        );

        // 五角星
        const starSize = Math.round(size * 1.35);
        const core = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        core.setAttribute("class", "day-core day-star");
        core.setAttribute("viewBox", "0 0 24 24");
        core.setAttribute("width", String(starSize));
        core.setAttribute("height", String(starSize));
        core.setAttribute("aria-hidden", "true");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute(
          "d",
          "M12 2.2l2.9 6.4 7 .7-5.3 4.7 1.5 6.9L12 17.5 5.9 20.9l1.5-6.9L2.1 9.3l7-.7L12 2.2z"
        );
        core.appendChild(path);
        btn.appendChild(core);

        const lab = document.createElement("span");
        lab.className = "day-label";
        lab.textContent = e.date.slice(8) + "日";
        btn.appendChild(lab);

        btn.addEventListener("click", () => openDay(e.id));
        map.appendChild(btn);
      });
    });

    applyFilter();

    // 自校验：布局宽度若在渲染后变化（窗口初始化/缩放竞态），自动重排一次
    requestAnimationFrame(() => {
      const wNow = map.clientWidth || 0;
      if (!renderMap._fixing && wNow > 0 && Math.abs(wNow - W) > 2) {
        renderMap._fixing = true;
        renderMap();
        renderMap._fixing = false;
      }
    });
  }

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  }

  function applyFilter() {
    const map = $("map");
    const points = map.querySelectorAll(".day");
    if (!points.length) {
      visibleIds = [];
      updateBar(0);
      return;
    }

    // 先全部点亮，再按条件压暗，避免残留 dim
    visibleIds = [];
    let shown = 0;
    points.forEach((p) => {
      const e = entries.find((x) => x.id === p.dataset.id);
      if (!e) {
        p.classList.add("dim");
        return;
      }
      const ok = matches(e);
      p.classList.toggle("dim", !ok);
      p.classList.toggle("lit", ok);
      if (ok) {
        shown++;
        visibleIds.push(e.id);
      }
    });

    $("mapEmpty").classList.toggle("hidden", shown > 0);
    if (currentId && !visibleIds.includes(currentId)) closeDrawer();
    updateBar(shown);
  }

  function updateBar(shown) {
    const n = shown == null ? entries.length : shown;
    let extra = "";
    const labels = {
      all: "",
      both: "两人都写",
      talk: "有人回复",
      special: "精选时刻",
      lucky: "偏幸运",
      unlucky: "有点背",
    };
    if (filter && filter !== "all") extra += " · " + (labels[filter] || filter);
    if (activeKeyword) extra += " · 含「" + activeKeyword + "」";
    if (searchQ) extra += " · 搜索中";
    $("barCount").textContent = `${n} / ${entries.length} 天${extra}`;
  }

  /* ---------- drawer ---------- */
  function openDay(id) {
    const e = entries.find((x) => x.id === id);
    if (!e) return;
    currentId = id;

    $("map").querySelectorAll(".day").forEach((p) => {
      p.classList.toggle("active", p.dataset.id === id);
    });

    const kickerParts = [];
    if (e.special) kickerParts.push(e.special);
    if (e.both) kickerParts.push("两人都写了");
    else if (e.aText) kickerParts.push("她写的");
    else if (e.bText) kickerParts.push("我写的");
    kickerParts.push(e.date);
    $("drawerKicker").textContent = kickerParts.join(" · ");
    $("drawerTitle").textContent = prettyDate(e.date);

    const body = $("drawerBody");
    let html = renderFortune(e);

    if (e.aText) {
      html +=
        `<div class="who"><span class="dot a"></span>${escapeHtml(A)}（她）</div>` +
        `<div class="diary a">${escapeHtml(e.aText)}</div>`;
    }
    if (e.bText) {
      html +=
        `<div class="who"><span class="dot b"></span>${escapeHtml(B)}（我）</div>` +
        `<div class="diary b">${escapeHtml(e.bText)}</div>`;
    }
    if (e.both) {
      html += `<p class="both-note">这一天，两个人各自记了一笔。</p>`;
    }

    if (e.thread && e.thread.length) {
      html += `<div class="thread-title">这一天下面的对话 · ${e.thread.length}</div>`;
      e.thread.forEach((t) => {
        const side = t.side === "a" ? "a" : "b";
        const name = side === "a" ? A + "（她）" : B + "（我）";
        html +=
          `<div class="bubble-row ${side}"><div class="bubble">` +
          `<span class="name">${escapeHtml(name)}</span>` +
          escapeHtml(t.text) +
          `</div></div>`;
      });
    }

    if (e.keywords && e.keywords.length) {
      html +=
        `<div class="kw-tags">` +
        e.keywords.map((k) => `<span class="kw-tag">${escapeHtml(k)}</span>`).join("") +
        `</div>`;
    }

    body.innerHTML = html;
    body.scrollTop = 0;

    $("drawer").classList.remove("hidden");
    $("drawerBackdrop").classList.remove("hidden");
  }

  function closeDrawer() {
    currentId = null;
    $("drawer").classList.add("hidden");
    $("drawerBackdrop").classList.add("hidden");
    $("map").querySelectorAll(".day.active").forEach((p) => p.classList.remove("active"));
  }

  function stepDay(dir) {
    if (!visibleIds.length) return;
    let idx = visibleIds.indexOf(currentId);
    if (idx < 0) idx = 0;
    else idx = (idx + dir + visibleIds.length) % visibleIds.length;
    openDay(visibleIds[idx]);
  }

  // close: button, backdrop, Escape — all independent
  $("drawerClose").addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    closeDrawer();
  });
  $("drawerBackdrop").addEventListener("click", closeDrawer);
  $("prevDay").addEventListener("click", () => stepDay(-1));
  $("nextDay").addEventListener("click", () => stepDay(1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
    if ($("drawer").classList.contains("hidden")) return;
    if (e.key === "ArrowLeft") stepDay(-1);
    if (e.key === "ArrowRight") stepDay(1);
  });

  window.addEventListener("resize", () => {
    clearTimeout(window.__rsT);
    window.__rsT = setTimeout(() => {
      if (!$("app").classList.contains("hidden")) renderMap();
    }, 120);
  });

  function prettyDate(d) {
    const [y, m, dd] = d.split("-");
    return `${y} 年 ${Number(m)} 月 ${Number(dd)} 日`;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, "&#39;");
  }

  /* ---------- Markdown 日记导入 & data.js 导出 ---------- */
  // 日期单独成行（行首可带 #）才认作分界，避免误伤正文：
  // 2025.5.20 / 2025-05-20 / 2025/5/20 / 2025年5月20日 都可以
  const DATE_LINE =
    /^#{0,6}\s*(\d{4})\s*[.\/\-年]\s*(\d{1,2})\s*[.\/\-月]\s*(\d{1,2})\s*日?\s*$/;
  const STOP_CHARS =
    /[的了是在我有和也不就都这个人你她它他吗呢吧呀哦嗯啊很太还也被把让给跟对从到会能可要说是没去来着之与或并等]/;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function parseMarkdownDiary(text) {
    const lines = String(text || "").replace(/\r\n?/g, "\n").split("\n");
    const days = {}; // "YYYY-MM-DD" -> 正文
    let title = "";
    let cur = null;
    let buf = [];
    const flush = () => {
      if (!cur) return;
      const body = buf.join("\n").trim();
      if (body && !days[cur]) days[cur] = body; // 只有日期没有正文的占位头自动跳过
      buf = [];
    };
    for (const line of lines) {
      const m = line.match(DATE_LINE);
      if (m) {
        flush();
        cur = `${m[1]}-${pad2(m[2])}-${pad2(m[3])}`;
      } else if (!cur) {
        const t = line.match(/^#\s+(.+?)\s*$/);
        if (t) title = t[1].replace(/\s*的日记\s*$/, "");
      } else {
        buf.push(line);
      }
    }
    flush();
    return { title, days };
  }

  // 词云口径与原版一致：数「包含该词的天数」，这里自动从正文提取 2–3 字词
  function extractKeywords(entryList, topN) {
    const daySets = entryList.map((e) => {
      const set = new Set();
      const runs = (e.aText + "\n" + e.bText).match(/[\u4e00-\u9fa5]{2,}/g) || [];
      for (const run of runs) {
        for (let n = 2; n <= 3 && n <= run.length; n++) {
          for (let i = 0; i + n <= run.length; i++) {
            const w = run.slice(i, i + n);
            if (!STOP_CHARS.test(w)) set.add(w);
          }
        }
      }
      return set;
    });
    const counts = new Map();
    daySets.forEach((set) => {
      set.forEach((w) => counts.set(w, (counts.get(w) || 0) + 1));
    });
    return Array.from(counts.entries())
      .filter(([, c]) => c >= 2)
      .sort((x, y) => y[1] - x[1])
      .slice(0, topN)
      .map(([word, count]) => ({ word, count }));
  }

  function buildStats(entryList) {
    const s = {
      totalDays: entryList.length,
      bothDays: 0,
      replyDays: 0,
      herOnly: 0,
      meOnly: 0,
      luckyDays: 0,
      unluckyDays: 0,
      specialCount: 0,
      maxThread: 0,
      maxThreadDate: "",
    };
    entryList.forEach((e) => {
      if (e.both) s.bothDays++;
      else if (e.aText) s.herOnly++;
      else if (e.bText) s.meOnly++;
      const k = e.fortune && e.fortune.kind;
      if (k === "lucky" || k === "mostly-lucky") s.luckyDays++;
      if (k === "unlucky" || k === "mostly-unlucky") s.unluckyDays++;
      if (e.special) s.specialCount++;
      const t = (e.thread || []).length;
      if (t) s.replyDays++;
      if (t > s.maxThread) {
        s.maxThread = t;
        s.maxThreadDate = e.date;
      }
    });
    return s;
  }

  function buildDataFromMd(aDoc, bDoc, aLabel, bLabel) {
    const dates = Array.from(
      new Set([...Object.keys(aDoc.days), ...Object.keys(bDoc.days)])
    ).sort();
    const entryList = dates.map((date, i) => {
      const aText = aDoc.days[date] || "";
      const bText = bDoc.days[date] || "";
      const both = !!aText && !!bText;
      const len = aText.length + bText.length;
      return {
        id: "md" + String(i).padStart(3, "0"),
        date,
        aText,
        bText,
        both,
        thread: [],
        importance: Math.max(1, Math.min(6, Math.round(1 + len / 220 + (both ? 0.5 : 0)))),
        keywords: [],
        fortune: null, // md 导入没有黄历，页面会自动隐藏这一栏
        special: "",
      };
    });
    return {
      playlist: aDoc.title || bDoc.title || "我们的日记",
      aName: aLabel || "她",
      bName: bLabel || "我",
      keywords: extractKeywords(entryList, 40),
      entries: entryList,
      stats: buildStats(entryList),
    };
  }

  const mdDocs = { a: null, b: null };

  function wireImport(side, inputId, btnId) {
    const input = $(inputId);
    const btn = $(btnId);
    input.addEventListener("change", () => {
      const f = input.files && input.files[0];
      if (!f) return;
      f.text().then((text) => {
        const doc = parseMarkdownDiary(text);
        doc.label = (f.name.replace(/\.(md|markdown|txt)$/i, "").trim() || "").slice(0, 12) || null;
        mdDocs[side] = doc;
        btn.classList.toggle("on", !!doc.title || Object.keys(doc.days).length > 0);
        refreshImportHint();
      });
    });
  }

  function refreshImportHint() {
    const go = $("importGo");
    go.disabled = !(mdDocs.a || mdDocs.b);
    const n =
      (mdDocs.a ? Object.keys(mdDocs.a.days).length : 0) +
      (mdDocs.b ? Object.keys(mdDocs.b.days).length : 0);
    const which = mdDocs.a && mdDocs.b ? "两本都读好了" : mdDocs.a ? "她的一本读好了" : "我的一本读好了";
    $("importHint").textContent = mdDocs.a || mdDocs.b
      ? `${which}，共 ${n} 天 · 点右边按钮生成星图`
      : "不止歌单：Markdown 日记也能导入。日期单独成行当标题（如「## 2025.5.20」），下面写正文。";
  }

  wireImport("a", "importA", "importBtnA");
  wireImport("b", "importB", "importBtnB");

  $("importGo").addEventListener("click", () => {
    if (!(mdDocs.a || mdDocs.b)) return;
    const data = buildDataFromMd(
      mdDocs.a || { days: {} },
      mdDocs.b || { days: {} },
      mdDocs.a && mdDocs.a.label,
      mdDocs.b && mdDocs.b.label
    );
    if (!data.entries.length) {
      $("importHint").textContent =
        "没解析出日记：确认日期单独成行，比如「## 2025.5.20」或「2025-05-20」。";
      return;
    }
    setData(data);
    activeKeyword = "";
    searchQ = "";
    $("search").value = "";
    paintCover();
    enterApp();
  });

  $("exportBtn").addEventListener("click", () => {
    if (!hasData()) return;
    const text = "// 由页面导出 · 字段说明见 README.md\nwindow.MEMORY_DATA = " +
      JSON.stringify(DATA, null, 2) + ";\n";
    const blob = new Blob([text], { type: "text/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  paintCover();
})();
