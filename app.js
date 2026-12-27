/* ==========================================================================
   DTS401TC AI Foundations Quiz — application logic
   Layers: Config → Store → Sampler → QuizSession (pure) → Effects → Renderer → App
   No build step, no external dependencies. Edit questions.js to add questions.
   ========================================================================== */
(() => {
  "use strict";

  /* ------------------------------------------------------------------------
   * Config
   * ---------------------------------------------------------------------- */
  const Config = Object.freeze({
    quizSize: 20,
    pointsCorrect: 1,
    pointsWrong: 0,
    multiMin: 3,
    multiMax: 4,
    pastRatio: 0.7,       // ~70% of every quiz comes from the three exam papers
    letters: ["A", "B", "C", "D"],
    storage: { theme: "dts401tc.theme", history: "dts401tc.history", adaptive: "dts401tc.adaptive" },
  });

  /* ------------------------------------------------------------------------
   * Store — safe localStorage wrapper (works in private mode / file://)
   * ---------------------------------------------------------------------- */
  const Store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (_) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* ignore */ }
    },
  };

  /* ------------------------------------------------------------------------
   * Sampler — Fisher–Yates shuffle & sampling without replacement
   * ---------------------------------------------------------------------- */
  const Sampler = {
    shuffle(array) {
      const out = array.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    },
    sample(array, n) {
      return this.shuffle(array).slice(0, Math.min(n, array.length));
    },

    /** Weighted random pick without replacement bias; used inside each coverage tier. */
    weightedPick(pool) {
      let total = 0;
      for (const p of pool) total += Math.max(p.w, 0.01);
      let r = Math.random() * total;
      for (const p of pool) {
        r -= Math.max(p.w, 0.01);
        if (r <= 0) return p.q;
      }
      return pool[pool.length - 1].q;
    },

    /**
     * Smoothed error rate -> question weight. Weak sub-topics appear more often,
     * consistently correct ones slightly less; recently seen questions are suppressed.
     */
    weightOf(q, adaptive) {
      if (!adaptive || !adaptive.stats) return 1;
      const st = adaptive.stats[q.stratum] || { wrong: 0, total: 0 };
      const tp = adaptive.stats["topic:" + q.topic] || { wrong: 0, total: 0 };
      const err = 0.75 * ((st.wrong + 1) / (st.total + 3))
                + 0.25 * ((tp.wrong + 1) / (tp.total + 5));
      let w = Math.max(0.35, 1 + 3.8 * (err - 1 / 3));  // 1.0 neutral, 0.35 mastered, ~3.5 weak
      if (adaptive.recent && adaptive.recent.includes(q.id)) w *= 0.1;
      return w;
    },

    /**
     * Stratified coverage sampler: every quiz spans all 5 topics, all 3 past papers,
     * extended practice items, 3–4 select-all-that-apply questions and as many
     * distinct sub-topics (strata) as possible. Past-paper items stay dominant.
     * Historical mistakes up-weight weak strata; recent questions are down-weighted.
     */
    buildQuiz(bank, size = Config.quizSize, adaptive = null) {
      const topics = [...new Set(bank.map((q) => q.topic))];
      const byTopic = Object.fromEntries(topics.map((t) => [t, bank.filter((q) => q.topic === t)]));
      const pastPapers = [...new Set(bank.map((q) => q.paper).filter((p) => p && p !== "Extended"))];
      const multiQuota = Config.multiMin + Math.floor(Math.random() * (Config.multiMax - Config.multiMin + 1));

      // Equal base quota per topic, distribute the remainder randomly.
      const base = Math.floor(size / topics.length);
      const quota = Object.fromEntries(topics.map((t) => [t, base]));
      for (const t of this.shuffle(topics)) {
        if (size - Object.values(quota).reduce((a, b) => a + b, 0) <= 0) break;
        quota[t] += 1;
      }

      const chosen = [];
      const usedIds = new Set();
      const usedStrata = new Set();
      const paperCount = {};
      const take = (candidates, wantPaper, wantMulti, wantKind = null) => {
        const avail = candidates.filter((q) => !usedIds.has(q.id)
          && Boolean(q.multi) === Boolean(wantMulti)
          && (!wantKind || (wantKind === "past" ? q.paper !== "Extended" : q.paper === "Extended")));
        if (!avail.length) return null;
        const scored = avail.map((q) => ({
          q,
          w: this.weightOf(q, adaptive)
           * (usedStrata.has(q.stratum) ? 0.35 : 1)
           * (q.paper === "Extended" ? 1 : 1.6)
           * (wantPaper && q.paper === wantPaper ? 4 : 1)
           * (pastPapers.includes(q.paper) && !paperCount[q.paper] ? 8 : 1)
           * (0.85 + Math.random() * 0.3),
        }));
        const q = this.weightedPick(scored);
        usedIds.add(q.id);
        usedStrata.add(q.stratum);
        paperCount[q.paper] = (paperCount[q.paper] || 0) + 1;
        quota[q.topic] -= 1;
        chosen.push(q);
        return q;
      };
      const room = () => topics.filter((t) => quota[t] > 0);

      // Pass 1: one multi-select in as many distinct topics as the quota allows.
      for (const t of this.shuffle(topics).slice(0, multiQuota)) {
        if (quota[t] > 0) take(byTopic[t], "2024/25 Final", true)
          || take(byTopic[t], null, true);
      }
      // Pass 2: guarantee every past paper is represented at least once.
      for (const p of this.shuffle(pastPapers)) {
        if (!paperCount[p]) {
          const topicsWithRoom = this.shuffle(room());
          for (const t of topicsWithRoom) {
            if (take(byTopic[t], p, false)) break;
          }
        }
      }
      // Pass 3: fill remaining slots, keeping past papers near pastRatio.
      const pastTarget = Math.round(size * Config.pastRatio);
      let guard = size * 5;
      while (chosen.length < size && guard-- > 0) {
        const pastNow = chosen.filter((q) => q.paper !== "Extended").length;
        const needPast = pastNow < pastTarget && chosen.length - pastNow < size - pastTarget;
        const wantPaper = needPast
          ? this.shuffle(pastPapers).sort((a, b) => (paperCount[a] || 0) - (paperCount[b] || 0))[0]
          : null;
        const wantKind = needPast ? "past" : "ext";
        const ts = this.shuffle(room());
        let added = false;
        for (const t of ts) {
          if (take(byTopic[t], wantPaper, false, wantKind)) {
            added = true;
            break;
          }
        }
        if (!added) break;
      }

      return this.shuffle(chosen).slice(0, size).map((q) => ({
        ...q,
        options: this.shuffle(q.options.map((o) => ({ ...o }))),
      }));
    },
  };

  /* ------------------------------------------------------------------------
   * QuizSession — pure quiz state machine (no DOM access)
   * ---------------------------------------------------------------------- */
  class QuizSession {
    constructor(bank, diagrams, size = Config.quizSize, adaptive = null) {
      this.diagrams = diagrams;
      this.items = Sampler.buildQuiz(bank, size, adaptive);
      this.index = 0;
      this.score = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.answers = [];          // { question, selected: number[], correct }
      this.pending = new Set();   // selections awaiting Check answer on multi-select
      this.startedAt = Date.now();
      this.endedAt = null;
      this.finished = false;
    }

    get current() { return this.items[this.index]; }
    get answered() { return this.answers.length > this.index; }
    get lastAnswer() { return this.answers[this.index] || null; }
    get multiOpen() { return Boolean(this.current.multi) && !this.answered; }

    togglePending(optionIndex) {
      if (this.finished || this.answered || !this.current.multi) return false;
      if (optionIndex < 0 || optionIndex >= this.current.options.length) return false;
      if (this.pending.has(optionIndex)) this.pending.delete(optionIndex);
      else this.pending.add(optionIndex);
      return true;
    }

    answer(optionIndices) {
      if (this.answered || this.finished) return null;
      const item = this.current;
      const chosen = [...new Set(optionIndices)].sort((a, b) => a - b);
      const correctIndices = item.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
      const correct = chosen.length === correctIndices.length
        && chosen.every((i, k) => i === correctIndices[k] && Boolean(item.options[i]));
      if (correct) {
        this.score += Config.pointsCorrect;
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
      } else {
        this.score += Config.pointsWrong;
        this.streak = 0;
      }
      const record = { question: item, selected: chosen, correct };
      this.answers.push(record);
      this.pending.clear();
      return record;
    }

    next() {
      if (!this.answered) return false;
      if (this.index + 1 >= this.items.length) {
        this.finished = true;
        this.endedAt = Date.now();
        return false;
      }
      this.index += 1;
      return true;
    }

    elapsedSeconds() {
      return Math.floor(((this.endedAt || Date.now()) - this.startedAt) / 1000);
    }

    summary() {
      const total = this.items.length;
      const past = this.answers.filter((a) => a.question.origin === "past");
      const ext = this.answers.filter((a) => a.question.origin === "extended");
      const multi = this.answers.filter((a) => a.question.multi);
      return {
        score: this.score,
        total,
        accuracy: Math.round((this.score / total) * 100),
        seconds: this.elapsedSeconds(),
        bestStreak: this.bestStreak,
        pastCorrect: past.filter((a) => a.correct).length,
        pastTotal: past.length,
        extCorrect: ext.filter((a) => a.correct).length,
        extTotal: ext.length,
        multiCorrect: multi.filter((a) => a.correct).length,
        multiTotal: multi.length,
        missed: this.answers.filter((a) => !a.correct),
      };
    }
  }

  /* ------------------------------------------------------------------------
   * Effects — hand-drawn confetti canvas & animated red cross
   * ---------------------------------------------------------------------- */
  const Effects = {
    canvas: null,
    ctx: null,
    particles: [],
    raf: 0,
    colors: ["#4f46e5", "#818cf8", "#eab308", "#14b8a6", "#f97316", "#ec4899"],

    init(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.resize();
      window.addEventListener("resize", () => this.resize());
    },

    resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = window.innerWidth * dpr;
      this.canvas.height = window.innerHeight * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    clear() {
      this.particles = [];
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = 0;
      if (this.ctx) this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    },

    burst(x, y) {
      for (let i = 0; i < 76; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.35;
        const speed = 4 + Math.random() * 8.5;
        this.particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 4 + Math.random() * 5,
          h: 3 + Math.random() * 6,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.28,
          color: this.colors[i % this.colors.length],
          life: 1,
          decay: 0.011 + Math.random() * 0.01,
        });
      }
      if (!this.raf) this.raf = requestAnimationFrame(() => this.tick());
    },

    tick() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      this.particles = this.particles.filter((p) => p.life > 0);
      for (const p of this.particles) {
        p.vy += 0.22;          // gravity
        p.vx *= 0.985;         // drag
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.life -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (this.particles.length) {
        this.raf = requestAnimationFrame(() => this.tick());
      } else {
        this.raf = 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    },

    /** Draw a red X with two animated brush strokes over the wrong option. */
    drawRedX(optionEl) {
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("class", "x-mark");
      svg.setAttribute("viewBox", "0 0 30 30");
      svg.setAttribute("aria-hidden", "true");
      for (const d of ["M6 6 L24 24", "M24 6 L6 24"]) {
        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        svg.appendChild(path);
      }
      optionEl.appendChild(svg);
      optionEl.classList.add("shake");
      setTimeout(() => svg.remove(), 1500);
      setTimeout(() => optionEl.classList.remove("shake"), 420);
    },
  };

  /* ------------------------------------------------------------------------
   * Renderer — all DOM writes live here
   * ---------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /** Escape first, then render `inline code` spans safely. */
  const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  /** Optional multi-line code snippet attached to a question. */
  const codeBlock = (code) => code
    ? `<pre class="code-block"><code>${esc(code)}</code></pre>`
    : "";

  const Renderer = {
    el: {},

    init() {
      const ids = [
        "start-view", "quiz-view", "result-view", "start-facts", "start-history",
        "start-btn", "theme-toggle", "home-btn", "hud-progress", "hud-score",
        "hud-streak", "hud-time", "progress-fill", "q-topic", "q-level", "q-source", "q-multi",
        "q-diagram", "q-stem", "q-options", "check-row", "check-btn",
        "explain-panel", "next-row", "next-btn",
        "res-score", "res-sub", "res-stats", "again-btn", "res-home-btn",
        "review-section", "review-count", "review-list",
      ];
      ids.forEach((id) => { this.el[id] = $(id); });
    },

    show(view) {
      ["start-view", "quiz-view", "result-view"].forEach((v) => {
        this.el[v].hidden = v !== view;
      });
      window.scrollTo(0, 0);
    },

    theme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      this.el["theme-toggle"].setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    },

    startInfo(meta, history) {
      const total = meta.totalQuestions;
      const best = history.length ? Math.max(...history.map((h) => h.score)) : null;
      this.el["start-facts"].innerHTML = [
        `<strong>${total}</strong> questions`,
        `<strong>${Config.quizSize}</strong> per run, all 5 topics covered`,
        `<strong>3–4</strong> select-all-that-apply`,
        `<strong>+1 / 0</strong> scoring`,
        `English &amp; 中文 explanations`,
      ].join('<span class="sep">·</span>');
      this.el["start-history"].textContent = best === null
        ? "Past-paper-led stratified sampling; weak topics get more weight over time, recent questions less. No account needed."
        : `Best score: ${best}/${Config.quizSize} · ${history.length} quiz${history.length === 1 ? "" : "zes"} completed · weak topics get more weight next run.`;
    },

    hud(session) {
      const n = String(session.index + 1).padStart(2, "0");
      this.el["hud-progress"].textContent = `${n} / ${session.items.length}`;
      this.el["hud-score"].textContent = String(session.score);
      this.el["hud-streak"].textContent = String(session.streak);
      this.el["hud-streak"].classList.toggle("hot", session.streak >= 2);
      const done = session.index + (session.answered ? 1 : 0);
      this.el["progress-fill"].style.width = `${(done / session.items.length) * 100}%`;
    },

    timer(seconds) {
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      this.el["hud-time"].textContent = `${m}:${s}`;
    },

    question(session) {
      Effects.clear();
      const q = session.current;
      this.el["q-topic"].textContent = q.topic;
      const level = q.level || "exam";
      const levelNames = { foundation: "Foundation", exam: "Exam level", challenge: "Challenge" };
      this.el["q-level"].textContent = levelNames[level] || "Exam level";
      this.el["q-level"].className = "tag tag-level level-" + level;
      this.el["q-source"].textContent = q.source;
      this.el["q-source"].classList.toggle("source-extended", q.origin === "extended");
      this.el["q-multi"].hidden = !q.multi;

      const diagram = session.diagrams[q.diagram];
      this.el["q-diagram"].hidden = !diagram;
      this.el["q-diagram"].innerHTML = diagram || "";
      this.el["q-stem"].innerHTML = fmt(q.stem) + codeBlock(q.code);
      this.el["q-options"].innerHTML = q.options.map((opt, i) => `
        <button class="option${q.multi ? " multi" : ""}" type="button" data-index="${i}" aria-pressed="false">
          <span class="opt-key">${Config.letters[i]}</span>
          <span class="opt-text">${fmt(opt.text)}</span>
        </button>`).join("");
      this.el["check-row"].hidden = !q.multi;
      this.el["check-btn"].disabled = true;
      this.el["explain-panel"].hidden = true;
      this.el["explain-panel"].innerHTML = "";
      this.el["next-row"].hidden = true;
    },

    /** Update checkbox visuals and Check answer button state while selecting. */
    pending(session) {
      const buttons = this.el["q-options"].querySelectorAll(".option");
      buttons.forEach((btn, i) => {
        const on = session.pending.has(i);
        btn.classList.toggle("selected", on);
        btn.setAttribute("aria-pressed", String(on));
      });
      this.el["check-btn"].disabled = session.pending.size === 0;
    },

    reveal(record, isLast) {
      const { question: q, selected, correct } = record;
      const buttons = this.el["q-options"].querySelectorAll(".option");
      buttons.forEach((btn, i) => {
        btn.disabled = true;
        const opt = q.options[i];
        if (opt.correct) btn.classList.add("correct");
        else if (selected.includes(i)) btn.classList.add("wrong");
        else btn.classList.add("dimmed");
        btn.setAttribute("aria-pressed", String(selected.includes(i)));
      });
      const wrongPicked = [...buttons].filter((_, i) => selected.includes(i) && !q.options[i].correct);
      if (correct) {
        const r = buttons[selected[0]].getBoundingClientRect();
        Effects.burst(r.left + r.width / 2, r.top + r.height / 2);
      } else {
        Effects.clear();  // clear any lingering celebration confetti before showing diagnosis
        if (wrongPicked.length) wrongPicked.forEach((el) => Effects.drawRedX(el));
        else Effects.drawRedX(this.el["check-btn"]);
      }

      this.el["check-row"].hidden = true;
      this.el["explain-panel"].hidden = false;
      this.el["explain-panel"].innerHTML = this.explanationHTML(q, record);
      this.el["next-row"].hidden = false;
      this.el["next-btn"].innerHTML = isLast
        ? 'See results <span aria-hidden="true">→</span>'
        : 'Next question <span aria-hidden="true">→</span>';
    },

    mistakeHTML(q, record) {
      const selected = record.selected || [record.selectedIndex];
      const correctIdx = q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
      const wrongPicks = selected.filter((i) => !q.options[i].correct);
      const missedPicks = correctIdx.filter((i) => !selected.includes(i));
      const deep = (q.level || "exam") !== "foundation";
      const label = (i) => `${Config.letters[i]}. ${fmt(q.options[i].text)}`;

      const column = (lang) => {
        const wrongLines = wrongPicks.map((i) =>
          `<li><b>${label(i)}</b> — ${fmt(q.options[i].why[lang])}</li>`).join("");
        const missedLines = missedPicks.map((i) =>
          `<li><b>${label(i)}</b> — ${fmt(q.options[i].why[lang])}</li>`).join("");
        const shown = new Set([...wrongPicks, ...missedPicks]);
        const extraRight = correctIdx.filter((i) => !shown.has(i));
        const rightLines = extraRight.map((i) =>
          `<li><b>${label(i)}</b> — ${fmt(q.options[i].why[lang])}</li>`).join("");
        let trace = q.steps[lang] || [];
        if (!deep && trace.length > 1) trace = trace.slice(-1);
        const traceHTML = trace.length
          ? `<ol class="steps mistake-steps">${trace.map((s) => `<li>${fmt(s)}</li>`).join("")}</ol>`
          : "";
        return `<div class="mistake-col">
          <p class="mistake-title">${lang === "en" ? "Diagnosis of your answer" : "你的答案错在哪里"}</p>
          <p class="mistake-sub">${lang === "en" ? "Why your choice fails" : "所选选项的问题"}</p>
          <ul class="mistake-list">${wrongLines || `<li>${lang === "en" ? "No incorrect selection, but some correct choices were missed." : "没有误选，但漏选了正确选项。"}</li>`}</ul>
          ${missedLines ? `<p class="mistake-sub">${lang === "en" ? "Correct choices you missed" : "漏选的正确选项"}</p><ul class="mistake-list is-correct">${missedLines}</ul>` : ""}
          ${rightLines ? `<p class="mistake-sub">${lang === "en" ? "Other correct choices" : "其余正确选项"}</p><ul class="mistake-list is-correct">${rightLines}</ul>` : ""}
          <p class="mistake-sub">${lang === "en" ? (deep ? "Full reasoning process" : "Key reasoning step") : (deep ? "完整推理过程" : "关键推理步骤")}</p>
          ${traceHTML}
        </div>`;
      };
      return `<section class="mistake-box" aria-label="Why your answer is wrong">
        <p class="mistake-head">${deep
          ? "Why this answer is wrong · 错因与完整推理"
          : "Why this answer is wrong · 错因解析"}</p>
        <div class="mistake-grid">${column("en")}${column("zh")}</div>
      </section>`;
    },

    explanationHTML(q, record, heading = "") {
      const wrong = !record.correct;
      const steps = (lang) => (q.steps[lang] || [])
        .map((s) => `<li>${fmt(s)}</li>`).join("");
      const rows = (lang) => q.options.map((opt, i) => `
        <div class="why-row ${opt.correct ? "is-correct" : ""}">
          <span class="why-key">${Config.letters[i]}</span>
          <span>${fmt(opt.why[lang])}</span>
        </div>`).join("");
      const block = (lang, name) => `
        <div class="bi-block">
          <p class="bi-title">${name}</p>
          ${wrong ? "" : `<p class="bi-sub">Derivation</p><ol class="steps">${steps(lang)}</ol>`}
          <p class="bi-sub">Option breakdown</p>
          <div class="option-why">${rows(lang)}</div>
          ${q.key[lang] ? `<div class="takeaway"><strong>Key point:</strong> ${fmt(q.key[lang])}</div>` : ""}
        </div>`;

      const selected = record.selected || [record.selectedIndex];
      const correctLetters = q.options.map((o, i) => (o.correct ? Config.letters[i] : null)).filter(Boolean);
      const picked = selected.map((i) => `${Config.letters[i]}. ${fmt(q.options[i].text)}`).join("; ");
      const missed = q.options.map((o, i) => (o.correct && !selected.includes(i)
        ? `${Config.letters[i]}. ${fmt(o.text)}` : "")).filter(Boolean).join("; ");
      let head = "";
      if (heading) {
        head = `<p class="review-answer">
          Your answer: <b class="${record.correct ? "ok" : "bad"}">${picked}</b>
          ${record.correct ? "" : ` · Correct: <b class="ok">${correctLetters.join(", ")}${missed ? ` (missing ${missed})` : ""}</b>`}
        </p>`;
      } else {
        head = `<div class="explain-head">
          <span class="verdict ${record.correct ? "ok" : "bad"}">${record.correct ? "Correct · +1" : "Not quite · +0"}</span>
          <span class="lang-pills"><span class="lang-pill">ENGLISH</span><span class="lang-pill">中文解析</span></span>
        </div>`;
        if (!record.correct && q.multi) {
          head += `<p class="review-answer">Correct choices: <b class="ok">${correctLetters.join(", ")}</b>${missed ? ` · You missed ${missed}` : ""}</p>`;
        }
      }
      return head + (wrong ? this.mistakeHTML(q, record) : "")
        + `<div class="bi-grid">${block("en", "ENGLISH EXPLANATION")}${block("zh", "中文解析")}</div>`;
    },

    result(summary, history, diagrams) {
      this.el["res-score"].textContent = String(summary.score);
      const msg = summary.score === summary.total
        ? "Perfect run. Every single step nailed."
        : summary.accuracy >= 80
          ? "Strong grasp — review the few misses below to make it airtight."
          : summary.accuracy >= 50
            ? "Good progress. The bilingual derivations will close the gaps quickly."
            : "Keep going — each miss is a precise topic to strengthen.";
      this.el["res-sub"].textContent = msg;
      const best = history.length ? Math.max(...history.map((h) => h.score)) : summary.score;
      this.el["res-stats"].innerHTML = [
        ["ACCURACY", `${summary.accuracy}%`],
        ["TIME", `${Math.floor(summary.seconds / 60)}:${String(summary.seconds % 60).padStart(2, "0")}`],
        ["BEST STREAK", `×${summary.bestStreak}`],
        ["PAST PAPER", `${summary.pastCorrect}/${summary.pastTotal}`],
        ["EXTENDED", `${summary.extCorrect}/${summary.extTotal}`],
        ["MULTI-SELECT", `${summary.multiCorrect}/${summary.multiTotal}`],
        ["BEST SCORE", `${best}/${Config.quizSize}`],
      ].map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("");

      if (summary.missed.length === 0) {
        this.el["review-section"].hidden = true;
        return;
      }
      this.el["review-section"].hidden = false;
      this.el["review-count"].textContent = `${summary.missed.length} question${summary.missed.length === 1 ? "" : "s"}`;
      this.el["review-list"].innerHTML = summary.missed.map((rec, i) => {
        const q = rec.question;
        const svg = diagrams[q.diagram] || "";
        return `<details class="review-item">
          <summary><span>${i + 1}. ${esc(q.topic)} · ${esc(q.source)}</span></summary>
          ${svg ? `<div class="diagram-wrap">${svg}</div>` : ""}
          <p class="review-q">${fmt(q.stem)}</p>
          ${codeBlock(q.code)}
          ${this.explanationHTML(q, rec, "review")}
        </details>`;
      }).join("");
    },
  };

  /* ------------------------------------------------------------------------
   * App — controller wiring everything together
   * ---------------------------------------------------------------------- */
  const App = {
    data: null,
    session: null,
    timerId: 0,
    diagrams: {},

    init() {
      this.data = window.QUIZ_DATA;
      if (!this.data || !Array.isArray(this.data.questions)) {
        console.error("QUIZ_DATA missing — ensure questions.js loads before app.js.");
        return;
      }
      this.diagrams = this.data.diagrams || {};
      Renderer.init();
      Effects.init($("fx-canvas"));

      const savedTheme = Store.get(Config.storage.theme, null);
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      Renderer.theme(savedTheme || (prefersDark ? "dark" : "light"));

      this.refreshStart();
      this.bindEvents();
      Renderer.show("start-view");
    },

    refreshStart() {
      Renderer.startInfo(
        { totalQuestions: this.data.questions.length },
        Store.get(Config.storage.history, [])
      );
    },

    bindEvents() {
      Renderer.el["theme-toggle"].addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        Renderer.theme(next);
        Store.set(Config.storage.theme, next);
      });

      Renderer.el["start-btn"].addEventListener("click", () => this.start());
      Renderer.el["again-btn"].addEventListener("click", () => this.start());
      Renderer.el["home-btn"].addEventListener("click", () => this.goHome());
      Renderer.el["res-home-btn"].addEventListener("click", () => this.goHome());
      Renderer.el["next-btn"].addEventListener("click", () => this.advance());
      Renderer.el["check-btn"].addEventListener("click", () => this.submit());

      Renderer.el["q-options"].addEventListener("click", (e) => {
        const btn = e.target.closest(".option");
        if (!btn) return;
        this.select(Number(btn.dataset.index));
      });

      document.addEventListener("keydown", (e) => {
        if (!this.session || Renderer.el["quiz-view"].hidden) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const key = e.key.toLowerCase();
        if (this.session.answered) {
          if (key === "enter") { e.preventDefault(); this.advance(); }
          return;
        }
        const idx = ["1", "2", "3", "4"].indexOf(key);
        const letter = ["a", "b", "c", "d"].indexOf(key);
        const chosen = idx >= 0 ? idx : letter;
        if (chosen >= 0 && chosen < this.session.current.options.length) {
          e.preventDefault();
          this.select(chosen);
        } else if (key === "enter" && this.session.multiOpen && this.session.pending.size) {
          e.preventDefault();
          this.submit();
        }
      });
    },

    start() {
      clearInterval(this.timerId);
      Effects.clear();
      const adaptive = Store.get(Config.storage.adaptive, { stats: {}, recent: [] });
      this.session = new QuizSession(this.data.questions, this.diagrams, Config.quizSize, adaptive);
      Renderer.show("quiz-view");
      Renderer.hud(this.session);
      Renderer.timer(0);
      Renderer.question(this.session);
      this.timerId = setInterval(() => {
        if (this.session && !this.session.finished) Renderer.timer(this.session.elapsedSeconds());
      }, 1000);
    },

    select(index) {
      if (!this.session || this.session.answered) return;
      if (this.session.current.multi) {
        if (!this.session.togglePending(index)) return;
        Renderer.pending(this.session);
        return;
      }
      this.commit([index]);
    },

    submit() {
      if (!this.session || !this.session.multiOpen || !this.session.pending.size) return;
      this.commit([...this.session.pending]);
    },

    commit(indices) {
      const record = this.session.answer(indices);
      if (!record) return;
      const isLast = this.session.index + 1 >= this.session.items.length;
      Renderer.hud(this.session);
      Renderer.reveal(record, isLast);
    },

    advance() {
      if (!this.session || !this.session.answered) return;
      if (this.session.next()) {
        Renderer.hud(this.session);
        Renderer.question(this.session);
      } else {
        this.finish();
      }
    },

    finish() {
      clearInterval(this.timerId);
      const summary = this.session.summary();
      const history = Store.get(Config.storage.history, []);
      history.push({ score: summary.score, total: summary.total, date: new Date().toISOString() });
      Store.set(Config.storage.history, history.slice(-50));

      // Adaptive memory: track per-subtopic and per-topic error rates + recent question IDs.
      const adaptive = Store.get(Config.storage.adaptive, { stats: {}, recent: [] });
      if (!adaptive.stats) adaptive.stats = {};
      for (const rec of this.session.answers) {
        const q = rec.question;
        for (const key of [q.stratum, "topic:" + q.topic]) {
          const e = adaptive.stats[key] || { wrong: 0, total: 0 };
          e.total += 1;
          if (!rec.correct) e.wrong += 1;
          adaptive.stats[key] = e;
        }
      }
      adaptive.recent = [...this.session.items.map((q) => q.id), ...(adaptive.recent || [])]
        .slice(0, Config.quizSize * 3);
      Store.set(Config.storage.adaptive, adaptive);

      Renderer.result(summary, history, this.diagrams);
      Renderer.show("result-view");
    },

    goHome() {
      clearInterval(this.timerId);
      Effects.clear();
      this.session = null;
      this.refreshStart();
      Renderer.show("start-view");
    },
  };

  // Test hooks for the offline regression suite (no effect on quiz behaviour)
  window.QuizInternals = { App, Sampler, QuizSession, Config };

  document.addEventListener("DOMContentLoaded", () => App.init());
})();
