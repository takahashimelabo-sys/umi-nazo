/* 2026-12-18 えほんやさん（まち）：いちど 見た できごとの 絵本を、いつでも 読みかえせる。お店に はいる ときだけ よみこむ。
   どの 本が ならぶかは、これまでの 記録（つった 生きもの・実・王・手紙・日記・ふしぎな 海）から きめる。新しい 記録は ふやさない。
   ページの 文と 絵は、できごとの まど（index.html の nextGift・awaShow）を そのまま つかう。できごとの ほうを 直せば、ここも 同じに なる */
(function () {
  const st = document.createElement("style"); st.textContent = `
.twn .ehy { position: absolute; inset: 0; z-index: 60; display: grid; place-items: end center; padding: 16px 10px calc(env(safe-area-inset-bottom, 0px) + 14px); background: #3f2f1f80; }
.twn .ehy .ein { box-sizing: border-box; width: min(100%, 480px); max-height: 88vh; max-height: 88dvh; display: flex; flex-direction: column; padding: 18px 16px 14px; border: 1px solid transparent; border-image: var(--mado); background: linear-gradient(#fffaf0, #fffaf0) center / calc(100% - 26px) calc(100% - 26px) no-repeat; color: #5a3e26; animation: twnpop .35s ease-out; }
.ehy .ehd { flex: none; text-align: center; padding-bottom: 10px; } .ehy .ehd b { display: block; font-size: 23px; font-weight: 900; } .ehy .ehd p { margin: 3px 0 0; font-size: 13.5px; font-weight: 700; line-height: 1.6; color: #7d6a50; }
.ehy .eta { overflow-y: auto; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; align-content: start; margin: 0 6px; }
.ehy .ebk { all: unset; box-sizing: border-box; cursor: pointer; display: grid; place-items: end center; padding: 14px 8px 0; border-bottom: 11px solid #b98a5a; background: linear-gradient(#e6cfa4, #f1e0bd 80%, #d9bd8c); -webkit-tap-highlight-color: transparent; }
.ehy .ebk > span { position: relative; overflow: hidden; width: min(100%, 138px); aspect-ratio: 3 / 4; border-radius: 4px 9px 8px 4px; background: url("bg/kami.webp?v=1") 0 0 / 256px 256px, linear-gradient(90deg, #0003 0 7%, #fff3 7% 9%, transparent 9%), var(--ec); transition: transform .18s ease-out; }
.ehy .ebk:active > span { transform: translateY(-6px); } .ehy .ebk:focus-visible > span { outline: 3px solid #d8573c; outline-offset: 2px; }
.ehy .ebk b { position: absolute; left: 15%; right: 7%; top: 6%; padding: 5px 3px; border-radius: 7px 5px 8px 6px; background: #fffaf0; color: #5a3e26; text-align: center; font-size: 13.5px; font-weight: 900; line-height: 1.35; word-break: keep-all; overflow-wrap: anywhere; }
.ehy .ebk i { position: absolute; left: 24%; right: 16%; bottom: 8%; height: 54%; display: grid; place-items: center; } .ehy .ebk i > * { display: block; width: auto; height: 100%; max-width: 100%; object-fit: contain; }
.ehy .ebk i.aw::after { content: ""; position: absolute; left: 50%; top: 50%; height: 122%; aspect-ratio: 1; translate: -50% -50%; background: var(--awa); } .ehy .ebk i.aw > * { height: 74%; }
.ehy .ebk i.hk { border-radius: 50%; background: radial-gradient(closest-side, #d8fff0, #8fe8dc99 45%, transparent); }
.ehy .ehn { grid-column: 1 / -1; padding: 22px 12px; text-align: center; font-size: 15.5px; font-weight: 700; line-height: 1.8; }
.ehy .eou { all: unset; cursor: pointer; flex: none; align-self: center; margin-top: 12px; padding: 11px 30px; border-radius: 999px; background: var(--kinu); color: #5a3e26; box-shadow: 0 3px 0 #d3bd8c; font-size: 16px; font-weight: 900; } .ehy .eou:focus-visible { outline: 3px solid #d8573c; outline-offset: 2px; }
/* 読んで いる あいだ：できごとの まどを まちの 上に 出す */
html.twn-on body > #gift.yomi:not([hidden]) { display: grid !important; z-index: 9700; } html.twn-on body > #awast:not([hidden]) { display: flex !important; z-index: 9700; }
#gift.yomi #gok, #gift.yomi .gbait, #gift.yomi .ghint { display: none; }
#eynav { display: flex; align-items: center; justify-content: space-between; gap: 10px; } #eynav button { min-width: 104px; padding: 12px 18px; border: 0; border-radius: 999px; font-family: var(--display); font-weight: 900; font-size: 16px; cursor: pointer; background: var(--kinu); color: #5a3e26; box-shadow: 0 3px 0 #d3bd8c; } #eynav .nx { background: var(--aka); color: #fffaf0; box-shadow: 0 4px 0 var(--akak); } #eynav span { font-weight: 900; font-size: 14px; color: #8a6a44; white-space: nowrap; }
#eyx { position: absolute; z-index: 5; right: 12px; top: calc(12px + env(safe-area-inset-top, 0px)); padding: 9px 16px; border: 0; border-radius: 999px; background: #fffaf0; color: #5a3e26; font-family: var(--display); font-weight: 900; font-size: 14px; cursor: pointer; }
#gscn.nikki > svg { left: 0; top: 0; width: 100%; height: 100%; }
#gift.yomi .eyf { padding: 10px 14px; border-radius: 13px 10px 14px 11px; background: #e4f1f3; font-size: 14.5px; line-height: 1.75; } #gift.yomi .eyf b { display: block; color: #2a6f86; }
@media (max-height: 499px) { .ehy .eta { grid-template-columns: repeat(3, 1fr); } #eyx { right: auto; left: calc(12px + env(safe-area-inset-left, 0px)); } .ehy .ein { max-height: 94vh; } #eynav button { min-width: 84px; padding: 9px 12px; font-size: 15px; } }
`; document.head.appendChild(st);

  // ならぶ 本。pages は できごとの 種類（giftQ に 入れる ものと 同じ形）、awa は 「ふしぎな 海の お話」の ページの はんい
  function books(p) {
    const out = [], bk = p.book || {}, ks = p.kings || {}, av = avatarSVG(p.av, p.hat);
    if ((p.umiAwa || 0) >= 2) out.push({ t: "海が 光った 夜", c: "#3d5796", i: '<i class="hk">' + av + '</i>', awa: [0, 2] });
    if ((p.umiAwa || 0) >= 1) out.push({ t: "わだつみの あわ", c: "#5fb3c4", i: '<i class="aw">' + av + '</i>', awa: [3, AWA_T.length - 1] });
    const C = ["#d98a6a", "#8fb37a", "#d8a94e", "#7fa8c9", "#b892b8", "#c9796f", "#79ada0", "#a99368", "#8a96c4"];
    Object.keys(SJ).forEach((k, n) => { const D = SJ[k], s = p.sj && p.sj[k]; if (!s) return;
      out.push({ t: D.name + "の 日記", c: C[n % C.length], i: "<i>" + sjFace(k) + "</i>",
        pages: [{ kind: "sjletter", k }].concat(D.pages.slice(0, s.pg).map((_, i) => ({ kind: "sjdia", k, i })), p.hats && p.hats[D.hat] ? [{ kind: "sjitem", k }] : []) }); });
    const rum = Object.keys(SPOTS).filter(k => r4At(k, bk) && Object.keys(RUMORS).some(id => byId(id).spot === k));
    if (rum.length) out.push({ t: "でんせつの うわさ", c: "#4d6a8c", i: "<i>" + localFace(rum[0]) + "</i>",
      pages: rum.map(k => ({ kind: "rumor", spot: k, fish: SPOTS[k].ids.map(byId).filter(s => s.r === 4 && bk[s.id]).sort((a, b) => (bk[a.id].at || 0) - (bk[b.id].at || 0))[0] })) });
    SEASON_ORDER.forEach(k => { const any = seriesKings(k).some(x => ks[x.id]), now = seasonKey() === k;
      if (!any && !(p.fruitSeen || {})[k] && !((p.fruitBy || {})[k] > 0) && !(now && ((p.fruit || 0) > 0 || p.rampage > 0))) return;
      const g = { kind: "kgear", key: k, all: kgAllOf(k, ks), reel: kgDone(k, 0, ks), rod: kgDone(k, 1, ks), emb: kgDone(k, 3, ks) };
      out.push({ t: SERIES[k].name + "の 物語", c: "color-mix(in srgb, " + SER_TXT[k].gc + " 62%, #e8d8b4)", i: "<i>" + SER_TXT[k].svg() + "</i>",
        pages: [{ kind: "newfruit", key: k }].concat(any || (now && p.rampage > 0) ? [{ kind: "awaken", key: k }] : [], g.all || g.reel || g.rod || g.emb ? [g] : []) }); });
    if (stormOpen(bk)) out.push({ t: "あらしが きた日", c: "#6a6a92", i: "<i>" + markSVG("arashi", 110) + "</i>", pages: [{ kind: "storm" }] });
    return out;
  }
  const total = () => 2 + Object.keys(SJ).length + 1 + SEASON_ORDER.length + 1;

  function read(b, done) {
    if (b.awa) { awaShow(b.awa[0], b.awa[1], done); return; }
    const G = $("gift"), c = $("gscn"), n = b.pages.length; let i = 0;
    const nav = document.createElement("div"); nav.id = "eynav"; nav.innerHTML = '<button type="button" class="pv">まえ</button><span aria-live="polite"></span><button type="button" class="nx"></button>'; G.querySelector(".gpap").appendChild(nav);
    const x = document.createElement("button"); x.id = "eyx"; x.type = "button"; x.textContent = "とじる"; G.querySelector(".gbox").appendChild(x);
    const pv = nav.querySelector(".pv"), nx = nav.querySelector(".nx"), keep = giftQ;
    const show = m => { i = m; const g = b.pages[i];
      if (g.kind === "sjdia") { const D = SJ[g.k], pg = D.pages[g.i]; G.hidden = false; G.classList.add("ehon"); G.querySelector(".gbox").classList.remove("guide", "gnbook");
        $("gtitle").textContent = pg.t; $("gbody").innerHTML = '<div class="gcond">' + D.name + 'の 日記　' + (g.i + 1) + 'ページ目（ゲームの お話）</div><div class="gmsg">' + pg.b + '</div><div class="eyf"><b>うみの ちしき（本当の こと）</b>' + pg.f + '</div>';
        c.className = "nikki"; c.innerHTML = sjPic({ ...pg.pic, alt: pg.t }) + '<i class="gkami"></i>'; const sv = c.querySelector("svg"); if (sv) sv.setAttribute("preserveAspectRatio", "xMidYMid slice");
        const q = $("gbody"); q.scrollTop = 0; q.onscroll = () => q.classList.toggle("more", q.scrollHeight - q.scrollTop - q.clientHeight > 12); }
      else { serY = g.key || null; giftQ = [g]; try { nextGift(); } finally { serY = null; giftQ = keep; }
        if (g.kind === "awaken") $("gbody").querySelectorAll(".geff").forEach(e => e.remove()); if (g.kind === "sjitem") [...$("gbody").querySelectorAll(".geff")].slice(1).forEach(e => e.remove()); }   // いまの 買いものや きせかえの 案内は、読みかえす ときは 出さない
      pv.style.visibility = i ? "" : "hidden"; nx.textContent = i === n - 1 ? "おしまい" : "つぎへ"; nav.querySelector("span").textContent = n > 1 ? (i + 1) + " / " + n : "";
      const q = $("gbody"); requestAnimationFrame(() => q.onscroll && q.onscroll());
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) [c, q, $("gtitle")].forEach(e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: "ease-out" })); };
    const end = () => { document.removeEventListener("keydown", key, true); G.hidden = true; G.classList.remove("yomi", "ehon"); nav.remove(); x.remove(); c.innerHTML = ""; done(); };
    const key = e => { if (e.key === "Escape") end(); else if (e.key === "ArrowRight" && i < n - 1) show(i + 1); else if (e.key === "ArrowLeft" && i) show(i - 1); else return; e.preventDefault(); e.stopPropagation(); };
    document.addEventListener("keydown", key, true);
    pv.onclick = () => { if (i) show(i - 1); }; nx.onclick = () => { if (i < n - 1) show(i + 1); else end(); }; x.onclick = end;
    G.classList.add("yomi"); show(0); try { nx.focus({ preventScroll: true }); } catch (e) {}
  }

  window.UmiEhon = { books, read, open(host, opt) {
    const p = players[cur], L = books(p), box = document.createElement("div"); box.className = "ehy"; window.__umiTownPause = true;   // 読んで いる あいだは まちの 3D を 止める（スマホを 熱く しない）
    box.innerHTML = '<div class="ein" role="dialog" aria-modal="true" aria-label="えほんやさん"><div class="ehd"><b>えほんやさん</b><p>' + (L.length ? "きみが 出会った できごとが、絵本に なって いるよ。<br>いま " + L.length + "さつ（ぜんぶで " + total() + "さつ）" : "") + '</p></div><div class="eta">' +
      (L.length ? L.map((b, i) => '<button type="button" class="ebk" data-i="' + i + '" style="--ec:' + b.c + '"><span><b>' + b.t + '</b>' + b.i + '</span></button>').join("") : '<div class="ehn">まだ 本が ないよ。<br>海で できごとに 出会うと、<br>ここに 絵本が ならぶよ。</div>') + '</div><button type="button" class="eou">そとに でる</button></div>';
    host.appendChild(box);
    const close = () => { window.__umiTownPause = false; box.remove(); if (opt && opt.onClose) opt.onClose(); };
    box.querySelector(".eou").onclick = close;
    box.querySelectorAll(".ebk").forEach(b => b.onclick = () => { if (box.hidden) return; box.style.visibility = "hidden"; box.hidden = true; read(L[+b.dataset.i], () => { box.hidden = false; box.style.visibility = ""; try { b.focus({ preventScroll: true }); } catch (e) {} }); });
  } };
})();
