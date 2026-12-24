/* 2026-12-07 まち（3Dの ためし）。index.html の さいごで よみこむ。見た目（CSS）も ここから 入れる。2026-12-08 先人の 住人と むかしばなし、うわさの 人たち、町の 浜の びん。2026-12-10 はじめは 時計塔の 前から。2026-12-12 おんがくの いえ、遠くの ぼかしを 3わり よわく */
(function () { const st = document.createElement("style"); st.textContent = "\n/* 2026-12-07 まち（3Dの ためし・家族版だけ） */\n#tabbar.tabbar { grid-template-columns: repeat(5, 1fr) !important; }\n#tabbar.tabbar:has(button[data-tab=\"umi\"]:not([hidden])) { grid-template-columns: repeat(6, 1fr) !important; }\nhtml.twn-on body > *:not(.twn):not(.cray-host){display:none!important}\n.twn{position:fixed;inset:0;z-index:9600;background:#f6e2c4;font-family:var(--display,\"Zen Maru Gothic\",sans-serif);-webkit-user-select:none;user-select:none;overflow:hidden}\n.twn *{box-sizing:border-box;min-width:0}\n.twn [hidden]{display:none!important}\n.twn #twn-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}\n.twn .top{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 10px) max(12px,env(safe-area-inset-right,0px)) 0 max(12px,env(safe-area-inset-left,0px));display:flex;justify-content:space-between;align-items:flex-start;gap:8px;pointer-events:none}\n.twn .ttl{background:#fffaf0;color:#5a3e26;border-radius:16px;padding:6px 14px 7px;box-shadow:0 3px 0 rgba(90,60,30,.22)}\n.twn .ttl b{display:block;white-space:nowrap;font-size:18px;font-weight:900;line-height:1.25}\n.twn .ttl small{display:block;white-space:nowrap;font-size:12px;font-weight:700;opacity:.7}\n.twn .ttl small[hidden]{display:none}\n.twn .tl{flex:none;display:flex;flex-direction:column;align-items:flex-start;gap:8px}\n.twn #twn-map{all:unset;position:relative;box-sizing:border-box;display:block;width:118px;border:3px solid #fffaf0;border-radius:16px;background:#8fd0e4;box-shadow:0 3px 0 rgba(90,60,30,.22);pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.twn #twn-map:focus-visible{outline:3px solid #2a8ac8}\n.twn #twn-map canvas,.twn .mapc canvas{display:block;width:100%;height:100%;border-radius:13px}\n.twn .mk{position:absolute;width:0;height:0;pointer-events:none;--a:0deg;--m:24px}\n.twn .mk s{position:absolute;left:calc(var(--m)*-.5);top:calc(var(--m)*-1.02);width:var(--m);height:calc(var(--m)*1.02);transform-origin:50% 100%;transform:rotate(var(--a));background:#e2574c;clip-path:polygon(50% 0,82% 46%,18% 46%)}\n.twn .mk u{position:absolute;left:calc(var(--m)*-.5);top:calc(var(--m)*-.5);width:var(--m);height:var(--m);box-sizing:border-box;border-radius:50%;border:2px solid #e2574c;background:#fffaf0 center/cover no-repeat}\n.twn .mapbig{position:absolute;inset:0;z-index:30;display:grid;place-items:center;background:rgba(60,40,20,.35);cursor:pointer}\n.twn .mapin{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 12px 12px;border-radius:24px;background:#fffaf0;color:#5a3e26;box-shadow:0 8px 24px rgba(60,40,20,.3)}\n.twn .mapin>b{font-size:19px;font-weight:900;line-height:1.2}\n.twn .mapc{position:relative;width:min(calc(100vw - 44px),calc((100vh - 170px)*var(--ar)),560px);width:min(calc(100vw - 44px),calc((100dvh - 170px)*var(--ar)),560px)}\n.twn .mapc .mk{--m:38px}\n.twn .mapx{all:unset;cursor:pointer;background:#2a8ac8;color:#fff;font-size:16px;font-weight:900;border-radius:14px;padding:9px 26px;box-shadow:0 3px 0 #17609a}\n@media (max-height:520px){.twn #twn-map{width:88px}.twn .mk{--m:20px}.twn .mapc{width:calc((100vh - 116px)*var(--ar))}.twn .mapc .mk{--m:28px}}\n.twn.port .ttl{flex:none}.twn.port .ttl b{font-size:16px}\n.twn .tools{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;pointer-events:auto;max-width:220px}\n.twn .tb{all:unset;cursor:pointer;background:rgba(255,250,240,.94);color:#5a3e26;font-size:14px;font-weight:900;border-radius:14px;padding:9px 12px;box-shadow:0 3px 0 rgba(90,60,30,.2);text-align:center}\n.twn #twn-view{min-width:56px}\n@media (min-width:600px){.twn .tools{max-width:none}}\n.twn .tb.back{background:#2a8ac8;color:#fff;box-shadow:0 3px 0 #17609a}\n.twn .tb[aria-pressed=false]{opacity:.6}\n.twn .panel{display:none}\n.twn .bot{position:absolute;left:0;right:0;bottom:0;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 18px);display:grid;justify-items:center;gap:10px;pointer-events:none}\n.twn .hint{background:rgba(255,250,240,.94);color:#5a3e26;font-size:14px;font-weight:700;border-radius:14px;padding:6px 12px;transition:opacity .8s;text-align:center;line-height:1.5}\n.twn .enter{all:unset;pointer-events:auto;cursor:pointer;background:#e8608a;color:#fff;font-size:18px;font-weight:900;border-radius:22px;padding:13px 22px;box-shadow:0 4px 0 #b83e66;text-align:center;animation:twnpop .5s ease-out}\n.twn .enter.lock{background:#a89a88;box-shadow:0 4px 0 #7a6e60;font-size:15px}\n.twn .hall{position:absolute;inset:0;display:grid;place-items:end center;padding:16px 12px calc(env(safe-area-inset-bottom,0px) + 16px);background:rgba(40,24,60,.45)}\n.twn .hall .hin{position:relative;width:min(100%,440px);max-height:84vh;display:flex;flex-direction:column;background:#2a2048;color:#fff8e8;border-radius:22px;overflow:hidden;box-shadow:0 6px 0 rgba(20,10,40,.35);animation:twnpop .35s ease-out}\n.twn .hall .hcur{height:26px;flex:none;background:repeating-linear-gradient(90deg,#c8343a 0 18px,#a82430 18px 22px);border-bottom:5px solid #e8b84a;border-radius:0 0 50% 50%/0 0 16px 16px}\n.twn .hall .hhd{padding:8px 16px 6px;text-align:center;flex:none}\n.twn .hall .hhd small{display:block;font-size:12px;font-weight:700;color:#e8b84a}\n.twn .hall .hhd b{display:block;font-size:22px;font-weight:900}\n.twn .hall .hhd p{margin:4px 0 0;font-size:12px;font-weight:700;opacity:.8}\n.twn .hall .hlist{overflow:auto;padding:4px 12px 8px;display:grid;gap:8px}\n.twn .hall .hsec{margin:8px 2px 0;font-size:13px;font-weight:900;color:#e8b84a}\n.twn .hall .htr{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;background:#3a2e62;border-radius:14px;padding:10px 12px}\n.twn .hall .htr.sec{background:#33304a;border:2px dashed #6a5a9a}\n.twn .hall .htr.on{background:#fff8e8;color:#2a2048}\n.twn .hall .hic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e8b84a;color:#2a2048;font-size:14px;font-weight:900}\n.twn .hall .htx{flex:1;display:flex;flex-direction:column;gap:2px}\n.twn .hall .htx b{font-size:16px;font-weight:900}\n.twn .hall .htx small{font-size:12px;font-weight:700;opacity:.75}\n.twn .hall .htx em{font-style:normal;font-size:12px;line-height:1.55;margin-top:4px}\n.twn .hall .heq{flex:none;display:flex;gap:3px;align-items:flex-end;height:20px}\n.twn .hall .heq i{width:4px;background:#c8343a;border-radius:2px;animation:twneq .8s ease-in-out infinite}\n.twn .hall .heq i:nth-child(2){animation-delay:.2s}.twn .hall .heq i:nth-child(3){animation-delay:.4s}\n@keyframes twneq{0%,100%{height:5px}50%{height:20px}}\n.twn .hall .hclose{all:unset;cursor:pointer;flex:none;margin:6px 12px 12px;text-align:center;background:#e8b84a;color:#2a2048;font-size:16px;font-weight:900;border-radius:14px;padding:12px}\n.twn .tale{position:absolute;inset:0;display:grid;place-items:end center;padding:16px 12px calc(env(safe-area-inset-bottom,0px) + 16px);background:rgba(60,40,20,.25)}\n.twn .tale .tin{width:min(100%,440px);max-height:78vh;overflow:auto;background:#fffaf0;color:#5a3e26;border-radius:22px;padding:14px 16px 12px;box-shadow:0 6px 0 rgba(90,60,30,.25);animation:twnpop .35s ease-out}\n.twn .tale .thd{display:flex;align-items:center;gap:10px}\n.twn .tale .tface svg{width:56px;height:56px;display:block;border-radius:50%}\n.twn .tale .thd small{display:block;font-size:12px;font-weight:700;opacity:.7}\n.twn .tale .thd b{font-size:18px;font-weight:900}\n.twn .tale .tt{margin:10px 0 4px;font-size:18px;font-weight:900}\n.twn .tale .tb{margin:0;font-size:16px;font-weight:700;line-height:1.8}\n.twn .tale .tf{margin-top:10px;background:#eef8fd;border-radius:14px;padding:8px 12px}\n.twn .tale .tf small{font-size:12px;font-weight:900;color:#2a8ac8}\n.twn .tale .tf p{margin:2px 0 0;font-size:14px;font-weight:700;line-height:1.7}\n.twn .tale .tdots{display:flex;gap:6px;justify-content:center;margin:10px 0 6px}\n.twn .tale .tdots i{width:8px;height:8px;border-radius:50%;background:#e2d4b8}\n.twn .tale .tdots i.on{background:#e8a23a}\n.twn .tale .tact{display:flex;gap:8px;justify-content:center}\n.twn .tale .tact button{all:unset;cursor:pointer;padding:10px 14px;border-radius:14px;background:#f3e9d4;font-size:15px;font-weight:900;min-height:24px}\n.twn .tale .tact .tnext{background:#e8608a;color:#fff}\n.twn .tale .tact button:disabled{opacity:.35;cursor:default}\n@keyframes twnpop{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}\n.twn .say{position:absolute;left:0;top:0;pointer-events:none;background:#fffaf0;color:#5a3e26;font-size:15px;font-weight:900;border-radius:14px;padding:6px 11px;box-shadow:0 3px 0 rgba(90,60,30,.3);max-width:min(70vw,280px);translate:-50% -100%;opacity:0;transition:opacity .25s;line-height:1.45;text-align:center}\n.twn .say::after{content:\"\";position:absolute;left:50%;bottom:-7px;translate:-50% 0;border:8px solid transparent;border-top-color:#fffaf0;border-bottom:0}\n.twn .say.on{opacity:1}\n.twn .joy{position:absolute;left:0;top:0;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;border:4px solid rgba(255,250,240,.8);background:rgba(255,250,240,.2);pointer-events:none}\n.twn .joy i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,250,240,.92);box-shadow:0 3px 0 rgba(90,60,30,.25)}\n.twn .load{position:absolute;inset:0;display:grid;place-items:center;background:#f6e2c4;color:#8a5a2a;font-size:18px;font-weight:900;transition:opacity .8s}\n.twn .load.done{opacity:0;pointer-events:none}\n.twnsail{position:fixed;inset:0;z-index:9800;display:grid;place-items:center;background:#d8eef4;font-family:var(--display,\"Zen Maru Gothic\",sans-serif);color:#24404c;transition:opacity .55s}\n.twnsail.bye{opacity:0}\n.twnsail canvas{position:absolute;inset:0;width:100%;height:100%}\n.twnsail b,.twnsail small{position:absolute;left:50%;translate:-50% 0;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;margin:0;padding:7px 18px;border-radius:18px;background:rgba(255,250,240,.93);text-align:center;text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere}\n.twnsail b{top:calc(env(safe-area-inset-top,0px) + 5vh);font-size:23px;font-weight:900}\n.twnsail small{bottom:calc(env(safe-area-inset-bottom,0px) + 6vh);font-size:16px;font-weight:800;line-height:1.5}\n@media (max-height:520px){.twnsail b{top:8px}.twnsail small{bottom:8px}}\n.twnpill{position:fixed;left:50%;translate:-50% 0;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:60;all:unset;position:fixed;left:50%;translate:-50% 0;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:60;cursor:pointer;background:#e8a23a;color:#fff;font-family:var(--display,sans-serif);font-weight:900;font-size:16px;border-radius:20px;padding:10px 18px;box-shadow:0 4px 0 #b87a1a}\n"; document.body.appendChild(st); })();

/* 2026-12-07 まち（3Dの ためし・家族版だけ）：木の おもちゃの 町を 紙の キャラで あるく。
   「まち」タブで ひらく。つりぐやさん → どうぐの おみせ、おもちゃやさん → たからの ガチャ。
   ひらいて いる あいだだけ 3Dを うごかし、とじたら ぜんぶ かたづける（ほんたいが あつく ならない ように） */
(function () {
function hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function shade(h, k) { return "rgb(" + hex(h).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)).join(",") + ")"; }
const SJ_HATS = {};
const CH = {
  kuma: { label: "くま", fur: "#b5794a", face: "#f2d2a8", shirt: "#4f8fe0", stripe: "#ffffff", pants: "#4a5a7a", hat: "bucket", hatCol: "#6f9a5a", ears: "round" },
  usagi: { label: "うさぎ", fur: "#f6f1ea", face: "#fffaf4", shirt: "#ff9fb8", stripe: null, pants: "#7fb0e0", hat: "straw", hatCol: "#f2cf7a", ears: "long" },
  neko: { label: "ねこ", fur: "#f2a356", face: "#fff0dc", shirt: "#ffd84a", stripe: null, pants: "#ffd84a", hat: "rainhat", hatCol: "#ffd84a", ears: "tri" },
  penguin: { label: "ペンギン", fur: "#3d4a6e", face: "#ffffff", shirt: "#ff6a4a", stripe: null, pants: "#3d4a6e", hat: "captain", hatCol: "#ffffff", ears: "none" },
  shirokuma: { label: "しろくま", fur: "#f2f5f8", face: "#ffffff", shirt: "#e8504a", stripe: "#ffffff", pants: "#3a5a8a", hat: "beanie", hatCol: "#3a8ad8", ears: "round", earIn: "#d8e2ec", nose: "#2a2a34" },
  iruka: { label: "イルカ", fur: "#6aa8dc", face: "#e6f4fc", shirt: "#ffb02a", stripe: null, pants: "#2a6aa8", hat: "none", ears: "none" },
  panda: { label: "パンダ", fur: "#f8f8f2", face: "#ffffff", shirt: "#6cc35a", stripe: null, pants: "#2e2e2e", hat: "leaf", hatCol: "#4fae5a", ears: "round", earCol: "#2e2e2e", earIn: "#2e2e2e", nose: "#2e2e2e" },
  lion: { label: "ライオン", fur: "#f0b84a", face: "#fbe6b8", shirt: "#4fb0a0", stripe: "#ffffff", pants: "#7a5a3a", hat: "none", ears: "round", mane: "#c8702a", earIn: "#e89a4a", nose: "#7a3a1a" }
};
const AV_OLD = { same: "kuma", kurage: "usagi", tako: "neko", kame: "kuma", fugu: "neko", kujira: "penguin" };
const normAv = k => CH[k] ? k : (AV_OLD[k] || "kuma");
let agid = 0;
function softG(col) { const id = "ag" + (++agid); return { id, def: '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + shade(col, .35) + '"/><stop offset=".6" stop-color="' + col + '"/><stop offset="1" stop-color="' + shade(col, -.18) + '"/></radialGradient>' }; }

/* ---------- 2026-11-04（試験版）キャラを クレヨン画に ----------
   かたちは そのまま。グラデーション → 平らな 色、ふちは その色の こい色、大きな ところに ななめの ぬりあと。
   2026-11-04 ②に：紙の すじ（cgrain）と 線の ゆらし（cwob）は 外し、止まって いる 画面は「平らな 色＋ふち＋ななめの ぬりあと」。
   2026-11-05 うごく つり場（横向き）は ぬりあとで カクつくので「平らな 色＋ふち」だけ（形の 数を ふやさない） */
const CRAYON = true;
const CRAY_DEFS = '<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>' +
  '<filter id="cwob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>' +
  '<filter id="cgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6 .55" numOctaves="1" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .97  0 0 0 -3 1.35" result="s"/><feComposite in="s" in2="SourceAlpha" operator="in" result="si"/><feComponentTransfer in="si" result="ss"><feFuncA type="linear" slope=".5"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="ss"/></feMerge></filter>' +
  '<pattern id="chatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M0 2.5 H5" stroke="#ffffff" stroke-width=".9" opacity=".22"/></pattern></defs></svg>';
const crayCache = new Map();
let crayHost = null;
function crayonize(raw, rich) {
  const key = (rich ? "R" : "L") + raw; if (crayCache.has(key)) return crayCache.get(key);
  if (!document.getElementById("cwob")) document.body.insertAdjacentHTML("afterbegin", CRAY_DEFS);
  if (!crayHost) { crayHost = document.createElementNS("http://www.w3.org/2000/svg", "svg"); crayHost.setAttribute("style", "position:absolute;left:-9999px;top:0;width:200px;height:200px;visibility:hidden"); document.body.appendChild(crayHost); }
  const NS = "http://www.w3.org/2000/svg", toRGB = c => { c = String(c).trim(); let m; if ((m = c.match(/^#([0-9a-f]{3})$/i))) return m[1].split("").map(h => parseInt(h + h, 16)); if ((m = c.match(/^#([0-9a-f]{6})/i))) return [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)); if ((m = c.match(/rgb\((\d+),\s*(\d+),\s*(\d+)/))) return [+m[1], +m[2], +m[3]]; return null; };
  const dark = c => { const a = toRGB(c); if (!a) return "#8a6a4a"; return (a[0] + a[1] + a[2]) / 3 > 225 ? "#d4c4a4" : "#" + a.map(v => Math.round(v * .72).toString(16).padStart(2, "0")).join(""); };
  let out = raw;
  try {
    crayHost.innerHTML = raw; const grads = {};
    crayHost.querySelectorAll("radialGradient,linearGradient").forEach(g => { const st = g.querySelectorAll("stop"); grads[g.id] = (st[Math.min(1, st.length - 1)] || st[0]).getAttribute("stop-color"); });
    crayHost.querySelectorAll("ellipse,path,circle,rect,polygon").forEach(el => {
      let f = el.getAttribute("fill"); if (!f || f === "none") return;
      const m = f.match(/url\(#([^)]+)\)/); if (m) { if (!grads[m[1]]) return; f = grads[m[1]]; el.setAttribute("fill", f); }
      if (el.getAttribute("opacity") && +el.getAttribute("opacity") < .7) return;
      let bb; try { bb = el.getBBox(); } catch (e) { return; } const area = bb.width * bb.height; if (area < 60) return;   // 目・はな など 小さい ものは そのまま
      if (!rich) { el.setAttribute("stroke", dark(f)); el.setAttribute("stroke-width", area > 400 ? 2.4 : 1.8); el.setAttribute("stroke-linejoin", "round"); return; }   // つり場（うごく）：形の 数を ふやさず、色と ふちだけ
      const g = document.createElementNS(NS, "g");
      el.parentNode.insertBefore(g, el); g.appendChild(el);
      { const h = el.cloneNode(); h.setAttribute("fill", "url(#chatch)"); h.removeAttribute("class"); g.appendChild(h); }   // ぬりあとは うごかない 場所だけ（つり場は 色と ふちだけで 軽く）
      const o = el.cloneNode(); o.setAttribute("fill", "none"); o.removeAttribute("class"); o.setAttribute("stroke", dark(f)); o.setAttribute("stroke-width", area > 400 ? 2.4 : 1.8); o.setAttribute("stroke-linejoin", "round"); g.appendChild(o);
    });
    crayHost.querySelectorAll('ellipse[fill="#ff8a8a"]').forEach(el => { const cx = +el.getAttribute("cx"), cy = +el.getAttribute("cy"), sp = document.createElementNS(NS, "path");
      sp.setAttribute("d", "M" + (cx - 3) + " " + cy + " q2.5 -3 5 0 q-2.5 3 -5 0 M" + (cx - 4) + " " + (cy + 2) + " q3 -2 6 1"); sp.setAttribute("stroke", "#ff8a9a"); sp.setAttribute("stroke-width", "2"); sp.setAttribute("fill", "none"); sp.setAttribute("stroke-linecap", "round"); sp.setAttribute("opacity", ".8"); el.replaceWith(sp); });
    crayHost.querySelectorAll("defs").forEach(d => { if (!d.querySelector("pattern,filter,clipPath,mask")) d.remove(); });
    out = '<g>' + crayHost.innerHTML + '</g>'; crayHost.innerHTML = "";
  } catch (e) { out = raw; }
  if (crayCache.size > 300) crayCache.clear(); crayCache.set(key, out); return out;
}
function animal(kind, x, y, s, opt = {}) {
  const raw = animalRaw(kind, x, y, s, opt);
  return CRAYON ? crayonize(raw, !opt.face) : raw;   // face:"right"＝つり場（うごく）は 軽い 版
}
function animalRaw(kind, x, y, s, opt = {}) {
  kind = normAv(kind);
  const c = CH[kind], fur = softG(c.fur), shirt = softG(c.shirt), R = opt.face === "right", m = opt.mood || "normal", B = !!opt.back, st = opt.step || 0;
  const fx = R ? 8 : 0, footCol = shade(c.pants === c.fur ? "#ff9a3a" : c.fur, -.1);
  let o = "";
  { const f1x = R ? -10 + st * 7 : -10, f2x = R ? 13 - st * 7 : 10, f1y = R ? -4 - Math.max(0, -st) * 3 : -4 - (st > 0 ? 5 : 0), f2y = R ? -4 - Math.max(0, st) * 3 : -4 - (st < 0 ? 5 : 0);
  o += '<ellipse cx="' + f1x + '" cy="' + f1y + '" rx="9" ry="5" fill="' + footCol + '"/><ellipse cx="' + f2x + '" cy="' + f2y + '" rx="9" ry="5" fill="' + footCol + '"/>'; }
  if (R) o += '<ellipse cx="-20" cy="-26" rx="6" ry="9" fill="url(#' + (kind === "penguin" || kind === "iruka" ? fur.id : shirt.id) + ')" transform="rotate(30 -20 -26)"/>';
  o += '<path d="M-20 -8 Q-22 -40 0 -42 Q22 -40 20 -8 Q0 -2 -20 -8Z" fill="url(#' + shirt.id + ')"/>';
  if (c.stripe) for (let i = 0; i < 3; i++) o += '<path d="M-20 ' + (-34 + i * 9) + ' Q0 ' + (-31 + i * 9) + ' 20 ' + (-34 + i * 9) + '" stroke="' + c.stripe + '" stroke-width="3.5" fill="none" opacity=".9"/>';
  if (kind === "usagi") o += '<path d="M-12 -36 L-12 -22 M12 -36 L12 -22" stroke="#4a7ab0" stroke-width="3"/><rect x="-14" y="-24" width="28" height="16" rx="5" fill="' + c.pants + '"/>';
  if (kind === "penguin" && !B) o += '<path d="M-14 -38 L-14 -10 M14 -38 L14 -10" stroke="#ffd84a" stroke-width="3"/><ellipse cx="' + (R ? 4 : 0) + '" cy="-20" rx="9" ry="12" fill="#ffffff"/>';
  if (kind === "neko" && !B) o += '<circle cx="' + (R ? 4 : 0) + '" cy="-30" r="2" fill="#e8b020"/><circle cx="' + (R ? 4 : 0) + '" cy="-20" r="2" fill="#e8b020"/>';
  const armFill = 'url(#' + (kind === "penguin" || kind === "iruka" ? fur.id : shirt.id) + ')';
  if (!R) o += '<ellipse cx="-22" cy="-24" rx="6" ry="9" fill="' + armFill + '" transform="rotate(20 -22 -24)"/><ellipse cx="22" cy="-24" rx="6" ry="9" fill="' + armFill + '" transform="rotate(-20 22 -24)"/>';
  const hy = -64;
  // ears (pushed back when facing right)
  const ex = R ? -5 : 0;
  if (c.mane) { o += '<circle cx="' + (R ? -3 : 0) + '" cy="' + hy + '" r="36" fill="' + c.mane + '"/>'; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; o += '<circle cx="' + ((R ? -3 : 0) + 35 * Math.cos(a)).toFixed(1) + '" cy="' + (hy + 33 * Math.sin(a)).toFixed(1) + '" r="7" fill="' + c.mane + '"/>'; } }
  if (kind === "iruka") o += '<path d="M' + (R ? -14 : -8) + ' ' + (hy - 20) + ' Q' + (R ? -16 : -4) + ' ' + (hy - 42) + ' ' + (R ? -30 : 12) + ' ' + (hy - 46) + ' Q' + (R ? -8 : 6) + ' ' + (hy - 30) + ' ' + (R ? 2 : 10) + ' ' + (hy - 22) + 'Z" fill="' + shade(c.fur, -.12) + '"/>';
  if (c.ears === "round") { const ef = c.earCol || 'url(#' + fur.id + ')', ei = B ? ef : (c.earIn || c.face); o += '<circle cx="' + (-20 + ex) + '" cy="' + (hy - 20) + '" r="9" fill="' + ef + '"/><circle cx="' + (20 + ex) + '" cy="' + (hy - 20) + '" r="9" fill="' + ef + '"/><circle cx="' + (-20 + ex) + '" cy="' + (hy - 20) + '" r="4.5" fill="' + ei + '"/><circle cx="' + (20 + ex) + '" cy="' + (hy - 20) + '" r="4.5" fill="' + ei + '"/>'; }
  if (c.ears === "long") { const r1 = R ? -24 : -10, r2 = R ? -8 : 12; o += '<ellipse cx="' + (-11 + ex) + '" cy="' + (hy - 34) + '" rx="7" ry="20" fill="url(#' + fur.id + ')" transform="rotate(' + r1 + ' ' + (-11 + ex) + ' ' + (hy - 20) + ')"/><ellipse cx="' + (11 + ex) + '" cy="' + (hy - 34) + '" rx="7" ry="20" fill="url(#' + fur.id + ')" transform="rotate(' + r2 + ' ' + (11 + ex) + ' ' + (hy - 20) + ')"/><ellipse cx="' + (-11 + ex) + '" cy="' + (hy - 32) + '" rx="3.5" ry="14" fill="#ffc2d0" transform="rotate(' + r1 + ' ' + (-11 + ex) + ' ' + (hy - 20) + ')"/><ellipse cx="' + (11 + ex) + '" cy="' + (hy - 32) + '" rx="3.5" ry="14" fill="#ffc2d0" transform="rotate(' + r2 + ' ' + (11 + ex) + ' ' + (hy - 20) + ')"/>'; }
  if (c.ears === "tri") o += '<path d="M' + (-26 + ex) + ' ' + (hy - 6) + ' L' + (-22 + ex) + ' ' + (hy - 32) + ' L' + (-6 + ex) + ' ' + (hy - 20) + 'Z M' + (26 + ex) + ' ' + (hy - 6) + ' L' + (22 + ex) + ' ' + (hy - 32) + ' L' + (6 + ex) + ' ' + (hy - 20) + 'Z" fill="url(#' + fur.id + ')"/>';
  o += '<ellipse cx="0" cy="' + hy + '" rx="28" ry="25" fill="url(#' + fur.id + ')"/>';
  if (!B) {
  // face features (shifted toward the rod when facing right)
  const L = R ? 2 : -10, Rr = R ? 18 : 10, nx = R ? 16 : 0;
  if (kind === "penguin") o += '<path d="M' + (-20 + fx) + ' ' + (hy + 4) + ' Q' + (-22 + fx) + ' ' + (hy - 16) + ' ' + (-8 + fx) + ' ' + (hy - 14) + ' Q' + fx + ' ' + (hy - 6) + ' ' + (8 + fx) + ' ' + (hy - 14) + ' Q' + (24 + fx * .4) + ' ' + (hy - 16) + ' ' + (22 + fx * .4) + ' ' + (hy + 4) + ' Q' + fx + ' ' + (hy + 26) + ' ' + (-20 + fx) + ' ' + (hy + 4) + 'Z" fill="#ffffff"/>';
  if (kind === "kuma") o += '<ellipse cx="' + nx + '" cy="' + (hy + 9) + '" rx="' + (R ? 10 : 11) + '" ry="8" fill="' + c.face + '"/><ellipse cx="' + (nx + (R ? 3 : 0)) + '" cy="' + (hy + 5) + '" rx="4" ry="3" fill="#3a2418"/>';
  if (kind === "usagi") o += '<ellipse cx="' + (nx + (R ? 4 : 0)) + '" cy="' + (hy + 6) + '" rx="3" ry="2.2" fill="#ff8fa8"/>';
  if (kind === "shirokuma" || kind === "lion") o += '<ellipse cx="' + nx + '" cy="' + (hy + 9) + '" rx="' + (R ? 10 : 11) + '" ry="8" fill="' + (kind === "lion" ? c.face : "#e4ebf2") + '"/><ellipse cx="' + (nx + (R ? 3 : 0)) + '" cy="' + (hy + 5) + '" rx="4" ry="3" fill="' + c.nose + '"/>';
  if (kind === "panda") { const L0 = R ? 2 : -10, R0 = R ? 18 : 10; o += '<ellipse cx="' + L0 + '" cy="' + (hy) + '" rx="6.5" ry="8.5" fill="#2e2e2e" transform="rotate(25 ' + L0 + ' ' + hy + ')"/><ellipse cx="' + R0 + '" cy="' + hy + '" rx="6.5" ry="8.5" fill="#2e2e2e" transform="rotate(-25 ' + R0 + ' ' + hy + ')"/><circle cx="' + L0 + '" cy="' + (hy - 1) + '" r="4.2" fill="#fff"/><circle cx="' + R0 + '" cy="' + (hy - 1) + '" r="4.2" fill="#fff"/><ellipse cx="' + (nx + (R ? 3 : 0)) + '" cy="' + (hy + 7) + '" rx="3.6" ry="2.6" fill="#2e2e2e"/>'; }
  if (kind === "iruka") o += R ? '<ellipse cx="24" cy="' + (hy + 7) + '" rx="13" ry="6.5" fill="' + c.face + '"/><circle cx="-4" cy="' + (hy - 18) + '" r="1.8" fill="' + shade(c.fur, -.3) + '"/>' : '<ellipse cx="0" cy="' + (hy + 11) + '" rx="12" ry="7.5" fill="' + c.face + '"/><circle cx="0" cy="' + (hy - 18) + '" r="1.8" fill="' + shade(c.fur, -.3) + '"/>';
  if (kind === "neko") o += '<path d="M' + (-8 + fx * .5) + ' ' + (hy - 22) + ' l2 7 M' + (fx * .5) + ' ' + (hy - 24) + ' l0 7 M' + (8 + fx * .5) + ' ' + (hy - 22) + ' l-2 7" stroke="' + shade(c.fur, -.25) + '" stroke-width="2.5" stroke-linecap="round"/><path d="M' + (nx - 2 + (R ? 4 : 0)) + ' ' + (hy + 5) + ' l2 2 l2 -2Z" fill="#e8708a"/>' +
    (R ? '<path d="M24 ' + (hy + 6) + ' h12 M24 ' + (hy + 10) + ' l11 3" stroke="#ffffff" stroke-width="1" opacity=".8"/>' : '<path d="M-14 ' + (hy + 6) + ' h-12 M-14 ' + (hy + 10) + ' l-11 3 M14 ' + (hy + 6) + ' h12 M14 ' + (hy + 10) + ' l11 3" stroke="#ffffff" stroke-width="1" opacity=".8"/>');
  if (kind === "penguin") o += R ? '<path d="M18 ' + (hy + 3) + ' L32 ' + (hy + 7) + ' L18 ' + (hy + 11) + 'Z" fill="#ff9a3a"/>' : '<path d="M-6 ' + (hy + 6) + ' L6 ' + (hy + 6) + ' L0 ' + (hy + 13) + 'Z" fill="#ff9a3a"/>';
  const ey = hy - 1;
  if (m === "happy") o += '<path d="M' + (L - 4) + ' ' + ey + ' q4 -5 8 0 M' + (Rr - 4) + ' ' + ey + ' q4 -5 8 0" stroke="#2a1a12" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else if (m === "wow") o += '<circle cx="' + L + '" cy="' + ey + '" r="4.6" fill="#2a1a12"/><circle cx="' + Rr + '" cy="' + ey + '" r="4.6" fill="#2a1a12"/><circle cx="' + (L + 1.5) + '" cy="' + (ey - 1.8) + '" r="1.8" fill="#fff"/><circle cx="' + (Rr + 1.5) + '" cy="' + (ey - 1.8) + '" r="1.8" fill="#fff"/>';
  else o += '<g class="blink"><ellipse cx="' + L + '" cy="' + ey + '" rx="' + (R ? 2.6 : 3) + '" ry="4" fill="#2a1a12"/><ellipse cx="' + Rr + '" cy="' + ey + '" rx="3" ry="4" fill="#2a1a12"/><circle cx="' + (L + 1) + '" cy="' + (ey - 1.5) + '" r="1.2" fill="#fff"/><circle cx="' + (Rr + 1) + '" cy="' + (ey - 1.5) + '" r="1.2" fill="#fff"/></g>';
  o += R ? '<ellipse cx="24" cy="' + (hy + 8) + '" rx="4.5" ry="3" fill="#ff8a8a" opacity=".5"/><ellipse cx="-6" cy="' + (hy + 8) + '" rx="3.5" ry="2.6" fill="#ff8a8a" opacity=".4"/>' : '<ellipse cx="-18" cy="' + (hy + 8) + '" rx="5" ry="3" fill="#ff8a8a" opacity=".45"/><ellipse cx="18" cy="' + (hy + 8) + '" rx="5" ry="3" fill="#ff8a8a" opacity=".45"/>';
  const mx = R ? (kind === "penguin" ? 22 : kind === "iruka" ? 26 : 14) : 0, my = hy + (kind === "penguin" ? 15 : kind === "iruka" ? 12 : 11);
  if (m === "wow") o += '<ellipse cx="' + mx + '" cy="' + (my + 1) + '" rx="2.6" ry="3.4" fill="#5a2a2a"/>';
  else if (m === "happy") o += '<path d="M' + (mx - 4) + ' ' + my + ' q4 6 8 0Z" fill="#c9403a"/>';
  else if (m === "sad") o += '<path d="M' + (mx - 3) + ' ' + (my + 2) + ' q3 -3 6 0" stroke="#2a1a12" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  else if (kind !== "penguin") o += '<path d="M' + (mx - 3) + ' ' + my + ' q3 3 6 0" stroke="#2a1a12" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  // hats
  const ht = hy - 22, hx = R ? 3 : 0;
  o += '<g transform="translate(' + hx + ' 0)">'; const hatK = opt.hat || c.hat; if (SJ_HATS[hatK]) o += SJ_HATS[hatK](ht, R);
  if (hatK === "bucket") o += '<path d="M-26 ' + (ht + 4) + ' Q0 ' + (ht - 4) + ' 26 ' + (ht + 4) + ' L20 ' + (ht - 6) + ' Q0 ' + (ht - 22) + ' -20 ' + (ht - 6) + 'Z" fill="' + c.hatCol + '"/><path d="M-20 ' + (ht - 4) + ' Q0 ' + (ht - 10) + ' 20 ' + (ht - 4) + '" stroke="' + shade(c.hatCol, -.25) + '" stroke-width="3" fill="none"/><path d="M-14 ' + (ht - 8) + ' l-6 -8 l-2 6Z" fill="#ff6a4a"/>';
  if (hatK === "straw") o += '<ellipse cx="0" cy="' + (ht + 4) + '" rx="34" ry="7" fill="' + c.hatCol + '"/><path d="M-16 ' + (ht + 4) + ' Q-16 ' + (ht - 14) + ' 0 ' + (ht - 14) + ' Q16 ' + (ht - 14) + ' 16 ' + (ht + 4) + 'Z" fill="' + shade(c.hatCol, .1) + '"/><rect x="-16" y="' + (ht - 2) + '" width="32" height="5" fill="#ff8fb0"/><circle cx="' + (R ? -12 : 12) + '" cy="' + ht + '" r="5" fill="#ffffff"/><circle cx="' + (R ? -12 : 12) + '" cy="' + ht + '" r="2" fill="#ffd84a"/>';
  if (hatK === "rainhat") o += '<path d="M-30 ' + (ht + 8) + ' Q0 ' + (ht + 2) + ' 30 ' + (ht + 8) + ' Q28 ' + (ht + 14) + ' 22 ' + (ht + 10) + ' L18 ' + (ht - 4) + ' Q0 ' + (ht - 18) + ' -18 ' + (ht - 4) + ' L-22 ' + (ht + 10) + ' Q-28 ' + (ht + 14) + ' -30 ' + (ht + 8) + 'Z" fill="' + c.hatCol + '"/>';
  if (hatK === "beanie") o += '<path d="M-22 ' + (ht + 6) + ' Q-22 ' + (ht - 18) + ' 0 ' + (ht - 20) + ' Q22 ' + (ht - 18) + ' 22 ' + (ht + 6) + 'Z" fill="' + c.hatCol + '"/><rect x="-23" y="' + (ht + 1) + '" width="46" height="7" rx="3.5" fill="' + shade(c.hatCol, .3) + '"/><circle cy="' + (ht - 21) + '" r="6" fill="#ffffff"/>';
  if (hatK === "leaf") { const y0 = ht + 2, y1 = ht - 9; // 笹の 小枝（節の ある 細い 茎と、細長い 葉が 3まい）
    o += '<path d="M0 ' + y0 + ' L1.5 ' + y1 + '" stroke="#7ab84a" stroke-width="2.6" stroke-linecap="round"/><path d="M-1.4 ' + (ht - 3) + ' h3.8" stroke="#4a8a2a" stroke-width="1.2"/>' +
      '<path d="M1.5 ' + y1 + ' q9 -6 19 -4 q-9 2 -19 4Z" fill="' + c.hatCol + '"/><path d="M1.5 ' + y1 + ' q-7 -6 -16 -6 q6 4 16 6Z" fill="' + c.hatCol + '"/><path d="M1.2 ' + (ht - 5) + ' q10 -1 17 3.5 q-10 0 -17 -3.5Z" fill="' + c.hatCol + '"/>' +
      '<path d="M3 ' + (y1 - .5) + ' q8 -4 15 -4 M0 ' + (y1 - .5) + ' q-6 -4 -13 -5 M3 ' + (ht - 4.6) + ' q7 -.5 13 2.5" stroke="#a8e08a" stroke-width=".8" fill="none" opacity=".8"/>'; }

  if (hatK === "captain") o += '<path d="M-22 ' + (ht + 2) + ' L22 ' + (ht + 2) + ' L24 ' + (ht - 10) + ' Q0 ' + (ht - 20) + ' -24 ' + (ht - 10) + 'Z" fill="#ffffff"/><rect x="-22" y="' + (ht - 2) + '" width="44" height="5" fill="#2a3a5a"/><path d="M' + (R ? 2 : -16) + ' ' + (ht + 4) + ' Q' + (R ? 18 : 0) + ' ' + (ht + 10) + ' ' + (R ? 30 : 16) + ' ' + (ht + 4) + '" fill="#2a3a5a"/><circle cx="0" cy="' + (ht - 8) + '" r="3.5" fill="#ffd84a"/>';
  o += '</g>';
  // arm reaching to the rod
  if (R && opt.walk) o += '<ellipse cx="4" cy="-26" rx="6" ry="10" fill="' + armFill + '" transform="rotate(' + (st * 35) + ' 4 -18)"/>';
  if (R && !opt.walk) o += '<ellipse cx="18" cy="-30" rx="6" ry="10" fill="' + (hatK === "rain" ? "#f8cc28" : armFill) + '"' + (hatK === "rain" ? ' stroke="#e0a818" stroke-width="1"' : '') + ' transform="rotate(-55 18 -30)"/><circle cx="26" cy="-34" r="5" fill="' + (kind === "penguin" ? c.fur : c.fur) + '"/>';
  return '<defs>' + fur.def + shirt.def + '</defs><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="hop ' + (opt.cls || "") + '">' + o + '</g></g>';
}

// 2026-12-08 先人（せんじん）の 住人：日記を さいごまで 読んで 品を 受けついだ 先人だけが、その子の 町に 住む。
// 顔は ゲームの 先人の 絵（sjFace）と おなじ。町を 歩けるように 首から下を 描き足して いる。
// むかしばなしは、日記の 文を 先人の 語り口に 直した もの（中身と 「ひとこと」の 知識は 日記と おなじ）。
const SJW = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -10 136 192" width="192" height="272">' + inner + '</svg>';
const SJB = {
  fuwari: {
    hat: "kurage", spot: [-3, 9.6],
    lines: ["クラゲは きょうも ふわふわ ただよって いるわ", "すなはまの クラゲは、見るだけに して いるの"],
    sameHat: "あら、その ぼうし！ よく にあって いるわ",
    // ラッコ：まるい 小さな 耳、白っぽい 顔、こげ茶の 体、水かきの ある 後ろ足、平たい しっぽ。研究の ノートを かかえて いる
    svg(step) {
      const fy = s => 168 - (step === s ? 5 : 0);
      const body =
        '<path d="M84 146 Q112 150 110 176 Q96 174 82 160 Z" fill="#5e4130"/>' +
        '<ellipse cx="60" cy="132" rx="31" ry="37" fill="#6e4d36"/>' +
        '<ellipse cx="60" cy="134" rx="21" ry="27" fill="#8a6548"/>' +
        '<ellipse cx="45" cy="' + fy(1) + '" rx="14" ry="7.5" fill="#4a3324"/><ellipse cx="75" cy="' + fy(-1) + '" rx="14" ry="7.5" fill="#4a3324"/>' +
        '<path d="M36 ' + (fy(1) + 3) + ' q9 -3 18 0 M66 ' + (fy(-1) + 3) + ' q9 -3 18 0" stroke="#33231a" stroke-width="1.4" fill="none" opacity=".6"/>' +
        '<rect x="42" y="110" width="36" height="27" rx="3" fill="#fffaf0" stroke="#a8744a" stroke-width="2.2" transform="rotate(-4 60 123)"/>' +
        '<path d="M47 117 h12 M47 122 h10 M47 127 h12" stroke="#c8b890" stroke-width="1.6" stroke-linecap="round" transform="rotate(-4 60 123)"/>' +
        '<path d="M64 121 q6 -9 12 0 z" fill="#f4b8d8" stroke="#d888b8" stroke-width="1" transform="rotate(-4 60 123)"/><path d="M66 121 q-1 5 1 8 M70 121 q1 5 -1 8 M74 121 q1 4 0 7" stroke="#d888b8" stroke-width="1.1" fill="none" transform="rotate(-4 60 123)"/>' +
        '<ellipse cx="37" cy="120" rx="8" ry="15" fill="#6e4d36" transform="rotate(28 37 120)"/><ellipse cx="83" cy="120" rx="8" ry="15" fill="#6e4d36" transform="rotate(-28 83 120)"/>' +
        '<circle cx="45" cy="128" r="6.5" fill="#5e4130"/><circle cx="76" cy="126" r="6.5" fill="#5e4130"/>';
      const head =
        '<circle cx="34" cy="34" r="8" fill="#7a563c"/><circle cx="86" cy="34" r="8" fill="#7a563c"/><circle cx="60" cy="60" r="34" fill="#8e6a4c"/>' +
        '<ellipse cx="60" cy="66" rx="27" ry="23" fill="#ece2d2"/><circle cx="48" cy="58" r="3.2" fill="#2a1a12"/><circle cx="72" cy="58" r="3.2" fill="#2a1a12"/>' +
        '<circle cx="48" cy="58" r="9" fill="none" stroke="#5a4630" stroke-width="2.6"/><circle cx="72" cy="58" r="9" fill="none" stroke="#5a4630" stroke-width="2.6"/><path d="M57 58 h6" stroke="#5a4630" stroke-width="2.6"/>' +
        '<ellipse cx="60" cy="71" rx="6.5" ry="4.5" fill="#3a2418"/><path d="M54 78 q6 6 12 0" stroke="#3a2418" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M44 74 l-14 -3 M44 78 l-14 2 M76 74 l14 -3 M76 78 l14 2" stroke="#bfb2a0" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M100 14 q12 0 12 12 q-12 3 -24 0 q0 -12 12 -12 z" fill="#f4b8d8" fill-opacity=".9" stroke="#d888b8" stroke-width="1.4"/>' +
        '<path d="M92 26 q-2 6 1 12 M100 27 q2 7 -1 13 M108 26 q2 6 -1 12" stroke="#d888b8" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -10 136 192" width="192" height="272">' + body + head + '</svg>';
    },
    tales: [
      { t: "はじめて さされた 日", b: "わたしが 小さかった ころの はなしよ。すなはまで、すきとおった まるい ものを 見つけたの。あんまり きれいで、思わず さわって しまって……ちくっ。手が まっかに なって、ないて 帰ったわ。それから ずっと、海が こわかったの。でも ある夜、ふと 思ったのよ。あの子は、どうして さしたんだろうって。",
        f: "クラゲには、考えるための『のう』が ないの。体じゅうに 合図を つたえる すじが ちらばって いるのよ。" },
      { t: "さかさまの クラゲ", b: "南の あたたかい 海で、ふしぎな クラゲに 会った ことが あるの。海の そこで、さかさまに ねころんで いるのよ。じっと 見て いたら、日の 光を あびて いるように 見えたわ。",
        f: "サカサクラゲの なかまは、体の 中に 小さな 藻（も）を すまわせて いるの。藻が 光で つくった えいようを もらって いると 考えられて いるのよ。" },
      { t: "つめたい 海で", b: "北の 海は、手が いたく なるほど つめたかったわ。なんども 帰ろうと 思ったの。それでも、こおりそうな 海の 中を、クラゲは のんびり ただよって いたのよ。",
        f: "クラゲの 体は、やく 95%が 水。人の 体は やく 60%だから、ずっと 水が 多いのね。" },
      { t: "夜の 光", b: "ある夜、海を のぞいたら、波の 中で 何かが ぽうっと 光ったの。こわいより、きれいだなって 思えた 夜だったわ。",
        f: "オワンクラゲは 光る クラゲよ。その 光の ひみつを しらべた 日本の 科学者は、世界で いちばん 有名な 賞（ノーベル賞）を もらったの。" },
      { t: "また さされた", b: "船で 沖（おき）へ 出た 日に、青く すきとおった ふうせんのような 生きものに、また さされたの。いたかったわ。でも、もう にげなかった。この 子の ことも、知りたかったから。",
        f: "カツオノエボシは 1ぴきの クラゲに 見えるけれど、じつは 小さな 生きものが たくさん あつまって できて いるのよ。" },
      { t: "深い 海の 大きな かげ", b: "深い 海に もぐる 船に のせて もらった ことが あるの。まっくらな まどの 外を、とても 大きな かげが ゆっくり 通りすぎて いったわ。海は、わたしが 思って いたより ずっと 広かったの。",
        f: "ダイオウクラゲは 深い 海に すむ 大きな クラゲ。4本の うでは、長さ 10mにも なる ことが あるのよ。" },
      { t: "こわかったから", b: "1日で、いろいろな クラゲに 会った 日が あったの。どの 子も、ちがう くらしを して いたわ。いまなら わかるの。こわかったから、知りたく なったんだって。",
        f: "ベニクラゲは、おとなに なった あと、子どもの ころの すがたに もどる ことが できると いわれて いるのよ。" },
    ],
    final: "わたしは もう、クラゲが こわくないの。きみも もう、クラゲの 友だちね。あの ぼうし、きみに たくして よかったわ。",
  },

  kurayami: {
    hat: "light", spot: [10.6, 5.6],
    lines: ["深い 海の 話なら、まかせて おくれ", "まっくらな 海にも、命は あふれて おるんじゃ"],
    sameHat: "おお、その ヘルメット！ よう にあって おるぞ",
    // カメ：こうらの ふち、おなかの こうら（はら甲）、長い 前あし（ひれ）、みじかい 後ろ足。手に 船の ランタン
    svg(step) {
      const fy = s => 168 - (step === s ? 5 : 0);
      const body =
        '<ellipse cx="44" cy="' + fy(1) + '" rx="12" ry="8" fill="#7e9c5e"/><ellipse cx="76" cy="' + fy(-1) + '" rx="12" ry="8" fill="#7e9c5e"/>' +
        '<ellipse cx="60" cy="128" rx="37" ry="41" fill="#7a5a32"/><ellipse cx="60" cy="128" rx="33" ry="37" fill="#8e6c3e"/>' +
        '<ellipse cx="60" cy="130" rx="24" ry="31" fill="#e2cf94"/>' +
        '<path d="M42 116 h36 M38 130 h44 M42 144 h36 M60 100 v60" stroke="#b8a068" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="60" cy="86" rx="13" ry="10" fill="#8aa868"/>' +
        '<path d="M28 104 Q8 116 10 142 Q20 140 30 124 Z" fill="#8aa868" stroke="#6a8a4e" stroke-width="1.4"/>' +
        '<path d="M92 104 Q106 112 104 126 Q96 128 88 120 Z" fill="#8aa868" stroke="#6a8a4e" stroke-width="1.4"/>' +
        '<path d="M98 120 q0 -8 6 -8 q6 0 6 8" stroke="#5a4630" stroke-width="2" fill="none"/>' +
        '<rect x="96" y="120" width="16" height="22" rx="3" fill="#fff6c0" stroke="#c89a20" stroke-width="2.4"/><circle cx="104" cy="131" r="4" fill="#f2c440"/>';
      return SJW(body + "<ellipse cx=\"60\" cy=\"56\" rx=\"23\" ry=\"21\" fill=\"#8aa868\"/><path d=\"M44 46 l5 -3 l5 3 l-5 3 z M66 46 l5 -3 l5 3 l-5 3 z M55 64 l5 -3 l5 3 l-5 3 z\" fill=\"#6a8a4e\"/><circle cx=\"49\" cy=\"54\" r=\"4\" fill=\"#1a1a1a\"/><circle cx=\"71\" cy=\"54\" r=\"4\" fill=\"#1a1a1a\"/><circle cx=\"50.3\" cy=\"52.7\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"72.3\" cy=\"52.7\" r=\"1.3\" fill=\"#fff\"/><path d=\"M52 68 L60 72 L68 68\" stroke=\"#3a4a26\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 74 q16 6 32 0\" stroke=\"#e8e2d0\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M30 38 L90 38 L86 28 Q60 16 34 28 Z\" fill=\"#f2f2f2\"/><rect x=\"30\" y=\"36\" width=\"60\" height=\"6\" rx=\"2\" fill=\"#2a3a5a\"/><path d=\"M28 41 q32 8 64 0\" stroke=\"#2a3a5a\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"29\" r=\"4\" fill=\"#f2c440\"/><circle cx=\"100\" cy=\"24\" r=\"3\" fill=\"#bfe8ff\" opacity=\".8\"/><circle cx=\"106\" cy=\"16\" r=\"2\" fill=\"#bfe8ff\" opacity=\".6\"/>");
    },
    tales: [
      { t: "まっくらな 海", b: "はじめて 深い 海を のぞいた 日の ことじゃ。そこは どこまでも まっくらでな、こわくて すぐに 船へ もどって しもうた。じゃが、その やみの 中で、何かが 動いた 気が したんじゃよ。", f: "海の 深さ 200mより 深い ところを、深海と いうんじゃ。" },
      { t: "やみの 中の 光", b: "ライトを つけて、少しずつ もぐって いった。光の 先に、見た ことの ない 生きものが おった。こわさより、うれしさの ほうが 大きかったのう。", f: "深海には、日の 光が ほとんど とどかん。まっくらな 世界じゃ。" },
      { t: "足の 長い カニ", b: "大きな クモのような かげが 近づいて きてな。よう 見ると、とても 足の 長い カニじゃった。思わず わらって しもうたわい。", f: "タカアシガニは、足を のばすと 3mより 大きく なる ことも ある。世界で いちばん 大きな カニじゃ。" },
      { t: "大昔の サメ", b: "ヘビのように 長い サメが、ゆっくり 目の 前を 通りすぎて いった。大昔の 海から そのまま 来たような すがたじゃったよ。", f: "ラブカは、大昔の サメの とくちょうを のこして いて、『生きた化石』と よばれて おる。" },
      { t: "夜の 大行進", b: "夜に なるとな、深い ところから たくさんの 生きものが 上がって くるんじゃ。まるで 大きな 行進のようじゃった。", f: "夜に なると、たくさんの 深海の 生きものが、えさを 食べに 海の 上の ほうへ 上がって くる。朝には また いなくなるんじゃ。" },
      { t: "耳の ある タコ", b: "ふわふわ、ふわふわ。耳を パタパタ させて 泳ぐ、小さな タコに 会うた ことが ある。見て おるだけで、むねが あたたかく なったのう。", f: "メンダコは、耳のような ひれを パタパタ うごかして、ふわふわ 泳ぐんじゃ。" },
      { t: "やみは こわくない", b: "深く もぐるほど、海は 重く、つめたく なる。それでも 生きものたちは、そこで ちゃんと くらして おった。やみは、こわい だけの 場所じゃ なかったんじゃよ。", f: "水の 中では、10m もぐるごとに、水の おす 力（水圧）が 約1気圧（きあつ）ずつ ふえるんじゃ。" },
    ],
    final: "わしは もう、くらやみが こわくない。見えない ところにも、命が あふれて いるからのう。あの ヘルメット、きみに たくして よかったわい。",
  },
  koori: {
    hat: "keito", spot: [-9.5, 5.8],
    lines: ["北の 海の 氷は、命の ゆりかごなんだ", "さむい 日は、毛糸の ぼうしが いちばんだよ"],
    sameHat: "あっ、その ぼうし！ あったかそうで うれしいな",
    // アザラシ：はいいろの 体に 小さな もよう、みじかい 前の ひれ、うしろ足は しっぽのように ならんだ ひれ。青い マフラー
    svg(step) {
      const sw = step ? step * 4 : 0;
      const body =
        '<path d="M28 96 Q16 140 34 166 Q60 178 86 166 Q104 140 92 96 Z" fill="#a9b4be"/>' +
        '<ellipse cx="60" cy="140" rx="20" ry="27" fill="#c4ccd4"/>' +
        '<circle cx="38" cy="122" r="1.8" fill="#7a8692"/><circle cx="84" cy="136" r="1.8" fill="#7a8692"/><circle cx="76" cy="112" r="1.5" fill="#7a8692"/><circle cx="42" cy="150" r="1.5" fill="#7a8692"/>' +
        '<ellipse cx="29" cy="128" rx="7" ry="16" fill="#95a1ac" transform="rotate(22 29 128)"/><ellipse cx="91" cy="128" rx="7" ry="16" fill="#95a1ac" transform="rotate(-22 91 128)"/>' +
        '<path d="M60 166 Q' + (44 + sw) + ' 172 ' + (34 + sw) + ' 180 Q50 182 60 172 Q70 182 ' + (86 + sw) + ' 180 Q' + (76 + sw) + ' 172 60 166 Z" fill="#8a96a2"/>';
      return SJW(body + "<ellipse cx=\"60\" cy=\"66\" rx=\"32\" ry=\"29\" fill=\"#a9b4be\"/><circle cx=\"44\" cy=\"52\" r=\"1.6\" fill=\"#7a8692\"/><circle cx=\"78\" cy=\"48\" r=\"1.8\" fill=\"#7a8692\"/><circle cx=\"70\" cy=\"86\" r=\"1.6\" fill=\"#7a8692\"/><circle cx=\"36\" cy=\"72\" r=\"1.4\" fill=\"#7a8692\"/><ellipse cx=\"60\" cy=\"74\" rx=\"15\" ry=\"11\" fill=\"#d4dbe2\"/><circle cx=\"47\" cy=\"60\" r=\"5.5\" fill=\"#1a1d22\"/><circle cx=\"73\" cy=\"60\" r=\"5.5\" fill=\"#1a1d22\"/><circle cx=\"49\" cy=\"58\" r=\"1.8\" fill=\"#fff\"/><circle cx=\"75\" cy=\"58\" r=\"1.8\" fill=\"#fff\"/><ellipse cx=\"60\" cy=\"70\" rx=\"4.5\" ry=\"3.2\" fill=\"#2a2d32\"/><path d=\"M45 76 l-15 -2 M45 80 l-15 3 M75 76 l15 -2 M75 80 l15 3\" stroke=\"#f2f4f6\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M34 92 q26 10 52 0 l-2 10 q-24 8 -48 0 z\" fill=\"#3a8ad8\"/><path d=\"M76 96 l8 14 l6 -3 l-6 -13 z\" fill=\"#3a8ad8\"/>");
    },
    tales: [
      { t: "さむい 海", b: "子どもの ころ、北の 海は さむくて さびしい 場所だと 思って いたんだ。でも ある冬、海いっぱいに 白い 氷が ながれて きてね。", f: "北半球で 流氷が やって くる いちばん 南の 海は、オホーツク海なんだ。" },
      { t: "氷の うら", b: "氷の 下に もぐって みたら、うらがわに うっすら 色が ついて いたんだ。よごれじゃ なくて、小さな 命の あつまりだったよ。", f: "流氷の 中や うらには、アイスアルジーと いう 小さな 藻（も）が ふえるんだ。これが 北の ゆたかな 海の 土台に なって いるよ。" },
      { t: "氷の 海の 天使", b: "氷の あいだを、小さな つばさで はばたくように 泳ぐ 子が いてね。まるで 天使みたいだったよ。", f: "クリオネは、貝がらを もたない 貝の なかまなんだ。" },
      { t: "トゲトゲの 足", b: "岩に はりついた トゲトゲの 玉を、そっと ひっくり返して みたんだ。そしたら 体から、細い 足が たくさん 出て いたよ。", f: "ウニの 体からは、管足（かんそく）と いう 小さな 足が 出て いて、歩いたり、かべに はりついたり するのに つかうんだ。" },
      { t: "カニじゃない カニ", b: "大きな カニの 足を 数えて みた ことが あるんだ。1本、2本… あれ？ 歩く 足が 少ない。", f: "タラバガニは、じつは カニじゃ なくて ヤドカリの なかま。歩く 足は 6本なんだ。" },
      { t: "海の めぐみ", b: "北の 海の 魚たちは、ぼくたちの ごはんにも なって くれる。いただく 命に、ありがとうって 言いたく なったんだ。", f: "スケトウダラの たまごは、塩に つけて、たらこや 明太子（めんたいこ）に なるんだよ。" },
      { t: "黒と 白の 王さま", b: "海の 向こうから、黒と 白の 大きな 体が あらわれたんだ。こわかった けれど、その 力強さに 見とれて しまったよ。", f: "シャチは イルカの なかまで、いちばん 大きいんだ。体長は 9〜10mほどに なるよ。" },
    ],
    final: "ぼくは もう、さむい 海が きらいじゃ ないよ。冷たい 海は、命で いっぱいだから。あの ぼうし、きみに たくせて よかった。",
  },
  minamo: {
    hat: "rain", spot: [-3.9, 2.2],
    lines: ["金魚たちは きょうも 元気だよ", "雨の 日の 水べは、生きものが にぎやかなんだよ"],
    sameHat: "まあ、その レインコート！ よく にあって いるよ",
    // カエルの おばあちゃん：黄色い レインコート（フードつき）と 若草色の 長ぐつ。金魚の 入った ふくろを もっている
    svg(step) {
      const by = s => 160 - (step === s ? 5 : 0);
      const body =
        '<rect x="38" y="' + by(1) + '" width="17" height="20" rx="5" fill="#9ccc50" stroke="#7aa838" stroke-width="1.6"/><rect x="65" y="' + by(-1) + '" width="17" height="20" rx="5" fill="#9ccc50" stroke="#7aa838" stroke-width="1.6"/>' +
        '<path d="M24 108 L15 164 Q60 172 105 164 L96 108 Z" fill="#f8cc28" stroke="#e0a818" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M60 112 V168" stroke="#e0a818" stroke-width="1.4"/><circle cx="66" cy="152" r="3.2" fill="#b8dc6a"/><circle cx="66" cy="162" r="3" fill="#b8dc6a"/>' +
        '<ellipse cx="30" cy="126" rx="9" ry="19" fill="#f8cc28" stroke="#e0a818" stroke-width="1.4" transform="rotate(-25 30 126)"/><ellipse cx="90" cy="126" rx="9" ry="19" fill="#f8cc28" stroke="#e0a818" stroke-width="1.4" transform="rotate(25 90 126)"/>';
      const front =
        '<path d="M51 134 Q45 156 60 160 Q75 156 69 134 Z" fill="#e4f6ff" fill-opacity=".85" stroke="#9ac8e0" stroke-width="1.6"/>' +
        '<ellipse cx="58" cy="149" rx="6.5" ry="4.2" fill="#f2702a"/><path d="M64 149 l6 -4 l0 8 z" fill="#f2702a"/><circle cx="55.5" cy="148" r="1" fill="#2a1a12"/>' +
        '<path d="M55 133 q5 -6 10 0" stroke="#e05a5a" stroke-width="2" fill="none"/>' +
        '<circle cx="50" cy="134" r="5.5" fill="#7cc06a"/><circle cx="70" cy="134" r="5.5" fill="#7cc06a"/>';
      return SJW(body + "<path d=\"M10 120 Q12 96 32 90 Q20 70 22 46 Q28 22 60 21 Q92 22 98 46 Q100 70 88 90 Q108 96 110 120 Z\" fill=\"#f8cc28\" stroke=\"#e0a818\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M60 21 Q61 28 60 34\" stroke=\"#e0a818\" stroke-width=\"1.4\" fill=\"none\" opacity=\".7\"/><path d=\"M28 50 q-3 12 -1 22 M92 50 q3 12 1 22\" stroke=\"#e0a818\" stroke-width=\"1.2\" fill=\"none\" opacity=\".55\"/><path d=\"M36 88 Q28 60 32 46 Q38 32 60 32 Q82 32 88 46 Q92 60 84 88\" stroke=\"#b8dc6a\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M60 92 V120\" stroke=\"#e0a818\" stroke-width=\"1.4\"/><circle cx=\"66\" cy=\"104\" r=\"3.2\" fill=\"#b8dc6a\"/><circle cx=\"66\" cy=\"115\" r=\"3.2\" fill=\"#b8dc6a\"/><circle cx=\"45\" cy=\"50\" r=\"11\" fill=\"#7cc06a\"/><circle cx=\"75\" cy=\"50\" r=\"11\" fill=\"#7cc06a\"/><ellipse cx=\"60\" cy=\"68\" rx=\"31\" ry=\"22\" fill=\"#7cc06a\"/><circle cx=\"45\" cy=\"50\" r=\"6.5\" fill=\"#ffffff\"/><circle cx=\"75\" cy=\"50\" r=\"6.5\" fill=\"#ffffff\"/><circle cx=\"46\" cy=\"51\" r=\"3.4\" fill=\"#2a3a22\"/><circle cx=\"76\" cy=\"51\" r=\"3.4\" fill=\"#2a3a22\"/><circle cx=\"47\" cy=\"49.6\" r=\"1.2\" fill=\"#ffffff\"/><circle cx=\"77\" cy=\"49.6\" r=\"1.2\" fill=\"#ffffff\"/><circle cx=\"45\" cy=\"50\" r=\"9\" fill=\"none\" stroke=\"#8a6a3a\" stroke-width=\"2\"/><circle cx=\"75\" cy=\"50\" r=\"9\" fill=\"none\" stroke=\"#8a6a3a\" stroke-width=\"2\"/><path d=\"M54 50 Q60 46 66 50\" stroke=\"#8a6a3a\" stroke-width=\"2\" fill=\"none\"/><path d=\"M42 72 Q60 84 78 72\" stroke=\"#2e5a2a\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"70\" rx=\"5\" ry=\"3\" fill=\"#ff9a9a\" opacity=\".55\"/><ellipse cx=\"82\" cy=\"70\" rx=\"5\" ry=\"3\" fill=\"#ff9a9a\" opacity=\".55\"/><circle cx=\"56\" cy=\"64\" r=\"1.2\" fill=\"#3e6a32\"/><circle cx=\"64\" cy=\"64\" r=\"1.2\" fill=\"#3e6a32\"/><path d=\"M46 88 q-1 7 1 13 M74 88 q1 7 -1 13\" stroke=\"#b8dc6a\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"47\" cy=\"103\" r=\"3\" fill=\"#b8dc6a\" stroke=\"#8cbc48\" stroke-width=\"1\"/><circle cx=\"73\" cy=\"103\" r=\"3\" fill=\"#b8dc6a\" stroke=\"#8cbc48\" stroke-width=\"1\"/>" + front);
    },
    tales: [
      { t: "金魚屋の 子", b: "わたしの 家はね、町の 小さな 金魚屋だったんだよ。赤や 白の 金魚が ゆらゆら 泳ぐのを、毎日 あきずに ながめて いたねえ。", f: "金魚は、中国に すむ フナの なかまから 生まれた 魚。色の かわった フナを、人が 長い 時間を かけて そだてて きたんだよ。" },
      { t: "田んぼの 学校", b: "雨あがりの 田んぼを のぞくとね、小さな メダカが ならんで 泳いで いたんだよ。まるで 学校の 朝の 会みたいだったねえ。", f: "メダカは 宇宙へ 行って、宇宙で たまごを うんだんだよ。その たまごから 子どもも かえった。背骨の ある 動物では、はじめての ことだったんだ。" },
      { t: "おしりから あわ", b: "どろの 中から、ドジョウが ひょっこり 顔を 出してね。水の 上で ぱくっと 空気を すうと、おしりから ぷくぷく あわが 出て きたんだよ。", f: "ドジョウは、水の 上で 空気を すって、おなかでも いきが できるんだよ。のこった 空気は、おしりから あわに なって 出て くるんだ。" },
      { t: "小さな 赤ちゃん", b: "ある朝、水そうを のぞいたら、小さな 小さな グッピーの 赤ちゃんが 泳いで いたんだよ。たまごは どこにも 見あたらなかったねえ。", f: "グッピーは、おなかの 中で たまごから かえした 子どもを うむんだよ。生まれた ときから、もう 魚の すがたを して いるんだ。" },
      { t: "光る 青い 線", b: "遠い 国の 川から 来た 小さな 魚の 体に、青い 線が きらきら 光って いてね。夜に 見ると、むらさき色に かわって いたんだよ。", f: "ネオンテトラの 青い 線は、色の もとが あるんじゃ なくて、体の 中の 小さな 板が 光を はねかえして 光って 見えるんだよ。夜には こい むらさき色に かわるんだ。" },
      { t: "帰れない 魚", b: "池でね、もとは この 国に いなかった 魚を 見つけたんだよ。その 池では、前は たくさん いた 小さな 魚が、すっかり へって いたねえ。", f: "ブルーギルや オオクチバスは、もとは 北アメリカの 魚。日本の 魚の たまごや 子どもを 食べて、へらして しまう ことが あるんだよ。だから 川や 池に はなす ことは、決まりで きんし されて いるんだ。" },
      { t: "長い おつきあい", b: "金魚屋の 池の コイはね、わたしが 子どもの ころから ずっと そこに いるんだよ。小さな 命も、だいじに すれば 長い 友だちに なって くれるんだねえ。", f: "コイは、ふつう 20年ほど 生きるんだよ。70年より 長く 生きる ものも いるんだ。" },
    ],
    final: "わたしは もう、ないて ばかりの 子じゃ ないよ。小さな 命の ことを 知るほど、やさしく なれたからね。あの レインコートで、雨の 日も 晴れの 日も 水べを 歩いて おくれ。",
  },
  niwashi: {
    hat: "sango", spot: [4.2, 6.0],
    lines: ["サンゴの 庭は、海の 町なんだよ", "きょうも サンゴは 元気かな"],
    sameHat: "わあ、その 花かんむり！ とっても にあうよ",
    // クマノミ：オレンジの 体に 黒く ふちどった 白い 帯、むなびれ、尾びれで 立つ
    svg(step) {
      const sw = step * 3;
      const body =
        '<path d="M60 150 Q' + (40 + sw) + ' 168 ' + (28 + sw) + ' 182 Q48 180 60 168 Q72 180 ' + (92 + sw) + ' 182 Q' + (80 + sw) + ' 168 60 150 Z" fill="#ff8c2e" stroke="#2a2a2a" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M30 92 Q32 150 60 157 Q88 150 90 92 Z" fill="#ff8c2e" stroke="#d8641a" stroke-width="1.6"/>' +
        '<path d="M33 120 Q60 131 87 120 L86 135 Q60 145 34 135 Z" fill="#ffffff" stroke="#2a2a2a" stroke-width="2" stroke-linejoin="round"/>' +
        '<ellipse cx="29" cy="114" rx="7" ry="13" fill="#ff8c2e" stroke="#2a2a2a" stroke-width="2" transform="rotate(25 29 114)"/><ellipse cx="91" cy="114" rx="7" ry="13" fill="#ff8c2e" stroke="#2a2a2a" stroke-width="2" transform="rotate(-25 91 114)"/>';
      return SJW(body + "<path d=\"M24 78 q-14 -2 -16 10 q10 4 18 -2Z M96 78 q14 -2 16 10 q-10 4 -18 -2Z\" fill=\"#ff8c2e\" stroke=\"#2a2a2a\" stroke-width=\"2\" stroke-linejoin=\"round\"/><ellipse cx=\"60\" cy=\"70\" rx=\"36\" ry=\"32\" fill=\"#ff8c2e\"/><path d=\"M31 52 Q24 70 31 88 Q36 95 42 99 Q34 72 42 42 Q35 46 31 52Z M89 52 Q96 70 89 88 Q84 95 78 99 Q86 72 78 42 Q85 46 89 52Z\" fill=\"#ffffff\" stroke=\"#2a2a2a\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><ellipse cx=\"60\" cy=\"70\" rx=\"36\" ry=\"32\" fill=\"none\" stroke=\"#d8641a\" stroke-width=\"1.6\"/><circle cx=\"49\" cy=\"64\" r=\"8.5\" fill=\"#ffffff\"/><circle cx=\"71\" cy=\"64\" r=\"8.5\" fill=\"#ffffff\"/><circle cx=\"50\" cy=\"65\" r=\"5\" fill=\"#1e1e28\"/><circle cx=\"72\" cy=\"65\" r=\"5\" fill=\"#1e1e28\"/><circle cx=\"51.6\" cy=\"63\" r=\"1.8\" fill=\"#ffffff\"/><circle cx=\"73.6\" cy=\"63\" r=\"1.8\" fill=\"#ffffff\"/><path d=\"M51 82 Q60 89 69 82\" stroke=\"#8a3a10\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"40\" cy=\"78\" rx=\"5\" ry=\"3\" fill=\"#ff6a6a\" opacity=\".45\"/><ellipse cx=\"80\" cy=\"78\" rx=\"5\" ry=\"3\" fill=\"#ff6a6a\" opacity=\".45\"/><path d=\"M28 46 Q60 56 92 46\" stroke=\"#5aa850\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M46 50 v-12 M46 44 l-5 -5 M46 42 l5 -6 M74 50 v-12 M74 44 l5 -5 M74 42 l-5 -6\" stroke=\"#ff7f8e\" stroke-width=\"3.4\" stroke-linecap=\"round\" fill=\"none\"/><g fill=\"#fffaf0\" stroke=\"#f0d8b0\" stroke-width=\".8\"><ellipse cx=\"31\" cy=\"40\" rx=\"4\" ry=\"6.5\"/><ellipse cx=\"31\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(72 31 46)\"/><ellipse cx=\"31\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(144 31 46)\"/><ellipse cx=\"31\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(216 31 46)\"/><ellipse cx=\"31\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(288 31 46)\"/><ellipse cx=\"60\" cy=\"47\" rx=\"4.4\" ry=\"7\"/><ellipse cx=\"60\" cy=\"47\" rx=\"4.4\" ry=\"7\" transform=\"rotate(72 60 54)\"/><ellipse cx=\"60\" cy=\"47\" rx=\"4.4\" ry=\"7\" transform=\"rotate(144 60 54)\"/><ellipse cx=\"60\" cy=\"47\" rx=\"4.4\" ry=\"7\" transform=\"rotate(216 60 54)\"/><ellipse cx=\"60\" cy=\"47\" rx=\"4.4\" ry=\"7\" transform=\"rotate(288 60 54)\"/><ellipse cx=\"89\" cy=\"40\" rx=\"4\" ry=\"6.5\"/><ellipse cx=\"89\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(72 89 46)\"/><ellipse cx=\"89\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(144 89 46)\"/><ellipse cx=\"89\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(216 89 46)\"/><ellipse cx=\"89\" cy=\"40\" rx=\"4\" ry=\"6.5\" transform=\"rotate(288 89 46)\"/></g><circle cx=\"31\" cy=\"46\" r=\"2.6\" fill=\"#ffd23a\"/><circle cx=\"60\" cy=\"54\" r=\"2.8\" fill=\"#ffd23a\"/><circle cx=\"89\" cy=\"46\" r=\"2.6\" fill=\"#ffd23a\"/><circle cx=\"98\" cy=\"22\" r=\"3\" fill=\"#bfe8ff\" opacity=\".8\"/><circle cx=\"104\" cy=\"14\" r=\"2\" fill=\"#bfe8ff\" opacity=\".6\"/>");
    },
    tales: [
      { t: "白く なった 庭", b: "わたしは 南の 島の サンゴしょうで 生まれたんだ。赤や 黄色や むらさきの サンゴは、わたしの 自まんの 庭だったよ。でも ある あつい 夏、その 庭が まっ白に なって しまってね。かなしくて、毎日 ないて いたんだ。", f: "サンゴは 植物や 石のように 見えるけれど、じつは イソギンチャクや クラゲの なかまの 動物なんだよ。" },
      { t: "海の 町", b: "白い 庭の 外へ 出て みたら、まだ 色の のこる サンゴが あったんだ。その まわりには 魚や エビが たくさん 集まって、町のように にぎやかだったよ。", f: "サンゴしょうは、海の ほんの 少しの 場所なのに、海の 生きものの 4分の1ほどが くらして いると いわれて いるんだよ。" },
      { t: "海の おそうじやさん", b: "大きな 魚が、口を あけて じっと して いたの。その 口の 中を、小さな 生きものが すいすい 出入り して いてね。食べられないのかなって、どきどき したよ。", f: "ホンソメワケベラや オトヒメエビは、ほかの 魚の 体や 口の 中の 小さな 虫や 古い 皮を 食べて、きれいに するんだ。魚たちは、そうじを して もらいに 集まって くるんだよ。" },
      { t: "サンゴを かじる 魚", b: "ガリガリ、ガリガリ。くちばしのような 口で、サンゴを かじる 魚が いたんだ。わたしの 庭を こわさないでって 思ったけど、よく 見たら、サンゴに ついた 藻（も）を けずって 食べて いたんだよ。", f: "ブダイの なかまが かじった サンゴは、体の 中で こなに なって、白い すなに なって 出て くるんだ。南の 島の 白い すなはまには、こうして できた すなも 多いんだよ。" },
      { t: "サンゴを 食べる ヒトデ", b: "ある日、トゲだらけの 大きな ヒトデが、サンゴの 上に のって いたの。ヒトデが いなく なった あとの サンゴは、白く なって いたんだ。", f: "オニヒトデは サンゴを 食べる ヒトデ。ふえすぎると サンゴが へって しまうんだ。大きな 貝の ホラガイは、その オニヒトデを 食べる ことが あるよ。" },
      { t: "夜に さく 花", b: "夜の 海に もぐったらね、昼は じっと して いた サンゴから 小さな しょく手が たくさん 出て、まるで 花が さいたみたいだったよ。", f: "サンゴの 多くは、夜に しょく手を のばして、海の 中の 小さな プランクトンを つかまえて 食べるんだよ。" },
      { t: "庭は よみがえる", b: "何年も たって、白かった 庭に、小さな サンゴの 赤ちゃんが ついて いたんだ。海が きれいで、あつく なりすぎなければ、サンゴは また そだつ。だから わたしは、それを 見守る にわしに なったんだよ。", f: "サンゴが 白く なるのは、海の 水が あつく なりすぎて、体の 中に すむ 小さな 藻（も）が 出て いって しまうから。これを 白化（はっか）と いうんだ。海の 温度が はやく もどれば、また 元気に なる ことも あるよ。" },
    ],
    final: "白い 庭を 見て、かなしかった 日も あったよ。でも、知る ことで 守る ことが できるって わかったんだ。あの 花かんむり、きみに たくせて よかった！",
  },
  shiojii: {
    hat: "hachi", spot: [13.2, 14.5],
    lines: ["海の 温度は、毎朝 はかって おるぞ", "きょうの 海は、どんな 顔を して おるかのう"],
    sameHat: "おお、その はちまき！ きりっと しとるのう",
    // ウミネコ：白い 体、灰色の つばさ（先は 黒）、黒い 帯の ある しっぽ、黄色い 足
    svg(step) {
      const fy = s => 172 - (step === s ? 5 : 0);
      const body =
        '<path d="M50 150 L48 ' + fy(1) + ' M70 150 L72 ' + fy(-1) + '" stroke="#f2c440" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M48 ' + fy(1) + ' l-10 6 h18 z M72 ' + fy(-1) + ' l-8 6 h18 z" fill="#f2c440" stroke="#d8a020" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M46 148 L60 172 L74 148 Z" fill="#ffffff" stroke="#d8dde2" stroke-width="1.2"/><path d="M52 160 L60 172 L68 160 Z" fill="#2a2a30"/>' +
        '<ellipse cx="60" cy="122" rx="30" ry="34" fill="#ffffff" stroke="#d8dde2" stroke-width="1.5"/>' +
        '<path d="M34 94 Q16 128 34 160 Q44 128 42 98 Z" fill="#8a96a2" stroke="#6a7682" stroke-width="1.2"/><path d="M86 94 Q104 128 86 160 Q76 128 78 98 Z" fill="#8a96a2" stroke="#6a7682" stroke-width="1.2"/>' +
        '<path d="M28 146 Q30 156 34 160 Q36 150 34 142 Z M92 146 Q90 156 86 160 Q84 150 86 142 Z" fill="#2a2a30"/>';
      return SJW(body + "<ellipse cx=\"60\" cy=\"58\" rx=\"33\" ry=\"31\" fill=\"#ffffff\" stroke=\"#d8dde2\" stroke-width=\"1.5\"/><path d=\"M28 44 Q60 30 92 44 L92 52 Q60 40 28 52Z\" fill=\"#ffffff\" stroke=\"#3a6ab0\" stroke-width=\"1.6\"/><g fill=\"#3a6ab0\"><circle cx=\"38\" cy=\"45\" r=\"1.8\"/><circle cx=\"50\" cy=\"40\" r=\"1.8\"/><circle cx=\"62\" cy=\"39\" r=\"1.8\"/><circle cx=\"74\" cy=\"41\" r=\"1.8\"/><circle cx=\"86\" cy=\"45\" r=\"1.8\"/></g><path d=\"M34 47 l6 -6 M48 43 l6 -6 M62 42 l6 -6 M76 44 l6 -6\" stroke=\"#c8d4e2\" stroke-width=\"1.4\"/><path d=\"M90 44 q12 -8 14 2 q-6 2 -12 4Z M92 50 q12 2 10 12 q-6 -2 -10 -8Z\" fill=\"#ffffff\" stroke=\"#3a6ab0\" stroke-width=\"1.4\"/><path d=\"M38 58 q6 -4 12 0 M70 58 q6 -4 12 0\" stroke=\"#7a828a\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"63\" r=\"3.6\" fill=\"#2a2a30\"/><circle cx=\"76\" cy=\"63\" r=\"3.6\" fill=\"#2a2a30\"/><circle cx=\"45\" cy=\"62\" r=\"1.2\" fill=\"#ffffff\"/><circle cx=\"77\" cy=\"62\" r=\"1.2\" fill=\"#ffffff\"/><path d=\"M48 72 Q60 66 80 72 Q66 78 48 76Z\" fill=\"#ffd23a\" stroke=\"#d8a818\" stroke-width=\"1.2\"/><path d=\"M48 76 Q62 82 74 76\" fill=\"#f4c02a\" stroke=\"#d8a818\" stroke-width=\"1\"/><circle cx=\"72\" cy=\"74\" r=\"2.2\" fill=\"#e8403a\"/><ellipse cx=\"36\" cy=\"72\" rx=\"5\" ry=\"3\" fill=\"#ffaaaa\" opacity=\".5\"/><ellipse cx=\"86\" cy=\"72\" rx=\"5\" ry=\"3\" fill=\"#ffaaaa\" opacity=\".5\"/>");
    },
    tales: [
      { t: "港が あふれた 秋", b: "わかい ころ、秋の 港は 魚で あふれて おった。夜明け前に 父と あみを 引くと、サンマが 銀色に 光り、サケが はねたもんじゃ。この 海は ずっと このままだと、わしは 信じて おった。", f: "サケの 多くは、生まれた 川に もどって きて たまごを うむんじゃ。" },
      { t: "あみに 南の 魚", b: "ある夏、あみが ずしりと 重く なってな。引き上げたら、背中に 黄色い 線の ある 大きな 魚が たくさん。ブリじゃった。あたたかい 海の 魚が、どうして こんな 北に？ わしは 首を かしげたもんじゃ。", f: "北海道の ブリの 水あげは 2011年ごろから ぐんと ふえて、2020年には 都道府県で 日本一に なったんじゃ。" },
      { t: "とれなく なった 魚", b: "そのころから、サンマや サケは 年ごとに 少なく なってな。からっぽの あみを 見て、わしは 海に むかって どなった。『魚たちを どこへ やったんじゃ！』 海は、なにも こたえんかった。", f: "北海道では ブリが ふえる いっぽうで、サンマや サケ、スルメイカは あまり とれない 年が つづいて おるんじゃ。" },
      { t: "海の 温度計", b: "どなっても 魚は もどらん。わしは 毎朝、海に 温度計を しずめて、ノートに 書きとめる ことに したんじゃ。何年分も ならべて みると、海は 少しずつ あたたかく なって おった。", f: "ブリは、水の 温度が 10〜25℃くらいの 海を、季節に あわせて 旅して おるんじゃ。" },
      { t: "魚は 引っこした だけ", b: "わしは ずっと、ブリに おこって おった。でも、ブリは わるく ない。すみやすい 海を さがして、北へ 旅を して きた だけ なんじゃ。そう 思ったら、むねの つかえが すっと とれたわい。", f: "何十年かごとに、たくさん とれる 魚の しゅるいが 入れかわる『魚種交代（ぎょしゅこうたい）』と いう 考え方も あるんじゃ。" },
      { t: "新しい ごちそう", b: "町の 人たちは、ブリを あまり 食べなかった。『北の 魚じゃ ないから』とな。そこで わかい 人たちと いっしょに、くんせいを 作って みたんじゃ。ひと口 食べた 子どもが『おいしい！』と 笑ってな。", f: "北海道の しゃり町では、ブリの くんせいが 町の 名物に なって おるんじゃ。" },
      { t: "海は 生きて いる", b: "海は、いつも 同じでは ない。生きものたちは、海の 変化に あわせて 動いて おる。わしの 新しい 仕事は、変わって いく 海を ちゃんと 見つめて、記録して いく ことなんじゃ。", f: "ブリは 大きく なると 名前が 変わる『出世魚』じゃ。北海道の 余市町では、小さい じゅんに フクラギ、イナダ、ブリと よぶんじゃ。" },
    ],
    final: "わしは もう、海に どならん。海は 変わって いく。だから、見つめつづけるんじゃ。あの はちまき、きみに たくして よかったわい。",
  },
  kamehakase: {
    hat: "cap", spot: [7.5, 10.3],
    lines: ["ウナギの ふるさとは、ずっと 南の 海なんだ", "川と 海は、ちゃんと つながって いるんだよ"],
    sameHat: "おや、その キャップ！ いっしょに 調査に 行けそうだね",
    // ウミガメ：こうらと はら側の こうら、大きな ひれの 前あしと 後ろあし。手に まるめた 海の 地図
    svg(step) {
      const fy = s => 170 - (step === s ? 4 : 0);
      const body =
        '<ellipse cx="42" cy="' + fy(1) + '" rx="15" ry="7" fill="#8cc87a" stroke="#6aa858" stroke-width="1.2" transform="rotate(-18 42 ' + fy(1) + ')"/><ellipse cx="78" cy="' + fy(-1) + '" rx="15" ry="7" fill="#8cc87a" stroke="#6aa858" stroke-width="1.2" transform="rotate(18 78 ' + fy(-1) + ')"/>' +
        '<ellipse cx="60" cy="128" rx="36" ry="40" fill="#8a6a3a"/><ellipse cx="60" cy="128" rx="32" ry="36" fill="#9c7a46"/>' +
        '<ellipse cx="60" cy="130" rx="23" ry="30" fill="#ecdca8"/><path d="M42 116 h36 M39 130 h42 M42 144 h36 M60 102 v56" stroke="#c4b07a" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="60" cy="92" rx="13" ry="9" fill="#8cc87a"/>' +
        '<path d="M28 104 Q2 118 6 150 Q20 146 32 124 Z" fill="#8cc87a" stroke="#6aa858" stroke-width="1.4"/>' +
        '<path d="M92 104 Q108 112 108 128 Q98 130 88 120 Z" fill="#8cc87a" stroke="#6aa858" stroke-width="1.4"/>' +
        '<rect x="96" y="114" width="12" height="28" rx="5" fill="#f4e8c8" stroke="#b89a6a" stroke-width="1.6"/><path d="M99 122 q3 3 6 0 M99 130 q3 -3 6 0" stroke="#3a7ac8" stroke-width="1.4" fill="none"/>';
      return SJW(body + "<ellipse cx=\"60\" cy=\"64\" rx=\"31\" ry=\"28\" fill=\"#8cc87a\"/><g fill=\"#a8d898\"><circle cx=\"40\" cy=\"76\" r=\"3.4\"/><circle cx=\"82\" cy=\"78\" r=\"3\"/><circle cx=\"74\" cy=\"86\" r=\"2.4\"/></g><path d=\"M28 52 Q30 24 60 22 Q90 24 92 52Z\" fill=\"#ffffff\" stroke=\"#c8d0d8\" stroke-width=\"1.6\"/><path d=\"M29 48 H91\" stroke=\"#3a7ac8\" stroke-width=\"4\"/><path d=\"M26 52 Q60 46 94 52 Q96 60 60 58 Q24 60 26 52Z\" fill=\"#f2f4f6\" stroke=\"#c8d0d8\" stroke-width=\"1.4\"/><path d=\"M50 36 q5 -5 10 0 t10 0\" stroke=\"#3a7ac8\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"22\" r=\"2.6\" fill=\"#3a7ac8\"/><ellipse cx=\"46\" cy=\"66\" rx=\"5\" ry=\"6\" fill=\"#2a3a2a\"/><ellipse cx=\"74\" cy=\"66\" rx=\"5\" ry=\"6\" fill=\"#2a3a2a\"/><circle cx=\"47.6\" cy=\"64\" r=\"1.8\" fill=\"#ffffff\"/><circle cx=\"75.6\" cy=\"64\" r=\"1.8\" fill=\"#ffffff\"/><path d=\"M50 80 Q60 86 70 80\" stroke=\"#3a5a2a\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"36\" cy=\"76\" rx=\"5\" ry=\"3\" fill=\"#ff9a9a\" opacity=\".5\"/><ellipse cx=\"84\" cy=\"76\" rx=\"5\" ry=\"3\" fill=\"#ff9a9a\" opacity=\".5\"/>");
    },
    tales: [
      { t: "だれも 知らない ふるさと", b: "子どもの ころ、川で つかまえた ウナギを 見て、ふしぎに 思ったんだ。この 子の たまごは、どこに あるんだろうって。大人に 聞いても、本を 読んでも、だれも 知らなかったよ。", f: "ウナギは 海で 生まれ、川で そだって、たまごを うむために また 海へ もどるんだ。" },
      { t: "川を のぼる 子", b: "春の 川で、すきとおった 細い ウナギの 子が、むれに なって 川を のぼって いたんだ。こんなに 小さいのに、どこから 来たんだろう。わたしは、この 子たちの 長い 旅を 思いえがいたよ。", f: "川を のぼる ころの ウナギの 子は、体が すきとおって いて『シラスウナギ』と よばれるんだ。" },
      { t: "海の 地図", b: "海で とれた ウナギの 赤ちゃんの 記録を、地図に 1つずつ ならべて いったんだ。小さい 赤ちゃんほど、南の 海で 見つかって いる。手がかりだ！ むねが どきどき したよ。", f: "1991年、日本の 研究船が 長さ 1cmほどの ウナギの 赤ちゃんを たくさん とって、ふるさとが 南の 海に あると わかって きたんだ。" },
      { t: "見つからない 夏", b: "何年も、船で 南の 海へ 出かけたよ。あみを 入れては 引き上げ、また 入れる。でも、たまごは 見つからない。くやしくて、船の 上で 星を 見ながら 泣いた 夜も あったんだ。", f: "ニホンウナギが 生まれる 海は、日本から やく 2000km はなれた、マリアナ諸島の 西の 海なんだ。" },
      { t: "新月の 前の 夜", b: "ウナギは、月の 見えない くらい 夜に たまごを うむのでは ないか。わたしたちは 新月の 前に ねらいを しぼったんだ。夜明け前、あみの 中に 小さな すきとおった つぶが 光って いた。たまごだ！ みんなで だきあって よろこんだよ。", f: "2009年5月、日本の 研究チームが、世界で はじめて 海で 天然の ウナギの たまごを 見つけたんだ。新月の 2日前の 夜明け前で、31つぶ だったよ。" },
      { t: "へって いく ウナギ", b: "たまごを 見つけた よろこびの いっぽうで、川の ウナギは どんどん へって いたんだ。せっかく ふるさとが わかったのに。わたしは、地図を 見つめたまま しばらく 動けなかったよ。", f: "シラスウナギの とれる 量は 大きく へって、2014年、ニホンウナギは 世界の 自然を 守る 団体から『ぜつめつの おそれが ある 生きもの』に えらばれたんだ。" },
      { t: "つながる 川と 海", b: "ウナギは、川と 海の 両方が ないと 生きられないんだ。どちらかが よごれても、道が ふさがれても、ふるさとへの 旅は とぎれて しまう。だから わたしは いまも、川と 海の つながりを しらべて いるんだよ。", f: "ニホンウナギが 川などで くらすのは 5〜15年ほど。おとなに なると、また 南の 海へ 旅だつんだ。" },
    ],
    final: "たまごを 見つけても、それは ゴールじゃ なかった。知る ことは、守る ことの はじまりなんだ。あの キャップ、きみに たくして よかったよ。",
  },
  ruri: {
    hat: "scarf", spot: [-15.5, 5.8],
    lines: ["めずらしい 魚を 見たら、教えてね", "博物館には、海の ふしぎが いっぱいよ"],
    sameHat: "まあ、その スカーフ！ すてきね",
    // ペリカン：白い 大きな 体、先の 黒い つばさ、オレンジの 水かきの 足。青い スカーフ
    svg(step) {
      const fy = s => 170 - (step === s ? 5 : 0);
      const body =
        '<path d="M50 150 V' + fy(1) + ' M70 150 V' + fy(-1) + '" stroke="#f2a03a" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="46" cy="' + (fy(1) + 3) + '" rx="12" ry="5.5" fill="#f2a03a" stroke="#d8802a" stroke-width="1.2"/><ellipse cx="74" cy="' + (fy(-1) + 3) + '" rx="12" ry="5.5" fill="#f2a03a" stroke="#d8802a" stroke-width="1.2"/>' +
        '<ellipse cx="60" cy="124" rx="32" ry="38" fill="#f4f2ec" stroke="#e2e2dc" stroke-width="1.5"/>' +
        '<path d="M30 98 Q12 132 30 162 Q42 132 38 102 Z" fill="#fbfaf6" stroke="#e2e2dc" stroke-width="1.4"/><path d="M90 98 Q108 132 90 162 Q78 132 82 102 Z" fill="#fbfaf6" stroke="#e2e2dc" stroke-width="1.4"/>' +
        '<path d="M24 144 Q26 156 30 162 Q34 150 32 140 Z M96 144 Q94 156 90 162 Q86 150 88 140 Z" fill="#2a2a30"/>';
      return SJW(body + "<path d=\"M22 120 Q22 94 60 90 Q98 94 98 120Z\" fill=\"#f4f2ec\"/><path d=\"M30 96 Q60 108 90 96 L92 106 Q60 118 28 106Z\" fill=\"#3a78c8\"/><path d=\"M36 100 Q60 110 84 100\" stroke=\"#8ac0f0\" stroke-width=\"2\" fill=\"none\"/><path d=\"M68 106 l6 16 l8 -4 l-4 -14Z\" fill=\"#3a78c8\"/><path d=\"M74 122 l1 3 M78 120 l1 3\" stroke=\"#3a78c8\" stroke-width=\"1.4\"/><ellipse cx=\"56\" cy=\"56\" rx=\"27\" ry=\"29\" fill=\"#ffffff\" stroke=\"#e2e2dc\" stroke-width=\"1.4\"/><path d=\"M50 28 q-2 -10 6 -14 q-2 8 4 12\" fill=\"#f4e8c8\" stroke=\"#e2d2a8\"/><path d=\"M60 62 Q92 58 108 64 Q96 70 64 70Z\" fill=\"#ffb84a\" stroke=\"#e0902a\" stroke-width=\"1.2\"/><path d=\"M64 70 Q92 72 104 66 Q96 88 70 84 Q62 78 64 70Z\" fill=\"#ffd68a\" stroke=\"#e0a84a\" stroke-width=\"1.2\"/><circle cx=\"104\" cy=\"64\" r=\"2\" fill=\"#e8603a\"/><circle cx=\"48\" cy=\"52\" r=\"4\" fill=\"#2a2a38\"/><circle cx=\"49.4\" cy=\"50.6\" r=\"1.4\" fill=\"#ffffff\"/><path d=\"M42 46 l-3 -3 M45 44 l-1 -4\" stroke=\"#2a2a38\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"48\" cy=\"52\" r=\"8\" fill=\"none\" stroke=\"#9a7a4a\" stroke-width=\"1.6\"/><ellipse cx=\"40\" cy=\"64\" rx=\"5\" ry=\"3\" fill=\"#ffaaaa\" opacity=\".5\"/>");
    },
    tales: [
      { t: "港の 友だち", b: "わたしね、毎日 港へ 行って、漁師さんたちと おしゃべりを して いたの。『めずらしい 魚が かかったら、すぐ 知らせてね』って。漁師さんたちは 笑いながら、いつも 知らせて くれたわ。", f: "博物館では、生きものを 標本（ひょうほん）に して のこして、だれでも 調べたり 学んだり できるように して いるのよ。" },
      { t: "青い ひれ", b: "クリスマスの 少し 前、船長さんから 電話が きたの。港へ かけつけたら、つみ上げられた 魚の 山から、青い ひれが 1まい つき出て いたわ。あんなに うつくしい 魚は、見た ことが なかったの。", f: "その 魚は 長さ 1.5mほど。かたい うろこと、足のような 太い ひれを もって いたのよ。" },
      { t: "本に のって いない", b: "どの 本を 調べても、その 魚は のって いなかったの。わたしは 魚の 絵を ていねいに かいて、魚に くわしい 先生に 手紙を 送ったわ。返事を まつ 毎日は、とても 長く かんじたの。", f: "この 魚の なかまが はじめて 地球に あらわれたのは、やく 4億年前。きょうりゅうより ずっと 前なのよ。" },
      { t: "そんな 魚は いない", b: "『その 魚は、大昔に ほろびた はずだよ』って、笑う 人も いたの。くやしくて、なみだが 出たわ。それでも わたしは、自分の 目で 見た ものを 信じたの。", f: "それまで シーラカンスの なかまは、やく 6500万年前に ほろびたと 考えられて いたのよ。" },
      { t: "生きた 化石", b: "先生から 返事が きたの。『まちがい ない。生きて いた シーラカンスだ！』って。大昔の 海から、そのまま 泳いで きたような 魚。世界中が おどろいたわ。", f: "この 魚の 学名には、見つけた 博物館の 人の 名前が つけられたのよ。" },
      { t: "もう 1ぴきを さがして", b: "1ぴきめは、くわしく 調べる 前に いたんで しまったの。先生は 魚の 絵を のせた ちらしを 作って、海ぞいの 町に くばって、もう 1ぴきを さがしつづけたわ。", f: "先生は、英語・フランス語・ポルトガル語の 3つの ことばで ちらしを 作って、アフリカの 東の 海べに くばったのよ。" },
      { t: "まだ 知らない 海", b: "海には、まだ だれも 知らない 命が いるの。知らない ままでは、守る ことも できない。だから わたしは、見つけた ものを のこしつづけるわ。つぎに おどろくのは、きみかも しれないわね。", f: "いまの シーラカンスは、アフリカの コモロ諸島や インドネシアの 深い 海（水深 150〜700m）で 見つかって いるのよ。" },
    ],
    final: "わらわれても、わたしは 自分の 目を 信じたの。きみが 見つけた 命も、きっと だれかの おどろきに なるわ。あの スカーフ、きみに たくして よかった。",
  },
  beni: {
    hat: "santa", spot: [-16, 10.4],
    lines: ["カニたちの 大行進、いっしょに 見たいな", "島の 森は、カニたちが そうじして くれるんだよ"],
    sameHat: "わあ、サンタさんだ！ メリー クリスマス！",
    // グンカンドリ：黒い 体、長い つばさ、ふたまたの しっぽ、赤い のどぶくろ。足もとに クリスマスアカガニ
    svg(step) {
      const fy = s => 156 - (step === s ? 4 : 0);
      const body =
        '<path d="M54 146 L42 184 L58 162 L62 162 L78 184 L66 146 Z" fill="#2e2e38"/>' +
        '<ellipse cx="51" cy="' + fy(1) + '" rx="7" ry="4" fill="#a8505a"/><ellipse cx="69" cy="' + fy(-1) + '" rx="7" ry="4" fill="#a8505a"/>' +
        '<ellipse cx="60" cy="122" rx="28" ry="32" fill="#3a3a44"/>' +
        '<path d="M34 96 Q10 136 28 174 Q40 136 40 102 Z" fill="#2e2e38"/><path d="M86 96 Q110 136 92 174 Q80 136 80 102 Z" fill="#2e2e38"/>' +
        '<g transform="translate(100 172)"><path d="M-9 0 l-5 -5 M-9 2 l-6 0 M-9 4 l-5 4 M9 0 l5 -5 M9 2 l6 0 M9 4 l5 4" stroke="#c8302a" stroke-width="1.8" stroke-linecap="round"/><ellipse rx="9" ry="6" fill="#e8302a"/><circle cx="-3" cy="-7" r="2" fill="#2a1a1a"/><circle cx="3" cy="-7" r="2" fill="#2a1a1a"/><path d="M-10 -5 q-5 -6 -1 -9 M10 -5 q5 -6 1 -9" stroke="#e8302a" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
      return SJW(body + "<path d=\"M24 120 Q22 92 60 86 Q98 92 96 120Z\" fill=\"#3a3a44\"/><ellipse cx=\"58\" cy=\"94\" rx=\"22\" ry=\"17\" fill=\"#e8302a\"/><ellipse cx=\"52\" cy=\"88\" rx=\"7\" ry=\"5\" fill=\"#ff8a7a\" opacity=\".7\"/><ellipse cx=\"60\" cy=\"58\" rx=\"28\" ry=\"27\" fill=\"#2e2e38\"/><path d=\"M66 64 Q98 62 110 70 Q112 76 104 76 Q100 72 72 72Z\" fill=\"#9aa4ae\" stroke=\"#6a747e\" stroke-width=\"1.2\"/><path d=\"M104 70 q8 2 6 10 q-4 -2 -6 -4Z\" fill=\"#7a848e\"/><circle cx=\"54\" cy=\"56\" r=\"6\" fill=\"#ffffff\"/><circle cx=\"55\" cy=\"56\" r=\"3.6\" fill=\"#1a1a20\"/><circle cx=\"56.4\" cy=\"54.6\" r=\"1.3\" fill=\"#ffffff\"/><path d=\"M24 40 Q60 22 96 40 L92 46 Q60 34 28 46Z\" fill=\"#c8a868\" stroke=\"#9a7a3a\" stroke-width=\"1.4\"/><path d=\"M38 40 Q40 18 60 16 Q80 18 82 40Z\" fill=\"#d8b878\" stroke=\"#9a7a3a\" stroke-width=\"1.4\"/><path d=\"M38 36 Q60 30 82 36\" stroke=\"#6a8a3a\" stroke-width=\"4\" fill=\"none\"/><path d=\"M52 20 q8 -4 16 0\" stroke=\"#9a7a3a\" stroke-width=\"1.4\" fill=\"none\"/><ellipse cx=\"40\" cy=\"66\" rx=\"5\" ry=\"3\" fill=\"#ff9a9a\" opacity=\".45\"/>");
    },
    tales: [
      { t: "クリスマスの 日の 島", b: "むかし、1せきの 船が インド洋を 進んで いたの。クリスマスの 日、船長は 海の 上に 小さな 島を 見つけて、『クリスマス島』と 名前を つけたんだって。船は 島に 上がれないまま、通りすぎて いったそうだよ。", f: "クリスマス島は 1643年12月25日、イギリスの 船の 船長に 名前を つけられたんだよ。" },
      { t: "森の 赤い カニ", b: "この 島の 森には、まっかな カニが たくさん すんで いるの。ふだんは 土の あなで くらして、落ち葉を 食べて 森を そうじして くれるんだ。わたし、この カニたちが 大すき！", f: "クリスマスアカガニは、海じゃ なくて 森で くらす カニ。落ち葉や 木の 実を 食べるんだよ。" },
      { t: "雨が 合図", b: "雨の 季節が はじまるとね、森が ざわざわ しはじめるの。カニたちが いっせいに 動きだして、海を めざして 大行進を はじめるんだ。島じゅうの 道が、赤く そまって いくよ。", f: "雨の 季節に なると、やく 5千万〜1億ぴきの アカガニが、たまごを 産むため 森から 海へ 大移動するんだよ。" },
      { t: "カニの 橋", b: "道を わたる とちゅうで、車に ひかれて しまう カニも いたの。かなしくて、わたしは 何日も 泣いたよ。そこで なかまと いっしょに、カニの ための 橋や トンネルを 作ったんだ。", f: "クリスマス島では、カニを トンネルへ みちびく さくや、高さ 5mの『カニ橋』を 作って、カニを 守って いるんだよ。" },
      { t: "夜明けの 波打ちぎわ", b: "月が 半分に かけた ころ、夜明け前の 浜は カニで うめつくされるの。お母さんガニたちは 波打ちぎわで 体を ふるわせて、たまごを 海へ はなすんだ。波が 黒く 見えるほどの たまごだったよ。", f: "お母さんガニは、1ぴきで やく 10万この たまごを おなかに かかえて いるんだよ。" },
      { t: "黄色い アリ", b: "ある年、森の カニが へって いる ことに 気づいたの。人が 知らずに 島へ もちこんだ 黄色い アリが、カニを おそって いたんだ。くやしくて、むねが いたかった。だから わたしたちは いまも、アリから 森を 守る 仕事を つづけて いるよ。", f: "外から もちこまれた アリの せいで、近ごろ 1000万〜1500万びきほどの アカガニが 命を 落としたんだよ。" },
      { t: "小さな 赤い 子どもたち", b: "たまごから 生まれた 子どもたちの 多くは、海で ほかの 生きものに 食べられて しまうの。それでも 12月の ある朝、小さな 赤い 子ガニたちが 海から 帰って きて、浜を うめつくしたんだ。それは、島に とどいた クリスマスの おくりものだったよ。", f: "海で そだった 子ガニは、12月から 1月ごろ、アリほどの 小さな すがたで 浜へ もどって くるんだよ。" },
    ],
    final: "島の クリスマスは、カニたちが はこんで くるの。きみの クリスマスも、たくさんの 命で かがやきますように。あの サンタの ふく、きみに とどいて よかった！",
  },
};
// 2026-12-08 うわさの 人たち（その つり場で はじめて ★4を つった 子の 町に 住む）。顔は ゲームの 絵（localFace）を そのまま つかう
const LOC_CUT = {   // 顔の 絵の 肩や えりの 部分は、町では 体を 描くので はずす
  shore: ['<path d="M8 120 Q60 76 112 120Z" fill="#8a6a3a"/>', '<path d="M34 120 L46 100 L74 100 L86 120 M46 100 L60 88 L74 100" stroke="#5a4020" stroke-width="2.5" fill="none"/>'],
  deep: ['<path d="M30 104 L48 88 L60 104 L72 88 L90 104Z" fill="#ffffff" stroke="#c8d0d8" stroke-width="1.5"/>'],
};
function locHead(k) { let h = ""; try { h = localFace(k).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""); } catch (e) { return ""; } (LOC_CUT[k] || []).forEach(c => { h = h.split(c).join(""); }); return h; }
const LOCB = {
  shore: { spot: [-8.5, 10.6], lines: ["ほっほっ、きょうも 海は おだやかじゃのう", "百年 この はまで 生きて きたんじゃ"],
    // ウミガメの 長老：こうらと 大きな ひれ足、ながい つえ
    svg(step, head) { const fy = s => 170 - (step === s ? 4 : 0);
      return '<ellipse cx="42" cy="' + fy(1) + '" rx="15" ry="7" fill="#9ac47a" stroke="#7aa45a" stroke-width="1.2" transform="rotate(-18 42 ' + fy(1) + ')"/><ellipse cx="78" cy="' + fy(-1) + '" rx="15" ry="7" fill="#9ac47a" stroke="#7aa45a" stroke-width="1.2" transform="rotate(18 78 ' + fy(-1) + ')"/>' +
        '<ellipse cx="60" cy="130" rx="36" ry="40" fill="#6a4e2a"/><ellipse cx="60" cy="130" rx="32" ry="36" fill="#8a6a3a"/><ellipse cx="60" cy="132" rx="23" ry="30" fill="#e4d8b0"/><path d="M42 118 h36 M39 132 h42 M42 146 h36 M60 104 v56" stroke="#bfae80" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="60" cy="96" rx="13" ry="8" fill="#9ac47a"/><path d="M28 106 Q4 120 8 150 Q20 146 32 126 Z" fill="#9ac47a" stroke="#7aa45a" stroke-width="1.4"/>' +
        '<path d="M96 40 L86 176" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M92 106 Q100 104 98 116 Q92 118 88 112 Z" fill="#9ac47a" stroke="#7aa45a" stroke-width="1.4"/>' + head; } },
  reef: { spot: [1.6, 6.6], lines: ["サンゴしょうの 海、だいすき！", "あのね、ないしょの うわさが あるの"],
    // イルカの 女の子：青い 体、白い おなか、むなびれ、尾びれで 立つ
    svg(step, head) { const sw = step * 3;
      return '<path d="M60 150 Q' + (42 + sw) + ' 168 ' + (28 + sw) + ' 178 Q46 180 60 168 Q74 180 ' + (92 + sw) + ' 178 Q' + (78 + sw) + ' 168 60 150 Z" fill="#4a88c0"/>' +
        '<path d="M28 84 Q26 150 60 158 Q94 150 92 84 Z" fill="#6aa8dc"/><path d="M44 96 Q42 146 60 152 Q78 146 76 96 Z" fill="#e6f4fc"/>' +
        '<ellipse cx="26" cy="116" rx="7" ry="15" fill="#4a88c0" transform="rotate(30 26 116)"/><ellipse cx="94" cy="116" rx="7" ry="15" fill="#4a88c0" transform="rotate(-30 94 116)"/>' + head; } },
  open: { spot: [16.5, 6.2], lines: ["きょうも 港から 港へ 手紙を はこんで いるよ", "船乗りたちの うわさは、だいたい ほんとうなんだ"],
    // カモメの 郵便屋さん：白い 体、灰色の つばさ、黄色い 足、肩から かけた 郵便かばん
    svg(step, head) { const fy = s => 172 - (step === s ? 5 : 0);
      return '<path d="M50 150 L48 ' + fy(1) + ' M70 150 L72 ' + fy(-1) + '" stroke="#f2c440" stroke-width="4.5" stroke-linecap="round"/><path d="M48 ' + fy(1) + ' l-10 6 h18 z M72 ' + fy(-1) + ' l-8 6 h18 z" fill="#f2c440"/>' +
        '<ellipse cx="60" cy="124" rx="30" ry="34" fill="#f8f8f6" stroke="#dde2e6" stroke-width="1.5"/>' +
        '<path d="M34 96 Q16 128 34 158 Q44 128 42 100 Z M86 96 Q104 128 86 158 Q76 128 78 100 Z" fill="#a8b4c0"/>' +
        '<path d="M40 96 L84 142" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/><rect x="74" y="132" width="26" height="22" rx="4" fill="#3a6aa8"/><rect x="74" y="132" width="26" height="8" rx="3" fill="#2a4a80"/><rect x="82" y="144" width="10" height="6" rx="1" fill="#ffd84a"/>' + head; } },
  north: { spot: [-12, -8.6], lines: ["番屋の ストーブで あったまって いくべ", "北の 海は きびしいが、ゆたかだべさ"],
    // しろくまの 番屋の 親方：大きな 白い 体に 紺の はんてん
    svg(step, head) { const fy = s => 168 - (step === s ? 5 : 0);
      return '<ellipse cx="44" cy="' + fy(1) + '" rx="13" ry="9" fill="#eef2f6" stroke="#d0d8e0" stroke-width="1.2"/><ellipse cx="76" cy="' + fy(-1) + '" rx="13" ry="9" fill="#eef2f6" stroke="#d0d8e0" stroke-width="1.2"/>' +
        '<ellipse cx="60" cy="128" rx="36" ry="38" fill="#f4f6f8" stroke="#d8dee6" stroke-width="1.4"/>' +
        '<path d="M26 112 Q24 96 40 92 L60 120 L80 92 Q96 96 94 112 L92 158 Q60 168 28 158 Z" fill="#2a4a7a"/><path d="M40 92 L60 120 L80 92" stroke="#f4f6f8" stroke-width="5" fill="none"/><path d="M30 150 Q60 160 90 150" stroke="#f4f6f8" stroke-width="3" fill="none"/>' +
        '<ellipse cx="22" cy="126" rx="10" ry="18" fill="#2a4a7a" transform="rotate(20 22 126)"/><ellipse cx="98" cy="126" rx="10" ry="18" fill="#2a4a7a" transform="rotate(-20 98 126)"/><circle cx="18" cy="140" r="8" fill="#f4f6f8"/><circle cx="102" cy="140" r="8" fill="#f4f6f8"/>' + head; } },
  deep: { spot: [4.2, -17.2], lines: ["観測の 記録は、毎日 つけて います", "深い 海には、まだ 知らない ことが たくさん あります"],
    // ペンギン博士：紺の 体と 白い おなか、白衣、オレンジの 足
    svg(step, head) { const fy = s => 172 - (step === s ? 5 : 0);
      return '<ellipse cx="48" cy="' + fy(1) + '" rx="11" ry="5" fill="#ff9a3a"/><ellipse cx="72" cy="' + fy(-1) + '" rx="11" ry="5" fill="#ff9a3a"/>' +
        '<ellipse cx="60" cy="128" rx="30" ry="40" fill="#3d4a6e"/><ellipse cx="60" cy="132" rx="20" ry="32" fill="#ffffff"/>' +
        '<path d="M30 100 Q24 140 30 166 L44 166 L46 104 Z M90 100 Q96 140 90 166 L76 166 L74 104 Z" fill="#ffffff" stroke="#c8d0d8" stroke-width="1.4"/><path d="M30 104 L48 90 L58 106 M90 104 L72 90 L62 106" stroke="#c8d0d8" stroke-width="1.6" fill="none"/>' +
        '<rect x="78" y="122" width="7" height="10" rx="1" fill="#3a7ac8"/>' + head; } },
  river: { spot: [12, -8.6], lines: ["ふねに のって いくかい？", "川の 流れは、海へ つづいて おるんじゃ"],
    // カワウソの わたし守：茶色の 体、ながい しっぽ、手に ふねの かい
    svg(step, head) { const fy = s => 168 - (step === s ? 5 : 0);
      return '<path d="M84 148 Q112 152 112 178 Q98 176 82 160 Z" fill="#7a4e30"/>' +
        '<ellipse cx="45" cy="' + fy(1) + '" rx="12" ry="7" fill="#6a4228"/><ellipse cx="75" cy="' + fy(-1) + '" rx="12" ry="7" fill="#6a4228"/>' +
        '<ellipse cx="60" cy="130" rx="29" ry="36" fill="#9a6a44"/><ellipse cx="60" cy="134" rx="18" ry="26" fill="#e8d0b0"/>' +
        '<path d="M22 60 L36 176" stroke="#a8843a" stroke-width="4.5" stroke-linecap="round"/><path d="M33 150 Q28 168 38 182 Q46 168 39 150 Z" fill="#c8a050" stroke="#a8843a" stroke-width="1.4"/>' +
        '<ellipse cx="34" cy="118" rx="8" ry="14" fill="#9a6a44" transform="rotate(10 34 118)"/><ellipse cx="86" cy="120" rx="8" ry="14" fill="#9a6a44" transform="rotate(-20 86 120)"/>' + head; } },
};

/* 2026-12-12 おんがくの いえ：BGM試聴室の 曲（つかわれなかった 曲も ふくむ）。ゲームに ない 曲は ここから ならす */
/* ウミナゾ BGM エンジン：Web Audio で その場で 合成（音ファイル なし） */
(function (G) {
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = s => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(s); return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = { // 和音（ルート音とタイプ）
    C: [0, 4, 7], Cm: [0, 3, 7], D: [2, 6, 9], Dm: [2, 5, 9], E: [4, 8, 11], Em: [4, 7, 11], F: [5, 9, 12], G: [7, 11, 14], Gm: [7, 10, 14],
    A: [9, 13, 16], Am: [9, 12, 16], Bb: [10, 14, 17], B: [11, 15, 18], Bm: [11, 14, 18]
  };

  /* ---------- 楽器 ---------- */
  function env(c, g, t, a, peak, d, sus, rel, end) {
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.linearRampToValueAtTime(peak * sus, t + a + d);
    g.gain.setValueAtTime(peak * sus, Math.max(t + a + d, end)); g.gain.linearRampToValueAtTime(0.0001, Math.max(t + a + d, end) + rel);
  }
  function osc(c, type, f, t, end, det = 0) { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; o.start(t); o.stop(end + 0.6); return o; }
  function noiseBuf(c) { if (c._nb) return c._nb; const len = c.sampleRate, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; c._nb = b; return b; }
  function noise(c, t, dur, out, vol, type, f, q = 1) { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = noiseBuf(c); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05); }
  function vib(c, o, t, rate, cents, delay) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = rate; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(cents, t + delay + 0.2); l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(t + 30); }

  const INST = {
    flute(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), g = c.createGain(); const o = osc(c, "triangle", f, t, end), o2 = osc(c, "sine", f * 2, t, end); const g2 = c.createGain(); g2.gain.value = 0.18; vib(c, o, t, 5.2, 9, 0.18); vib(c, o2, t, 5.2, 9, 0.18); o.connect(g); o2.connect(g2); g2.connect(g); env(c, g, t, 0.04, v, 0.1, 0.8, 0.12, end - 0.04); g.connect(out); },
    brass(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.Q.value = 2; fl.frequency.setValueAtTime(500, t); fl.frequency.linearRampToValueAtTime(2600, t + 0.06); fl.frequency.linearRampToValueAtTime(1500, t + 0.25);
      [-7, 7].forEach(d => { const o = osc(c, "sawtooth", f, t, end, d); vib(c, o, t, 5.5, 7, 0.25); o.connect(fl); }); fl.connect(g); env(c, g, t, 0.025, v, 0.15, 0.7, 0.1, end - 0.03); g.connect(out); },
    strings(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.frequency.value = 1700; [-10, 0, 10].forEach(d => osc(c, "sawtooth", f, t, end, d).connect(fl)); fl.connect(g); env(c, g, t, 0.18, v, 0.2, 0.85, 0.35, end); g.connect(out); },
    lead(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.frequency.value = 3200; const o1 = osc(c, "square", f, t, end), o2 = osc(c, "sawtooth", f, t, end, 6); vib(c, o1, t, 6, 10, 0.2); vib(c, o2, t, 6, 10, 0.2); o1.connect(fl); o2.connect(fl); fl.connect(g); env(c, g, t, 0.01, v, 0.08, 0.75, 0.06, end - 0.02); g.connect(out); },
    pizz(c, out, n, t, dur, v) { const f = hz(n), g = c.createGain(), o = osc(c, "triangle", f, t, t + 0.5); o.connect(g); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45); g.connect(out); },
    harp(c, out, n, t, dur, v) { const f = hz(n), g = c.createGain(), o = osc(c, "triangle", f, t, t + 0.9), o2 = osc(c, "sine", f * 2, t, t + 0.9); const g2 = c.createGain(); g2.gain.value = 0.3; o.connect(g); o2.connect(g2); g2.connect(g); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8); g.connect(out); },
    bass(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.Q.value = 3; fl.frequency.setValueAtTime(1400, t); fl.frequency.exponentialRampToValueAtTime(380, t + 0.12); osc(c, "sawtooth", f, t, end).connect(fl); osc(c, "square", f / 2, t, end).connect(fl); fl.connect(g); env(c, g, t, 0.005, v, 0.08, 0.6, 0.04, end - 0.02); g.connect(out); },
    softbass(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), g = c.createGain(); osc(c, "triangle", f, t, end).connect(g); env(c, g, t, 0.01, v, 0.2, 0.5, 0.12, end - 0.05); g.connect(out); },
    kick(c, out, n, t, dur, v) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.25); },
    snare(c, out, n, t, dur, v) { noise(c, t, 0.16, out, v, "highpass", 1400); const o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.06); g.gain.setValueAtTime(v * 0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.1); },
    hat(c, out, n, t, dur, v) { noise(c, t, n ? 0.18 : 0.035, out, v, "highpass", 7500); },
    shaker(c, out, n, t, dur, v) { noise(c, t, 0.06, out, v, "bandpass", 6500, 1.5); },
    tom(c, out, n, t, dur, v) { const o = c.createOscillator(), g = c.createGain(), f = hz(n); o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.32); },
    crash(c, out, n, t, dur, v) { noise(c, t, 1.4, out, v, "highpass", 5000); },
    deeppad(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.frequency.value = 520; fl.Q.value = 1.5; [-9, 9].forEach(d => osc(c, "sawtooth", f, t, end, d).connect(fl)); osc(c, "sine", f / 2, t, end).connect(fl); fl.connect(g); env(c, g, t, 0.9, v, 0.4, 0.9, 0.9, end); g.connect(out); },
    cello(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.frequency.value = 900; [-6, 6].forEach(d => { const o = osc(c, "sawtooth", f, t, end, d); vib(c, o, t, 4.5, 8, 0.4); o.connect(fl); }); fl.connect(g); env(c, g, t, 0.35, v, 0.3, 0.85, 0.5, end - 0.1); g.connect(out); },
    ping(c, out, n, t, dur, v) { const g = c.createGain(), o = osc(c, "sine", hz(n), t, t + 1.6); o.connect(g); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5); g.connect(out); },
    organ(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), g = c.createGain(), fl = c.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 2400;
      [[1, 1], [2, .5], [4, .22], [3, .12]].forEach(([m, a]) => { const o = osc(c, "sine", f * m, t, end), gg = c.createGain(); gg.gain.value = a; o.connect(gg); gg.connect(fl); });
      const sq = osc(c, "square", f, t, end), sg = c.createGain(); sg.gain.value = .08; sq.connect(sg); sg.connect(fl); fl.connect(g); env(c, g, t, 0.06, v, 0.1, 0.92, 0.35, end - 0.02); g.connect(out); },
    pedal(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), g = c.createGain(); osc(c, "sine", f / 2, t, end).connect(g); const o = osc(c, "triangle", f, t, end), gg = c.createGain(); gg.gain.value = .6; o.connect(gg); gg.connect(g); env(c, g, t, 0.05, v, 0.1, 0.9, 0.3, end - 0.02); g.connect(out); },
    timp(c, out, n, t, dur, v) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(hz(n) * 1.1, t); o.frequency.exponentialRampToValueAtTime(hz(n), t + 0.08); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.75); noise(c, t, 0.05, out, v * 0.3, "lowpass", 400); },

    // ---- 南の島 ----
    steel(c, out, n, t, dur, v) { const f = hz(n), g = c.createGain(); [[1, 1], [2, .42], [4, .12], [3, .06]].forEach(([m, a]) => { const o = c.createOscillator(), gg = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(f * m * 1.012, t); o.frequency.exponentialRampToValueAtTime(f * m, t + 0.03); gg.gain.value = a; o.connect(gg); gg.connect(g); o.start(t); o.stop(t + 1.3); }); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(v * 0.35, t + 0.18); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2); g.connect(out); },
    uke(c, out, n, t, dur, v) { const f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.frequency.setValueAtTime(3200, t); fl.frequency.exponentialRampToValueAtTime(900, t + 0.25); osc(c, "triangle", f, t, t + 0.5).connect(fl); const sq = osc(c, "square", f, t, t + 0.5), sg = c.createGain(); sg.gain.value = 0.25; sq.connect(sg); sg.connect(fl); fl.connect(g); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); g.connect(out); },
    bongo(c, out, n, t, dur, v) { const o = c.createOscillator(), g = c.createGain(), f = hz(n); o.type = "sine"; o.frequency.setValueAtTime(f * 1.4, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.04); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.18); },
    // ---- 渓流 ----
    stream(c, out, n, t, dur, v) { const end = t + dur, s = c.createBufferSource(), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = noiseBuf(c); s.loop = true; f1.type = "bandpass"; f1.frequency.value = 2600; f1.Q.value = 0.8; f2.type = "highpass"; f2.frequency.value = 700; l.frequency.value = 0.35; lg.gain.value = v * 0.35; l.connect(lg); lg.connect(g.gain); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 1.2); g.gain.setValueAtTime(v, end - 1.2); g.gain.linearRampToValueAtTime(0.0001, end + 0.4); s.connect(f1); f1.connect(f2); f2.connect(g); g.connect(out); s.start(t); s.stop(end + 0.5); l.start(t); l.stop(end + 0.5); },
    drop(c, out, n, t, dur, v) { const o = c.createOscillator(), g = c.createGain(), f = hz(n); o.type = "sine"; o.frequency.setValueAtTime(f * 0.7, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.05); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.15); },
    koto(c, out, n, t, dur, v) { const f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "lowpass"; fl.frequency.setValueAtTime(4200, t); fl.frequency.exponentialRampToValueAtTime(1100, t + 0.4); const o1 = c.createOscillator(); o1.type = "sawtooth"; o1.frequency.setValueAtTime(f * 1.015, t); o1.frequency.exponentialRampToValueAtTime(f, t + 0.05); o1.start(t); o1.stop(t + 1.3); const o2 = osc(c, "triangle", f, t, t + 0.7); o1.connect(fl); o2.connect(fl); fl.connect(g); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(v * 0.3, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2); g.connect(out); },
    bird(c, out, n, t, dur, v) { [0, 0.13, 0.26].forEach((d, k) => { const o = c.createOscillator(), g = c.createGain(), s = t + d; o.type = "sine"; o.frequency.setValueAtTime(2600 + k * 200, s); o.frequency.exponentialRampToValueAtTime(3600 + k * 300, s + 0.07); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(v, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.09); o.connect(g); g.connect(out); o.start(s); o.stop(s + 0.1); }); },
    // ---- 極寒 ----
    reese(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); fl.type = "lowpass"; fl.Q.value = 4; fl.frequency.value = 520; l.frequency.value = 0.7; lg.gain.value = 260; l.connect(lg); lg.connect(fl.frequency); l.start(t); l.stop(end + 0.3);
      [-16, 0, 16].forEach(d => osc(c, "sawtooth", f, t, end, d).connect(fl)); const sub = osc(c, "sine", f / 2, t, end), sg = c.createGain(); sg.gain.value = 0.9; sub.connect(sg); sg.connect(g); fl.connect(g); env(c, g, t, 0.01, v, 0.1, 0.8, 0.06, end - 0.02); g.connect(out); },
    icebell(c, out, n, t, dur, v) { const f = hz(n), g = c.createGain(); [[1, 1], [2.76, .32], [5.4, .14], [8.9, .05]].forEach(([m, a]) => { const o = osc(c, "sine", f * m, t, t + 2), gg = c.createGain(); gg.gain.value = a; o.connect(gg); gg.connect(g); }); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8); g.connect(out); },
    icepad(c, out, n, t, dur, v) { const end = t + dur, f = hz(n), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "bandpass"; fl.frequency.value = 2200; fl.Q.value = 0.6; [-12, 12].forEach(d => osc(c, "sawtooth", f, t, end, d).connect(fl)); osc(c, "triangle", f * 2, t, end, 5).connect(fl); fl.connect(g); env(c, g, t, 0.7, v, 0.3, 0.9, 0.8, end); g.connect(out); },
    wind(c, out, n, t, dur, v) { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = noiseBuf(c); s.loop = true; fl.type = "bandpass"; fl.Q.value = 5; fl.frequency.setValueAtTime(380, t); fl.frequency.exponentialRampToValueAtTime(1600, t + dur * 0.55); fl.frequency.exponentialRampToValueAtTime(500, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.45); g.gain.linearRampToValueAtTime(0.0001, t + dur); s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05); },
    rim(c, out, n, t, dur, v) { noise(c, t, 0.05, out, v, "bandpass", 3200, 4); },
    dharp(c, out, n, t, dur, v) { const f = hz(n), g = c.createGain(), fl = c.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 3000;
      const o = osc(c, "triangle", f, t, t + 2.8), o2 = osc(c, "sine", f * 2, t, t + 2.8, 7), o3 = osc(c, "sine", f * 3.01, t, t + 1.2), g2 = c.createGain(), g3 = c.createGain(); g2.gain.value = .26; g3.gain.value = .07;
      o.connect(fl); o2.connect(g2); g2.connect(fl); o3.connect(g3); g3.connect(fl); fl.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6); g.connect(out); },
  };

  /* ---------- 曲データの組み立て ---------- */
  // メロディ表記: "D5:3 E5:1 -:2"（音:長さ[ステップ]、- は休み）
  const UmiBGMmidi = midi;
  const seq = (str, inst, vol, start = 0) => { const ev = []; let s = start; str.trim().split(/\s+/).forEach(tok => { const [n, d] = tok.split(":"); const L = +d; if (n !== "-") ev.push({ s, d: L, i: inst, n: midi(n), v: vol }); s += L; }); return ev; };

  const SONGS = {
    minato: { // 漁港の朝：村のゆったり 6/8
      title: "漁港の朝", scene: "プレイヤー選び（漁港）", step: 60 / 70 / 3, bar: 6, bars: 16, echo: 0.32, build() {
        const chords = ["F", "Dm", "Bb", "C", "F", "Am", ["Bb", "C"], "F", "Bb", "C", "Am", "Dm", "Gm", "C", "F", "C"];
        const mel = "A4:2 C5:1 F5:2 E5:1 D5:3 C5:2 A4:1 Bb4:2 D5:1 F5:2 D5:1 C5:4 -:2 " +
          "A4:2 C5:1 F5:2 G5:1 A5:3 G5:2 E5:1 F5:2 D5:1 E5:2 G5:1 F5:5 -:1 " +
          "D5:2 F5:1 Bb5:2 A5:1 G5:3 E5:2 C5:1 C5:2 E5:1 A5:2 G5:1 F5:3 D5:3 " +
          "Bb4:2 D5:1 G5:2 F5:1 E5:2 G5:1 C6:2 Bb5:1 A5:3 F5:2 C5:1 E5:2 G5:1 -:3";
        let ev = seq(mel, "flute", 0.2);
        chords.forEach((ch, b) => {
          const parts = Array.isArray(ch) ? ch : [ch], w = 6 / parts.length;
          parts.forEach((cn, k) => {
            const r = CH[cn], s0 = b * 6 + k * w;
            const bn = 36 + (r[0] % 12); ev.push({ s: s0, d: w > 3 ? 3 : w, i: "softbass", n: bn, v: 0.28 });
            if (w >= 6) { let fn = 36 + (r[2] % 12); if (fn < bn) fn += 12; ev.push({ s: s0 + 3, d: 3, i: "softbass", n: fn, v: 0.22 }); }
            [1, 2, 4, 5].forEach(o => { if (o < w) ev.push({ s: s0 + o, d: 1, i: "pizz", n: 60 + r[(o % 3)], v: 0.07 }); });
            if (b >= 8) for (let o = 0; o < w; o++) ev.push({ s: s0 + o, d: 1, i: "harp", n: 72 + r[o % 3], v: 0.045 });
          });
          for (let o = 0; o < 6; o++) ev.push({ s: b * 6 + o, d: 1, i: "shaker", n: 0, v: o % 3 === 0 ? 0.05 : 0.025 });
        });
        return ev;
      }
    },
    asase: { // 浅い海の ぼうけん：のどかで 明るい 4/4
      title: "あさせの ぼうけん", scene: "岩場・砂地／サンゴ礁／川と森", step: 60 / 116 / 2, bar: 8, bars: 16, echo: 0.25, build() {
        const chords = ["G", "D", "Em", "C", "G", "D", "C", "D", "Em", "C", "G", "D", "C", "D", "G", "D"];
        const mel = "D5:2 G5:2 B5:3 A5:1 A5:3 F#5:1 D5:4 E5:2 G5:2 B5:2 A5:2 G5:4 E5:2 -:2 " +
          "D5:2 G5:2 B5:3 D6:1 C6:3 B5:1 A5:4 G5:2 E5:2 C6:2 B5:2 A5:6 -:2 " +
          "B5:3 A5:1 G5:2 E5:2 E5:2 G5:2 C6:4 B5:3 A5:1 G5:2 D5:2 F#5:2 A5:2 D6:4 " +
          "E6:3 D6:1 C6:2 G5:2 F#5:2 A5:2 C6:2 B5:1 A5:1 G5:6 -:2 D5:2 E5:2 F#5:2 A5:2";
        let ev = seq(mel, "flute", 0.2);
        chords.forEach((cn, b) => {
          const r = CH[cn], s0 = b * 8, bn = 36 + (r[0] % 12); let fn = 36 + (r[2] % 12); if (fn < bn) fn += 12;
          [[0, bn], [3, bn], [4, fn], [6, bn + 12]].forEach(([k, n]) => ev.push({ s: s0 + k, d: 2, i: "softbass", n, v: 0.24 }));
          [1, 3, 5, 7].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 1, i: "pizz", n: 60 + (x % 12), v: 0.035 })));
          [0, 4].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.32 }));
          [2, 6].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.1 }));
          for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "shaker", n: 0, v: k % 2 ? 0.025 : 0.045 });
          if (b >= 8) for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "harp", n: 72 + r[k % 3] % 12 + (k > 3 ? 12 : 0), v: 0.035 });
        });
        return ev;
      }
    },
    hikari: { // ひかりの 海：希望に みちた ふしぎ。ニ長調に リディアの ひびき（ソ♯）。ハープが のぼり、ベルが ひかる
      title: "ひかりの 海", scene: "ふしぎな 海（ひかり）", step: 60 / 72 / 2, bar: 8, bars: 16, echo: 0.45, build() {
        const C = [["D3", "A3", "D4", "F#4", "A4", "D5"], ["D3", "B3", "E4", "G#4", "B4", "E5"], ["B2", "F#3", "B3", "D4", "F#4", "B4"], ["G2", "D3", "A3", "B3", "D4", "G4"],
          ["D3", "A3", "D4", "F#4", "A4", "D5"], ["D3", "B3", "E4", "G#4", "B4", "E5"], ["F#2", "C#3", "E3", "A3", "C#4", "E4"], ["A2", "E3", "A3", "D4", "E4", "A4"]];
        const ev = [], P = [0, 1, 2, 3, 4, 5, 4, 3];   // まっすぐ 上へ のぼる ハープ
        for (let b = 0; b < 16; b++) { const ch = C[b % 8], s0 = b * 8;
          P.forEach((k, j) => ev.push({ s: s0 + j, d: 1, i: "dharp", n: midi(ch[k]), v: j === 0 ? .09 : .065 }));
          ev.push({ s: s0, d: 8, i: "strings", n: midi(ch[2]), v: .025 }); ev.push({ s: s0, d: 8, i: "softbass", n: midi(ch[0]) - 12, v: .12 });
          if (b % 2 === 0 && b < 8) ev.push({ s: s0 + 4, d: 2, i: "icebell", n: midi(ch[5]) + 12, v: .03 });   // きらっと ひかる ベル
        }
        ev.push(...seq("F#5:4 E5:2 D5:2 E5:4 G#5:4 A5:6 -:2 B5:4 A5:2 F#5:2 D5:4 E5:4 F#5:8 C#5:4 E5:4 A5:8", "icebell", .05, 64));
        ev.push(...seq("F#5:4 E5:2 D5:2 E5:4 G#5:4 A5:6 -:2 B5:4 A5:2 F#5:2 D5:4 E5:4 F#5:8 C#5:4 E5:4 A5:8", "dharp", .05, 64));
        return ev;
      }
    },
    fushigi: { // ふしぎな 海：くちた しんでんの ある 深い 海。ニ短調に ナポリの 和音（E♭）を まぜた ふしぎな ひびき。たいこは なし
      title: "しずむ しんでん", scene: "ふしぎな 海（しんでん）", step: 60 / 58 / 2, bar: 8, bars: 16, echo: 0.55, build() {
        const C = [["D3", "A3", "D4", "E4", "F4", "A4"], ["Bb2", "F3", "A3", "D4", "F4", "A4"], ["G2", "D3", "E3", "Bb3", "D4", "G4"], ["A2", "E3", "G3", "C#4", "E4", "Bb4"],
          ["D3", "A3", "D4", "F4", "A4", "D5"], ["Eb3", "Bb3", "D4", "G4", "Bb4", "D5"], ["G2", "D3", "A3", "Bb3", "D4", "G4"], ["A2", "E3", "A3", "D4", "E4", "A4"]];
        const ev = [], P = [0, 1, 2, 3, 4, 3, 2, 1];   // 人形の 手：のぼって、すこし おりる
        for (let b = 0; b < 16; b++) { const ch = C[b % 8], s0 = b * 8;
          P.forEach((k, j) => ev.push({ s: s0 + j, d: 1, i: "dharp", n: midi(ch[k]), v: j === 0 ? .1 : .07 }));
          ev.push({ s: s0, d: 8, i: "deeppad", n: midi(ch[0]) - 12, v: .045 }); ev.push({ s: s0, d: 8, i: "softbass", n: midi(ch[0]) - 12, v: .12 });
          if (b % 4 === 2) ev.push({ s: s0 + 6, d: 1, i: "ping", n: 86, v: .035 });   // 遠くの 音（しんでんの 鐘のような）
        }
        // うしろ半分：高い ところで ゆっくり 旋律（オルゴールの ように）
        ev.push(...seq("A5:4 G5:2 F5:2 E5:6 -:2 F5:4 E5:2 D5:2 C#5:6 -:2 D5:4 E5:2 F5:2 G5:4 Bb5:4 A5:8 -:8", "dharp", .085, 64));
        return ev;
      }
    },
    shinkai: { // 深海の ナゾ：ずっしり 沈む。光の とどかない 暗さ（イ・フリギア）
      title: "しんかいの ナゾ", scene: "深海", step: 60 / 66 / 2, bar: 8, bars: 8, echo: 0.45, build() {
        const chords = ["Am", "Bb", "Am", "Bb", "Dm", "Bb", "Gm", "Am"];
        // 低い チェロの 旋律：長く のばし、上には のぼらない
        const mel = "A3:8 Bb3:6 A3:2 G3:4 F3:4 E3:8 F3:4 E3:2 D3:2 F3:6 E3:2 D3:4 Bb2:4 A2:8";
        let ev = seq(mel, "cello", 0.09);
        chords.forEach((cn, b) => {
          const r = CH[cn], s0 = b * 8;
          ev.push({ s: s0, d: 8, i: "softbass", n: 33 + ((r[0] - 9 + 24) % 12) - (r[0] % 12 > 9 ? 0 : 0), v: 0.22 });
          r.forEach(x => ev.push({ s: s0, d: 8, i: "deeppad", n: 45 + ((x - 9 + 24) % 12), v: 0.05 }));
          ev.push({ s: s0, d: 1, i: "kick", n: 0, v: 0.26 }); ev.push({ s: s0 + 1, d: 1, i: "kick", n: 0, v: 0.14 }); // ドクン（心臓の音）
          if (b % 4 === 0) ev.push({ s: s0 + 4, d: 1, i: "ping", n: 88, v: 0.05 }); // 遠くの ソナー
          if (b === 3 || b === 7) ev.push({ s: s0, d: 1, i: "timp", n: 28, v: 0.32 });
        });
        [0, 1, 2, 3].forEach(k => ev.push({ s: 60 + k, d: 1, i: "timp", n: 33, v: 0.12 + k * 0.05 })); // 最後に 低い ロール
        return ev;
      }
    },
    rare3: { // ★3が かかった：てごたえ あり（ボスより 一段 かるい 緊張）
      title: "てごたえ あり！", scene: "★3が かかったとき", step: 60 / 140 / 2, bar: 8, bars: 16, echo: 0.2, build() {
        const chords = ["Am", "F", "G", "E", "Am", "F", "Dm", "E"];
        const mel = "A4:2 C5:2 E5:3 D5:1 C5:2 A4:2 C5:4 B4:2 D5:2 G5:3 F5:1 E5:6 -:2 A4:2 C5:2 E5:2 A5:2 G5:2 F5:2 E5:2 C5:2 D5:2 F5:2 A5:2 G5:2 G#5:4 E5:2 B4:2 " +
          "E5:2 A5:2 C6:3 B5:1 A5:2 F5:2 A5:4 G5:2 B5:2 D6:3 C6:1 B5:6 -:2 C6:2 B5:2 A5:2 E5:2 F5:2 A5:2 C6:2 A5:2 D6:3 C6:1 A5:2 F5:2 E5:2 G#5:2 B5:2 E6:2";
        let ev = seq(mel, "brass", 0.09);
        for (let b = 0; b < 16; b++) {
          const r = CH[chords[b % 8]], s0 = b * 8, root = 45 + ((r[0] - 9 + 24) % 12);
          [0, 0, 12, 0, 7, 0, 12, 0].forEach((o, k) => ev.push({ s: s0 + k, d: 1, i: "bass", n: root - 12 + o, v: 0.16 }));
          for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "pizz", n: 69 + ((r[[0, 1, 2, 1][k % 4]] - 9 + 24) % 12), v: 0.06 });
          [0, 4].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.45 }));
          [2, 6].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.17 }));
          for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "hat", n: 0, v: k % 2 ? 0.035 : 0.06 });
          if (b % 8 === 7) [48, 47, 45, 43].forEach((tn, k) => ev.push({ s: s0 + 4 + k, d: 1, i: "tom", n: tn, v: 0.32 }));
        }
        return ev;
      }
    },
    nushi: { // ★5：うみの ぬし。ゆっくり 厳かな オルガン → 10秒で 突然 速く 攻めてくる（2周目からは 速い部分だけ くりかえす）
      title: "うみの ぬし", scene: "★5（でんせつ）が かかったとき", step: 60 / 175 / 4, bar: 16, len: 120 + 16 + 128, loopFrom: 136, echo: 0.42, build() {
        const ev = [];
        // ① 前半：BPM70 の ゆっくり（8分音符 = 5ステップ）
        const slowMel = "G5:4 Eb5:2 C5:2 Ab5:6 G5:2 F5:4 Ab5:2 C6:2";
        seq(slowMel, "organ", 0.07).forEach(e => ev.push({ ...e, s: e.s * 5, d: e.d * 5 }));
        const CHX = { Cm: [0, 3, 7], Ab: [8, 12, 15], Fm: [5, 8, 12], G: [7, 11, 14], Bb: [10, 14, 17] };
        ["Cm", "Ab", "Fm"].forEach((cn, b) => {
          const r = CHX[cn], s0 = b * 40;
          r.forEach(x => { const n = 55 + ((x - 7 + 24) % 12); ev.push({ s: s0, d: 40, i: "organ", n, v: 0.04 }); ev.push({ s: s0, d: 40, i: "organ", n: n - 12, v: 0.03 }); });
          [0, 10, 20, 30].forEach(k => ev.push({ s: s0 + k, d: 10, i: "pedal", n: 36 + (r[0] % 12) - (r[0] % 12 > 6 ? 12 : 0), v: 0.2 }));
          if (b === 0) { ev.push({ s: 0, d: 1, i: "timp", n: 36, v: 0.4 }); r.forEach(x => ev.push({ s: 0, d: 15, i: "brass", n: 48 + (x % 12), v: 0.05 })); }
        });
        // ② 切りかえ：高い 和音が 鳴った 瞬間、ティンパニが 一気に 加速（16ステップ）
        [59, 62, 67, 71, 74].forEach(n => ev.push({ s: 120, d: 16, i: "organ", n, v: 0.05 }));
        ev.push({ s: 120, d: 16, i: "pedal", n: 31, v: 0.24 }); ev.push({ s: 120, d: 1, i: "crash", n: 0, v: 0.12 });
        for (let k = 0; k < 16; k++) ev.push({ s: 120 + k, d: 1, i: "timp", n: 31 + (k >> 2), v: 0.08 + k * 0.02 });
        [48, 47, 45, 43].forEach((tn, k) => ev.push({ s: 132 + k, d: 1, i: "tom", n: tn, v: 0.4 }));
        // ③ 後半：BPM175 で 攻めたてる（16分音符 = 1ステップ）。ここだけ ループ
        const F0 = 136, chords = ["Cm", "Cm", "Ab", "Bb", "Cm", "Fm", "G", "G"];
        const fast = "C6:2 G5:2 Eb5:2 G5:2 C6:2 D6:2 Eb6:4 D6:2 C6:2 B5:2 C6:2 G5:4 Eb5:4 Ab5:2 C6:2 Eb6:2 C6:2 Ab5:2 C6:2 Eb6:4 D6:2 F6:2 D6:2 Bb5:2 F5:4 Bb5:4 " +
          "G5:2 C6:2 Eb6:2 G6:2 F6:2 Eb6:2 D6:4 C6:2 Ab5:2 F5:2 Ab5:2 C6:4 F6:4 D6:2 B5:2 G5:2 B5:2 D6:2 F6:2 D6:4 B5:8 D6:4 G5:4";
        seq(fast, "organ", 0.055, F0).forEach(e => ev.push(e));
        seq(fast.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "lead", 0.035, F0).forEach(e => ev.push(e));
        chords.forEach((cn, b) => {
          const r = CHX[cn], s0 = F0 + b * 16, root = 36 + (r[0] % 12) - (r[0] % 12 > 6 ? 12 : 0);
          for (let k = 0; k < 16; k += 2) ev.push({ s: s0 + k, d: 2, i: "pedal", n: root + (k % 4 ? 12 : 0), v: 0.2 });
          [0, 3, 6, 10].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 2, i: "organ", n: 55 + ((x - 7 + 24) % 12), v: 0.035 })));
          [0, 6, 8, 11, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.55 }));
          [4, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.25 }));
          for (let k = 0; k < 16; k += 2) ev.push({ s: s0 + k, d: 1, i: "hat", n: 0, v: 0.05 });
          if (b % 4 === 0) { ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.1 }); ev.push({ s: s0, d: 1, i: "timp", n: 36, v: 0.35 }); }
          if (b === 7) [52, 50, 48, 47, 45, 43, 41, 40].forEach((tn, k) => ev.push({ s: s0 + 8 + k, d: 1, i: "tom", n: tn, v: 0.36 }));
        });
        return ev;
      }
    },
    kitanoumi: { // 北の海：雪山の 少し勇ましい 4/4
      title: "北の海へ", scene: "北の海・外洋", step: 60 / 128 / 2, bar: 8, bars: 16, echo: 0.22, build() {
        const chords = ["Dm", "C", "Bb", "C", "Dm", "C", "Bb", "A", "Gm", "Am", "Bb", "C", "Dm", "Bb", "C", "A"];
        const mel = "D5:3 E5:1 F5:2 A5:2 G5:3 F5:1 E5:2 C5:2 D5:3 C5:1 D5:2 F5:2 E5:4 C5:2 E5:2 " +
          "D5:3 E5:1 F5:2 A5:2 C6:3 Bb5:1 A5:2 G5:2 F5:2 G5:2 A5:2 D6:2 C#6:6 -:2 " +
          "Bb5:3 A5:1 G5:2 D5:2 C6:3 Bb5:1 A5:2 E5:2 D6:3 C6:1 Bb5:2 F5:2 G5:2 A5:2 Bb5:2 C6:2 " +
          "D6:6 A5:2 Bb5:3 A5:1 G5:2 F5:2 E5:2 G5:2 C6:2 E6:2 A5:4 -:2 A4:1 C#5:1";
        let ev = seq(mel, "brass", 0.11);
        chords.forEach((cn, b) => {
          const r = CH[cn], s0 = b * 8, root = 48 + (r[0] % 12);
          [0, 0, 12, 0, 0, 0, 12, 7].forEach((o, k) => ev.push({ s: s0 + k, d: 1, i: "bass", n: root - 12 + o, v: 0.2 }));
          r.forEach(x => ev.push({ s: s0, d: 8, i: "strings", n: 57 + ((x - 9 + 24) % 12), v: 0.035 }));
          [0, 3, 4].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.55 }));
          [2, 6].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.22 }));
          for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "hat", n: 0, v: k % 2 ? 0.05 : 0.08 });
          if (b % 8 === 7) { [50, 47, 45, 43].forEach((tn, k) => ev.push({ s: s0 + 4 + k, d: 1, i: "tom", n: tn, v: 0.4 })); }
          if (b % 8 === 0) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.08 });
          if (b >= 8) for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "harp", n: 74 + r[k % 3] - (r[0] > 6 ? 12 : 0), v: 0.04 });
        });
        return ev;
      }
    },
    sango: { // サンゴ礁：南の 島。琉球音階（ド・ミ・ファ・ソ・シ）の スチールドラム
      title: "サンゴの しま", scene: "サンゴ礁", step: 60 / 108 / 2, bar: 8, bars: 16, echo: 0.3, build() {
        const chords = ["C", "F", "G", "C", "C", "F", "G", "C", "Am", "F", "G", "Em", "F", "G", "C", "G"];
        const mel = "E5:2 F5:1 G5:1 C6:3 B5:1 C6:2 B5:1 G5:1 F5:2 E5:2 F5:2 G5:2 B5:3 G5:1 C6:6 -:2 " +
          "E5:2 F5:1 G5:1 C6:3 E6:1 F6:2 E6:1 C6:1 B5:2 G5:2 F5:2 G5:1 F5:1 E5:2 F5:2 C5:6 -:2 " +
          "C6:3 B5:1 G5:2 E5:2 F5:3 G5:1 C6:2 F6:2 E6:2 C6:2 B5:2 G5:2 B5:4 E5:4 " +
          "F5:2 E5:1 F5:1 G5:2 C6:2 B5:2 G5:2 F5:2 B5:2 C6:6 E6:2 G5:4 B5:2 G5:2";
        let ev = seq(mel, "steel", 0.13);
        chords.forEach((cn, b) => {
          const r = CH[cn], s0 = b * 8, bn = 36 + (r[0] % 12); let fn = 36 + (r[2] % 12); if (fn < bn) fn += 12;
          [[0, bn, 3], [3, bn, 1], [4, fn, 2], [6, bn + 12, 2]].forEach(([k, n, d]) => ev.push({ s: s0 + k, d, i: "softbass", n, v: 0.26 }));
          [1, 3, 5, 7].forEach(k => r.forEach((x, j) => ev.push({ s: s0 + k + j * 0.04, d: 1, i: "uke", n: 60 + (x % 12), v: 0.05 })));
          [0, 3, 4].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.24 }));
          [[2, 76], [3, 76], [5, 71], [6, 76], [7, 71]].forEach(([k, n]) => ev.push({ s: s0 + k, d: 1, i: "bongo", n, v: 0.12 }));
          for (let k = 0; k < 8; k++) ev.push({ s: s0 + k, d: 1, i: "shaker", n: 0, v: k % 2 ? 0.05 : 0.025 });
          if (b >= 8) for (let k = 0; k < 8; k += 2) ev.push({ s: s0 + k, d: 2, i: "harp", n: 72 + (r[(k / 2) % 3] % 12), v: 0.035 });
          if (b === 15) ev.push({ s: s0 + 6, d: 1, i: "crash", n: 0, v: 0.04 });
        });
        return ev;
      }
    },
    seseragi: { // 川と森：渓流の すずしい 空気。ヨナ抜きの 明るい 五音（レ・ミ・ファ#・ラ・シ）
      title: "せせらぎの 森", scene: "川と森", step: 60 / 84 / 2, bar: 8, bars: 16, echo: 0.36, build() {
        const chords = ["D", "Bm", "G", "A", "D", "Bm", "Em", "A", "G", "D", "Em", "Bm", "G", "A", "D", "D"];
        const mel = "F#5:3 A5:1 B5:2 A5:2 F#5:4 E5:2 D5:2 E5:3 F#5:1 A5:2 B5:2 A5:6 -:2 " +
          "F#5:3 A5:1 D6:2 B5:2 A5:3 B5:1 A5:2 F#5:2 E5:3 F#5:1 E5:2 D5:2 E5:6 -:2 " +
          "B5:3 D6:1 E6:2 D6:2 A5:4 F#5:2 A5:2 B5:3 A5:1 F#5:2 E5:2 F#5:6 -:2 " +
          "D5:2 E5:2 F#5:2 A5:2 B5:3 A5:1 E5:4 F#5:2 E5:2 D5:4 -:8";
        let ev = seq(mel, "flute", 0.17);
        [0, 32, 64, 96].forEach(s => ev.push({ s, d: 32, i: "stream", n: 0, v: 0.035 }));
        chords.forEach((cn, b) => {
          const r = CH[cn], s0 = b * 8, bn = 38 + ((r[0] - 2 + 12) % 12); let fn = bn + ((r[2] - r[0] + 12) % 12);
          ev.push({ s: s0, d: 4, i: "softbass", n: bn, v: 0.2 }); ev.push({ s: s0 + 4, d: 4, i: "softbass", n: fn, v: 0.15 });
          r.forEach(x => ev.push({ s: s0, d: 8, i: "strings", n: 62 + ((x - 2 + 12) % 12), v: 0.012 }));
          const arp = [r[0], r[1], r[2], r[0] + 12, r[2], r[1] + 12, r[2] + 12, r[1] + 12];
          arp.forEach((x, k) => ev.push({ s: s0 + k, d: 1, i: "koto", n: 62 + ((x - 2 + 24) % 24), v: k % 4 === 0 ? 0.06 : 0.04 }));
          if (b % 2 === 1) ev.push({ s: s0 + 5, d: 1, i: "drop", n: 88 + (b * 5) % 7, v: 0.05 });
          if (b % 4 === 2) ev.push({ s: s0 + 2.5, d: 1, i: "drop", n: 93, v: 0.04 });
          if (b === 2 || b === 9 || b === 13) ev.push({ s: s0 + 6, d: 1, i: "bird", n: 0, v: 0.025 });
          if (b >= 8) for (let k = 0; k < 8; k += 2) ev.push({ s: s0 + k + 1, d: 1, i: "harp", n: 74 + ((r[(k / 2) % 3] - 2 + 12) % 12), v: 0.025 });
        });
        return ev;
      }
    },
    gokkan: { // 北の海：極寒。もう もどれない。ドラムンベース（BPM172）と 氷の ベル
      title: "ごっかんの 海", scene: "北の海", step: 60 / 172 / 4, bar: 16, len: 64 + 256, loopFrom: 64, echo: 0.38, build() {
        const ev = [];
        // ① はじまり（4小節）：ふぶきの 音と 氷の ベルだけ。最後に スネアが つめよる
        [0, 16, 32, 48].forEach(s => ev.push({ s, d: 16, i: "wind", n: 0, v: s === 48 ? 0.09 : 0.06 }));
        [50, 53, 57, 62].forEach(n => ev.push({ s: 0, d: 64, i: "icepad", n, v: 0.025 }));
        "A5:4 D6:4 F6:4 A6:12 G6:4 E6:4 C#6:8 -:24".split(" ").reduce((s, tok) => { const [n, d] = tok.split(":"); if (n !== "-") ev.push({ s, d: +d, i: "icebell", n: UmiBGMmidi(n), v: 0.09 }); return s + +d; }, 0);
        ev.push({ s: 0, d: 64, i: "reese", n: 26, v: 0.1 });
        for (let k = 0; k < 16; k++) ev.push({ s: 48 + k, d: 1, i: "snare", n: 0, v: 0.04 + k * 0.012 });
        // ② 本編（16小節）：ここだけ ループ
        const F0 = 64, chords = ["Dm", "Dm", "Bb", "Bb", "Gm", "Gm", "A", "A"];
        const mel = "D6:6 A5:2 F6:6 E6:2 D6:8 -:4 A5:2 C6:2 D6:6 Bb5:2 F6:6 D6:2 C6:8 -:8 " +
          "Bb5:6 G5:2 D6:6 Bb5:2 A5:4 G5:4 F5:4 G5:4 A5:8 C#6:4 E6:4 G6:8 E6:4 C#6:4";
        seq(mel, "icebell", 0.1, F0).forEach(e => ev.push(e));
        seq(mel, "icebell", 0.1, F0 + 128).forEach(e => ev.push(e));
        seq(mel.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "lead", 0.028, F0 + 128).forEach(e => ev.push(e));
        for (let b = 0; b < 16; b++) {
          const cn = chords[b % 8], r = CH[cn], s0 = F0 + b * 16, root = 26 + ((r[0] - 2 + 12) % 12);
          if (b % 2 === 0) r.forEach(x => ev.push({ s: s0, d: 32, i: "icepad", n: 62 + ((x - 2 + 12) % 12), v: 0.022 }));
          [[0, 6], [6, 4], [10, 6]].forEach(([k, d]) => ev.push({ s: s0 + k, d, i: "reese", n: root + (k === 6 && b % 2 ? 12 : 0), v: 0.16 }));
          [0, 10].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.6 }));
          [4, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.3 }));
          [7, 15].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.06 }));
          if (b % 4 === 3) { ev.push({ s: s0 + 6, d: 1, i: "kick", n: 0, v: 0.45 }); ev.push({ s: s0 + 14, d: 1, i: "snare", n: 0, v: 0.18 }); }
          for (let k = 0; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: k % 4 === 2 ? "hat" : "rim", n: 0, v: k % 4 === 2 ? 0.05 : 0.018 });
          if (b % 4 === 0) { ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.07 }); ev.push({ s: s0, d: 32, i: "wind", n: 0, v: 0.05 }); }
        }
        return ev;
      }
    },
    daiou: { // 七つの海の 大王：ドラムとベースの 超アップテンポ（BPM176）。2小節の まえぶれ → 16小節を ループ
      title: "七つの海の 大王", scene: "大王が かかったとき", step: 60 / 176 / 4, bar: 16, len: 32 + 256, loopFrom: 32, echo: 0.22, build() {
        const ev = [];
        // ① まえぶれ（2小節）：うなる ベースと 風。スネアが つめよって、王冠の 音で 爆発
        ev.push({ s: 0, d: 32, i: "reese", n: 28, v: 0.14 }); ev.push({ s: 0, d: 32, i: "wind", n: 0, v: 0.07 });
        [0, 16].forEach(s => [52, 59, 64].forEach(n => ev.push({ s, d: 3, i: "brass", n, v: 0.07 })));
        [0, 3, 6].forEach(s => ev.push({ s, d: 1, i: "kick", n: 0, v: 0.55 }));
        for (let k = 0; k < 8; k++) ev.push({ s: 16 + k * 2, d: 1, i: "snare", n: 0, v: 0.08 + k * 0.02 });
        for (let k = 0; k < 8; k++) ev.push({ s: 24 + k, d: 1, i: "snare", n: 0, v: 0.18 + k * 0.03 });
        [28, 30].forEach(s => ev.push({ s, d: 1, i: "tom", n: s === 28 ? 50 : 45, v: 0.3 }));
        // ② 本編（16小節）：ここを くりかえす
        const F0 = 32, chords = ["Em", "Em", "C", "B", "Em", "C", "Am", "B", "Em", "Em", "C", "B", "Em", "C", "Am", "B"];
        const melA = "E5:3 G5:3 B5:2 A5:2 G5:2 F#5:2 G5:2 E5:4 B4:4 E5:2 G5:2 B5:4 C6:3 B5:3 A5:2 G5:2 A5:2 B5:4 F#5:8 D#5:4 F#5:4 " +
          "E5:3 G5:3 B5:2 E6:4 D6:4 C6:3 B5:3 A5:2 G5:4 A5:4 B5:3 A5:3 G5:2 F#5:4 A5:4 B5:12 -:4";
        const melB = "E6:2 E6:2 D6:2 E6:2 G6:4 F#6:4 E6:2 D6:2 B5:4 G5:4 B5:4 C6:2 C6:2 B5:2 C6:2 E6:4 D6:4 B5:8 D#6:8 " +
          "E6:3 B5:3 G5:2 E6:4 F#6:4 G6:4 F#6:4 E6:4 D#6:4 E6:4 B5:4 G5:4 B5:4 E6:12 -:4";
        seq(melA, "lead", 0.075, F0).forEach(e => ev.push(e));
        seq(melB, "lead", 0.08, F0 + 128).forEach(e => ev.push(e));
        seq(melA.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "brass", 0.045, F0).forEach(e => ev.push(e));
        seq(melB.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "brass", 0.05, F0 + 128).forEach(e => ev.push(e));
        for (let b = 0; b < 16; b++) {
          const cn = chords[b], r = CH[cn], s0 = F0 + b * 16, root = 28 + ((r[0] - 4 + 12) % 12);
          // うなる ベース（リース）：はねる リズムと オクターブ
          [[0, 3], [3, 3], [6, 2], [8, 3], [11, 3], [14, 2]].forEach(([k, d], j) => ev.push({ s: s0 + k, d, i: "reese", n: root + (j === 2 || j === 5 ? 12 : 0), v: 0.17 }));
          // 和音の スタブ（うらで ズバッ）
          [2, 10].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 1, i: "brass", n: 64 + ((x - 4 + 12) % 12), v: 0.035 })));
          // ドラム（ブレイクビーツ）
          [0, 10].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.62 }));
          if (b % 2) ev.push({ s: s0 + 7, d: 1, i: "kick", n: 0, v: 0.4 });
          [4, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.34 }));
          [7, 9, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.07 }));
          for (let k = 0; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: k % 2 ? "hat" : "rim", n: 0, v: k % 2 ? 0.055 : 0.022 });
          if (b % 4 === 0) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.08 });
          if (b % 8 === 7) { for (let k = 8; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.12 + (k - 8) * 0.03 }); [12, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "tom", n: k === 12 ? 50 : 45, v: 0.28 })); }
        }
        return ev;
      }
    },
    tanken: { // 2026-11-18 たから タブ：冒険に 出る 前の 勇ましい マーチ（オリジナル）。1周 約33秒、5小節めから くりかえす
      title: "たんけんの はじまり", scene: "たから タブ（ガチャを まわす 前）", step: 60 / 116 / 4, bar: 16, bars: 16, loopFrom: 64, echo: 0.16, build() {
        const ev = [];
        seq("-:8 G3:3 G3:1 C4:4 D4:12 -:4 -:8 G3:3 G3:1 D4:4 E4:8 F4:4 G4:4", "brass", 0.07).forEach(e => ev.push(e));
        for (let b = 0; b < 4; b++) { const s0 = b * 16; [36, 43].forEach(n => ev.push({ s: s0, d: 16, i: "strings", n, v: 0.035 })); [0, 8].forEach(k => ev.push({ s: s0 + k, d: 2, i: "timp", n: b % 2 ? 31 : 36, v: 0.18 + b * 0.03 }));
          [0, 3, 4, 8, 11, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.05 + b * 0.02 })); }
        for (let k = 56; k < 64; k++) ev.push({ s: k, d: 1, i: "snare", n: 0, v: 0.08 + (k - 56) * 0.025 });
        const chords = ["C", "C", "F", "C", "Am", "F", "G", "G", "Am", "F", "Dm", "G"];
        const mel = "G4:3 C5:1 D5:4 E5:4 G5:4 F5:3 E5:1 D5:4 C5:8 A4:3 C5:1 F5:4 A5:6 G5:2 E5:3 D5:1 C5:4 G5:8 " +
          "A4:3 C5:1 E5:4 A5:4 G5:4 F5:3 A5:1 C6:4 A5:4 F5:4 G5:3 F5:1 E5:4 D5:4 B4:4 D5:4 G5:4 G5:2 A5:2 B5:4 " +
          "C6:6 B5:2 A5:8 A5:3 G5:1 F5:4 C6:8 D6:3 C6:1 A5:4 F5:4 D5:4 G5:4 B5:4 D6:4 G5:4";
        seq(mel, "brass", 0.075, 64).forEach(e => ev.push(e));
        seq(mel.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "strings", 0.03, 64).forEach(e => ev.push(e));
        for (let b = 0; b < 12; b++) {
          const r = CH[chords[b]], s0 = 64 + b * 16, root = 36 + r[0] - (r[0] > 7 ? 12 : 0), fifth = root + 7, bridge = b >= 8;
          [0, 4, 8, 12].forEach((k, j) => ev.push({ s: s0 + k, d: 3, i: "bass", n: j % 2 ? fifth : root, v: 0.15 }));
          [2, 6, 10, 14].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 2, i: "strings", n: 60 + (x % 12), v: 0.022 })));
          [0, 8].forEach(k => ev.push({ s: s0 + k, d: 2, i: "timp", n: root, v: 0.22 }));
          [0, 3, 4, 6, 8, 11, 12, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: k % 4 ? 0.07 : 0.16 }));
          [0, 8].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.45 }));
          if (b === 0 || b === 8) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.09 });
          if (bridge) r.forEach(x => ev.push({ s: s0, d: 16, i: "strings", n: 48 + (x % 12), v: 0.025 }));
          if (b === 11) { for (let k = 8; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.1 + (k - 8) * 0.025 }); [12, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "tom", n: k === 12 ? 50 : 45, v: 0.3 })); }
        }
        return ev;
      }
    },
    takara: { // 2026-11-18 たからさがし（ガチャ）専用：ワクワク・ドキドキ。1周 約15秒（8小節）、3小節めから くりかえす
      title: "しんでんの たからさがし", scene: "たから（ガチャ）（前の 曲。いまは つかわない）", step: 60 / 132 / 4, bar: 16, bars: 8, loopFrom: 32, echo: 0.14, build() {
        const ev = [];
        seq("D4:2 E4:2 F#4:2 G#4:2 A4:2 C#5:2 D5:2 E5:2 F#5:2 G#5:2 A5:2 C#6:2 D6:4 E6:4", "harp", 0.07).forEach(e => ev.push(e));
        [[0, 50], [16, 52]].forEach(([s, n]) => [n - 12, n - 5, n, n + 4].forEach(x => ev.push({ s, d: 16, i: "strings", n: x, v: 0.03 })));
        for (let b = 0; b < 2; b++) { [0, 3, 8, 11].forEach(k => ev.push({ s: b * 16 + k, d: 1, i: "kick", n: 0, v: k % 8 ? 0.38 : 0.55 })); }
        for (let k = 16; k < 32; k += 1) ev.push({ s: k, d: 1, i: "snare", n: 0, v: 0.03 + (k - 16) * 0.016 });
        for (let k = 0; k < 32; k += 2) ev.push({ s: k, d: 1, i: "timp", n: 38, v: 0.06 + k * 0.006 });
        ev.push({ s: 24, d: 8, i: "brass", n: 57, v: 0.04 }); ev.push({ s: 24, d: 8, i: "brass", n: 61, v: 0.035 });
        const chords = ["D", "Bm", "G", "A", "Em", "A"], mel =
          "D5:2 F#5:2 A5:4 F#5:2 A5:2 D6:4 C#6:4 B5:2 A5:2 F#5:4 B5:4 G5:2 B5:2 D6:4 B5:2 D6:2 G6:4 F#6:4 E6:4 C#6:4 A5:4 " +
          "E5:2 G5:2 B5:2 E6:2 D6:2 B5:2 G5:2 B5:2 A5:2 C#6:2 E6:2 A6:2 G6:4 E6:4";
        seq(mel, "lead", 0.075, 32).forEach(e => ev.push(e));
        seq(mel.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "flute", 0.05, 32).forEach(e => ev.push(e));
        for (let b = 0; b < 6; b++) {
          const r = CH[chords[b]], s0 = 32 + b * 16, root = 38 + ((r[0] - 2 + 12) % 12) - (r[0] > 7 ? 12 : 0), build = b >= 4;
          for (let j = 0; j < 16; j += 2) ev.push({ s: s0 + j, d: 2, i: "bass", n: root + (j % 4 === 2 ? 12 : 0), v: 0.16 });
          for (let j = 0; j < 16; j++) ev.push({ s: s0 + j, d: 1, i: "pizz", n: 62 + ((r[j % 3] - 2 + 12) % 12) + (j % 8 >= 4 ? 12 : 0), v: 0.045 });
          r.forEach(x => ev.push({ s: s0, d: 16, i: "strings", n: 62 + ((x - 2 + 12) % 12), v: 0.025 }));
          [0, 3, 8, 11].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: k % 8 ? 0.4 : 0.58 }));
          [4, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.24 }));
          for (let j = 0; j < 16; j += 2) ev.push({ s: s0 + j, d: 1, i: "hat", n: j % 4 === 2 ? 1 : 0, v: 0.045 });
          for (let j = 1; j < 16; j += 2) ev.push({ s: s0 + j, d: 1, i: "shaker", n: 0, v: 0.025 });
          if (b === 0) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.1 });
          if (build) {
            [0, 4, 8, 12].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 2, i: "brass", n: 62 + ((x - 2 + 12) % 12), v: 0.04 })));
            if (b === 5) { for (let k = 0; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.08 + k * 0.016 }); [8, 10, 12, 14].forEach((k, i) => ev.push({ s: s0 + k, d: 1, i: "tom", n: 52 - i * 3, v: 0.32 })); ev.push({ s: s0, d: 16, i: "timp", n: 45, v: 0.25 }); }
          }
        }
        return ev;
      }
    },
    iseki: { // 2026-11-18 ガチャ曲の こうほA：いせきの おいかけっこ（ニ短調・ギャロップ）。1周 約17秒（10小節）、3小節めから くりかえす
      title: "いせきの おいかけっこ", scene: "たから（ガチャ）を まわしたとき（こうほA）", step: 60 / 140 / 4, bar: 16, bars: 10, loopFrom: 32, echo: 0.14, build() {
        const ev = [], gal = (s0, n, v, i = "bass") => [0, 4, 8, 12].forEach(k => [[0, 2], [2, 1], [3, 1]].forEach(([o, d]) => ev.push({ s: s0 + k + o, d, i, n, v })));
        // 1〜2小節め：いせきの 入り口。ひくい 弦が「タッタカ タッタカ」と かけだし、角笛が よぶ
        for (let b = 0; b < 2; b++) { gal(b * 16, 38, 0.12 + b * 0.03); ev.push({ s: b * 16, d: 16, i: "strings", n: 50, v: 0.03 }); ev.push({ s: b * 16, d: 16, i: "strings", n: 57, v: 0.025 }); [0, 8].forEach(k => ev.push({ s: b * 16 + k, d: 2, i: "timp", n: 38, v: 0.2 + b * 0.05 })); }
        seq("-:8 A3:2 A3:2 D4:4 -:4 F4:2 E4:2 D4:4 A3:4", "brass", 0.07).forEach(e => ev.push(e));
        for (let k = 16; k < 32; k++) ev.push({ s: k, d: 1, i: "snare", n: 0, v: 0.04 + (k - 16) * 0.017 });
        [24, 26, 28, 30].forEach((k, i) => ev.push({ s: k, d: 1, i: "tom", n: 50 - i * 3, v: 0.3 }));
        // 3〜10小節め：にげろ！ 勇ましい おいかけっこの テーマ（Dm → B♭ → C → A ／ Dm → B♭ → Gm → A）
        const chords = ["Dm", "Bb", "C", "A", "Dm", "Bb", "Gm", "A"], mel =
          "D5:3 D5:1 F5:4 A5:6 G5:2 F5:3 E5:1 D5:4 Bb4:8 C5:3 E5:1 G5:4 C6:6 Bb5:2 A5:4 G5:2 F5:2 E5:4 C#5:4 " +
          "D5:3 F5:1 A5:4 D6:6 C6:2 Bb5:3 A5:1 G5:4 F5:4 D5:4 G5:3 Bb5:1 D6:4 C6:2 Bb5:2 A5:2 G5:2 A5:8 E5:4 C#6:4";
        seq(mel, "brass", 0.075, 32).forEach(e => ev.push(e));
        seq(mel, "lead", 0.035, 32).forEach(e => ev.push(e));
        seq(mel.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "strings", 0.03, 32).forEach(e => ev.push(e));
        for (let b = 0; b < 8; b++) {
          const r = CH[chords[b]], s0 = 32 + b * 16, o = (r[0] - 2 + 12) % 12, root = 38 + o - (o > 6 ? 12 : 0), late = b >= 4;
          gal(s0, root, 0.15);
          r.forEach(x => ev.push({ s: s0, d: 16, i: "strings", n: 62 + ((x - 2 + 12) % 12), v: 0.024 }));
          [0, 8].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.55 }));
          [4, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.22 }));
          [0, 4, 8, 12].forEach(k => [2, 3].forEach(j => ev.push({ s: s0 + k + j, d: 1, i: "hat", n: 0, v: 0.04 })));   // ギャロップの きざみ
          ev.push({ s: s0, d: 2, i: "timp", n: root + 12 > 50 ? root : root + 12, v: 0.22 });
          if (b === 0 || b === 4) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.1 });
          if (late) [0, 6, 12].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 2, i: "brass", n: 50 + ((x - 2 + 12) % 12), v: 0.035 })));   // 後半：ブラスの「ジャン・ジャン」
          if (b === 7) { for (let k = 0; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.08 + k * 0.016 }); [8, 10, 12, 14].forEach((k, i) => ev.push({ s: s0 + k, d: 1, i: "tom", n: 52 - i * 3, v: 0.32 })); }
        }
        return ev;
      }
    },
    chizu: { // 2026-11-18 ガチャ曲の こうほB：たからの 地図を ひらけ（ハ長調・勇ましい マーチ）。「たんけんの はじまり」の 角笛の 形を うけつぐ。1周 約19秒（10小節）、3小節めから くりかえす
      title: "たからの 地図を ひらけ", scene: "たから（ガチャ）を まわしたとき（こうほB）", step: 60 / 128 / 4, bar: 16, bars: 10, loopFrom: 32, echo: 0.16, build() {
        const ev = [];
        // 1〜2小節め：地図を ひろげる。ティンパニの ロールが ふくらみ、「たんけんの はじまり」と 同じ 角笛（ソ・ソ・ド・レ）が 高く ひびく
        for (let k = 0; k < 32; k++) ev.push({ s: k, d: 1, i: "timp", n: 43, v: 0.05 + k * 0.007 });
        seq("G4:3 G4:1 C5:4 D5:4 E5:4 E5:3 E5:1 G5:4 C6:8", "brass", 0.075).forEach(e => ev.push(e));
        [[0, "C"], [16, "G"]].forEach(([s, c]) => CH[c].forEach(x => ev.push({ s, d: 16, i: "strings", n: 48 + x, v: 0.03 })));
        seq("C5:1 E5:1 G5:1 C6:1 E6:1 G6:1 C7:2", "harp", 0.05, 24).forEach(e => ev.push(e));
        for (let k = 24; k < 32; k++) ev.push({ s: k, d: 1, i: "snare", n: 0, v: 0.08 + (k - 24) * 0.025 });
        // 3〜10小節め：勇ましい テーマ（C → Am → F → G ／ C → Em → F → G）。「ターン・タ」と はねる 行進の リズム
        const chords = ["C", "Am", "F", "G", "C", "Em", "F", "G"], mel =
          "E5:3 G5:1 C6:4 B5:2 A5:2 G5:4 A5:3 C6:1 E6:4 D6:4 C6:4 C6:3 A5:1 F5:4 A5:2 C6:2 F6:4 E6:4 D6:4 B5:4 G5:4 " +
          "E5:3 G5:1 C6:4 E6:6 D6:2 B5:3 G5:1 E5:4 G5:4 B5:4 A5:3 C6:1 F6:4 E6:2 D6:2 C6:4 D6:6 C6:2 B5:4 G5:4";
        seq(mel, "brass", 0.075, 32).forEach(e => ev.push(e));
        seq(mel.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "strings", 0.03, 32).forEach(e => ev.push(e));
        for (let b = 0; b < 8; b++) {
          const r = CH[chords[b]], s0 = 32 + b * 16, root = 36 + r[0] - (r[0] > 7 ? 12 : 0), late = b >= 4;
          [0, 4, 8, 12].forEach((k, j) => ev.push({ s: s0 + k, d: 3, i: "bass", n: j % 2 ? root + 7 : root, v: 0.15 }));
          [2, 6, 10, 14].forEach(k => r.forEach(x => ev.push({ s: s0 + k, d: 1, i: "pizz", n: 60 + (x % 12), v: 0.04 })));
          [0, 8].forEach(k => ev.push({ s: s0 + k, d: 2, i: "timp", n: root, v: 0.22 }));
          [0, 3, 4, 6, 8, 11, 12, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: k % 4 ? 0.07 : 0.17 }));
          [0, 8].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.5 }));
          for (let j = 0; j < 16; j += 2) ev.push({ s: s0 + j, d: 1, i: "hat", n: j % 4 === 2 ? 1 : 0, v: 0.035 });
          if (b === 0 || b === 4) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.1 });
          if (late) for (let j = 0; j < 16; j += 2) ev.push({ s: s0 + j, d: 2, i: "harp", n: 72 + (r[(j / 2) % 3] % 12) + (j >= 8 ? 12 : 0), v: 0.035 });   // 後半：ハープが きらきら
          if (b === 7) { for (let k = 8; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: "snare", n: 0, v: 0.1 + (k - 8) * 0.025 }); [12, 14].forEach(k => ev.push({ s: s0 + k, d: 1, i: "tom", n: k === 12 ? 50 : 45, v: 0.3 })); }
        }
        return ev;
      }
    },
    hikariuo: { // 2026-11-18 ガチャ曲の こうほC：やみを すすむ ひかりの さかな。ニ長調に リディアの ひびき（ソ♯）。こわさより 興味が 先に 立つ。1周 約20秒（10小節）、3小節めから くりかえす
      title: "やみを すすむ ひかりの さかな", scene: "たから（ガチャ）を まわしたとき（11/18 この曲に 決定）", step: 60 / 120 / 4, bar: 16, bars: 10, loopFrom: 32, echo: 0.34, build() {
        const ev = [];
        [38, 45].forEach(n => ev.push({ s: 0, d: 32, i: "deeppad", n, v: 0.05 }));
        ev.push({ s: 0, d: 32, i: "softbass", n: 26, v: 0.1 });
        [0, 12].forEach(s => ev.push({ s, d: 1, i: "ping", n: 86, v: 0.03 }));
        seq("-:8 A5:2 -:2 D6:2 -:2 E6:2 G#6:2 A6:4 B6:2 C#7:2 D7:4 -:4", "icebell", 0.045).forEach(e => ev.push(e));
        for (let k = 16; k < 32; k += 2) ev.push({ s: k, d: 1, i: "shaker", n: 0, v: 0.012 + (k - 16) * 0.002 });
        for (let k = 24; k < 32; k++) ev.push({ s: k, d: 1, i: "dharp", n: [62, 64, 66, 68, 69, 71, 73, 74][k - 24], v: 0.05 });
        const C = [[38, 50, 54, 57], [40, 52, 56, 59], [35, 47, 50, 54], [33, 45, 49, 52], [38, 50, 54, 57], [40, 52, 56, 59], [31, 43, 47, 50], [33, 45, 49, 52]], mel =
          "A4:2 D5:2 E5:2 F#5:4 A5:2 G#5:2 A5:2 B5:4 G#5:2 E5:2 F#5:2 G#5:2 B5:4 D6:6 C#6:2 B5:4 F#5:4 E5:2 F#5:2 A5:2 C#6:2 E6:8 " +
          "F#6:4 E6:2 D6:2 A5:4 F#5:4 G#5:2 B5:2 E6:4 D6:2 B5:2 G#5:4 B5:2 D6:2 G6:6 F#6:2 E6:4 C#6:2 E6:2 A6:8 -:4";
        seq(mel, "icebell", 0.08, 32).forEach(e => ev.push(e));
        seq(mel.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "flute", 0.055, 32).forEach(e => ev.push(e));
        for (let b = 0; b < 8; b++) {
          const c = C[b], s0 = 32 + b * 16, late = b >= 4;
          for (let j = 0; j < 16; j += 2) ev.push({ s: s0 + j, d: 2, i: "softbass", n: c[0] + (j % 8 === 6 ? 12 : 0), v: 0.17 });
          ev.push({ s: s0, d: 16, i: "deeppad", n: c[0], v: 0.04 });
          c.slice(1).forEach(n => ev.push({ s: s0, d: 16, i: "strings", n: n + 12, v: 0.02 }));
          [0, 1, 2, 3, 2, 1, 2, 3].forEach((k, j) => ev.push({ s: s0 + j * 2, d: 2, i: "dharp", n: c[k] + 24, v: j ? 0.04 : 0.055 }));
          [0, 10].forEach(k => ev.push({ s: s0 + k, d: 1, i: "kick", n: 0, v: 0.42 }));
          [4, 12].forEach(k => ev.push({ s: s0 + k, d: 1, i: "rim", n: 0, v: 0.08 }));
          for (let j = 1; j < 16; j += 2) ev.push({ s: s0 + j, d: 1, i: "shaker", n: 0, v: 0.022 });
          if (b % 2 === 1) ev.push({ s: s0 + 8, d: 1, i: "ping", n: 86, v: 0.022 });
          if (late) { ev.push({ s: s0, d: 2, i: "timp", n: c[0] + 12, v: 0.14 }); ev.push({ s: s0 + 8, d: 1, i: "snare", n: 0, v: 0.08 }); }
          if (b === 4) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.06 });
          if (b === 7) for (let k = 8; k < 16; k++) ev.push({ s: s0 + k, d: 1, i: "dharp", n: [74, 76, 78, 80, 81, 83, 85, 86][k - 8], v: 0.05 });
        }
        return ev;
      }
    },
    boss: { // ★4・★5ヒット：ボス戦の 速い 曲 4/4（16分）
      title: "おおものが かかった！", scene: "★4が かかったとき", step: 60 / 168 / 4, bar: 16, bars: 16, echo: 0.15, build() {
        const chords = ["Em", "C", "D", "B", "Em", "C", ["Am", "B"], "B"];
        const melA = "B4:3 E5:3 G5:2 F#5:2 E5:2 B4:4 C5:3 E5:3 G5:2 A5:4 G5:4 F#5:3 A5:3 D6:2 C6:4 A5:4 B5:8 A5:2 G5:2 F#5:2 D#5:2 " +
          "E5:3 G5:3 B5:2 A5:2 G5:2 E5:4 E6:6 D6:2 C6:4 B5:4 A5:4 C6:4 B5:4 D#6:4 B5:12 -:4";
        const melB = "E5:2 E5:1 G5:3 B5:2 A5:2 G5:2 F#5:2 E5:2 G5:3 C6:3 E6:2 D6:4 C6:4 D6:3 F#6:3 A6:2 F#6:4 D6:4 D#6:8 F#6:4 B5:4 " +
          "G6:3 F#6:3 E6:2 D6:2 C6:2 B5:4 C6:6 E6:2 G6:4 E6:4 C6:4 E6:4 D#6:4 F#6:4 E6:12 -:4";
        let ev = seq(melA, "lead", 0.085).concat(seq(melB, "lead", 0.085, 128));
        ev = ev.concat(seq(melA.replace(/(\D)(\d)(?=:)/g, (m, a, o) => a + (o - 1)), "brass", 0.05)); // 1オクターブ下で 重ねる（1回目）
        for (let b = 0; b < 16; b++) {
          const cn = chords[b % 8], parts = Array.isArray(cn) ? cn : [cn], s0 = b * 16;
          parts.forEach((p, k) => {
            const r = CH[p], w = 16 / parts.length, root = 40 + ((r[0] - 4 + 12) % 12);
            const pat = [0, 0, 12, 0, 0, 12, 0, 0, 12, 0, 0, 12, 0, 12, 0, 12];
            for (let j = 0; j < w; j++) ev.push({ s: s0 + k * w + j, d: 1, i: "bass", n: root + pat[j], v: 0.17 });
            [0, 3, 10].forEach(j => { if (j < w) r.forEach(x => ev.push({ s: s0 + k * w + j, d: 2, i: "brass", n: 59 + ((x - 11 + 24) % 12), v: 0.04 })); });
          });
          [0, 6, 8, 11].forEach(j => ev.push({ s: s0 + j, d: 1, i: "kick", n: 0, v: 0.6 }));
          [4, 12].forEach(j => ev.push({ s: s0 + j, d: 1, i: "snare", n: 0, v: 0.26 }));
          for (let j = 0; j < 16; j += 2) ev.push({ s: s0 + j, d: 1, i: "hat", n: j % 4 === 2 ? 1 : 0, v: 0.05 });
          if (b % 4 === 0) ev.push({ s: s0, d: 1, i: "crash", n: 0, v: 0.1 });
          if (b % 8 === 7) [52, 52, 50, 50, 47, 47, 45, 43].forEach((tn, k) => ev.push({ s: s0 + 8 + k, d: 1, i: "tom", n: tn, v: 0.38 }));
          if (b % 2 === 0) ev.push({ s: s0, d: 1, i: "timp", n: 40, v: 0.3 });
        }
        return ev;
      }
    }
  };

  /* ---------- 再生 ---------- */
  function makeBus(c, echoAmt) {
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(c.destination);
    const master = c.createGain(); master.gain.value = 0.7; master.connect(comp);
    const dl = c.createDelay(1), fb = c.createGain(), wet = c.createGain(), lp = c.createBiquadFilter();
    dl.delayTime.value = 0.21; fb.gain.value = 0.32; wet.gain.value = echoAmt; lp.type = "lowpass"; lp.frequency.value = 2600;
    const send = c.createGain(); send.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(master);
    const dry = c.createGain(); dry.connect(master); dry.connect(send);
    return { input: dry, master };
  }
  function scheduleOnce(c, out, song, ev, t0, from, to) {
    ev.forEach(e => { if (e.s >= from && e.s < to) INST[e.i](c, out, e.n, t0 + e.s * song.step, e.d * song.step, e.v); });
  }
  // オフライン描画用（WAV書き出し）
  G.UmiBGMRoom = {
    SONGS, INST,
    render(c, id, loops = 1) { const song = SONGS[id], ev = song.build(), bus = makeBus(c, song.echo), L = song.len || song.bar * song.bars, lf = song.loopFrom || 0; let t = 0.05; for (let k = 0; k < loops; k++) { const from = k ? lf : 0; scheduleOnce(c, bus.input, song, ev, t - from * song.step, from, L); t += (L - from) * song.step; } return t; },
    // その場で ループ再生（先読み スケジューラー）
    player(c) {
      let cur = null, timer = null, bus = null;
      return {
        play(id) {
          this.stop(); const song = SONGS[id], ev = song.build(), L = song.len || song.bar * song.bars, lf = song.loopFrom || 0; bus = makeBus(c, song.echo);
          bus.master.gain.setValueAtTime(0.0001, c.currentTime); bus.master.gain.exponentialRampToValueAtTime(0.7, c.currentTime + 0.4);
          const t0 = c.currentTime + 0.1; let done = 0; cur = { id, song, ev, L, t0, bus };
          timer = setInterval(() => { const ahead = (c.currentTime + 0.25 - t0) / song.step; while (done < ahead) { const s = done < L ? done : lf + (done - L) % (L - lf), chunk = Math.min(L - s, 8); scheduleOnce(c, bus.input, song, ev, t0 + (done - s) * song.step, s, s + chunk); done += chunk; } }, 50);
        },
        stop() { if (timer) clearInterval(timer); timer = null; if (bus) { const b = bus; b.master.gain.cancelScheduledValues(c.currentTime); b.master.gain.setValueAtTime(b.master.gain.value, c.currentTime); b.master.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.4); setTimeout(() => { try { b.master.disconnect(); } catch (e) {} }, 600); } bus = null; cur = null; },
        get playing() { return cur && cur.id; }
      };
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
  const HALL_INFO = {
    minato: { notes: "村の 朝のような ゆったりした 曲。フルートの メロディに、はじく 弦と ハープ。後半は ハープの 分散和音が 重なって、少しずつ 明るくなります。", tags: ["6/8拍子", "ゆったり", "ヘ長調", "約27秒で 1周"] },
    asase: { notes: "浅い海や 川で 冒険を はじめる、のどかで 明るい 曲。フルートの メロディに、はねる ベースと 軽い ドラム。後半は ハープが 重なります。", tags: ["4/4拍子", "BPM116", "ト長調", "約33秒で 1周"] },
    shinkai: { notes: "光の とどかない 深海に、ずっしり 沈んでいく 曲。低い チェロが ゆっくり 下がっていき、くぐもった 和音と 心臓のような 低い音、遠くの ソナーの 音が ひびきます。", tags: ["4/4拍子", "BPM66", "イ・フリギア（暗い 旋法）", "約29秒で 1周"] },
    rare3: { notes: "★3が かかった時の「おっ！」の 曲。ボス戦より 一段 かるい 緊張感で、はじく 弦の きざみと 8ビートの ドラムに ブラスの メロディ。", tags: ["4/4拍子", "BPM140", "イ短調", "約27秒で 1周"] },
    nushi: { notes: "★5（でんせつ）が かかった時の 曲。重く 厳かな パイプオルガンで ゆっくり 始まり、高い 和音が 鳴った 瞬間に ティンパニが 加速して、一気に 速い テンポで 攻めたてて きます。2周目からは 速い 部分だけを くりかえします。", tags: ["前半 BPM70 → 後半 BPM175", "ハ短調", "前半 約10秒＋後半 約11秒"] },
    kitanoumi: { notes: "雪山へ 向かうような、少し 勇ましい 曲。ブラスの 主旋律に、8分音符で 走る ベースと ドラム。8小節ごとに タムの 決めで 盛りあがります。", tags: ["4/4拍子", "BPM128", "ニ短調", "約30秒で 1周"] },
    boss: { notes: "★4が かかった時の ボス戦の 曲。16分音符で きざむ ベース、シンコペーションの ブラス、ティンパニ。2周目は メロディが 1段 高く なります。", tags: ["4/4拍子", "BPM168", "ホ短調", "約23秒で 1周"] }
  };
  HALL_INFO.hiru = { notes: "島の 町の 曲。タイトル画面の「漁港の朝」と 同じ メロディを、明るい 太陽の 下で きいたら どうなるかな、と 考えて 作った 昼の アレンジ。テンポは 朝の 1.5ばい、高さは 1音 上。ウクレレが「ズン・チャッ」と はずみ、2周めは スチールドラムが うたいます。まん中には、午後に なにを しようかな、と わくわくする 新しい メロディが 入っています。", tags: ["6/8拍子", "BPM104", "ト長調", "約46秒で 1周"] };
  HALL_INFO.sango = { notes: "サンゴ礁の 曲。南の 島の かぜを イメージして、沖縄の 琉球音階（ド・ミ・ファ・ソ・シ）で メロディを 作りました。スチールドラムの メロディに、裏拍で ちゃっ ちゃっと 鳴る ウクレレ、ボンゴと シェイカー。後半は ハープの 分散和音が 重なります。", tags: ["4/4拍子", "BPM108", "ハ長調・琉球音階", "約36秒で 1周"] };
  HALL_INFO.seseragi = { notes: "川と森の 曲。渓流の すずしい 空気と、さらさら 流れる 水の 音。明るい 五つの 音（レ・ミ・ファ#・ラ・シ）だけで 作った フルートの メロディに、琴のような はじく 音の 分散和音。ときどき 水の しずくが ぽちゃん、遠くで 小鳥が 鳴きます。ドラムは 入れず、ゆったり 落ちつける 曲に しました。", tags: ["4/4拍子", "BPM84", "ニ長調・五音音階", "約46秒で 1周"] };
  HALL_INFO.daiou = { notes: "七つの海の 大王が かかった時の 曲。うなる ベースと 風の 音から はじまり、王冠の ような ブラスの 和音。スネアが だんだん 速く つめよって、タムの「ドドン」で 本編へ。本編は BPM176の ドラムンベース。はねる ブレイクビーツと うなる リースベースの 上で、ミのマイナーの 勇ましい「王の テーマ」が 鳴る。後半は 一段 高く、たたみかけるように 攻める。", tags: ["ドラムンベース", "BPM176", "ホ短調", "はじまり 約3秒＋本編 約22秒"] };
  HALL_INFO.gokkan = { notes: "北の海の 曲。「寒い 地に 来てしまった。もう もどれない」。はじまりは ふぶきの 音と 氷の ベルだけ。スネアが つめよって、ドラムンベースの 速い ビートに なだれこみます。うなる 低い ベース（リース・ベース）と、すきとおった 氷の ベルの メロディ。2周目からは 本編だけを くりかえし、後半は メロディが 重なって 厚く なります。", tags: ["ドラムンベース", "BPM172", "ニ短調", "はじまり 約6秒＋本編 約22秒"] };
  HALL_INFO.hikari = { notes: "ふしぎな海の 曲。希望に みちた ふしぎな 海を イメージして、ニ長調に リディアの ひびき（ソ♯）を まぜました。ハープの 分散和音が まっすぐ 上へ のぼり、ときどき 氷の ベルが きらっと 光ります。後半は ベルと ハープが 同じ メロディを なぞります。たいこは 入れていません。", tags: ["4/4拍子", "BPM72", "ニ長調・リディアの ひびき", "約53秒で 1周"] };
  HALL_INFO.fushigi = { notes: "ふしぎな海の もう1曲。くちた しんでんが しずむ 深い 海を イメージして、ニ短調に ナポリの 和音（ミ♭）を まぜた ふしぎな ひびき。ハープが のぼって 少し おりる 形を くりかえし、遠くで しんでんの 鐘のような 音が 鳴ります。後半は 高い ところで オルゴールのような メロディ。ゲームでは いまは つかわず、これからの 冥王（めいおう）などの ために とってあります。", tags: ["4/4拍子", "BPM58", "ニ短調・ナポリの 和音", "約66秒で 1周"] };
  HALL_INFO.tanken = { notes: "たから タブを ひらいた ときの 曲。これから なぞの しんでんへ ふなでする、という 冒険の 前の マーチ。はじめは 遠くで 角笛が よぶように ブラスが 鳴り、ひくい 弦と ティンパニ、小さな 行進の スネア。スネアが つめよって、シンバルと いっしょに 勇ましい ブラスの テーマ（「ターン・タ」と はねる 行進の リズム）。後半は マイナーに かわって なぞの 遺跡に せまり、タムで また テーマへ もどります。メロディは オリジナルです。", tags: ["4/4拍子・マーチ", "BPM116", "ハ長調", "約33秒で 1周"] };
  HALL_INFO.takara = { notes: "たから（ガチャ）を まわした ときだけ 流れる 専用の 曲。つりの 曲は 止まります。はじめの 2小節は、ハープが ふしぎな ひびき（リディア）で のぼり、心臓の ような キックと ティンパニ、スネアが つめよる「ドキドキ」。3小節めで シンバルと いっしょに 明るい「ワクワク」の テーマ（レ→シのマイナー→ソ→ラ）。7・8小節めは ブラスの きざみと スネアが つめより、タムで 頂上へ。1周 約15秒で、演出が 長い ときは 3小節めから くりかえします。箱を あけた しゅんかんに 曲は 止まり、箱の いろごとの ファンファーレ（こうかおん）に かわります。", tags: ["4/4拍子", "BPM132", "ニ長調", "約15秒で 1周"] };
  HALL_INFO.iseki = { notes: "ガチャ曲の こうほA。いせきの 中で 大きな 岩に おいかけられる ような、ドキドキの おいかけっこ。はじめの 2小節は、ひくい 弦が「タッタカ タッタカ」と 馬の ように かけだし、角笛が よびかけます。タムの「ドン・ドン・ドン・ドン」で テーマへ。テーマは レのマイナー（ニ短調）の 勇ましい ブラス。ずっと ギャロップの リズムで 走りつづけ、後半は ブラスの「ジャン・ジャン」が 加わって、最後は スネアと タムで 頂上へ。いまの 曲より 少し 速く、少し あやしい ふんいきです。", tags: ["4/4拍子・ギャロップ", "BPM140", "ニ短調", "約17秒で 1周"] };
  HALL_INFO.chizu = { notes: "ガチャ曲の こうほB。「たんけんの はじまり」の つづきの お話として 作りました。はじめは ティンパニの ロールが ふくらむ 中、たんけんの はじまりと 同じ 角笛の 形（ソ・ソ・ド・レ）が 一段 高く 鳴り、ハープが きらっと 上がります。テーマは ハ長調の まっすぐな ヒーローの マーチで、「ターン・タ」と はねる 行進の リズムも たんけんの はじまりと おそろい。後半は ハープの きらきらが 重なり、タムで テーマへ もどります。明るく 堂々とした ほうです。", tags: ["4/4拍子・マーチ", "BPM128", "ハ長調", "約19秒で 1周"] };
  HALL_INFO.hikariuo = { notes: "ガチャ曲の こうほC。まっくらな 深海を、光る 魚が こわがらずに どんどん すすんでいく 曲。この 魚にとって 暗さは こわさではなく、まだ 知らない ものへの 興味。はじめの 2小節は、ひくい やみの 音と 遠くの ソナーだけ。そこに 氷の ベルが ひとつずつ ともって、一すじの 光が すいっと のぼります。テーマは、光の 魚（氷の ベルと フルート）が 自由気ままに はねる メロディ。下では 8分音符の ベースが「まえへ まえへ」と すすみ、ハープが 光の つぶの ように きらめきます。ニ長調に まぜた ソ♯（リディア）が「こわい」ではなく「ふしぎ」の ひびき。後半は ティンパニが 加わって もっと 深く、最後は ハープが かけのぼって、見たことの ない ふしぎに たどりつきます。", tags: ["4/4拍子", "BPM120", "ニ長調・リディアの ひびき", "約20秒で 1周"] };

let running = null;
/* 2026-12-17 まちの 曲「漁港の昼」。楽譜から その場で 作ると 重い 曲なので、焼いて ある 音（machi-bgm.js。まちを ひらいた ときだけ よみこむ）を くりかえし ならす だけに する。
   iPhoneは 指で さわった しゅんかんに 作った 音しか ならせないので、「まち」を おした ときに 先に 音の 入れものを 作って おく */
let warmAC = null, tuneBuf = null, tuneLoad = null;
function warmUp() { try { if (!warmAC || warmAC.state === "closed") warmAC = new (window.AudioContext || window.webkitAudioContext)(); if (warmAC.state !== "running") warmAC.resume(); } catch (e) { warmAC = null; } }
function loadTune(ac) {   // いちど 音に もどした 曲は、つぎに まちを ひらいた ときも つかう
  return tuneLoad = tuneLoad || new Promise((ok, ng) => { if (window.UmiMachiBgm) return ok(); const sc = document.createElement("script"); sc.src = "machi-bgm.js?v=20261217a"; sc.onload = ok; sc.onerror = ng; document.head.appendChild(sc); })
    .then(() => { const s = atob(window.UmiMachiBgm.mp3), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Promise((ok, ng) => ac.decodeAudioData(u.buffer, ok, ng)); })
    .then(b => { tuneBuf = b; window.UmiMachiBgm.mp3 = ""; }).catch(e => { tuneLoad = null; throw e; }); }
document.addEventListener("visibilitychange", () => { if (!document.hidden && running) try { BGM.pause(true); } catch (e) {} });   // ほかの アプリから もどった とき、まちの 中で つりの 曲が 鳴りださない ように
function loadThree() { return new Promise((res, rej) => { if (window.THREE) return res(); const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"; sc.onload = () => res(); sc.onerror = rej; document.head.appendChild(sc); }); }
function getPlayers() { try { const P = players, c = cur; if (!P || !c || !P[c]) return null; const me0 = P[c]; let residents = []; try { residents = Object.keys(SJ).filter(k => me0.sj && me0.sj[k] && me0.sj[k].pg >= SJ[k].pages.length && me0.hats && me0.hats[SJ[k].hat]).map(k => ({ key: k, name: SJ[k].name })); } catch (e) {}
    let locals = []; try { const bk = book(); locals = Object.keys(LOCALS).filter(k => r4At(k, bk)).map(k => ({ key: k, name: LOCALS[k], rumors: Object.keys(RUMORS).filter(id => byId(id).spot === k).map(id => RUMORS[id].txt) })); } catch (e) {}
    let bottle = false; try { bottle = !!sjNext(me0); } catch (e) {}
    return { pid: c, residents, locals, bottle, me: { av: P[c].av, hat: P[c].hat, name: P[c].name }, others: Object.entries(P).filter(([k]) => k !== c).map(([, p]) => ({ av: p.av, hat: p.hat, name: p.name })) }; } catch (e) { return null; } }
let pill = null;
function showPill(at, tabs) { hidePill(); pill = document.createElement("button"); pill.dataset.tabs = (tabs || []).join(","); pill.type = "button"; pill.className = "twnpill"; pill.textContent = "まちに もどる"; pill.onclick = () => { hidePill(); openTown({ at }); }; document.body.appendChild(pill); }
function hidePill() { if (pill) { pill.remove(); pill = null; } }
new MutationObserver(() => { const t = document.body.dataset.tab; if (pill && !pill.dataset.tabs.split(",").includes(t)) hidePill(); }).observe(document.body, { attributes: true, attributeFilter: ["data-tab"] });
// おくりものや 日記の まどが 出て いる あいだは、もどる ボタンを かくす（ボタンが かさならないように）
setInterval(() => { if (!pill) return; const busy = ["gift", "modal"].some(id => { const e = document.getElementById(id); return e && !e.hidden; }); pill.style.visibility = busy ? "hidden" : ""; }, 300);
/* 2026-12-16 ベーリング海の 港（試験版だけ・ためし）。港の 町は bering.js に わけて、船に のった ときだけ よみこむ（島の 町は 重く しない） */
const SHIP_OK = typeof portGo === "function";   // 2026-12-18 ベーリング海の 船は 試験版だけ（港の しくみが index.html に ある ときだけ 船を 出す。家族版も おなじ town.js を つかう）
let portNow = null;   // いま いる 港（null＝島の 町）
function loadPort(k) { if (window.UmiPorts && window.UmiPorts[k]) return Promise.resolve(); return new Promise((ok, ng) => { const sc = document.createElement("script"); sc.src = (/^yashiki/.test(k) ? "yashiki" : k) + ".js?v=" + (/^yashiki/.test(k) ? "20261221a" : "20261216d"); sc.onload = ok; sc.onerror = ng; document.head.appendChild(sc); }); }
function loadGlobe() { if (window.UmiGlobe) return Promise.resolve(); return new Promise((ok, ng) => { const sc = document.createElement("script"); sc.src = "globe.js?v=20261216b"; sc.onload = ok; sc.onerror = ng; document.head.appendChild(sc); }); }
const wait = ms => new Promise(r => setTimeout(r, ms));
function sail(to, start) {   // 船の 旅：地球儀（globe.js）の 上を 船が すすみ、ついた 海が 光る。つぎの 町は、船が ついて 地球儀が 止まってから 作る（動きが かたまって 見えない ように）
  const home = !to, ov = document.createElement("div"); ov.className = "twnsail cray-host"; ov.setAttribute("role", "status");
  ov.innerHTML = '<canvas aria-hidden="true"></canvas><b>' + (home ? "ふしぎな 島へ かえろう" : "ベーリング海へ しゅっぱつ！") + '</b><small>' + (home ? "おかえりの 船の 旅" : "ふしぎな 島から、北の はての 海へ") + '</small>';
  document.body.appendChild(ov);
  const b = ov.querySelector("b"), small = ov.querySelector("small"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const trip = loadGlobe().then(() => window.UmiGlobe.play(ov.querySelector("canvas"), home, still), () => wait(1200));   // 地球儀が よみこめなくても、船は 出す
  const port = to ? loadPort(to) : null; if (port) port.catch(() => {});
  let up = false, t1 = 0, quick = false; const end = () => { if (up) return; up = true; setTimeout(() => { ov.classList.add("bye"); setTimeout(() => ov.remove(), 600); }, Math.max(0, t1 + (home ? 500 : quick ? 1200 : 3000) - performance.now())); };
  trip.then(sk => { quick = !!sk; t1 = performance.now(); if (!home) { b.textContent = "ここが ベーリング海"; small.textContent = "日本の ずっと 北東。ロシアと アラスカの あいだに ある 海だよ"; } return Promise.all([port, wait(160)]); })
    .then(() => { portNow = to || null; try { portGo(to); } catch (e) { console.error(e); } return openTown({ at: start, port: portNow, onReady: end }); }).then(() => { if (!running) end(); })
    .catch(() => { portNow = null; try { if (spot === "bering") portGo(null); } catch (e) {} b.textContent = "船が 出せなかったよ"; small.textContent = "電波の いい ところで もう いちど ためしてね"; setTimeout(() => ov.remove(), 3200); }); }
/* 2026-12-18 クラゲの おばけやしき：まちの おやしきの 戸を あけると、中の 第1層（yashiki.js）へ。中は 港と おなじ しくみで 作る（はいる ときだけ よみこむ） */
// 12/19 試験版だけ（港の しくみ portGo が ある 版）：おばけやしきの 入り口で、どの 層から はじめるかを えらぶ
function yskPick() { let b = 0, cb = 0; try { cb = ((players[cur] || {}).obk || {}).b || 0; b = Math.min(4, cb); } catch (e) {}
  const test = typeof portGo === "function", top = test ? 4 : b; houseGoing = true; window.yskRun = null;   // えらぶ あいだも つりの 曲は とめた まま
  const ov = document.createElement("div"); ov.id = "ysk-pick"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "どこから はじめる？");
  ov.style.cssText = "position:fixed;inset:0;z-index:60;display:grid;place-content:center;gap:10px;padding:20px;text-align:center;background:#1e1a32;color:#f4ecff;font-weight:900;overflow:auto";
  const L = [["yashiki", "yout", "第1層・しずんだ おやしき"], ["yashikib", "bup", "第2層・やしきの ちかぐら"], ["yashikic", "cup", "第3層・わだつみの もん"], ["yashikid", "dup", "第4層・クジラの ねどこ"], ["yashikie", "eup", "第5層・ダイオウイカの ひろま"]];
  const bs = "font:inherit;font-weight:900;font-size:17px;padding:12px 18px;border:0;border-radius:999px;cursor:pointer;min-width:260px;";
  // 12/21 タイムアタック：クリアした 層は 1コースずつ、5層 ぜんぶ クリアしたら とおしで。タイムだけで きそう。しけんばんは ぜんぶ えらべる
  const f1 = v => Math.floor(v / 60) + ":" + (v % 60).toFixed(1).padStart(4, "0"), best = (k, n) => { const ds = { e: ":e", h: ":h" }[dif()] || ""; let a = 0, b = 0; try { a = +((players[cur] || {}).ta || {})[n + ds] || 0; } catch (e) {} try { b = +localStorage.getItem(k + ds) || 0; } catch (e) {} return a && b ? Math.min(a, b) : a || b; };   // 12/22 子どもの きろく（ta）が 本たい
  // 12/22 むずかしさ（イージー・ノーマル・ハード）。この 子の 端末に おぼえる。タイムアタックの きろくも むずかしさ ごとに わける
  const dif = () => { try { return localStorage.getItem("yskDiff:" + cur) || "n"; } catch (e) { return "n"; } };
  const dRow = () => '<div style="display:flex;gap:6px;justify-content:center;margin:2px 0 6px">' + [["e", "イージー"], ["n", "ノーマル"], ["h", "ハード"]].map(([k, n]) => '<button type="button" data-d="' + k + '" style="font:inherit;font-weight:900;font-size:16px;padding:8px 12px;border-radius:999px;cursor:pointer;' + (dif() === k ? "border:0;background:#ffe600;color:#2a2048" : "border:2px solid #f4ecff66;background:none;color:#f4ecff") + '">' + n + "</button>").join("") + "</div>";
  let view = null;
  const menu = () => { ov.innerHTML = '<b style="font-size:22px">どこから はじめる？</b><small style="font-size:15px;opacity:.8;margin-bottom:6px">石灯籠に あかりが ついた 層から はじめられるよ' + (test ? "<br>（しけんばんは どの 層でも）" : "") + "</small>" + dRow() + L.slice(0, top + 1).map((x, i) => '<button type="button" data-i="' + i + '" style="' + bs + (i === b ? "background:#ffd88a;color:#4a3460" : "background:#fff4e0;color:#4a3460") + '">' + x[2] + (i === b && b ? "（つづき）" : "") + "</button>").join("") +
      '<button type="button" data-i="8" style="' + bs + 'background:#8ad0c0;color:#1e3a40">⏱ タイムアタック<br><small style="font-size:14px">クリアした 層の はやさを きそう</small></button><button type="button" data-i="-1" style="' + bs + 'background:none;color:#f4ecff;border:2px solid #f4ecff66">やめる</button>'; view = menu; wire(); };
  const ta = () => { const all = test || cb >= 5, tb = best("yskBest:" + cur, "A");
    ov.innerHTML = '<b style="font-size:22px">⏱ タイムアタック</b><small style="font-size:15px;opacity:.8;margin-bottom:6px">はじめから クリアまでの タイムだけで きそうよ。ページを よんで いる あいだは とまる' + (test ? "<br>（しけんばんは どの 層でも）" : "") + "</small>" + dRow() +
      L.map((x, i) => { const ok = test || cb >= i + 1, bv = best("yskBestL" + (i + 1) + ":" + cur, "L" + (i + 1)); return '<button type="button" data-t="' + i + '" ' + (ok ? "" : "disabled ") + 'style="' + bs + (ok ? "background:#fff4e0;color:#4a3460" : "background:#3a3456;color:#8a84a0") + '">' + x[2] + '<br><small style="font-size:14px">' + (ok ? bv ? "さいこう " + f1(bv) : "まだ きろく なし" : "クリアすると ちょうせん できる") + "</small></button>"; }).join("") +
      '<button type="button" data-t="9" ' + (all ? "" : "disabled ") + 'style="' + bs + (all ? "background:#ffd88a;color:#4a3460" : "background:#3a3456;color:#8a84a0") + '">とおしで ちょうせん（第1〜5層）<br><small style="font-size:14px">' + (all ? tb ? "さいこう " + f1(tb) : "まだ きろく なし" : "5層 ぜんぶ クリアすると ちょうせん できる") + '</small></button><button type="button" data-t="-1" style="' + bs + 'background:none;color:#f4ecff;border:2px solid #f4ecff66">もどる</button>'; view = ta; wire(); };
  const wire = () => ov.querySelectorAll("button").forEach(bt => bt.onclick = () => { if (bt.disabled) return;
    if (bt.dataset.d) { try { localStorage.setItem("yskDiff:" + cur, bt.dataset.d); } catch (e) {} view(); return; }
    if (bt.dataset.t !== undefined) { const t = +bt.dataset.t; if (t < 0) { menu(); return; } ov.remove(); yskTA(t); return; }
    const i = +bt.dataset.i; if (i === 8) { ta(); return; } ov.remove(); if (i >= 0) goHouse(L[i][0], L[i][1]); else openTown({ at: "obake" }).then(() => { houseGoing = false; mainBgmBack(); }); });
  menu(); document.body.appendChild(ov); }
// 12/21 タイムアタックを はじめる（t = 0〜4：その 層だけ、9：とおし）。クリアの ページの「もう いちど」からも ここへ
function yskTA(t) { const L = [["yashiki", "yout"], ["yashikib", "bup"], ["yashikic", "cup"], ["yashikid", "dup"], ["yashikie", "eup"]];
  if (t === 9) { window.yskRun = { t: 0, mode: "all", d: 0, sp: [] }; goHouse("yashiki", "yout"); } else { window.yskRun = { t: 0, mode: "one", lv: t + 1, d: 0 }; goHouse(L[t][0], L[t][1]); } }
function goHouse(to, at) { warmUp(); houseGoing = true; if (!to) window.yskRun = null;   // 12/19 タップの うちに 音を あたためて、つぎの 階で すぐ 曲が ながれる ように
  const ov = document.createElement("div"); ov.className = "twnhouse"; ov.setAttribute("role", "status");
  ov.style.cssText = "position:fixed;inset:0;z-index:60;display:grid;place-content:center;gap:6px;text-align:center;background:#1e1a32;color:#f4ecff;font-weight:900;transition:opacity .6s";
  ov.innerHTML = '<b style="font-size:24px">' + (to === "yashikie" ? "クジラの せなかに のって、ふかく……" : at === "ddown" ? "クジラの せなかに のって、上へ……" : (to === "yashikib" && at === "bup") || (to === "yashikic" && at === "cup") || to === "yashikid" ? "こつ、こつ…　かいだんを おりる" : at === "ydown" || at === "bdown" || at === "cdown" ? "かいだんを のぼる" : to ? "ぎいい…　とびらが あいた" : "そとへ でよう") + '</b><small style="font-size:15px;opacity:.85">' + (to === "yashikie" ? "クラゲの おばけやしき 第5層" : to === "yashikid" ? "クラゲの おばけやしき 第4層" : to === "yashikic" ? "クラゲの おばけやしき 第3層" : to === "yashikib" ? "クラゲの おばけやしき 第2層" : to ? "クラゲの おばけやしき 第1層" : "まちへ もどるよ") + "</small>"; document.body.appendChild(ov);
  let gone = false; const end = () => { if (gone) return; gone = true; setTimeout(() => { ov.style.opacity = 0; setTimeout(() => ov.remove(), 650); }, 350); };
  (to ? loadPort(to) : Promise.resolve()).then(() => wait(420)).then(() => openTown({ at, port: to || undefined, onReady: end })).then(() => { houseGoing = false; if (!running) { end(); mainBgmBack(); } })
    .catch(() => { ov.querySelector("b").textContent = "おやしきに はいれなかったよ"; ov.querySelector("small").textContent = "電波の いい ところで もう いちど ためしてね"; setTimeout(() => { ov.remove(); houseGoing = false; openTown({ at: "obake" }).then(() => mainBgmBack()); }, 2600); }); }
async function openTown(o = {}) {
  if (portNow && !o.port) o = Object.assign({}, o, { port: portNow });   // 港に いる あいだは、「まち」を おすと 港の 町
  if (running) return; try { if (typeof fighting === "function" && fighting()) return; } catch (e) {}
  const pl = getPlayers(); if (!pl) { try { $("pchip").click(); } catch (e) {} return; }
  if (!o.port) warmUp();
  const root = document.createElement("div"); root.className = "twn"; root.innerHTML = OVERLAY; document.body.appendChild(root);
  const prevTab = document.body.dataset.tab;
  running = { root, prevTab };
  try { if (prevTab !== "tsuri" && typeof setTab === "function") setTab("tsuri"); } catch (e) {}   // うらで シールを 作る しごとを 止める
  document.documentElement.classList.add("twn-on");   // うしろの 画面は かくして 描かない
  try { if (typeof BGM !== "undefined") BGM.pause(true); } catch (e) {}
  try { await loadThree(); } catch (e) { root.querySelector("#twn-load").textContent = "3Dの どうぐが よみこめませんでした。もどるを おしてね"; root.querySelector("#twn-back").onclick = () => closeTown(); return; }
  try { const umiBtn = document.querySelector('#tabbar [data-tab="umi"]'); const umiOpen = !!(umiBtn && !umiBtn.hidden);
    running.stop = build(root, Object.assign({ umiOpen, onShop: k => {
      if (k === "tackle") { try { goShop(); } catch (e) { setTab("dougu"); } showPill(k, ["dougu"]); }
      else if (k === "toy") { try { setTab("takara"); } catch (e) {} showPill(k, ["takara"]); }
      else if (k === "umi") { try { setTab("umi"); } catch (e) {} showPill(k, ["umi"]); }
      else if (k === "tsuri" || k === "ptsuri") { try { setTab("tsuri"); } catch (e) {} }
      else if (k === "ship") sail("bering", "pship");
      else if (k === "pship") { warmUp(); sail(null, "ship"); }
      else if (/^ta[1-5]$/.test(k)) yskTA(+k[2] - 1); else if (k === "taall") yskTA(9);   // 12/21 タイムアタックの「もう いちど」
      else if (k === "obake") yskPick();   // 12/19 セーブ：たどりついた 層から「つづき」を えらべる（試験版は どの 層でも）
      else if (k === "yout") goHouse(null, "obake");
      else if (k === "ydown") goHouse("yashikib", "bup");   // 2026-12-18 おばけやしき 第1層 → 第2層
      else if (k === "bup") goHouse("yashiki", "ydown");
      else if (k === "bdown") goHouse("yashikic", "cup");   // 第2層 → 第3層
      else if (k === "cup") goHouse("yashikib", "bdown");
      else if (k === "cdown") goHouse("yashikid", "dup");   // 第3層 → 第4層
      else if (k === "dup") goHouse("yashikic", "cdown");
      else if (k === "ddown") goHouse("yashikie", "eup");   // 第4層 → 第5層（クジラに のって）
      else if (k === "eup") goHouse("yashikid", "ddown");
      else if (k === "bottle") { try { sjPick(); } catch (e) {} showPill(k, [document.body.dataset.tab]); } } }, pl, o)); }
  catch (e) { console.error(e); closeTown(); }
}
function closeTown() { if (!running) return; const r = running; running = null; try { r.root.remove(); } catch (e) {}
  document.documentElement.classList.remove("twn-on");
  try { if (r.prevTab && r.prevTab !== "tsuri" && typeof setTab === "function") setTab(r.prevTab); } catch (e) {} setTimeout(mainBgmBack, 0); }
// 12/19 階と 階の あいだで べつの 曲（つりの 曲）が まじる → つぎの 階や まちへ うつる あいだは、つりの 曲を とめた まま に する
let houseGoing = false;
function mainBgmBack() { if (running || houseGoing) return; window.yskRun = null; try { if (typeof BGM !== "undefined") { BGM.pause(false); BGM.update(); } } catch (e) {} }
window.umiTownOpen = openTown;
const OVERLAY = '<canvas id="twn-cv"></canvas>\n<div class="top">\n  <div class="tl"><div class="ttl"><b>ふしぎな 島</b><small hidden></small></div><button id="twn-map" type="button" aria-label="町の 地図を 大きく ひらく"><canvas aria-hidden="true"></canvas><i class="mk"><s></s><u></u></i></button></div>\n  <div class="tools">\n    <button class="tb" id="twn-rotL" type="button" aria-label="カメラを 左に まわす">↺</button>\n    <button class="tb" id="twn-rotR" type="button" aria-label="カメラを 右に まわす">↻</button>\n    <button class="tb" id="twn-view" type="button"></button>\n    <button class="tb" id="twn-snd" type="button" aria-pressed="true">おと</button>\n    <button class="tb back" id="twn-back" type="button">もどる</button>\n  </div>\n</div>\n<div class="panel" id="twn-panel" hidden><div class="fps" id="twn-fps"></div><button type="button" id="twn-lightBtn" aria-pressed="false">かるく する</button><button id="twn-dbgBtn" hidden></button></div>\n<div class="joy" id="twn-joy" hidden><i></i></div>\n<div id="twn-says"></div>\n<div class="bot">\n  <div class="hint" id="twn-hint">ゆびで なぞると あるくよ。いきたい ところを タップしても いいよ<br>かいだんを のぼった 大通りに おみせが あるよ。うみべ や さんばしの さきにも いってみてね</div>\n  <button class="enter" id="twn-enter" type="button" hidden></button>\n  <div class="who" id="twn-who" hidden></div>\n</div>\n<div class="hall" id="twn-hall" hidden><div class="hin"><div class="hcur"></div><div class="hhd"><small>うみの おんがくかい</small><b>おんがくの いえ</b><p>ききたい 曲を タップしてね。もう いちど タップすると とまるよ</p></div><div class="hlist"></div><button type="button" class="hclose">そとに でる</button></div></div>\n<div class="tale" id="twn-tale" hidden><div class="tin"><div class="thd"><span class="tface"></span><div><small>むかしばなし</small><b class="tname"></b></div></div><h3 class="tt"></h3><p class="tb"></p><div class="tf"><small></small><p></p></div><div class="tdots"></div><div class="tact"><button type="button" class="tprev">まえ</button><button type="button" class="tnext">つぎの おはなし</button><button type="button" class="tclose">おわる</button></div></div></div>\n<div class="load" id="twn-load">まちを じゅんび中…</div>';
function build(root, opts) {
  let alive = true, raf = 0; const offs = []; window.__umiTownPause = false;   // 12/21 まえの 階の「とめる」合図を のこさない
  const on = (t, ev, fn) => { t.addEventListener(ev, fn); offs.push(() => t.removeEventListener(ev, fn)); };
  function stop() { if (!alive) return; alive = false; window.__umiTownPause = false; cancelAnimationFrame(raf); offs.forEach(f => f());
    try { portBgmOff(); } catch (e) {} try { if (AC) { const a = AC; tuneStop(); master.gain.setTargetAtTime(0, a.currentTime, .08); setTimeout(() => { try { a.close(); } catch (e) {} }, 500); } } catch (e) {}   // ぷつっと 切れない ように、しずかに して から とじる
    try { rtA && rtA.dispose(); rtB && rtB.dispose(); } catch (e) {}
    try { S.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } catch (e) {}
    try { R.dispose(); R.forceContextLoss(); } catch (e) {}
    closeTown(); }

const PORT = (opts.port && window.UmiPorts && window.UmiPorts[opts.port]) || null;   // 2026-12-16 港の 町（なければ 島の 町）
const $ = s => root.querySelector(s);
if (PORT) { root.classList.add("port"); $(".ttl b").textContent = PORT.title; $(".ttl small").textContent = PORT.sub; $(".ttl small").hidden = false; $("#twn-hint").innerHTML = PORT.hint; }
const TAU = Math.PI * 2, V3 = THREE.Vector3;
let seed = 3; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rr = (a, b) => a + rnd() * (b - a), rq = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ================= テクスチャ（木目・石・草・すな） ================= */
function mk(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
const GRAIN = (() => { const [c, g] = mk(512, 512); g.fillStyle = "#fff"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { const y0 = rr(0, 512), a = rr(2, 7), f = rr(.004, .015), ph = rr(0, 6); g.strokeStyle = "rgba(120,80,40," + rr(.04, .1) + ")"; g.lineWidth = rr(1, 3.5); g.beginPath();
    for (let x = -10; x <= 522; x += 8) { const y = y0 + Math.sin(x * f + ph) * a; x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 6; i++) { const x = rr(0, 512), y = rr(0, 512); for (let k = 0; k < 4; k++) { g.strokeStyle = "rgba(110,70,35,.12)"; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 6 + k * 5, 3 + k * 2.5, 0, 0, TAU); g.stroke(); } }
  return tex(c); })();
function noiseTex(base, fn, size = 256) { const [c, g] = mk(size, size); g.fillStyle = base; g.fillRect(0, 0, size, size); fn(g, size); return tex(c); }
const COBBLE = noiseTex("#e9d6b4", (g, S) => { for (let y = 0; y < S; y += 32) for (let x = (y / 32 % 2) * 21; x < S + 40; x += 42) {
    g.fillStyle = ["#f3e2c4", "#e6cfa8", "#efdcb8", "#e0c8a0"][Math.floor(rr(0, 4))]; g.beginPath(); g.roundRect(x - 19 + rr(-1, 1), y + 2, 38, 28, 9); g.fill();
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 12, y + 7); g.lineTo(x + 8, y + 7); g.stroke(); } });
const STONE = noiseTex("#d8c4a4", (g, S) => { for (let y = 0; y < S; y += 42) for (let x = (y / 42 % 2) * 32; x < S + 64; x += 64) {
    g.fillStyle = ["#e4d2b2", "#d6bf9a", "#ddc8a6", "#cdb48c"][Math.floor(rr(0, 4))]; g.beginPath(); g.roundRect(x - 30, y + 2, 60, 38, 10); g.fill(); } });
const GRASS = noiseTex("#8cc46a", (g, S) => { for (let i = 0; i < 900; i++) { g.fillStyle = "rgba(" + (rnd() < .5 ? "70,140,60" : "170,215,120") + "," + rr(.15, .35) + ")"; g.beginPath(); g.ellipse(rr(0, S), rr(0, S), rr(2, 8), rr(1, 3), rr(0, 3), 0, TAU); g.fill(); } });
const SAND = noiseTex("#f2d9a6", (g, S) => { for (let i = 0; i < 1400; i++) { g.fillStyle = rnd() < .5 ? "rgba(200,160,100,.35)" : "rgba(255,248,225,.6)"; g.fillRect(rr(0, S), rr(0, S), rr(1, 3), rr(1, 3)); } });

/* ================= ざいりょう ================= */
const MATS = {};
function M(col, o = {}) { const k = col + "|" + (o.k || ""); if (MATS[k]) return MATS[k];
  const m = new THREE.MeshStandardMaterial(Object.assign({ color: col, roughness: .5, metalness: 0, map: GRAIN }, o.p || {}));
  m.userData.uvs = o.uvs || .45; return MATS[k] = m; }
const mCobble = M("#ffffff", { k: "cob", p: { map: COBBLE, roughness: .8 }, uvs: .32 });
const mStone = M("#ffffff", { k: "stone", p: { map: STONE, roughness: .85 }, uvs: .3 });
const mGrass = M("#ffffff", { k: "grass", p: { map: GRASS, roughness: .95 }, uvs: .18 });
const mSand = M("#ffffff", { k: "sand", p: { map: SAND, roughness: 1 }, uvs: .25 });
const mGlass = M("#4a6f9e", { k: "glass", p: { map: null, roughness: .12 } });
const mLamp = M("#fff0c0", { k: "lamp", p: { map: null, emissive: new THREE.Color("#ffc870"), emissiveIntensity: .9 } });
const WOOD = M("#d9a86a"), WOODD = M("#a8744a"), WHITE = M("#fbf4e8"), DARK = M("#4a4a58");

/* ================= 丸い つみき ================= */
const GC = {};
function RB(w, h, d, r = .08) { const k = [w, h, d, r].map(v => v.toFixed(3)).join(","); if (GC[k]) return GC[k];
  r = Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001); const iw = w / 2 - r, ih = h / 2 - r, cr = Math.min(r * .6, iw * .9, ih * .9), s = new THREE.Shape();
  s.moveTo(-iw + cr, -ih); s.lineTo(iw - cr, -ih); s.quadraticCurveTo(iw, -ih, iw, -ih + cr); s.lineTo(iw, ih - cr); s.quadraticCurveTo(iw, ih, iw - cr, ih); s.lineTo(-iw + cr, ih); s.quadraticCurveTo(-iw, ih, -iw, ih - cr); s.lineTo(-iw, -ih + cr); s.quadraticCurveTo(-iw, -ih, -iw + cr, -ih);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(.001, d - 2 * r), bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 3, curveSegments: 3 });
  g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals(); return GC[k] = g; }
const G = (k, f) => GC[k] || (GC[k] = f());
const SPH = (r, a = 16, b = 12) => G("s" + r + a, () => new THREE.SphereGeometry(r, a, b));
const CYL = (t, b, h, s = 16) => G("c" + [t, b, h, s], () => new THREE.CylinderGeometry(t, b, h, s));
const CONE = (r, h, s = 16) => G("k" + [r, h, s], () => new THREE.ConeGeometry(r, h, s));
const BOX = (w, h, d) => G("b" + [w, h, d], () => new THREE.BoxGeometry(w, h, d));

/* ================= うごかない ものを まとめる（かるく するため） ================= */
const S = new THREE.Scene(), STAT = [], RAYT = [];
let BASE = new THREE.Matrix4();
const _o = new THREE.Object3D();
let MUTE = false;   // 港の ときは、島の 町の 部品を おかない
function put(geo, m, x, y, z, o = {}) { if (MUTE) return; _o.position.set(x, y, z); _o.rotation.set(...(o.r || [0, 0, 0])); _o.scale.set(...(o.s || [1, 1, 1])); _o.updateMatrix();
  STAT.push({ geo, m, mx: new THREE.Matrix4().multiplyMatrices(BASE, _o.matrix), own: o.own, cast: o.cast !== false, ground: o.ground, nr: o.nr }); }
function withBase(x, y, z, ry, fn) { const prev = BASE; _o.position.set(x, y, z); _o.rotation.set(0, ry, 0); _o.scale.set(1, 1, 1); _o.updateMatrix(); BASE = prev.clone().multiply(_o.matrix); fn(); BASE = prev; }
/* 手前の たてもの（2026-12-16）：キャラと カメラの あいだに 来た 家・塔・灯台だけ、うすく すける。カメラは うごかさない。
   1けんずつ まとめる（木目の 部品は、色を 頂点に うつして 1つに する。描く 回数を ふやさない ため） */
const OCC = [], mOcc = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, map: GRAIN }), mOccP = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .2 });
function findOcc() { const bs = OB.map(o => Array.isArray(o) ? o.slice() : o.r >= 1.8 ? [o.x - o.r * .7, o.x + o.r * .7, o.z - o.r * .7, o.z + o.r * .7] : null).filter(b => b && b[1] - b[0] > 2 && b[3] - b[2] > 2);
  if (!PORT) bs.push([11.8, 14.6, 31.6, 34.4]);   // 灯台
  for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const a = bs[i], b = bs[j]; if (a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3]) { bs[i] = [Math.min(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[3], b[3])]; bs.splice(j, 1); j = i; } }
  bs.forEach(b => OCC.push({ b, top: -9, ms: [], k: 1 }));
  if (PB && PB.occ) PB.occ.forEach(b => OCC.push({ b: b.slice(), top: -9, ms: [], k: 1 })); }   // おやしきの 中の かべ（うすい かべも 1まいずつ すける）
const occV = new THREE.Vector3();
function occOf(it) { if (it.ground) return null; if (!it.geo.boundingSphere) it.geo.computeBoundingSphere(); const c = occV.copy(it.geo.boundingSphere.center).applyMatrix4(it.mx), r = it.geo.boundingSphere.radius; if (r > 7) return null;
  for (const o of OCC) if (c.x > o.b[0] - .8 && c.x < o.b[1] + .8 && c.z > o.b[2] - .8 && c.z < o.b[3] + .8) { o.top = Math.max(o.top, c.y + r * .5); return o; } return null; }
function seeThrough(dt) { const A = cam.position, Bx = me.pos.x, By = me.pos.y + .7, Bz = me.pos.z, s = Math.min(1, dt * 7);
  for (const o of OCC) { let t0 = 0, t1 = 1; const ax = [[A.x, Bx - A.x, o.b[0] - .5, o.b[1] + .5], [A.y, By - A.y, -5, o.top], [A.z, Bz - A.z, o.b[2] - .2, o.b[3] + .2]];
    for (const [p, d, lo, hi] of ax) { if (Math.abs(d) < 1e-5) { if (p < lo || p > hi) t1 = -1; continue; } const u = (lo - p) / d, v = (hi - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
    const want = t0 < t1 ? .07 : 1; if (o.k === want) continue; o.k += (want - o.k) * s; if (Math.abs(o.k - want) < .01) o.k = want;
    for (const m of o.ms) { if (o.k === 1) { m.material = m.userData.solid; continue; } if (!m.userData.thin) { const c = m.userData.thin = m.userData.solid.clone(); c.transparent = true; c.depthWrite = false; } m.material = m.userData.thin; m.material.opacity = o.k; } } }
function mergeAll() {
  const groups = new Map(); findOcc();
  const pushPiece = (m, pos, nor, uv, it) => { const oc = it.occ, vc = oc && m.isMeshStandardMaterial && (m.map === GRAIN || !m.map) && !m.transparent && !m.alphaTest && !m.emissive.getHex() && m.side === THREE.FrontSide, vm = vc && (m.map ? mOcc : mOccP); const key = (vc ? (m.map ? "vc" : "vp") : m.uuid + (it.cast ? "c" : "n") + (it.nr ? "r" : "")) + (it.ground ? "g" : "") + (oc ? "o" + OCC.indexOf(oc) : ""); if (!groups.has(key)) groups.set(key, { m: vm || m, oc, cast: vc ? true : it.cast, ground: it.ground, nr: !vc && it.nr, p: [], n: [], u: [], c: vc ? [] : null }); const gr = groups.get(key); gr.p.push(pos); gr.n.push(nor); gr.u.push(uv);
    if (vc) { const c = new Float32Array(pos.length); for (let i = 0; i < c.length; i += 3) { c[i] = m.color.r; c[i + 1] = m.color.g; c[i + 2] = m.color.b; } gr.c.push(c); } };
  for (const it of STAT) { it.occ = occOf(it);
    const g = (it.geo.index ? it.geo.toNonIndexed() : it.geo.clone()); g.applyMatrix4(it.mx);
    const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv ? g.attributes.uv.array : null;
    const parts = Array.isArray(it.m) ? g.groups.map(gr => ({ m: it.m[gr.materialIndex], s: gr.start, c: gr.count })) : [{ m: it.m, s: 0, c: P.length / 3 }];
    for (const pt of parts) { const pos = P.slice(pt.s * 3, (pt.s + pt.c) * 3), nor = N.slice(pt.s * 3, (pt.s + pt.c) * 3); let uv;
      if (it.own && U) uv = U.slice(pt.s * 2, (pt.s + pt.c) * 2);
      else { uv = new Float32Array(pt.c * 2); const k = pt.m.userData.uvs || .45;
        for (let i = 0; i < pt.c; i++) { const ax = Math.abs(nor[i * 3]), ay = Math.abs(nor[i * 3 + 1]), az = Math.abs(nor[i * 3 + 2]), x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
          if (ay >= ax && ay >= az) { uv[i * 2] = x * k; uv[i * 2 + 1] = z * k; } else if (ax >= az) { uv[i * 2] = z * k; uv[i * 2 + 1] = y * k; } else { uv[i * 2] = x * k; uv[i * 2 + 1] = y * k; } } }
      pushPiece(pt.m, pos, nor, uv, it); }
  }
  const cat = arr => { let n = 0; arr.forEach(a => n += a.length); const o = new Float32Array(n); let i = 0; arr.forEach(a => { o.set(a, i); i += a.length; }); return o; };
  for (const gr of groups.values()) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(cat(gr.p), 3)); g.setAttribute("normal", new THREE.BufferAttribute(cat(gr.n), 3)); g.setAttribute("uv", new THREE.BufferAttribute(cat(gr.u), 2)); if (gr.c) g.setAttribute("color", new THREE.BufferAttribute(cat(gr.c), 3)); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, gr.m); mesh.castShadow = gr.cast; mesh.receiveShadow = !gr.nr; mesh.matrixAutoUpdate = false; S.add(mesh); if (gr.ground) RAYT.push(mesh); if (gr.oc) { mesh.userData.solid = gr.m; gr.oc.ms.push(mesh); } }
}

/* ================= 地形：浜 → 広場 → 上の町 → 丘 ================= */
const TA = .8 / 6;   // 浜の かたむき
const Y_PROM = .5, Y_UP = 2.2, Y_HILL = 4.2, Y_PIER = .78;
// 2026-12-16 カメラの 画角は 2つから えらぶ（near＝ちかく・up＝うえから）。かわるのは ボタンを おした ときだけ。場所で かえると よって しまうので、かえない。[うしろへ, 上へ, 見る 高さ]
const VIEW = { near: { tall: [16.5, 7.2, 4.4], wide: [14.5, 6.6, 3.3] }, up: { tall: [16.5, 18, .9], wide: [15.2, 13.9, .9] },
  mid: { tall: [16.5, 11.6, 2.2], wide: [15, 10.2, 2] } };   // 2026-12-18 そとの 町は「やや うえから」（35どくらい）が きほんで、「ちかく」は ボタンで えらべる。屋内（おばけやしき）は up の まま
function zoneY(x, z) { if (PORT) return PORT.zoneY(x, z); const ax = Math.abs(x);
  if (x > 12.3 && x < 14.1 && z > 6.5 && z < 29.6) return z < 8.3 ? lerp(Y_PROM, Y_PIER, (z - 6.5) / 1.8) : Y_PIER;
  if (ax < 2.55 && z > -22.3 && z <= -18) return lerp(Y_HILL, Y_UP, clamp((z + 22.2) / 4.2, 0, 1));
  if (ax < 2.85 && z > -2.3 && z < 1.5) return lerp(Y_UP, Y_PROM, clamp((z + 2.2) / 3.7, 0, 1));
  if (ax < 24.5 && z <= -22.3 && z > -33) return Y_HILL;
  if (ax < 25 && z > -21.9 && z <= -2.3 && !(ax < 3.1 && z < -17.7)) return Y_UP;
  if (ax < 25 && z > -1.7 && z <= 8 && !(ax < 3.35 && z < 1.5)) return Y_PROM;
  if (ax < 25 && z > 8 && z < 12.4 && !(x > 11.8 && x < 14.6)) return Y_PROM - (z - 8) * TA;
  return null; }
const OB = [];   // ぶつかる もの [x0,x1,z0,z1] か {x,z,r}
const obB = (x0, x1, z0, z1) => MUTE || OB.push([x0, x1, z0, z1]), obC = (x, z, r) => MUTE || OB.push({ x, z, r });
function free(x, z, r = .32) { if (zoneY(x, z) === null) return false;
  for (const o of OB) { if (Array.isArray(o)) { if (x > o[0] - r && x < o[1] + r && z > o[2] - r && z < o[3] + r) return false; } else if ((x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + r) ** 2) return false; } return true; }
function surface(x, z) { if (PORT) return PORT.surface(x, z); const ax = Math.abs(x);
  if (x > 12.3 && x < 14.1 && z > 6.5) return "wood";
  if ((ax < 2.85 && z > -2.3 && z < 1.5) || (ax < 2.55 && z > -22.3 && z <= -18)) return "wood";
  if (z > 8) return "sand"; if (z > -1.7) return "stone"; return isPath(x, z) ? "stone" : "grass"; }
function isPath(x, z) { if (PORT) return PORT.isPath(x, z); return (z > -10.4 && z < -7.6) || (Math.abs(x) < 1.7 && z > -18) || Math.hypot(x, z + 13.5) < 4.4 || (z <= -22.3 && Math.abs(x) < 1.6 && z > -26); }

const wallSide = [mStone, mStone, null, mStone, mStone, mStone];
function slab(x0, x1, z0, z1, top, bottom, topM, sideM = mStone) { const m = [sideM, sideM, topM, sideM, sideM, sideM];
  put(BOX(x1 - x0, top - bottom, z1 - z0), m, (x0 + x1) / 2, (top + bottom) / 2, (z0 + z1) / 2, { ground: true }); }
if (PORT) { MUTE = true; S.add = () => S; }   // ここから「さんばし・灯台・船・島」まで：島の 町
slab(-40, 40, -2, 8, Y_PROM, -3, mCobble);           // 広場
slab(-40, 40, -22, -2, Y_UP, -3, mGrass);            // 上の 町
slab(-40, 40, -60, -22, Y_HILL, -3, mGrass);         // 丘
// 上の 町の 道
const pathTop = (x0, x1, z0, z1, y) => put(BOX(x1 - x0, .04, z1 - z0), mCobble, (x0 + x1) / 2, y + .02, (z0 + z1) / 2, { cast: false, ground: true });
pathTop(-25, 25, -10.4, -7.6, Y_UP); pathTop(-1.7, 1.7, -17.8, -2.2, Y_UP); pathTop(-1.6, 1.6, -26, -22.1, Y_HILL);
put(G("plz", () => new THREE.CylinderGeometry(4.4, 4.4, .03, 40)), mCobble, 0, Y_UP + .015, -13.5, { cast: false, ground: true });
put(G("plzT", () => new THREE.CircleGeometry(4.4, 40).rotateX(-Math.PI / 2)), mCobble, 0, Y_UP + .042, -13.5, { cast: false, ground: true });   // 道の 上に ふちの 線が 出ない ように、うすい 面だけ のせる
// 浜（なだらかに 海へ）
{ const L = 22, g = BOX(80, .4, L); const a = Math.atan(TA); put(g, mSand, 0, Y_PROM - .2 - Math.sin(a) * L / 2, 8 + Math.cos(a) * L / 2, { r: [a, 0, 0], ground: true, cast: false }); }
put(BOX(300, .2, 300), M("#e8c890", { k: "seabed", p: { map: SAND, roughness: 1 }, uvs: .05 }), 0, -2.4, 150, { cast: false });
// かいだん（つみきの 段）
function stairs(cx, z0, z1, y0, y1, w, n) { const d = (z1 - z0) / n, rise = (y1 - y0) / n;
  for (let k = 0; k < n; k++) { const top = y0 + (k + 1) * rise, zc = z0 + (k + .5) * d;
    put(RB(w, top - y0 + .6, Math.abs(d) + .02, .06), k % 2 ? WOOD : M("#e2b47a"), cx, (top + y0 - .6) / 2, zc, { ground: true });
    [-1, 1].forEach(sd => put(RB(.45, top - y0 + 1.3, Math.abs(d) + .02, .08), WHITE, cx + sd * (w / 2 + .22), (top + y0 + .1) / 2 + .2, zc)); } }
stairs(0, 1.5, -2.2, Y_PROM, Y_UP, 5.7, 8);
stairs(0, -18, -22.25, Y_UP, Y_HILL, 5.1, 9);
// さく
function fence(x0, x1, z, y, gap) { const n = Math.round((x1 - x0) / 1.25);
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; if (gap && Math.abs(x) < gap) continue; put(RB(.16, .85, .16, .05), WHITE, x, y + .42, z); }
  [[x0, gap ? -gap : x1], gap ? [gap, x1] : null].forEach(s => { if (!s) return; const L = s[1] - s[0]; if (L <= 0) return; put(RB(L, .1, .1, .04), WHITE, (s[0] + s[1]) / 2, y + .7, z); put(RB(L, .1, .1, .04), WHITE, (s[0] + s[1]) / 2, y + .38, z); }); }
fence(-25, 25, -2.15, Y_UP, 3.05); fence(-25, 25, -22.1, Y_HILL, 2.75);

/* ================= 家 ================= */
const CHIM = [];
const MAPB = [], MAPT = [];   // 小さな 地図に 描く 家 [x, z, はば, おくゆき, 屋根の 色]・木 [x, z]
function house(x, z, w, d, fl, wall, roof, trim, door, o = {}) { MAPB.push([x, z, w, d, roof]);
  withBase(x, Y_UP, z, 0, () => {
    const H = fl * 2.15 + .2, th = 35 * Math.PI / 180;
    put(RB(w + .35, .4, d + .35, .1), M("#cdb896"), 0, .2, 0);
    put(RB(w, H, d, .14), M(wall), 0, .4 + H / 2, 0);
    for (let f = 1; f < fl; f++) put(RB(w + .14, .18, d + .14, .06), M(trim), 0, .4 + f * 2.15, 0);
    const yT = .4 + H, rh = (d / 2) * Math.tan(th);
    const gab = G("gab" + [w, d].join(), () => { const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(0, rh); s.lineTo(d / 2, 0); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: w - .1, bevelEnabled: false }); g.translate(0, 0, -(w - .1) / 2); g.rotateY(Math.PI / 2); return g; });
    put(gab, M(wall), 0, yT - .02, 0);
    const L = (d / 2 + .6) / Math.cos(th), RM = M(roof);
    [1, -1].forEach(s => put(RB(w + .9, .24, L, .1), RM, 0, yT + rh / 2 - (.6 * Math.tan(th)) / 2 + .14, s * (d / 4 + .3), { r: [s * th, 0, 0] }));
    put(RB(w + 1, .26, .42, .12), M(trim), 0, yT + rh + .16, 0);
    put(RB(.55, 1.5, .55, .08), M("#c87a5a"), w * .26, yT + rh * .6, -d * .14); put(RB(.7, .16, .7, .05), M("#9a5a44"), w * .26, yT + rh * .6 + .78, -d * .14);
    CHIM.push(new V3(x + w * .26, Y_UP + yT + rh * .6 + .9, z - d * .14));
    const win = (wx, wy, fz, ry) => withBase(wx, wy, fz, ry, () => {
      put(RB(.95, 1.15, .14, .05), M(trim), 0, 0, 0); put(RB(.7, .9, .06, .02), mGlass, 0, 0, .06, { cast: false });
      put(RB(.06, .9, .06, .02), M(trim), 0, 0, .1, { cast: false }); put(RB(.7, .06, .06, .02), M(trim), 0, 0, .1, { cast: false });
      if (o.shut) [-1, 1].forEach(s => put(RB(.34, 1.05, .07, .03), M(o.shut), s * .68, 0, .05));
      put(RB(1.05, .22, .3, .06), WOODD, 0, -.66, .14);
      for (let i = 0; i < 4; i++) put(SPH(.12, 8, 6), M(["#f27fa0", "#ffd84a", "#ffffff", "#ff9a6a", "#c79be8"][Math.floor(rr(0, 5))], { p: { map: null } }), -.33 + i * .22, -.5, .16 + rr(-.03, .03)); });
    for (let f = 0; f < fl; f++) { const wy = .4 + f * 2.15 + 1.2, n = Math.max(1, Math.floor(w / 1.7));
      for (let i = 0; i < n; i++) { const wx = -w / 2 + (i + .5) * w / n; if (f === 0 && Math.abs(wx) < .9) continue; win(wx, wy, d / 2 + .02, 0); }
      win(w / 2 + .02, wy, 0, Math.PI / 2); win(-w / 2 - .02, wy, 0, -Math.PI / 2);
      if (w > 3.5) win(w * .25, wy, -d / 2 - .02, Math.PI); }
    let dx = 0; if (Math.floor(w / 1.7) % 2 === 0) dx = 0;
    put(RB(1, 1.75, .16, .1), M(door), dx, .4 + .88, d / 2 + .04); put(SPH(.06, 8, 6), M("#e8c060", { p: { map: null, metalness: .4, roughness: .3 } }), dx + .3, 1.25, d / 2 + .15);
    put(RB(1.5, .16, .7, .06), M("#cdb896"), dx, .08, d / 2 + .4);
    put(RB(1.5, .12, .75, .06), M(roof), dx, 2.4, d / 2 + .3, { r: [.35, 0, 0] });
    if (o.sign) { put(RB(.12, .12, .8, .04), WOODD, w / 2 + .1, 2.4, d / 2 - .2); put(RB(.08, .8, 1, .06), M(o.sign), w / 2 + .2, 1.85, d / 2 - .4); }
  });
  obB(x - w / 2 - .2, x + w / 2 + .2, z - d / 2 - .2, z + d / 2 + .5);
}
seed = 12;
const HP = ["#fde3d0", "#dff0f8", "#fff3c8", "#e6f4dc", "#fde8ee", "#e8e2f8", "#fff8ec"];
const RP = ["#e2674c", "#3e8ec8", "#e8a23a", "#4aa874", "#d8608a", "#7a66c8", "#c8543a"];
const TP = ["#fffaf0", "#fff4e0"];
[[-21, -5.6, 4.2, 3.3, 2], [-15, -5.6, 4.6, 3.3, 1], [-8.8, -5.7, 4.2, 3.4, 2], [8.8, -5.7, 4.2, 3.4, 2], [15, -5.6, 4.6, 3.3, 1], [21, -5.6, 4.2, 3.3, 2],
 [-20.5, -14.2, 4.6, 3.6, 2], [-13.6, -14.4, 4.2, 3.6, 2], [-6.9, -14.6, 3.8, 3.4, 2], [6.9, -14.6, 3.8, 3.4, 2], [13.6, -14.4, 4.2, 3.6, 2], [20.5, -14.2, 4.6, 3.6, 2]].forEach((h, i) => i === 7 ? hall(h[0], h[1]) : i === 10 ? school(h[0], h[1]) : i === 11 ? bookshop(h[0], h[1]) : i === 6 ? obakeHouse(h[0], h[1]) :
  house(h[0], h[1], h[2], h[3], h[4], HP[i % HP.length], RP[(i * 3) % RP.length], TP[i % 2], RP[(i * 5 + 2) % RP.length], { shut: i % 3 ? RP[(i * 2 + 1) % RP.length] : null, sign: i === 4 ? "#3e8ec8" : i === 9 ? "#e2674c" : null }));

/* ================= お店（つりぐやさん・おもちゃやさん） ================= */
function signTex(kind) { const [c, g] = mk(256, 128); g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(4, 4, 248, 120, 22); g.fill(); g.strokeStyle = "#5a3e26"; g.lineWidth = 7; g.stroke();
  g.lineCap = "round"; g.lineJoin = "round";
  if (kind === "hall") { g.fillStyle = "#5a3e26"; g.font = "900 34px sans-serif"; g.textAlign = "center"; g.fillText("おんがくの いえ", 128, 112);
    const nt = (x, y, col, two) => { g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.ellipse(x, y, 13, 9, -.4, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x + 11, y - 3); g.lineTo(x + 11, y - 56);
      if (two) { g.lineTo(x + 46, y - 64); g.lineTo(x + 46, y - 11); g.stroke(); g.beginPath(); g.ellipse(x + 35, y - 8, 13, 9, -.4, 0, TAU); g.fill(); } else { g.quadraticCurveTo(x + 32, y - 46, x + 30, y - 26); g.stroke(); } };
    nt(52, 74, "#e2674c", false); nt(100, 70, "#3e8ec8", true); nt(178, 74, "#e8a23a", false); nt(214, 66, "#4aa874", false); return new THREE.MeshStandardMaterial({ map: tex(c), roughness: .6 }); }
  if (kind === "tackle") { g.strokeStyle = "#8a5a32"; g.lineWidth = 12; g.beginPath(); g.moveTo(24, 112); g.lineTo(96, 18); g.stroke(); g.strokeStyle = "#3a2a24"; g.lineWidth = 4; g.beginPath(); g.moveTo(96, 18); g.quadraticCurveTo(128, 22, 132, 60); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.arc(124, 68, 10, -.2, Math.PI); g.stroke();
    g.fillStyle = "#2a8ad8"; g.strokeStyle = "#174a7a"; g.lineWidth = 5; g.beginPath(); g.ellipse(196, 66, 44, 28, 0, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.moveTo(154, 66); g.lineTo(130, 42); g.lineTo(130, 90); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(216, 58, 9, 0, TAU); g.fill(); g.fillStyle = "#222"; g.beginPath(); g.arc(218, 58, 5, 0, TAU); g.fill(); }
  else { g.fillStyle = "#e84a4a"; g.strokeStyle = "#7a2020"; g.lineWidth = 5; g.beginPath(); g.roundRect(84, 72, 88, 48, 10); g.fill(); g.stroke(); g.fillStyle = "#cfeefa"; g.beginPath(); g.arc(128, 50, 42, 0, TAU); g.fill(); g.stroke();
    [["#ffd84a", 108, 48], ["#2aa864", 142, 36], ["#f2589a", 134, 64], ["#2a7ad8", 108, 26], ["#ff8a1a", 154, 58]].forEach(b => { g.fillStyle = b[0]; g.beginPath(); g.arc(b[1], b[2], 13, 0, TAU); g.fill(); });
    g.fillStyle = "#ffd84a"; g.beginPath(); g.arc(128, 96, 11, 0, TAU); g.fill(); g.stroke();
    [["#ffb02a", 40], ["#f2589a", 216]].forEach(b => { g.fillStyle = b[0]; g.beginPath(); g.arc(b[1], 64, 26, Math.PI, 0); g.fill(); g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(b[1], 64, 26, 0, Math.PI); g.fill(); g.strokeStyle = "#5a3e26"; g.lineWidth = 4; g.beginPath(); g.arc(b[1], 64, 26, 0, TAU); g.moveTo(b[1] - 26, 64); g.lineTo(b[1] + 26, 64); g.stroke(); }); }
  return new THREE.MeshStandardMaterial({ map: tex(c), roughness: .6 }); }
const SHOPS = [{ key: "tackle", name: "つりぐやさん", x: -6.9, z: -14.6, d: 3.4, act: "つりぐやさんに はいる", col: "#3e8ec8" }, { key: "toy", name: "おもちゃやさん", x: 6.9, z: -14.6, d: 3.4, act: "おもちゃやさんで ガチャを ひく", col: "#e2674c" }];
SHOPS.forEach(sp => { const fz = sp.z + sp.d / 2;
  withBase(sp.x, Y_UP, fz, 0, () => {
    put(RB(3.3, 1.75, .18, .09), M(sp.col), 0, 5.75, .85); put(new THREE.PlaneGeometry(3, 1.5), signTex(sp.key), 0, 5.75, .95, { own: true, cast: false });
    [-1, 1].forEach(s => put(RB(.12, 1.6, .12, .04), WOODD, s * 1.25, 4.95, .75));
    { const ax = sp.key === "tackle" ? 2.45 : -2.45; withBase(ax, 0, 1.15, 0, () => { [-1, 1].forEach(s => put(RB(.1, 1.5, .1, .03), WOODD, s * .5, .75, -.12, { r: [-.12, 0, 0] }));
      put(RB(1.25, .9, .08, .05), M(sp.col), 0, 1.05, 0, { r: [-.12, 0, 0] }); put(new THREE.PlaneGeometry(1.1, .55), signTex(sp.key), 0, 1.05, .055, { own: true, cast: false, r: [-.12, 0, 0] }); }); }
    if (sp.key === "tackle") {
      [-1.55, -1.3, -1.05].forEach((x, i) => put(CYL(.03, .04, 2.6, 6), M(["#8a5a32", "#3e5a4a", "#c8543a"][i]), x, 1.3, .45, { r: [.25, 0, .12 - i * .05] }));
      put(CYL(.32, .26, .5, 14), M("#3e8ec8"), 1.45, .25, .6); put(CYL(.3, .3, .05, 14), M("#7fd0f0", { p: { map: null, roughness: .1 } }), 1.45, .48, .6, { cast: false });
      put(CYL(.4, .4, .8, 14), WOOD, -1.5, .4, 1.1);
    } else {
      put(RB(.75, .9, .65, .1), M("#e84a4a"), 1.55, .45, .75); put(CYL(.12, .12, .1, 12), M("#ffd84a"), 1.55, .62, 1.1, { r: [Math.PI / 2, 0, 0] }); put(RB(.3, .1, .3, .03), DARK, 1.55, .25, 1.08);
      put(CYL(.36, .36, .14, 18), M("#e84a4a"), 1.55, 1.62, .75); put(CYL(.36, .36, .14, 18), M("#e84a4a"), 1.55, .97, .75);
      for (let i = 0; i < 9; i++) put(SPH(.1, 10, 8), M(["#ffd84a", "#4aa874", "#f28ab0", "#3e8ec8", "#ff9a3a"][i % 5], { p: { map: null, roughness: .3 } }), 1.55 + Math.cos(i * 2.4) * .18, 1.13 + (i % 3) * .14, .75 + Math.sin(i * 2.4) * .18);
      put(CYL(.37, .37, .55, 18, 1, true), new THREE.MeshStandardMaterial({ color: "#e8f8ff", roughness: .05, transparent: true, opacity: .3 }), 1.55, 1.3, .75, { cast: false });
      put(RB(.7, .9, .6, .1), M("#4aa874"), -1.55, .45, .75); put(SPH(.33, 16, 12), new THREE.MeshStandardMaterial({ color: "#e8f8ff", roughness: .05, transparent: true, opacity: .3 }), -1.55, 1.2, .75, { cast: false });
      for (let i = 0; i < 7; i++) put(SPH(.09, 10, 8), M(["#f28ab0", "#ffd84a", "#3e8ec8"][i % 3], { p: { map: null, roughness: .3 } }), -1.55 + Math.cos(i * 2.1) * .14, 1.05 + (i % 2) * .14, .75 + Math.sin(i * 2.1) * .14);
    } });
  obC(sp.x + (sp.key === "tackle" ? -1.5 : 1.55), fz + (sp.key === "tackle" ? 1.1 : .75), .45); obC(sp.x + (sp.key === "tackle" ? 1.45 : -1.55), fz + .7, .4); obC(sp.x + (sp.key === "tackle" ? 2.45 : -2.45), fz + 1.15, .55); sp.door = new V3(sp.x, Y_UP, fz + 1.05); });



/* ================= おんがくの いえ（2026-12-12） ================= */
var hallDoor, hallNotes;   // var：家の ならびを 作る ときに 先に つかうので
// 2026-12-18 コンサートホールに 作りなおす（コンサートホールの ような 感じで、きちんと 調べて）。
// 手本：ウィーンの 楽友協会（1870、ハンゼン。ギリシャの 神殿を 手本に した、赤みの ある かべと 白い はしら）と、
// アムステルダムの コンセルトヘボウ（1888、ファン・ヘント。やねの てっぺんに 金の たてごと）。どちらも ほそながい 箱の ホール。
function hall(x, z) { const w = 4.6, d = 4.8, bz = -.6, fz = bz + d / 2; MAPB.push([x, z - .3, w + .2, d + 1.4, "#e3a27c"]); hallNotes = hallNotes || [];
  const WALL = M("#e6a47c"), CREAM = M("#fff6e6"), ROOF = M("#6f9c8e"), GOLD = M("#e8b84a", { p: { map: null, metalness: .45, roughness: .35 } });
  const TRI = (tw, th, td) => G("htri" + [tw, th, td], () => { const sh = new THREE.Shape(); sh.moveTo(-tw / 2, 0); sh.lineTo(tw / 2, 0); sh.lineTo(0, th); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: td, bevelEnabled: false }); g.translate(0, 0, -td / 2); return g; });
  withBase(x, Y_UP, z, 0, () => {
    // 土台と 本体（ほそながい 箱）
    put(RB(w + .5, .4, d + .5, .08), M("#d8c4a0"), 0, .2, bz);
    put(RB(w, 3.6, d, .12), WALL, 0, .4 + 1.8, bz);
    put(RB(w + .14, .2, d + .14, .05), CREAM, 0, .52, bz);           // 下の おび
    put(RB(w + .2, .28, d + .2, .06), CREAM, 0, 4.06, bz);           // 上の のきの おび
    // やね：手まえに むいた 切妻（銅の あおみどり）
    put(TRI(w + .5, 1.25, d + .3), ROOF, 0, 4.2, bz);
    // 入口の はしらの げんかん（4本。台・はしら・あたま）
    const pz = fz + .75;
    put(RB(w - .1, .22, 1.7, .05), CREAM, 0, .51, fz + .7);           // げんかんの ゆか
    put(RB(w - .5, .14, .45, .04), M("#e8dcc4"), 0, .27, fz + 1.75);   // だん
    put(RB(w - .8, .14, .45, .04), M("#e8dcc4"), 0, .12, fz + 2.1);
    [-1.65, -.55, .55, 1.65].forEach(cx => { put(RB(.42, .14, .42, .04), CREAM, cx, .69, pz); put(CYL(.15, .17, 2.6, 16), CREAM, cx, .76 + 1.3, pz); put(RB(.46, .16, .46, .04), CREAM, cx, 3.14, pz);
      put(CYL(.07, .07, .5, 10), CREAM, cx - .17, 3.1, pz, { r: [0, 0, Math.PI / 2] }); });
    put(RB(w, .42, 1.75, .05), CREAM, 0, 3.43, fz + .72);                 // はしらの 上の はり
    put(RB(w + .1, .12, 1.85, .03), M("#c98a62"), 0, 3.7, fz + .72);
    put(TRI(w + .1, 1.15, .5), CREAM, 0, 3.76, fz + 1.35);                // 三角の はふ（まえ）
    put(TRI(w - .3, .9, .1), WALL, 0, 3.88, fz + 1.62);                    // はふの なかの 色
    put(TRI(w + .1, 1.15, 1.4), ROOF, 0, 3.76, fz + .65, { s: [1, 1.04, 1] }); // げんかんの やね
    // かんばんは はふの なか
    put(new THREE.PlaneGeometry(1.36, .68), signTex("hall"), 0, 4.2, fz + 1.69, { own: true, cast: false });
    // てっぺんの 金の たてごと（コンセルトヘボウ）
    withBase(0, 5.02, fz + 1.3, 0, () => {
      put(RB(.5, .12, .3, .03), GOLD, 0, .06, 0);
      [-1, 1].forEach(sx => put(G("hlyre", () => new THREE.TorusGeometry(.3, .05, 8, 18, Math.PI)), GOLD, sx * .1, .52, 0, { r: [0, 0, -sx * Math.PI / 2], s: [1, 1.15, 1] }));   // 左右の うで「( )」
      put(RB(.62, .06, .06, .02), GOLD, 0, .86, 0);
      [-.12, -.04, .04, .12].forEach(sx => put(CYL(.012, .012, .66, 4), GOLD, sx, .52, 0, { cast: false }));
      put(SPH(.07, 10, 8), GOLD, 0, .14, 0); });
    // 大きな とびら（3つ。まん中が 大きい）
    put(RB(1.1, 1.9, .1, .05), M("#9a3e2e"), 0, .62 + .95, fz + .02); put(RB(.05, 1.8, .05, .02), M("#6a2a1e"), 0, .62 + .95, fz + .09);
    [-.16, .16].forEach(dx => put(SPH(.05, 8, 6), GOLD, dx, 1.5, fz + .11));
    [-1.1, 1.1].forEach(dx => put(RB(.62, 1.4, .1, .05), M("#9a3e2e"), dx, .62 + .7, fz + .02));
    put(G("harch", () => new THREE.CylinderGeometry(.55, .55, .1, 20, 1, false, -Math.PI / 2, Math.PI)), M("#ffe7a8", { p: { emissive: "#ffcf70", emissiveIntensity: .35 } }), 0, 2.53, fz + .07, { r: [Math.PI / 2, 0, 0], cast: false, nr: true });   // 12/21 「チカチカ」：げんかんの かげの 中で 影の しま（シャドウアクネ）が ちらついて いた → 影を うけない。かべに めりこまない よう 手前へ
    // たてながの アーチまど（よこに 3つずつ、まえの 2かいに 3つ）
    const aw = (wx, wy, wz, ry) => withBase(wx, wy, wz, ry, () => { put(RB(.56, 1.1, .06, .02), CREAM, 0, 0, 0); put(CYL(.28, .28, .06, 18), CREAM, 0, .55, 0, { r: [Math.PI / 2, 0, 0] });
      put(RB(.4, .98, .07, .02), mGlass, 0, 0, .01, { cast: false }); put(CYL(.2, .2, .07, 18), mGlass, 0, .55, .01, { r: [Math.PI / 2, 0, 0], cast: false }); });
    [-1.5, 0, 1.5].forEach(oz => { aw(w / 2 + .02, 2.1, bz + oz, Math.PI / 2); aw(-w / 2 - .02, 2.1, bz + oz, -Math.PI / 2); });
    // ランプ（げんかんの よこ）
    [-1, 1].forEach(sx => { put(RB(.1, 1.1, .1, .03), M("#3e5a4a"), sx * 2.15, .5 + .55, fz + 1.9); put(RB(.26, .32, .26, .06), mLamp, sx * 2.15, 1.25, fz + 1.9, { cast: false }); });
  });
  obB(x - w / 2 - .25, x + w / 2 + .25, z + bz - d / 2 - .25, z + fz + .1); [-1.65, -.55, .55, 1.65].forEach(cx => obC(x + cx, z + fz + .75, .22)); [-1, 1].forEach(sx => obC(x + sx * 2.15, z + fz + 1.9, .15));
  hallDoor = new V3(x, Y_UP, z + fz + 1.9);
  // ふわふわ うかぶ 音ぷ
  ["#e2674c", "#3e8ec8", "#e8a23a", "#4aa874"].forEach((col, i) => { const [c, g] = mk(64, 64); g.fillStyle = col; g.strokeStyle = "#fffaf0"; g.lineWidth = 6; g.lineJoin = "round";
    const note = () => { g.beginPath(); g.ellipse(22, 46, 11, 8, -.4, 0, TAU); if (i % 2) { g.moveTo(31, 44); g.lineTo(31, 10); g.lineTo(50, 16); g.lineTo(50, 40); g.moveTo(52, 40); g.ellipse(43, 42, 9, 7, -.4, 0, TAU); } else { g.moveTo(31, 44); g.lineTo(31, 8); g.quadraticCurveTo(46, 14, 48, 28); } };
    note(); g.stroke(); note(); g.fill(); g.strokeStyle = col; g.lineWidth = 4; note(); g.stroke();
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), transparent: true })); sp.scale.set(.55, .55, 1); S.add(sp); hallNotes.push({ sp, x: x + (i - 1.5) * 1.1, z: z + fz + .9, y: Y_UP + 5.7, ph: i * 1.7 }); });
}

/* ================= えほんやさん（2026-12-18 試験版だけ・ためし。いちど 見た できごとの 絵本を 読みかえす） ================= */
var ehonDoor, obakeDoor;
function ehonSign(w, h, f) { const [c, g] = mk(w, h); g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.lineJoin = g.lineCap = "round"; f(g); return new THREE.MeshStandardMaterial({ map: tex(c), roughness: .7 }); }
function bookshop(x, z) { const w = 4.6, d = 3.6, fz = d / 2, wh = 3.1, top = .4 + wh, GR = M("#5f9a78"), CR = M("#fdeecb"); MAPB.push([x, z, w, d, "#7fb894"]);
  const BC = ["#d9694f", "#e8b24a", "#5f9a78", "#5a8fc0", "#b584b4", "#e79a6a"];
  withBase(x, Y_UP, z, 0, () => {
    put(RB(w + .5, .4, d + .5, .1), M("#cdb896"), 0, .2, 0);
    put(RB(w, wh, d, .18), CR, 0, .4 + wh / 2, 0); put(RB(w + .14, .18, d + .14, .06), GR, 0, .5, 0);
    // やね：ひらいて ふせた 大きな 絵本
    const a = .5, hw = w / 2 + .45, L = hw / Math.cos(a), rise = Math.tan(a) * hw;
    const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, rise - .22); tri.closePath();
    put(new THREE.ExtrudeGeometry(tri, { depth: d - .1, bevelEnabled: false }), CR, 0, top - .02, -d / 2 + .05, { own: true });
    [-1, 1].forEach(s => { put(RB(L, .16, d + .9, .06), M("#d9694f"), s * hw / 2, top + rise / 2 + .2, .1, { r: [0, 0, -s * a] }); put(RB(L - .16, .12, d + .7, .04), M("#fffaf0"), s * (hw / 2 - .05), top + rise / 2 + .06, .1, { r: [0, 0, -s * a] }); });
    put(CYL(.17, .17, d + .9, 12), M("#b8513c"), 0, top + rise + .2, .1, { r: [Math.PI / 2, 0, 0] });
    // 入口と まど（まどの 中に 本）
    put(RB(1.15, 1.95, .16, .12), M("#5a8fc0"), 0, .4 + .98, fz + .04); put(RB(.62, .74, .05, .04), mGlass, 0, 1.75, fz + .13, { cast: false }); put(SPH(.06, 8, 6), M("#e8c060", { p: { map: null } }), .4, 1.25, fz + .16);
    put(RB(1.7, .16, .9, .06), M("#cdb896"), 0, .08, fz + .45);
    [-1, 1].forEach(s => { const wx = s * 1.5; put(RB(1.22, 1.3, .14, .05), GR, wx, 1.72, fz + .02); put(RB(1, 1.08, .06, .02), M("#fff3d0"), wx, 1.72, fz + .07, { cast: false });
      [1.22, 1.76].forEach((y, r) => { put(RB(1.04, .06, .2, .02), WOODD, wx, y, fz + .14); for (let i = 0; i < 5; i++) put(RB(.15, .34 + (i * 7 + r * 3) % 4 * .03, .14, .02), M(BC[(i + r * 2 + (s > 0 ? 3 : 0)) % 6]), wx - .38 + i * .19, y + .2, fz + .15, { cast: false, r: [0, 0, i === 4 ? .16 : 0] }); }); });
    // ひさし（しましま）
    for (let i = 0; i < 9; i++) put(RB(.52, .1, .95, .04), M(i % 2 ? "#fffaf0" : "#5f9a78"), -2.08 + i * .52, 2.68, fz + .46, { r: [.34, 0, 0] });
    // かんばん
    put(RB(3.5, 1.02, .16, .09), GR, 0, 3.5, fz + .22); put(new THREE.PlaneGeometry(3.28, .82), ehonSign(384, 96, g => { g.fillStyle = "#5a3e26"; g.font = "900 46px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("えほんやさん", 220, 51);
      [["#d9694f", -1], ["#e8b24a", 1]].forEach(([c, s]) => { g.fillStyle = c; g.beginPath(); g.moveTo(44, 30); g.quadraticCurveTo(44 + s * 16, 18, 44 + s * 32, 24); g.lineTo(44 + s * 32, 70); g.quadraticCurveTo(44 + s * 16, 64, 44, 76); g.closePath(); g.fill(); }); }), 0, 3.5, fz + .31, { own: true, cast: false });
    // よこの まどと、店さきの 本の 台
    [-1, 1].forEach(s => withBase(s * (w / 2 + .02), 1.95, 0, s * Math.PI / 2, () => { put(RB(1.1, 1.2, .12, .05), GR, 0, 0, 0); put(RB(.86, .96, .06, .02), mGlass, 0, 0, .05, { cast: false }); }));
    withBase(1.65, 0, fz + 1.05, 0, () => { put(RB(1.15, .5, .62, .05), WOOD, 0, .25, 0); for (let i = 0; i < 4; i++) put(RB(.24, .34, .07, .02), M(BC[(i * 2 + 1) % 6]), -.4 + i * .27, .64, 0, { r: [-.25, 0, 0] }); });
    withBase(-1.7, 0, fz + .95, 0, () => { [["#5a8fc0", .62, .1], ["#e8b24a", .56, -.12], ["#d9694f", .5, .2]].forEach(([c, b, r], i) => { put(RB(b, .13, b * .76, .03), M(c), 0, .08 + i * .14, 0, { r: [0, r, 0] }); }); });
  });
  obB(x - w / 2 - .25, x + w / 2 + .25, z - d / 2 - .25, z + fz + .2); obC(x + 1.65, z + fz + 1.05, .6); obC(x - 1.7, z + fz + .95, .4);
  ehonDoor = new V3(x, Y_UP, z + fz + 1.3); }
/* 2026-12-18 クラゲの おばけやしき（試験版だけ・ためし）：通りの 左はし。むらさきの かべ・かたむいた やね・ひかる まるい まど・クラゲの ちょうちん。こわすぎず、絵本の 家 */
function obakeHouse(x, z) {   // 2026-12-18 セカンド・エンパイア様式（2だんに おれた マンサード屋根・塔・やねの まど・鉄の かざり）を、海の 家らしく やわらかく
  const w = 5.2, d = 3.8, fz = d / 2, f1 = 2.05, wh = f1 * 2, top = .4 + wh, tz = fz - .2, tf = tz + .85,
    WL = M("#9282b4"), TRIM = M("#f4ecf6"), IRON = M("#2e2840"), DOOR = M("#4a3460"), SHUT = M("#5e4c86"),
    GL = M("#ffe08a", { k: "obkglow", p: { emissive: new THREE.Color("#ffd060"), emissiveIntensity: .9 } }),
    JL = M("#e8d8ff", { k: "obklamp", p: { emissive: new THREE.Color("#b8a0ff"), emissiveIntensity: .7 } }),
    SC = M("#ffffff", { k: "obkscale", p: { map: noiseTex("#4e4278", (g, S) => { for (let y = 0, r = 0; y < S + 16; y += 14, r++) for (let i = -1; i < 9; i++) { const cx = i * 32 + (r % 2) * 16; g.fillStyle = ["#5a4c88", "#4a3e74", "#544680"][(i + r * 2 + 9) % 3]; g.beginPath(); g.arc(cx, y, 15, 0, Math.PI); g.fill(); g.strokeStyle = "rgba(255,240,255,.22)"; g.lineWidth = 2; g.beginPath(); g.arc(cx, y, 13, .3, Math.PI - .3); g.stroke(); } }, 128), roughness: .8 }, uvs: .9 });
  const frus = k => G("mans" + k, () => { let g = new THREE.CylinderGeometry(Math.SQRT1_2 * k, Math.SQRT1_2, 1, 4, 1); g.rotateY(Math.PI / 4); g = g.toNonIndexed(); g.computeVertexNormals(); return g; });
  MAPB.push([x, z, w, d, "#8a7ab0"]);
  withBase(x, Y_UP, z, 0, () => {
    put(RB(w + .5, .4, d + .5, .1), M("#a898b8"), 0, .2, 0);
    // からだ：2かいだて。かいの さかいめと のきの かざり
    put(RB(w, wh, d, .14), WL, 0, .4 + wh / 2, 0); put(RB(w + .12, .16, d + .12, .05), TRIM, 0, .4 + f1, 0); put(RB(w + .44, .24, d + .44, .08), TRIM, 0, top + .1, 0);
    for (let i = -2; i <= 2; i++) if (i) put(RB(.14, .3, .26, .04), TRIM, i * 1.15, top - .14, fz + .12);
    // マンサード屋根：うろこの かわらの きゅうな 下の だん ＋ ゆるい 上の だん ＋ 鉄の かざり
    put(frus(.8), SC, 0, top + .22 + .65, 0, { s: [w + .3, 1.3, d + .3] }); put(frus(.6), M("#3e3460"), 0, top + .22 + 1.3 + .14, 0, { s: [(w + .3) * .8, .28, (d + .3) * .8] });
    const ct = top + .22 + 1.3 + .28, cw = (w + .3) * .48, cd = (d + .3) * .48;
    put(RB(cw * 2, .06, .06, .02), IRON, 0, ct + .02, cd); put(RB(cw * 2, .06, .06, .02), IRON, 0, ct + .02, -cd);
    for (let i = -6; i <= 6; i++) { put(CONE(.05, .24, 4), IRON, i * cw / 6.5, ct + .14, cd); put(SPH(.045, 6, 4), IRON, i * cw / 6.5, ct + .3, cd); }
    // やねの まど（ドーマー）：まるい あたまで、1つは あかりが ついて いる
    [-1.65, 1.65].forEach((dx, i) => { const zz = fz + .05, yy = top + .95;
      put(RB(.86, .82, .7, .06), TRIM, dx, yy, zz); put(CYL(.43, .43, .72, 14), TRIM, dx, yy + .41, zz, { r: [Math.PI / 2, 0, 0] }); put(CYL(.47, .47, .6, 14), SC, dx, yy + .47, zz - .08, { r: [Math.PI / 2, 0, 0] });
      put(RB(.5, .6, .06, .05), i ? GL : M("#3a3458"), dx, yy + .05, zz + .36, { cast: false }); put(CYL(.25, .25, .06, 12), i ? GL : M("#3a3458"), dx, yy + .35, zz + .36, { r: [Math.PI / 2, 0, 0], cast: false }); });
    // まど：上が まるい 細長い まど。よろい戸が 1まい かたむいて いる
    const win = (wx, wy, lit, tilt) => { put(RB(.82, 1.2, .1, .05), TRIM, wx, wy, fz + .04); put(CYL(.41, .41, .1, 14), TRIM, wx, wy + .6, fz + .04, { r: [Math.PI / 2, 0, 0] });
      put(RB(.6, 1.02, .06, .04), lit ? GL : mGlass, wx, wy, fz + .09, { cast: false }); put(CYL(.3, .3, .06, 14), lit ? GL : mGlass, wx, wy + .52, fz + .09, { r: [Math.PI / 2, 0, 0], cast: false });
      put(RB(.06, 1.4, .05, .02), TRIM, wx, wy + .1, fz + .13); put(RB(.62, .05, .05, .02), TRIM, wx, wy + .1, fz + .13);
      [-1, 1].forEach(s => put(RB(.3, 1.16, .06, .03), SHUT, wx + s * .58, wy + (tilt && s > 0 ? -.1 : 0), fz + .1, { r: [0, 0, tilt && s > 0 ? -.2 : 0] })); };
    win(-1.75, 1.35, true, false); win(1.75, 1.35, false, true); win(-1.75, .4 + f1 + .95, false, false); win(1.75, .4 + f1 + .95, true, false);
    // まん中の 塔：まるい まどと、もっと 高い マンサード屋根。てっぺんに クラゲの かざみ
    const th = wh + 1.5; put(RB(1.7, th, 1.7, .1), WL, 0, .4 + th / 2, tz); put(RB(1.84, .14, 1.84, .05), TRIM, 0, .4 + f1, tz); put(RB(1.95, .2, 1.95, .06), TRIM, 0, .4 + th + .1, tz);
    put(CYL(.36, .36, .1, 18), TRIM, 0, .4 + th - .6, tf + .02, { r: [Math.PI / 2, 0, 0] }); put(CYL(.27, .27, .1, 18), GL, 0, .4 + th - .6, tf + .05, { r: [Math.PI / 2, 0, 0], cast: false });
    win(0, .4 + f1 + .95, true, false);
    const tt = .4 + th + .2; put(frus(.55), SC, 0, tt + .8, tz, { s: [1.95, 1.6, 1.95] }); put(frus(.5), M("#3e3460"), 0, tt + 1.6 + .1, tz, { s: [1.07, .2, 1.07] });
    put(CYL(.025, .03, .9, 6), IRON, 0, tt + 2.1, tz); put(SPH(.06, 8, 6), IRON, 0, tt + 1.8, tz);
    put(SPH(.2, 12, 8, 0, TAU, 0, Math.PI / 2), JL, 0, tt + 2.45, tz, { cast: false }); [-.1, 0, .1].forEach(o => put(CYL(.012, .012, .3, 4), JL, o, tt + 2.3, tz, { cast: false }));
    // 入口：まるい 戸と、柱の ある ポーチ。ポーチの 上は 鉄の てすりの バルコニー
    put(RB(1.0, 1.65, .14, .06), DOOR, 0, .4 + .82, tf + .02); put(CYL(.5, .5, .14, 16), DOOR, 0, .4 + 1.62, tf + .02, { r: [Math.PI / 2, 0, 0] }); put(RB(.05, 1.6, .05, .02), M("#2e2440"), 0, 1.2, tf + .1);
    [-.16, .16].forEach(s => put(SPH(.055, 8, 6), M("#e8c060"), s, 1.3, tf + .13));
    put(RB(1.4, .3, .16, .05), TRIM, 0, .4 + 2.0, tf + .04);
    const pz = tf + .65; put(RB(2.7, .2, 1.4, .06), TRIM, 0, .4 + f1 - .02, pz - .05); [-1.15, 1.15].forEach(s => { put(CYL(.1, .12, f1 - .1, 10), TRIM, s, .4 + (f1 - .1) / 2, pz + .45); put(RB(.3, .12, .3, .03), TRIM, s, .46, pz + .45); });
    put(RB(2.6, .06, .06, .02), IRON, 0, .4 + f1 + .55, pz + .58); [-1.27, 1.27].forEach(s => put(RB(.06, .06, 1.2, .02), IRON, s, .4 + f1 + .55, pz));
    for (let i = -6; i <= 6; i++) put(RB(.035, .5, .035, .01), IRON, i * .21, .4 + f1 + .33, pz + .58);
    [-1, 1].forEach(s => { put(RB(.035, .5, .035, .01), IRON, s * 1.27, .4 + f1 + .33, pz - .3); put(RB(.035, .5, .035, .01), IRON, s * 1.27, .4 + f1 + .33, pz + .2); });
    put(RB(1.8, .16, .7, .05), M("#a898b8"), 0, .08, pz + .9); put(RB(1.4, .16, .5, .05), M("#a898b8"), 0, -.02, pz + 1.35);
    // かんばん（バルコニーの まえ）
    put(RB(2.5, .66, .1, .06), DOOR, 0, .4 + f1 + .3, pz + .66); put(new THREE.PlaneGeometry(2.34, .52), ehonSign(384, 86, g => { g.fillStyle = "#4a3460"; g.font = "900 42px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("おばけやしき", 216, 46);
      g.fillStyle = "#b8a0ff"; g.beginPath(); g.arc(40, 40, 18, Math.PI, 0); g.closePath(); g.fill(); g.strokeStyle = "#b8a0ff"; g.lineWidth = 4; g.lineCap = "round"; [29, 40, 51].forEach(xx => { g.beginPath(); g.moveTo(xx, 42); g.quadraticCurveTo(xx + 4, 56, xx, 72); g.stroke(); }); }), 0, .4 + f1 + .3, pz + .72, { own: true });
    // クラゲの ちょうちん（ポーチの 柱）と、足もとの 海そう
    [-1, 1].forEach(s => { put(CYL(.015, .015, .4, 4), IRON, s * 1.15, .4 + f1 - .32, pz + .45); put(SPH(.2, 12, 8, 0, TAU, 0, Math.PI / 2), JL, s * 1.15, .4 + f1 - .6, pz + .45, { cast: false });
      [-.2, 0, .2].forEach((o, k) => put(CONE(.1, .7 + k * .2, 5), M("#4f8a5e"), s * (w / 2 - .25) + o, .4 + .35 + k * .1, fz + .35, { r: [0, 0, o * 1.2] })); });
  });
  obB(x - w / 2 - .25, x + w / 2 + .25, z - d / 2 - .25, z + fz + .2); obB(x - 1.45, x + 1.45, z + fz, z + tf + 1.25 - .1);
  obakeDoor = new V3(x, Y_UP, z + tf + 2.6); }

/* ================= うみの がっこう（2026-12-12 さかな クイズ） ================= */
var schoolDoor;
function schoolSign() { const [c, g] = mk(320, 96); g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(4, 4, 312, 88, 20); g.fill(); g.strokeStyle = "#3e8ec8"; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#5a3e26"; g.font = "900 31px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("うみの がっこう", 190, 50);
  g.fillStyle = "#e8a23a"; g.strokeStyle = "#a8661a"; g.lineWidth = 3; g.beginPath(); g.ellipse(46, 50, 17, 11, 0, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.moveTo(31, 50); g.lineTo(19, 40); g.lineTo(19, 60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(54, 47, 4.2, 0, TAU); g.fill(); g.fillStyle = "#222"; g.beginPath(); g.arc(55, 47, 2.2, 0, TAU); g.fill();
  return new THREE.MeshStandardMaterial({ map: tex(c), roughness: .6 }); }
function school(x, z) { const w = 4.2, d = 3.6, fz = d / 2, wh = 3, top = .4 + wh, a = .5, half = d / 2 + .35, rise = Math.tan(a) * half; MAPB.push([x, z, w, d, "#7cc4b0"]);
  withBase(x, Y_UP, z, 0, () => {
    put(RB(w + .6, .4, d + .6, .1), M("#cdb896"), 0, .2, 0);
    put(RB(w, wh, d, .16), M("#fff3c8"), 0, .4 + wh / 2, 0);
    put(RB(w + .16, .2, d + .16, .07), M("#3e8ec8"), 0, top + .02, 0); put(RB(w + .16, .18, d + .16, .06), M("#3e8ec8"), 0, .5, 0);
    // 三角の やね（前と うしろ）と 三角の かべ
    const sl = half / Math.cos(a);
    [1, -1].forEach(sg => put(RB(w + .6, .2, sl, .06), M("#e2674c"), 0, top + .1 + rise / 2, sg * half / 2, { r: [sg * a, 0, 0] }));
    const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, rise - .05); tri.closePath();
    put(new THREE.ShapeGeometry(tri), M("#fff3c8"), 0, top + .1, fz - .02, { own: true, cast: false }); put(new THREE.ShapeGeometry(tri), M("#fff3c8"), 0, top + .1, -fz + .02, { own: true, cast: false, r: [0, Math.PI, 0] });
    // がっこうの 正面の 時計（本当の 時こくで うごく）と かねの とう
    put(CYL(.3, .3, .1, 20), M("#3e8ec8"), 0, top + .62, fz + .02, { r: [Math.PI / 2, 0, 0] }); put(CYL(.22, .22, .06, 20), mGlass, 0, top + .62, fz + .06, { r: [Math.PI / 2, 0, 0], cast: false });
    // 時計の とう（正面に 大きな 時計）
    put(RB(1.2, 1.2, 1.2, .08), M("#fffaf0"), 0, top + rise + .5, 0); put(RB(1.3, .14, 1.3, .05), M("#3e8ec8"), 0, top + rise + 1.12, 0);
    put(CYL(.5, .5, .08, 28), M("#3e8ec8"), 0, top + rise + .5, .6, { r: [Math.PI / 2, 0, 0] });
    put(new THREE.CircleGeometry(.44, 32), schoolClockFace(), 0, top + rise + .5, .65, { own: true, cast: false });
    put(CYL(0, .98, .85, 4), M("#3e8ec8"), 0, top + rise + 1.6, 0, { r: [0, Math.PI / 4, 0] }); put(SPH(.1, 10, 8), M("#e8a23a"), 0, top + rise + 2.06, 0);
    // とびら（青い 2まい）と かいだん、まど
    put(RB(1.5, 2.05, .16, .1), M("#3e8ec8"), 0, .4 + 1.02, fz + .04); put(RB(.06, 1.95, .05, .02), M("#2a6a9a"), 0, .4 + 1.02, fz + .13);
    [-.2, .2].forEach(dx => put(SPH(.06, 8, 6), M("#e8c060", { p: { map: null, metalness: .4, roughness: .3 } }), dx, 1.4, fz + .17));
    put(RB(2.4, .16, 1.2, .06), M("#cdb896"), 0, .08, fz + .6);
    const win = (wx, wy, wz, ry) => withBase(wx, wy, wz, ry, () => { put(RB(.9, .9, .1, .04), M("#fffaf0"), 0, 0, 0); put(RB(.72, .72, .06, .03), mGlass, 0, 0, .04, { cast: false }); put(RB(.06, .72, .08, .02), M("#fffaf0"), 0, 0, .06); put(RB(.72, .06, .08, .02), M("#fffaf0"), 0, 0, .06); });
    [-1.45, 1.45].forEach(wx => win(wx, 1.75, fz + .02, 0)); [-.9, .9].forEach(wz => { win(w / 2 + .02, 1.9, wz, Math.PI / 2); win(-w / 2 - .02, 1.9, wz, -Math.PI / 2); });
    // かんばん（とびらの 上）
    put(RB(2.8, .9, .1, .05), M("#3e8ec8"), 0, 2.95, fz + .05); put(new THREE.PlaneGeometry(2.6, .78), schoolSign(), 0, 2.95, fz + .12, { own: true, cast: false });
  });
  obB(x - w / 2 - .3, x + w / 2 + .3, z - d / 2 - .3, z + fz + .2);
  schoolDoor = new V3(x, Y_UP, z + fz + 1.45);
  // 時計の はり（うごくので べつの もの）
  const hand = (len, wid, col) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(wid, len, .03), new THREE.MeshStandardMaterial({ color: col, roughness: .5 })); m.position.y = len / 2 - .04; g.add(m); g.position.set(x, Y_UP + top + rise + .5, z + .68); S.add(g); return g; };
  schoolClock = { h: hand(.24, .055, "#5a3e26"), m: hand(.35, .04, "#5a3e26"), s: hand(.38, .016, "#e2674c") };
  // 100てんの ごほうび「さかなの はた」：かねの とうから 前の はしらへ ロープを はる（運動会の 万国旗みたいに）
  const pole = (px, pz) => { withBase(x + px, Y_UP, z + pz, 0, () => { put(CYL(.06, .07, 3.7, 8), M("#fffaf0"), 0, 1.85, 0); put(SPH(.12, 10, 8), M("#e8a23a"), 0, 3.75, 0); }); obC(x + px, z + pz, .2); };
  const tw = [x, Y_UP + top + rise + 1.1, z];
  schoolRopes = [];
  [[-3.3, fz + 1.7], [3.3, fz + 1.7], [-2.9, -d / 2 - .9], [2.9, -d / 2 - .9]].forEach(([px, pz]) => { pole(px, pz);
    const a = new V3(...tw), b = new V3(x + px, Y_UP + 3.65, z + pz), pts = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16, p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * .32; pts.push(p); }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#8a6a4a" })); S.add(line);
    schoolRopes.push({ a, b }); });
  schoolFlagsRefresh();
}
var schoolClock, schoolRopes = [], schoolFlagG = null, schoolFlagIds = "";
function schoolClockFace() { const [c, g] = mk(256, 256); g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill();
  g.fillStyle = "#5a3e26"; g.font = "900 34px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) { const a = i / 12 * TAU; g.fillText(String(i), 128 + Math.sin(a) * 96, 130 - Math.cos(a) * 96); }
  g.fillStyle = "#e8a23a"; for (let i = 0; i < 60; i++) if (i % 5) { const a = i / 60 * TAU; g.beginPath(); g.arc(128 + Math.sin(a) * 116, 128 - Math.cos(a) * 116, 2.4, 0, TAU); g.fill(); }
  g.fillStyle = "#e2674c"; g.beginPath(); g.arc(128, 128, 9, 0, TAU); g.fill();
  return new THREE.MeshStandardMaterial({ map: tex(c), roughness: .5 }); }
function schoolClockTick() { if (!schoolClock) return; const d = new Date(), sec = d.getSeconds() + d.getMilliseconds() / 1000, mi = d.getMinutes() + sec / 60, hr = (d.getHours() % 12) + mi / 60;
  schoolClock.h.rotation.z = -hr / 12 * TAU; schoolClock.m.rotation.z = -mi / 60 * TAU; schoolClock.s.rotation.z = -Math.floor(sec) / 60 * TAU; }
// はたを ならべなおす（クイズで 100てんを とった あとにも よぶ）
function schoolFlagIdList() { const out = []; const add = l => (l || []).forEach(id => { if (!out.includes(id)) out.push(id); });
  try { const p = players[cur]; add(p && p.quiz && p.quiz.flags); } catch (e) {}
  try { const q = JSON.parse(localStorage.getItem("umiQuizRec:" + cur) || "null"); add(q && q.flags); } catch (e) {}   // この端末の 控え
  return out; }
function schoolFlagsRefresh() {
  if (!schoolRopes.length) return; const ids = schoolFlagIdList().slice(0, 40), key = ids.join(","); if (key === schoolFlagIds) return; schoolFlagIds = key;
  if (schoolFlagG) { S.remove(schoolFlagG); schoolFlagG.traverse(o => { if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } if (o.geometry) o.geometry.dispose(); }); }
  schoolFlagG = new THREE.Group(); S.add(schoolFlagG);
  const per = 10, cols = ["#e2674c", "#3e8ec8", "#e8a23a", "#4aa874", "#e8608a", "#7a66c8"];
  ids.forEach((id, k) => { const r = schoolRopes[Math.floor(k / per)]; if (!r) return; const i = k % per, t = (i + .7) / (per + .4);
    const p = r.a.clone().lerp(r.b, t); p.y -= Math.sin(t * Math.PI) * .32;
    const [c, g] = mk(128, 160); const tx = tex(c), col = cols[k % cols.length];
    const draw = img => { g.clearRect(0, 0, 128, 160); g.fillStyle = col; g.beginPath(); g.moveTo(4, 4); g.lineTo(124, 4); g.lineTo(64, 156); g.closePath(); g.fill();
      g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(64, 56, 46, 0, TAU); g.fill(); if (img) g.drawImage(img, 14, 26, 100, 62); tx.needsUpdate = true; };
    draw(null);
    try { const s = (typeof byId === "function" ? byId(id) : SHARKS.find(x => x.id === id)); if (s) { const im = new Image(); im.onload = () => draw(im); let sv = creatureSVG(s, { nobg: true }); if (!/xmlns=/.test(sv)) sv = sv.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(sv); } } catch (e) {}
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.56, .7), new THREE.MeshStandardMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, roughness: .7 }));
    m.position.set(p.x, p.y - .36, p.z); m.userData.ph = k * 1.3; schoolFlagG.add(m); });
}

/* ================= 時計塔・風車・大きな木 ================= */
withBase(0, Y_UP, -13.5, 0, () => {
  put(G("twb", () => new THREE.CylinderGeometry(2.3, 2.5, .5, 28)), M("#cdb896"), 0, .25, 0);
  put(RB(2.6, 7.2, 2.6, .16), M("#fff4e0"), 0, 4.1, 0);
  [1.6, 4.4, 7.4].forEach(y => put(RB(2.85, .22, 2.85, .08), M("#e2674c"), 0, y, 0));
  const face = G("clk", () => { const [c, g] = mk(256, 256); g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fill(); g.strokeStyle = "#a8744a"; g.lineWidth = 14; g.stroke();
    g.fillStyle = "#5a3e26"; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.arc(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92, i % 3 ? 6 : 11, 0, TAU); g.fill(); }
    g.lineCap = "round"; g.strokeStyle = "#5a3e26"; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 50, 128 - 30); g.stroke(); g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 20, 128 - 80); g.stroke();
    const m = new THREE.MeshStandardMaterial({ map: tex(c), roughness: .4, transparent: true }); return m; });
  [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2; put(new THREE.CircleGeometry(.9, 32), face, Math.sin(a) * 1.33, 6, Math.cos(a) * 1.33, { r: [0, a, 0], own: true, cast: false }); });
  put(RB(2.3, 1.8, 2.3, .12), M("#fff4e0"), 0, 8.4, 0);
  [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2; put(RB(.8, 1.2, .1, .05), mGlass, Math.sin(a) * 1.16, 8.4, Math.cos(a) * 1.16, { r: [0, a, 0] }); });
  const cone = CONE(2.1, 3, 4); put(cone, M("#3e8ec8"), 0, 10.8, 0, { r: [0, Math.PI / 4, 0] });
  put(CYL(.05, .05, 1.2, 6), DARK, 0, 12.8, 0); put(RB(.7, .45, .05, .04), M("#ffd84a"), .38, 13.1, 0);
});
obC(0, -13.5, 2.4);
const windmill = (() => { const x = -12, z = -27.5;
  withBase(x, Y_HILL, z, .3, () => { put(G("wmb", () => new THREE.CylinderGeometry(1.15, 1.75, 5.5, 20)), M("#fff4e0"), 0, 2.75, 0);
    put(RB(1, 1.7, .2, .1), M("#c8543a"), 0, .95, 1.62, { r: [-.08, 0, 0] }); put(RB(.7, .9, .12, .06), mGlass, 0, 3.4, 1.4, { r: [-.08, 0, 0] });
    put(G("wmc", () => new THREE.ConeGeometry(1.6, 2, 20)), M("#e2674c"), 0, 6.5, 0); });
  obC(x, z, 1.9);
  const g = new THREE.Group(); g.position.set(x + Math.sin(.3) * 1.75, Y_HILL + 5.3, z + Math.cos(.3) * 1.75); g.rotation.y = .3; S.add(g);
  const hub = new THREE.Mesh(SPH(.3), M("#a8744a")); hub.castShadow = true; g.add(hub);
  for (let i = 0; i < 4; i++) { const a = new THREE.Group(); a.rotation.z = i * Math.PI / 2; g.add(a); const b = new THREE.Mesh(RB(.75, 3.4, .08, .04), M("#fffaf0")); b.position.y = 2; b.castShadow = true; a.add(b);
    const s = new THREE.Mesh(RB(.12, 3.6, .14, .05), WOODD); s.position.set(-.3, 2, .04); s.castShadow = true; a.add(s); }
  return g; })();
{ const x = 11, z = -27.5;
  put(CYL(.55, .85, 4.4, 14), M("#a8744a"), x, Y_HILL + 2.2, z);
  [[-1.2, 4.4, .2, .9], [1.1, 4.6, -.3, .75]].forEach(b => put(CYL(.2, .3, 2.2, 8), M("#a8744a"), x + b[0] * .5, Y_HILL + b[1] - .6, z + b[2], { r: [0, 0, b[0] > 0 ? -.8 : .8] }));
  seed = 77; for (let i = 0; i < 16; i++) { const a = rr(0, TAU), rad = rr(0, 2.6), y = rr(4.8, 7.6) - rad * .35; put(SPH(rr(1.2, 2), 18, 14), M(i % 3 ? "#f7b6c8" : i % 2 ? "#ffd1dc" : "#f49ab4", { p: { roughness: .8 } }), x + Math.cos(a) * rad, Y_HILL + y, z + Math.sin(a) * rad * .8); }
  obC(x, z, 1); }

/* ================= 木・花・ベンチ・がいとう ================= */
seed = 33;
function tree(x, y, z, s = 1, kind = 0) { MAPT.push([x, z]); const tr = M("#a8744a");
  if (kind === 0) { put(CYL(.16 * s, .24 * s, 1.6 * s, 10), tr, x, y + .8 * s, z); const c = M(["#6cbf5a", "#5aae54", "#84cc66", "#7ac470"][Math.floor(rr(0, 4))], { p: { roughness: .7 } });
    put(SPH(1.05 * s, 18, 14), c, x, y + 2.2 * s, z); put(SPH(.7 * s, 14, 10), c, x + .55 * s, y + 1.9 * s, z + .35 * s); put(SPH(.6 * s, 14, 10), c, x - .5 * s, y + 2.7 * s, z - .1 * s); }
  else { put(CYL(.14 * s, .2 * s, 1 * s, 8), tr, x, y + .5 * s, z); const c = M(["#4a9a62", "#3e8a58"][Math.floor(rr(0, 2))], { p: { roughness: .7 } });
    [[1.1, 1.4, 1.3], [.85, 1.2, 2.1], [.55, 1, 2.8]].forEach(l => put(CONE(l[0] * s, l[1] * s, 14), c, x, y + l[2] * s, z)); }
  obC(x, z, .3 * s); }
[[-24, -18.5], [-17, -18.8], [-10, -19.2], [-4.5, -19.5], [4.5, -19.5], [10, -19.2], [17, -18.8], [24, -18.5], [-24, -10.8], [24, -10.8], [-3.8, -4.8], [3.8, -4.8], [-4.2, -16.5], [4.2, -16.5]].forEach((p, i) => tree(p[0], Y_UP, p[1], rr(.85, 1.15), i % 3 === 2 ? 1 : 0));
[[-22, -24], [-18, -30], [-5, -30], [4, -31], [18, -24], [22, -30], [-24, -31], [16, -31.5], [-7, -24.5]].forEach((p, i) => tree(p[0], Y_HILL, p[1], rr(1, 1.4), i % 2));
// ヤシ（浜）
function palm(x, z) { const y = Y_PROM - (z - 8) * TA - .1, lean = rr(-.12, .12); for (let i = 0; i < 6; i++) put(CYL(.17, .2, .72, 10), M(i % 2 ? "#c8945e" : "#b48050"), x + lean * i * .7, y + .36 + i * .68, z);
  const tx = x + lean * 3.6, ty = y + 4.2; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; put(RB(2.4, .1, .55, .05), M(i % 2 ? "#4aa864" : "#5ab870"), tx + Math.sin(a) * 1.05, ty - .35, z + Math.cos(a) * 1.05, { r: [0, a + Math.PI / 2, -.5] }); }
  put(SPH(.3, 10, 8), M("#8a5a32"), tx, ty - .1, z); obC(x, z, .3); }
[[-20, 9.2], [-12, 9.6], [-4.5, 9], [5, 9.4], [20, 9.2]].forEach(p => palm(p[0], p[1]));
/* ===== クラゲの いりえ（2026-12-13 ほうそくの あそび「クラゲを おうちへ」の 入り口。浜の 西の しおだまり）=====
   うかぶ クラゲは、クリアした 章の 数だけ ふえる（20もん ぜんぶで 7ひき）。うごかない かざりなので 軽い */
const KURAGE_SPOT = { x: 17.5, z: 9.3 };   // 12/13 さんばしの 東へ うつした（ベニさんの 場所と かさならない ように）
{ const { x, z } = KURAGE_SPOT, a = Math.atan(TA), yOf = zz => Y_PROM - (zz - 8) * TA;
  put(CYL(1.3, 1.3, .08, 32), M("#5cc0d8", { k: "kpool", p: { map: null, roughness: .12, transparent: true, opacity: .86, emissive: new THREE.Color("#2a86b0"), emissiveIntensity: .22 } }), x, yOf(z) - .01, z, { r: [a, 0, 0], cast: false });
  put(CYL(.9, .9, .085, 28), M("#3f9fd0", { k: "kpool2", p: { map: null, roughness: .1, transparent: true, opacity: .7 } }), x, yOf(z), z, { r: [a, 0, 0], cast: false });
  for (let i = 0; i < 11; i++) { const t = i / 11 * TAU + .2, rx = x + Math.cos(t) * 1.42, rz = z + Math.sin(t) * 1.42, k = .75 + (i * 37 % 5) / 10;
    put(SPH(.24, 10, 8), M(i % 3 ? "#b8a890" : "#a8987e"), rx, yOf(rz) + .05, rz, { s: [k * 1.2, k * .7, k] }); }
  // 立て札（いりえの おく）
  const [c, g] = mk(320, 112); g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(4, 4, 312, 104, 22); g.fill(); g.strokeStyle = "#5aa9d6"; g.lineWidth = 8; g.stroke();
  g.fillStyle = "#5a3e26"; g.font = "900 36px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("クラゲの いりえ", 186, 58);
  g.fillStyle = "#eaf6ff"; g.strokeStyle = "#7ab8d8"; g.lineWidth = 3; g.beginPath(); g.arc(44, 54, 22, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#f29cc4"; [-9, 0, 9].forEach(d => { g.beginPath(); g.arc(44 + d, 46, 3.6, 0, TAU); g.fill(); });
  g.strokeStyle = "#9cc8e0"; g.lineWidth = 3; [-14, -5, 5, 14].forEach(d => { g.beginPath(); g.moveTo(44 + d, 56); g.quadraticCurveTo(44 + d + 4, 68, 44 + d, 80); g.stroke(); });
  const sz = z - 1.75, sy = yOf(sz);
  put(RB(.14, 1.5, .14, .04), WOODD, x, sy + .75, sz - .08); put(RB(2.1, .82, .1, .05), M("#5aa9d6"), x, sy + 1.45, sz, { r: [-.25, 0, 0] });
  put(new THREE.PlaneGeometry(1.95, .68), new THREE.MeshStandardMaterial({ map: tex(c), roughness: .6 }), x, sy + 1.45 - .013, sz + .056, { own: true, cast: false, r: [-.25, 0, 0] });
  obC(x, z, 1.45); obC(x, sz, .3);
  // クラゲ（クリアした 章の 数。さいごまで クリアで 7ひき。まだ なら うっすら 1ぴき）
  let cl = []; try { cl = (JSON.parse(localStorage.getItem("umiKurage2:" + (opts.pid || "")) || "null") || { c: [] }).c || []; } catch (e) {}
  try { const kp = opts.pid && typeof players !== "undefined" && players[opts.pid]; if (kp && kp.kurage && Array.isArray(kp.kurage.c)) cl = [...new Set(cl.concat(kp.kurage.c))]; } catch (e) {}   // クラウドの クリアも あわせる
  const ch = [3, 7, 11, 15, 19].filter(i => cl.includes(i)).length, n = cl.includes(19) ? 7 : Math.max(1, ch);
  const mJ = M("#f4f9ff", { k: "kjel" + (ch ? "" : "0"), p: { map: null, roughness: .2, transparent: true, opacity: ch ? .82 : .45, emissive: new THREE.Color("#cfe4f6"), emissiveIntensity: .55 } }), mG = M("#f29cc4", { k: "kjelg", p: { map: null, emissive: new THREE.Color("#e07aa8"), emissiveIntensity: .4 } });
  for (let i = 0; i < n; i++) { const t = i / n * TAU + .6, r = n > 1 ? .55 + (i % 2) * .3 : 0, jx = x + Math.cos(t) * r, jz = z + Math.sin(t) * r, jy = yOf(jz) + .12;
    put(SPH(.26, 14, 8), mJ, jx, jy, jz, { s: [1, .55, 1], cast: false }); [0, 1, 2, 3].forEach(q => put(SPH(.035, 6, 4), mG, jx + Math.cos(q * 1.57 + .78) * .07, jy + .05, jz + Math.sin(q * 1.57 + .78) * .07, { cast: false })); }
  if (cl.includes(24)) { const ax = x + 1.05, az = z - .35, ay = yOf(az) + .12;   // 12/13 中級を クリアすると アカクラゲも 1ぴき
    put(SPH(.26, 14, 8), M("#fbe6d6", { k: "kjela", p: { map: null, roughness: .25, transparent: true, opacity: .85, emissive: new THREE.Color("#f0c4a8"), emissiveIntensity: .45 } }), ax, ay, az, { s: [1, .55, 1], cast: false });
    for (let q = 0; q < 8; q++) put(RB(.02, .02, .2, .01), M("#b8402c", { k: "kjelas", p: { map: null } }), ax + Math.cos(q * .785) * .14, ay + .1, az + Math.sin(q * .785) * .14, { r: [0, Math.PI / 2 - q * .785, 0], cast: false }); } }
// がいとう
const LAMPS = [];
function lamp(x, y, z) { put(RB(.16, 2.7, .16, .05), M("#3e5a4a"), x, y + 1.35, z); put(RB(.46, .55, .46, .08), mLamp, x, y + 2.9, z, { cast: false }); put(G("lc", () => new THREE.ConeGeometry(.42, .35, 4)), M("#3e5a4a"), x, y + 3.33, z, { r: [0, Math.PI / 4, 0] }); obC(x, z, .15); LAMPS.push(new V3(x, y + 3.5, z)); }
[-21, -13, -6.5, 6.5, 13, 21].forEach(x => lamp(x, Y_PROM, 6.9));
[-11.5, -4, 4, 11.5].forEach(x => lamp(x, Y_UP, -10.9));
// ベンチ
function bench(x, y, z, ry) { withBase(x, y, z, ry, () => { put(RB(1.9, .14, .55, .05), WOOD, 0, .5, 0); put(RB(1.9, .45, .12, .05), WOOD, 0, .85, -.25); [-.75, .75].forEach(s => put(RB(.12, .5, .5, .04), M("#3e5a4a"), s, .25, 0)); }); obC(x, z, .7); }
bench(-9.5, Y_PROM, 7, 0); bench(-1.5 + 9.5, Y_PROM, 7, 0); bench(0, Y_HILL, -23.4, Math.PI); bench(-16.8, Y_UP, -11.6, 0); bench(16.8, Y_UP, -11.6, 0);
// 屋台
function stall(x, z, col, goods) { withBase(x, Y_PROM, z, 0, () => {
  put(RB(2.8, 1, 1.1, .1), WOOD, 0, .5, 0); put(RB(2.9, .12, 1.25, .05), M("#fffaf0"), 0, 1.04, 0);
  [[-1.3, -.45], [1.3, -.45], [-1.3, .45], [1.3, .45]].forEach(p => put(RB(.12, 2.5, .12, .04), WOODD, p[0], 1.25, p[1]));
  for (let i = 0; i < 6; i++) put(RB(.55, .1, 1.9, .05), i % 2 ? M("#fffaf0") : M(col), -1.375 + i * .55, 2.45, .3, { r: [.28, 0, 0] });
  for (let i = 0; i < 6; i++) put(SPH(.16, 10, 8), i % 2 ? M("#fffaf0") : M(col), -1.375 + i * .55, 2.12, 1.25);
  goods(); }); obB(x - 1.5, x + 1.5, z - .7, z + .7); }
const fishToy = (x, y, z, col) => { put(SPH(.16, 12, 8), M(col), x, y, z, { s: [1.6, 1, .7] }); put(CONE(.12, .2, 4), M(col), x - .3, y, z, { r: [0, 0, Math.PI / 2] }); put(SPH(.03, 6, 4), DARK, x + .14, y + .05, z + .1); };
stall(-17, 3.4, "#e2674c", () => { for (let i = 0; i < 5; i++) fishToy(-1 + i * .5, 1.22, rr(-.2, .2), ["#5ab0e8", "#f2a444", "#e8708a", "#7ac470", "#c79be8"][i]); });
stall(-11.5, 3.4, "#3e8ec8", () => { for (let i = 0; i < 9; i++) put(SPH(.15, 10, 8), M(["#e84a4a", "#ffb02a", "#ffd84a", "#7ac470"][i % 4], { p: { map: null, roughness: .35 } }), -1.05 + (i % 5) * .5, 1.24 + Math.floor(i / 5) * .2, (Math.floor(i / 5) - .5) * .3); });
stall(-6, 3.4, "#4aa874", () => { for (let i = 0; i < 4; i++) { put(CYL(.17, .13, .28, 10), M("#c87a5a"), -1 + i * .66, 1.24, 0); put(SPH(.22, 10, 8), M(["#f27fa0", "#ffd84a", "#c79be8", "#ff9a6a"][i], { p: { map: null } }), -1 + i * .66, 1.5, 0); } });
stall(6.5, 3.4, "#e8a23a", () => { for (let i = 0; i < 5; i++) put(G("shell", () => new THREE.ConeGeometry(.16, .3, 10)), M(["#fff3e2", "#f7b6c8", "#ffd1a0"][i % 3]), -1 + i * .5, 1.26, 0, { r: [Math.PI / 2, 0, 0] }); });
// たる・木箱・花の はち
seed = 51; [[-22.5, -1.05], [-21.4, -1.05], [-13.4, -1.05], [10.8, -1.05], [21.4, -1.05], [22.5, -1.05]].forEach((p, i) => {
  if (i % 2) { put(CYL(.42, .42, .9, 16), WOOD, p[0], Y_PROM + .45, p[1]); put(CYL(.44, .44, .08, 16), DARK, p[0], Y_PROM + .2, p[1]); put(CYL(.44, .44, .08, 16), DARK, p[0], Y_PROM + .7, p[1]); obC(p[0], p[1], .45); }
  else { put(RB(.8, .7, .8, .06), M("#c8945e"), p[0], Y_PROM + .35, p[1], { r: [0, rr(0, 1), 0] }); obC(p[0], p[1], .5); } });
[[-24, -3.6], [-17.8, -3.6], [-11.8, -3.6], [-5.6, -3.6], [5.6, -3.6], [11.8, -3.6], [17.8, -3.6], [24, -3.6]].forEach(p => {
  put(CYL(.4, .3, .55, 12), M("#c87a5a"), p[0], Y_UP + .28, p[1]); for (let i = 0; i < 5; i++) put(SPH(.17, 8, 6), M(["#f27fa0", "#ffd84a", "#fffaf0", "#ff9a6a"][i % 4], { p: { map: null } }), p[0] + rr(-.22, .22), Y_UP + .7 + rr(0, .15), p[1] + rr(-.22, .22)); obC(p[0], p[1], .4); });

/* ================= さんばし・灯台・船・島 ================= */
{ for (let z = 6.6; z < 29.6; z += .46) put(RB(2.1, .12, .4, .04), (Math.round(z * 2.17) % 3) ? WOOD : M("#e2b47a"), 13.2, Y_PIER - .06, z, { ground: true });
  for (let z = 9; z <= 29; z += 2.5) [-1, 1].forEach(s => { put(CYL(.13, .13, 3, 10), WOODD, 13.2 + s * 1.05, Y_PIER - 1.4, z); put(CYL(.15, .15, .7, 10), WOODD, 13.2 + s * 1.05, Y_PIER + .35, z); });
  [-1, 1].forEach(s => put(RB(.1, .1, 20.4, .04), WHITE, 13.2 + s * 1.05, Y_PIER + .5, 19.2)); }
const beam = (() => { const x = 13.2, z = 33;
  seed = 61; for (let i = 0; i < 7; i++) put(G("rk" + i, () => new THREE.DodecahedronGeometry(rr(1.2, 2.2), 1)), M("#a89e9a", { p: { roughness: .9 } }), x + rr(-2, 2), rr(-1, -.2), z + rr(-2, 2));
  put(CYL(1.4, 1.6, 1, 24), M("#cdb896"), x, .5, z);
  for (let i = 0; i < 6; i++) put(CYL(1.08 - i * .07, 1.14 - i * .07, 1.05, 24), M(i % 2 ? "#e2674c" : "#fffaf0"), x, 1.5 + i * 1.05, z);
  put(CYL(.95, .95, .14, 24), DARK, x, 7.75, z); put(CYL(.6, .6, 1.1, 16), mLamp, x, 8.35, z, { cast: false }); put(CONE(.85, 1, 20), M("#e2674c"), x, 9.4, z); put(SPH(.16, 10, 8), M("#ffd84a"), x, 10, z);
  return 0; })();
const boats = [];
function boat(x, z, ry, col) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g);
  const add = (geo, m, px, py, pz, r) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); if (r) o.rotation.set(...r); o.castShadow = true; o.receiveShadow = true; g.add(o); };
  add(RB(1.7, .7, 3.4, .3), M(col), 0, .05, 0); add(RB(1.5, .14, 3.1, .06), WOOD, 0, .36, 0); add(RB(1.1, .9, 1.1, .12), WHITE, 0, .85, -.3); add(RB(1.3, .16, 1.3, .06), M(col), 0, 1.36, -.3);
  add(RB(.08, 2.6, .08, .03), WOODD, 0, 1.5, .8); boats.push({ g, ph: Math.random() * 6 }); }
boat(9.2, 17, .3, "#e2674c"); boat(17.5, 21, -.4, "#3e8ec8"); boat(-9, 16.5, .9, "#4aa874");
seed = 71; [[-60, 70, 12], [-25, 95, 8], [35, 85, 10], [70, 105, 14]].forEach(p => { put(SPH(p[2], 20, 10), M("#7cae8e", { p: { roughness: .9 } }), p[0], -p[2] * .55, p[1], { s: [1.4, 1, 1], cast: false });
  put(SPH(p[2] * .4, 14, 10), M("#6aa07e"), p[0] + p[2] * .4, p[2] * .25, p[1], { cast: false }); });
// 2026-12-16 おかの むこうの まるい 山（島の まんなか）。カメラを ひくく しても、けしきが からっぽに ならない ように
[[-52, -82, 22, "#8cbc7a"], [-20, -104, 30, "#7fb086"], [14, -86, 18, "#94c27c"], [44, -100, 28, "#7fb086"], [-88, -100, 28, "#7fb086"], [84, -88, 22, "#8cbc7a"]].forEach(p => put(SPH(p[2], 32, 14), M(p[3], { p: { roughness: .95 } }), p[0], 1, p[1], { s: [1.7, .46, .7], cast: false }));

/* ================= 港と 行き来する 船・港の 町（2026-12-16 試験版だけ） ================= */
// うごく ものの 部品を 1つに まとめる（色は 頂点に うつす）。描く 回数が ふえて 重く ならない ように
const mVC = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, side: THREE.DoubleSide });
function bakeGroup(g) { const P = [], N = [], C = [], gone = [];
  for (const o of g.children) { if (!o.isMesh || o.material.alphaTest || o.material === mLamp) continue; o.updateMatrix(); const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.applyMatrix4(o.matrix); const p = q.attributes.position.array, n = q.attributes.normal.array, c = o.material.color; for (let i = 0; i < p.length; i++) { P.push(p[i]); N.push(n[i]); } for (let i = 0; i < p.length / 3; i++) C.push(c.r, c.g, c.b); gone.push(o); q.dispose(); }
  if (!gone.length) return g; gone.forEach(o => g.remove(o)); const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); b.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  const m = new THREE.Mesh(b, mVC); m.castShadow = m.receiveShadow = true; g.add(m); return g; }
function ferry(x, z, ry) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g);
  const add = (geo, m, px, py, pz, r) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); if (r) o.rotation.set(...r); o.castShadow = true; o.receiveShadow = true; g.add(o); }, BL = M("#2a6a9a"), RD = M("#e2674c");
  add(RB(2, 1, 5.2, .45), BL, 0, .2, 0); add(RB(1.9, .2, 5, .09), WHITE, 0, .72, 0); add(RB(1.4, 1, 2.6, .16), WHITE, 0, 1.25, -.5); add(RB(1.6, .16, 2.9, .07), RD, 0, 1.82, -.5); add(RB(1, .7, 1, .12), WHITE, 0, 2.2, .1); add(RB(1.15, .12, 1.15, .05), RD, 0, 2.6, .1);
  add(CYL(.27, .3, .9, 14), RD, 0, 2.3, -1.2); add(CYL(.28, .28, .18, 14), WHITE, 0, 2.5, -1.2);
  [-1, 1].forEach(s => { [-1.3, -.5, .3].forEach(pz => add(CYL(.2, .2, .06, 14), mGlass, s * .72, 1.3, pz, [0, 0, Math.PI / 2])); add(G("ring", () => new THREE.TorusGeometry(.22, .07, 8, 16)), M("#ff8a4a"), s * 1.02, .45, 1.3, [0, Math.PI / 2, 0]); });
  add(RB(.07, 1.5, .07, .03), WOODD, 0, 1.5, 2); bakeGroup(g); boats.push({ g, ph: 1 }); }
let PB = null;
if (PORT) { delete S.add; MUTE = false; boats.length = CHIM.length = 0; hallNotes = [];
  PB = PORT.build({ THREE, S, root, put, withBase, M, RB, SPH, CYL, CONE, BOX, G, obB, obC, mk, tex, noiseTex, mGlass, mLamp, WOOD, WOODD, WHITE, DARK, slab, boats, CHIM, RAYT, rr, rq, clamp, lerp, V3, TAU, lamp, bench, ferry, bakeGroup, setSeed: n => { seed = n; }, at: opts.at, go: k => { if (!alive) return; stop(); if (opts.onShop) opts.onShop(k); }, snd: () => (AC && soundOn && master && noiseBuf ? { AC, out: master, noise: noiseBuf } : null) }); }
else if (SHIP_OK) ferry(10.55, 22.4, 0);

/* ================= 空・海・光 ================= */
const cv = $("#twn-cv");
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, stencil: true, powerPreference: "high-performance" });
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
let light = false, QL = 2, lowCnt = 0; try { if (localStorage.getItem("toyLight") === "1") QL = 0; } catch (e) {}
const HORIZ = new THREE.Color(PORT ? PORT.sky[2] : "#fbe4c6");
S.fog = PORT ? new THREE.Fog(HORIZ, PORT.fog[0], PORT.fog[1]) : new THREE.Fog(HORIZ, 38, 130);
{ const g = new THREE.SphereGeometry(300, 32, 16), p = g.attributes.position, col = [], c = new THREE.Color(), top = new THREE.Color(PORT ? PORT.sky[0] : "#78b8e6"), mid = new THREE.Color(PORT ? PORT.sky[1] : "#b8dcef"), low = HORIZ;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 300; if (y > .12) c.lerpColors(mid, top, Math.min(1, (y - .12) / .5)); else c.lerpColors(low, mid, clamp((y + .02) / .14, 0, 1)); col.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); S.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, toneMapped: false }))); }
const glowT = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,250,225,1)"); gr.addColorStop(.25, "rgba(255,225,170,.55)"); gr.addColorStop(1, "rgba(255,200,140,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
const sunSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); sunSpr.scale.set(90, 90, 1); sunSpr.position.set(-120, 75, 200); S.add(sunSpr);
const hemi = new THREE.HemisphereLight(0xd8ecff, 0xd8b088, 1.25); S.add(hemi);
const sun = new THREE.DirectionalLight(PORT ? PORT.sun : 0xffe2b8, 3.1); sun.castShadow = true; S.add(sun); S.add(sun.target);
sun.shadow.camera.left = -17; sun.shadow.camera.right = 17; sun.shadow.camera.top = 17; sun.shadow.camera.bottom = -17; sun.shadow.camera.near = 1; sun.shadow.camera.far = 80; sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; sun.shadow.radius = 4;
const SUN_OFF = new V3(-14, 24, 18);
// 海
const waterU = { uTime: { value: 0 } };
const waterT = noiseTex("#ffffff", (g, Sz) => { for (let i = 0; i < 140; i++) { g.strokeStyle = "rgba(255,255,255," + rr(.25, .6) + ")"; g.lineWidth = rr(2, 4); const x = rr(0, Sz), y = rr(0, Sz); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 5, x + 16, y); g.quadraticCurveTo(x + 24, y + 5, x + 32, y); g.stroke(); } });
const water = (() => { const g = new THREE.PlaneGeometry(400, 300, 160, 120); g.rotateX(-Math.PI / 2);
  const t = waterT.clone(); t.needsUpdate = true; t.repeat.set(60, 45);
  const m = new THREE.MeshStandardMaterial({ color: PORT ? PORT.sea : "#3fb0d8", roughness: .18, metalness: 0, transparent: true, opacity: PORT ? .95 : .86, map: t });   // 港は 岸かべの 下の 四角い 段が 上から 見えない ように、すこし こく
  m.onBeforeCompile = sh => { sh.uniforms.uTime = waterU.uTime; sh.vertexShader = "uniform float uTime;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vec4 wp = modelMatrix * vec4(position,1.); transformed.y += sin(wp.x*.42+uTime*1.1)*.06 + sin(wp.z*.55-uTime*.9)*.05 + sin((wp.x+wp.z)*.9+uTime*1.7)*.025;"); };
  const w = new THREE.Mesh(g, m); w.position.set(0, -.02, 150); w.receiveShadow = true; S.add(w); return w; })();
const foamT = noiseTex("rgba(0,0,0,0)", (g, Sz) => { g.clearRect(0, 0, Sz, Sz); for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(255,255,255," + rr(.6, 1) + ")"; g.beginPath(); g.ellipse(rr(0, Sz), Sz / 2 + rr(-18, 18), rr(6, 22), rr(4, 9), 0, 0, TAU); g.fill(); } }, 256);
const foams = [0, 1].map(i => { const t = foamT.clone(); t.needsUpdate = true; t.repeat.set(12, 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(80, .9), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .8 }));
  m.rotation.x = -Math.PI / 2 + Math.atan(TA); S.add(m); if (PORT) m.geometry.translate(PORT.foamX, 0, 0); return { m, t, ph: i * Math.PI }; });

if (PORT && PORT.indoor) { water.visible = false; foams.forEach(f => { f.m.visible = false; }); sunSpr.visible = false; const L = PORT.light;
  hemi.color.set(L.hemi[0]); hemi.groundColor.set(L.hemi[1]); hemi.intensity = L.hemi[2]; sun.color.set(L.sun[0]); sun.intensity = L.sun[1]; R.toneMappingExposure = L.exp; }
/* ================= 草（ゆれて、ふむと たおれる） ================= */
const grassU = { uTime: { value: 0 }, uP: { value: Array.from({ length: 6 }, () => new V3(999, 0, 999)) } };
const grass = (() => {
  const blade = [], col = []; const tuft = [[0, 0], [.12, 1.1], [-.1, 2.2], [.05, 3.3]];
  tuft.forEach((tb, bi) => { const ang = bi * 1.7 + .3, cx = Math.cos(ang) * tb[0] * 1.2, cz = Math.sin(ang) * tb[0] * 1.2, h = [.42, .36, .46, .3][bi], w = .055, dx = Math.cos(ang + 1.57) * w, dz = Math.sin(ang + 1.57) * w;
    const v = [[cx - dx, 0, cz - dz], [cx + dx, 0, cz + dz], [cx - dx * .6, h * .55, cz - dz * .6], [cx + dx * .6, h * .55, cz + dz * .6], [cx, h, cz]];
    [[0, 1, 2], [1, 3, 2], [2, 3, 4]].forEach(f => f.forEach(i => { blade.push(...v[i]); const k = v[i][1] / .46; col.push(lerp(.5, .86, k), lerp(.74, .95, k), lerp(.36, .52, k)); })); });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(blade, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const nrm = []; for (let i = 0; i < blade.length / 3; i++) nrm.push(0, 1, 0); g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = sh => { sh.uniforms.uTime = grassU.uTime; sh.uniforms.uP = grassU.uP;
    sh.vertexShader = "uniform float uTime; uniform vec3 uP[6];\n" + sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      vec4 ip = modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.);
      float hk = pow(clamp(position.y/.46,0.,1.),1.6);
      vec2 wind = vec2(sin(uTime*1.6+ip.x*.45+ip.z*.3), cos(uTime*1.25+ip.x*.2-ip.z*.4))*.12 + vec2(.06,.02);
      vec2 push = vec2(0.); float flat_ = 0.;
      for(int i=0;i<6;i++){ vec2 d = ip.xz-uP[i].xz; float dl=length(d); float k = smoothstep(1.15,.15,dl)*step(abs(ip.y-uP[i].y),1.2); push += (dl>.001? d/dl : vec2(0.))*k; flat_ = max(flat_,k); }
      transformed.xz += (wind*(1.-flat_*.7) + push*.55)*hk;
      transformed.y *= 1.-flat_*.5;`); };
  if (PORT && PORT.grassCol) m.color.set(PORT.grassCol);
  const pts = [];
  for (let i = 0; i < 9000 && pts.length < 3500; i++) { const x = rq(-25, 25), z = rq(-33, -2.6), y = zoneY(x, z); if (y === null || (PORT ? !PORT.grassOk(x, z) : y < 2) || isPath(x, z) || !free(x, z, .25)) continue; if (!PORT && Math.abs(x) < 3.4 && z < -17.5 && z > -22.6) continue; pts.push([x, y, z]); }
  const im = new THREE.InstancedMesh(g, m, pts.length), mt = new THREE.Matrix4(); pts.forEach((p, i) => { const s = rq(.75, 1.15); mt.makeScale(s, s * rq(.7, 1.05), s); mt.setPosition(p[0], p[1], p[2]); im.setMatrixAt(i, mt); });
  im.receiveShadow = false; im.frustumCulled = false; S.add(im);
  // 小さな 花
  const fg = new THREE.SphereGeometry(.07, 6, 4); fg.translate(0, .32, 0); const fm = new THREE.MeshLambertMaterial(); const fl = []; for (const p of pts) if (Math.random() < .12) fl.push(p);
  const fi = new THREE.InstancedMesh(fg, fm, fl.length), cc = new THREE.Color(); fl.forEach((p, i) => { mt.makeTranslation(p[0] + rq(-.2, .2), p[1], p[2] + rq(-.2, .2)); fi.setMatrixAt(i, mt); fi.setColorAt(i, cc.set((PORT ? PORT.flowers : ["#ffffff", "#ffd84a", "#f7a6c0", "#c9a8f0"])[i % 4])); }); S.add(fi);
  return im; })();

/* ================= けむり・雲・旗 ================= */
const puffs = []; { const pm = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, transparent: true, opacity: .7, depthWrite: false });
  CHIM.forEach((c, i) => { if (i % 2) return; for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(SPH(.32, 10, 8), pm.clone()); S.add(m); puffs.push({ m, c, t: k * .9 }); } }); }
const clouds = []; { const cm = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: "#fff4e6", emissiveIntensity: .35 });
  for (let i = 0; i < 7; i++) { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(SPH(rq(1.6, 2.8), 14, 10), cm); s.position.set(rq(-3, 3), rq(-.5, .8), rq(-1.5, 1.5)); s.scale.y = .7; g.add(s); }
    g.position.set(rq(-70, 70), rq(20, 28), rq(-60, 60)); S.add(g); clouds.push(g); if (PORT && PORT.indoor) g.visible = false; } }
const flags = []; { const cols = ["#e2674c", "#ffd84a", "#3e8ec8", "#4aa874", "#f7a6c0", "#fffaf0"];
  const fgeo = (() => { const s = new THREE.Shape(); s.moveTo(-.2, 0); s.lineTo(.2, 0); s.lineTo(0, -.42); s.closePath(); return new THREE.ShapeGeometry(s); })();
  const xs = [-21, -13, -6.5, 6.5, 13, 21]; for (let j = 0; j < (PORT ? 0 : xs.length - 1); j++) { if (xs[j] < 0 && xs[j + 1] > 0) continue; const a = new V3(xs[j], Y_PROM + 3.15, 6.9), b = new V3(xs[j + 1], Y_PROM + 3.15, 6.9), n = 10;
    const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push(new V3(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * .7, a.z)); }
    const line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .025, 4), DARK); S.add(line);
    for (let i = 1; i < n; i++) { const t = i / n, m = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ color: cols[(i + j) % cols.length], side: THREE.DoubleSide, roughness: .6 })); m.position.set(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * .7, a.z); S.add(m); flags.push({ m, ph: i * .7 + j }); } } }

/* ================= カモメ（ちかづくと とびたつ） ================= */
const birds = [];
function gull(x, y, z) { const g = new THREE.Group(); S.add(g);
  const b = new THREE.Mesh(G("gb", () => { const c = new THREE.CapsuleGeometry(.14, .3, 6, 12); c.rotateX(Math.PI / 2); return c; }), WHITE); g.add(b);
  const h = new THREE.Mesh(SPH(.13, 12, 10), WHITE); h.position.set(0, .14, .24); g.add(h); const bk = new THREE.Mesh(CONE(.045, .16, 8), M("#ffb02a")); bk.rotation.x = Math.PI / 2; bk.position.set(0, .12, .4); g.add(bk);
  [-1, 1].forEach(s => { const e = new THREE.Mesh(SPH(.022, 6, 4), DARK); e.position.set(s * .08, .18, .32); g.add(e); });
  const wings = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .1, .06, 0); const w = new THREE.Mesh(RB(.5, .05, .26, .02), M("#d8dde6")); w.position.x = s * .25; p.add(w); g.add(p); return p; });
  const tl = new THREE.Mesh(RB(.16, .04, .16, .02), M("#d8dde6")); tl.position.set(0, .04, -.3); g.add(tl);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.position.set(x, y, z); g.rotation.y = Math.random() * TAU; birds.push({ g, wings, home: new V3(x, y, z), st: "sit", t: 0, v: new V3(), ph: Math.random() * 6 }); }
if (PORT) PORT.gulls.forEach(p => gull(p[0], p[1], p[2])); else {
[9, 14, 19, 24].forEach((z, i) => gull(13.2 + (i % 2 ? 1.05 : -1.05), Y_PIER + .78, z));
gull(-15, zoneY(-15, 10.5) + .2, 10.5); gull(2.5, zoneY(2.5, 10.8) + .2, 10.8); gull(-5, Y_UP + 1, -2.15); }
// ちょうちょ
const flies = []; { const cols = ["#ffd84a", "#f7a6c0", "#ffffff", "#9ad0f5"];
  for (let i = 0; i < (PORT ? 0 : 8); i++) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: cols[i % 4], side: THREE.DoubleSide, roughness: .7 });
    const ws = [-1, 1].map(s => { const p = new THREE.Group(); const w = new THREE.Mesh(G("fw", () => new THREE.CircleGeometry(.11, 10)), m); w.position.x = .1; w.scale.set(1, .8, 1); w.rotation.x = -Math.PI / 2; p.add(w); p.scale.x = s; g.add(p); return p; });
    S.add(g); const hx = rq(-22, 22), hz = i < 5 ? rq(-20, -16.5) : rq(-32, -24), hy = (zoneY(hx, hz) ?? Y_UP) + .8; g.position.set(hx, hy, hz); flies.push({ g, ws, home: new V3(hx, hy, hz), v: new V3(), ph: Math.random() * 6, flee: 0 }); } }

/* ================= 紙の キャラ（ウミナゾの どうぶつ） ================= */
const KL = ["kuma", "usagi", "neko", "penguin", "shirokuma", "iruka", "panda", "lion"].filter(k => CH[k]);
const LINES = {
  kuma: ["おかの 上の 大きな 木、見た？", "ふねが ゆらゆら してるね"],
  usagi: ["とけいとうの むこうに 風車が あるよ", "おはなの におい、いいにおい！"],
  neko: ["さかなやさんの おさかな、おいしそう…", "さんばしの カモメ、すぐ にげちゃうの"],
  penguin: ["すなはまに あしあと ついてるよ", "とうだいの むこうまで およぎたいな"],
  shirokuma: ["きょうは ぽかぽか いい てんき", "くさむら、ふむと さわさわ いうね"],
  iruka: ["ぼく、ほんとは およぐほうが とくい！", "なみの おと、すきなんだ"],
  panda: ["ベンチで ひとやすみ していこう", "この 町、のんびりしてて いいね"],
  lion: ["きょうも いちばんに おきたぞ！", "かいだんの 上まで きょうそうだ！"],
};
const VB = [-48, -132, 96, 136], CW = 192, CHH = 272;
const PAT = '<defs><pattern id="chatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M0 2.5 H5" stroke="#ffffff" stroke-width=".9" opacity=".22"/></pattern></defs>';
const charSVG = (kind, opt) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + VB.join(" ") + '" width="' + CW + '" height="' + CHH + '">' + PAT + animal(kind, 0, 0, 1, opt) + '</svg>';
const VIEWS = { f0: {}, f1: { step: 1 }, f2: { step: -1 }, fh: { mood: "happy" }, s0: { face: "right", walk: true }, s1: { face: "right", walk: true, step: 1 }, s2: { face: "right", walk: true, step: -1 }, b0: { back: true }, b1: { back: true, step: 1 }, b2: { back: true, step: -1 } };
const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
function paperize(img) { const w = CW + 16, h = CHH + 12, [o, g] = mk(w, h), [s2, sg] = mk(w, h);
  sg.drawImage(img, 8, 4, CW, CHH); sg.globalCompositeOperation = "source-in"; sg.fillStyle = "#fffaf0"; sg.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; g.drawImage(s2, Math.cos(a) * 6, Math.sin(a) * 6); } g.drawImage(img, 8, 4, CW, CHH); return o; }
const CT = {}, ICON = {};
async function bakeSvg(key, svgs) { if (CT[key]) return key; CT[key] = {}; for (const [k, svg] of Object.entries(svgs)) { const img = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)); if (!img) continue; const c = paperize(img), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; CT[key][k] = t; } return key; }
async function bakeChar(kind, hat) { const key = kind + "|" + (hat || ""); if (CT[key]) return key; CT[key] = {};
  for (const [k, opt] of Object.entries(VIEWS)) { const img = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(charSVG(kind, Object.assign({ mood: "normal" }, hat ? { hat } : {}, opt)))); if (!img) continue;
    const c = paperize(img), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; CT[key][k] = t; } return key; }
const PH = 1.7, PW = PH * (CW + 16) / (CHH + 12);
const PGEO = new THREE.PlaneGeometry(1, 1); PGEO.translate(0, .5, 0);
function paperChar(kind, isMe) { const T0 = CT[kind].f0;
  const mat = new THREE.MeshStandardMaterial({ map: T0, alphaTest: .5, side: THREE.DoubleSide, roughness: .95, emissive: "#ffffff", emissiveMap: T0, emissiveIntensity: .3 });
  const m = new THREE.Mesh(PGEO, mat); m.castShadow = true; m.scale.set(PW, PH, 1); const g = new THREE.Group(); g.add(m); let xr = null;
  if (isMe) { Object.assign(mat, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
    xr = new THREE.Mesh(PGEO, new THREE.MeshBasicMaterial({ map: T0, alphaTest: .5, color: "#fff4d8", transparent: true, opacity: .55, depthWrite: false, depthFunc: THREE.GreaterDepth, fog: false,
      stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp }));
    xr.renderOrder = 10; m.add(xr); }
  return { g, m, xr }; }

/* ================= 入力 ================= */
const people = [];
let me = null;
function person(kind, x, z, isMe) { const t = paperChar(kind, isMe); S.add(t.g); const y = zoneY(x, z) ?? 0; t.g.position.set(x, y, z);
  const p = { kind, t, view: "f", flip: 1, flipT: 1, pos: new V3(x, y, z), face: Math.PI, faceT: Math.PI, walk: 0, moving: false, me: !!isMe, tgt: null, pause: rq(0, 3), greet: 0, say: null, sayT: 0, cool: 0, li: 0, lastStep: 0, lastPrint: new V3(x, y, z), foot: 1 };
  people.push(p); return p; }
function swapKind(p, kind) { S.remove(p.t.g); p.t = paperChar(kind, p.me); p.kind = kind; S.add(p.t.g); }
let camYaw = 0, camYawT = 0, joy = null, tapTgt = null; const keys = {};
const joyEl = $("#twn-joy"), ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
cv.addEventListener("pointerdown", e => { initAudio(); tuneGo(); joy = { sx: e.clientX, sy: e.clientY, x: 0, y: 0, act: false, id: e.pointerId }; cv.setPointerCapture(e.pointerId); });
cv.addEventListener("pointermove", e => { if (!joy || e.pointerId !== joy.id) return; const dx = e.clientX - joy.sx, dy = e.clientY - joy.sy, d = Math.hypot(dx, dy);
  if (!joy.act && d > 14) { joy.act = true; tapTgt = null; joyEl.hidden = false; joyEl.style.transform = "translate(" + joy.sx + "px," + joy.sy + "px)"; hideHint(); }
  if (joy.act) { const k = Math.min(1, d / 50), a = Math.atan2(dy, dx); joy.x = Math.cos(a) * k; joy.y = -Math.sin(a) * k; joyEl.firstElementChild.style.transform = "translate(" + (Math.cos(a) * k * 32) + "px," + (Math.sin(a) * k * 32) + "px)"; } });
cv.addEventListener("pointerup", e => { if (!joy) return; if (!joy.act) tapAt(e.clientX, e.clientY); joy = null; joyEl.hidden = true; joyEl.firstElementChild.style.transform = ""; });
cv.addEventListener("pointercancel", () => { joy = null; joyEl.hidden = true; });
function tapAt(x, y) { ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, cam); const h = ray.intersectObjects(RAYT, false)[0]; if (h) { tapTgt = new V3(h.point.x, 0, h.point.z); hideHint(); } }
on(window, "keydown", e => { keys[e.key.toLowerCase()] = 1; initAudio(); tuneGo(); }); on(window, "keyup", e => { keys[e.key.toLowerCase()] = 0; });
let hintOff = false; function hideHint() { if (hintOff) return; hintOff = true; setTimeout(() => $("#twn-hint").style.opacity = 0, 2500); }
setTimeout(hideHint, 10000);
$("#twn-rotL").onclick = () => camYawT += Math.PI / 4; $("#twn-rotR").onclick = () => camYawT -= Math.PI / 4;
// 画角の きりかえ（プレイヤーごとに おぼえる。島でも 港でも おなじ）。viewK：0＝ちかく、1＝うえから
const viewKey = PORT && PORT.indoor ? "toyView:" + (opts.pid || "") + ":in" : "toyView2:" + (opts.pid || ""), viewBtn = $("#twn-view"), viewStill = matchMedia("(prefers-reduced-motion: reduce)").matches; let viewUp = false; try { const v = localStorage.getItem(viewKey); viewUp = v ? v === "up" : true; } catch (e) {}   // はじめは うえから（そとは やや うえ）   // 屋内（おばけやしき）は はじめ うえから
let viewK = viewUp ? 1 : 0, lookOut = false;   // lookOut：「けしきを ながめる」を おした あいだだけ、うえからでも ひくく する（あるきだすと もどる）
 const setViewBtn = () => { viewBtn.textContent = viewUp ? "うえから" : "ちかく"; viewBtn.setAttribute("aria-label", "カメラ：" + (viewUp ? "うえから" : "ちかく") + "（タップで かわる）"); }; setViewBtn();
viewBtn.onclick = () => { viewUp = !viewUp; try { localStorage.setItem(viewKey, viewUp ? "up" : "near"); } catch (e) {} setViewBtn(); };

/* ================= おと（足音・波・はばたき） ================= */
let AC = null, master = null, noiseBuf = null, waveG = null, soundOn = true;
try { soundOn = localStorage.getItem("toySound") !== "0"; } catch (e) {}
const sndBtn = $("#twn-snd"); const setSndBtn = () => { sndBtn.setAttribute("aria-pressed", soundOn); sndBtn.textContent = soundOn ? "おと" : "おと なし"; }; setSndBtn();
sndBtn.onclick = () => { soundOn = !soundOn; try { localStorage.setItem("toySound", soundOn ? "1" : "0"); } catch (e) {} setSndBtn(); initAudio(); if (master) master.gain.value = soundOn ? .8 : 0; tuneGo(); };
function initAudio() { try { if (AC) { if (AC.state !== "running") AC.resume(); return; } if ((!PORT || PORT.bgm) && warmAC && warmAC.state !== "closed") { AC = warmAC; warmAC = null; if (AC.state !== "running") AC.resume(); } else AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = soundOn ? .8 : 0; master.connect(AC.destination);
  noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true; const lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420; waveG = AC.createGain(); waveG.gain.value = 0; src.connect(lp).connect(waveG).connect(master); src.start(); } catch (e) { AC = null; } }
// まちの 曲：「おと」と、ゲームの「きょく」の どちらも オンの ときだけ。クイズや クラゲの あいだは 小さく、おんがくの いえでは とめる
const TUNE_V = .2; let tuneSrc = null, tuneG = null, tuneReady = false;
function tuneGo() { const base = tuneReady && alive && soundOn && $("#twn-hall").hidden && typeof BGM !== "undefined" && BGM.on;
  if (PORT && PORT.bgm) { if (base) portBgmOn(); else portBgmOff(); return; }   // 12/19 屋内（おばけやしき）は その 場所の 曲
  const want = base && !PORT; if (!want) { tuneStop(); return; } tunePlay(TUNE_V); }
// 12/19 屋内の 曲（おばけやしきに いったん 使って いない「しずむ しんでん」を。作るのは こんど）。ゲームの 音の しくみ（UmiBGM）で ならす
let portPl = null, portG = null;
function portBgmOn() { if (!AC || portPl || !window.UmiBGM || !UmiBGM.SONGS || !UmiBGM.SONGS[PORT.bgm]) return; portG = AC.createGain(); portG.gain.value = .45; portG.connect(AC.destination); const g = portG;
  portPl = UmiBGM.player(new Proxy(AC, { get: (t, k) => k === "destination" ? g : (typeof t[k] === "function" ? t[k].bind(t) : t[k]) })); try { portPl.play(PORT.bgm); } catch (e) { portPl = null; } }
function portBgmOff() { if (!portPl) return; try { portPl.stop(); } catch (e) {} portPl = null; try { portG.disconnect(); } catch (e) {} portG = null; }
function tunePlay(v) { if (!AC || tuneSrc) return;
  if (!tuneBuf) { loadTune(AC).then(() => { if (alive) v === TUNE_V ? tuneGo() : hallId === "hiru" && tunePlay(v); }, () => {}); return; }   // よみこめなくても、まちは あそべる
  const M = window.UmiMachiBgm, t = AC.currentTime; tuneG = AC.createGain(); tuneG.gain.setValueAtTime(0, t); tuneG.gain.linearRampToValueAtTime(v, t + .4); tuneG.connect(AC.destination);
  tuneSrc = AC.createBufferSource(); tuneSrc.buffer = tuneBuf; tuneSrc.loop = true; tuneSrc.loopStart = M.from; tuneSrc.loopEnd = M.from + M.loop; tuneSrc.connect(tuneG); tuneSrc.start(t); }
function tuneStop() { if (!tuneSrc) return; const s = tuneSrc, g = tuneG, t = AC.currentTime; tuneSrc = tuneG = null; try { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .12); s.stop(t + .8); } catch (e) {} }
function tuneSoft(q) { if (tuneG) try { tuneG.gain.setTargetAtTime(q ? TUNE_V * .4 : TUNE_V, AC.currentTime, .3); } catch (e) {} }
on(document, "visibilitychange", () => { if (AC) try { document.hidden ? AC.suspend() : AC.resume(); } catch (e) {} });
function burst(type, f, q, peak, dec, off = 0) { const t = AC.currentTime + off, s = AC.createBufferSource(); s.buffer = noiseBuf; const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain();
  g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0008, t + dec); s.connect(fl).connect(g).connect(master); s.start(t, Math.random() * 1.5, dec + .03); }
function tone(f0, f1, peak, dec, type = "sine") { const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dec);
  g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0008, t + dec); o.connect(g).connect(master); o.start(t); o.stop(t + dec + .02); }
function stepSound(sf) { if (!AC || !soundOn) return; const v = rq(.85, 1.15);
  if (sf === "sand") burst("lowpass", 650 * v, .7, .32, .13);
  else if (sf === "grass") { burst("bandpass", 2600 * v, .7, .16, .11); burst("highpass", 5000, .5, .05, .06); }
  else if (sf === "wood") { tone(190 * v, 120, .32, .1); burst("bandpass", 900 * v, 1.5, .12, .05); }
  else { tone(320 * v, 200, .1, .04, "triangle"); burst("bandpass", 2000 * v, 2, .16, .04); } }
function flapSound() { if (!AC || !soundOn) return; for (let i = 0; i < 6; i++) burst("bandpass", 1300, 1, .12, .06, i * .07); }

/* ================= あしあと ================= */
const printT = (() => { const [c, g] = mk(64, 64); g.fillStyle = "rgba(150,110,60,.55)"; g.beginPath(); g.ellipse(32, 38, 12, 17, 0, 0, TAU); g.fill(); [[22, 16], [32, 12], [42, 16]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], 5, 0, TAU); g.fill(); }); return tex(c); })();
const prints = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(G("pp", () => new THREE.PlaneGeometry(.22, .22)), new THREE.MeshBasicMaterial({ map: printT, transparent: true, depthWrite: false, opacity: 0 })); m.visible = false; S.add(m); prints.push({ m, t: -99 }); }
let pi = 0;
function addPrint(p, dir) { const side = p.foot = -p.foot, nx = -dir.z, nz = dir.x, x = p.pos.x + nx * .1 * side, z = p.pos.z + nz * .1 * side, y = zoneY(x, z); if (y === null) return;
  const P = prints[pi++ % prints.length]; P.m.position.set(x, y + .02, z); P.m.rotation.set(-Math.PI / 2 + Math.atan(TA), 0, Math.atan2(-dir.x, -dir.z), "XYZ"); P.m.visible = true; P.t = clock; }

/* ================= カメラ・ぼかし（ミニチュアの ように） ================= */
const cam = new THREE.PerspectiveCamera(42, 1, .3, 700);
let rtA, rtB; const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), postScene = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); postScene.add(quad);
const VS = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";
const BLUR = `uniform sampler2D tD; uniform sampler2D tDepth; uniform mat4 uPI; uniform mat4 uCW; uniform vec3 uP; uniform float uNear; uniform float uFar; uniform vec2 uRes; uniform vec2 uDir; uniform float uFocus; uniform float uAmt; varying vec2 vUv;
  vec3 blur(){ float d = texture2D(tDepth,vUv).x; vec4 vp = uPI*vec4(vUv*2.-1., d*2.-1., 1.); vp /= vp.w; vec3 wp = (uCW*vp).xyz; float dist = d > .9999 ? 999. : length((wp-uP)*vec3(1.,1.3,1.)); float k = smoothstep(4.5,14.,dist)*uAmt; vec2 st = uDir/uRes*k; vec3 c = texture2D(tD,vUv).rgb*.2270;
    c += (texture2D(tD,vUv+st*1.38).rgb+texture2D(tD,vUv-st*1.38).rgb)*.3162; c += (texture2D(tD,vUv+st*3.23).rgb+texture2D(tD,vUv-st*3.23).rgb)*.0703; return c; }`;
const mBlurH = new THREE.ShaderMaterial({ uniforms: { tD: { value: null }, uRes: { value: new THREE.Vector2() }, uDir: { value: new THREE.Vector2(1, 0) }, uFocus: { value: 20 }, uAmt: { value: 1.82 }, tDepth: { value: null }, uNear: { value: .3 }, uFar: { value: 700 }, uPI: { value: new THREE.Matrix4() }, uCW: { value: new THREE.Matrix4() }, uP: { value: new THREE.Vector3() } }, vertexShader: VS,
  fragmentShader: BLUR + "void main(){ gl_FragColor = vec4(blur(),1.); }", depthTest: false, depthWrite: false, toneMapped: false });
const mBlurV = new THREE.ShaderMaterial({ uniforms: { tD: { value: null }, uRes: { value: new THREE.Vector2() }, uDir: { value: new THREE.Vector2(0, 1) }, uFocus: { value: 20 }, uAmt: { value: 1.82 }, tDepth: { value: null }, uNear: { value: .3 }, uFar: { value: 700 }, uPI: { value: new THREE.Matrix4() }, uCW: { value: new THREE.Matrix4() }, uP: { value: new THREE.Vector3() } }, vertexShader: VS,
  fragmentShader: BLUR + `void main(){ vec3 c = blur(); c *= vec3(1.03,1.0,.95); float l = dot(c,vec3(.299,.587,.114)); c = mix(vec3(l),c,1.1);
    vec2 q = vUv-.5; c *= mix(1.,.82,smoothstep(.35,.85,length(q*vec2(1.1,1.))));
    gl_FragColor = vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`, depthTest: false, depthWrite: false });
function resize() { light = QL === 0; const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, [.85, 1, 1.25][QL])); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  const bw = Math.floor(w * R.getPixelRatio()), bh = Math.floor(h * R.getPixelRatio());
  if (rtA) { rtA.dispose(); rtB.dispose(); }
  const dtx = new THREE.DepthTexture(bw, bh); dtx.format = THREE.DepthStencilFormat; dtx.type = THREE.UnsignedInt248Type; rtA = new THREE.WebGLRenderTarget(bw, bh, { type: THREE.HalfFloatType, samples: QL === 2 ? 2 : 0, stencilBuffer: true, depthTexture: dtx }); mBlurH.uniforms.tDepth.value = dtx; mBlurV.uniforms.tDepth.value = dtx; rtB = new THREE.WebGLRenderTarget(bw, bh, { type: THREE.HalfFloatType });
  mBlurH.uniforms.uRes.value.set(bw, bh); mBlurV.uniforms.uRes.value.set(bw, bh);
  const ms = 1024; if (sun.shadow.mapSize.x !== ms) { sun.shadow.mapSize.set(ms, ms); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } }
mBlurH.uniforms.uAmt.value = mBlurV.uniforms.uAmt.value = PORT ? PORT.blur : .92;   // 港は 山の けしきも 見せたいので、ぼかしを よわく
on(window, "resize", resize);
const panel = $("#twn-panel"), lightBtn = $("#twn-lightBtn"); $("#twn-dbgBtn").onclick = () => panel.hidden = !panel.hidden;
lightBtn.onclick = () => { light = !light; try { localStorage.setItem("toyLight", light ? "1" : "0"); } catch (e) {} lightBtn.setAttribute("aria-pressed", light); resize(); };
lightBtn.setAttribute("aria-pressed", light);

/* ================= 町の 小さな 地図（2026-12-16） =================
   カメラは「ちかく」の まま、いま どこに いるかが わかる ように。地形は 歩ける 場所の 計算（zoneY・surface）から そのまま 描くので、町と ずれない。
   地図は まわさない（上が いつも 山）。見て いる ほうは、しるしの やじるしで わかる。絵は はじめに 1まいだけ 描き、あとは しるしを うごかすだけ */
const MAPD = PORT ? PORT.map : { x0: -25, x1: 25, z0: -32, z1: 36, b: MAPB, t: MAPT, p: [   // p：[しるし, x, z, 名前, 色, 名前の ずれ x, z, 大きい 地図だけ]
  ["mill", -12, -27.5, "風車", "#c8843a", 0, 0], ["tree", 11, -27.5, "大きな 木", "#d8709a", 0, 0], ["view", 0, -25.4, "けしきの いい おか", "#5a9a4a", 0, -5.4, 1],
  ["fish", -6.9, -14.6, "つりぐやさん", "#3e8ec8", 0, -5.6], ["ball", 6.9, -14.6, "おもちゃやさん", "#e2674c", 0, -5.6], ["note", -14.2, -14.4, "おんがくの いえ", "#8a62b8", -1.4, 0], ["book", 14.2, -14.4, "うみの がっこう", "#2f9a80", -.4, 0], ["ehon", 20.8, -14.2, "えほんやさん", "#d9694f", -.6, -8.4], ["obake", -20.8, -14.2, "おばけやしき", "#7a62a8", .6, -8.4],
  ["clock", 0, -13.5, "とけいとう", "#e8a23a", 0, 4.6], ["jelly", 18.6, 9.3, "クラゲの いりえ", "#c86aa8", .6, 0], ["wave", -5, 11.8, "ふしぎな 海", "#2a8ac8", 0, 0],
  ["boat", 13.2, 21.4, "船のりば", "#c8543a", 6.6, -2.4], ["hook", 13.2, 27.6, "つり", "#2a6a9a", 4.4, -2.4], ["light", 13.2, 33, "灯台", "#e2674c", 4.4, -2.4, 1]] };
const mapSt = (() => { const A = MAPD, W = A.x1 - A.x0, D = A.z1 - A.z0, N = 6, [bs, bg] = mk(W * N, D * N), im = bg.createImageData(W * N, D * N);
  const C = { sea: [143, 208, 228], foam: [216, 240, 244], sand: [246, 223, 174], stone: [232, 218, 192], wood: [190, 142, 92], wall: [186, 164, 130], hill: [150, 196, 130] };
  for (let j = 0; j < D * N; j++) for (let i = 0; i < W * N; i++) { const x = A.x0 + (i + .5) / N, z = A.z0 + (j + .5) / N, y = zoneY(x, z); let c;
    if (PORT && PORT.mapCol) c = PORT.mapCol(x, z, y); else if (y === null) c = z > 12.4 || (PORT && z > 8 && x > 4) ? (z < 13.1 && (!PORT || x < 4) ? C.foam : C.sea) : z > 8 ? C.sand : PORT || z < -31 ? C.hill : C.wall;
    else { c = C[surface(x, z)]; if (!c) { const k = clamp(y / 9, 0, 1); c = [172 - 34 * k, 214 - 26 * k, 130 - 12 * k]; } }
    const q = (j * W * N + i) * 4; im.data[q] = c[0]; im.data[q + 1] = c[1]; im.data[q + 2] = c[2]; im.data[q + 3] = 255; }
  bg.putImageData(im, 0, 0);
  const IC = {   // 白い 絵（-5〜5 の 大きさ）
    fish: g => { g.ellipse(-.8, 0, 3.6, 2.3, 0, 0, TAU); g.moveTo(2, 0); g.lineTo(4.8, -2.4); g.lineTo(4.8, 2.4); g.fill(); },
    ball: g => { g.arc(0, -.5, 3.8, Math.PI, 0); g.closePath(); g.fill(); g.beginPath(); g.arc(0, .6, 3.3, 0, Math.PI); g.closePath(); g.stroke(); },
    note: g => { g.ellipse(-1.3, 2.6, 2, 1.5, -.3, 0, TAU); g.fill(); g.beginPath(); g.moveTo(.4, 2.4); g.lineTo(.4, -4); g.quadraticCurveTo(1, -2, 3.2, -1.4); g.stroke(); },
    book: g => { g.moveTo(0, -2.4); g.quadraticCurveTo(-2.4, -4, -4.6, -3); g.lineTo(-4.6, 2.6); g.quadraticCurveTo(-2.4, 1.8, 0, 3.4); g.quadraticCurveTo(2.4, 1.8, 4.6, 2.6); g.lineTo(4.6, -3); g.quadraticCurveTo(2.4, -4, 0, -2.4); g.lineTo(0, 3.4); g.stroke(); },
    ehon: g => { g.rect(-3.4, -4, 6.8, 8); g.moveTo(-1.6, -4); g.lineTo(-1.6, 4); g.stroke(); g.beginPath(); g.arc(1, -.8, 1.3, 0, TAU); g.fill(); },
    obake: g => { g.arc(0, -.6, 3.6, Math.PI, 0); g.lineTo(3.6, 3.6); g.lineTo(1.8, 2.4); g.lineTo(0, 3.6); g.lineTo(-1.8, 2.4); g.lineTo(-3.6, 3.6); g.closePath(); g.fill(); },
    clock: g => { g.arc(0, 0, 3.9, 0, TAU); g.moveTo(0, -2.4); g.lineTo(0, 0); g.lineTo(1.8, 1); g.stroke(); },
    jelly: g => { g.arc(0, -.3, 3.5, Math.PI, 0); g.closePath(); g.fill(); g.beginPath(); [-2.2, 0, 2.2].forEach(x => { g.moveTo(x, .6); g.lineTo(x, 4.2); }); g.stroke(); },
    boat: g => { g.moveTo(-4.6, .8); g.lineTo(4.6, .8); g.lineTo(2.8, 3.8); g.lineTo(-2.8, 3.8); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-.4, 0); g.lineTo(-.4, -4.8); g.lineTo(3.4, 0); g.closePath(); g.fill(); },
    hook: g => { g.moveTo(1.6, -4.6); g.lineTo(1.6, 1.4); g.arc(-.8, 1.4, 2.4, 0, Math.PI); g.lineTo(-1.6, -.2); g.stroke(); },
    wave: g => { [-1.8, 1.8].forEach(y => { g.moveTo(-4.4, y); g.quadraticCurveTo(-2.2, y - 2.8, 0, y); g.quadraticCurveTo(2.2, y + 2.8, 4.4, y); }); g.stroke(); },
    mill: g => { for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .6; g.moveTo(0, 0); g.lineTo(Math.cos(a) * 4.6, Math.sin(a) * 4.6); } g.lineWidth = 2; g.stroke(); },
    tree: g => { g.arc(0, -1.2, 3.4, 0, TAU); g.fill(); g.beginPath(); g.moveTo(0, 1); g.lineTo(0, 4.6); g.lineWidth = 1.8; g.stroke(); },
    view: g => { g.moveTo(-4.8, 3); g.lineTo(-1.2, -3.4); g.lineTo(1, .2); g.lineTo(2.2, -1.4); g.lineTo(4.8, 3); g.closePath(); g.fill(); },
    light: g => { g.moveTo(-2.2, 4.2); g.lineTo(-1.2, -2); g.lineTo(1.2, -2); g.lineTo(2.2, 4.2); g.closePath(); g.fill(); g.beginPath(); g.arc(0, -3.2, 1.6, 0, TAU); g.fill(); },
    church: g => { g.rect(-3, .4, 6, 3.8); g.fill(); g.beginPath(); g.moveTo(0, -5); g.bezierCurveTo(.6, -3.2, 3.2, -2.6, 2, .4); g.lineTo(-2, .4); g.bezierCurveTo(-3.2, -2.6, -.6, -3.2, 0, -5); g.fill(); },
    crab: g => { g.ellipse(0, 1.2, 3, 2.1, 0, 0, TAU); g.fill(); g.beginPath(); [-1, 1].forEach(s => { g.moveTo(s * 2.2, 0); g.lineTo(s * 3.8, -2); g.moveTo(s * 3.8, -2); g.lineTo(s * 2.6, -3.8); g.moveTo(s * 3.8, -2); g.lineTo(s * 4.8, -3.8); }); g.stroke(); },
    house: g => { g.moveTo(-4.4, 0); g.lineTo(0, -4); g.lineTo(4.4, 0); g.closePath(); g.fill(); g.beginPath(); g.rect(-3, .6, 6, 3.2); g.fill(); },
    cage: g => { g.rect(-3.8, -3, 7.6, 6.4); g.moveTo(-1.3, -3); g.lineTo(-1.3, 3.4); g.moveTo(1.3, -3); g.lineTo(1.3, 3.4); g.moveTo(-3.8, .2); g.lineTo(3.8, .2); g.stroke(); },
    sign: g => { g.moveTo(-1, 4.4); g.lineTo(-1, -4); g.stroke(); g.beginPath(); g.moveTo(-3.4, -3.6); g.lineTo(2.4, -3.6); g.lineTo(4.4, -1.8); g.lineTo(2.4, 0); g.lineTo(-3.4, 0); g.closePath(); g.fill(); },
    bird: g => { g.moveTo(-4.8, -1.6); g.quadraticCurveTo(-2.2, -3.8, 0, .6); g.quadraticCurveTo(2.2, -3.8, 4.8, -1.6); g.lineWidth = 1.9; g.stroke(); },
    paw: g => { g.ellipse(0, 1.6, 2.5, 2, 0, 0, TAU); g.fill(); [[-3, -1.2], [-1.1, -2.8], [1.1, -2.8], [3, -1.2]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], 1, 0, TAU); g.fill(); }); } };
  const paint = (c, w, big) => { const s = w / W, g = c.getContext("2d"), X = x => (x - A.x0) * s, Z = z => (z - A.z0) * s; c.width = Math.round(w); c.height = Math.round(D * s); g.imageSmoothingQuality = "high"; g.drawImage(bs, 0, 0, c.width, c.height); g.lineJoin = g.lineCap = "round";
    const u = big ? s * 50 / 350 : s * 50 / 112;   // 文字と しるしの 大きさの もと
    (A.t || []).forEach(p => { g.beginPath(); g.arc(X(p[0]), Z(p[1]), s * .95, 0, TAU); g.fillStyle = "#74b05c"; g.fill(); });
    A.b.forEach(b => { const x = X(b[0] - b[2] / 2 - .3), z = Z(b[1] - b[3] / 2 - .3), bw = (b[2] + .6) * s, bh = (b[3] + .6) * s; g.beginPath(); g.roundRect(x, z, bw, bh, s * .4); g.fillStyle = b[4]; g.fill(); g.lineWidth = Math.max(1, s * .16); g.strokeStyle = "rgba(90,62,38,.55)"; g.stroke();
      g.beginPath(); g.moveTo(x, z + bh / 2); g.lineTo(x + bw, z + bh / 2); g.strokeStyle = "rgba(255,255,255,.5)"; g.stroke(); });
    const L = A.p.filter(p => big || !p[7]), r = (big ? 9.5 : 6.2) * u;
    L.forEach(p => { const x = X(p[1]), z = Z(p[2]); g.beginPath(); g.arc(x, z, r, 0, TAU); g.fillStyle = p[4]; g.fill(); g.lineWidth = (big ? 2 : 1.3) * u; g.strokeStyle = "#fffaf0"; g.stroke();
      g.save(); g.translate(x, z); g.scale(r / 7.2, r / 7.2); g.fillStyle = g.strokeStyle = "#fff"; g.lineWidth = 1.5; g.beginPath(); IC[p[0]](g); g.restore(); });
    if (big) { g.font = "900 " + 12.5 * u + "px " + getComputedStyle(root).fontFamily; g.textAlign = "center"; g.textBaseline = "middle"; L.forEach(p => { const tw = g.measureText(p[3]).width / 2 + 5 * u, x = clamp(X(p[1] + p[5]), tw, c.width - tw), z = Z(p[2]) + r + 9.5 * u + p[6] * s;
      g.lineWidth = 4 * u; g.strokeStyle = "rgba(255,252,242,.95)"; g.strokeText(p[3], x, z); g.fillStyle = "#4a3220"; g.fillText(p[3], x, z); }); } };
  const btn = $("#twn-map"), dpr = Math.min(3, window.devicePixelRatio || 1); btn.style.aspectRatio = W + " / " + D; paint(btn.firstElementChild, 112 * dpr, false);
  let big = null, faceKey = "", face = ""; const marks = [btn.querySelector(".mk")];
  const close = () => { if (!big) return; big.remove(); big = null; marks.length = 1; btn.focus({ preventScroll: true }); };
  btn.onclick = () => { if (big) return; joy = null; tapTgt = null; big = document.createElement("div"); big.className = "mapbig"; big.setAttribute("role", "dialog"); big.setAttribute("aria-label", root.querySelector(".ttl b").textContent + "の 地図");
    big.innerHTML = '<div class="mapin"><b></b><div class="mapc"><canvas aria-hidden="true"></canvas><i class="mk"><s></s><u></u></i></div><button type="button" class="mapx">とじる</button></div>'; big.querySelector("b").textContent = root.querySelector(".ttl b").textContent;
    const bx = big.querySelector(".mapc"); bx.style.setProperty("--ar", W / D); bx.style.aspectRatio = W + " / " + D; root.appendChild(big); const draw = () => paint(bx.firstElementChild, bx.clientWidth * Math.min(2, dpr), true); draw(); try { document.fonts.load("900 16px " + getComputedStyle(root).fontFamily, A.p.map(p => p[3]).join("")).then(() => { if (bx.isConnected) draw(); }, () => {}); } catch (e) {}   // 漢字の 文字の 形が とどいたら 描きなおす
    marks.push(big.querySelector(".mk")); faceKey = ""; big.onclick = close; big.querySelector(".mapx").focus({ preventScroll: true }); };
  on(window, "keydown", e => { if (big && e.key === "Escape") close(); });
  return { get open() { return !!big; }, tick() {   // まいコマ：しるしの 場所と、見て いる ほうだけ
    if (me.kind !== faceKey) { faceKey = me.kind; const im = CT[me.kind].f0.image, [c, g] = mk(96, 96), w = im.width * .86; g.drawImage(im, (im.width - w) / 2, 0, w, w, 0, 0, 96, 96); face = c.toDataURL(); marks.forEach(m => m.lastElementChild.style.backgroundImage = "url(" + face + ")"); }
    const x = ((me.pos.x - A.x0) / W * 100).toFixed(1) + "%", y = ((me.pos.z - A.z0) / D * 100).toFixed(1) + "%", a = Math.round(-camYaw * 57.2958) + "deg";
    for (const m of marks) { if (m._x !== x) m.style.left = m._x = x; if (m._y !== y) m.style.top = m._y = y; if (m._a !== a) m.style.setProperty("--a", m._a = a); } } }; })();

/* ================= まいフレーム ================= */
const says = $("#twn-says"), fpsEl = $("#twn-fps"); let frames = 0, fpsT = 0, last = performance.now(), clock = 0;
const fwd = new V3(), rgt = new V3(), mv = new V3(), tmp = new V3(), camTgt = new V3(0, Y_PROM, 5);
function setSay(p, txt) { if (p.name) txt = p.name + "「" + txt + "」"; if (!p.say) { p.say = document.createElement("div"); p.say.className = "say"; says.appendChild(p.say); } p.say.textContent = txt; p.say.classList.add("on"); p.sayT = 3.4; }
function tryMove(p, dx, dz) { const y0 = p.pos.y, ok = (x, z) => free(x, z) && Math.abs(zoneY(x, z) - y0) < .55;
  const nx = p.pos.x + dx, nz = p.pos.z + dz; if (ok(nx, nz)) { p.pos.x = nx; p.pos.z = nz; return true; } if (ok(nx, p.pos.z)) { p.pos.x = nx; return true; } if (ok(p.pos.x, nz)) { p.pos.z = nz; return true; } return false; }
const angLerp = (a, b, k) => { let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI; return a + d * k; };
function frame(now) {
  if (window.__umiTownPause) { last = now; fpsT = now; frames = 0; if (alive) raf = requestAnimationFrame(frame); return; }   // 2026-12-13 ほうそくの あそびの あいだは 3D を 止める（スマホを 熱く しない）
  const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt; const t = clock;
  frames++; if (now - fpsT > 1000) { const fv = Math.round(frames * 1000 / (now - fpsT)); fpsEl.textContent = fv + " コマ/びょう"; frames = 0; fpsT = now; if (clock > 2.5 && QL > 0) { lowCnt = fv < 45 ? lowCnt + 1 : 0; if (lowCnt >= 2) { QL--; lowCnt = 0; resize(); } } }
  camYaw += (camYawT - camYaw) * Math.min(1, dt * 4); fwd.set(-Math.sin(camYaw), 0, -Math.cos(camYaw)); rgt.set(Math.cos(camYaw), 0, -Math.sin(camYaw));
  // 入力
  mv.set(0, 0, 0); if (joy && joy.act) mv.addScaledVector(rgt, joy.x).addScaledVector(fwd, joy.y);
  const kx = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0), ky = (keys.arrowup || keys.w ? 1 : 0) - (keys.arrowdown || keys.s ? 1 : 0);
  if (kx || ky) mv.addScaledVector(rgt, kx).addScaledVector(fwd, ky);
  if (window.umiPad && (umiPad.x || umiPad.y)) { mv.addScaledVector(rgt, umiPad.x).addScaledVector(fwd, umiPad.y); hideHint(); }   // 2026-12-16 コントローラー（pad.js）
  if (mapSt.open) mv.set(0, 0, 0);   // 大きい 地図を 見て いる あいだは あるかない
  if (mv.lengthSq() > .0001) tapTgt = null;
  if (tapTgt && me) { tmp.subVectors(tapTgt, me.pos); tmp.y = 0; if (tmp.length() < .35) tapTgt = null; else mv.copy(tmp.normalize()); }
  // みんな
  people.forEach((p, i) => {
    let dir = null, speed = 0;
    if (p.me) { if (mv.lengthSq() > .0001) { speed = 4.3 * Math.min(1, mv.length()); dir = mv.clone().normalize(); } }
    else { const dMe = Math.hypot(me.pos.x - p.pos.x, me.pos.z - p.pos.z); p.cool -= dt;
      if (dMe < 2.3 && p.cool <= 0) { p.greet = 2.6; p.cool = 8; const L = p.lines || (PORT && PORT.lines[p.kind.split("|")[0]]) || LINES[p.kind.split("|")[0]] || LINES.kuma; if (p.sameHat && !p.saidHat) { p.saidHat = 1; setSay(p, p.sameHat); } else if (p.sjKey && Math.random() < .5) { const T = SJB[p.sjKey].tales; setSay(p, "そうそう、" + T[Math.floor(Math.random() * T.length)].f); } else if (p.rumors && p.rumors.length && Math.random() < .5) { setSay(p, "うわさ だけどね…" + p.rumors[Math.floor(Math.random() * p.rumors.length)]); } else setSay(p, L[p.li++ % L.length]); }
      if (p.greet > 0) { p.greet -= dt; p.tgt = null; p.faceT = Math.atan2(me.pos.x - p.pos.x, me.pos.z - p.pos.z); }
      else if (p.pause > 0) p.pause -= dt;
      else { if (!p.tgt) for (let k = 0; k < 14; k++) { const b0 = p.home || p.pos, rg = p.home ? 2.5 : 6, x = b0.x + rq(-rg, rg), z = b0.z + rq(-rg, rg); if (free(x, z) && Math.abs(zoneY(x, z) - p.pos.y) < 2.5 && Math.hypot(x - me.pos.x, z - me.pos.z) > 2.6) { p.tgt = new V3(x, 0, z); break; } }
        if (p.tgt) { tmp.subVectors(p.tgt, p.pos); tmp.y = 0; if (tmp.length() < .3) { p.tgt = null; p.pause = rq(1.5, 5); } else { dir = tmp.normalize().clone(); speed = 1.5; } } } }
    if (dir) { const ok = tryMove(p, dir.x * speed * dt, dir.z * speed * dt); if (!ok) { if (p.me) tapTgt = null; else { p.tgt = null; p.pause = rq(.4, 1.2); } }
      p.faceT = Math.atan2(dir.x, dir.z); const before = Math.floor(p.walk); p.walk += dt * speed * 1.55; p.moving = true;
      if (Math.floor(p.walk) !== before) { const sf = surface(p.pos.x, p.pos.z); if (p.me) stepSound(sf); if (sf === "sand") addPrint(p, dir); } }
    else p.moving = false;
    p.pos.y += ((zoneY(p.pos.x, p.pos.z) ?? p.pos.y) - p.pos.y) * Math.min(1, dt * 14);
    p.face = angLerp(p.face, p.faceT, Math.min(1, dt * 10));
    const T = p.t, w = p.walk * Math.PI, mvk = p.moving ? 1 : 0;
    if (dir) { const along = dir.dot(fwd), side = dir.dot(rgt); if (Math.abs(along) > Math.abs(side) * 1.1) p.view = along > 0 ? "b" : "f"; else { p.view = "s"; p.flipT = side >= 0 ? 1 : -1; } }
    else if (!p.me && p.greet > 0) p.view = "f";
    p.flip += (p.flipT - p.flip) * Math.min(1, dt * 9);
    const fr = mvk ? (Math.floor(p.walk) % 2 ? "1" : "2") : "0", key = (p.view === "f" && p.greet > 0 && !mvk) ? "fh" : p.view + fr;
    const tx = CT[p.kind][key] || CT[p.kind].f0; if (T.m.material.map !== tx) { T.m.material.map = tx; T.m.material.emissiveMap = tx; if (T.xr) T.xr.material.map = tx; }
    T.g.position.copy(p.pos); T.g.rotation.y = camYaw; if (p.mark) p.mark.position.y = 2.3 + Math.sin(t * 2.6 + i) * .09;
    T.m.scale.set(PW * (p.view === "s" ? p.flip : 1), PH, 1); T.m.position.y = mvk * Math.abs(Math.sin(w)) * .08 - .03;
    T.m.rotation.set(-.38, 0, mvk * Math.sin(w) * .05 + (p.greet > 0 ? Math.sin(t * 6) * .06 : 0));
    if (i < 6) grassU.uP.value[i].copy(p.pos);
    if (p.say) { p.sayT -= dt; if (p.sayT <= 0) p.say.classList.remove("on"); tmp.set(p.pos.x, p.pos.y + 1.75, p.pos.z).project(cam);
      const bw = p.say.offsetWidth / 2 + 8, sx = clamp((tmp.x + 1) / 2 * innerWidth, bw, innerWidth - bw); p.say.style.transform = "translate(" + sx.toFixed(0) + "px," + ((1 - tmp.y) / 2 * innerHeight).toFixed(0) + "px)"; }
  });
  schoolClockTick(); if (schoolFlagG) for (const fl of schoolFlagG.children) fl.rotation.x = Math.sin(t * 2.2 + fl.userData.ph) * .18;
  for (const n of hallNotes || []) { const k = (t * .35 + n.ph * .25) % 1; n.sp.position.set(n.x + Math.sin(t * 1.3 + n.ph) * .25, n.y + k * 2.2, n.z); n.sp.material.opacity = Math.sin(k * Math.PI); n.sp.material.rotation = Math.sin(t * 2 + n.ph) * .3; }
  if (bottleSpr) { bottleSpr.position.y = zoneY(1.8, 11.3) + .55 + Math.sin(t * 2.2) * .07; bottleSpr.material.rotation = Math.sin(t * 1.3) * .15; }
  // お店の 入口
  { let near = null; for (const sp of TRIG) if (sp.test(me.pos.x, me.pos.z)) near = sp;
    if (near !== nearShop) { nearShop = near; const eb = $("#twn-enter"); if (near) { eb.textContent = near.locked ? near.lockMsg : near.act; eb.classList.toggle("lock", !!near.locked); eb.hidden = false; } else eb.hidden = true; } }
  // 鳥
  for (const b of birds) { const d = Math.hypot(me.pos.x - b.g.position.x, me.pos.z - b.g.position.z);
    if (b.st === "sit") { b.g.position.y = b.home.y + Math.abs(Math.sin(t * 3 + b.ph)) * .01; b.wings.forEach((w, k) => w.rotation.z = (k ? -1 : 1) * .05); if (Math.random() < .004) b.g.rotation.y += rq(-1, 1);
      if (d < 2.6) { b.st = "fly"; b.t = 0; const away = new V3(b.g.position.x - me.pos.x, 0, b.g.position.z - me.pos.z).normalize(); b.v.set(away.x * 3.2, 3.4, away.z * 3.2 + 1); flapSound(); } }
    else if (b.st === "fly") { b.t += dt; b.v.y -= dt * .5; b.g.position.addScaledVector(b.v, dt); b.g.rotation.y = Math.atan2(b.v.x, b.v.z); b.wings.forEach((w, k) => w.rotation.z = (k ? -1 : 1) * Math.sin(t * 22) * .9); if (b.t > 5) { b.st = "back"; b.t = 0; } }
    else { b.t += dt; tmp.subVectors(b.home, b.g.position); const L = tmp.length(); if (L < .1 && d > 4) { b.st = "sit"; b.g.position.copy(b.home); } else if (L >= .1) { tmp.normalize(); b.g.position.addScaledVector(tmp, Math.min(L, dt * 4)); b.g.rotation.y = Math.atan2(tmp.x, tmp.z); } b.wings.forEach((w, k) => w.rotation.z = (k ? -1 : 1) * (.4 + Math.sin(t * 6) * .4)); } }
  for (const f of flies) { const d = Math.hypot(me.pos.x - f.g.position.x, me.pos.z - f.g.position.z); if (d < 1.8) f.flee = 1.5; f.flee -= dt;
    tmp.set(Math.sin(t * .7 + f.ph) * 1.2, Math.sin(t * 1.3 + f.ph) * .3, Math.cos(t * .5 + f.ph) * 1.2).add(f.home); if (f.flee > 0) { tmp.x += (f.g.position.x - me.pos.x) * 2; tmp.z += (f.g.position.z - me.pos.z) * 2; tmp.y += 1.5; }
    f.v.lerp(tmp.sub(f.g.position), dt * 1.5); f.g.position.addScaledVector(f.v, dt * (f.flee > 0 ? 1.4 : .6)); f.g.rotation.y = Math.atan2(f.v.x, f.v.z); f.ws.forEach((w, k) => w.rotation.z = Math.sin(t * 18 + f.ph) * 1.1); }
  // けしき
  waterU.uTime.value = t; water.material.map.offset.set(t * .004, t * .006);
  foams.forEach(f => { const s = Math.sin(t * .55 + f.ph), zz = 11.75 + s * .45, y = Y_PROM - (zz - 8) * TA; f.m.position.set(0, y + .03, zz); f.m.material.opacity = (.45 + .45 * Math.max(0, -Math.cos(t * .55 + f.ph))); f.t.offset.x = t * .01 + f.ph; });
  boats.forEach(b => { b.g.position.y = Math.sin(t * 1.1 + b.ph) * .1 - .05; b.g.rotation.z = Math.sin(t * .9 + b.ph) * .05; b.g.rotation.x = Math.sin(t * .7 + b.ph) * .03; });
  windmill.rotation.z = -t * .5; flags.forEach(f => f.m.rotation.x = Math.sin(t * 2.4 + f.ph) * .45);
  puffs.forEach(p => { p.t += dt; const u = (p.t % 3.6) / 3.6; p.m.position.set(p.c.x + u * 1.2, p.c.y + u * 2.8, p.c.z + u * .3); const s = .5 + u * 1.3; p.m.scale.set(s, s, s); p.m.material.opacity = .65 * (1 - u) * Math.min(1, u * 6); });
  clouds.forEach(c => { c.position.x += dt * .6; if (c.position.x > 80) c.position.x = -80; });
  for (const P of prints) if (P.m.visible) { const age = t - P.t, wet = P.m.position.z > 11.2 ? 3 : 1; const o = .9 - age / 14 * wet; P.m.material.opacity = Math.max(0, o); if (o <= 0) P.m.visible = false; }
  grassU.uTime.value = t; if (PB) PB.tick(t, dt, me.pos, me);
  if (waveG) { const dz = Math.abs(me.pos.z - 11.7); waveG.gain.value = !soundOn ? 0 : PORT && PORT.indoor ? .05 + .02 * Math.sin(t * .31) : clamp(1 - dz / 30, .05, 1) * (.2 + .14 * Math.sin(t * .55)); }   // 屋内は 波の かわりに、ひくい 海の ごうごう
  // カメラ
  camTgt.lerp(me.pos, Math.min(1, dt * 4)); const vs = cam.aspect < 1 ? "tall" : "wide", vt = viewUp && !lookOut ? 1 : 0; if (me.moving) lookOut = false; viewK = viewStill ? vt : viewK + clamp(vt - viewK, -dt * 1.6, dt * 1.6); const ve = viewK * viewK * (3 - 2 * viewK), vw = VIEW.near[vs].map((v, i) => lerp(v, VIEW[PORT && PORT.indoor ? "up" : "mid"][vs][i], ve));
  cam.position.set(camTgt.x + Math.sin(camYaw) * vw[0], camTgt.y + vw[1], camTgt.z + Math.cos(camYaw) * vw[0]); cam.lookAt(camTgt.x, camTgt.y + vw[2], camTgt.z); seeThrough(dt); mapSt.tick();
  sun.position.copy(camTgt).add(SUN_OFF); sun.target.position.copy(camTgt);
  // 描く
  if (light) { R.setRenderTarget(null); R.render(S, cam); }
  else { const fy = 0; [mBlurH, mBlurV].forEach(m => { m.uniforms.uPI.value.copy(cam.projectionMatrixInverse); m.uniforms.uCW.value.copy(cam.matrixWorld); m.uniforms.uP.value.set(me.pos.x, me.pos.y + .8, me.pos.z); }); mBlurH.uniforms.uFocus.value = fy; mBlurV.uniforms.uFocus.value = fy;
    R.setRenderTarget(rtA); R.render(S, cam); quad.material = mBlurH; mBlurH.uniforms.tD.value = rtA.texture; R.setRenderTarget(rtB); R.render(postScene, postCam);
    quad.material = mBlurV; mBlurV.uniforms.tD.value = rtB.texture; R.setRenderTarget(null); R.render(postScene, postCam); }
  if (alive) raf = requestAnimationFrame(frame);
}

/* ================= はじめる ================= */
function renderWho() { $("#twn-who").innerHTML = KL.map(k => '<button type="button" data-k="' + k + '" aria-pressed="' + (me && me.kind === k) + '" aria-label="' + CH[k].label + '"><img alt="" src="' + ICON[k] + '"></button>').join(""); }
0 && $("#twn-who").addEventListener("click", e => { const b = e.target.closest("button"); if (!b || !me) return; const k = b.dataset.k; if (k === me.kind) return; const o = people.find(p => p.kind === k); if (o) { swapKind(o, me.kind); o.say && o.say.classList.remove("on"); } swapKind(me, k); renderWho(); });
let nearShop = null, bottleSpr = null;
// むかしばなし：先人の そばで ボタンを おすと ひらく。どこまで 聞いたかは その端末に のこす（ゲームの 記録には さわらない）
const taleKey = k => "twnTale:" + (opts.pid || "") + ":" + k;
let taleP = null, taleI = 0;
function showTale() { const B = SJB[taleP.sjKey], n = B.tales.length, box = $("#twn-tale"), T = taleI < n ? B.tales[taleI] : null;
  box.querySelector(".tt").textContent = T ? T.t : "さいごに";
  box.querySelector(".tb").textContent = T ? T.b : B.final;
  const f = box.querySelector(".tf"); f.hidden = !T; if (T) { f.querySelector("small").textContent = taleP.name + "の ひとこと"; f.querySelector("p").textContent = T.f; }
  box.querySelector(".tdots").innerHTML = Array.from({ length: n + 1 }, (_, i) => '<i class="' + (i === taleI ? "on" : "") + '"></i>').join("");
  box.querySelector(".tprev").disabled = taleI === 0; box.querySelector(".tnext").hidden = taleI >= n;
  try { localStorage.setItem(taleKey(taleP.sjKey), String(Math.min(n, taleI + 1))); } catch (e) {} }
function openTale(p) { taleP = p; p.greet = 1e9; const n = SJB[p.sjKey].tales.length; let i = 0; try { i = +localStorage.getItem(taleKey(p.sjKey)) || 0; } catch (e) {} taleI = i > n ? 0 : i;
  const box = $("#twn-tale"); box.querySelector(".tface").innerHTML = (typeof sjFace === "function") ? sjFace(p.sjKey) : ""; box.querySelector(".tname").textContent = p.name; box.hidden = false; $("#twn-enter").hidden = true; showTale(); }
$("#twn-tale").querySelector(".tprev").onclick = () => { if (taleI > 0) { taleI--; showTale(); } };
$("#twn-tale").querySelector(".tnext").onclick = () => { taleI++; showTale(); };
// 2026-12-12 おんがくの いえ：ゲームの BGMを ぜんぶ きける（つかわれなかった ひみつの 曲も）
const hallPl = {}; let hallId = null, hallG = null;
function hallSongs() { const G0 = { hiru: { title: "漁港の昼", scene: "まち（ふしぎな 島）" }, ...((window.UmiBGM && window.UmiBGM.SONGS) || {}) }, R0 = (window.UmiBGMRoom && window.UmiBGMRoom.SONGS) || {};
  const order = ["minato", "hiru", "asase", "sango", "seseragi", "kitanoumi", "gokkan", "shinkai", "hikari", "fushigi", "rare3", "boss", "nushi", "daiou", "tanken", "hikariuo", "takara", "iseki", "chizu"];
  return [...new Set([...order, ...Object.keys(G0), ...Object.keys(R0)])].filter(id => G0[id] || R0[id]).map(id => { const sg = G0[id] || R0[id];
    return { id, title: sg.title || id, scene: sg.scene || "", secret: !G0[id] || /つかわない/.test(sg.scene || "") || ["takara", "iseki", "chizu"].includes(id) /* takara は 11/18 から ながれない 前の ガチャ曲 */, src: G0[id] ? "game" : "room" }; }).sort((a, b) => a.secret - b.secret); }
function hallStop() { Object.values(hallPl).forEach(p => { try { p.stop(); } catch (e) {} }); tuneStop(); hallId = null; hallRender(); }
function hallPlay(sg) { initAudio(); if (!AC) return; if (!hallG) { hallG = AC.createGain(); hallG.gain.value = .55; hallG.connect(AC.destination); }
  Object.values(hallPl).forEach(p => { try { p.stop(); } catch (e) {} }); tuneStop();
  if (sg.id === "hiru") { hallId = "hiru"; tunePlay(.34); hallRender(); return; }   // まちの 曲は 焼いた 音を そのまま
  const lib = sg.src === "game" ? window.UmiBGM : window.UmiBGMRoom; if (!lib) return;
  if (!hallPl[sg.src]) { const g = hallG; hallPl[sg.src] = lib.player(new Proxy(AC, { get: (t, k) => k === "destination" ? g : (typeof t[k] === "function" ? t[k].bind(t) : t[k]) })); }
  try { hallPl[sg.src].play(sg.id); hallId = sg.id; } catch (e) { console.error(e); hallId = null; } hallRender(); }
function hallRender() { const box = $("#twn-hall"); if (!box || box.hidden) return; const L = hallSongs(), esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let sec = false; box.querySelector(".hlist").innerHTML = L.map(sg => { let h = ""; if (sg.secret && !sec) { sec = true; h += '<div class="hsec">ひみつの 曲（ゲームでは ながれない 曲）</div>'; }
    const on = hallId === sg.id, inf = (typeof HALL_INFO !== "undefined" && HALL_INFO[sg.id]) || null;
    return h + '<button type="button" class="htr' + (on ? " on" : "") + (sg.secret ? " sec" : "") + '" data-id="' + sg.id + '"><span class="hic">' + (on ? "■" : "▶") + '</span><span class="htx"><b>' + esc(sg.title) + '</b><small>' + esc(sg.secret ? "ひみつの 曲" : sg.scene) + '</small>' + (on && inf ? '<em>' + esc(inf.notes) + '</em>' : '') + '</span>' + (on ? '<span class="heq"><i></i><i></i><i></i></span>' : '') + '</button>'; }).join("");
  box.querySelectorAll(".htr").forEach(b => b.onclick = () => { const sg = L.find(x => x.id === b.dataset.id); if (hallId === sg.id) hallStop(); else hallPlay(sg); }); }
function openHall() { const box = $("#twn-hall"); box.hidden = false; tuneGo(); $("#twn-enter").hidden = true; if (waveG) try { waveG.gain.setTargetAtTime(0, AC.currentTime, .3); } catch (e) {} hallRender(); }
$("#twn-hall").querySelector(".hclose").onclick = () => { hallStop(); $("#twn-hall").hidden = true; nearShop = null; tuneGo(); };
offs.push(() => { Object.values(hallPl).forEach(p => { try { p.stop(); } catch (e) {} }); });
$("#twn-tale").querySelector(".tclose").onclick = () => { $("#twn-tale").hidden = true; if (taleP) taleP.greet = 0; taleP = null; nearShop = null; };
const TRIG = PB ? PB.trig : SHOPS.map(sp => ({ key: sp.key, act: sp.act, start: [sp.door.x, sp.door.z + .3], test: (x, z) => Math.hypot(x - sp.door.x, z - sp.door.z) < 1.15 })).concat([
  { key: "umi", act: "ふしぎな海へ いく", locked: !opts.umiOpen, lockMsg: "ふしぎな海は まだ ひらいて いないよ", start: [-2, 10.6], test: (x, z) => z > 10.9 && z < 12.6 && !(x > 11.5 && x < 14.9) && Math.abs(x - KURAGE_SPOT.x) > 2.8 },   // いりえの まわりは いりえを ゆうせん
  { key: "tsuri", act: "さんばしで つりを する", start: [13.2, 27.2], test: (x, z) => x > 12.2 && x < 14.2 && z > 26.6 }].concat(SHIP_OK ? [
  { key: "ship", act: "船で ベーリング海へ いく", start: [13.2, 19], test: (x, z) => x > 12.2 && x < 14.2 && z > 20.6 && z < 24.6 }] : []));
if (!PORT) {
if (hallDoor) TRIG.push({ key: "hall", act: "おんがくの いえで 曲を きく", start: [hallDoor.x, hallDoor.z + .3], test: (x, z) => Math.hypot(x - hallDoor.x, z - hallDoor.z) < 1.2 });
if (obakeDoor) TRIG.push({ key: "obake", act: "クラゲの おばけやしきに はいる", start: [obakeDoor.x, obakeDoor.z + .3], test: (x, z) => Math.hypot(x - obakeDoor.x, z - obakeDoor.z) < 1.2 });
if (ehonDoor) TRIG.push({ key: "ehon", act: "えほんやさんで お話を 読む", start: [ehonDoor.x, ehonDoor.z + .3], test: (x, z) => Math.hypot(x - ehonDoor.x, z - ehonDoor.z) < 1.2 });
TRIG.push({ key: "umimi", act: "けしきを ながめる", get yaw() { return Math.cos(camYaw) < 0 ? 0 : Math.PI; }, run: done => setTimeout(done, 1500), start: [0, -25], test: (x, z) => Math.abs(x) < 2.6 && z < -22.4 && z > -26.5 });   // おかの ベンチ：海の ほうを むく／もどす
TRIG.push({ key: "kurage", act: "クラゲの いりえを のぞく", start: [KURAGE_SPOT.x - 1.9, KURAGE_SPOT.z], test: (x, z) => Math.abs(x - KURAGE_SPOT.x) < 2.8 && z > KURAGE_SPOT.z - 2.6 && z < 12.6 });   // ちかくに 来たら すぐ えらべる
if (schoolDoor) TRIG.push({ key: "school", act: "うみの がっこうで クイズを する", start: [schoolDoor.x, schoolDoor.z + .3], test: (x, z) => Math.hypot(x - schoolDoor.x, z - schoolDoor.z) < 1.2 }); }
// 2026-12-12 うみの がっこう：さかな クイズは quiz.js に わけて、はいる ときだけ よみこむ（まちも つりも 重く しない）
let quizBusy = false;
function loadQuiz() { if (window.UmiQuiz) return Promise.resolve(); return new Promise((ok, ng) => { const sc = document.createElement("script"); sc.src = "quiz.js?v=20261224a"; sc.onload = ok; sc.onerror = ng; document.head.appendChild(sc); }); }
function openSchool() { if (quizBusy) return; quizBusy = true; tuneSoft(true); $("#twn-enter").hidden = true; if (waveG) try { waveG.gain.setTargetAtTime(0, AC.currentTime, .3); } catch (e) {}
  const host = document.querySelector(".twn");
  loadQuiz().then(() => { window.UmiQuiz.open(host, { pid: opts.pid, onFlag: () => schoolFlagsRefresh(), onClose: () => { quizBusy = false; tuneSoft(false); nearShop = null; schoolFlagsRefresh(); } }); })
    .catch(() => { quizBusy = false; tuneSoft(false); nearShop = null; $("#twn-hint").textContent = "クイズを よみこめなかったよ。もう いちど ためしてね"; }); }
// 2026-12-18 えほんやさん：本だなと 読む しくみ（ehon.js）は はいる ときだけ よみこむ
let ehonBusy = false;
function openEhon() { if (ehonBusy) return; ehonBusy = true; tuneSoft(true); $("#twn-enter").hidden = true; if (waveG) try { waveG.gain.setTargetAtTime(0, AC.currentTime, .3); } catch (e) {}
  const end = () => { ehonBusy = false; tuneSoft(false); nearShop = null; for (const k in keys) keys[k] = 0; }, go = () => { if (alive) window.UmiEhon.open(root, { onClose: end }); };
  if (window.UmiEhon) { go(); return; }
  const sc = document.createElement("script"); sc.src = "ehon.js?v=20261218a"; sc.onload = go; sc.onerror = () => { sc.remove(); end(); $("#twn-hint").textContent = "絵本を よみこめなかったよ。もう いちど ためしてね"; $("#twn-hint").style.opacity = 1; }; document.head.appendChild(sc); }
// 2026-12-13 クラゲの いりえ：ほうそくの あそび（kurage.js）は のぞく ときだけ よみこむ
let kurageBusy = false;
function openKurage() { if (kurageBusy) return; kurageBusy = true; tuneSoft(true); $("#twn-enter").hidden = true; if (waveG) try { waveG.gain.setTargetAtTime(0, AC.currentTime, .3); } catch (e) {}
  const host = document.querySelector(".twn"), go = () => window.UmiKurage.open(host, { pid: opts.pid, onClose: () => { kurageBusy = false; tuneSoft(false); nearShop = null; } });
  if (window.UmiKurage) { go(); return; }
  const sc = document.createElement("script"); sc.src = "kurage.js?v=20261213k"; sc.onload = go;
  sc.onerror = () => { kurageBusy = false; tuneSoft(false); nearShop = null; $("#twn-hint").textContent = "あそびを よみこめなかったよ。もう いちど ためしてね"; }; document.head.appendChild(sc); }
$("#twn-enter").onclick = () => { if (!nearShop || nearShop.locked) return; if (nearShop.run) { if (nearShop.key === "umimi" || nearShop.key === "look:view") lookOut = true; if (nearShop.yaw !== undefined) camYawT = camYaw + angLerp(0, nearShop.yaw - camYaw, 1); $("#twn-enter").hidden = true; nearShop.run(() => { nearShop = null; }); return; } if (nearShop.key === "kurage") { openKurage(); return; } if (nearShop.key === "tale") { openTale(nearShop.p); return; } if (nearShop.key === "hall") { openHall(); return; } if (nearShop.key === "school") { openSchool(); return; } if (nearShop.key === "ehon") { openEhon(); return; } const k = nearShop.key; stop(); if (opts.onShop) opts.onShop(k); };
$("#twn-back").onclick = () => stop();
(async () => {
  const P = opts.me || { av: "kuma", name: "" }; const myKey = await bakeChar(CH[P.av] ? P.av : "kuma", P.hat);
  const others = (opts.others || []).filter(o => CH[o.av]).slice(0, 6); const oKeys = []; for (const o of others) oKeys.push(await bakeChar(o.av, o.hat));
  const used = new Set([P.av, ...others.map(o => o.av)]); const folk = KL.filter(k => !used.has(k) && !(PORT && PORT.away.includes(k))).slice(0, Math.max(0, (PORT && PORT.folkMax != null ? PORT.folkMax : 5) - others.length)); const fKeys = []; for (const k of folk) fKeys.push(await bakeChar(k));
  const res = PORT ? [] : (opts.residents || []).filter(r => SJB[r.key]);
  const bookT = (() => { const [c, g] = mk(128, 104); g.fillStyle = "#fffaf0"; g.strokeStyle = "#8a5a32"; g.lineWidth = 6; g.beginPath(); g.roundRect(4, 4, 120, 96, 22); g.fill(); g.stroke();
    g.fillStyle = "#c8543a"; g.beginPath(); g.moveTo(20, 30); g.quadraticCurveTo(42, 22, 62, 30); g.lineTo(62, 82); g.quadraticCurveTo(42, 74, 20, 82); g.closePath(); g.fill(); g.beginPath(); g.moveTo(66, 30); g.quadraticCurveTo(86, 22, 108, 30); g.lineTo(108, 82); g.quadraticCurveTo(86, 74, 66, 82); g.closePath(); g.fill();
    g.fillStyle = "#fff4e0"; g.beginPath(); g.moveTo(25, 33); g.quadraticCurveTo(42, 27, 60, 34); g.lineTo(60, 76); g.quadraticCurveTo(42, 70, 25, 76); g.closePath(); g.fill(); g.beginPath(); g.moveTo(68, 34); g.quadraticCurveTo(86, 27, 103, 33); g.lineTo(103, 76); g.quadraticCurveTo(86, 70, 68, 76); g.closePath(); g.fill();
    g.strokeStyle = "#c8b890"; g.lineWidth = 3; [44, 52, 60].forEach(y => { g.beginPath(); g.moveTo(31, y); g.lineTo(54, y + 1); g.moveTo(74, y + 1); g.lineTo(97, y); g.stroke(); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(); const rKeys = []; for (const r of res) { const B = SJB[r.key]; rKeys.push(await bakeSvg("sj:" + r.key, { f0: B.svg(0), f1: B.svg(1), f2: B.svg(-1) })); }
  const locs = PORT ? [] : (opts.locals || []).filter(l => LOCB[l.key]); const lKeys = []; for (const l of locs) { const B = LOCB[l.key], hd = locHead(l.key); lKeys.push(await bakeSvg("loc:" + l.key, { f0: SJW(B.svg(0, hd)), f1: SJW(B.svg(1, hd)), f2: SJW(B.svg(-1, hd)) })); }
  if (!alive) return;
  mergeAll(); resize(); OCC.forEach(o => { o.k = .5; });   // すける 材質を、はじめの 画面の うちに 用意して おく（歩いて いる とちゅうで 止まらない ように）
  const start = opts.at && TRIG.find(s => s.key === opts.at); const sx = start ? start.start[0] : 0, sz = start ? start.start[1] : -10.2;   // 12/10 はじめは 町の まんなか、時計塔の 前から
  me = person(myKey, sx, sz, true); if (start) camYaw = camYawT = 0;
  const spots = PORT ? PORT.spots : [[-7, 5.5], [13.2, 22], [-6, 10.2], [5, -12], [4, 10.3], [-6, -11], [8, -26], [-14, 5.6], [16, -11]];
  others.forEach((o, i) => { const p = person(oKeys[i], spots[i][0], spots[i][1]); p.name = o.name; });
  folk.forEach((k, i) => person(fKeys[i], spots[others.length + i][0], spots[others.length + i][1]));
  res.forEach((r, i) => { const B = SJB[r.key], p = person(rKeys[i], B.spot[0], B.spot[1]); p.name = r.name; p.lines = B.lines; p.sjKey = r.key; p.sameHat = B.hat && P.hat === B.hat ? B.sameHat : null; p.home = new V3(B.spot[0], 0, B.spot[1]);
    p.mark = new THREE.Sprite(new THREE.SpriteMaterial({ map: bookT, depthTest: false, transparent: true })); p.mark.scale.set(.62, .5, 1); p.mark.position.y = 2.3; p.mark.renderOrder = 20; p.t.g.add(p.mark);
    TRIG.push({ key: "tale", p, act: r.name + "の むかしばなしを きく", test: (x, z) => Math.hypot(x - p.pos.x, z - p.pos.z) < 2.2 }); });
  locs.forEach((l, i) => { const B = LOCB[l.key], p = person(lKeys[i], B.spot[0], B.spot[1]); p.name = l.name; p.lines = B.lines; p.rumors = l.rumors || []; p.home = new V3(B.spot[0], 0, B.spot[1]); });
  if (opts.bottle && !PORT) { const [c, g] = mk(96, 128); g.fillStyle = "rgba(255,250,220,.35)"; g.beginPath(); g.arc(48, 70, 46, 0, TAU); g.fill();
    g.fillStyle = "#cfeefa"; g.strokeStyle = "#5a8aa8"; g.lineWidth = 4; g.beginPath(); g.roundRect(28, 44, 40, 70, 14); g.fill(); g.stroke(); g.beginPath(); g.roundRect(39, 22, 18, 26, 5); g.fill(); g.stroke();
    g.fillStyle = "#c8945e"; g.fillRect(40, 12, 16, 14); g.fillStyle = "#fff4dc"; g.save(); g.translate(48, 80); g.rotate(-.2); g.fillRect(-12, -16, 24, 32); g.fillStyle = "#c8543a"; g.fillRect(-12, -16, 24, 6); g.restore();
    const t2 = new THREE.CanvasTexture(c); t2.colorSpace = THREE.SRGBColorSpace; bottleSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: t2 })); bottleSpr.scale.set(.75, 1, 1);
    bottleSpr.position.set(1.8, zoneY(1.8, 11.3) + .55, 11.3); S.add(bottleSpr);
    TRIG.push({ key: "bottle", act: "ながれついた びんを ひろう", start: [1.8, 10.6], test: (x, z) => bottleSpr && Math.hypot(x - 1.8, z - 11.3) < 1.6 }); }
  // 12/10 出てきた ところに ほかの キャラが いないように：近すぎる 人は 少し はなれた 場所へ うつし、着いて すぐは 話しかけて こない
  { const CLR = 5.5; for (const p of people) { if (p.me) continue; p.cool = 3;
      if (Math.hypot(p.pos.x - me.pos.x, p.pos.z - me.pos.z) >= CLR) continue; let best = null, bd = 1e9;
      for (let k = 0; k < 120; k++) { const a = k * 2.399, rr = CLR + (k % 6) * .6, x = me.pos.x + Math.sin(a) * rr, z = me.pos.z + Math.cos(a) * rr;
        if (!free(x, z) || zoneY(x, z) == null || people.some(q => q !== p && !q.me && Math.hypot(q.pos.x - x, q.pos.z - z) < 1.6)) continue; const d = Math.hypot(x - p.pos.x, z - p.pos.z); if (d < bd) { bd = d; best = [x, z]; } }
      if (best) { p.pos.set(best[0], zoneY(best[0], best[1]), best[1]); p.t.g.position.copy(p.pos); p.lastPrint.copy(p.pos); if (p.home) p.home.set(best[0], 0, best[1]); } } }
  if (location.protocol === "file:" || location.hostname === "localhost") window.__twnOcc = () => OCC.map(o => [o.ms.length, o.b.map(v => +v.toFixed(1)).join(), +o.top.toFixed(1), o.k, o.ms.map(m => m.userData.solid === mOcc ? "w" : m.userData.solid === mOccP ? "p" : m.userData.solid.map ? "t" : "#" + m.userData.solid.color.getHexString()).join(" ")]); window.__twnTp = (x, z, yaw) => { me.pos.set(x, zoneY(x, z), z); camTgt.copy(me.pos); if (yaw !== undefined) camYaw = camYawT = yaw; let c = 0, n = 0; S.traverseVisible(o => { if (o.isMesh || o.isSprite) { c++; const q = o.geometry; n += (q.index ? q.index.count : q.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); } }); return { fps: fpsEl.textContent, parts: c, tris: Math.round(n) }; };
  $("#twn-load").classList.add("done"); raf = requestAnimationFrame(frame); tuneReady = true; if (!PORT || PORT.bgm) { if (warmAC) initAudio(); tuneGo(); } if (opts.onReady) opts.onReady();
})();

  return stop;
}
// タブに「まち」を たす
(function addTab() {
  const bar = document.getElementById("tabbar"); if (!bar || bar.querySelector('[data-tab="machi"]')) return;
  const b = document.createElement("button"); b.dataset.tab = "machi"; b.setAttribute("aria-pressed", "false");
  b.innerHTML = '<img src="bg/dai-machi.webp?v=1" alt="" width="34" height="34"><span>まち</span>';
  b.onclick = e => { e.stopPropagation(); openTown(); }; bar.appendChild(b);
})();
})();
