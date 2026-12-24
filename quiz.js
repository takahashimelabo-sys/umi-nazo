/* 2026-12-12 うみの がっこう：さかな クイズ（まちの がっこうから ひらく。子どもの アイデア）
   ・ずかんの データ（すみか・たべもの・大きさ・かげ）から 問題を 自動で 作る。1回 10問
   ・こたえたら、かならず「うみの ちしき」を 見せる（あそびながら 博士に）
   ・ゲームの 記録には さわらない。いちばん よい 点だけ この端末に のこす */
(function () {
  if (window.UmiQuiz) return;
  const css = `
.qz{position:absolute;inset:0;display:grid;place-items:end center;padding:16px 12px calc(env(safe-area-inset-bottom,0px) + 16px);background:rgba(60,40,20,.3);font-family:var(--display,"Zen Maru Gothic",sans-serif);-webkit-user-select:none;user-select:none;z-index:5}
.qz *{box-sizing:border-box}
.qz .qin{position:relative;width:min(100%,460px);max-height:88vh;display:flex;flex-direction:column;background:#fffaf0;color:#5a3e26;border-radius:22px;overflow:hidden;box-shadow:0 6px 0 rgba(90,60,30,.25);animation:qzpop .35s ease-out}
.qz .qroof{height:22px;flex:none;background:repeating-linear-gradient(90deg,#3e8ec8 0 20px,#fffaf0 20px 40px);border-bottom:4px solid #e8a23a;border-radius:0 0 50% 50%/0 0 14px 14px}
.qz .qhd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px 4px;flex:none}
.qz .qhd small{display:block;font-size:12px;font-weight:700;opacity:.7}
.qz .qhd b{display:block;font-size:20px;font-weight:900;line-height:1.2}
.qz .qx{all:unset;cursor:pointer;flex:none;background:#f3e9d4;border-radius:14px;padding:8px 12px;font-size:14px;font-weight:900}
/* 2026-12-24 grid-auto-rows：ないと、画面より 長い とき 絵の わくだけが ちぢんで 絵が 切れる（スクロールに ならない） */
.qz .qbody{overflow:auto;padding:6px 14px 14px;display:grid;grid-auto-rows:max-content;gap:10px}
.qz .qlead{margin:0;font-size:15px;font-weight:700;line-height:1.7}
.qz .qmodes{display:grid;gap:10px}
.qz .qmode{all:unset;cursor:pointer;display:flex;align-items:center;gap:12px;background:#fff;border:3px solid #f0e2c6;border-radius:18px;padding:12px 14px;box-shadow:0 3px 0 rgba(90,60,30,.15)}
.qz .qmode .qic{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;font-weight:900;color:#fff}
.qz .qmode b{display:block;font-size:17px;font-weight:900}
.qz .qmode small{display:block;font-size:13px;font-weight:700;opacity:.75;line-height:1.5}
.qz .qbest{font-size:13px;font-weight:900;color:#e8608a;margin-top:2px}
.qz .qbar{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:900}
.qz .qdots{display:flex;gap:4px;flex:1}
.qz .qdots i{flex:1;height:8px;border-radius:4px;background:#efe3c8}
.qz .qdots i.ok{background:#4aa874}.qz .qdots i.ng{background:#e2674c}.qz .qdots i.now{background:#e8a23a}
.qz .qq{margin:2px 0 0;font-size:19px;font-weight:900;line-height:1.5;text-align:center}
.qz .qpic{border-radius:16px;overflow:hidden;background:#dff0f8;border:3px solid #f0e2c6}
.qz .qpic svg{display:block;width:100%;height:auto}
.qz .qbook{margin:0 -2px}.qz .qbook svg{display:block;width:100%;height:auto}
.qz .qpic.bk{background:none;border:0;border-radius:0}
.qz .qname{text-align:center;font-size:17px;font-weight:900;margin-top:-4px}
.qz .qopts{display:grid;gap:8px}
.qz .qopts.two{grid-template-columns:1fr 1fr}
.qz .qo{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;background:#fff;border:3px solid #f0e2c6;border-radius:16px;padding:11px 12px;font-size:16px;font-weight:900;line-height:1.4;box-shadow:0 3px 0 rgba(90,60,30,.15)}
.qz .qo .qk{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:14px}
.qz .qsub{display:block;font-size:12px;font-weight:700;opacity:.7}
.qz rt{font-size:9px}
.qz .qo.pic{flex-direction:column;padding:6px;gap:4px;font-size:14px}
.qz .qo.pic svg{display:block;width:100%;height:auto;border-radius:12px}
.qz .qo.ok{background:#e6f6ea;border-color:#4aa874}
.qz .qo.ng{background:#fde8e4;border-color:#e2674c}
.qz .qo.dim{opacity:.45}
.qz .qo[disabled]{cursor:default}
.qz .qres{display:flex;align-items:center;gap:10px;border-radius:16px;padding:8px 12px;font-size:18px;font-weight:900;animation:qzpop .3s ease-out}
.qz .qres.ok{background:#e6f6ea;color:#2a7a4a}.qz .qres.ng{background:#fde8e4;color:#b8442c}
.qz .qres .qmk{font-size:30px;line-height:1}
.qz .qfact{background:#eef8fd;border-radius:14px;padding:8px 12px}
.qz .qfact small{display:block;font-size:12px;font-weight:900;color:#2a8ac8}
.qz .qfact b{display:block;font-size:15px;font-weight:900;margin-top:2px}
.qz .qfact p{margin:2px 0 0;font-size:14px;font-weight:700;line-height:1.7}
.qz .qgo{all:unset;cursor:pointer;justify-self:center;background:#e8608a;color:#fff;font-size:17px;font-weight:900;border-radius:20px;padding:12px 26px;box-shadow:0 4px 0 #b83e66;text-align:center}
.qz .qgo.sub{background:#f3e9d4;color:#5a3e26;box-shadow:0 4px 0 #d8c8a4}
.qz .qend{text-align:center;display:grid;gap:8px}
.qz .qscore{font-size:44px;font-weight:900;color:#e8608a;line-height:1.1}
.qz .qstars{font-size:28px;letter-spacing:4px;color:#e8a23a}
.qz .qmsg{font-size:16px;font-weight:900;line-height:1.6}
.qz .qnew{display:inline-block;background:#ffd84a;color:#5a3e26;border-radius:999px;padding:2px 12px;font-size:13px;font-weight:900}
.qz .qacts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.qz .qscore small{font-size:20px}
.qz .qstat{margin-top:4px}
.qz .qflag{display:flex;align-items:center;gap:10px;text-align:left;background:#fff6d6;border:3px solid #ffd84a;border-radius:18px;padding:8px 10px;animation:qzpop .5s ease-out}
.qz .qflagpic{flex:none;width:96px;border-radius:12px;overflow:hidden}.qz .qflagpic svg{display:block;width:100%;height:auto}
.qz .qflag b{display:block;font-size:15px;font-weight:900;color:#c2471f}.qz .qflag small{display:block;font-size:13px;font-weight:700;line-height:1.5}
.qz .qavg{background:#fde3ec;border-radius:18px;padding:10px;text-align:center;display:grid;gap:2px}
.qz .qavg small{font-size:13px;font-weight:900}.qz .qavg b{font-size:44px;font-weight:900;color:#e8608a;line-height:1.1}.qz .qavg b small{font-size:18px;color:#5a3e26}
.qz .qavg span{font-size:13px;font-weight:700}
.qz .qsec{background:#fff;border:3px solid #f0e2c6;border-radius:18px;padding:10px 12px;display:grid;gap:6px}
.qz .qsec h3{margin:0;font-size:16px;font-weight:900}
.qz .qrow{display:grid;grid-template-columns:1fr 3em;grid-template-areas:"n n" "m p";align-items:center;gap:2px 8px;font-size:14px;font-weight:900}
.qz .qrn{grid-area:n}.qz .qmeter{grid-area:m}.qz .qrp{grid-area:p}
.qz .qrn em{font-style:normal;display:inline-block;margin-left:4px;background:#ffd84a;border-radius:999px;padding:0 6px;font-size:11px}
.qz .qmeter{height:12px;border-radius:6px;background:#efe3c8;overflow:hidden}.qz .qmeter i{display:block;height:100%;background:#4aa874;border-radius:6px}
.qz .qrp{text-align:right}.qz .qrp small{font-size:10px}
.qz .qnote{margin:0;font-size:11px;font-weight:700;opacity:.65}
.qz .qchart{display:flex;align-items:flex-end;gap:4px;height:90px;padding-top:14px}
.qz .qcol{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px}
.qz .qcol i{display:block;width:100%;border-radius:5px 5px 2px 2px}.qz .qcol small{font-size:9px;font-weight:900}
.qz .qleg{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:11px;font-weight:900}.qz .qleg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:3px;vertical-align:-1px}
@media (max-height:800px){.qz .qbody{gap:8px}.qz .qopts{gap:6px}.qz .qo{padding:6px 12px}.qz .qq{margin:0;line-height:1.4}}
@keyframes qzpop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const N = 10, KC = ["#e2674c", "#3e8ec8", "#e8a23a", "#4aa874"], KL = ["ア", "イ", "ウ", "エ"];
  const rnd = n => Math.floor(Math.random() * n);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuf(a).slice(0, n);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // 2026-12-13 絵本の 挿絵：日記と 同じ しくみ（sjPic）。生きものは ずかんの 絵を そのまま、すむ 海の 中に おく。
  // すむ 場所の もんだいは こたえる まで 海を 見せない（こたえの ヒントに しない）
  const HAB = { shore: { b: [["weed", 30, 150], ["rock", 262, 148, .8]] }, reef: { b: [["coral", 44, 144, .8], ["coral", 260, 146, .7]] }, open: { p: [["school", 250, 40, .8]] },
    north: { b: ["iceceil"] }, deep: {}, river: { b: [["weed", 26, 150], ["weed", 276, 150, .9]] } };
  const book_ = (P, cls) => { try { return typeof sjPic === "function" ? '<div class="' + (cls || "qbook") + '">' + sjPic(P) + '</div>' : ""; } catch (e) { return ""; } };
  const scene = s => { const k = spotOf(s) || "shore", h = HAB[k] || {}; return book_({ bg: k, u: 1, b: h.b, p: h.p, c: [[s.id, 150, 82, 172]], alt: s.name + "の すむ 海" }); };
  const svg = (s, o) => { try { return creatureSVG(s, o || {}); } catch (e) { return ""; } };
  const spotOf = s => { if (s.spot) return s.spot; try { for (const k in SPOTS) if (SPOTS[k].ids.includes(s.id)) return k; } catch (e) {} return null; };
  const spotName = k => { try { return SPOTS[k].name; } catch (e) { return k; } };
  const spotDesc = k => { try { return SPOTS[k].desc || ""; } catch (e) { return ""; } };
  // ゲームの 中と おなじ 書き方。教育漢字で ない 字には ふりがな
  const rb = t => esc(t).replace(/礁/g, "<ruby>礁<rt>しょう</rt></ruby>");
  const okFood = f => f && !/しらべて/.test(f);

  // 音（この ファイルの 中だけで ならす。こわれても あそべる）
  let ac = null;
  function beep(ok) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime;
    (ok ? [660, 880, 1320] : [330, 262]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ok ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * .09); g.gain.linearRampToValueAtTime(.18, t + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.001, t + i * .09 + .3);
      o.connect(g); g.connect(ac.destination); o.start(t + i * .09); o.stop(t + i * .09 + .32); }); } catch (e) {} }

  // 問題の もと：本物の 生きもの（でんせつは のぞく）
  function pool() { let L = []; try { L = SHARKS.filter(s => s && s.type !== "legend" && s.a && spotOf(s)); } catch (e) {} return L; }
  function caughtIds() { try { const b = typeof book === "function" ? book() : {}; return Object.keys(b).filter(id => b[id] && b[id].n > 0); } catch (e) { return []; } }

  // 問題を 1つ 作る（kind：かげ・すみか・たべもの・おおきさ）
  function makeQ(kind, s, all, nOpt) {
    if (kind === "kage") {
      const same = all.filter(x => x.id !== s.id && x.kind === s.kind && x.name !== s.name);
      const others = pick(same.length >= nOpt - 1 ? same : all.filter(x => x.id !== s.id && x.name !== s.name), nOpt - 1);
      return { kind, s, q: "この かげは だれかな？", pic: svg(s, { sil: true }), opts: shuf([s, ...others]).map(x => ({ t: x.name, ok: x === s })) };
    }
    if (kind === "sumika") {
      const mine = spotOf(s), keys = Object.keys(SPOTS).filter(k => k !== mine);
      return { kind, s, q: s.name + "が すんで いる ところは どこ？", pic: svg(s), name: s.name, opts: shuf([mine, ...pick(keys, nOpt - 1)]).map(k => ({ t: spotName(k), sub: spotDesc(k), ok: k === mine })) };
    }
    if (kind === "tabemono") {
      const fs = [...new Set(all.filter(x => x.id !== s.id && okFood(x.food) && x.food !== s.food).map(x => x.food))];
      return { kind, s, q: s.name + "が よく 食べる ものは？", pic: svg(s), name: s.name, opts: shuf([s.food, ...pick(fs, nOpt - 1)]).map(f => ({ t: f, ok: f === s.food })) };
    }
    // おおきさ：2ひき くらべ（ずかんの 大きさが 2ばい いじょう ちがう あいて）
    const cands = all.filter(x => x.id !== s.id && x.cm && (x.cm >= s.cm * 2 || x.cm * 2 <= s.cm));
    const o = cands[rnd(cands.length)], big = o.cm > s.cm ? o : s;
    return { kind, s: big, q: "どっちが 大きいかな？", two: true, opts: shuf([s, o]).map(x => ({ t: x.name, pic: svg(x), ok: x === big })) };
  }

  function makeSet(mode) {
    const all = pool(); if (all.length < 8) return [];
    const got = new Set(caughtIds()), mineL = all.filter(s => got.has(s.id));
    const base = mode === "mine" && mineL.length >= 6 ? mineL : all;
    const nOpt = mode === "easy" ? 3 : 4;
    const kinds = shuf(["kage", "kage", "kage", "sumika", "sumika", "sumika", "tabemono", "tabemono", "ookisa", "ookisa"]);
    const used = new Set(), Q = [];
    for (const k of kinds) {
      let s = null;
      for (let t = 0; t < 40 && !s; t++) { const c = base[rnd(base.length)]; if (used.has(c.id)) continue; if (k === "tabemono" && !okFood(c.food)) continue; if (k === "ookisa" && !c.cm) continue; s = c; }
      if (!s) continue; used.add(s.id);
      try { const q = makeQ(k, s, all, nOpt); if (q && q.opts.length >= 2 && q.opts.some(o => o.ok)) Q.push(q); } catch (e) {}
    }
    return Q;
  }

  const MODES = [
    { id: "easy", ic: "3", col: "#4aa874", t: "はじめての クイズ", d: "3つの なかから えらぶよ" },
    { id: "mine", ic: "★", col: "#e8a23a", t: "じぶんの ずかん クイズ", d: "つった ことの ある 生きものから 出るよ" },
    { id: "hard", ic: "4", col: "#3e8ec8", t: "はかせ ちょうせん", d: "4つの なかから。まだ 会って いない 生きものも 出るよ" }
  ];
  // ---- せいせきの きろく（プレイヤーの きろくに quiz として のこす。家族版は クラウドにも）----
  //  quiz = { r:[{at,m,s,n}] さいきんの 回, g:{ "c:fish":[せいかい,もんだい], "p:reef":…, "k:kage":… }, best:{easy:…}, flags:[生きものid], perf:100てんの 回数 }
  const CAT_NM = { fish: "さかな", shark: "サメ・エイ", jelly: "クラゲ", whale: "クジラ・イルカなど", other: "エビ・カニ・貝など" };
  const KIND_NM = { kage: "かげあて", sumika: "すむ 場所", tabemono: "食べもの", ookisa: "どっちが 大きい" };
  const catOf = s => s.kind === "jelly" ? "jelly" : s.type === "whale" ? "whale" : (s.kind !== "sea" || s.type === "ray" || s.isShark) ? "shark" : s.type === "fish" ? "fish" : "other";
  const me = () => { try { return (typeof players !== "undefined" && typeof cur !== "undefined" && cur && players[cur]) ? players[cur] : null; } catch (e) { return null; } };
  const pidNow = () => { try { return cur || ""; } catch (e) { return ""; } };
  // 1回ごとの こたえを みじかい 文字で のこす（なかま・すむ場所・もんだい・○×）。せいせきは ここから 計算する
  const CK = { fish: "f", shark: "s", jelly: "j", whale: "w", other: "o" }, PK = { shore: "a", reef: "b", open: "c", north: "d", deep: "e", river: "g" }, KK = { kage: "k", sumika: "s", tabemono: "t", ookisa: "o" };
  const inv = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
  const CK_ = inv(CK), PK_ = inv(PK), KK_ = inv(KK);
  const lsKey = () => "umiQuizRec:" + pidNow();
  const lsGet = () => { try { return JSON.parse(localStorage.getItem(lsKey()) || "null"); } catch (e) { return null; } };
  // この端末の 控えと クラウドの きろくを あわせる（どちらかが 古くても 回が きえないように）
  function merge(a, b) { a = a || {}; b = b || {}; const byAt = {};
    [...(a.r || []), ...(b.r || [])].forEach(r => { if (r && r.at && (!byAt[r.at] || (r.a && !byAt[r.at].a))) byAt[r.at] = r; });
    const best = {}; [a.best || {}, b.best || {}].forEach(o => Object.keys(o).forEach(k => best[k] = Math.max(best[k] || 0, o[k] || 0)));
    const flags = [...(a.flags || [])]; (b.flags || []).forEach(id => { if (!flags.includes(id)) flags.push(id); });
    return { r: Object.values(byAt).sort((x, y) => x.at - y.at).slice(-150), best, flags, perf: Math.max(a.perf || 0, b.perf || 0) }; }
  const rec = () => { const p = me(); return merge(p && p.quiz, lsGet()); };
  function saveRec(q) { try { localStorage.setItem(lsKey(), JSON.stringify(q)); } catch (e) {}
    const p = me(); if (!p) return; p.quiz = q; p.at = Date.now();
    try { if (typeof pushPlayer === "function") pushPlayer(cur, x => ({ quiz: merge(x.quiz, lsGet()), at: x.at })); } catch (e) {} }
  function tally(R) { const g = {}; R.r.forEach(r => { if (!r.a) return; for (let i = 0; i + 3 < r.a.length; i += 4) { const ok = r.a[i + 3] === "1";
      [["c:", CK_[r.a[i]]], ["p:", PK_[r.a[i + 1]]], ["k:", KK_[r.a[i + 2]]]].forEach(([pre, v]) => { if (!v) return; const x = g[pre + v] || [0, 0]; x[0] += ok ? 1 : 0; x[1]++; g[pre + v] = x; }); } });
    return g; }
  const oldBest = (pid, m) => { try { return +localStorage.getItem("umiQuizBest:" + (pid || "") + ":" + m) || 0; } catch (e) { return 0; } };
  const getBest = (pid, m) => Math.max(rec().best[m] || 0, oldBest(pid, m) * 10);   // まえの 版は 10問中の 数で のこしていた
  const pct = a => a && a[1] ? Math.round(a[0] / a[1] * 100) : 0;

  function open(host, opt) {
    opt = opt || {};
    const root = document.createElement("div"); root.className = "qz";
    root.innerHTML = '<div class="qin"><div class="qroof"></div><div class="qhd"><div><small>うみの がっこう</small><b>さかな クイズ</b></div><button type="button" class="qx">そとに でる</button></div><div class="qbody"></div></div>';
    host.appendChild(root);
    const body = root.querySelector(".qbody");
    const close = () => { root.remove(); if (opt.onClose) opt.onClose(); };
    root.querySelector(".qx").onclick = close;
    let Q = [], qi = 0, marks = [], ans = [], mode = "easy";

    function home() {
      body.innerHTML = book_({ bg: "reef", u: 1, b: [["coral", 40, 144, .8], ["coral", 262, 146, .7]], p: [["book", 150, 120, .9], ["bubbles", 120, 60, .7]], c: [["kakurekumanomi", 92, 62, 96], ["harisenbon", 212, 58, 92, 1]], alt: "海の 中の がっこう" }) + '<p class="qlead">ずかんの 生きものから、10問の クイズが 出るよ。こたえると「うみの ちしき」も わかるよ。</p><div class="qmodes">' +
        MODES.map(m => { const b = getBest(opt.pid, m.id); return '<button type="button" class="qmode" data-m="' + m.id + '"><span class="qic" style="background:' + m.col + '">' + m.ic + '</span><span><b>' + m.t + '</b><small>' + m.d + '</small>' + (b ? '<span class="qbest">いちばん よい 点：' + b + ' てん</span>' : '') + '</span></button>'; }).join("") + '</div><button type="button" class="qgo sub qstat">せいせきを 見る</button>';
      body.querySelectorAll(".qmode").forEach(b => b.onclick = () => start(b.dataset.m));
      body.querySelector(".qstat").onclick = stats;
      body.scrollTop = 0;
    }
    // 2026-12-14 ほうそくの あそび（クラゲを おうちへ）は まちの「クラゲの いりえ」から だけ 入る
    function start(m) { mode = m; Q = makeSet(m); qi = 0; marks = []; ans = []; if (!Q.length) { body.innerHTML = '<p class="qlead">まだ クイズを 作れなかったよ。</p>'; return; } show(); }
    function bar() { return '<div class="qbar"><span>' + (qi + 1) + ' / ' + Q.length + '</span><span class="qdots">' + Q.map((_, i) => '<i class="' + (marks[i] === true ? "ok" : marks[i] === false ? "ng" : i === qi ? "now" : "") + '"></i>').join("") + '</span></div>'; }
    function show() {
      const q = Q[qi];
      body.innerHTML = bar() + '<p class="qq">' + esc(q.q) + '</p>' +
        (q.two ? '' : '<div class="qpic">' + q.pic + '</div>' + (q.name ? '<div class="qname">' + esc(q.name) + '</div>' : '')) +
        '<div class="qopts' + (q.two ? " two" : "") + '">' + q.opts.map((o, i) => q.two
          ? '<button type="button" class="qo pic" data-i="' + i + '">' + o.pic + '<span>' + esc(o.t) + '</span></button>'
          : '<button type="button" class="qo" data-i="' + i + '"><span class="qk" style="background:' + KC[i] + '">' + KL[i] + '</span><span>' + rb(o.t) + (o.sub ? '<small class="qsub">' + esc(o.sub) + '</small>' : '') + '</span></button>').join("") + '</div><div class="qafter"></div>';
      body.querySelectorAll(".qo").forEach(b => b.onclick = () => answer(+b.dataset.i));
      if (location.protocol === "file:") body.querySelectorAll(".qo").forEach(b => { if (q.opts[+b.dataset.i].ok) b.dataset.t = "1"; });   // てもとの テスト用
      body.scrollTop = 0;
    }
    function answer(i) {
      const q = Q[qi], ok = !!q.opts[i].ok; marks[qi] = ok; beep(ok);
      try { ans[qi] = (CK[catOf(q.s)] || "o") + (PK[spotOf(q.s)] || "x") + (KK[q.kind] || "x") + (ok ? "1" : "0"); } catch (e) {}
      body.querySelectorAll(".qo").forEach((b, j) => { b.disabled = true; b.classList.add(q.opts[j].ok ? "ok" : j === i ? "ng" : "dim"); });
      const dots = body.querySelector(".qdots"); if (dots) dots.children[qi].className = ok ? "ok" : "ng";
      const s = q.s, last = qi >= Q.length - 1;
      { const p = body.querySelector(".qpic"), sc = scene(s); if (p) { if (sc) { p.innerHTML = sc; p.classList.add("bk"); } else if (q.kind === "kage") p.innerHTML = svg(s); } }   // こたえたら すむ 海の 挿絵に
      body.querySelector(".qafter").innerHTML = '<div class="qres ' + (ok ? "ok" : "ng") + '"><span class="qmk">' + (ok ? "◯" : "×") + '</span><span>' + (ok ? "せいかい！" : "ざんねん！ こたえは「" + rb(q.opts.find(o => o.ok).t) + "」") + '</span></div>' +
        (q.two ? scene(s) : "") + '<div class="qfact"><small>うみの ちしき</small><b>' + esc(s.name) + '</b><p>' + esc(s.fact || s.ep || "") + '</p></div>' +
        '<button type="button" class="qgo">' + (last ? "けっかを 見る" : "つぎの もんだい") + '</button>';
      body.querySelector(".qgo").onclick = () => { if (last) end(); else { qi++; show(); } };
      const go = body.querySelector(".qgo"); if (go && go.scrollIntoView) go.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    function end() {
      const sc = marks.filter(Boolean).length, n = Q.length, pts = Math.round(sc / n * 100), old = getBest(opt.pid, mode), nw = pts > old;
      const R = rec(); R.r.push({ at: Date.now(), m: mode, s: sc, n, a: ans.join("") });
      if (nw) R.best[mode] = pts;
      // 100てん → まちの がっこうに「さかなの はた」が 1まい ふえる（この 回に 出た 生きものから）
      let flag = null;
      if (sc >= n && n >= 10) { R.perf++; const have = new Set(R.flags); const c = shuf(Q.map(q => q.s)).find(x => !have.has(x.id)) || Q[0].s; flag = c; R.flags.push(c.id); }
      saveRec(R);
      const stars = sc >= n ? 3 : sc >= Math.ceil(n * .7) ? 2 : sc >= Math.ceil(n * .4) ? 1 : 0;
      const msg = sc >= n ? "100てん！ もう 海の はかせだね！" : stars >= 2 ? "すごい！ 海に くわしく なって きたね" : stars >= 1 ? "いい ちょうし！ ずかんを 見て また ちょうせんしよう" : "うみの ちしきを 読んで、もう いちど やってみよう";
      const endPic = book_({ bg: "reef", u: 1, b: [["coral", 40, 144, .8], ["coral", 262, 146, .7]], p: [["book", 150, 122, .8]].concat(stars >= 2 ? [["spark", 150, 34, 1.1], ["spark", 252, 26, .7]] : []), c: Q.slice(0, 3).map((q, i) => [q.s.id, [70, 150, 230][i], [70, 56, 74][i], [96, 104, 96][i], i === 2 ? 1 : 0]), alt: "クイズの おわり" });
      body.innerHTML = endPic + '<div class="qend"><div class="qbar"><span class="qdots">' + marks.map(m => '<i class="' + (m ? "ok" : "ng") + '"></i>').join("") + '</span></div>' +
        '<div class="qscore">' + pts + '<small> てん</small></div><div class="qstars">' + "★".repeat(stars) + "☆".repeat(3 - stars) + '</div>' + (nw ? '<div><span class="qnew">いちばん よい 点を こうしん！</span></div>' : '') +
        '<div class="qmsg">' + msg + '</div>' +
        (flag ? '<div class="qflag"><div class="qflagpic">' + svg(flag) + '</div><div><b>ごほうび！ さかなの はたが ふえたよ</b><small>' + esc(flag.name) + 'の はたが がっこうに かざられるよ（' + R.flags.length + 'まいめ）</small></div></div>' : '') +
        '<div class="qacts"><button type="button" class="qgo" data-a="again">もう いちど</button><button type="button" class="qgo sub" data-a="home">ほかの クイズ</button></div></div>';
      body.querySelector('[data-a="again"]').onclick = () => start(mode);
      body.querySelector('[data-a="home"]').onclick = home;
      if (flag && opt.onFlag) try { opt.onFlag(flag.id); } catch (e) {}
      body.scrollTop = 0;
    }
    function bars(title, list) {   // list: [ [名前, [せいかい,もんだい]] ]
      const L = list.filter(x => x[1] && x[1][1]); if (!L.length) return "";
      const ok = L.filter(x => x[1][1] >= 5), top = ok.length >= 2 ? ok.reduce((a, b) => pct(b[1]) > pct(a[1]) ? b : a) : null;
      return '<div class="qsec"><h3>' + title + '</h3>' + L.map(x => '<div class="qrow"><span class="qrn">' + rb(x[0]) + (x === top ? '<em>とくい！</em>' : '') + '</span><span class="qmeter"><i style="width:' + pct(x[1]) + '%"></i></span><span class="qrp">' + pct(x[1]) + '<small>%</small></span></div>').join("") +
        '<p class="qnote">%は せいかいした わりあい（' + "5問 いじょう こたえた ものから「とくい」を えらぶよ" + '）</p></div>';
    }
    function stats() {
      const R = rec(), rs = R.r, G = tally(R), g = k => G[k];
      if (!rs.length) { body.innerHTML = '<p class="qlead">まだ きろくが ないよ。さいしょの 10問に ちょうせんしよう！</p><button type="button" class="qgo sub" data-a="home">もどる</button>'; body.querySelector('[data-a="home"]').onclick = home; return; }
      const avg = Math.round(rs.reduce((a, r) => a + r.s / r.n, 0) / rs.length * 100), last = rs.slice(-15);
      const MC = { easy: "#4aa874", mine: "#e8a23a", hard: "#3e8ec8" };
      const d = t => { const x = new Date(t); return (x.getMonth() + 1) + "/" + x.getDate(); };
      body.innerHTML = '<div class="qavg"><small>これまでの へいきん</small><b>' + avg + '<small> てん</small></b><span>' + rs.length + '回 ちょうせん・100てん ' + R.perf + '回・はた ' + R.flags.length + 'まい</span></div>' +
        '<div class="qsec"><h3>さいきんの てん</h3><div class="qchart">' + last.map(r => '<div class="qcol"><i style="height:' + Math.max(4, r.s / r.n * 100) + '%;background:' + (MC[r.m] || "#999") + '"></i><small>' + Math.round(r.s / r.n * 100) + '</small></div>').join("") + '</div>' +
        '<div class="qleg">' + MODES.map(m => '<span><i style="background:' + MC[m.id] + '"></i>' + m.t + '</span>').join("") + '</div><p class="qnote">← むかし（' + d(last[0].at) + '）　さいきん（' + d(last[last.length - 1].at) + '）→</p></div>' +
        bars("なかま べつ", Object.keys(CAT_NM).map(k => [CAT_NM[k], g("c:" + k)])) +
        bars("すむ 場所 べつ", (() => { try { return Object.keys(SPOTS).map(k => [spotName(k), g("p:" + k)]); } catch (e) { return []; } })()) +
        bars("もんだいの しゅるい べつ", Object.keys(KIND_NM).map(k => [KIND_NM[k], g("k:" + k)])) +
        '<button type="button" class="qgo sub" data-a="home">もどる</button>';
      body.querySelector('[data-a="home"]').onclick = home; body.scrollTop = 0;
    }
    home();
    return close;
  }
  window.UmiQuiz = { open, makeSet, version: "2026-12-24a" };
})();
