/* 2026-12-18 クラゲの おばけやしき 第1層「しずんだ おやしき」（試験版だけ・ためし）
   まちの おやしきに はいった ときだけ town.js が よみこむ。歩く・カメラ・ペラペラの キャラ・影は town.js の ものを そのまま つかい、
   ここには へやの かべ・ゆか・家具・しらべる ところだけを 書く（ベーリング海の 港と おなじ しくみ）。
   へやの ならび：いりぐち → ホール →（西）絵の ろうか → しょくどう → なかにわ（いど）→ しょさい → ものおき（ちかへの かいだん）→ ホール。
   いりぐちと でぐちが となりあう（お化け屋敷の 定番）。クラゲの おにごっこは まだ 入れない（つぎの 段）。 */
(function () {
  const Y0 = .5, WT = .3, WH = 2.7, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ROOMS = { hall: [-6, 6, -12, 2], ro: [-20, -6, -8.5, -5.5], din: [-20, -8, -24, -8.5], yard: [-8, 8, -28, -12], lib: [8, 20, -28, -12], st: [6, 20, -12, 2] };
  const inR = (r, x, z) => x > r[0] && x < r[1] && z > r[2] && z < r[3];
  const room = (x, z) => { for (const k in ROOMS) if (inR(ROOMS[k], x, z)) return k; return null; };
  const zoneY = (x, z) => room(x, z) ? Y0 : null;
  const surface = (x, z) => room(x, z) === "yard" ? "stone" : "wood";
  // かべ：[z, x0, x1]（よこ）と [x, z0, z1]（たて）。あいだが 戸口
  const HW = [[2, -6, -1.3], [2, 1.3, 20], [-5.5, -20, -6], [-8.5, -20, -17], [-8.5, -14, -6], [-12, -8, 8, "yard-"], [-12, 8, 12], [-12, 15, 20], [-24, -20, -8], [-28, -8, 8, "yard+"], [-28, 8, 20]];
  const VW = [[-20, -24, -5.5], [-8, -28, -24, "yard+"], [-8, -24, -20, "yard+"], [-8, -17, -12, "yard+"], [-8, -12, -8.5], [-6, -12, -8.5], [-6, -5.5, 2], [6, -12, -8.5], [6, -5.5, 2], [8, -28, -22, "yard-"], [8, -19, -12, "yard-"], [20, -28, 2]];
  const DOORS = [["h", 2, -1.3, 1.3], ["v", -6, -8.5, -5.5], ["h", -8.5, -17, -14], ["v", -8, -20, -17], ["v", 8, -22, -19], ["h", -12, 12, 15], ["v", 6, -8.5, -5.5]];
  const HOLE = [15, 18, -6, -2];   // ちかへの かいだんの あな

  const LOOK = {
    clock: { t: "大きな ふりこ時計", b: "コチ、コチ……ボーン。12時の かねが なった。<br>でも はりは 12時の まま。ずっと うごいて いない みたい。" },
    candle: { t: "ろうそく", b: "ゆらっ……。火が ふっと 小さく なった。<br>いまにも きえそう。だれも いないのに、いま 息を ふきかけられた みたいだった。" },
    wind: { t: "まど", b: "ヒュウウ……ガタガタッ。<br>まどの すきまから、つめたい 風が はいって くる。まどの むこうで、なにかが ゆらっと うごいた 気が した。" },
    chair: { t: "いす", b: "いすが 1つだけ、すこし ひいて ある。<br>さっきまで、だれかが すわって いた みたいに あたたかい……。" },
    sara: { t: "おさらの たな", b: "1まい、2まい、3まい……。<br>おさらが 1まい たりない。どこへ いったんだろう。" },
    taru: { t: "たる", b: "たるの 中から、コトッ……と 音が した。<br>ふたを あけて みたけど、からっぽ。" },
    diver: { t: "むかしの せんすいふく", b: "どうの かぶとに、まるい まど。ホースで 船の 上から 空気を おくって もらい、海の そこを あるいたんだ。180年 いじょう まえの イギリスで、この 形が できたと いわれて いるよ。" },
    up: { t: "上への かいだん", b: "上は まっくら。とびらには かぎが かかって いる。（上の 階は まだ つくって いないよ）" },
    pic: { t: "やしきの 主たちの 絵", b: "マダイ、フグ、カサゴ、タツノオトシゴ。むかし この やしきに すんで いた 魚たち…らしい。目が こっちを 見て いる 気が する。" },
    fire: { t: "あおい だんろ", b: "火なのに、あおと みどりの いろ。手を かざしても あつく ない。海の そこの ふしぎな 火だ。" },
    well: { t: "なかにわの いど", b: "のぞくと、ずっと 下の ほうで あおい 光が ゆれて いる。あわが ぽこっと 上がって きた。むかしの 日本の いどには、こんな ふうに 屋根と つるべ（ロープと おけ）が ついて いたよ。" },
    tama0: { t: "ひかる たま", b: "つくえの 上で、しずくの ような たまが ひかって いる。いいつたえでは、海の 神さま わたつみが、やまさちひこに「しおみつ たま」と「しおひる たま」を わたした。しおひる たまは、海の 水を ひかせる たまだよ。" },
    books: { t: "海の 本だな", b: "せなかの 文字は 魚の ことばで 書いて あって、よめない。本の あいだに、ほそながい 貝の しおりが はさまって いた。" },
    down: { t: "ちかへの かいだん", b: "ひんやりした しおの においが する。下の ほうで、クラゲの ような 光が ちらちら して いる。（ちかは これから つくるよ）" },
    anchor: { t: "いかりと 船の かじ", b: "やしきの 主が のって いた 船の ものかな。いかりには 貝が びっしり ついて いる。" },
  };
  function openLook(root, k, done) { const L = LOOK[k], box = document.createElement("div"); box.className = "tale"; box.id = "prt-look";
    box.innerHTML = '<div class="tin" role="dialog" aria-label="' + L.t + '"><p class="tt" style="margin-top:2px">' + L.t + '</p><p style="margin:0;font-size:16px;font-weight:700;line-height:1.8">' + L.b + '</p><div class="tact" style="margin-top:10px"><button type="button" class="tclose">とじる</button></div></div>';
    const end = () => { box.remove(); done(); }; box.querySelector(".tclose").onclick = end; box.onclick = e => { if (e.target === box) end(); }; root.appendChild(box); }

  function build(K) {
    const { THREE, S, root, put, M, RB, SPH, CYL, CONE, BOX, G, obB: obB0, obC: obC0, mk, tex, noiseTex, mGlass, rr, TAU, setSeed } = K;
    const ticks = [], occ = [], CANDS = []; setSeed(77);
    const OBL = [], OCL = [], obB = (a, b, c, d) => { obB0(a, b, c, d); OBL.push([a, b, c, d]); }, obC = (x, z, r) => { obC0(x, z, r); OCL.push([x, z, r]); };
    const glow = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.35, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
    const spr = (x, y, z, sz, col, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x, y, z); s.scale.set(sz, sz, 1); S.add(s); return s; };
    const emi = (col, e, k) => M(col, { k: "ys" + k, p: { map: null, emissive: new THREE.Color(e), emissiveIntensity: .95 } });
    const live = (geo, m, x, y, z, par) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = false; (par || S).add(o); return o; };
    /* ---- ざいりょう（クレヨンの ような ざらざらを 少し） ---- */
    const PAPER = M("#ffffff", { k: "yspaper", p: { map: noiseTex("#8f7fb6", (g, Z) => { for (let x = 0; x < Z; x += 32) { g.fillStyle = "rgba(255,240,255,.16)"; g.fillRect(x, 0, 12, Z); }
      for (let y = 8; y < Z; y += 32) for (let x = 22; x < Z; x += 32) { g.fillStyle = "rgba(255,226,170,.35)"; g.beginPath(); g.arc(x, y + (x / 32 % 2) * 16, 3.2, 0, TAU); g.fill(); }
      for (let i = 0; i < 260; i++) { g.fillStyle = "rgba(40,20,60," + rr(.03, .08) + ")"; g.fillRect(rr(0, Z), rr(0, Z), rr(1, 4), rr(1, 2)); } }, 128), roughness: .9 }, uvs: .55 });
    const YARDW = M("#ffffff", { k: "ysyardw", p: { map: noiseTex("#8a86a0", (g, Z) => { for (let y = 0, r = 0; y < Z; y += 22, r++) for (let x = (r % 2) * 20; x < Z + 40; x += 40) { g.fillStyle = ["#948fa8", "#7f7a96", "#8c88a0", "#77738e"][Math.floor(rr(0, 4))]; g.beginPath(); g.roundRect(x - 19, y + 1, 38, 20, 5); g.fill(); }
      for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(90,150,100," + rr(.2, .45) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(Z * .6, Z), rr(3, 9), rr(2, 5), 0, 0, TAU); g.fill(); } }, 128), roughness: .95 }, uvs: .5 });
    const FLOOR = M("#ffffff", { k: "ysfloor", p: { map: noiseTex("#8e6446", (g, Z) => { for (let y = 0; y < Z; y += 21) { g.fillStyle = ["#94684a", "#875c40", "#9a6e4e", "#80583e"][Math.floor(rr(0, 4))]; g.fillRect(0, y, Z, 19); g.fillStyle = "rgba(40,20,10,.45)"; g.fillRect(0, y + 19, Z, 2); g.fillRect(rr(0, Z), y, 2, 19); }
      for (let i = 0; i < 120; i++) { g.strokeStyle = "rgba(255,220,180,.08)"; g.lineWidth = 1.5; const y = rr(0, Z); g.beginPath(); g.moveTo(rr(0, Z), y); g.lineTo(rr(0, Z), y + rr(-2, 2)); g.stroke(); } }, 256), roughness: .8 }, uvs: .3 });
    const CARPET = M("#ffffff", { k: "yscarpet", p: { map: noiseTex("#a8424e", (g, Z) => { g.strokeStyle = "rgba(255,210,120,.55)"; g.lineWidth = 4; g.strokeRect(10, -4, Z - 20, Z + 8); for (let y = 16; y < Z; y += 40) { g.fillStyle = "rgba(255,210,120,.45)"; g.beginPath(); g.moveTo(Z / 2, y); g.lineTo(Z / 2 + 12, y + 12); g.lineTo(Z / 2, y + 24); g.lineTo(Z / 2 - 12, y + 12); g.closePath(); g.fill(); }
      for (let i = 0; i < 300; i++) { g.fillStyle = "rgba(60,10,30," + rr(.05, .12) + ")"; g.fillRect(rr(0, Z), rr(0, Z), 2, 2); } }, 128), roughness: 1 }, uvs: .42 });
    const FLAG = M("#ffffff", { k: "ysflag", p: { map: noiseTex("#7e8a86", (g, Z) => { for (let i = 0; i < 26; i++) { g.fillStyle = ["#8a9692", "#75817e", "#909a94", "#6e7a78"][i % 4]; g.beginPath(); g.roundRect(rr(-10, Z), rr(-10, Z), rr(40, 70), rr(36, 60), 10); g.fill(); }
      g.strokeStyle = "rgba(40,50,50,.5)"; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(rr(0, Z), rr(0, Z)); g.lineTo(rr(0, Z), rr(0, Z)); g.stroke(); }
      for (let i = 0; i < 90; i++) { g.fillStyle = "rgba(110,170,110," + rr(.25, .55) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(2, 8), rr(2, 5), 0, 0, TAU); g.fill(); } }, 256), roughness: .95 }, uvs: .22 });
    const BOOKS = M("#ffffff", { k: "ysbooks", p: { map: noiseTex("#4a3020", (g, Z) => { for (let r = 0; r < 4; r++) { let x = 4; const y0 = r * 64 + 6; while (x < Z - 8) { const w = rr(7, 15), h = rr(44, 56); g.fillStyle = ["#c8543a", "#3e8ec8", "#e8a23a", "#4aa874", "#7a66c8", "#e9dcc0", "#2a6a6a"][Math.floor(rr(0, 7))]; g.fillRect(x, y0 + 56 - h, w, h); g.fillStyle = "rgba(255,230,160,.5)"; g.fillRect(x + 1, y0 + 56 - h + 8, w - 2, 3); x += w + 1.5; if (rr(0, 1) < .08) x += 10; } g.fillStyle = "#6a4426"; g.fillRect(0, y0 + 56, Z, 8); } }, 256), roughness: .9 }, uvs: .42 });
    const WOODK = M("#6e4630"), WOODL = M("#a8744a"), TRIM = M("#efe2c8"), GOLD = M("#d8a84a", { k: "ysgold", p: { map: null, roughness: .35, metalness: .3 } }), DARKV = M("#1c1828", { k: "ysdark", p: { map: null, roughness: 1 } }),
      WAIN = M("#5a3c2c"), BRASS = M("#c8963c", { k: "ysbrass", p: { map: null, roughness: .35, metalness: .35 } }), CANVAS = M("#cbb48a"), STONE = M("#9a96a8"), KELP = M("#4f8a5e"), KELP2 = M("#6aa874"),
      JELLY = emi("#e8dcff", "#b8a0ff", "jel"), CANDLE = emi("#fff4d8", "#ffcc70", "can"), FIRE = emi("#b8fff0", "#40e0c8", "fire"), MOONW = emi("#cfe0ff", "#7a9ad8", "moon"), TAMA = emi("#dff8ff", "#8ad8ff", "tama");
    /* ---- ゆか ---- */
    put(BOX(200, .2, 200), DARKV, 0, Y0 - .45, -12, { cast: false, ground: true });
    const floorR = (x0, x1, z0, z1, m) => put(BOX(x1 - x0, .3, z1 - z0), m, (x0 + x1) / 2, Y0 - .15, (z0 + z1) / 2, { cast: false, ground: true });
    for (const k in ROOMS) { const r = ROOMS[k]; if (k === "st") continue; floorR(r[0], r[1], r[2], r[3], k === "yard" ? FLAG : FLOOR); }
    floorR(6, HOLE[0], -12, 2, FLOOR); floorR(HOLE[1], 20, -12, 2, FLOOR); floorR(HOLE[0], HOLE[1], -12, HOLE[2], FLOOR); floorR(HOLE[0], HOLE[1], HOLE[3], 2, FLOOR);
    const rug = (x0, x1, z0, z1) => put(BOX(x1 - x0, .03, z1 - z0), CARPET, (x0 + x1) / 2, Y0 + .015, (z0 + z1) / 2, { cast: false, ground: true });
    rug(-1.1, 1.1, -9, 1.6); rug(-19.4, -6.6, -7.6, -6.4); rug(11, 17, -23, -17);
    /* ---- かべ（4m より ながい かべは わけて おく：手前に 来た ところだけ すける ように） ---- */
    const seg = (horiz, c, a0, a1, side) => { for (let a = a0; a < a1 - .01; a += 4) { const b = Math.min(a1, a + 4), L = b - a, m = (a + b) / 2;
        const P = (geo, mat, y, off, o) => horiz ? put(geo, mat, m, y, c + (off || 0), o) : put(geo, mat, c + (off || 0), y, m, o);
        const D = (w, h, t) => horiz ? BOX(w, h, t) : BOX(t, h, w);
        if (side) { const s = side === "yard+" ? 1 : -1; P(D(L, WH, WT / 2), PAPER, Y0 + WH / 2, -s * WT / 4); P(D(L, WH, WT / 2), YARDW, Y0 + WH / 2, s * WT / 4); }   // yard+：なかにわが ＋がわ
        else P(D(L, WH, WT), PAPER, Y0 + WH / 2, 0);
        P(D(L, .8, WT + .07), WAIN, Y0 + .4, 0); P(D(L + .02, .14, WT + .14), TRIM, Y0 + WH + .02, 0); P(D(L, .06, WT + .1), TRIM, Y0 + .82, 0);
        const bx = horiz ? [a, b, c - WT / 2, c + WT / 2] : [c - WT / 2, c + WT / 2, a, b]; obB(...bx); occ.push(bx); } };
    HW.forEach(w => seg(true, w[0], w[1], w[2], w[3])); VW.forEach(w => seg(false, w[0], w[1], w[2], w[3]));
    // 戸口：わくと、上の かべ
    DOORS.forEach(([o, c, a, b]) => { const m = (a + b) / 2, L = b - a, top = 2.3, h = WH - top;
      const P = (geo, mat, y, along, o2) => o === "h" ? put(geo, mat, along, y, c, o2) : put(geo, mat, c, y, along, o2);
      P(o === "h" ? BOX(L, h, WT) : BOX(WT, h, L), PAPER, Y0 + top + h / 2, m); P(o === "h" ? BOX(L + .02, .14, WT + .14) : BOX(WT + .14, .14, L + .02), TRIM, Y0 + WH + .02, m);
      P(o === "h" ? BOX(L + .3, .16, WT + .12) : BOX(WT + .12, .16, L + .3), TRIM, Y0 + top, m);
      [a, b].forEach(e => P(o === "h" ? BOX(.16, top, WT + .14) : BOX(WT + .14, top, .16), TRIM, Y0 + top / 2, e)); });
    occ.push([-1.3, 1.3, 2 - WT / 2, 2 + WT / 2]);
    // 月の あかりが さす まど（かべに かいた まど）
    const winOn = (x, z, face, w, h) => { const P = (geo, mat, dy, d, o) => put(geo, mat, x + (face === "x" ? d : 0), Y0 + dy, z + (face === "z" ? d : 0), o), q = face === "z" ? .2 : -.2;
      P(face === "z" ? BOX(w + .2, h + .2, .06) : BOX(.06, h + .2, w + .2), TRIM, 1.55, q); P(face === "z" ? BOX(w, h, .05) : BOX(.05, h, w), MOONW, 1.55, q * 1.25, { cast: false });
      P(face === "z" ? BOX(.06, h, .06) : BOX(.06, h, .06), TRIM, 1.55, q * 1.4); P(face === "z" ? BOX(w, .06, .06) : BOX(.06, .06, w), TRIM, 1.55, q * 1.4); };
    [-4.6, 4.6].forEach(x => winOn(x, -12 + WT / 2, "z", 1.1, 1.5)); [-17, -11].forEach(x => winOn(x, -24 + WT / 2, "z", 1.1, 1.5)); [12, 16].forEach(x => winOn(x, -28 + WT / 2, "z", 1.1, 1.5));
    /* ---- ホール ---- */
    // 大かいだん（2かいへ。まだ 上がれない）
    for (let i = 0; i < 8; i++) { const zz = -9.2 - i * .34; put(BOX(4.2, .2 * (i + 1), .36), WOODL, 0, Y0 + .1 * (i + 1), zz); put(BOX(2.2, .02, .36), CARPET, 0, Y0 + .2 * (i + 1) + .01, zz, { cast: false }); }
    put(BOX(4.2, 1.6, .5), WOODL, 0, Y0 + .8, -11.75);
    [-2.15, 2.15].forEach(s => { for (let i = 0; i <= 8; i++) put(CYL(.04, .04, .7, 6), TRIM, s, Y0 + .2 * i + .45, -9.1 - i * .34); put(BOX(.1, .08, 2.9), WOODK, s, Y0 + 1.5, -10.45, { r: [Math.atan2(1.6, 2.72), 0, 0] }); put(SPH(.12, 10, 8), WOODK, s, Y0 + .9, -9.05); });
    obB(-2.2, 2.2, -12, -9);
    // クラゲの シャンデリア（ゆっくり ゆれて、ゆっくり ひかる）
    const chan = (x, z, y, k) => { const g = new THREE.Group(); g.position.set(x, y, z); S.add(g); live(CYL(.02, .02, 1.2, 4), M("#3a3048"), 0, .75, 0, g); live(CYL(.12, .05, .14, 10), M("#3a3048"), 0, 1.35, 0, g);
      const bell = live(G("bell", () => new THREE.SphereGeometry(.62, 20, 12, 0, TAU, 0, Math.PI / 2)), JELLY, 0, 0, 0, g); bell.scale.y = .8;
      for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, t = live(CYL(.02, .015, .9 + (i % 3) * .25, 5), JELLY, Math.cos(a) * .48, -.5 - (i % 3) * .12, Math.sin(a) * .48, g); t.rotation.z = Math.cos(a) * .08; }
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; live(CYL(.035, .035, .18, 6), CANDLE, Math.cos(a) * .7, .02, Math.sin(a) * .7, g); }
      const sp = spr(x, y - .2, z, 4.2, "#c8b4ff", .55); ticks.push(t => { g.rotation.z = Math.sin(t * .5 + k) * .03; g.rotation.y = t * .08; g.position.y = y + Math.sin(t * .7 + k) * .06; sp.material.opacity = .45 + .12 * Math.sin(t * .9 + k); }); };
    chan(0, -4, Y0 + 3.1, 0); chan(-14, -16, Y0 + 3.0, 2);
    // ふりこ時計
    { const x = -5.45, z = -1.6; put(RB(.8, 2.4, .6, .06), WOODK, x, Y0 + 1.2, z); put(CYL(.3, .3, .06, 20), M("#fff6e0"), x + .31, Y0 + 1.85, z, { r: [0, 0, Math.PI / 2] }); put(BOX(.02, .22, .03), M("#2a2030"), x + .35, Y0 + 1.95, z); put(BOX(.02, .03, .2), M("#2a2030"), x + .35, Y0 + 1.85, z - .05);
      put(BOX(.04, .9, .5), mGlass, x + .31, Y0 + .9, z, { cast: false }); const pg = new THREE.Group(); pg.position.set(x + .25, Y0 + 1.45, z); S.add(pg); live(CYL(.015, .015, .7, 4), GOLD, 0, -.35, 0, pg); live(CYL(.12, .12, .03, 14), GOLD, 0, -.72, 0, pg).rotation.z = Math.PI / 2;
      ticks.push(t => { pg.rotation.x = Math.sin(t * 2.1) * .22; }); obB(x - .45, x + .45, z - .35, z + .35); }
    // せんすいふくの 人形（大かいだんの 左右）
    const diver = (x, z) => { put(RB(.9, .3, .9, .06), STONE, x, Y0 + .15, z); put(CYL(.3, .34, .9, 12), CANVAS, x, Y0 + .85, z); [-1, 1].forEach(s => { put(CYL(.1, .1, .75, 8), CANVAS, x + s * .38, Y0 + .95, z, { r: [0, 0, s * .15] }); put(RB(.2, .22, .34, .06), M("#3a3440"), x + s * .14, Y0 + .41, z + .06); });
      put(CYL(.36, .38, .14, 14), BRASS, x, Y0 + 1.36, z); put(SPH(.33, 16, 12), BRASS, x, Y0 + 1.66, z); put(CYL(.15, .15, .06, 14), mGlass, x, Y0 + 1.66, z + .31, { r: [Math.PI / 2, 0, 0] }); put(CYL(.17, .17, .04, 14), BRASS, x, Y0 + 1.66, z + .33, { r: [Math.PI / 2, 0, 0] });
      [-1, 1].forEach(s => put(CYL(.07, .07, .04, 10), mGlass, x + s * .3, Y0 + 1.68, z + .08, { r: [0, 0, Math.PI / 2] })); obB(x - .5, x + .5, z - .5, z + .5); };
    diver(-3.4, -10.9); diver(3.4, -10.9);
    // いりぐちの そば：かさたて・かがみ・ろうそくの 台
    put(CYL(.22, .2, .6, 12), M("#4a6a8a"), 2.2, Y0 + .3, 1.3); [-.06, .07].forEach((o, i) => put(CYL(.025, .025, .9, 5), i ? M("#c8543a") : M("#2a6a6a"), 2.2 + o, Y0 + .7, 1.3, { r: [o * 2, 0, o] })); obC(2.2, 1.3, .3);
    const candl = (x, z, y) => { put(CYL(.05, .07, .25, 8), GOLD, x, y, z); [-.12, 0, .12].forEach(o => { put(CYL(.03, .03, .16, 6), CANDLE, x + o, y + .2, z, { cast: false }); }); CANDS.push(spr(x, y + .4, z, 1.1, "#ffd08a", .5)); };
    [[-5.3, -6.8], [5.3, -2.6]].forEach(([x, z]) => { put(RB(.6, .8, .6, .06), WOODK, x, Y0 + .4, z); candl(x, z, Y0 + .92); obB(x - .35, x + .35, z - .35, z + .35); });
    /* ---- 絵の ろうか：目が うごく 魚の 絵 ---- */
    const PICS = [["#e2674c", "#f6c2a8", 0], ["#e8c060", "#fff0c0", 1], ["#c8543a", "#e8a080", 2], ["#e8a23a", "#f6d08a", 3]], eyes = [];
    [-8.6, -11.4, -18.6].forEach((px, i) => { const z = -8.5 + WT / 2, py = Y0 + 1.6, [c1, c2, kind] = PICS[i], [cv, g] = mk(160, 200);
      g.fillStyle = "#3e3050"; g.fillRect(0, 0, 160, 200); const gr = g.createRadialGradient(80, 90, 10, 80, 90, 110); gr.addColorStop(0, "#6a5a80"); gr.addColorStop(1, "#2e2440"); g.fillStyle = gr; g.fillRect(8, 8, 144, 184);
      g.fillStyle = c1; g.strokeStyle = "rgba(40,20,30,.6)"; g.lineWidth = 3;
      if (kind === 3) { g.beginPath(); g.ellipse(80, 70, 28, 34, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(60, 95); g.quadraticCurveTo(70, 150, 96, 160); g.quadraticCurveTo(118, 150, 104, 132); g.quadraticCurveTo(96, 126, 100, 100); g.fill(); g.beginPath(); g.moveTo(100, 62); g.lineTo(140, 56); g.lineTo(140, 74); g.closePath(); g.fill(); }
      else { g.beginPath(); g.ellipse(80, 104, kind === 1 ? 52 : 58, kind === 1 ? 52 : 40, 0, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.moveTo(26, 104); g.lineTo(6, 78); g.lineTo(6, 130); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(60, 66); g.quadraticCurveTo(80, 40, 108, 70); g.fill(); if (kind === 1) for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; g.beginPath(); g.moveTo(80 + Math.cos(a) * 50, 104 + Math.sin(a) * 50); g.lineTo(80 + Math.cos(a) * 60, 104 + Math.sin(a) * 60); g.stroke(); }
        if (kind === 2) for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(62 + k * 10, 66); g.lineTo(66 + k * 10, 46); g.lineTo(70 + k * 10, 68); g.fill(); } }
      g.fillStyle = c2; g.beginPath(); g.ellipse(kind === 3 ? 84 : 92, kind === 3 ? 84 : 120, kind === 3 ? 14 : 30, kind === 3 ? 10 : 14, 0, 0, TAU); g.fill();
      const ex = kind === 3 ? 92 : 104, ey = kind === 3 ? 62 : 92; g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(ex, ey, 13, 0, TAU); g.fill(); g.strokeStyle = "rgba(40,20,30,.7)"; g.lineWidth = 2; g.stroke();
      g.fillStyle = "#3a2a20"; g.beginPath(); g.arc(ex + 6, ey + 10 + 18, 3, 0, Math.PI); g.stroke();
      put(RB(1.36, 1.66, .1, .04), GOLD, px, py, z + .05); put(new THREE.PlaneGeometry(1.14, 1.42), new THREE.MeshStandardMaterial({ map: tex(cv), roughness: .85 }), px, py, z + .11, { own: true, cast: false });
      const wx = px + (ex / 160 - .5) * 1.14, wy = py + (.5 - ey / 200) * 1.42, pu = live(G("pupil", () => new THREE.CircleGeometry(.04, 12)), M("#1c1420", { k: "pupil", p: { map: null } }), wx, wy, z + .125); eyes.push({ pu, wx, wy });
      put(CYL(.05, .05, .1, 6), GOLD, px + .9, Y0 + 1.95, z + .1); put(CYL(.03, .03, .14, 6), CANDLE, px + .9, Y0 + 2.08, z + .14, { cast: false }); });
    ticks.push((t, dt, me) => { if (!me) return; for (const e of eyes) { const k = clamp((me.x - e.wx) / 5, -1, 1), j = clamp((me.y + .9 - e.wy) / 3, -1, 1); e.pu.position.x += (e.wx + k * .055 - e.pu.position.x) * Math.min(1, dt * 4); e.pu.position.y += (e.wy + j * .03 - e.pu.position.y) * Math.min(1, dt * 4); } });
    [-10, -16.8].forEach(x => spr(x, Y0 + 2.1, -8.2, 1.2, "#ffd08a", .45));
    /* ---- しょくどう ---- */
    { const x = -14, z0 = -20, z1 = -12.5; put(RB(2.3, .14, z1 - z0, .05), WOODK, x, Y0 + .85, (z0 + z1) / 2); put(BOX(2.1, .02, z1 - z0 - .2), M("#f4ecf6"), x, Y0 + .93, (z0 + z1) / 2, { cast: false });
      [[-.95, z0 + .3], [.95, z0 + .3], [-.95, z1 - .3], [.95, z1 - .3]].forEach(([dx, z]) => put(CYL(.07, .06, .8, 8), WOODK, x + dx, Y0 + .4, z));
      for (let z = z0 + .9; z < z1 - .4; z += 1.5) { [-1, 1].forEach(s => { put(RB(.6, .08, .6, .03), WOODL, x + s * 1.55, Y0 + .5, z); put(RB(.08, 1.0, .6, .03), WOODL, x + s * 1.86, Y0 + .95, z); put(CYL(.04, .04, .48, 6), WOODL, x + s * 1.55, Y0 + .25, z);
          put(CYL(.22, .2, .03, 16), M("#fffaf0"), x + s * .6, Y0 + .95, z, { cast: false }); }); }
      [-18.5, -16, -13.5].forEach(z => candl(x, z + 2.3, Y0 + 1.04)); obB(x - 2.1, x + 2.1, z0 - .1, z1 + .1); }
    // あおい だんろ（西の かべ）
    { const x = -20 + WT / 2, z = -16; put(RB(.5, 1.6, 2.4, .06), M("#b8b0c8"), x + .25, Y0 + .8, z); put(RB(.62, .16, 2.7, .05), TRIM, x + .3, Y0 + 1.64, z); put(BOX(.1, .9, 1.3), DARKV, x + .46, Y0 + .55, z, { cast: false });
      const fl = []; [-.3, 0, .3].forEach((o, i) => fl.push(live(CONE(.14 + (i === 1) * .06, .5 + (i === 1) * .25, 6), FIRE, x + .4, Y0 + .3 + (i === 1) * .1, z + o))); const sp = spr(x + .6, Y0 + .6, z, 2.4, "#60f0d8", .55);
      ticks.push(t => { fl.forEach((f, i) => { f.scale.y = 1 + .18 * Math.sin(t * 5 + i * 2); f.scale.x = f.scale.z = 1 - .08 * Math.sin(t * 4 + i); }); sp.material.opacity = .45 + .1 * Math.sin(t * 3.3); }); obB(-20, x + .7, z - 1.3, z + 1.3); }
    // 皿の たな（北の かべ）
    { const x = -11, z = -24 + WT / 2 + .3; put(RB(2.4, 2.0, .55, .05), WOODK, x, Y0 + 1.0, z); for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) put(CYL(.17, .17, .03, 14), M(i % 2 ? "#fffaf0" : "#cfe6f4"), x - .8 + i * .4, Y0 + .7 + r * .5, z + .3, { r: [Math.PI / 2 - .25, 0, 0], cast: false }); obB(x - 1.25, x + 1.25, z - .3, z + .3); }
    // 12/19 おいかけっこの セオリー：あかい クラゲの いる へやには、ぐるりと まわれる「島」と かくれる ところを
    { put(CYL(1, 1, .08, 20), WOODK, 0, Y0 + .78, -5.2); put(CYL(.14, .3, .78, 10), WOODK, 0, Y0 + .39, -5.2); put(CYL(.22, .16, .5, 10), M("#6a8ac0"), 0, Y0 + 1.07, -5.2); [[-.1, 0], [.12, .06], [0, -.1]].forEach(([dx, dz], i) => put(SPH(.12, 8, 6), M(["#e8a0b0", "#f0e0a0", "#c8b4ff"][i]), dx, Y0 + 1.42, -5.2 + dz)); obC(0, -5.2, 1.1); }   // ホールの まるい テーブル
    { put(CYL(.6, .45, .9, 12), M("#8a6a50"), 6.6, Y0 + .45, -14.2); put(SPH(.7, 10, 8), M("#3f7a5e"), 6.6, Y0 + 1.3, -14.2, { s: [1, 1.2, 1] }); obC(6.6, -14.2, .75); }   // なかにわの 大きな うえきばち（かくれる）
    { put(RB(1.2, .9, 1.1, .12), M("#7a3a3a"), 18.6, Y0 + .45, -26.4); put(RB(1.2, 1, .3, .1), M("#7a3a3a"), 18.6, Y0 + 1.2, -26.9); obB(18, 19.3, -27.1, -25.8); }   // しょさいの ひじかけいす（かくれる）
    /* ---- なかにわ：いど・海そう・あわ ---- */
    { const x = 0, z = -20; put(CYL(1, 1.08, .85, 22), STONE, x, Y0 + .42, z); put(CYL(.82, .82, .04, 22), DARKV, x, Y0 + .83, z, { cast: false }); put(CYL(1.06, 1.06, .1, 22), M("#b0acc0"), x, Y0 + .88, z);
      [-1, 1].forEach(s => put(RB(.14, 2.0, .14, .04), WOODL, x + s * 1.05, Y0 + 1.4, z)); put(RB(2.5, .12, .14, .04), WOODL, x, Y0 + 2.36, z);
      [-1, 1].forEach(s => put(RB(1.5, .08, 1.0, .03), M("#5a4a40"), x + s * .66, Y0 + 2.7, z, { r: [0, 0, -s * .5] })); put(CYL(.13, .13, .1, 12), WOODK, x, Y0 + 2.22, z, { r: [Math.PI / 2, 0, 0] });
      put(CYL(.012, .012, 1.3, 4), M("#c8b48a"), x, Y0 + 1.55, z + .02); put(CYL(.17, .14, .26, 10), WOODL, x + .65, Y0 + 1.08, z); obC(x, z, 1.15);
      const wg = spr(x, Y0 + 1.0, z, 2.6, "#7ab8ff", .3); ticks.push(t => { wg.material.opacity = .22 + .14 * Math.max(0, Math.sin(t * .6)); }); }
    const KG = G("kelp", () => { const g = new THREE.PlaneGeometry(.34, 1, 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + .5; p.setX(i, p.getX(i) * (1 - y * .55) + Math.sin(y * 7) * .09); p.setY(i, y); } g.computeVertexNormals(); return g; }),
      KM = [KELP, KELP2].map((m, i) => M(i ? "#6aa874" : "#4f8a5e", { k: "kelpd", p: { map: null, side: THREE.DoubleSide, roughness: .7 } }));
    const kelps = []; [[-6.8, -13.2], [-6.6, -26.6], [6.6, -26.6], [6.8, -13.4], [-3, -27], [3.6, -13]].forEach(([x, z], j) => { for (let i = 0; i < 4; i++) { const h = rr(1.4, 2.8), k = live(KG, KM[i % 2], x + rr(-.4, .4), Y0, z + rr(-.3, .3)); k.scale.y = h; k.rotation.y = rr(0, 3); kelps.push({ k, ph: rr(0, 6), h }); } obC(x, z, .5); });
    ticks.push(t => kelps.forEach(o => { o.k.rotation.z = Math.sin(t * .9 + o.ph) * .12; o.k.rotation.x = Math.cos(t * .7 + o.ph) * .08; }));
    [[-4.5, -15], [4.5, -25]].forEach(([x, z]) => { put(RB(.5, 1.0, .5, .1), STONE, x, Y0 + .5, z); put(SPH(.28, 12, 8, 0, TAU, 0, Math.PI / 2), JELLY, x, Y0 + 1.05, z, { cast: false }); spr(x, Y0 + 1.2, z, 1.8, "#c8b4ff", .45); obC(x, z, .35); });
    [[-5, -22], [5, -16]].forEach(([x, z]) => { put(RB(1.8, .14, .55, .05), STONE, x, Y0 + .5, z); [-.7, .7].forEach(o => put(RB(.2, .45, .45, .05), STONE, x + o, Y0 + .22, z)); obB(x - .95, x + .95, z - .3, z + .3); });
    [[-2.2, -16.4, "#f6c2a8"], [2.6, -23.6, "#fff0c0"], [-1.4, -25.4, "#e8a080"]].forEach(([x, z, c]) => put(SPH(.16, 10, 6, 0, TAU, 0, Math.PI / 2), M(c), x, Y0, z, { s: [1, .5, 1.2] }));
    const bub = []; for (let i = 0; i < 14; i++) bub.push({ s: spr(0, 0, 0, .22, "#cfe8ff", .6), x: rr(-6.5, 6.5), z: rr(-27, -13), t: rr(0, 6), v: rr(.5, .9) });
    bub.slice(0, 4).forEach(b => { b.x = 0; b.z = -20; });
    ticks.push((t, dt) => bub.forEach(b => { b.t += dt * b.v; const u = b.t % 6 / 6; b.s.position.set(b.x + Math.sin(b.t * 2) * .15, Y0 + .6 + u * 6, b.z); b.s.material.opacity = .6 * Math.min(1, u * 6) * (1 - u); }));
    { const m = spr(-30, 40, -90, 26, "#fff4dc", .9); m.material.fog = false; }
    /* ---- しょさい ---- */
    [10, 14, 18].forEach(x => { put(RB(3.6, 2.4, .55, .05), WOODK, x, Y0 + 1.2, -28 + WT / 2 + .28); put(BOX(3.4, 2.2, .02), BOOKS, x, Y0 + 1.2, -28 + WT / 2 + .56, { cast: false }); });
    obB(8, 20, -28, -27.2);
    { const x = 20 - WT / 2 - .28; [-24, -20.6].forEach(z => { put(RB(.55, 2.4, 3.2, .05), WOODK, x, Y0 + 1.2, z); put(BOX(.02, 2.2, 3.0), BOOKS, x - .28, Y0 + 1.2, z, { cast: false }); }); obB(x - .3, 20, -25.7, -18.9); }
    { const x = 14, z = -20; put(RB(2.6, .14, 1.3, .04), WOODK, x, Y0 + .9, z); [-1.15, 1.15].forEach(s => put(RB(.3, .84, 1.2, .04), WOODK, x + s, Y0 + .42, z));
      put(SPH(.28, 16, 12), M("#4a8ac8"), x - .85, Y0 + 1.4, z - .2); put(CYL(.03, .08, .4, 8), GOLD, x - .85, Y0 + 1.1, z - .2); candl(x + .9, z - .3, Y0 + .98);
      put(RB(.9, .5, .9, .2), M("#8a3a48"), x, Y0 + .3, z + 1.2); put(RB(.9, .9, .2, .1), M("#8a3a48"), x, Y0 + .7, z + 1.6); obB(x - 1.4, x + 1.4, z - .7, z + 1.7); }
    put(BOX(.08, 2.6, .5), WOODL, 9.2, Y0 + 1.25, -26.6, { r: [0, 0, -.25] });
    /* ---- ものおき：ちかへの かいだん・いかり・かじ・たる ---- */
    { const [x0, x1, z0, z1] = HOLE; for (let i = 0; i < 6; i++) put(BOX(x1 - x0, .3, .67), WOODL, (x0 + x1) / 2, Y0 - .3 * (i + 1) - .15 + .3, z1 - .33 - i * .67);
      put(BOX(x1 - x0, .2, z1 - z0), DARKV, (x0 + x1) / 2, Y0 - 2.2, (z0 + z1) / 2, { cast: false }); [x0, x1].forEach(xx => put(BOX(.1, 2.2, z1 - z0), M("#3a3048"), xx, Y0 - 1.1, (z0 + z1) / 2, { cast: false })); put(BOX(x1 - x0, 2.2, .1), M("#3a3048"), (x0 + x1) / 2, Y0 - 1.1, z0, { cast: false });
      const dg = spr((x0 + x1) / 2, Y0 - 1.2, z0 + 1, 3, "#8ad8ff", .35); ticks.push(t => { dg.material.opacity = .25 + .15 * Math.sin(t * .8); });
      [[x0, z0, x0, z1], [x1, z0, x1, z1], [x0, z0, x1, z0]].forEach(([ax, az, bx, bz]) => { const L = Math.hypot(bx - ax, bz - az); put(horizBox(L, ax, az, bx, bz), WOODK, (ax + bx) / 2, Y0 + .85, (az + bz) / 2);
        for (let k = 0; k <= Math.round(L / .5); k++) { const u = k / Math.round(L / .5); put(CYL(.035, .035, .82, 6), TRIM, ax + (bx - ax) * u, Y0 + .43, az + (bz - az) * u); } });
      [x0 + .1, x1 - .1].forEach(xx => { put(CYL(.05, .05, .9, 8), WOODK, xx, Y0 + .45, z1); }); put(CYL(.02, .02, x1 - x0, 6), M("#c8543a"), (x0 + x1) / 2, Y0 + .7, z1, { r: [0, 0, Math.PI / 2] });
      obB(x0 - .1, x1 + .1, z0, z1); }
    function horizBox(L, ax, az, bx, bz) { return Math.abs(bx - ax) > Math.abs(bz - az) ? BOX(L, .08, .1) : BOX(.1, .08, L); }
    [[8, -10.6], [9.4, -10.8], [8.6, -9.4]].forEach(([x, z], i) => { put(CYL(.38, .42, .9, 14), WOODL, x, Y0 + .45, z); [.2, .7].forEach(h => put(CYL(.43, .43, .06, 14), M("#5a4a40"), x, Y0 + h, z)); obC(x, z, .45); });
    [[12, -11.1], [18.8, 1.2]].forEach(([x, z]) => { put(RB(1.4, .7, .8, .08), M("#7a5238"), x, Y0 + .35, z); put(RB(1.44, .1, .84, .03), GOLD, x, Y0 + .55, z); put(RB(.2, .2, .05, .03), GOLD, x, Y0 + .4, z + .41); obB(x - .75, x + .75, z - .45, z + .45); });
    { const x = 20 - WT / 2 - .06, z = -6; put(G("wheel", () => new THREE.TorusGeometry(.6, .06, 8, 24)), WOODL, x, Y0 + 1.7, z, { r: [0, Math.PI / 2, 0] }); for (let i = 0; i < 4; i++) put(BOX(.05, 1.5, .05), WOODL, x, Y0 + 1.7, z, { r: [i * Math.PI / 4, 0, 0] });
      const ax = 12, az = 1.2; put(BOX(.16, 1.6, .16), M("#5a5a66"), ax, Y0 + .8, az, { r: [0, 0, .25] }); put(G("anc", () => new THREE.TorusGeometry(.5, .08, 8, 18, Math.PI)), M("#5a5a66"), ax - .2, Y0 + .35, az, { r: [0, 0, Math.PI + .25] }); put(BOX(.9, .12, .12), M("#5a5a66"), ax + .18, Y0 + 1.45, az, { r: [0, 0, .25] });
      [[-.1, .3], [.2, .8], [.05, 1.2]].forEach(([dx, dy]) => put(SPH(.07, 8, 6), M("#f6c2a8"), ax + dx, Y0 + dy, az + .1)); obC(ax, az, .6); }
    // ものおきの にもつ：つみあげた 木ばこ・ふるい ボート・ロープ
    [[18.6, -10.8, 0], [18.6, -9.6, 0], [18.6, -10.2, 1], [7.4, -1.2, 0]].forEach(([x, z, up]) => { put(RB(1, .9, 1, .05), WOODL, x, Y0 + .45 + up * .9, z, { r: [0, up * .3, 0] }); put(BOX(1.02, .1, 1.02), WOODK, x, Y0 + .7 + up * .9, z, { r: [0, up * .3, 0] }); });
    obB(18, 19.2, -11.4, -9); obB(6.8, 8, -1.8, -.6);
    { const x = 10.5, z = -5.5; put(G("hull", () => new THREE.SphereGeometry(1, 16, 8, 0, TAU, Math.PI / 2, Math.PI / 2)), M("#6a8aa8", { k: "hull", p: { side: THREE.DoubleSide } }), x, Y0 + .55, z, { s: [.75, .55, 1.9], r: [0, .35, 0] });
      put(BOX(1.3, .08, .3), WOODL, x, Y0 + .58, z, { r: [0, .35, 0] }); put(G("rope", () => new THREE.TorusGeometry(.32, .08, 6, 16)), M("#c8b48a"), x + 1.7, Y0 + .08, z + 1.2, { r: [Math.PI / 2, 0, 0] }); obC(x, z, 1.5); }
    CANDS.push(spr(13, Y0 + 2.2, -1, 1.6, "#ffd08a", .35)); put(CYL(.05, .05, .2, 6), GOLD, 13, Y0 + 2.0, 2 - WT / 2 - .1); put(CYL(.03, .03, .14, 6), CANDLE, 13, Y0 + 2.15, 2 - WT / 2 - .12, { cast: false });
    // かくれる 家具：たんす（ホール・しょくどう）・カーテン（ろうか・しょさい）
    const CURT = M("#8a3a5a", { k: "curt", p: { roughness: .9 } }), wardrobe = (x, z, ry) => { const s = Math.sin(ry), c = Math.cos(ry);
      put(RB(1.4, 2.3, .8, .06), WOODK, x, Y0 + 1.15, z, { r: [0, ry, 0] }); [-.34, .34].forEach(o => { put(RB(.62, 1.9, .06, .04), WOODL, x + c * o + s * .41, Y0 + 1.2, z - s * o + c * .41, { r: [0, ry, 0] }); put(SPH(.05, 8, 6), GOLD, x + c * o * .2 + s * .46, Y0 + 1.2, z - s * o * .2 + c * .46); });
      put(RB(1.5, .14, .9, .04), TRIM, x, Y0 + 2.36, z, { r: [0, ry, 0] }); obB(x - (Math.abs(s) > .5 ? .42 : .72), x + (Math.abs(s) > .5 ? .42 : .72), z - (Math.abs(s) > .5 ? .72 : .42), z + (Math.abs(s) > .5 ? .72 : .42)); };
    wardrobe(-5.45, -4.2, Math.PI / 2); wardrobe(-8.6, -14, -Math.PI / 2);
    wardrobe(19.5, -2, -Math.PI / 2);   // 12/21 配置の 基準（100㎡に 1）で かくれる ところを 10に：かいだんの へやの たんす
    const curtain = (x, z, ry) => { const s = Math.sin(ry), c = Math.cos(ry); put(BOX(1.8, .08, .08), GOLD, x + s * .12, Y0 + 2.35, z + c * .12, { r: [0, ry, 0] });
      for (let i = 0; i < 6; i++) { const o = -.75 + i * .3; put(CYL(.17, .2, 2.2, 8), CURT, x + c * o + s * .2, Y0 + 1.15, z - s * o + c * .2, { s: [1, 1, .55], r: [0, ry, 0] }); } };
    curtain(-12.6, -5.5 - WT / 2, Math.PI); curtain(8 + WT / 2, -15, Math.PI / 2);
    [[-5.45, -4.2], [-8.6, -14], [-12.6, -5.9], [8.4, -15]].forEach(([x, z]) => spr(x, Y0 + .3, z, .1, "#000", 0));
    /* ==== 3の 段：かぎ・ちかの とびら・クラゲ・かくれる（2026-12-18）。しくみは core() に まとめ、ここは 第1層の きまりだけ ==== */
    // かぎ（なかにわの いどの つるべの おけの 上。とると 消える）。2026-12-18 しょさいから うつした：ホールからは どちら まわりでも 3へや 先なので、おくの へやを とばせない
    const KX = .65, KZ = -20, KY = Y0 + 1.5; const keyG = new THREE.Group(); keyG.position.set(KX, KY, KZ); S.add(keyG); const KEYM = emi("#ffe7a0", "#e8b040", "key");
    live(G("keyh", () => new THREE.TorusGeometry(.13, .04, 8, 16)), KEYM, 0, .14, 0, keyG); live(BOX(.05, .42, .05), KEYM, 0, -.12, 0, keyG); [-.2, -.3].forEach(y => live(BOX(.12, .05, .05), KEYM, .07, y, 0, keyG));
    const kg = spr(KX, KY, KZ, 1.4, "#ffd880", .5);
    ticks.push(t => { keyG.rotation.y = t * 1.2; keyG.position.y = KY + Math.sin(t * 1.6) * .05; kg.material.opacity = keyG.visible ? .45 + .15 * Math.sin(t * 1.3) : 0; });
    // ちかの とびら（てつの こうし。かぎで あく）
    const gate = new THREE.Group(); S.add(gate); for (let i = 0; i <= 10; i++) live(CYL(.03, .03, 1.9, 6), M("#3a3448"), HOLE[0] + i * .3, Y0 + .95, HOLE[3] + .05, gate);
    [.3, 1.85].forEach(y => live(BOX(3.1, .07, .07), M("#3a3448"), (HOLE[0] + HOLE[1]) / 2, Y0 + y, HOLE[3] + .05, gate)); live(BOX(.3, .36, .12), GOLD, (HOLE[0] + HOLE[1]) / 2, Y0 + 1.05, HOLE[3] + .1, gate);
    const fromBelow = K.at === "ydown";   // ちかから のぼって きた ときは、とびらは あいた まま
    const C = core(K, { Y0, room, ROOMS, OBL, OCL, CANDS, CANDLE, ticks, door: [0, -.6], doors: DOORS, goal: () => C.G3.key && !fromBelow ? [16.5, -1.2] : null, flee: () => C.G3.key, lostMsg: "かぎは つるべに もどって しまった。あかい クラゲも もどって きた。",
      // むらさきの みち（2026-12-18 ふやした：むずかしい ほうから はじめて、あとで へらして かるく する）
      paths: [[[[-4.3, -8.2], [4.3, -8.2], [4.3, -2.2], [-4.3, -2.2]], 1.5, [0, .5]], [[[-19, -7], [-7, -7]], 1.7, [.5, 0]], [[[-17.3, -21.2], [-10.7, -21.2], [-10.7, -11.3], [-17.3, -11.3]], 1.6, [0, .5]],
        [[[-3.6, -23.6], [3.6, -23.6], [3.6, -16.4], [-3.6, -16.4]], 1.5, [0, .5]], [[[10.4, -23.2], [17.6, -23.2], [17.6, -16.6], [10.4, -16.6]], 1.4, [.3]], [[[-18.8, -22.3], [-9.6, -22.3]], 1.6, [0]], [[[9.4, -8.4], [18.4, -8.4]], 1.6, [.5]], [[[8.6, -1.4], [13.8, -1.4]], 1.4, [.25]]],
      reds: [["yard", [3, -24]], ["yard", [5, -15]], ["lib", [11, -25]], ["lib", [18, -14]], ["hall", [4.5, -6]], ["din", [-14, -10]], ["st", [10, -3]]],
      help: { id: "yskHelp:", t: "おやしきの ひみつ", b: "ものおきの おくに、" + cB("ちかへの とびら") + "が ある。でも かぎが かかって いて、あかない。<br>どこかの へやに、とびらの " + cY("かぎ") + "が ある らしい。<br><br>" + HELPJ + "<br>（この せつめいは、右上の「？」で いつでも 見られるよ）" },
      hides: [["たんすに かくれる", -4.6, -4.2, .9, -5.45, -4.2, -4.5, -4.2], ["たんすに かくれる", -9.5, -14, .9, -8.6, -14, -9.5, -14], ["カーテンの うしろに かくれる", -12.6, -6.3, .9, -12.6, -5.9, -12.6, -6.2],
        ["カーテンの うしろに かくれる", 9, -15, .9, 8.4, -15, 8.9, -15], ["ながもちに かくれる", 12, -10.2, .8, 12, -11.1, 12, -10.3], ["海そうの しげみに かくれる", -5.9, -25.8, .9, -6.6, -26.6, -5.9, -25.9], ["うえきばちの かげに かくれる", 5.4, -14.6, .8, 6.6, -14.2, 5.4, -14.7], ["ひじかけいすの うしろに かくれる", 17.4, -25.4, .8, 18.6, -26.4, 17.3, -25.3],
        ["たんすに かくれる", 18.5, -2, .9, 19.5, -2, 18.4, -2], ["海そうの しげみに かくれる", 5.9, -25.8, .9, 6.6, -26.6, 5.9, -25.9]],   // 12/21 基準で 2つ ふやした
      onReset: () => { keyG.visible = !fromBelow; gate.visible = !fromBelow; if (fromBelow) G3.key = true; },
      ambient: (t, dt, mp, SND) => { const dc = Math.hypot(mp.x + 4.6, mp.z + 1.6); if (dc < 7 && (clockT -= dt) <= 0) { clockT = 1; clockHi = !clockHi; SND.tick(1 - dc / 7, clockHi); } } });   // ホールでは ふりこ時計
    let clockT = 0, clockHi = false; const { G3, SND, page } = C; if (fromBelow) { gate.visible = false; keyG.visible = false; G3.key = true; C.vanish(); }
    const near = (x, z, r) => (a, b) => Math.hypot(a - x, b - z) < r, look = (k, act, test) => ({ key: "look:" + k, act, run: done => openLook(root, k, done), test });
    const trig = [
      { key: "yout", act: "そとへ でる（まちに もどる）", start: [0, -.6], test: (x, z) => z > .2 && Math.abs(x) < 2.2 },
      look("up", "上への かいだんを 見る", (x, z) => Math.abs(x) < 2.4 && z < -8.2 && z > -9.6), look("diver", "せんすいふくを 見る", (x, z) => Math.min(Math.hypot(x + 3.4, z + 10.9), Math.hypot(x - 3.4, z + 10.9)) < 1.4),
      look("clock", "ふりこ時計を 見る", near(-4.6, -1.6, 1.2)), look("pic", "魚の 絵を 見る", (x, z) => x < -6.5 && x > -19.5 && z < -6.8 && z > -8.5),
      look("fire", "あおい だんろを 見る", near(-18.6, -16, 1.6)), look("well", "いどを のぞく", (x, z) => G3.key && Math.hypot(x, z + 20) < 2.0),
      look("candle", "ろうそくを 見る", (x, z) => Math.min(Math.hypot(x + 5.3, z + 6.8), Math.hypot(x - 5.3, z + 2.6)) < 1.2), look("wind", "まどを 見る", (x, z) => z < -10.6 && Math.abs(Math.abs(x) - 4.6) < .8 && Math.abs(x) > 4.1),
      look("chair", "いすを 見る", near(-12.1, -12.8, 1.0)), look("sara", "おさらの たなを 見る", near(-11, -22.6, 1.3)), look("taru", "たるを 見る", near(9.6, -9.6, 1.0)),
      { key: "ykey", act: "ふるい かぎを とる", test: (x, z) => !G3.key && !fromBelow && Math.hypot(x, z + 20) < 2.1, run: done => { G3.key = true; keyG.visible = false; SND.key(); C.dimOut(); C.tale("f1", "真水の かぎを みつけた！", "つるべの おけには、つめたい <b>真水</b>（しおの ない 水）が はいって いて、そこに ふるい かぎが しずんで いた。かぎから 真水が ぽたぽた おちる。<br>ものおきの おくの <b>ちかへの とびら</b>の かぎかも しれない。<br>……かぎから おちた 真水が ゆかに ひろがって、<b style=\"color:#c0392b\">あかい クラゲ</b>たちは <b>マミズクラゲ</b>に かわって いく！ しつこく おいかけて くるよ。<br><span style=\"color:#7a5ab0\">クラゲの からだは ほとんどが 水。</span><span style=\"color:#7a5ab0\">しおの ない 真水に はいると、からだに 水が どんどん はいって ふくらんで しまう。</span><span style=\"color:#7a5ab0\">だから おおくの クラゲは 真水が にがて。</span><br>でも むらさきの クラゲは まだ いるよ。きを つけて。", ["ものおきへ いく"], () => done()); } },
      { key: "ydown", act: fromBelow ? "かいだんを おりて ちかへ" : "かぎで とびらを あけて ちかへ", start: [16.5, .4], get locked() { return !G3.key && !fromBelow; }, lockMsg: "ちかへの とびら（かぎが かかって いる）", test: (x, z) => x > 14 && x < 19 && z > -2.8 && z < -.4,
        run: done => { if (fromBelow) { K.go("ydown"); return; } gate.visible = false; SND.gate(); const rec = C.record(1, "第1層");
          C.clearGo("第1層 クリア！", "かぎを まわすと、ギギギ…と とびらが あいた。つめたい しおの においの する かいだんを おりて いく……", rec, "ydown"); } },
      ...C.trig,
      look("books", "本だなを 見る", (x, z) => x > 8.4 && z < -26.4), look("anchor", "いかりを 見る", near(12, .2, 1.3))];
    return C.wrap({ trig, occ, tick: (t, dt, mp, me) => { for (const f of ticks) f(t, dt, mp, me); } });
  }

  /* ==== どの 階でも おなじ しくみ（2026-12-18 第2層を 作る ときに 第1層から まとめた）：
     ページ・クラゲ（むらさき＝きまった みち、あか＝きまぐれ）・見つかる しくみ・かくれる・さわられる・きろく・4の 段の 音と 光 ==== */
  // 12/19 文字の 色の きまり（だいじな ところは 赤・青・黄色などで）。
  // 赤＝あぶない（あかい クラゲ）、むらさき＝むらさきの クラゲ、青＝いく ところ・水、黄（こい 金色）＝とる もの・つかう もの
  const cR = s => '<b style="color:#c8402c">' + s + "</b>", cP = s => '<b style="color:#7a4fb0">' + s + "</b>", cB = s => '<b style="color:#2a72b8">' + s + "</b>", cY = s => '<b style="color:#a87008">' + s + "</b>";
  // クラゲの きまり（どの 階も おなじ。さいしょの 第1層で 見せ、あとは 右上の「？」で いつでも 見られる）
  const HELPJ = cP("むらさきの クラゲ") + "は、いつも おなじ みちを まわる。よく 見て すりぬけよう。<br>" + cR("あかい クラゲ") + "は きまぐれ。見つかると、ぎゅっと ちぢんで " + cR("ものすごい はやさで とびかかって くる") + "。<br>クラゲの " + cR("まえに 出ると 見つかる") + "。うしろや よこから すりぬけよう。<br>あぶない ときは、" + cB("かくれられる ところ") + "で、ゆびの ところに 出る 「かくれる」を タップ。<br>" + cY("真水") + "が 手に はいると、あかい クラゲは いなく なる。";
  // 12/19 絵本の さしえと ものがたり。ものがたりは つくらない（ルールブック 22）：古事記「海幸山幸」（武田祐吉 校註・青空文庫）を、5つの 階で 1しょうずつ。
  // さしえは ふしぎな 海と おなじ つくり（tools/keshiki/ysk-src.js で クレヨンの 絵に やいた そう を かさね、CSS で ゆっくり うごかす）
const SRC = n => '<small style="display:block;margin-top:8px;color:#8a7a68;font-size:12px;line-height:1.5">古事記（こじき）より（' + n + '／5）</small>', YAKU = s => '<small style="display:block;color:#7a6a58;font-size:13px;line-height:1.6">' + s + "</small>";
  // 12/19 はなしは「こんな 物語も あるよ」の おまけに しない。いま 手に した ものの はなしとして、わだつみの クジラが かたる
  const PICS = {
    f1: [["わだつみの クジラの はなし（1）", "どこからか、ひくい こえが きこえた。<br>「わたしは " + cB("わだつみの クジラ") + "。その いどの はなしを しよう」<br>むかし、" + cB("山幸彦（やまさちひこ）") + "は、兄の " + cY("つりばり") + "を 海に なくした。<br>1000この はりを 作って あやまっても、兄は ゆるして くれなかった。<br>ないて いると、しおつちの 神さまが 小舟を くれて、こう 言った。<br>「わだつみの 宮の 門の そば、" + cB("いど") + "の 上の 木で まって いなさい」" + SRC(1)]],
    b1: [["わだつみの クジラの はなし（2）", "「その " + cY("しおひる たま") + "はね、もとは わだつみの 神さまの ものなんだ」<br>山幸彦が いどの 上の 木で まって いると、" + cB("豊玉（とよたま）ひめ") + "の めしつかいが 水を くみに きた。<br>山幸彦は くびかざりの " + cY("玉") + "を、うつわに ぷっと 入れた。<br>玉は うつわに くっついて、とれなく なった。<br>それを 見た 豊玉ひめと 山幸彦は なかよく なり、海の 宮で 3年 くらした。" + SRC(2)]],
    b2: [["わだつみの クジラの はなし（3）", "「この 門の おくが、わだつみの 宮だよ」<br>3年 たって、山幸彦は なくした つりばりを おもいだした。<br>神さまが 魚を あつめると、" + cR("赤い タイ") + "の のどに、つりばりが ささって いた。<br>神さまは つりばりと、" + cY("しおみつ たま") + "・" + cY("しおひる たま") + "を さずけた。<br>水を みちさせる たまと、水を ひかせる たまだ。" + SRC(3)]],
    b3: [["わだつみの クジラの はなし（4）", "「山幸彦を 陸へ おくったのは、" + cB("1ひろの ワニ") + "。たった 1日で とどけたんだ」" + YAKU("古事記の ワニは、サメの ことだと 言われて いる。") + "<br>山幸彦が たまで 水を みちさせたり ひかせたり すると、兄は「これからは あなたを まもります」と ちかった。<br>「わたしも あの ワニの ように、きみを はこんで きた。" + cY("ほらがい") + "で おこして おくれ」" + SRC(4)]],
    b4: [["わだつみの クジラの はなし（5）", "「さいごは、豊玉ひめの はなし」<br>ひめは 浜で あかちゃんを 生む とき、「" + cR("見ないで ください") + "」と たのんだ。<br>でも 山幸彦は のぞいて しまい、ひめの ほんとうの すがた、大きな ワニを 見た。<br>はずかしく なった ひめは、" + cB("海の 道") + "を とじて、海へ かえった。" + SRC(5)],
      ["ふたりの 歌", "それでも ふたりは、歌を おくりあった。<br>" + cY("あかだまは　おさえ ひかれど　しらたまの　きみが よそいし　とうとく ありけり") + YAKU("赤い 玉も きれい。でも 白い 玉の ような あなたは もっと すてき。") + "<br>" + cY("おきつとり　かもどく しまに　わが いねし　いもは わすれじ　よの ことごとに") + YAKU("カモの くる 島で いっしょに いた あなたを、ずっと わすれない。") + "<br>「この 歌は いまも、古事記に のこって いるんだよ」" + SRC(5)]] };
  // さしえの そう：[名前, うごき]。1まいめが はいけい。うごき：fuwa（ふわふわ）・glow（ひかる）・drift（よこに ただよう）・bob（波に ゆれる）・fall（しずく）・rise（あわ）・yura（からだが ゆれる）
  const PICL = { f1a: ["bg", "oke", "hikari glow", "shizuku fall", "kurage drift"], f1b: ["bg", "nami drift", "fune bob", "yama yura", "shio fuwa"], b1a: ["bg", "hikari glow", "tama fuwa", "awa rise"], b1b: ["bg", "uo drift", "utsuri glow", "yama yura", "maid fuwa"],
    b2a: ["bg", "hikari glow", "tama", "kurage drift"], b2b: ["bg", "wata", "yama fuwa", "uo drift", "tai fuwa", "hikari glow", "tama fuwa"], b3a: ["bg", "hora fuwa", "shizuku fall"], b3b: ["bg", "nami drift", "wani bob", "shibuki glow"],
    b4a: ["bg", "izumik glow", "izumi", "ika fuwa"], b4b: ["bg", "nami drift", "kamo bob", "tama glow", "yama", "hime fuwa"] };
  const picImg = (k, i) => { const p = k + "ab"[i], L = PICL[p]; if (!L) return ""; return '<div class="ysk-pic">' + L.map(x => { const [n, a] = x.split(" "); return '<img alt="" src="bg/ysk-' + p + "-" + n + '.webp?v=1"' + (a ? ' class="' + a + '"' : "") + ">"; }).join("") + "</div>"; };
  (() => { if (document.getElementById("ysk-ttl-css")) return; const st = document.createElement("style"); st.id = "ysk-ttl-css";
    st.textContent = ".ysk-pic{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;margin:0 0 10px;box-shadow:0 2px 6px rgba(0,0,0,.25);background:#2a3448}.ysk-pic img{position:absolute;inset:0;width:100%;height:100%;display:block}.ysk-pic .fuwa{animation:yskFuwa 3.4s ease-in-out infinite alternate}.ysk-pic .glow{animation:yskGlow 2.6s ease-in-out infinite alternate}.ysk-pic .drift{animation:yskDrift 7s ease-in-out infinite alternate}.ysk-pic .bob{animation:yskBob 2.8s ease-in-out infinite alternate}.ysk-pic .yura{transform-origin:50% 90%;animation:yskYura 3.2s ease-in-out infinite alternate}.ysk-pic .fall{animation:yskFall 2.4s ease-in infinite}.ysk-pic .rise{animation:yskRise 5s linear infinite}@keyframes yskFuwa{from{transform:translateY(-1.2%)}to{transform:translateY(1.2%)}}@keyframes yskGlow{from{opacity:.45}to{opacity:1}}@keyframes yskDrift{from{transform:translateX(-2%)}to{transform:translateX(2%)}}@keyframes yskBob{from{transform:translateY(-1%) rotate(-.8deg)}to{transform:translateY(1.4%) rotate(.8deg)}}@keyframes yskYura{from{transform:rotate(-.6deg)}to{transform:rotate(.6deg)}}@keyframes yskFall{0%{transform:translateY(-3%);opacity:0}20%{opacity:1}100%{transform:translateY(6%);opacity:0}}@keyframes yskRise{0%{transform:translateY(5%);opacity:0}25%{opacity:1}100%{transform:translateY(-8%);opacity:0}}@media (prefers-reduced-motion:reduce){.ysk-pic img{animation:none!important}}.twn.ysk .ttl{background:rgba(255,250,240,.5)!important;box-shadow:none!important;padding:3px 10px 4px!important}.twn.ysk .ttl b{font-size:13px!important}.twn.ysk .ttl small{font-size:10.5px!important}"; document.head.appendChild(st); })();   // 12/19 階の なまえは うすく 小さく（画面を ひろく 見せる）
  // 12/19 ページの 文を みじかい まとまりに わける：<br> で きって、ながい ところは「。」で きる。さしえの ある 1まいめは みじかめ
  function yskChunks(b) { const LIM = 64, LIMP = 40, txt = h => h.replace(/<[^>]*>/g, "").replace(/&[a-z]+;/g, " ").length;
    let pic = ""; if (b.indexOf('<div class="ysk-pic">') === 0) { const e = b.indexOf("</div>") + 6; pic = b.slice(0, e); b = b.slice(e); }
    const segs = []; let d = 0, cur = "";
    for (const tk of b.split(/(<[^>]*>)/)) { if (!tk) continue;
      if (tk[0] === "<") { if (/^<br\s*\/?>$/i.test(tk) && !d) { segs.push(cur); cur = ""; continue; } if (/^<\//.test(tk)) { d--; cur += tk; if (!d && /。$/.test(cur.replace(/<[^>]*>/g, "")) && txt(cur) > 24) { segs.push(cur); cur = ""; } continue; } else if (!/\/>$/.test(tk) && !/^<(img|br)\b/i.test(tk)) d++; cur += tk; continue; }
      if (d) { cur += tk; continue; }
      const parts = tk.split(/(?<=。)/); for (let i = 0; i < parts.length; i++) { cur += parts[i]; if (i < parts.length - 1 && txt(cur) > 24) { segs.push(cur); cur = ""; } } }
    segs.push(cur); const out = []; let pg = "", lim = pic ? LIMP : LIM;
    for (const sg of segs.filter(x => x.replace(/<[^>]*>/g, "").trim())) { if (pg && txt(pg) + txt(sg) > lim) { out.push(pg); pg = ""; lim = LIM; } pg += (pg ? "<br>" : "") + sg; }
    if (pg || !out.length) out.push(pg); out[0] = pic + out[0]; return out; }
  function core(K, F) {
    const { THREE, S, root, mk, tex, rr, TAU } = K, { Y0, room, ROOMS, OBL, OCL, CANDS, CANDLE, ticks } = F;
    const G3 = { key: false, hid: null, grace: 2.5, page: false, me: null, help: false };
    { const tw = root.closest ? root.closest(".twn") || root : root; tw.classList.add("ysk"); }   // おやしきの 中だけ、階の なまえを うすく
    // ページ（絵本の 1まい。出て いる あいだは 3Dを 止める）
    const page = (t, b, btns, onEnd) => { if (!root.isConnected) return;
      if (G3.taDone) { const d = G3.taDone; G3.taDone = null; G3.leaving = true; page(d.t, d.h, ["もう いちど", "まちへ もどる"], i => K.go(i ? "yout" : d.key)); G3.leaving = false; return; }   // 12/21 タイムアタック：ゴールしたら そこで おわり
      if (window.yskRun && !G3.taShow) { taToast(t); G3.page = true; setTimeout(() => { if (!G3.cd) G3.page = false; G3.grace = Math.max(G3.grace, 1.5); if (onEnd) onEnd(0); }, 0); return; }   // 12/21 しって いる コースなので、おはなしの ページは 出さない   // 12/21 第4層から 第5層へ いくとき かたまる → もう はなれた 階の おくれた ページが、ぜんたいを とめて いた
      G3.page = true; window.__umiTownPause = true; if (G3.onPage) G3.onPage(); { const hb = root.querySelector("button[aria-label=\"せつめい\"]"); if (hb) hb.style.display = "none"; } /* 12/18 ページの あいだは 3Dが とまるので、親指の ボタンも ここで けす */ const box = document.createElement("div"); box.className = "tale"; box.id = "ysk-page";
      // 12/19 1まいは みじかく（スクロール なし。5行でも おおいかも）。ながい ときは「つぎへ」で めくる
      { const i = b.indexOf('<div class="ta-res"'); if (i > 0) { const e = b.indexOf("</span></div>", i) + 13; b = b.slice(i, e) + b.slice(0, i) + b.slice(e); } }   // 12/21 タイムアタックの けっかは 1まいめに
      const P = yskChunks(b), show = j => { const last = j === P.length - 1, bs = last ? btns : ["つぎへ"];
        box.innerHTML = '<div class="tin" role="dialog" aria-label="' + t + '"><p class="tt" style="margin-top:2px">' + t + '</p><div style="margin:0;font-size:16px;font-weight:700;line-height:1.8">' + P[j] + '</div>' + (P.length > 1 ? '<div style="display:flex;gap:6px;justify-content:center;margin-top:10px">' + P.map((_, q) => '<i style="width:7px;height:7px;border-radius:50%;background:' + (q === j ? "#e2503c" : "#e6d6b4") + '"></i>').join("") + "</div>" : "") + '<div class="tact" style="margin-top:10px">' + bs.map((x, i) => '<button type="button" data-i="' + i + '"' + (i ? ' class="tclose"' : "") + ">" + x + "</button>").join("") + "</div></div>";
        { const tin = box.querySelector(".tin"); requestAnimationFrame(() => { window.__yskOver = Math.max(window.__yskOver || 0, tin.scrollHeight - tin.clientHeight); }); }
        box.querySelectorAll("button").forEach(bt => bt.onclick = () => { if (!last) { show(j + 1); return; } box.remove(); G3.page = false; window.__umiTownPause = false; G3.grace = Math.max(G3.grace, 1.5); if (onEnd) onEnd(+bt.dataset.i); }); };
      show(0); root.appendChild(box); };
    // 12/19 さいしょの せつめいを いつでも 見られる「？」ボタン（右上）
    const helpB = document.createElement("button"); helpB.type = "button"; helpB.setAttribute("aria-label", "せつめい"); helpB.textContent = "？";
    helpB.style.cssText = "position:absolute;right:12px;top:252px;z-index:28;width:46px;height:46px;border-radius:50%;border:0;background:#fff4e0;color:#4a3460;font-weight:900;font-size:22px;box-shadow:0 3px 0 #b8a0c8";
    helpB.onclick = () => { if (G3.page || G3.hid) return; page(F.help.t, F.help.b + "<br>" + HELPJ, ["とじる"]); }; root.appendChild(helpB);
    // 12/19 階の いどう（かいだん・とびら・もん・あな・そとへ）だけは、その ばしょに はいったら じどう（はいれば 画面が かわる）。
    // とる・つかうは その ばで タップ（アイテムを 手に いれるのは じぶんの アクションで）。
    // しらべる ものは、その 階の 真水が 手に はいって あかい クラゲが いなく なって から だけ ボタンが 出る（ふきだしは 画面が かくれて じゃま。そこからは よみものとして たんけん）。
    // ついた ばしょの すぐ そばに もどる かいだんが あるので、ついた ところから 2m はなれるまでは じどうの いどうは しない（子ども「第1層の アイテムが とれない」。ついて すぐ 足を うごかすと、のぼって もどって しまって いた）
    const AUTO = /^(?!)/;   // 12/19 階の いどうも ボタンで（じどうは やめた。ボタンの でる はんいを ひろく した）
    let autoL = [], first = true, armed = false, arr = null;
    const wrap = o => { const keep = []; for (const t of o.trig) {
        if (AUTO.test(t.key)) { autoL.push(t); keep.push({ key: t.key, act: "", start: t.start, lockMsg: t.lockMsg, get locked() { return true; }, test: (x, z) => !!t.locked && !!t.lockMsg && t.test(x, z) }); }
        else if (t.key.indexOf("look:") === 0) { const tt = t.test; t.test = (x, z) => !!G3.key && tt(x, z); keep.push(t); }
        else keep.push(t); } o.trig = keep.filter(t => /^yhide/.test(t.key)).concat(keep.filter(t => !/^yhide/.test(t.key))); return o; };   // かくれる ほうを さきに（しらべる ボタンと かさなっても かくれられる）
    // 12/20 とおしで ちょうせん（1〜5層を とおしで クリアする モードと タイマー）。まちの 入り口で えらぶと window.yskRun が できる。ページを よんで いる あいだと よみこみ中は とまる
    const runFmt = v => Math.floor(v / 60) + ":" + String(Math.floor(v % 60)).padStart(2, "0"), runB = document.createElement("div"); let runL = performance.now();
    runB.id = "ysk-run"; runB.style.cssText = "position:absolute;left:14px;top:174px;z-index:25;pointer-events:none;display:none;background:rgba(20,16,36,.88);color:#ffe600;border:2px solid #ffe600;border-radius:999px;padding:4px 16px;font-weight:900;font-size:26px;line-height:1.2;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 #000"; root.appendChild(runB);
    ticks.push(() => { const now = performance.now(), d = Math.min(1, (now - runL) / 1000), r = window.yskRun; runL = now; if (!r) { if (runB.style.display !== "none") runB.style.display = "none"; return; }
      if (!r.go && !G3.page && !G3.leaving) { taCount(); return; } if (!G3.page && !G3.leaving) r.t += d; const x = "⏱ " + fmt1(r.t); if (runB.textContent !== x) runB.textContent = x; if (runB.style.display) runB.style.display = ""; });
    // 12/21 タイムアタック（タイムだけで いい。死んで もどる のも 手の うち）。1コースずつ（クリアした 層）と とおし（5層 ぜんぶ クリアしたら）。
    //   window.yskRun = { t: びょう, mode: "one" | "all", lv, d: つかまった 回数, sp: [とおしの 層ごとの タイム] }。きろくは この 子の 端末に（yskBestL<層>:<子> と yskBest:<子>）
    // 12/22 むずかしさ：パックマンの ゴーストの はやさ 75→85→95%（1だん 10ポイント）に ならう。ノーマルが 75 の だん。
    //   ハード ＝ 85÷75（≒1.13ばい、キャラより すこし はやい ＝ パックマン 21面いじょうと おなじ くらい）、イージー ＝ 65÷75（≒0.87ばい、1だん さげた けいさん）
    //   おいかけて くる もの ぜんぶ（あか・むらさき・マミズ・わかい ダイオウイカ）の はやさに かけて、見つけて うごくまでの 時間は おなじ ばいりつで わる
    const DIFF = (() => { try { return localStorage.getItem("yskDiff:" + cur) || "n"; } catch (e) { return "n"; } })(), DM = { e: 65 / 75, h: 85 / 75 }[DIFF] || 1, DS = { e: ":e", h: ":h" }[DIFF] || "", DN = { e: "イージー", h: "ハード" }[DIFF] || "";
    // 12/22 タイムアタックの きろくは 子どもの きろく（players[cur].ta）に のこして クラウドへ（家族版で きろくが のこらなかった。この 端末だけの きおく場所は 消える ことが ある）。
    //   なまえ：L1〜L5（層ごと）、A（とおし）、むずかしさで ":e" ":h" が つく。まえの 端末の きろく（yskBest…）も よんで、はやい ほうを つかう
    const taGet = (k, old) => { let a = 0, b = 0; try { a = +((players[cur] || {}).ta || {})[k] || 0; } catch (e) {} try { b = +localStorage.getItem(old) || 0; } catch (e) {} return a && b ? Math.min(a, b) : a || b; };
    const taSet = (k, v) => { try { const p = players[cur]; if (!p) return; p.ta = Object.assign({}, p.ta || {}, { [k]: Math.round(v * 10) / 10 }); p.at = Date.now(); pushPlayer(cur, x => ({ ta: x.ta, at: x.at })); } catch (e) {} };
    const taToast = t => { const e = document.createElement("div"); e.textContent = t; e.style.cssText = "position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);z-index:31;pointer-events:none;background:rgba(20,16,36,.9);color:#ffe600;border-radius:14px;padding:8px 16px;font-weight:900;font-size:20px;transition:opacity .5s;max-width:80%;text-align:center"; root.appendChild(e); setTimeout(() => { e.style.opacity = "0"; setTimeout(() => e.remove(), 600); }, 1100); };
    // 12/21 3・2・1 スタート（タイムアタックの はじめだけ）。かぞえて いる あいだは 3Dも タイマーも とまる
    const taCount = () => { const r = window.yskRun; if (!r || r.go) return; r.go = true; G3.cd = true; G3.page = true; window.__umiTownPause = true; const e = document.createElement("div");
      e.style.cssText = "position:absolute;inset:0;z-index:32;display:grid;place-items:center;pointer-events:none;color:#ffd88a;font-weight:900;font-size:96px;text-shadow:0 4px 0 #2a2048,0 0 24px rgba(0,0,0,.6)"; root.appendChild(e);
      let n = 3; const step = () => { if (!root.isConnected) return; if (n > 0) { e.textContent = n; try { SND.tick ? SND.tick() : 0; } catch (x) {} n--; setTimeout(step, 800); } else { e.textContent = "スタート！"; e.style.fontSize = "56px"; G3.cd = false; G3.page = false; window.__umiTownPause = false; G3.grace = Math.max(G3.grace, 1.5); setTimeout(() => e.remove(), 700); } }; step(); };
    const fmt1 = v => Math.floor(v / 60) + ":" + (v % 60).toFixed(1).padStart(4, "0");
    const taLap = lv => { const r = window.yskRun; if (!r) return ""; const lap = r.t - (r.l0 || 0), dl = (r.d || 0) - (r.d0 || 0); r.l0 = r.t; r.d0 = r.d || 0;
      if (r.mode === "one" && r.lv === lv) { window.yskRun = null; const k = "yskBestL" + lv + ":" + cur + DS, b = taGet("L" + lv + DS, k); if (!b || lap < b) { taSet("L" + lv + DS, lap); try { localStorage.setItem(k, lap.toFixed(1)); } catch (e) {} }
        G3.taDone = { key: "ta" + lv, t: "第" + lv + "層 ゴール！" }; return G3.taDone.h = '<div class="ta-res" style="margin-top:8px;padding:8px 10px;border-radius:12px;background:#2a2048;color:#ffe600;font-size:18px">⏱ タイムアタック 第' + lv + "層" + (DN ? "（" + DN + "）" : "") + "<br><b style=\"font-size:34px\">" + fmt1(lap) + "</b><br>" + (!b ? "はじめての きろく！" : lap < b ? "しんきろく！（まえは " + fmt1(b) + "）" : "じぶんの さいこう " + fmt1(b)) + '<br><span style="color:#f4ecff;font-size:16px">つかまった 回数 ' + dl + "回</span></div>"; }
      if (r.mode === "all") { (r.sp = r.sp || []).push(lap); return lv === 5 ? "" : '<p style="margin:6px 0 0;color:#2a6a8a;font-weight:900;font-size:18px">⏱ 第' + lv + "層 " + fmt1(lap) + "（ここまで " + fmt1(r.t) + "）</p>"; }
      return ""; };
    const runEnd = () => { const r = window.yskRun; if (!r || r.mode !== "all") return ""; window.yskRun = null; const k = "yskBest:" + cur + DS, v = r.t, b = taGet("A" + DS, k); if (!b || v < b) { taSet("A" + DS, v); try { localStorage.setItem(k, v.toFixed(1)); } catch (e) {} }
      G3.taDone = { key: "taall", t: "5層 とおしで ゴール！" }; return G3.taDone.h = '<div class="ta-res" style="margin-top:8px;padding:8px 10px;border-radius:12px;background:#2a2048;color:#ffe600;font-size:18px">⏱ とおしで クリア！' + (DN ? "（" + DN + "）" : "") + '<br><b style="font-size:34px">' + fmt1(v) + "</b><br>" + (!b ? "はじめての きろく！" : v < b ? "しんきろく！（まえは " + fmt1(b) + "）" : "じぶんの さいこう " + fmt1(b)) +
        '<br><span style="color:#f4ecff;font-size:16px">' + (r.sp || []).map((x, i) => "第" + (i + 1) + "層 " + fmt1(x)).join("　") + "<br>つかまった 回数 " + (r.d || 0) + "回</span></div>"; };
    ticks.push((t, dt, mp) => { helpB.style.display = G3.page || G3.hid ? "none" : ""; if (!mp) return; const can = !G3.page && !G3.hid && !G3.leaving;
      if (!arr) arr = [mp.x, mp.z]; if (!armed && Math.hypot(mp.x - arr[0], mp.z - arr[1]) > 2) armed = true;
      for (const a of autoL) { const inside = !!a.test(mp.x, mp.z), lk = !!a.locked;   // かぎが かかって いる あいだは 中に いても「はいった」に しない（ひらいたら その ばで うごく）
        if (!first && armed && can && inside && !lk && !a._in && a.run) a.run(() => {});
        if (can || first) a._in = inside && !lk; }
      first = false; });
    // 12/19 だいじな ものを みつけた ページに、絵本の さしえと ものがたりを 1つ（あかい クラゲが さるので、よむ 時間が ある）
    // 12/21 古事記の むかしばなしの ページ（PICS）は 出さない。子どもは ほとんど タップで とばして いた。攻略に かかわらない ので、見つけた ページ 1まい だけに する。
    //       （物語は むかしばなしを もとに 作る。むかしばなしを おまけで 聞かせる ことは しない）
    const tale = (k, t, b, btns, onEnd) => page(t, picImg(k, 0) + b, btns, onEnd);
    // クリアしたら、ちいさく おいわいを 出して、そのまま つぎの 階へ（ボタンは つかわない）
    const clearGo = (t, b, rec, key) => { G3.leaving = true; G3.grace = 99; const box = document.createElement("div");
      box.style.cssText = "position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:31;pointer-events:none;background:rgba(255,250,240,.95);color:#4a3460;border-radius:18px;padding:14px 20px;text-align:center;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,.4);width:min(84%,360px)";
      box.innerHTML = '<div style="font-size:22px;font-weight:900">' + t + '</div><div style="font-size:14px;line-height:1.7;margin-top:4px">' + b + "</div>" + (rec || ""); if (G3.taDone) { G3.leaving = false; page(t, ""); return; }
      if (window.yskRun) { box.style.top = "22%"; root.appendChild(box); box.innerHTML = '<div style="font-size:22px;font-weight:900">' + t + "</div>" + (rec || ""); setTimeout(() => K.go(key), 1600); return; }   // とおしの とちゅうは タイムだけ
      root.appendChild(box); setTimeout(() => K.go(key), rec ? 3000 : 1900); };   // 12/19 セーブの ことばを よめる よう すこし ながく
    // クラゲ：むらさき（パープルストライプトジェリー）＝きまった みちを まわる（見て すりぬける）、あか（アカクラゲ）＝きまぐれ（見つけると おそいかかる）
    // 本物の クラゲの かたち（目や 口は ない）。立体で つくる（うえから 見ても シャンデリアと 向きが あう）：すける かさ・かさの すじ・ふちの ひだ・ほそく ながい しょくしゅ・ひらひらの 口うで。
    // 1まいの 絵（上半分＝かさ、左下＝しょくしゅ、右下＝口うで）と 1つの 形に まとめて、1ぴき 第1層で 描く
    // 図鑑の カードと おなじ 色（a.col＝かさ・a.patCol＝しま・a.arms.col＝口うで・a.tent.col＝しょくしゅ）。c2＝しま、c3＝口うで、c4＝しょくしゅ
    const jtex = (c1, c2, c3, c4) => { const [c, g] = mk(256, 256); g.lineCap = "round";
      const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.6, c1); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 16; i++) { const x = 8 + i * 16, sg = g.createLinearGradient(0, 8, 0, 128); sg.addColorStop(0, c2 + "00"); sg.addColorStop(.35, c2 + "80"); sg.addColorStop(1, c2 + "c0"); g.fillStyle = sg; g.beginPath(); g.moveTo(x - 1, 8); g.lineTo(x + 1, 8); g.lineTo(x + 3.5, 128); g.lineTo(x - 3.5, 128); g.closePath(); g.fill(); }   // かさの しまもよう（てっぺんで ほそく、ふちで ふとく）
      g.fillStyle = c2; for (let i = 0; i < 32; i++) { g.beginPath(); g.arc(4 + i * 8, 128, 5, Math.PI, 0); g.fill(); }
      for (let i = 0; i < 14; i++) { const x = 4 + i * 9.1, gl = g.createLinearGradient(0, 128, 0, 256); gl.addColorStop(0, c4); gl.addColorStop(.7, c4 + "99"); gl.addColorStop(1, "rgba(0,0,0,0)"); g.strokeStyle = gl; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 128); g.bezierCurveTo(x + 6, 170, x - 6, 210, x + 3, 256); g.stroke(); }
      for (let i = 0; i < 4; i++) { const x = 144 + i * 32, gl = g.createLinearGradient(0, 128, 0, 256); gl.addColorStop(0, c3); gl.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gl; g.beginPath(); g.moveTo(x - 7, 128); for (let y = 128; y <= 256; y += 6) g.lineTo(x - 7 + Math.sin(y * .2) * 5, y); for (let y = 256; y >= 128; y -= 6) g.lineTo(x + 7 + Math.sin(y * .2 + 1.4) * 5, y); g.closePath(); g.fill(); }
      const t = tex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
    const JT = { p: jtex("#f2ecf6", "#7a3fb0", "#d9c4e8", "#8a4fc0"),   // むらさき＝パープルストライプトジェリー（図鑑の カードの 色）
      w: jtex("#f4dcc8", "#b8402c", "#ecc0a6", "#c95a44"),
      m: (() => { const [c, g] = mk(256, 256); g.lineCap = "round";   // 12/19 マミズクラゲ（真水の クラゲ）：すきとおった かさに 4本の すじと 4つの しろい ひだ、ふちに ほそく みじかい しょくしゅが 何百本も
        const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "rgba(255,255,255,.75)"); gr.addColorStop(1, "rgba(214,236,240,.55)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
        for (let i = 0; i < 4; i++) { const x = 32 + i * 64; g.strokeStyle = "rgba(170,206,214,.9)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); g.fillStyle = "rgba(244,240,214,.95)"; g.beginPath(); g.ellipse(x, 82, 9, 22, 0, 0, TAU); g.fill(); }   // すじ（放射管）と ひだ（生殖巣）
        for (let i = 0; i < 64; i++) { const x = 2 + i * 2, gl = g.createLinearGradient(0, 128, 0, 190); gl.addColorStop(0, "rgba(236,246,248,.95)"); gl.addColorStop(1, "rgba(236,246,248,0)"); g.strokeStyle = gl; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, 128); g.lineTo(x + Math.sin(i) * 3, 128 + 30 + (i % 3) * 14); g.stroke(); }   // ほそく みじかい しょくしゅ
        { const gl = g.createLinearGradient(0, 128, 0, 200); gl.addColorStop(0, "rgba(240,236,206,.9)"); gl.addColorStop(1, "rgba(240,236,206,0)"); g.fillStyle = gl; g.fillRect(150, 128, 92, 72); }   // まん中の 口（みじかい）
        const t = tex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; })() };            // あか＝アカクラゲ（図鑑の カードの 色）。おそいかかる ときは 暴王の いかりの 赤を まとう
    const JGEO = (() => { const parts = [], pos = [], uv = [];
      const bell = new THREE.SphereGeometry(1, 18, 6, 0, TAU, 0, Math.PI / 2); bell.scale(1, .75, 1); parts.push([bell, (u, v) => [u, v]]);
      const skirt = new THREE.CylinderGeometry(.92, .78, 2.0, 18, 1, true); skirt.translate(0, -1.0, 0); parts.push([skirt, (u, v) => [u * .5, v * .5]]);
      const arms = new THREE.CylinderGeometry(.3, .14, 1.5, 8, 1, true); arms.translate(0, -.75, 0); parts.push([arms, (u, v) => [.5 + u * .5, v * .5]]);
      for (const [g0, f] of parts) { const g1 = g0.index ? g0.toNonIndexed() : g0, P = g1.attributes.position.array, U = g1.attributes.uv.array; for (let i = 0; i < P.length; i++) pos.push(P[i]); for (let i = 0; i < U.length; i += 2) { const r = f(U[i], U[i + 1]); uv.push(r[0], r[1]); } }
      const g2 = new THREE.BufferGeometry(); g2.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g2.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g2; })();
    const JMAT = { p: new THREE.MeshBasicMaterial({ map: JT.p, transparent: true, opacity: .9, depthWrite: false, side: THREE.DoubleSide }), w: new THREE.MeshBasicMaterial({ map: JT.w, transparent: true, opacity: .9, depthWrite: false, side: THREE.DoubleSide }), m: new THREE.MeshBasicMaterial({ map: JT.m, transparent: true, opacity: .85, depthWrite: false, side: THREE.DoubleSide }) };

    const blocked = (x, z, r = .45) => { if (!room(x, z)) return true; for (const b of OBL) if (x > b[0] - r && x < b[1] + r && z > b[2] - r && z < b[3] + r) return true; for (const c of OCL) if ((x - c[0]) ** 2 + (z - c[1]) ** 2 < (c[2] + r) ** 2) return true; return false; };
    const jels = [], mkJel = (kind, o) => { const s = new THREE.Mesh(JGEO, JMAT[kind].clone()); s.renderOrder = 2; S.add(s);   // まわりの ぼんやりした 光（ハロー）は なくした。見つけた ときは クラゲ そのものが 明るく なる
      const j = Object.assign({ kind, s, x: 0, z: 0, hx: 1, hz: 0, seen: false, ph: rr(0, 6), tgt: null, chase: 0 }, o); jels.push(j); return j; };
    const loop = (pts, sp) => { let L = 0; const seg = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); L += l; return l; }); return { pts, seg, L, sp }; };
    F.paths.forEach(([pts, sp, us]) => { const pa = loop(pts, sp); us.forEach(u => mkJel("p", { pa, u, u0: u })); });
    F.reds.forEach(([home, p]) => mkJel("w", { home, x: p[0], z: p[1], x0: p[0], z0: p[1] }));
    (F.mami || []).forEach(([home, p]) => mkJel("m", { home, x: p[0], z: p[1], x0: p[0], z0: p[1], bc: 0 }));   // 12/19 マミズクラゲ（真水に つよい クラゲ。第3層・第4層）
    if (location.hostname === "localhost") window.__ysk = { jels, G3, blocked, F };
    const placeP = j => { const pa = j.pa; let d = (j.u % 1) * pa.L; for (let i = 0; i < pa.pts.length; i++) { if (d <= pa.seg[i] || i === pa.pts.length - 1) { const a = pa.pts[i], b = pa.pts[(i + 1) % pa.pts.length], k = Math.min(1, d / pa.seg[i]); j.x = a[0] + (b[0] - a[0]) * k; j.z = a[1] + (b[1] - a[1]) * k; return; } d -= pa.seg[i]; } };
    // 12/21 真水に なると、あかい クラゲは 1ぴきずつ マミズクラゲに かわる（1対1。赤と おなじく おいかけて くるが、はやさは 半分）
    const toMami = j => { if (j.mz) return; j.mz = true; j.s.material.dispose(); j.s.material = JMAT.m.clone(); j.s.visible = true; j.s.material.opacity = .85; j.chase = 0; j.wind = 0; j.tgt = null; j.ct = 0; j.cool = 1; j.fl = 0; j.seen = false; };
    const unMami = j => { if (!j.mz) return; j.mz = false; j.s.material.dispose(); j.s.material = JMAT.w.clone(); };
    const vanish = () => jels.forEach(j => { if (!j.pa && j.kind !== "m") toMami(j); });   // もう 真水が ある ときは、はじめから マミズクラゲ
    const reset = () => { unhide(); G3.key = false; G3.grace = 2.5; if (F.onReset) F.onReset(); jels.forEach(j => { if (j.pa) j.u = j.u0; else { unMami(j); j.x = j.x0; j.z = j.z0; j.tgt = null; j.chase = 0; j.ct = 0; j.cool = 0; j.fl = 0; j.s.visible = true; j.s.material.opacity = .9; } }); if (F.flee && F.flee()) vanish(); };
    const toDoor = () => { const me = G3.me; if (!me) return; const [dx, dz] = safeOut(F.door[0], F.door[1]); me.pos.set(dx, Y0, dz);   /* 12/21 もどる ばしょが ものに かさなって いたら、すきまに ずらす（第4層で うごけなく なった） */ if (me.t) me.t.g.position.copy(me.pos); };
    const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    // 12/19 マミズクラゲ：真水の クラゲ なので 真水が でても にげない。ゆっくり ただよう だけで おいかけない。
    // さわると「ちくっ」と おされる（さす ちからが とても よわい ので、つかまらない）。はじめて さわった ときだけ 本物の はなし
    const mamiTick = (j, t, dt, mp) => { const R = ROOMS[j.home];
      if (!j.tgt || (j.tl -= dt) <= 0) { j.tgt = null; for (let n = 0; n < 12; n++) { const x = R[0] + 1 + rr(0, R[1] - R[0] - 2), z = R[2] + 1 + rr(0, R[3] - R[2] - 2); if (!blocked(x, z)) { j.tgt = [x, z]; j.tl = rr(5, 9); break; } } }
      if (j.tgt) { const dx = j.tgt[0] - j.x, dz = j.tgt[1] - j.z, d = Math.hypot(dx, dz), m = Math.min(d, .7 * dt); if (d < .2) j.tgt = null; else { const nx = j.x + dx / d * m, nz = j.z + dz / d * m; if (!blocked(nx, nz, .3)) { j.x = nx; j.z = nz; } else j.tgt = null; } }
      const pu = Math.max(0, Math.sin(t * 3.4 + j.ph)); j.s.position.set(j.x, Y0 + 1.5 + Math.sin(t * 1.1 + j.ph) * .15, j.z); j.s.rotation.set(0, 0, 0); j.s.scale.set(.4 * (1 - pu * .12), .4 * (1 + pu * .08), .4 * (1 - pu * .12));
      if (j.bc > 0) j.bc -= dt; const dP = Math.hypot(mp.x - j.x, mp.z - j.z);
      if (!G3.hid && !G3.page && G3.grace <= 0 && !(j.bc > 0) && dP < .7) { j.bc = 1.2; const ux = (mp.x - j.x) / (dP || 1), uz = (mp.z - j.z) / (dP || 1);
        for (let k = 0; k < 8; k++) { const nx = mp.x + ux * .17, nz = mp.z + uz * .17; if (blocked(nx, nz, .3)) break; mp.x = nx; mp.z = nz; }   // ちくっ → 1.3m ほど おされる
        SND.chiku(); mamiPop();
        let met = false; try { met = localStorage.getItem("yskMami:" + cur) === "1"; localStorage.setItem("yskMami:" + cur, "1"); } catch (e) {} if (!met && !G3.mamiMet) { G3.mamiMet = true; page("ちくっ！　マミズクラゲ", "ちいさな しろい クラゲに さわった。……でも、ほとんど いたくない。<br><span style=\"color:#7a5ab0\">マミズクラゲは、池や みずうみに すむ " + cY("真水の クラゲ") + "。だから 真水が でても にげない。</span><span style=\"color:#7a5ab0\">かさは 2センチほど。ふちに ほそい しょくしゅが 何百本も ある。</span><span style=\"color:#7a5ab0\">さす ちからは とても よわく、人の ひふは ほとんど とおらない と いわれて いる。</span><span style=\"color:#7a5ab0\">はじめて 見つかったのは 1880年、ロンドンの 植物園の、大きな スイレンを そだてる 水そう だった。</span>", ["わかった"]); } } };
    const mamiPop = () => { const b = document.createElement("div"); b.textContent = "ちくっ！（でも いたくない）"; b.style.cssText = "position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);z-index:30;pointer-events:none;background:rgba(240,248,250,.92);color:#3a5a64;border-radius:14px;padding:6px 14px;font-weight:900;font-size:16px;transition:opacity .5s"; root.appendChild(b); setTimeout(() => { b.style.opacity = 0; setTimeout(() => b.remove(), 520); }, 900); };
    const caught = () => { unhide(); SND.bubbles(); if (window.yskRun) window.yskRun.d = (window.yskRun.d || 0) + 1; page("クラゲに さわられた！", "ぷるるん。……あれ？　わだつみの クジラが きて、あわで つつんで いりぐちまで はこんで くれたよ。<br>" + (F.lostMsg || "かぎは もとの へやに もどって しまった。"), ["もう いちど"], () => { reset(); toDoor(); }); };
    // きろく：とどいた ふかさ（1＝第1層、2＝第2層 …）
    const record = (lv, name) => { let rec = ""; try { const p = players[cur], o = p.obk || { b: 0, d: "", t: 0 }, first = !(o.b >= lv); p.obk = { b: Math.max(o.b || 0, lv), d: today(), t: Math.max(o.d === today() ? o.t || 0 : 0, lv) }; try { pushPlayer(cur, x => ({ obk: x.obk, at: x.at })); } catch (e) {}
        SND.clear(); rec = '<p style="margin:8px 0 0;color:#7a5ab0">とどいた ふかさ：' + name + " クリア" + (first ? "（はじめての きろく！）" : "") + "</p>" + (lv < 5 ? '<br><span style="color:#a87008">第' + (lv + 1) + "層の 石灯籠に あかりが ともったよ。</span><span style=\"color:#a87008\">つぎは まちの 入り口から、第" + (lv + 1) + "層から はじめられる。</span>" : ""); } catch (e) {} if (window.yskRun) rec = ""; try { rec += taLap(lv); } catch (e) {} return rec; };
    // かくれる
    const hideUI = document.createElement("div"); hideUI.hidden = true; hideUI.style.cssText = "position:absolute;inset:0;z-index:30;pointer-events:none;background:radial-gradient(ellipse at center,rgba(20,14,40,0) 45%,rgba(20,14,40,.55) 90%)";
    hideUI.innerHTML = '<div style="position:absolute;left:0;right:0;bottom:96px;text-align:center;color:#f4ecff;font-weight:900;font-size:18px;text-shadow:0 2px 6px #000">かくれて いる……　じっと して いよう</div><button type="button" style="pointer-events:auto;position:absolute;left:50%;bottom:28px;transform:translateX(-50%);padding:12px 30px;border-radius:999px;border:0;background:#fff4e0;color:#4a3460;font-weight:900;font-size:18px;box-shadow:0 4px 0 #b8a0c8">そっと でる</button>';
    root.appendChild(hideUI); let hideDone = null;
    const unhide = () => { if (!G3.hid) return; G3.hid = null; hideUI.hidden = true; if (G3.me && G3.me.t) G3.me.t.g.visible = true; const d = hideDone; hideDone = null; if (d) d(); };
    hideUI.querySelector("button").onclick = unhide;
    // 2026-12-18 親指の そばの「かくれる」ボタン（とっさに かくれられない。親指と ボタンが はなれて いる）。
    // 家具の まえに くると、いま 指を おいて いる ところの すぐ 上に まるい ボタンが 出る。指を はなして その ばで タップすれば かくれる。
    // 12/19 ボタンの まんなかを、さいごに 指が あった ところ ちょうどに おく（うごかす 向きで 指が ずれて、おしたい ところと ずれる）。
    // 指を はなした ところを その まま タップすれば かくれる。下の「かくれる」は この あいだ かくして、ボタンは 1つだけ
    const thumbB = document.createElement("button"); thumbB.type = "button"; thumbB.hidden = true; thumbB.setAttribute("aria-label", "かくれる");
    thumbB.style.cssText = "position:absolute;z-index:29;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;border:3px solid #fff4e0;background:radial-gradient(circle at 50% 40%,#8a6ad8,#4a3470);color:#fff4e0;font-weight:900;font-size:17px;line-height:1.15;box-shadow:0 0 0 6px rgba(138,106,216,.28),0 4px 10px rgba(0,0,0,.35);touch-action:none;padding:0";
    thumbB.innerHTML = "かくれる"; root.appendChild(thumbB); let thumbP = null; G3.onPage = () => { thumbB.hidden = true; };
    const thumbAt = e => { if (e.target === thumbB || (e.pointerType === "mouse" && e.type === "pointermove" && !e.buttons)) return; thumbP = { x: e.clientX, y: e.clientY }; };
    root.addEventListener("pointerdown", thumbAt, true); root.addEventListener("pointermove", thumbAt, true);
    thumbB.onpointerdown = e => { e.preventDefault(); e.stopPropagation(); if (G3.page || G3.hid) { thumbB.hidden = true; return; } const eb = document.getElementById("twn-enter"); thumbB.hidden = true; if (eb && !eb.hidden) eb.click(); };
    ticks.push(() => { const eb = document.getElementById("twn-enter"), on = !!thumbP && !G3.hid && !G3.page && !!eb && !eb.hidden && /かくれる$/.test(eb.textContent);
      if (eb) eb.style.visibility = on ? "hidden" : "";   // 12/19 ゆびの ところに 出して いる あいだは、下の ボタンは かくす（かくれる ボタンは 1つだけ）
      if (!on) { if (!thumbB.hidden) thumbB.hidden = true; return; }
      const R = root.getBoundingClientRect(), x = Math.max(56, Math.min(R.width - 56, thumbP.x - R.left)), y = Math.max(110, Math.min(R.height - 40, thumbP.y - R.top));
      thumbB.style.left = x + "px"; thumbB.style.top = y + "px"; if (thumbB.hidden) thumbB.hidden = false; });
    // 12/19 かくれた あとに でる ところが 家具に かかって いると、うごけなく なる（おおだるから でたら いどう できない）。
    // でる ところが ふさがって いたら、いちばん ちかい あいた ところに ずらす（どの 階の どの かくれ場所でも）
    const safeOut = (x, z) => { if (!blocked(x, z, .38)) return [x, z]; for (let d = .15; d < 3; d += .15) for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2, nx = x + Math.cos(a) * d, nz = z + Math.sin(a) * d; if (!blocked(nx, nz, .38)) return [nx, nz]; } return [x, z]; };
    // 12/19 つぎに いく ところの みちしるべ（たまを とった あと、どこへ いけば いいか わからない）。
    // だいじな ものを とったら、足もとに やじるし（へやを つなぐ 戸口を たどって 目的の へやへ）と、目的の ばしょに ゆっくり 光る 光の はしら。さがす ところ（とる まで）は いままで どおり 出さない
    const GD = (() => { const E = [], add = (a, b, x, z) => { if (a && b && a !== b) { E.push([a, b, x, z]); E.push([b, a, x, z]); } };
      (F.doors || []).forEach(([o, c, a, b]) => { const m = (a + b) / 2; if (o === "h") add(room(m, c - .6), room(m, c + .6), m, c); else add(room(c - .6, m), room(c + .6, m), c, m); }); return E; })();
    const nextStep = (x, z, gx, gz) => { const r0 = room(x, z), r1 = room(gx, gz); if (!r0 || !r1 || r0 === r1) return [gx, gz]; const prev = { [r0]: null }, q = [r0];
      while (q.length) { const r = q.shift(); if (r === r1) break; for (const e of GD) if (e[0] === r && !(e[1] in prev)) { prev[e[1]] = e; q.push(e[1]); } }
      if (!(r1 in prev)) return [gx, gz]; let e = prev[r1]; while (e && e[0] !== r0) e = prev[e[0]]; return e ? [e[2], e[3]] : [gx, gz]; };
    const bglow = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(.4, "rgba(255,255,255,.35)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();   // 12/19 ふちの ない まるい 光（四角く 見えない ように）
    const beacon = []; for (let i = 0; i < 5; i++) { const sm = new THREE.SpriteMaterial({ map: bglow, color: "#ffe08a", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); const sp = new THREE.Sprite(sm); sp.scale.set(1.6, 1.6, 1); sp.visible = false; S.add(sp); beacon.push(sp); }
    ticks.push((t, dt, mp) => { const g = F.goal && F.goal();
      beacon.forEach((b, i) => { b.visible = !!g; if (g) { b.position.set(g[0], Y0 + .3 + i * .55, g[1]); b.scale.setScalar(2.4 - i * .3); b.material.opacity = (.42 - i * .07) * (.6 + .4 * Math.sin(t * 1.2 - i * .5)); } });
    });
    const hideAt = (x, z, out) => done => { out = safeOut(out[0], out[1]); if (G3.page) { if (done) done(); return; }   // さわられた ページの うしろで かくれない（12/18 かくれたのに さわられた）
      SND.rustle(); G3.hid = { x, z, out }; hideDone = done; hideUI.hidden = false; if (G3.me && G3.me.t) G3.me.t.g.visible = false; };
    ticks.push((t, dt, mp, me) => { if (me) G3.me = me; if (!mp || G3.page) return;
      if (!G3.help) { G3.help = true; let seen = false; try { seen = localStorage.getItem(F.help.id + cur) === "1"; localStorage.setItem(F.help.id + cur, "1"); } catch (e) {}
        if (!seen) { page(F.help.t, F.help.b, ["さがしに いく"]); return; } }
      if (G3.hid) { mp.set(G3.hid.out[0], Y0, G3.hid.out[1]); if (me && me.t) me.t.g.position.copy(mp); }
      G3.grace -= dt; const fast = DM;   // 12/21 大事な ものを とったら 1.2ばいは やめる（赤は マミズクラゲに なるので、紫だけ はやく なる ダブルスタンダードに 見えた）。「かえりこそ きけん」は 6層より ふかい 層や むずかしさで つかう
      for (const j of jels) {
        if (j.kind === "m") { mamiTick(j, t, dt, mp); continue; }
        // 12/18 真水（どの 階も F.flee() が true の あいだ。第1層＝真水の かぎ、第2層＝しおひる たま、第3層＝しんじゅが 3つ そろったら（12/19。いずみの しんじゅ 1つでは はやすぎた））。もとは 真水の かぎ（・むずかしすぎるけど、かんたんに しすぎるのも つまらない）：かぎを とると、あかい クラゲは 真水を いやがって、
        // プレイヤーから はなれながら 3びょうで ふわっと きえて かえって いく（もう さわらない）。むらさきは のこる。さわられて やりなおすと もどって くる
        if (!j.pa && !j.mz && F.flee && F.flee()) { j.chase = 0; j.wind = 0; j.seen = false; if (j.s.visible) { j.fl = (j.fl || 0) + dt; const ax = j.x - mp.x, az = j.z - mp.z, al = Math.hypot(ax, az) || 1, nx = j.x + ax / al * 1.4 * dt, nz = j.z + az / al * 1.4 * dt;
            if (!blocked(nx, nz)) { j.x = nx; j.z = nz; } const k = Math.min(1, j.fl / 3), C = j.s.material.color; C.r += (1 - C.r) * .1; C.g += (1 - C.g) * .1; C.b += (1 - C.b) * .1;
            j.s.position.set(j.x, Y0 + 2.15 + k * k * 1.8, j.z); j.s.rotation.set(0, 0, 0); j.s.scale.set(1 - k * .3, 1 - k * .3, 1 - k * .3); j.s.material.opacity = .9 * (1 - k); if (k >= 1) toMami(j); } continue; }
        // 見つかる：おなじ へやで、すすむ 向きの まえ（左右 55度・7m いない）に いると 見つかり、1.5ばいの はやさに なる
        const dP = Math.hypot(mp.x - j.x, mp.z - j.z), rm = room(j.x, j.z); if (j.cool > 0) j.cool -= dt; j.seen = !G3.hid && G3.grace <= 0 && !(j.cool > 0) && dP < 7 && !!rm && rm === room(mp.x, mp.z) && (mp.x - j.x) * j.hx + (mp.z - j.z) * j.hz > .57 * dP;
        const ox = j.x, oz = j.z, boost = j.seen || j.chase > 0 ? 1.5 : 1;
        if (j.pa) { j.u += j.pa.sp * fast * boost * dt / j.pa.L; placeP(j); }
        else { const R = ROOMS[j.home];
          // あかは 見つけると いちど ぎゅっと ちぢんで（0.4びょう）、とびかかって くる。見えて いる あいだだけ 全力で おいかけ、かくれたり 見えなく なったら もとの はやさに もどる
          if (j.seen) { if (!(j.chase > 0)) { j.wind = .4 / DM; SND.beat(1); } j.chase = .35; j.tgt = [mp.x, mp.z]; } else if (j.chase > 0) { j.chase = G3.hid ? 0 : j.chase - dt; if (j.chase <= 0) { j.chase = 0; j.wind = 0; j.tgt = null; } }
          // あきらめる（12/18 家具を たてに にげまわると ずっと おいかけて つんで しまう）：5びょう おいかけても つかまえられないと、あきらめて はなれて いく（4びょうは 見つけない）
          if (j.chase > 0) j.ct = (j.ct || 0) + dt; else j.ct = Math.max(0, (j.ct || 0) - dt * .5);
          if (j.ct > 5) { j.ct = 0; j.chase = 0; j.wind = 0; j.seen = false; j.cool = 4; let best = null, bd = -1; for (let k = 0; k < 16; k++) { const x = R[0] + 1 + rr(0, R[1] - R[0] - 2), z = R[2] + 1 + rr(0, R[3] - R[2] - 2), dd = Math.hypot(x - mp.x, z - mp.z); if (!blocked(x, z) && dd > bd) { bd = dd; best = [x, z]; } }
            j.tgt = best; if (best) { j.tl = Math.hypot(best[0] - j.x, best[1] - j.z) / 1.6 + 2; j.pd = 1e9; j.pc = 0; } }
          if (!j.tgt) for (let k = 0; k < 12 && !j.tgt; k++) { const x = R[0] + 1 + rr(0, R[1] - R[0] - 2), z = R[2] + 1 + rr(0, R[3] - R[2] - 2); if (!blocked(x, z)) { j.tgt = [x, z]; j.tl = Math.hypot(x - j.x, z - j.z) / 1.6 + 1.5; j.pd = 1e9; j.pc = 0; } }   // 行き先には 時間の 上限（家具の まえで いったり きたり しない）
          if (j.tgt) { const dx = j.tgt[0] - j.x, dz = j.tgt[1] - j.z, d = Math.hypot(dx, dz), sp = (j.mz ? (j.chase > 0 ? (j.wind > 0 ? 0 : 4.0) : 1.3) * DM : (j.chase > 0 ? (j.wind > 0 ? 0 : 5.4 * (.7 + .6 * Math.max(0, Math.sin(t * 9 + j.ph)))) : 1.6) * fast) * dt;   /* 12/21 マミズクラゲは おっても こわく なかった → わかい ダイオウイカと おなじ（ふだん 1.3、おう ときは 1びょうに 4.0m・なみ なし）。あかは なみの ある とびかかり、マミズは いっていで しつこい */ if (j.wind > 0) j.wind -= dt;   // おいかける はやさ：へいきん 1びょうに 4.8m（かさを ちぢめる たびに ぐんと すすむ）
            if (!(j.chase > 0) && ((j.tl -= dt) <= 0 || ((j.pc += dt) > 1 && (j.pc = 0, j.pd - d < .5 || !(j.pd = d))))) j.tgt = null; else if (d < .2) j.tgt = null; else { const nx = j.x + dx / d * Math.min(sp, d), nz = j.z + dz / d * Math.min(sp, d);
              if (!blocked(nx, nz, .45)) { j.x = nx; j.z = nz; } else if (!blocked(nx, j.z, .45)) j.x = nx; else if (!blocked(j.x, nz, .45)) j.z = nz; else { j.tgt = null; j.chase = 0; }
              // 家具に ひっかかって すすめない ときは（0.6びょう）、べつの 行き先を えらびなおす（おなじ 向きの まま とまらない）
              if (sp > 1e-4 && Math.hypot(j.x - ox, j.z - oz) < sp * .3) { j.stk = (j.stk || 0) + dt; if (j.stk > .6) { j.stk = 0; j.tgt = null; } } else j.stk = 0; } } }
        { const mx = j.x - ox, mz = j.z - oz, ml = Math.hypot(mx, mz); if (ml > 1e-4) { j.hx = mx / ml; j.hz = mz / ml; } }
        const att = !j.pa && j.chase > 0, wd = j.wind > 0 ? 1 : 0, pu = wd ? 1 : Math.max(0, Math.sin(t * (att ? 9 : 2.6) + j.ph)), y = Y0 + 1.85 + Math.sin(t * 1.3 + j.ph) * .12 + pu * .1; j.s.position.set(j.x, y + .3, j.z); j.s.scale.set(1 - pu * (att ? .16 : .1), 1 + pu * (att ? .1 : .05), 1 - pu * (att ? .16 : .1)); if (j.mz) j.s.scale.multiplyScalar(.8);   // マミズクラゲは すこし 小さい（12/21 0.55 → 0.8。高さは あかと おなじ。本物は 傘 1.5cmほどだが、おって くるのが 見えるように） { const ln = att && !wd ? .35 : .1; j.s.rotation.x += (j.hz * ln - j.s.rotation.x) * Math.min(1, dt * 4); j.s.rotation.z += (-j.hx * ln - j.s.rotation.z) * Math.min(1, dt * 4); } // ↑ すすむ 向きへ かさから かたむく（とびかかる ときは つよく）
        { const C = j.s.material.color, k = Math.min(1, dt * 6), rg = j.kind === "w" && !j.mz && j.chase > 0, hp = .5 + .5 * Math.sin(t * 9 + j.ph), b = j.seen || j.chase > 0 ? 1.45 : 1;   // あかは おそいかかる あいだ、暴王の ように いかりで 赤く 灼ける（どくん と あわせて ゆらぐ）
          const tr = rg ? 1.5 + .4 * hp : b, tg = rg ? .28 + .14 * hp : b, tb = rg ? .2 + .1 * hp : b; C.r += (tr - C.r) * k; C.g += (tg - C.g) * k; C.b += (tb - C.b) * k; }
        if (!G3.hid && G3.grace <= 0 && dP < 1.0) { j.tc = (j.tc || 0) + dt; if (j.tc >= .15) { j.tc = 0; caught(); return; } } else j.tc = 0; } });   // 12/18 さわられるのは 1m いないに 0.15びょう いた とき（かくれる タップと おなじ しゅんかんなら、かくれた ほうが かつ）
    /* ---- 4の 段：おとと ひかり（音ファイルは つかわず その場で 合成。クラゲ そのものは 音を 出さない） ---- */
    const au = () => K.snd && K.snd(), now = A => A.AC.currentTime;
    const blip = (A, at, f0, f1, peak, dec, type = "sine") => { const o = A.AC.createOscillator(), g = A.AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + dec); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(peak, at + .012); g.gain.exponentialRampToValueAtTime(.0008, at + dec); o.connect(g).connect(A.out); o.start(at); o.stop(at + dec + .03); };
    const hiss = (A, at, type, f, q, peak, dec, att = .005) => { const b = A.AC.createBufferSource(); b.buffer = A.noise; const fl = A.AC.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = A.AC.createGain(); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(peak, at + att); g.gain.exponentialRampToValueAtTime(.0008, at + att + dec); b.connect(fl).connect(g).connect(A.out); b.start(at, Math.random() * 1.5, att + dec + .05); };
    const SND = {
      beat: v => { const A = au(); if (!A) return; const t = now(A); blip(A, t, 64, 36, .22 + .4 * v, .2); blip(A, t + .2 - .07 * v, 58, 34, (.22 + .4 * v) * .7, .16); },   // どくん、どくん
      creak: big => { const A = au(); if (!A) return; const t = now(A), n = big ? 22 : 11, f = rr(520, 820); let o = 0; for (let i = 0; i < n; i++) { o += .025 + i * (big ? .004 : .005); hiss(A, t + o, "bandpass", f * (1 - i * .012), 9, big ? .16 : .09, .03); } blip(A, t, big ? 70 : 90, big ? 48 : 70, big ? .06 : .03, o + .1, "sawtooth"); },   // ぎ、ぎ、ぎいい
      drip: () => { const A = au(); if (!A) return; const t = now(A), f = rr(1300, 1900); blip(A, t, f, f * .35, .06, .09); blip(A, t + .3, f * .9, f * .3, .018, .08); },   // ぴちょん
      tick: (v, hi) => { const A = au(); if (!A) return; hiss(A, now(A), "bandpass", hi ? 3200 : 2500, 6, .12 * v, .035); },   // ふりこ時計の チク・タク
      key: () => { const A = au(); if (!A) return; const t = now(A); [880, 1175, 1568].forEach((f, i) => blip(A, t + i * .13, f, f, .1, .9)); hiss(A, t + .7, "bandpass", 340, 1.2, .1, 1.4, .8); },   // かぎ → クラゲたちが ざわざわ
      gate: () => { SND.creak(true); const A = au(); if (A) blip(A, now(A) + .6, 110, 55, .14, .7, "triangle"); },   // ギギギ…ガシャン
      drain: () => { const A = au(); if (!A) return; const t = now(A); hiss(A, t, "lowpass", 500, .8, .22, 3.2, .6); blip(A, t + .2, 120, 40, .12, 3, "triangle"); for (let i = 0; i < 10; i++) { const f = rr(200, 420); blip(A, t + .5 + rr(0, 2.4), f, f * 1.8, .05, .14); } },   // ごぼごぼ… 水が ひいて いく
      bubbles: () => { const A = au(); if (!A) return; const t = now(A); for (let i = 0; i < 12; i++) { const f = rr(260, 520); blip(A, t + rr(0, .9), f, f * 2.4, .07, .12); } },   // あわで つつまれる
      chiku: () => { const A = au(); if (!A) return; const t = now(A); blip(A, t, 2400, 1500, .05, .06); blip(A, t + .07, 1800, 1200, .03, .05); },   // ちくっ（かるく）
      rustle: () => { const A = au(); if (!A) return; hiss(A, now(A), "highpass", 3000, .6, .08, .35, .05); },   // ごそごそ
      clear: () => { const A = au(); if (!A) return; const t = now(A); [523, 659, 784, 1047].forEach((f, i) => blip(A, t + .5 + i * .16, f, f, .1, 1.1)); }
    };
    // あぶない ときの まわりの くらさ（音を けして いても、どくん どくんが 目で わかる）
    const dangerUI = document.createElement("div"); dangerUI.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(30,10,60,0) 42%,rgba(40,10,70,.75) 100%)"; { const cv = root.querySelector("canvas"); cv && cv.parentNode ? cv.parentNode.insertBefore(dangerUI, cv.nextSibling) : root.appendChild(dangerUI); }   // ボタンや 字は くらく しない
    const rageUI = document.createElement("div"); rageUI.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(90,14,10,0) 30%,rgba(90,14,10,.5) 68%,rgba(30,4,4,.92) 100%)"; dangerUI.after(rageUI);   // あかい クラゲが おそいかかる あいだ、暴王の 背景の 赤黒い やみが ふちから せまる
    let rageV = 0, rageO = -1;
    let hemi = null, hemiI = 0, dim = 0, hbT = 0, pulse = 0, nextCreak = rr(6, 12), nextDrip = rr(3, 7), dangerO = -1;
    ticks.push((t, dt, mp) => { if (!mp) return;
      if (!hemi) { let r = S; while (r.parent) r = r.parent; r.traverse(o => { if (!hemi && o.isHemisphereLight) hemi = o; }); if (hemi) hemiI = hemi.intensity; }
      // ろうそくの ゆらぎ（かぎを とった ときは ふっと くらく なる）
      dim = Math.max(0, dim - dt * .5); const fl = .82 + .1 * Math.sin(t * 7.3) + .06 * Math.sin(t * 13.1 + 1) + .05 * Math.sin(t * 2.1);
      CANDS.forEach((c, i) => { c.material.opacity = (.42 + .1 * Math.sin(t * (6 + i) + i * 2)) * fl * (1 - dim * .8); }); if (CANDLE) CANDLE.emissiveIntensity = .95 * fl * (1 - dim * .7);
      if (hemi) hemi.intensity = hemiI * (1 - dim * .45);
      if (G3.page) { dangerUI.style.opacity = 0; rageUI.style.opacity = 0; rageO = 0; return; }
      // いちばん ちかい クラゲ → どくん、どくん
      let d = 99; for (const j of jels) if (j.kind !== "m") d = Math.min(d, Math.hypot(mp.x - j.x, mp.z - j.z)); const v = Math.max(0, Math.min(1, (6 - d) / 4.5));
      if (v > 0) { hbT -= dt; if (hbT <= 0) { hbT = 1 / (1 + 2 * v); pulse = 1; SND.beat(v); } } else hbT = 0;
      pulse = Math.max(0, pulse - dt * 3); const o = v * (.55 + .35 * pulse); if (Math.abs(o - dangerO) > .01) { dangerO = o; dangerUI.style.opacity = o.toFixed(2); }
      { const on = jels.some(j => j.kind === "w" && j.chase > 0) ? 1 : 0; rageV += (on - rageV) * Math.min(1, dt * (on ? 5 : 1.5)); const ro = rageV * (.75 + .25 * pulse); if (Math.abs(ro - rageO) > .01) { rageO = ro; rageUI.style.opacity = ro.toFixed(2); } }
      // ときどき：きしむ 音・しずく
      if ((nextCreak -= dt) <= 0) { nextCreak = rr(9, 20); SND.creak(false); } if ((nextDrip -= dt) <= 0) { nextDrip = rr(F.dripMin || 4, F.dripMax || 10); SND.drip(); }
      if (F.ambient) F.ambient(t, dt, mp, SND); });
    // 12/19 セーブの 石灯籠（層を クリアする たびに かいだんの 石灯籠に あかりが ともり、そこが セーブに なる）
    { const n = ({ "yskHelpB1:": 2, "yskHelpB2:": 3, "yskHelpB3:": 4, "yskHelpB5:": 5 })[F.help && F.help.id];
      if (n && F.door) { let lit = false; try { lit = ((players[cur] || {}).obk || {}).b >= n - 1; } catch (e) {}
        const [dx, dz] = F.door, at = [[2.2, -1.2], [-2.2, -1.2], [2.2, -2.6], [-2.2, -2.6], [2.8, 0], [-2.8, 0], [1.6, -3.4], [-1.6, -3.4]].map(([a, b]) => [dx + a, dz + b]).find(([x, z]) => !blocked(x, z, .6)) || [dx + 1.6, dz - 1.6];
        const g = new THREE.Group(), st = new THREE.MeshStandardMaterial({ color: "#9a96a8", roughness: .95 }), dk = new THREE.MeshStandardMaterial({ color: "#6a667a", roughness: .95 });
        const add = (geo, m, y, ry) => { const o = new THREE.Mesh(geo, m); o.position.y = y; if (ry) o.rotation.y = ry; g.add(o); return o; };
        add(new THREE.CylinderGeometry(.34, .42, .16, 8), dk, .08); add(new THREE.CylinderGeometry(.1, .13, .62, 8), st, .47); add(new THREE.BoxGeometry(.46, .08, .46), dk, .82);
        const fire = add(new THREE.BoxGeometry(.34, .3, .34), new THREE.MeshBasicMaterial({ color: lit ? "#ffd88a" : "#3a3848" }), 1.01);
        add(new THREE.ConeGeometry(.42, .26, 4), dk, 1.29, Math.PI / 4); add(new THREE.SphereGeometry(.07, 8, 6), dk, 1.45);
        let glow = null; if (lit) { const [c, gx] = mk(64, 64), gr = gx.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,226,150,.9)"); gr.addColorStop(1, "rgba(255,226,150,0)"); gx.fillStyle = gr; gx.fillRect(0, 0, 64, 64);
          glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), transparent: true, depthWrite: false })); glow.scale.set(1.4, 1.4, 1); glow.position.y = 1.01; g.add(glow); }
        g.position.set(at[0], Y0, at[1]); S.add(g); window.__yskToro = { n, lit, x: at[0], z: at[1] };
        if (glow) ticks.push(t => { const k = .85 + .15 * Math.sin(t * 2.2); glow.material.opacity = k; fire.material.color.setRGB(1, .8 + .07 * k, .5 + .05 * k); }); } }
    const trig = F.hides.map(([act, tx, tz, r, hx, hz, ox, oz], i) => ({ key: "yhide" + (i + 1), act, test: (a, b) => Math.hypot(a - tx, b - tz) < r, run: hideAt(hx, hz, [ox, oz]) }));
    // 12/21 かくれられる ところの しるし（樽も ロッカーも、ひと目で「ここは かくれられる」と わかる ように。ぜんぶの 層で おなじ しるし）
    //   みどりの わは 世界観に あわない → ① 先人が のこした 目じるしの 貝がら（ゆかで ぼんやり 光る）
    //   ② 小さな 魚が すきまから 顔を 出して いて、ちかづくと ひゅっと 中へ にげこむ（クラゲから かくれる 場所＝じぶんも かくれられる）。
    //   かくれる ものの 口の ぼんやりした 光は のこす（第4層・第5層は 光る コケが あるので 出さない）。ちかづくと あかるく なる
    { const cv = document.createElement("canvas"); cv.width = cv.height = 64; { const c = cv.getContext("2d"), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.4, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
      const sc = document.createElement("canvas"); sc.width = sc.height = 128; { const c = sc.getContext("2d"), N = 9, R = 54, cx = 64, cy = 112;   // ホタテの 貝がら（ねもとが 下、ふちが 波がた）
        c.beginPath(); c.moveTo(cx, cy); for (let i = 0; i <= N; i++) { const a0 = Math.PI * (1.12 + .76 * i / N); const a1 = Math.PI * (1.12 + .76 * (i + .5) / N); if (i < N) { c.quadraticCurveTo(cx + Math.cos(a1) * R * 1.12, cy + Math.sin(a1) * R * 1.12, cx + Math.cos(Math.PI * (1.12 + .76 * (i + 1) / N)) * R, cy + Math.sin(Math.PI * (1.12 + .76 * (i + 1) / N)) * R); } else c.lineTo(cx, cy); if (i === 0) c.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R); }
        c.closePath(); const gr = c.createLinearGradient(0, 40, 0, 112); gr.addColorStop(0, "#fff4e4"); gr.addColorStop(1, "#ffc8b0"); c.fillStyle = gr; c.fill(); c.lineWidth = 6; c.strokeStyle = "#d8604e"; c.stroke();
        c.lineWidth = 4; for (let i = 1; i < N; i++) { const a = Math.PI * (1.12 + .76 * i / N); c.beginPath(); c.moveTo(cx, cy - 6); c.lineTo(cx + Math.cos(a) * R * .95, cy + Math.sin(a) * R * .95); c.stroke(); }
        c.fillStyle = "#ffc8b0"; c.fillRect(cx - 16, cy - 6, 32, 10); c.strokeRect(cx - 16, cy - 6, 32, 10); }
      const gt = new THREE.CanvasTexture(cv), st = new THREE.CanvasTexture(sc), SG = new THREE.PlaneGeometry(.95, .95);
      const FB = new THREE.SphereGeometry(1, 10, 8), FT = new THREE.ConeGeometry(1, 1, 8), FE = new THREE.SphereGeometry(1, 6, 4), EYE = new THREE.MeshBasicMaterial({ color: "#1a1420" });
      const FC = ["#ff9a3a", "#ffd24a", "#5ab8ff", "#ff7a8a"];
      const hmk = F.hides.map(([, tx, tz, , hx, hz], i) => { const ux = tx - hx, uz = tz - hz, ul = Math.hypot(ux, uz) || 1, nx = ux / ul, nz = uz / ul, k = Math.min(.9, ul * .5);
        let g = null; if (F.hideMk !== false) { g = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, color: "#5affb8", transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending })); g.position.set(hx + nx * k, Y0 + .9, hz + nz * k); g.scale.set(2.2, 2.2, 1); S.add(g); }
        const sh = new THREE.Mesh(SG, new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false })); sh.rotation.set(-Math.PI / 2, 0, Math.atan2(-nx, -nz)); sh.position.set(tx + nx * .15, Y0 + .03, tz + nz * .15); S.add(sh);
        const sg = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, color: "#ffe2b8", transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending })); sg.position.set(sh.position.x, Y0 + .15, sh.position.z); sg.scale.set(1.8, 1.8, 1); S.add(sg);
        const col = FC[i % FC.length], FM = new THREE.MeshLambertMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: .35 }), fg = new THREE.Group(), fb = new THREE.Group(); fg.add(fb);
        const bd = new THREE.Mesh(FB, FM); bd.scale.set(.09, .13, .2); fb.add(bd); const tl = new THREE.Mesh(FT, FM); tl.scale.set(.11, .14, .03); tl.rotation.set(-Math.PI / 2, 0, Math.PI / 2); tl.position.z = -.24; fb.add(tl);
        [-1, 1].forEach(q => { const e = new THREE.Mesh(FE, EYE); e.scale.setScalar(.025); e.position.set(q * .07, .04, .1); fb.add(e); });
        fg.rotation.y = Math.atan2(nx, nz); const out = Math.min(1, ul * .7); fg.position.set(hx, Y0 + .6, hz); fg.scale.setScalar(1.9); S.add(fg);
        return { g, sh, sg, fg, fb, tl, hx, hz, nx, nz, out, x: tx, z: tz, f: 1, home: false, ph: i * 1.7 }; });
      ticks.push((t, dt, mp) => { for (const o of hmk) { const d = mp ? Math.hypot(mp.x - o.x, mp.z - o.z) : 99, k = Math.max(0, Math.min(1, (9 - d) / 6)), p = .5 + .5 * Math.sin(t * 1.6 + o.x);
        if (o.g) o.g.material.opacity = .25 + .3 * k + .08 * p;
        o.sg.material.opacity = (.25 + .45 * k) * (.75 + .25 * p); const b = .8 + .2 * k; o.sh.material.color.setRGB(b, b, b);
        // 魚：ちかづくと（2.6m）にげこむ。はなれると（4.5m）、しばらく して また 顔を 出す
        if (d < 2.6 || G3.hid) o.home = true; else if (d > 4.5 && o.home && Math.random() < dt * .6) o.home = false;
        o.f += ((o.home ? 0 : 1) - o.f) * Math.min(1, dt * (o.home ? 9 : 1.5)); const f = o.f, w = Math.sin(t * 2 + o.ph) * .06;
        o.fg.position.set(o.hx + o.nx * (o.out * f + w), Y0 + .6 + Math.sin(t * 1.3 + o.ph) * .05, o.hz + o.nz * (o.out * f + w)); o.fg.scale.setScalar(1.9 * Math.max(.001, Math.min(1, f * 1.6)));
        o.tl.rotation.y = Math.sin(t * (o.home ? 20 : 7) + o.ph) * .5; o.fg.visible = f > .03; } }); }
    return { DM, G3, SND, page, tale, wrap, clearGo, runEnd, reset, vanish, toDoor, record, trig, jels, blocked, dimOut: () => { dim = 1; } };
  }

  /* ==== 第2層「やしきの ちかぐら」（2026-12-19 つくりなおし。第1層の「身近な 怖さ」が 地下で きえた。せかいかんに あう ものを たくさん、マップは 四角で なくて いい）
     コンセプト：おやしきの 人が つかって いた 地下の 倉庫と ふなつきば。じめじめ くらい「人の くらしの あと」の 怖さ。おりるほど 人の 気配 → 海に かわって いく。
     ならび（ぐるりと 1しゅうは しない。入りくんだ かたち）：
       かいだんの した（ついた ところ）→ 西へ ほそい ろうか（つるした ランタン）→ ワインぐら（たなの めいろ）→ いどの そこ（どうくつ。ほこらと しおひる たま）→ ふなつきば
       ろうかの 北に しょくりょうこ（つけもの・ほした さかな・かめ。行きどまり）
       かいだんの したの 北に どうぐの へや（ふるい 書きつけ・海図・あみと うき玉・こわれた 小舟）→ ふなつきば
     めあて：いどの そこで「しおひる たま」を とり、ふなつきばの 水を ひかせると、しずんだ かいだんを あるいて おりられる（おりきったら 第3層へ）。 ==== */
  const B1R = [["kai", [10, 22, -8, 4]], ["rouka", [-8, 10, -3, 1]], ["shoku", [-4, 6, -13, -3]], ["wine", [-24, -8, -12, 4]], ["ido", [-26, -12, -30, -12]], ["ido", [-22, -16, -34, -30]], ["minato", [-12, 12, -34, -18]], ["dougu", [12, 24, -24, -8]]];
  const B1 = { kai: [10, 22, -8, 4], rouka: [-8, 10, -3, 1], shoku: [-4, 6, -13, -3], wine: [-24, -8, -12, 4], ido: [-26, -12, -30, -12], minato: [-12, 12, -34, -18], dougu: [12, 24, -24, -8] };   // あかい クラゲの うろつく はんい
  const room2 = (x, z) => { for (const [k, r] of B1R) if (inR(r, x, z)) return k; return null; };
  const B1W = [[-5, 5, -31, -21], [-3, 3, -34, -31]];   // ふなつきばの 水（いけ と 海への 水路）
  const B1S = { drained: false };   // 水が ひいたら、しずんだ かいだんを あるける
  const inW1 = (x, z) => B1W.some(r => inR(r, x, z));
  const stairY1 = (x, z) => B1S.drained && x > -1.5 && x < 1.5 && z < -21 && z > -30.2 ? .5 - .3 * Math.min(8, Math.floor((-21 - z) / .9)) : null;
  Object.assign(LOOK, {
    bup: { t: "第1層への かいだん", b: "上から、ろうそくの あかりが すこし もれて くる。のぼれば、おやしきの ものおきに もどれるよ。" },
    bbox: { t: "木ばこの やま", b: "「やしきの しょくりょう」と かいて ある。くぎが さびて、ふたが すこし あいて いる。" },
    blamp: { t: "つるした ランタン", b: "だれも いないのに、ランタンが ゆれて いる。……すきま風の せいだよね？" },
    bwine: { t: "ワインの たな", b: "びんが ずらりと ならんで いる。ラベルの 字は、しおで にじんで よめない。<br>いちばん おくの びんだけ、中で 青く 光って いる……？" },
    taru2: { t: "大きな たる", b: "たるの 中は、ぜんぶ しおみず。<br>ちゃぷん……。いま、たるの 中で なにかが はねた？" },
    btsuke: { t: "つけものの たる", b: "ふたの 上に おもしの 石。すっぱい においに まじって、海の においが する。" },
    bhoshi: { t: "ほした さかな", b: "天じょうから、ほした さかなが ぶらさがって いる。<br>ぜんぶ こっちを 見て いる 気が する……。" },
    bkame: { t: "大きな かめ", b: "水を ためて おく かめ。中は からっぽ。<br>子どもなら、すっぽり はいれそう。" },
    blog: { t: "ふるい 書きつけ", b: "ふるい 紙に、むかしの おはなしが 書いて ある。<br>「しおつちの 神は 言った。魚の うろこの ように 作った 宮が、わだつみの 神の 宮。その 門の そばの いどの 上に、かつらの 木が ある」<br>……この いどの 下にも、わだつみの 宮が あるのかな。" },
    bchart: { t: "ふるい 海図", b: "おやしきの 下に、ぐるぐるの しるし。「わだつみ」と かいて ある。" },
    buki: { t: "あみと うき玉", b: "ガラスの うき玉。あみを 海に うかべる ための もの。<br>ひとつだけ、ほんのり 光って いる。" },
    bboat: { t: "こわれた 小舟", b: "そこに 大きな あなが あいた 小舟。さかさまに して ある。<br>下に もぐれば、かくれられそう。" },
    ido2: { t: "いどの そこ", b: "見あげると、ずっと 上に まるい 光。第1層の なかにわの いどだ。<br>だれかが のぞいて いる 気が して、あわてて 目を そらした。" },
    hokora: { t: "ふるい ほこら", b: "石の ほこらに、波の もようが ほって ある。ほこらの 下から、つめたい 真水が わいて いる。" },
    bmoor: { t: "つないだ 小舟", b: "ロープで つないだ 小舟が、ゆらゆら ゆれて いる。だれも のって いないのに……。" },
    bmouth: { t: "海への 出口", b: "くらい 水の むこうは、ほんとうの 海。<br>ざぶん……と、ときどき 大きな 波が くる。" },
    chest: { t: "船の 道具ばこ", b: "ふたは さびついて、びくとも しない。<br>すきまから、つめたい しおの 風が ふいて くる。" },
  });
  function build2(K) {
    const { THREE, S, root, put, M, RB, SPH, CYL, CONE, BOX, G, obB: obB0, obC: obC0, mk, tex, noiseTex, rr, TAU, setSeed } = K;
    const ticks = [], occ = [], CANDS = []; setSeed(91);
    const OBL = [], OCL = [], obB = (a, b, c, d) => { obB0(a, b, c, d); OBL.push([a, b, c, d]); }, obC = (x, z, r) => { obC0(x, z, r); OCL.push([x, z, r]); };
    const glow = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.35, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
    const spr = (x, y, z, sz, col, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x, y, z); s.scale.set(sz, sz, 1); S.add(s); return s; };
    const emi = (col, e, k) => M(col, { k: "yb" + k, p: { map: null, emissive: new THREE.Color(e), emissiveIntensity: .95 } });
    const live = (geo, m, x, y, z, par) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = false; (par || S).add(o); return o; };
    const Y0 = .5, WH2 = 2.7;
    B1S.drained = false;
    /* ---- ざいりょう ---- */
    const BRICK = M("#ffffff", { k: "ybbrick", p: { map: noiseTex("#6e6a84", (g, Z) => { for (let y = 0, r = 0; y < Z; y += 20, r++) for (let x = (r % 2) * 18; x < Z + 36; x += 36) { g.fillStyle = ["#7a7690", "#686480", "#74708a", "#625e78"][Math.floor(rr(0, 4))]; g.beginPath(); g.roundRect(x - 17, y + 1, 34, 18, 4); g.fill(); }
      for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(90,160,150," + rr(.12, .35) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(Z * .55, Z), rr(3, 10), rr(2, 6), 0, 0, TAU); g.fill(); } }, 128), roughness: .95 }, uvs: .5 });
    const ROCKW = M("#ffffff", { k: "ybrockw", p: { map: noiseTex("#4a5260", (g, Z) => { for (let i = 0; i < 40; i++) { g.fillStyle = ["#525a68", "#444c5a", "#5a6270", "#3e4654"][i % 4]; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(10, 30), rr(8, 22), rr(0, 3), 0, TAU); g.fill(); }
      for (let i = 0; i < 50; i++) { g.fillStyle = "rgba(110,200,170," + rr(.1, .3) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(Z * .5, Z), rr(2, 8), rr(2, 5), 0, 0, TAU); g.fill(); } }, 128), roughness: 1 }, uvs: .45 });
    const STONEF = M("#ffffff", { k: "ybstonef", p: { map: noiseTex("#5e6670", (g, Z) => { for (let i = 0; i < 26; i++) { g.fillStyle = ["#66707a", "#58606a", "#6c7480", "#525a64"][i % 4]; g.beginPath(); g.roundRect(rr(-10, Z), rr(-10, Z), rr(40, 70), rr(36, 60), 10); g.fill(); }
      for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(120,200,190," + rr(.08, .25) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(2, 9), rr(2, 5), 0, 0, TAU); g.fill(); } }, 256), roughness: .9 }, uvs: .22 });
    const CAVEF = M("#ffffff", { k: "ybcavef", p: { map: noiseTex("#3e4a52", (g, Z) => { for (let i = 0; i < 60; i++) { g.fillStyle = ["#46525a", "#38444c", "#4e5a62"][i % 3]; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(8, 26), rr(6, 18), rr(0, 3), 0, TAU); g.fill(); }
      for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(90,210,190," + rr(.1, .3) + ")"; g.beginPath(); g.arc(rr(0, Z), rr(0, Z), rr(1, 3), 0, TAU); g.fill(); } }, 256), roughness: 1 }, uvs: .25 });
    const PLANK = M("#ffffff", { k: "ybplank", p: { map: noiseTex("#6a4a36", (g, Z) => { for (let y = 0; y < Z; y += 21) { g.fillStyle = ["#70503a", "#644632", "#765640", "#5e402e"][Math.floor(rr(0, 4))]; g.fillRect(0, y, Z, 19); g.fillStyle = "rgba(30,15,8,.5)"; g.fillRect(0, y + 19, Z, 2); } }, 256), roughness: .85 }, uvs: .3 });
    const BOTTLES = M("#ffffff", { k: "ybbottles", p: { map: noiseTex("#2a1c14", (g, Z) => { for (let y = 0; y < Z; y += 16) { g.fillStyle = "#4a3426"; g.fillRect(0, y + 14, Z, 2); for (let x = 0; x < Z; x += 16) { g.fillStyle = ["#2f5a3a", "#3a2a50", "#5a2a2a", "#2a4a3a", "#203a30"][Math.floor(rr(0, 5))]; g.beginPath(); g.arc(x + 8, y + 7, 6, 0, TAU); g.fill(); g.fillStyle = "rgba(220,240,220,.35)"; g.beginPath(); g.arc(x + 6, y + 5, 2, 0, TAU); g.fill(); } } }, 128), roughness: .5 }, uvs: .5 });
    const WOODK = M("#5a3a28"), WOODL = M("#8e6444"), TRIM = M("#9a94a8"), IRON = M("#4a4658"), GOLD = M("#d8a84a", { k: "ysgold", p: { map: null, roughness: .35, metalness: .3 } }), DARKV = M("#0e0c18", { k: "ybdark", p: { map: null, roughness: 1 } }),
      STONE = M("#8a8698"), CANDLE = emi("#fff4d8", "#ffcc70", "can"), WATERG = emi("#6ab8d8", "#2a7aa8", "wat"), TAMA = emi("#e8fbff", "#7ad8ff", "tama"), UKI = emi("#a8e8d8", "#2a8a7a", "uki"),
      SACK = M("#c8b088"), JAR = M("#a8643a", { k: "ybjar", p: { map: null, roughness: .55 } }), FISH = M("#b09878"), NORI = M("#2f4a3a", { k: "ybnori", p: { map: null, side: THREE.DoubleSide, roughness: .8 } }),
      ROPE = M("#c8a870"), PAPER = M("#efe4c8", { k: "ybpaper", p: { map: null, roughness: .9 } }),
      WATER = new THREE.MeshBasicMaterial({ color: "#4aa8d0", transparent: true, opacity: .55, depthWrite: false });
    const NETM = M("#ffffff", { k: "ybnet", p: { map: (() => { const [c, g] = mk(128, 128); g.strokeStyle = "#8a8466"; g.lineWidth = 3; for (let i = -128; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); } return tex(c); })(), transparent: false, alphaTest: .5, side: THREE.DoubleSide, roughness: .9 } });
    const CHART = M("#ffffff", { k: "ybchart", p: { map: (() => { const [c, g] = mk(256, 192); g.fillStyle = "#e8d8b0"; g.fillRect(0, 0, 256, 192); g.fillStyle = "rgba(150,110,60,.25)"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rr(0, 256), rr(0, 192), rr(4, 20), 0, TAU); g.fill(); }
      g.strokeStyle = "#6a5030"; g.lineWidth = 3; g.beginPath(); g.moveTo(10, 60); g.bezierCurveTo(60, 30, 90, 90, 140, 50); g.bezierCurveTo(180, 20, 210, 60, 246, 40); g.stroke(); g.fillStyle = "#c8b080"; g.beginPath(); g.moveTo(10, 60); g.bezierCurveTo(60, 30, 90, 90, 140, 50); g.bezierCurveTo(180, 20, 210, 60, 246, 40); g.lineTo(246, 0); g.lineTo(10, 0); g.fill();
      g.strokeStyle = "#3a6a9a"; g.lineWidth = 2; for (let r = 6; r < 34; r += 6) { g.beginPath(); g.arc(150, 125, r, r * .3, r * .3 + 5.4); g.stroke(); } g.fillStyle = "#a83a2a"; g.font = "bold 22px sans-serif"; g.fillText("×", 141, 133);
      g.strokeStyle = "#6a5030"; g.lineWidth = 2; g.beginPath(); g.arc(50, 140, 22, 0, TAU); g.stroke(); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; g.beginPath(); g.moveTo(50, 140); g.lineTo(50 + Math.cos(a) * (k % 2 ? 14 : 28), 140 + Math.sin(a) * (k % 2 ? 14 : 28)); g.stroke(); } return tex(c); })(), roughness: .9 } });
    /* ---- ゆか（へやの かたちの まま。ふなつきばは 水の ところを ぬく） ---- */
    put(BOX(200, .2, 200), DARKV, 0, Y0 - .45, -14, { cast: false, ground: true });
    const floorR = (x0, x1, z0, z1, m) => put(BOX(x1 - x0, .3, z1 - z0), m, (x0 + x1) / 2, Y0 - .15, (z0 + z1) / 2, { cast: false, ground: true });
    const FM = { kai: STONEF, rouka: STONEF, shoku: PLANK, wine: STONEF, ido: CAVEF, dougu: PLANK };
    for (const [k, r] of B1R) if (FM[k]) floorR(r[0], r[1], r[2], r[3], FM[k]);
    [[-12, 12, -21, -18], [-12, -5, -34, -21], [5, 12, -34, -21], [-5, -3, -34, -31], [3, 5, -34, -31]].forEach(r => floorR(r[0], r[1], r[2], r[3], PLANK));
    /* ---- かべ：へやの かたちから じどうで つくる（四角で ない へやでも かべが あう） ---- */
    const DOORS = [["v", 10, -3, 1], ["h", -3, 0, 3], ["v", -8, -3, 1], ["h", -12, -21, -18], ["v", -12, -27, -24], ["v", 12, -23, -20], ["h", -8, 18, 21]];
    const isDoor = (o, c, m) => DOORS.some(d => d[0] === o && d[1] === c && m > d[2] && m < d[3]);
    const seg = (horiz, c, a0, a1, mat) => { for (let a = a0; a < a1 - .01; a += 4) { const b = Math.min(a1, a + 4), L = b - a, m = (a + b) / 2;
        const P = (geo, mt, y) => horiz ? put(geo, mt, m, y, c) : put(geo, mt, c, y, m); const D = (w, h, t) => horiz ? BOX(w, h, t) : BOX(t, h, w);
        P(D(L, WH2, WT), mat, Y0 + WH2 / 2); if (mat !== ROCKW) { P(D(L + .02, .16, WT + .14), TRIM, Y0 + WH2 + .02); P(D(L, .3, WT + .08), IRON, Y0 + .15); }
        const bx = horiz ? [a, b, c - WT / 2, c + WT / 2] : [c - WT / 2, c + WT / 2, a, b]; obB(...bx); occ.push(bx); }
      [a0, a1].forEach(e => horiz ? put(BOX(WT + .08, WH2 + .04, WT + .08), mat === ROCKW ? ROCKW : IRON, e, Y0 + WH2 / 2, c) : put(BOX(WT + .08, WH2 + .04, WT + .08), mat === ROCKW ? ROCKW : IRON, c, Y0 + WH2 / 2, e)); };
    const wallMat = (a, b) => (a === "ido" || (!a && b === "ido")) && (b === "ido" || !b) ? ROCKW : BRICK;
    for (let c = -26; c <= 24; c++) { let st = null, cm = null; for (let z = -34; z <= 4; z++) { let w = null;
        if (z < 4) { const a = room2(c - .5, z + .5), b = room2(c + .5, z + .5); if ((a || b) && a !== b && !isDoor("v", c, z + .5)) w = wallMat(a, b); }
        if (w !== cm) { if (cm) seg(false, c, st, z, cm); st = z; cm = w; } } }
    for (let c = -34; c <= 4; c++) { let st = null, cm = null; for (let x = -26; x <= 24; x++) { let w = null;
        if (x < 24) { const a = room2(x + .5, c - .5), b = room2(x + .5, c + .5); if ((a || b) && a !== b && !isDoor("h", c, x + .5)) w = wallMat(a, b); }
        if (w !== cm) { if (cm) seg(true, c, st, x, cm); st = x; cm = w; } } }
    DOORS.forEach(([o, c, a, b]) => { const m = (a + b) / 2, L = b - a, top = 2.2, h = WH2 - top; const P = (geo, mat, y, along) => o === "h" ? put(geo, mat, along, y, c) : put(geo, mat, c, y, along);
      P(o === "h" ? BOX(L, h, WT) : BOX(WT, h, L), BRICK, Y0 + top + h / 2, m); P(o === "h" ? BOX(L + .4, .22, WT + .16) : BOX(WT + .16, .22, L + .4), TRIM, Y0 + top, m);
      [a, b].forEach(e => P(o === "h" ? BOX(.24, top, WT + .16) : BOX(WT + .16, top, .24), TRIM, Y0 + top / 2, e)); });
    const sconce = (x, z, ox, oz) => { put(BOX(.14, .3, .14), IRON, x, Y0 + 1.8, z); put(CYL(.03, .03, .16, 6), CANDLE, x + ox * .12, Y0 + 2.02, z + oz * .12, { cast: false }); CANDS.push(spr(x + ox * .2, Y0 + 2.15, z + oz * .2, 1.3, "#ffd08a", .45)); };
    const lampPost = (x, z) => { put(CYL(.08, .1, 2.2, 8), WOODK, x, Y0 + 1.1, z); put(RB(.34, .42, .34, .05), IRON, x, Y0 + 2.3, z); put(CYL(.05, .05, .2, 6), CANDLE, x, Y0 + 2.3, z, { cast: false }); CANDS.push(spr(x, Y0 + 2.3, z, 1.8, "#ffd08a", .5)); obC(x, z, .2); };
    const crate = (x, z, s = 1, ry = 0) => put(RB(s, s, s, .05), WOODL, x, Y0 + s / 2, z, { r: [0, ry, 0] });
    /* ---- かいだんの した（ついた ところ） ---- */
    for (let i = 0; i < 9; i++) { const zz = .6 + i * .38; put(BOX(4, .3 * (i + 1), .38), STONE, 16, Y0 + .15 * (i + 1), zz); }
    obB(14, 18, .4, 4); [13.8, 18.2].forEach(x => put(BOX(.16, 1, 3.6), IRON, x, Y0 + 1.5, 2.2, { r: [Math.atan2(2.7, 3.4), 0, 0] }));
    crate(20.6, 2.6); crate(21.4, 1.5, .8, .3); crate(20.7, 2.5, .7, .5); put(RB(.7, .7, .7, .05), WOODL, 20.6, Y0 + 1.35, 2.6, { r: [0, .4, 0] }); obB(19.9, 22, .9, 3.4);
    crate(11.2, 2.8, .9, .2); crate(12.2, 3, .8); obB(10.6, 12.7, 2.2, 3.6);
    put(G("chain", () => new THREE.TorusGeometry(.5, .05, 6, 16)), IRON, 13, Y0 + .05, -5, { r: [Math.PI / 2, 0, 0] });
    sconce(10 + WT / 2, -5, 1, 0); sconce(22 - WT / 2, -2, -1, 0);
    /* ---- ほそい ろうか：つるした ランタン（ゆれる） ---- */
    const lamps = []; [-4.5, 1, 6.5].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, Y0 + WH2, -1); S.add(g); live(CYL(.015, .015, .5, 4), IRON, 0, -.25, 0, g); live(RB(.3, .4, .3, .05), IRON, 0, -.65, 0, g); live(CYL(.05, .05, .18, 6), CANDLE, 0, -.65, 0, g);
      const s = spr(x, Y0 + WH2 - .65, -1, 2.0, "#ffd08a", .5); lamps.push({ g, s, ph: i * 1.7 }); });
    ticks.push(t => lamps.forEach(l => { const a = Math.sin(t * 1.1 + l.ph) * .16; l.g.rotation.z = a; l.s.position.x = l.g.position.x + Math.sin(a) * .65; l.s.material.opacity = .42 + .08 * Math.sin(t * 7 + l.ph); }));
    [[-7.2, -2.6], [8.8, .5]].forEach(([x, z]) => put(CYL(.05, .05, 2.4, 6), IRON, x, Y0 + 1.3, z));   // かべの パイプ
    put(CYL(.6, .6, .02, 16), WATERG, 3, Y0 + .02, .2, { cast: false, s: [1, 1, .6] });   // みずたまり
    /* ---- ワインぐら：たなの めいろ ---- */
    const shelf = (x0, x1, z0, z1) => { put(BOX(x1 - x0, 1.9, z1 - z0), BOTTLES, (x0 + x1) / 2, Y0 + .95, (z0 + z1) / 2); put(BOX(x1 - x0 + .1, .08, z1 - z0 + .1), WOODK, (x0 + x1) / 2, Y0 + 1.94, (z0 + z1) / 2); obB(x0, x1, z0, z1); };
    /* 12/22 かべぎわの たる 2つは、たなとの すきまが 40cmで 中へ 入れず、かくれ場所に なって いなかった → たなを 1.3m 北へ（うらを 通りぬけられる） */ shelf(-21, -11, -.3, .5); shelf(-20.5, -11.5, -4.6, -3.8); shelf(-20.5, -11.5, -8.6, -7.8);   // 12/19 たなは どれも りょうはしを あける（ぐるりと まわって にげられる。おいかけっこの マップの セオリー：いきどまりを つくらない）
    const bigTaru = (x, z, rz) => { put(CYL(.9, .8, 1.9, 16), WOODL, x, Y0 + .95, z); [.3, 1.6].forEach(h => put(CYL(.92, .92, .08, 16), IRON, x, Y0 + h, z)); obC(x, z, .9); };
    bigTaru(-13, 3.1); bigTaru(-19, 3.1);
    // 12/21 配置の 基準（基準の 面積 1,207㎡：紫 15・かくれる ところ 12・島 17・置き物 121〜181㎡）。ぐるりと まわれる おおだると 石を たした
    bigTaru(10.4, -21.6); bigTaru(-10.2, -21.6); bigTaru(16, -4.2); bigTaru(13.6, -20.2);
    [[-23.2, -10.6], [-23.2, -9.2]].forEach(([x, z]) => { put(CYL(.55, .55, 1.3, 14), WOODL, x + .3, Y0 + .6, z, { r: [0, 0, Math.PI / 2] }); put(BOX(1.4, .3, .9), WOODK, x + .3, Y0 + .15, z); }); obB(-24, -22.4, -11.4, -8.5);
    sconce(-24 + WT / 2, -6.2, 1, 0); sconce(-8 - WT / 2, 3, -1, 0); sconce(-16, -12 + WT / 2, 0, 1);
    const blue = spr(-20.1, Y0 + 1.6, -4.2, .7, "#6ad8ff", .5); ticks.push(t => { blue.material.opacity = .3 + .2 * Math.sin(t * 1.3); });
    /* ---- しょくりょうこ：つけもの・かめ・ほした さかな ---- */
    for (let i = 0; i < 4; i++) { const x = .2 + i * 1.1, z = -12.3; put(CYL(.42, .38, .8, 12), WOODL, x, Y0 + .4, z); put(CYL(.44, .44, .06, 12), IRON, x, Y0 + .62, z); put(CYL(.36, .36, .06, 12), WOODK, x, Y0 + .82, z); put(SPH(.17, 8, 6), STONE, x, Y0 + .95, z, { s: [1, .7, 1] }); }
    obB(-.3, 4.4, -13, -11.8);
    [[5.3, -11.8, .7], [5.3, -10.8, .55], [5.4, -9.9, .6]].forEach(([x, z, h]) => { put(CYL(.28, .22, h, 10), JAR, x, Y0 + h / 2, z); put(CYL(.18, .28, .12, 10), JAR, x, Y0 + h + .06, z); }); obB(4.9, 6, -12.3, -9.5);
    put(CYL(.6, .45, 1.3, 14), JAR, -2.9, Y0 + .65, -11.9); put(CYL(.42, .6, .18, 14), JAR, -2.9, Y0 + 1.35, -11.9); obC(-2.9, -11.9, .7);   // 大きな かめ（かくれる）
    [[5.2, -4.2], [4.7, -4.8], [5.3, -5.4]].forEach(([x, z]) => put(SPH(.4, 10, 8), SACK, x, Y0 + .32, z, { s: [1, .8, 1.1] })); obB(4.2, 6, -6, -3.6);
    put(RB(2.4, .8, 1.4, .05), WOODK, 1, Y0 + .4, -8); obB(-.2, 2.2, -8.7, -7.3); put(CYL(.05, .05, .5, 6), IRON, 1.4, Y0 + 1.05, -8); put(BOX(.9, .04, .06), IRON, 1.4, Y0 + 1.3, -8); [.95, 1.85].forEach(x => put(CYL(.2, .2, .03, 10), GOLD, x, Y0 + 1.08, -8));
    put(BOX(9, .12, .12), WOODK, 1, Y0 + 2.55, -6.2);
    for (let i = 0; i < 9; i++) { const x = -3 + i * 1; put(CYL(.01, .01, .3, 3), ROPE, x, Y0 + 2.38, -6.2); put(SPH(.16, 8, 6), FISH, x, Y0 + 2.05, -6.2, { s: [.5, 1.6, .25], r: [0, rr(-.4, .4), 0] }); }
    for (let i = 0; i < 5; i++) put(BOX(.25, .9, .02), NORI, -2.5 + i * 1.8 + .5, Y0 + 2, -5.6, { r: [0, rr(-.3, .3), rr(-.08, .08)] });
    { const lp = new THREE.Group(); lp.position.set(1, Y0 + WH2, -9.6); S.add(lp); live(CYL(.015, .015, .5, 4), IRON, 0, -.25, 0, lp); live(RB(.3, .4, .3, .05), IRON, 0, -.65, 0, lp); live(CYL(.05, .05, .18, 6), CANDLE, 0, -.65, 0, lp); CANDS.push(spr(1, Y0 + WH2 - .65, -9.6, 2, "#ffd08a", .45)); }
    /* ---- どうぐの へや：ふるい 書きつけ・海図・あみと うき玉・こわれた 小舟 ---- */
    put(RB(1.4, .8, .9, .05), WOODK, 12.9, Y0 + .4, -14); obB(12, 13.6, -14.8, -13.2);
    put(BOX(.5, .06, .7), PAPER, 13, Y0 + .83, -14.2, { r: [0, 0, .08] }); put(BOX(.5, .06, .7), PAPER, 13, Y0 + .83, -13.6, { r: [0, 0, -.08] }); put(CYL(.03, .03, .18, 6), CANDLE, 12.6, Y0 + .9, -14.6, { cast: false }); CANDS.push(spr(12.6, Y0 + 1.05, -14.6, 1.2, "#ffd08a", .45));
    put(new THREE.PlaneGeometry(2.2, 1.6), CHART, 12 + WT / 2 + .02, Y0 + 1.7, -14, { r: [0, Math.PI / 2, 0], own: true, cast: false });
    put(RB(1.1, .9, 5, .05), WOODK, 23.3, Y0 + .45, -17); obB(22.7, 24, -19.5, -14.5);
    [[23.3, -18.6], [23.2, -16.2]].forEach(([x, z]) => put(G("coil", () => new THREE.TorusGeometry(.32, .1, 6, 14)), ROPE, x, Y0 + .98, z, { r: [Math.PI / 2, 0, 0] }));
    put(BOX(.08, .5, .2), IRON, 23.2, Y0 + 1, -15.2); put(BOX(.1, .06, .9), WOODL, 23.3, Y0 + .93, -15.4);
    [[-11.4, .5], [-10.8, -.4]].forEach(([z, a]) => put(BOX(.08, 2.6, .2), WOODL, 24 - WT / 2 - .06, Y0 + 1.4, z, { r: [a * .3, 0, 0] }));   // かいの ぼう
    put(new THREE.PlaneGeometry(5, 2.2), NETM, 19, Y0 + 1.4, -24 + WT / 2 + .05, { own: true, cast: false });
    [[17.4, 1.9], [18.6, 1.3], [20, 2], [21, 1.1], [19.4, .8]].forEach(([x, y]) => (put(SPH(.22, 12, 8), UKI, x, Y0 + y, -24 + WT / 2 + .25)));
    const ug = spr(19.4, Y0 + .8, -23.5, 1, "#8affe0", .4); ticks.push(t => { ug.material.opacity = .25 + .15 * Math.sin(t * 1.5); });
    const HULL = G("hull2", () => new THREE.SphereGeometry(1, 18, 10, 0, TAU, Math.PI / 2, Math.PI / 2)), HULLM = M("#8a7258", { k: "hull3", p: { side: THREE.DoubleSide } });
    put(HULL, HULLM, 17, Y0 + .05, -21.8, { s: [1.2, .9, 2.4], r: [Math.PI, 0, 0] }); put(CYL(.3, .3, .02, 10), DARKV, 17.2, Y0 + .96, -21.4, { cast: false }); obC(17, -21.8, 1.2);   // こわれた 小舟（さかさま・かくれる）
    { const x = 14.4, z = -23.2; put(RB(1.2, .65, .75, .08), M("#7a5238"), x, Y0 + .33, z); put(RB(1.24, .1, .79, .04), GOLD, x, Y0 + .6, z); obB(x - .7, x + .7, z - .5, z + .5); }
    sconce(12 + WT / 2, -10, 1, 0); sconce(24 - WT / 2, -21, -1, 0);
    { put(RB(2.2, .1, 1.6, .03), WOODL, 17.8, Y0 + .9, -14.3); [[-1, -.7], [1, -.7], [-1, .7], [1, .7]].forEach(([dx, dz]) => put(BOX(.12, .9, .12), WOODK, 17.8 + dx, Y0 + .45, -14.3 + dz)); put(BOX(.5, .3, .3), IRON, 17.4, Y0 + 1.1, -14.4); put(G("coil", () => new THREE.TorusGeometry(.32, .1, 6, 14)), ROPE, 18.4, Y0 + 1, -14.1, { r: [Math.PI / 2, 0, 0] }); obB(16.7, 18.9, -15.1, -13.5); }   // 12/19 さぎょうだい（ぐるりと まわれる 島。下に かくれる）
    /* ---- いどの そこ：どうくつ・上から 光・ほこら・しおひる たま ---- */
    { const x = -19, z = -21.5; put(CYL(1.4, 1.5, .25, 22), STONE, x, Y0 + .12, z); put(CYL(1.2, 1.2, .04, 22), WATERG, x, Y0 + .26, z, { cast: false });
      const beam = live(new THREE.CylinderGeometry(1.1, 1.5, 6, 18, 1, true), new THREE.MeshBasicMaterial({ color: "#9ad8ff", transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide }), x, Y0 + 3, z);
      ticks.push(t => { beam.material.opacity = .09 + .05 * Math.sin(t * .7); }); obC(x, z, 1.5); }
    [[-25.2, -13.2, .9], [-13, -13, .8], [-25, -21, 1.1], [-13, -17.5, .7], [-23.6, -29.2, .8], [-14, -29, 1], [-21, -17.6, 1.3], [-17, -24.8, 1.3], [-24.9, -18.6, .8]].forEach(([x, z, r]) => { put(SPH(r, 10, 8), STONE, x, Y0 + r * .3, z, { s: [1, .75, 1], r: [0, rr(0, 3), 0] }); obC(x, z, r * .9); });
    const moss = []; for (let i = 0; i < 9; i++) moss.push(spr(rr(-25.5, -12.5), Y0 + rr(.2, 1.8), rr(-29.5, -12.5), .35, "#7affd0", .4)); ticks.push(t => moss.forEach((s, i) => { s.material.opacity = .2 + .2 * Math.sin(t * .8 + i); }));
    const HOKORA = [-19, -33.3]; { const [x, z] = HOKORA; put(RB(2.4, 1.0, 1.2, .08), STONE, x, Y0 + .5, z); put(RB(1.6, 1.4, .9, .1), M("#7a7690"), x, Y0 + 1.6, z - .1); put(CONE(1.2, .6, 4), M("#5a5670"), x, Y0 + 2.6, z - .1, { r: [0, Math.PI / 4, 0] }); obB(x - 1.3, x + 1.3, z - .7, -34);
      put(CYL(.9, .9, .03, 18), WATERG, x, Y0 + .02, z + 1.4, { cast: false, s: [1, 1, .55] }); }
    const tamaG = new THREE.Group(); tamaG.position.set(HOKORA[0], Y0 + 1.35, HOKORA[1] + .55); S.add(tamaG); live(G("tama2", () => new THREE.SphereGeometry(.2, 18, 12)), TAMA, 0, 0, 0, tamaG); live(CYL(.16, .2, .1, 12), GOLD, 0, -.22, 0, tamaG);
    const tg = spr(HOKORA[0], Y0 + 1.35, HOKORA[1] + .6, 1.6, "#8ae8ff", .55);
    ticks.push(t => { tamaG.position.y = Y0 + 1.35 + Math.sin(t * 1.4) * .05; tg.material.opacity = tamaG.visible ? .4 + .18 * Math.sin(t * 1.2) : 0; });
    const KG = G("kelp", () => { const g = new THREE.PlaneGeometry(.34, 1, 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + .5; p.setX(i, p.getX(i) * (1 - y * .55) + Math.sin(y * 7) * .09); p.setY(i, y); } g.computeVertexNormals(); return g; }),
      KM = M("#3f7a5e", { k: "kelpd2", p: { map: null, side: THREE.DoubleSide, roughness: .7 } });
    const kelps = []; const bush = (x, z, n = 5, ob = true) => { for (let i = 0; i < n; i++) { const h = rr(1.4, 2.6), k = live(KG, KM, x + rr(-.4, .4), Y0, z + rr(-.3, .3)); k.scale.y = h; k.rotation.y = rr(0, 3); kelps.push({ k, ph: rr(0, 6) }); } if (ob) obC(x, z, .5); };
    bush(-25.2, -26.4); bush(-12.8, -19.6, 3); bush(-16.6, -12.8, 3);
    ticks.push(t => kelps.forEach(o => { o.k.rotation.z = Math.sin(t * .9 + o.ph) * .12; o.k.rotation.x = Math.cos(t * .7 + o.ph) * .08; }));
    /* ---- ふなつきば：いけ・しずんだ かいだん・つないだ 小舟・海への 出口 ---- */
    const [p0, p1, q0, q1] = B1W[0];
    for (let i = 0; i < 8; i++) put(BOX(3, .3, .9), STONE, 0, Y0 - .3 * (i + 1) - .15 + .3, q1 - .45 - i * .9);
    put(BOX(3, .3, 2), STONE, 0, Y0 - 2.55, q1 - 8.2);
    put(BOX(p1 - p0, .2, q1 - q0), DARKV, 0, Y0 - 2.75, (q0 + q1) / 2, { cast: false }); put(BOX(6, .2, 3), DARKV, 0, Y0 - 2.75, -32.5, { cast: false });
    [[p0, q0, q1], [p1, q0, q1]].forEach(([x, a, b]) => put(BOX(.14, 2.7, b - a), IRON, x, Y0 - 1.35, (a + b) / 2, { cast: false })); put(BOX(p1 - p0, 2.7, .14), IRON, 0, Y0 - 1.35, q1, { cast: false });
    [[-3, -34, -31], [3, -34, -31]].forEach(([x, a, b]) => put(BOX(.14, 2.7, b - a), IRON, x, Y0 - 1.35, (a + b) / 2, { cast: false })); [[-5, -3], [3, 5]].forEach(([a, b]) => put(BOX(b - a, 2.7, .14), IRON, (a + b) / 2, Y0 - 1.35, q0, { cast: false }));
    const pool = live(BOX(p1 - p0, .08, q1 - q0), WATER, 0, Y0 - .25, (q0 + q1) / 2); pool.renderOrder = 1; const chan = live(BOX(6, .08, 3), WATER, 0, Y0 - .25, -32.5); chan.renderOrder = 1;
    const pg = spr(0, Y0 - .1, (q0 + q1) / 2, 9, "#4ac8ff", .25); let drain = 0, drained = false;
    // 海への 出口（北の かべの アーチ）
    put(BOX(5.4, 2.3, .1), DARKV, 0, Y0 + .6, -34 + WT / 2 + .06, { cast: false }); put(G("arch", () => new THREE.TorusGeometry(2.8, .2, 6, 16, Math.PI)), STONE, 0, Y0 + 1.6, -34 + WT / 2 + .1, { s: [1, .45, 1] });
    [-2.8, 2.8].forEach(x => put(BOX(.4, 1.8, .4), STONE, x, Y0 + .7, -34 + WT / 2 + .1));
    const sea = spr(0, Y0, -33.4, 5, "#3a8ad0", .3); ticks.push(t => { sea.material.opacity = .18 + .14 * Math.max(0, Math.sin(t * .6)); });
    // くい と ロープ・つないだ 小舟（水と いっしょに 上下する）
    [[-5.3, -21.6], [5.3, -21.6], [-5.3, -27], [5.3, -27], [-5.3, -30.6], [5.3, -30.6]].forEach(([x, z]) => { put(CYL(.2, .24, 1.1, 8), WOODK, x, Y0 + .55, z); put(G("ring", () => new THREE.TorusGeometry(.24, .05, 6, 12)), ROPE, x, Y0 + .9, z, { r: [Math.PI / 2, 0, 0] }); obC(x, z, .3); });
    const boat = new THREE.Group(); boat.position.set(3.4, Y0 - .2, -26.4); S.add(boat); { const h = new THREE.Mesh(HULL, M("#7a6650", { k: "hull4", p: { side: THREE.DoubleSide } })); h.scale.set(.75, .45, 1.7); boat.add(h); const sb = new THREE.Mesh(BOX(1.2, .06, .3), WOODL); sb.position.y = -.12; boat.add(sb); }
    ticks.push((t, dt) => { if (drained && drain < 1) drain = Math.min(1, drain + dt * .35); if (drained && drain >= .9) B1S.drained = true; const wy = Y0 - .25 - drain * 2.25 + Math.sin(t * .8) * .03; pool.position.y = chan.position.y = wy;
      pg.material.opacity = (.2 + .07 * Math.sin(t * .9)) * (1 - drain * .7); boat.position.y = wy + .1 + Math.sin(t * 1.1) * .04; boat.rotation.z = Math.sin(t * .9) * .06; boat.rotation.x = Math.sin(t * .7) * .03; });
    lampPost(-10.6, -19.4); lampPost(10.6, -19.4); lampPost(-6.4, -32.8); lampPost(6.4, -32.8);
    crate(-10.6, -32.4, 1); crate(-11.2, -31.2, .8, .4); crate(-10.6, -32.4 + .1, .7, .3); put(RB(.7, .7, .7, .05), WOODL, -10.6, Y0 + 1.35, -32.4, { r: [0, .5, 0] }); obB(-12, -9.9, -33.2, -30.6);   // 木ばこ（かくれる）
    put(SPH(1, 12, 8), M("#6a6a52", { k: "ybnetpile", p: { map: null, roughness: 1 } }), 10.6, Y0 + .2, -32.6, { s: [1.1, .6, .9] }); [[10, -32], [11.1, -33.1], [10.9, -31.9]].forEach(([x, z]) => put(SPH(.2, 10, 8), UKI, x, Y0 + .65, z)); obC(10.6, -32.6, 1);   // あみの やま（かくれる）
    put(G("anc2", () => new THREE.TorusGeometry(.7, .1, 8, 18, Math.PI)), IRON, 10.6, Y0 + .5, -24.6, { r: [0, 0, Math.PI + .3] }); put(BOX(.14, 1.4, .14), IRON, 10.6, Y0 + .9, -24.6); obC(10.6, -24.6, .7);
    [-28.2, -29.6].forEach(z => put(CYL(.06, .06, 2, 6), WOODK, -11.3, Y0 + 1, z)); put(new THREE.PlaneGeometry(1.4, 1.6), NETM, -11.3, Y0 + 1.2, -28.9, { r: [0, Math.PI / 2, 0], own: true, cast: false }); obB(-12, -10.8, -29.9, -27.9);   // あみを ほす わく
    /* ---- あわ ---- */
    const bub = []; for (let i = 0; i < 10; i++) bub.push({ s: spr(0, 0, 0, .22, "#cfe8ff", .6), x: rr(-24, 10), z: rr(-33, -12), t: rr(0, 6), v: rr(.4, .8) });
    ticks.push((t, dt) => bub.forEach(b => { b.t += dt * b.v; const u = b.t % 6 / 6; b.s.position.set(b.x + Math.sin(b.t * 2) * .15, Y0 + .3 + u * 3, b.z); b.s.material.opacity = .5 * Math.min(1, u * 6) * (1 - u); }));
    /* ==== しくみ（第1層と おなじ core） ==== */
    const C = core(K, { Y0, room: room2, ROOMS: B1, OBL, OCL, CANDS, CANDLE, ticks, door: [16, -1], dripMin: 2, dripMax: 6, doors: DOORS, goal: () => C.G3.key && !fromBelow ? (drained ? [0, -25] : [0, -20.4]) : null, flee: () => C.G3.key || drained, get lostMsg() { return drained ? "水は ひいた まま だよ。" : "しおひる たまは、ほこらに もどって しまった。" + cR("あかい クラゲ") + "も もどって きた。"; },   // 12/22 水を ひかせた あとは 3m さきの かいだんを おりる だけで、かわる 意味が ない → たまを とった とき（ほこら→ふなつきばの 帰り道が マミズクラゲ）
      // むらさき 13・あか 8（第1層の ものさし：むらさき 12・あか 7 ＝ そうとう むずかしい）
      paths: [[[[11.2, -6.8], [21, -6.8], [21, -1.6], [11.2, -1.6]], 1.4, [0]],   // かいだんの した
        [[[-6.8, -1], [8.8, -1]], 1.4, [0, .5]],   // ろうか（いったり きたり）
        [[[-22.6, -2.1], [-9.4, -2.1]], 1.3, [.5]], [[[-22.6, -6.2], [-9.4, -6.2]], 1.5, [0]], [[[-19.4, -10.4], [-9.4, -10.4]], 1.4, [.5]],   // ワインぐら：たなの あいだ
        [[[-2.4, -10.6], [3.6, -10.6], [3.6, -4.8], [-2.4, -4.8]], 1.3, [0]],   // しょくりょうこ
        [[[14.6, -10], [21, -10], [21, -18.6], [14.6, -18.6]], 1.3, [0, .5]],   // どうぐの へや
        [[[-23.4, -15.6], [-15, -15.6], [-15, -27.4], [-23.4, -27.4]], 1.4, [0, .33, .66]],   // いどの そこ
        [[[-8, -19.6], [8, -19.6], [8, -32], [-8, -32]], 1.6, [0, .33, .66]]],   // ふなつきば：いけの まわり
      reds: [["wine", [-12, -10.4]], ["wine", [-22, -6.2]], ["shoku", [3, -6]], ["ido", [-15, -25]], ["minato", [-9, -28]], ["minato", [9, -28]], ["dougu", [20, -21]], ["dougu", [14.6, -13]]],
      help: { id: "yskHelpB1:", t: "ちかぐらの ひみつ", b: cB("ふなつきば") + "の かいだんが、海の 水に しずんで いる。<br>いちばん おくの " + cB("いどの そこ") + "に、水を ひかせる " + cY("しおひる たま") + "が ある らしい。<br>たまを もって ふなつきばへ いけば、水が ひく。<br>たまを とると " + cY("真水") + "が ひろがって、" + cR("あかい クラゲ") + "は マミズクラゲに かわるよ。" },
      hides: [["おおだるに かくれる", -11.4, 3, .9, -13, 3.1, -11.4, 3], ["おおだるに かくれる", -20.6, 3, .9, -19, 3.1, -20.6, 3], ["大きな かめに かくれる", -1.7, -10.9, .9, -2.9, -11.9, -1.7, -10.9], ["ねかせた たるの かげに かくれる", -21.6, -10, .9, -23.2, -9.9, -21.6, -10],
        ["こわれた 小舟に かくれる", 17, -19.9, 1.0, 17, -21.8, 17, -19.9], ["さぎょうだいの 下に かくれる", 17.8, -12.6, .8, 17.8, -14.3, 17.8, -12.5], ["海そうに かくれる", -24, -25.4, .9, -25.2, -26.4, -24, -25.4],
        ["木ばこの かげに かくれる", -9.2, -31.4, .9, -10.6, -32.2, -9.2, -31.4], ["あみの やまに かくれる", 9.2, -31.4, .9, 10.6, -32.6, 9.2, -31.4],
        ["おおだるに かくれる", 8.8, -21.6, .9, 10.4, -21.6, 8.7, -21.6], ["おおだるに かくれる", -8.6, -21.6, .9, -10.2, -21.6, -8.5, -21.6], ["おおだるに かくれる", 16, -5.8, .9, 16, -4.2, 16, -5.9]],   // 12/21 基準で 3つ ふやした
      onReset: () => { tamaG.visible = !drained; if (drained) G3.key = true; } });   // 水を ひかせた あとは、さわられても 水は もどらない
    const { G3, SND, page } = C;
    const fromBelow = K.at === "bdown";   // 第3層から のぼって きた ときは、水は ひいた まま
    if (fromBelow) { drained = true; drain = 1; B1S.drained = true; tamaG.visible = false; G3.key = true; C.vanish(); }
    const near = (x, z, r) => (a, b) => Math.hypot(a - x, b - z) < r, look = (k, act, test) => ({ key: "look:" + k, act, run: done => openLook(root, k, done), test });
    const trig = [
      { key: "bup", act: "かいだんを のぼる（第1層へ）", start: [16, -2.6], test: (x, z) => x > 13.4 && x < 18.6 && z > -1.8 && z < .6, run: () => K.go("bup") },
      look("bbox", "木ばこを 見る", near(19.6, 1.2, 1.4)), look("blamp", "ランタンを 見る", (x, z) => x > -6 && x < -3 && z > -3 && z < 1), look("bwine", "ワインの たなを 見る", (x, z) => x > -21.5 && x < -17 && z > -3.8 && z < -2.6),
      look("taru2", "大きな たるを 見る", (x, z) => z > 1.8 && x > -20 && x < -12), look("btsuke", "つけものの たるを 見る", near(1.8, -11.2, 1.3)), look("bhoshi", "ほした さかなを 見る", (x, z) => x > -3 && x < 5 && z > -7 && z < -5),
      look("bkame", "大きな かめを 見る", near(-1.9, -10.6, .9)), look("blog", "ふるい 書きつけを よむ", near(14.2, -14, 1.2)), look("bchart", "ふるい 海図を 見る", near(14.6, -12.4, 1)), look("buki", "うき玉を 見る", near(19.4, -22.6, 1.4)), look("bboat", "こわれた 小舟を 見る", near(17, -19.6, 1.2)),
      look("ido2", "上を 見あげる", near(-19, -19.3, 1.1)), look("hokora", "ほこらを 見る", (x, z) => G3.key && Math.hypot(x - HOKORA[0], z - HOKORA[1] - 1.6) < 1.3), look("bmoor", "小舟を 見る", near(5.9, -26.4, 1)), look("bmouth", "海への 出口を 見る", (x, z) => z < -32.6 && Math.abs(x) > 3 && Math.abs(x) < 5.4),
      look("chest", "道具ばこを 見る", near(14.4, -22.2, 1)),
      { key: "btama", act: "しおひる たまを とる", test: (x, z) => !G3.key && Math.hypot(x - HOKORA[0], z - HOKORA[1] - 1.6) < 1.3, run: done => { G3.key = true; tamaG.visible = false; SND.key(); C.dimOut(); C.tale("b1", "しおひる たまを みつけた！", "つめたくて、すきとおった たま。中で、しおが ひいて いく ように 光が ゆれて いる。<br>" + cB("ふなつきば") + "で かざせば、水が ひくかも しれない。<br>ほこらの したから わく " + cY("真水") + "が ゆかに ひろがって、" + cR("あかい クラゲ") + "たちは " + cB("マミズクラゲ") + "に かわって いく！ しつこく おいかけて くるよ。" + cP("むらさきの クラゲ") + "は そのままだよ。", ["ふなつきばへ いく"], () => done()); } },
      { key: "bdrain", act: "しおひる たまを かざす", get locked() { return !G3.key; }, lockMsg: "水の そこに、下へ つづく かいだんが しずんで いる。このままでは おりられない……。", test: (x, z) => !drained && x > -2.5 && x < 2.5 && z > -21 && z < -19.8,
        run: done => { drained = true; SND.drain(); page("水が ひいて いく……", "たまを かざすと、ごぼごぼ…と 水が 海へ ひいて いく。<br>水の そこから、" + cB("下へ つづく かいだん") + "が あらわれた。", ["かいだんへ"], () => done()); } },
      { key: "bdown", act: fromBelow ? "かいだんを おりて 第3層へ" : "かいだんを おりる", start: [0, -19.4], get locked() { return !drained || drain < .9; }, test: (x, z) => drained && Math.abs(x) < 1.6 && z < -23.5 && z > -31,
        run: done => { if (fromBelow) { K.go("bdown"); return; } const rec = C.record(2, "第2層"); C.clearGo("第2層 クリア！", "ぬれた かいだんは、もっと ふかい やみへ つづいて いる。下から、ひくい 波の 音が きこえる……", rec, "bdown"); } },
      ...C.trig];
    return C.wrap({ trig, occ, tick: (t, dt, mp, me) => { for (const f of ticks) f(t, dt, mp, me); } });
  }

  /* ==== 第3層「わだつみの みや」（2026-12-19 つくりなおし。せかいかんに あう ものを たくさん。マップは 四角で なくて いい）
     コンセプト：海の 神さま（わだつみ）の 宮殿。おごそかな 怖さ。石灯籠・祭壇・鈴・壁画・鏡・宝物の 蔵・玉座。むかしの 自然の へや（あつい いずみ・しんじゅの いずみ）は「宮殿の 庭」として のこす。
     ならび（ぐるりと 1しゅうは しない）：
       石段の ま（ついた ところ）→ 参道（石灯籠が ならぶ ながい みち）→ 拝殿（祭壇・鈴・いちばん おくに わだつみの もん）→ 東へ 玉座の ま
       参道の 西 → 壁画の ろうか → かがみの ま → 宮殿の 庭（真水の いずみ・あつい いずみ）。参道の 東 → 宝物の 蔵（行きどまり）
     めあて：大きな 貝の しんじゅを 3つ（庭・宝物の 蔵・玉座の ま）あつめて、もんの 3つの くぼみに はめる。3つ そろうと あかい クラゲは かえる。 ==== */
  const B2R = [["kai", [-4, 4, -6, 4]], ["sando", [-3, 3, -26, -6]], ["hekiga", [-20, -3, -14, -10]], ["kagami", [-30, -20, -24, -4]], ["niwa", [-32, -18, -40, -24]], ["takara", [3, 16, -20, -8]], ["haiden", [-14, 14, -42, -26]], ["gyokuza", [14, 28, -40, -22]]];
  const B2 = {}; B2R.forEach(([k, r]) => { B2[k] = r; });
  const room3 = (x, z) => { for (const [k, r] of B2R) if (inR(r, x, z)) return k; return null; };
  const OKU = [-4, 4, -50, -42];   // もんの おく（入れない。のぞける）
  Object.assign(LOOK, {
    cup: { t: "第2層への 石段", b: "上の ほうで、水の 音が して いる。のぼれば、第2層の ふなつきばに もどれるよ。" },
    torii: { t: "石の とりい", b: "海の そこに、石の とりいが たって いる。<br>とりいは、ここから さきは 神さまの ばしょ という しるし。かいがらが びっしり ついて いる。" },
    toro: { t: "石灯籠（いしどうろう）", b: "石で できた あかりの いれもの。むかしから、お寺や 神社に 神さまへの あかりとして おかれて きた。<br>ここの 火は、水の 中なのに 青白く もえて いる……。" },
    hekiga1: { t: "壁画：わだつみの 神さま", b: "わだつみ（綿津見）は、日本の いちばん ふるい 本の ひとつ「古事記（こじき）」に でて くる 海の 神さま。<br>えには、神さまが 2つの たまを もって いる。ひとつは 海を みちさせる たま、ひとつは 海を ひかせる たま。<br>……第2層で つかった「しおひる たま」に そっくりだ。" },
    hekiga2: { t: "壁画：つりばりを なくした 王子", b: "古事記の おはなし。山幸彦（やまさちひこ）は、おにいさんに かりた つりばりを 海で なくして しまい、さがしに わだつみの 宮殿へ やって きた。<br>つりばりは、タイの のどに ひっかかって いたんだって。<br>えの さいごには、山幸彦を せなかに のせて 陸へ おくる 大きな ワニ（古事記の ワニは、サメの こと だと 言われて いる）。1日で おくりとどけたんだって。" },
    kagami: { t: "大きな かがみ", b: "むかしの かがみは、どう（青銅）を ぴかぴかに みがいて つくった。神社では、神さまの しるしとして だいじに されて いる。<br>のぞくと、じぶんの うしろに……なにか うつった？ ふりむいても、なにも いない。" },
    misu: { t: "みす（すだれ）", b: "えらい 人の まえに さげる、こまかい すだれ。<br>むこうがわから、だれかが こっちを 見て いる 気が する。" },
    akoya: { t: "しんじゅの いずみ", b: "しんじゅは、貝の からだに はいった 小さな つぶを、貝が なんども なんども うすい まくで つつんで できる。<br><br>この いずみの 水は、しおからく ない。うみの そこから わきでる <b>真水</b>（海底湧水。ほんとうに ある。日本でも 富山湾などで 知られて いる）。" },
    netsu: { t: "あつい いずみ", b: "海の そこの われめから、あつい 水が ふき出して いる（ねっすい ふんしゅつこう）。<br>しろい くだの いきもの チューブワームには、口も おなかも ない。からだの 中に すむ 小さな いきものに、えいようを つくって もらって いるんだ。" },
    niwa: { t: "宮殿の 庭", b: "サンゴと 岩の 庭。だれかが きれいに ならべた みたいに、石が ならんで いる。<br>ここだけ、むかしの 海の そこの まま。" },
    sango2: { t: "あかい サンゴの 木", b: "サンゴは、小さな どうぶつ（ポリプ）が あつまって できて いる。あかい サンゴは とても ゆっくり そだつので、むかしから たからものに されて きた。" },
    hako: { t: "たからばこ", b: "金の ふちの はこが いくつも ならんで いる。ふたは びくとも しない。<br>中から、ちゃりん……と 音が した。" },
    tana: { t: "たからの たな", b: "金の 貝、しんじゅの くびかざり、すきとおった たま。<br>どれも 海の そこで ひろった ものばかり。" },
    tsubo2: { t: "大きな つぼ", b: "なみの もようの つぼ。子どもなら すっぽり はいれそう。<br>つめたい 水の においが する。" },
    saidan: { t: "祭壇と おそなえ", b: "神さまへの おそなえ。タイ、ほした 貝、まるい おもち……。<br>タイが いちばん まえに おいて ある。山幸彦の つりばりを みつけて くれた おれい かも しれない。" },
    suzu: { t: "大きな 鈴", b: "神社では、おまいりの まえに 鈴を ならす。きれいな 音で 神さまに「きましたよ」と しらせるんだ。<br>ここの 鈴は、だれも さわって いないのに、ときどき ちりん……と なる。" },
    taiko: { t: "大きな たいこ", b: "かわが はって ある たいこ。海の 水で しめって、たたいても ぼすっと しか ならない。<br>うしろに かくれられそう。" },
    hashira: { t: "朱色の はしら", b: "むかしは あざやかな 朱色（しゅいろ）だった はしら。いまは 海の 水で 色が うすく なって いる。<br>なみの もようが ほって ある。" },
    gate: { t: "わだつみの もん", b: "石の もんに、しんじゅが はいる まるい くぼみが 3つ。<br>もんの すきまから、つめたい 光が もれて くる。" },
    gyokuza: { t: "玉座", b: "かいがらと サンゴで かざった 大きな いす。海の 神さまの いすだ。<br>すわった あとの くぼみに、まだ すこし あたたかさが のこって いる……？" },
    kujira2: { t: "壁画：わだつみの クジラ", b: "玉座の うしろの、かべ いっぱいの クジラの え。せなかに 人が のって いる。<br>古事記では、山幸彦を 陸へ おくったのは 大きな ワニ（サメ）。この えでは、それが クジラに なって いる。" },
    kazari: { t: "ほらがいの かざり", b: "大きな まき貝（ホラガイ）の かざり。<br>ホラガイは、むかしから 合図の ために ふいて ならした 貝。ぼおおー…と ひくい 音が、とおくまで とどく。<br>……ねむって いる だれかも、この 音なら 目を さますかな？" },
    maku: { t: "あおい まく", b: "なみの もようの まく。ゆらゆら ゆれて いる。<br>うしろに かくれられそう。" },
  });
  function build3(K) {
    const { THREE, S, root, put, M, RB, SPH, CYL, CONE, BOX, G, obB: obB0, obC: obC0, mk, tex, noiseTex, rr, TAU, setSeed } = K;
    const ticks = [], occ = [], CANDS = []; setSeed(137);
    const OBL = [], OCL = [], obB = (a, b, c, d) => { obB0(a, b, c, d); OBL.push([a, b, c, d]); }, obC = (x, z, r) => { obC0(x, z, r); OCL.push([x, z, r]); };
    const glow = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.35, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
    const spr = (x, y, z, sz, col, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x, y, z); s.scale.set(sz, sz, 1); S.add(s); return s; };
    const emi = (col, e, k, i = .95) => M(col, { k: "yp" + k, p: { map: null, emissive: new THREE.Color(e), emissiveIntensity: i } });
    const live = (geo, m, x, y, z, par) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = false; (par || S).add(o); return o; };
    const Y0 = .5, WH2 = 2.7;
    /* ---- ざいりょう：青海波（せいがいは）の かべ・石だたみ・庭の すなと 岩 ---- */
    const SEIGA = M("#ffffff", { k: "ypseiga", p: { map: noiseTex("#5a6a8a", (g, Z) => { g.lineWidth = 3; for (let y = -16, r = 0; y < Z + 16; y += 12, r++) for (let x = (r % 2) * 16; x < Z + 32; x += 32) { for (let k = 3; k >= 1; k--) { g.fillStyle = k % 2 ? "#64769a" : "#52628a"; g.beginPath(); g.arc(x, y + 16, k * 5.3, Math.PI, 0); g.fill(); } g.strokeStyle = "rgba(170,200,220,.35)"; g.beginPath(); g.arc(x, y + 16, 15.5, Math.PI, 0); g.stroke(); }
      for (let i = 0; i < 50; i++) { g.fillStyle = "rgba(110,190,200," + rr(.08, .25) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(Z * .6, Z), rr(2, 8), rr(2, 5), 0, 0, TAU); g.fill(); } }, 128), roughness: .9 }, uvs: .5 });
    const ROCKW = M("#ffffff", { k: "yprock", p: { map: noiseTex("#54607a", (g, Z) => { for (let i = 0; i < 60; i++) { g.fillStyle = ["#5c6884", "#4c5670", "#606c88", "#465068"][i % 4]; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(10, 30), rr(6, 16), rr(0, 3), 0, TAU); g.fill(); }
      for (let i = 0; i < 50; i++) { g.fillStyle = "rgba(110,190,200," + rr(.1, .3) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(Z * .5, Z), rr(2, 8), rr(2, 5), 0, 0, TAU); g.fill(); } }, 128), roughness: .95 }, uvs: .5 });
    const PAVE = M("#ffffff", { k: "yppave", p: { map: noiseTex("#7a8296", (g, Z) => { for (let y = 0, r = 0; y < Z; y += 32, r++) for (let x = (r % 2) * 32 - 32; x < Z; x += 64) { g.fillStyle = ["#828aa0", "#747c92", "#7e869c", "#70788e"][Math.floor(rr(0, 4))]; g.fillRect(x + 1, y + 1, 62, 30); }
      for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(120,200,200," + rr(.06, .2) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(2, 9), rr(2, 5), 0, 0, TAU); g.fill(); } }, 256), roughness: .85 }, uvs: .25 });
    const SAND = M("#ffffff", { k: "ypsand", p: { map: noiseTex("#6a7282", (g, Z) => { for (let i = 0; i < 400; i++) { g.fillStyle = "rgba(" + (rr(0, 1) < .5 ? "150,160,170," : "60,66,80,") + rr(.15, .4) + ")"; g.fillRect(rr(0, Z), rr(0, Z), 2, 2); }
      for (let i = 0; i < 18; i++) { g.strokeStyle = "rgba(140,170,180,.18)"; g.lineWidth = 3; g.beginPath(); const y = rr(0, Z); g.moveTo(0, y); g.bezierCurveTo(Z * .3, y - 10, Z * .6, y + 10, Z, y); g.stroke(); } }, 256), roughness: 1 }, uvs: .22 });
    const STONE = M("#8a92a8"), ROCK = M("#5e6a80"), DARKV = M("#0a0c16", { k: "ypdark", p: { map: null, roughness: 1 } }), TRIM = M("#8a94ac"),
      SHU = M("#b0604e"), GOLD = M("#d8a84a", { k: "ysgold", p: { map: null, roughness: .35, metalness: .3 } }), CLOTH = M("#e8e0cc"), BLUEC = M("#3a5a8a", { k: "ypblue", p: { map: null, side: THREE.DoubleSide, roughness: .9 } }),
      CANDLE = emi("#e8fbff", "#9ae0ff", "can", .85), PEARL = emi("#fffaf0", "#d8e8ff", "pearl", .7), HOLE = emi("#3a7ac8", "#1a4a9a", "hole", .9), BRONZE = M("#9a8a5a", { k: "ypbronze", p: { map: null, roughness: .25, metalness: .6 } }),
      MIRROR = emi("#a8c0d8", "#4a6a8a", "mir", .5), WATER = new THREE.MeshBasicMaterial({ color: "#4aa8d0", transparent: true, opacity: .55, depthWrite: false });
    // 壁画（クレヨンの え）
    const mural = (draw, k) => M("#ffffff", { k: "ypmural" + k, p: { map: (() => { const [c, g] = mk(512, 256); g.fillStyle = "#c8bc98"; g.fillRect(0, 0, 512, 256); g.fillStyle = "rgba(90,140,150,.18)"; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rr(0, 512), rr(0, 256), rr(6, 30), 0, TAU); g.fill(); }
      g.lineCap = g.lineJoin = "round"; draw(g); g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 2; for (let i = 0; i < 300; i++) { const x = rr(0, 512), y = rr(0, 256); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12, y + 5); g.stroke(); } return tex(c); })(), roughness: .95 } });
    const waves = (g, y, col) => { g.strokeStyle = col; g.lineWidth = 6; for (let x = 0; x < 540; x += 48) { g.beginPath(); g.arc(x, y, 22, Math.PI, 0); g.stroke(); } };
    const MUR1 = mural(g => { waves(g, 230, "#3a6a9a"); waves(g, 200, "#5a8ab8"); g.fillStyle = "#3a5a8a"; g.beginPath(); g.moveTo(206, 200); g.lineTo(256, 70); g.lineTo(306, 200); g.fill(); g.fillStyle = "#e8d0a8"; g.beginPath(); g.arc(256, 62, 22, 0, TAU); g.fill();
      g.fillStyle = "#d8a84a"; g.beginPath(); g.moveTo(236, 44); g.lineTo(244, 24); g.lineTo(256, 40); g.lineTo(268, 24); g.lineTo(276, 44); g.fill(); g.strokeStyle = "#2a2a3a"; g.lineWidth = 4; g.beginPath(); g.arc(248, 62, 2, 0, TAU); g.arc(264, 62, 2, 0, TAU); g.stroke();
      [[180, 120, "#e8f4ff"], [332, 120, "#8ad8ff"]].forEach(([x, y, c]) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, 18, 0, TAU); g.fill(); g.strokeStyle = "#5a6a8a"; g.lineWidth = 3; g.stroke(); g.strokeStyle = "#3a5a8a"; g.lineWidth = 8; g.beginPath(); g.moveTo(x < 256 ? 226 : 286, 130); g.lineTo(x, y + 10); g.stroke(); }); }, 1);
    const MUR2 = mural(g => { waves(g, 236, "#3a6a9a"); g.fillStyle = "#c8543a"; g.beginPath(); g.ellipse(120, 150, 54, 30, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(170, 150); g.lineTo(200, 124); g.lineTo(200, 176); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(92, 142, 7, 0, TAU); g.fill();
      g.strokeStyle = "#5a5a6a"; g.lineWidth = 3; g.beginPath(); g.arc(78, 160, 8, 0, Math.PI); g.stroke(); g.fillStyle = "#3a4a7a"; g.beginPath(); g.moveTo(300, 120); g.bezierCurveTo(330, 60, 470, 60, 490, 120); g.bezierCurveTo(470, 170, 340, 170, 300, 120); g.fill();
      g.beginPath(); g.moveTo(300, 120); g.lineTo(270, 96); g.lineTo(276, 140); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(460, 112, 5, 0, TAU); g.fill(); g.fillStyle = "#e8d0a8"; g.beginPath(); g.arc(400, 66, 9, 0, TAU); g.fill(); g.fillStyle = "#e88aa0"; g.fillRect(394, 74, 12, 14); }, 2);
    const MUR3 = mural(g => { waves(g, 240, "#3a6a9a"); waves(g, 210, "#5a8ab8"); g.fillStyle = "#34446e"; g.beginPath(); g.moveTo(60, 130); g.bezierCurveTo(110, 30, 420, 30, 470, 130); g.bezierCurveTo(420, 200, 120, 200, 60, 130); g.fill(); g.beginPath(); g.moveTo(60, 130); g.lineTo(14, 90); g.lineTo(20, 170); g.fill();
      g.fillStyle = "#8a9ac0"; g.beginPath(); g.ellipse(300, 165, 140, 16, 0, 0, Math.PI); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(420, 118, 7, 0, TAU); g.fill(); g.fillStyle = "#e8d0a8"; g.beginPath(); g.arc(250, 44, 12, 0, TAU); g.fill(); g.fillStyle = "#e88aa0"; g.fillRect(242, 54, 16, 18);
      [200, 256, 312].forEach(x => { g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(x, 20, 8, 0, TAU); g.fill(); }); }, 3);
    /* ---- ゆか ---- */
    put(BOX(200, .2, 200), DARKV, 0, Y0 - .45, -20, { cast: false, ground: true });
    const floorR = (x0, x1, z0, z1, m) => put(BOX(x1 - x0, .3, z1 - z0), m, (x0 + x1) / 2, Y0 - .15, (z0 + z1) / 2, { cast: false, ground: true });
    for (const [k, r] of B2R) floorR(r[0], r[1], r[2], r[3], k === "niwa" ? SAND : PAVE);
    floorR(...OKU, PAVE);
    /* ---- かべ：へやの かたちから じどうで つくる ---- */
    const DOORS = [["h", -6, -2, 2], ["v", -3, -13.5, -10.5], ["v", -20, -13.5, -10.5], ["h", -24, -26.5, -23.5], ["v", 3, -12.5, -9.5], ["h", -26, -2.5, 2.5], ["v", 14, -35, -32]];
    const GAPS = DOORS.concat([["h", -42, -1.5, 1.5]]);   // もんの ところも あける（もんで ふさぐ）
    const isDoor = (o, c, m) => GAPS.some(d => d[0] === o && d[1] === c && m > d[2] && m < d[3]);
    const seg = (horiz, c, a0, a1, mat) => { for (let a = a0; a < a1 - .01; a += 4) { const b = Math.min(a1, a + 4), L = b - a, m = (a + b) / 2;
        const P = (geo, mt, y) => horiz ? put(geo, mt, m, y, c) : put(geo, mt, c, y, m); const D = (w, h, t) => horiz ? BOX(w, h, t) : BOX(t, h, w);
        P(D(L, WH2, WT), mat, Y0 + WH2 / 2); if (mat !== ROCKW) { P(D(L + .02, .16, WT + .14), GOLD, Y0 + WH2 + .02); P(D(L, .3, WT + .08), TRIM, Y0 + .15); }
        const bx = horiz ? [a, b, c - WT / 2, c + WT / 2] : [c - WT / 2, c + WT / 2, a, b]; obB(...bx); occ.push(bx); }
      [a0, a1].forEach(e => horiz ? put(BOX(WT + .08, WH2 + .04, WT + .08), mat === ROCKW ? ROCKW : TRIM, e, Y0 + WH2 / 2, c) : put(BOX(WT + .08, WH2 + .04, WT + .08), mat === ROCKW ? ROCKW : TRIM, c, Y0 + WH2 / 2, e)); };
    const wallMat = (a, b) => (a === "niwa" || !a) && (b === "niwa" || !b) ? ROCKW : SEIGA;
    for (let c = -32; c <= 28; c++) { let st = null, cm = null; for (let z = -50; z <= 4; z++) { let w = null;
        if (z < 4) { const a = room3(c - .5, z + .5), b = room3(c + .5, z + .5); if ((a || b) && a !== b && !isDoor("v", c, z + .5)) w = wallMat(a, b); }
        if (w !== cm) { if (cm) seg(false, c, st, z, cm); st = z; cm = w; } } }
    for (let c = -50; c <= 4; c++) { let st = null, cm = null; for (let x = -32; x <= 28; x++) { let w = null;
        if (x < 28) { const a = room3(x + .5, c - .5), b = room3(x + .5, c + .5); if ((a || b) && a !== b && !isDoor("h", c, x + .5)) w = wallMat(a, b); }
        if (w !== cm) { if (cm) seg(true, c, st, x, cm); st = x; cm = w; } } }
    GAPS.forEach(([o, c, a, b]) => { const m = (a + b) / 2, L = b - a, top = 2.2, h = WH2 - top; const P = (geo, mat, y, along) => o === "h" ? put(geo, mat, along, y, c) : put(geo, mat, c, y, along);
      P(o === "h" ? BOX(L, h, WT) : BOX(WT, h, L), SEIGA, Y0 + top + h / 2, m); P(o === "h" ? BOX(L + .4, .22, WT + .16) : BOX(WT + .16, .22, L + .4), GOLD, Y0 + top, m);
      [a, b].forEach(e => P(o === "h" ? BOX(.24, top, WT + .16) : BOX(WT + .16, top, .24), SHU, Y0 + top / 2, e)); });
    // 石灯籠（青白い 火）
    const toro = (x, z, s = 1) => { put(CYL(.32 * s, .4 * s, .2, 8), STONE, x, Y0 + .1, z); put(CYL(.1 * s, .12 * s, .8 * s, 8), STONE, x, Y0 + .2 + .4 * s, z); put(BOX(.5 * s, .1, .5 * s), STONE, x, Y0 + .25 + .8 * s, z);
      put(BOX(.34 * s, .34 * s, .34 * s), CANDLE, x, Y0 + .47 + .8 * s, z, { cast: false }); put(CONE(.46 * s, .32 * s, 4), STONE, x, Y0 + .8 + .8 * s, z, { r: [0, Math.PI / 4, 0] }); put(SPH(.07 * s, 6, 4), STONE, x, Y0 + 1 + .8 * s, z);
      CANDS.push(spr(x, Y0 + .5 + .8 * s, z, 1.6 * s, "#9ae0ff", .45)); obC(x, z, .42 * s); };
    const pillar = (x, z) => { put(CYL(.42, .42, WH2, 12), SHU, x, Y0 + WH2 / 2, z); put(CYL(.55, .55, .22, 12), STONE, x, Y0 + .11, z); put(CYL(.52, .52, .14, 12), GOLD, x, Y0 + WH2 - .1, z); obC(x, z, .5); };
    const rock = (x, z, s = 1, obs = true) => { put(G("yprk", () => new THREE.DodecahedronGeometry(1, 0)), ROCK, x, Y0 + .5 * s, z, { s: [1.2 * s, .9 * s, 1.1 * s], r: [rr(0, 1), rr(0, 3), 0] }); if (obs) obC(x, z, 1.1 * s); };
    const CORAL = [M("#c87a8a"), M("#d8946a"), M("#a87ab8"), M("#d8b86a")];
    const coral = (x, z, n = 7, big = 1, cols = CORAL) => { for (let i = 0; i < n; i++) { const a = rr(0, TAU), d = rr(0, .7) * big, h = rr(.8, 1.8) * big, m = cols[i % cols.length]; put(CYL(.06, .14, h, 6), m, x + Math.cos(a) * d, Y0 + h / 2, z + Math.sin(a) * d, { r: [rr(-.4, .4), 0, rr(-.4, .4)] }); put(SPH(.16, 8, 6), m, x + Math.cos(a) * d, Y0 + h, z + Math.sin(a) * d); } };
    /* ---- 石段の ま（ついた ところ。第2層へ もどる 石段） ---- */
    for (let i = 0; i < 9; i++) put(BOX(4, .3 * (i + 1), .38), STONE, 0, Y0 + .15 * (i + 1), .6 + i * .38);
    obB(-2, 2, .4, 4); [-2.2, 2.2].forEach(x => put(BOX(.16, 1, 3.6), TRIM, x, Y0 + 1.5, 2.2, { r: [Math.atan2(2.7, 3.4), 0, 0] }));
    toro(-3.2, 1.6, .9); toro(3.2, 1.6, .9);
    /* ---- 参道：石の とりいと 石灯籠の ならび ---- */
    [-2.3, 2.3].forEach(x => { put(CYL(.2, .24, 2.3, 10), STONE, x, Y0 + 1.15, -7.2); obC(x, -7.2, .3); });
    put(BOX(5.6, .2, .3), STONE, 0, Y0 + 2.4, -7.2); put(BOX(5, .14, .22), STONE, 0, Y0 + 2.05, -7.2);
    for (let i = 0; i < 6; i++) put(SPH(.09, 6, 4), M("#e8e0d0"), rr(-2, 2), Y0 + rr(2.05, 2.5), -7.05);   // かいがら
    [-10, -16, -20, -24].forEach(z => toro(-2.3, z)); [-15, -19, -23].forEach(z => toro(2.3, z));
    /* ---- 壁画の ろうか ---- */
    put(new THREE.PlaneGeometry(6, 2), MUR1, -11.5, Y0 + 1.35, -10 - WT / 2 - .02, { r: [0, Math.PI, 0], own: true, cast: false });
    put(new THREE.PlaneGeometry(6, 2), MUR2, -11.5, Y0 + 1.35, -14 + WT / 2 + .02, { own: true, cast: false });
    const sconce = (x, z, ox, oz) => { put(BOX(.14, .3, .14), GOLD, x, Y0 + 1.8, z); put(SPH(.1, 8, 6), CANDLE, x + ox * .12, Y0 + 2.02, z + oz * .12, { cast: false }); CANDS.push(spr(x + ox * .2, Y0 + 2.1, z + oz * .2, 1.3, "#9ae0ff", .45)); };
    sconce(-17, -10 - WT / 2, 0, -1); sconce(-6, -14 + WT / 2, 0, 1);
    /* ---- かがみの ま ---- */
    { const x = -30 + WT / 2 + .1, z = -14; put(CYL(1.3, 1.3, .14, 32), BRONZE, x, Y0 + 1.5, z, { r: [0, 0, Math.PI / 2] }); put(CYL(1.12, 1.12, .02, 32), MIRROR, x + .08, Y0 + 1.5, z, { r: [0, 0, Math.PI / 2], cast: false });
      put(BOX(.5, .7, 2.2), STONE, x + .2, Y0 + .35, z); obB(-30, -29.3, -15.2, -12.8); const mg = spr(x + .3, Y0 + 1.5, z, 2.6, "#a8d0ff", .2); ticks.push(t => { mg.material.opacity = .14 + .08 * Math.sin(t * .5); }); }
    { const g = new THREE.Group(); g.position.set(-26, Y0, -4 - WT / 2 - .35); S.add(g); live(BOX(4.2, .14, .14), GOLD, 0, 2.3, 0, g); const MS = M("#c8b47a", { k: "ypmisu", p: { map: (() => { const [c, gg] = mk(64, 64); gg.fillStyle = "#b8a46a"; gg.fillRect(0, 0, 64, 64); gg.fillStyle = "#8a7848"; for (let y = 0; y < 64; y += 4) gg.fillRect(0, y, 64, 1); return tex(c); })(), side: THREE.DoubleSide, roughness: .9 } });
      const bl = live(new THREE.PlaneGeometry(4, 2.1), MS, 0, 1.2, 0, g); ticks.push(t => { bl.rotation.x = Math.sin(t * .8) * .04; }); [-1.3, 1.3].forEach(dx => live(CYL(.02, .02, 2.2, 4), M("#c84a3a"), dx, 1.2, .05, g)); obB(-28.1, -23.9, -4.9, -4); }
    sconce(-20 - WT / 2, -6, -1, 0); sconce(-20 - WT / 2, -21, -1, 0);
    { put(BOX(2, .9, 3), STONE, -25, Y0 + .45, -14); put(BOX(2.1, .1, 3.1), GOLD, -25, Y0 + .92, -14); put(CYL(.9, .9, .1, 28), BRONZE, -25, Y0 + 1.9, -14, { r: [Math.PI / 2, 0, Math.PI / 2] }); put(CYL(.78, .78, .02, 28), MIRROR, -24.94, Y0 + 1.9, -14, { r: [Math.PI / 2, 0, Math.PI / 2], cast: false }); put(BOX(.14, 1, .14), BRONZE, -25, Y0 + 1.4, -14); obB(-26, -24, -15.5, -12.5); }   // 12/19 かがみの だい（ぐるりと まわれる 島）
    /* ---- 宮殿の 庭：真水の いずみ（しんじゅ 1）・あつい いずみ・サンゴ ---- */
    { put(BOX(5, .2, 5), DARKV, -25, Y0 - 1.2, -29, { cast: false }); const w = live(BOX(5, .08, 5), WATER, -25, Y0 - .3, -29); w.renderOrder = 1; obB(-27.5, -22.5, -31.5, -26.5);
      [[-27.5, -31.5], [-22.5, -31.5], [-27.5, -26.5], [-22.5, -26.5]].forEach(([x, z]) => { put(CYL(.3, .36, .8, 8), STONE, x, Y0 + .4, z); obC(x, z, .4); });
      const pg = spr(-25, Y0 - .1, -29, 5, "#6ad8ff", .25); ticks.push(t => { pg.material.opacity = .18 + .07 * Math.sin(t * .8); }); }
    const vents = [[-30, -38.2], [-21.6, -38.6]];
    vents.forEach(([x, z]) => { put(CONE(.9, 2.2, 9), M("#3a3e4a"), x, Y0 + 1.1, z); put(CYL(.25, .3, .2, 9), M("#1a1c24"), x, Y0 + 2.2, z); obC(x, z, 1); });
    const smoke = []; vents.forEach(([x, z]) => { for (let i = 0; i < 6; i++) smoke.push({ s: spr(x, 0, z, 1, "#8a94a8", .3), x, z, t: i, v: rr(.5, .8) }); });
    ticks.push((t, dt) => smoke.forEach(o => { o.t += dt * o.v; const u = o.t % 4 / 4; o.s.position.set(o.x + Math.sin(o.t) * .2, Y0 + 2.3 + u * 2.4, o.z); o.s.scale.setScalar(.6 + u * 1.6); o.s.material.opacity = .28 * (1 - u); }));
    const tube = (x, z, n = 9, ob = true) => { for (let i = 0; i < n; i++) { const a = rr(0, TAU), d = rr(0, .6), h = rr(.9, 1.7); put(CYL(.07, .08, h, 6), M("#f0ece0"), x + Math.cos(a) * d, Y0 + h / 2, z + Math.sin(a) * d); put(SPH(.11, 8, 6), M("#d84a4a"), x + Math.cos(a) * d, Y0 + h + .04, z + Math.sin(a) * d); } if (ob) obC(x, z, .8); };
    tube(-19.4, -35, 14); tube(-31, -33.5, 7); tube(-26.8, -38.9, 6);
    coral(-30.4, -25.6, 12, 1.3); obC(-30.4, -25.6, 1.2); coral(-19.6, -25.8, 7); obC(-19.6, -25.8, .8);
    rock(-31, -29.8, .8); rock(-18.9, -30.5, .7);
    { const KG = G("kelp3", () => { const g = new THREE.PlaneGeometry(.34, 1, 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + .5; p.setX(i, p.getX(i) * (1 - y * .55) + Math.sin(y * 7) * .09); p.setY(i, y); } g.computeVertexNormals(); return g; }),
      KM = M("#3f7a5e", { k: "kelpd3", p: { map: null, side: THREE.DoubleSide, roughness: .7 } }), kelps = [];
      [[-31.2, -36.6], [-18.8, -39.2], [-23.2, -39.3]].forEach(([x, z]) => { for (let i = 0; i < 4; i++) { const k = live(KG, KM, x + rr(-.3, .3), Y0, z + rr(-.2, .2)); k.scale.y = rr(1.4, 2.4); k.rotation.y = rr(0, 3); kelps.push({ k, ph: rr(0, 6) }); } obC(x, z, .4); });
      ticks.push(t => kelps.forEach(o => { o.k.rotation.z = Math.sin(t * .9 + o.ph) * .12; })); }
    /* ---- 宝物の 蔵（しんじゅ 2） ---- */
    coral(8.5, -14, 14, 1.2, [M("#d84a4a"), M("#e86a5a"), M("#c83a3a")]); put(CYL(.6, .7, .3, 10), GOLD, 8.5, Y0 + .15, -14); obC(8.5, -14, .9);
    put(RB(.8, 2.2, 6, .05), M("#5a3a28"), 15.5, Y0 + 1.1, -14); obB(15, 16, -17, -11);
    [0, 1, 2].forEach(r => { for (let i = 0; i < 5; i++) { const z = -16.4 + i * 1.2, y = Y0 + .5 + r * .7; if ((i + r) % 2) put(SPH(.18, 10, 8), r === 1 ? PEARL : GOLD, 15.1, y, z); else put(CYL(.16, .2, .3, 8), r === 2 ? M("#8ad8ff") : GOLD, 15.1, y, z); } });
    [[6.4, -8.7], [9.6, -8.7]].forEach(([x, z]) => { put(RB(2, .8, 1, .06), M("#7a4a30"), x, Y0 + .4, z); put(RB(2.04, .12, 1.04, .04), GOLD, x, Y0 + .8, z); put(BOX(.2, .26, .06), GOLD, x, Y0 + .6, z + .52); }); obB(5.3, 10.7, -9.3, -8);
    put(CYL(.6, .45, 1.4, 14), M("#4a6a9a", { k: "yptsubo", p: { map: null, roughness: .4 } }), 14.9, Y0 + .7, -9.3); put(CYL(.36, .6, .22, 14), M("#4a6a9a"), 14.9, Y0 + 1.5, -9.3); obC(14.9, -9.3, .7);
    put(RB(2.2, 1, 1, .06), M("#6a3a28"), 4.6, Y0 + .5, -19.2); put(RB(2.24, .12, 1.04, .04), GOLD, 4.6, Y0 + 1, -19.2); obB(3.4, 5.8, -19.8, -18.6);   // ながもち（かくれる）
    sconce(3 + WT / 2, -17, 1, 0); sconce(16 - WT / 2, -9.6, -1, 0);
    /* ---- 拝殿：朱色の はしら・祭壇・鈴・たいこ・わだつみの もん ---- */
    [-6, 6].forEach(x => { put(BOX(2.6, .5, 4), STONE, x, Y0 + .25, -33.2); put(BOX(2.7, .08, 4.1), GOLD, x, Y0 + .52, -33.2); [[-.9, -1.6], [.9, -1.6], [-.9, 1.6], [.9, 1.6]].forEach(([dx, dz]) => { put(CYL(.3, .3, WH2 - .5, 10), SHU, x + dx, Y0 + .5 + (WH2 - .5) / 2, -33.2 + dz); put(CYL(.36, .36, .12, 10), GOLD, x + dx, Y0 + WH2 - .06, -33.2 + dz); }); obB(x - 1.3, x + 1.3, -35.2, -31.2); });   // 12/19 石の だい（ほそい はしらでは まわりこめないので、まわれる 大きさの 島に）
    toro(-3.4, -27.2); toro(3.4, -27.2); toro(-12.8, -40.8, .9); toro(12.8, -40.8, .9);
    const altar = (x, z) => { put(RB(5, .9, 2, .06), M("#6a3a2a"), x, Y0 + .45, z); put(BOX(5.04, .5, 2.04), CLOTH, x, Y0 + .65, z); obB(x - 2.5, x + 2.5, z - 1, z + 1);
      [-1.6, 0, 1.6].forEach(dx => { put(CYL(.35, .3, .1, 12), CLOTH, x + dx, Y0 + .95, z); }); put(SPH(.3, 10, 8), M("#d8543a"), x - 1.6, Y0 + 1.12, z, { s: [1.5, .7, .6] }); put(CONE(.18, .3, 6), M("#d8543a"), x - 1.1, Y0 + 1.12, z, { r: [0, 0, -Math.PI / 2] });
      put(SPH(.22, 10, 8), CLOTH, x, Y0 + 1.1, z); put(SPH(.16, 10, 8), CLOTH, x, Y0 + 1.3, z); [[1.4, -.2], [1.8, .2], [1.6, 0]].forEach(([dx, dz]) => put(SPH(.14, 8, 6), M("#d8c0a8"), x + dx, Y0 + 1.06, z + dz, { s: [1, .5, 1] }));
      [-2.3, 2.3].forEach(dx => { put(CYL(.04, .04, 1.4, 6), M("#5a7a4a"), x + dx, Y0 + 1.5, z); put(SPH(.3, 8, 6), M("#4a7a4a"), x + dx, Y0 + 2.2, z, { s: [1, .7, .4] }); }); };
    altar(-8, -40.6); altar(8, -40.6);
    // 12/21 配置の 基準（基準の 面積 1,434㎡：紫 18・かくれる ところ 14・島 20）。ぐるりと まわれる 大きな つぼを たした
    const bigJar = (x, z) => { put(CYL(.6, .45, 1.4, 14), M("#4a6a9a", { k: "yptsubo", p: { map: null, roughness: .4 } }), x, Y0 + .7, z); put(CYL(.36, .6, .22, 14), M("#4a6a9a"), x, Y0 + 1.5, z); obC(x, z, .7); };
    bigJar(-12.4, -28); bigJar(-12.4, -40.4); bigJar(-21.4, -6);
    { const sg = new THREE.Group(); sg.position.set(0, Y0, -38.4); S.add(sg); const BELL = emi("#d8b060", "#6a5020", "bell", .5); live(SPH(.42, 16, 12), BELL, 0, 2.15, 0, sg); live(CYL(.05, .05, .2, 6), BELL, 0, 2.6, 0, sg); live(BOX(.3, .02, .02), DARKV, 0, 2.05, .4, sg);
      const rope = live(CYL(.05, .05, 1.6, 6), M("#c84a3a"), 0, 1.15, 0, sg); [-.15, .15].forEach(dx => live(CYL(.03, .03, 1.4, 6), CLOTH, dx, 1.2, 0, sg)); ticks.push(t => { sg.rotation.z = Math.sin(t * .6) * .03; }); }
    put(CYL(.9, .9, 1.2, 18), M("#8a5a3a"), 12.4, Y0 + .9, -27.6, { r: [Math.PI / 2, 0, 0] }); put(CYL(.92, .92, .04, 18), CLOTH, 12.4, Y0 + .9, -27.0, { r: [Math.PI / 2, 0, 0] }); put(BOX(1.6, .3, .8), M("#5a3a28"), 12.4, Y0 + .15, -27.6); obC(12.4, -27.6, 1);
    // わだつみの もん
    const gateG = new THREE.Group(); gateG.position.set(0, 0, -42); S.add(gateG);
    live(BOX(3, 2.2, .34), M("#8a92a8"), 0, Y0 + 1.1, 0, gateG); live(G("ycring", () => new THREE.TorusGeometry(1, .07, 8, 28)), M("#b8c0d0"), 0, Y0 + 1.25, .2, gateG);
    const SOCK = [-.6, 0, .6].map(dx => live(G("ycsock", () => new THREE.SphereGeometry(.17, 14, 10)), M("#3a4258"), dx, Y0 + 1.25, .22, gateG));
    obB(-1.5, 1.5, -42.3, -41.7);
    { const og = spr(0, Y0 + 1.6, -46, 9, "#4a8aff", .3); put(CYL(2.6, 2.6, .06, 28), HOLE, 0, Y0 + .02, -46, { cast: false }); put(G("ycrim", () => new THREE.TorusGeometry(2.7, .2, 8, 32)), STONE, 0, Y0 + .08, -46, { r: [Math.PI / 2, 0, 0] });
      ticks.push(t => { og.material.opacity = .22 + .08 * Math.sin(t * .6); }); }
    /* ---- 玉座の ま（しんじゅ 3） ---- */
    put(BOX(5, .3, 7), STONE, 25.5, Y0 + .15, -31); put(BOX(4.6, .3, 6.4), STONE, 25.7, Y0 + .45, -31); obB(23, 28, -34.5, -27.5);
    put(RB(1.6, .5, 1.6, .08), GOLD, 26, Y0 + .85, -31); put(RB(.3, 2.4, 2.2, .08), GOLD, 26.8, Y0 + 1.7, -31); [-1, 1].forEach(s => { put(RB(1.4, .5, .25, .06), GOLD, 26, Y0 + 1.2, -31 + s * .9); put(SPH(.16, 10, 8), PEARL, 25.3, Y0 + 1.5, -31 + s * .9); });
    put(G("ypfan", () => new THREE.CircleGeometry(1.6, 12, 0, Math.PI)), M("#e8c8b0", { k: "ypfanm", p: { map: null, side: THREE.DoubleSide } }), 27, Y0 + 2.7, -31, { r: [0, -Math.PI / 2, 0], cast: false });
    put(new THREE.PlaneGeometry(10, 2.3), MUR3, 28 - WT / 2 - .02, Y0 + 1.3, -31, { r: [0, -Math.PI / 2, 0], own: true, cast: false });
    { put(BOX(2, .8, 3.2), STONE, 18.6, Y0 + .4, -31); put(BOX(2.1, .08, 3.3), GOLD, 18.6, Y0 + .82, -31); const hg = new THREE.Group(); hg.position.set(18.6, Y0 + 1.35, -31); hg.rotation.set(.2, .5, -.2); S.add(hg); for (let i = 0; i < 6; i++) live(SPH(.42 - i * .06, 12, 8), i % 2 ? M("#b8784a") : M("#f0d8b8"), (i - 2.5) * .16, 0, 0, hg).scale.set(1.1, .9, .9); obB(17.6, 19.6, -32.6, -29.4); }   // 12/19 ほらがいの かざり（ぐるりと まわれる 島。第4層の ほらがいの まえぶれ）
    coral(26.4, -24.2, 10, 1.1); obC(26.4, -24.2, 1); coral(26.4, -38, 10, 1.1); obC(26.4, -38, 1); toro(23.4, -24.2, .9); toro(23.4, -38, .9);
    { const g = new THREE.Group(); g.position.set(18, Y0, -22 - WT / 2 - .3); S.add(g); live(BOX(4.4, .12, .12), GOLD, 0, 2.4, 0, g); const cl = live(new THREE.PlaneGeometry(4, 2.3), BLUEC, 0, 1.2, 0, g); ticks.push(t => { cl.rotation.x = Math.sin(t * .7) * .05; }); obB(15.9, 20.1, -22.9, -22); }
    /* ---- 大きな 貝と しんじゅ（ひらいたり とじたり する） ---- */
    const SHELL = M("#9aa8c0", { k: "ycshell", p: { side: THREE.DoubleSide } }), MANT = M("#3a8aa0");
    const clams = [["niwa", -25, -36.6, 0], ["takara", 12, -18.4, 0], ["gyokuza", 18.6, -38.6, 0]].map(([rm, x, z, ry], i) => {
      const g = new THREE.Group(); g.position.set(x, Y0, z); g.rotation.y = ry; S.add(g);
      live(G("ycbot", () => new THREE.SphereGeometry(1, 16, 6, 0, TAU, Math.PI / 2, Math.PI / 2)), SHELL, 0, .45, 0, g).scale.set(1.1, .45, .85);
      live(G("ycman", () => new THREE.CylinderGeometry(1, 1, .06, 16)), MANT, 0, .44, 0, g).scale.set(1.0, 1, .76);
      const hinge = new THREE.Group(); hinge.position.set(0, .45, -.8); g.add(hinge);
      live(G("yctop", () => new THREE.SphereGeometry(1, 16, 6, 0, TAU, 0, Math.PI / 2)), SHELL, 0, 0, .8, hinge).scale.set(1.1, .4, .85);
      const pearl = live(G("ycprl", () => new THREE.SphereGeometry(.2, 16, 12)), PEARL, 0, .62, 0, g), pg = spr(x, Y0 + .75, z, 1.3, "#e8f4ff", .5);
      obC(x, z, 1.05); return { rm, x, z, ry, hinge, pearl, pg, ph: i * 2.3, op: 0, taken: false, placed: false }; });
    const isOpen = c => c.op > .7;
    ticks.push((t, dt) => clams.forEach(c => { const want = (t + c.ph) % 7 < 4.2 ? 1 : 0; c.op += (want - c.op) * Math.min(1, dt * (want ? 1.6 : 4)); c.hinge.rotation.x = -c.op * .85;
      c.pearl.visible = !c.taken; c.pg.material.opacity = c.taken ? 0 : (.15 + .4 * c.op) * (.8 + .2 * Math.sin(t * 2 + c.ph)); }));
    const carried = () => clams.filter(c => c.taken && !c.placed).length, placedN = () => clams.filter(c => c.placed).length;
    let opened = 0, opening = false;
    const showSock = () => { const n = placedN(); SOCK.forEach((m, i) => { m.material = i < n ? PEARL : M("#3a4258"); }); };
    ticks.push((t, dt) => { if (opening && opened < 1) { opened = Math.min(1, opened + dt * .5); gateG.position.y = -opened * 2.4; } });
    /* ---- あわ ---- */
    const bub = []; for (let i = 0; i < 14; i++) bub.push({ s: spr(0, 0, 0, .22, "#cfe8ff", .6), x: rr(-30, 26), z: rr(-40, 2), t: rr(0, 6), v: rr(.4, .8) });
    ticks.push((t, dt) => bub.forEach(b => { b.t += dt * b.v; const u = b.t % 6 / 6; b.s.position.set(b.x + Math.sin(b.t * 2) * .15, Y0 + .3 + u * 3, b.z); b.s.material.opacity = .5 * Math.min(1, u * 6) * (1 - u); }));
    /* ==== しくみ（第1層と おなじ core） ==== */
    const C = core(K, { Y0, room: room3, ROOMS: B2, OBL, OCL, CANDS, CANDLE, ticks, door: [0, -1], dripMin: 2, dripMax: 5, doors: DOORS, goal: () => C.G3.key && !fromBelow ? [0, -40.6] : null, flee: () => clams.every(c => c.taken), get lostMsg() { return "もって いた しんじゅは、貝に もどって しまった。（もんに はめた しんじゅは、そのまま のこって いるよ）<br>もんが ひらくまでは、" + cR("あかい クラゲ") + "も もどって くる。"; },   // 12/22 第2層と おなじ：もんが ひらいた あとは すぐ 下へ おりる だけ → しんじゅが 3つ そろった とき（もんまでの 帰り道が マミズクラゲ）
      // むらさき 13・あか 8（第1層の ものさし：むらさき 12・あか 7 ＝ そうとう むずかしい）
      paths: [[[[-2.6, -3.6], [2.6, -3.6], [2.6, -5.2], [-2.6, -5.2]], 1.2, [0]],   // 石段の ま
        [[[0, -8.6], [0, -24.6]], 1.4, [0, .5]],   // 参道（いったり きたり）
        [[[-18.6, -12], [-4.6, -12]], 1.3, [.5]],   // 壁画の ろうか
        [[[-27.6, -8], [-22.4, -8], [-22.4, -21.6], [-27.6, -21.6]], 1.4, [0, .33, .66]],   // かがみの ま
        [[[-28.8, -25.6], [-21.2, -25.6], [-21.2, -33.2], [-28.8, -33.2]], 1.4, [0, .33, .66]],   // 庭：いずみの まわり
        [[[5, -11.4], [12.6, -11.4], [12.6, -15.8], [5, -15.8]], 1.3, [0, .5]],   // 宝物の 蔵
        [[[-10, -29], [10, -29], [10, -37.2], [-10, -37.2]], 1.6, [0, .25, .5, .75]],   // 拝殿
        [[[15.8, -25.8], [21.6, -25.8], [21.6, -35.8], [15.8, -35.8]], 1.3, [0, .5]]],   // 玉座の ま：ほらがいの かざりの まわり
      reds: [["kagami", [-28.4, -18]], ["kagami", [-27, -21]], ["niwa", [-21, -37]], ["niwa", [-30.5, -31.6]], ["takara", [9, -17.4]], ["haiden", [-12, -33]], ["haiden", [12, -35]], ["gyokuza", [24, -37]], ["sando", [1, -15]], ["gyokuza", [19, -27]]],   // 12/21 マミズクラゲは さいしょから いない（真水で 赤が かわる）。赤は 基準の 10に
      help: { id: "yskHelpB2:", t: "わだつみの みやの ひみつ", b: "拝殿の いちばん おくの " + cB("わだつみの もん") + "に、" + cY("しんじゅを 3つ") + " はめると、もんが ひらく。<br>しんじゅは 大きな 貝の 中（" + cB("宮殿の 庭") + "・" + cB("宝物の 蔵") + "・" + cB("玉座の ま") + "）。貝が " + cY("ひらいて いる ときだけ") + " とれるよ。<br>もんに はめた しんじゅは、クラゲに さわられても なくならない。<br>3つめを とると " + cY("真水") + "が わきだして、" + cR("あかい クラゲ") + "は しろい " + cB("マミズクラゲ") + "に かわる。しつこく おいかけて くるよ。" },
      hides: [["みすの うしろに かくれる", -26, -5.6, .9, -26, -4.5, -26, -5.6], ["かがみの だいの かげに かくれる", -25, -16.2, .8, -25, -14, -25, -16.3], ["サンゴの かげに かくれる", -28.8, -25.4, .9, -30.4, -25.6, -28.9, -25.2], ["チューブワームの しげみに かくれる", -20.8, -35, .9, -19.4, -35, -20.9, -35],
        ["大きな つぼに かくれる", 13.6, -10, .9, 14.9, -9.3, 13.6, -10.1], ["ながもちに かくれる", 4.6, -17.8, .9, 4.6, -19.2, 4.6, -17.7],
        ["さいだんの 下に かくれる", -8, -38.9, .9, -8, -40.6, -8, -38.8], ["たいこの うしろに かくれる", 12.4, -29.2, .9, 12.4, -27.6, 12.4, -29.3], ["まくの うしろに かくれる", 18, -23.8, .9, 18, -22.4, 18, -23.9],
        ["さいだんの 下に かくれる", 8, -38.9, .9, 8, -40.6, 8, -38.8], ["大きな つぼに かくれる", -11, -28, .9, -12.4, -28, -10.9, -28], ["大きな つぼに かくれる", -11, -40.4, .9, -12.4, -40.4, -10.9, -40.4], ["大きな つぼに かくれる", -21.4, -7.6, .9, -21.4, -6, -21.4, -7.7], ["ぎょくざの うしろに かくれる", 23.2, -30.5, .9, 26, -30.5, 23.1, -30.5]],   // 12/21 基準で 5つ ふやした
      onReset: () => { clams.forEach(c => { if (!c.placed) c.taken = false; }); G3.key = placedN() === 3; } });
    const { G3, SND, page } = C;
    const fromBelow = K.at === "cdown";   // 第4層から のぼって きた ときは、もんは ひらいた まま（しんじゅは 3つとも はまって いる）
    if (fromBelow) { clams.forEach(c => { c.taken = c.placed = true; }); showSock(); opening = true; opened = 1; gateG.position.y = -2.4; G3.key = true; C.vanish(); }
    const near = (x, z, r) => (a, b) => Math.hypot(a - x, b - z) < r, look = (k, act, test) => ({ key: "look:" + k, act, run: done => openLook(root, k, done), test });
    const front = c => [c.x + Math.sin(c.ry) * 1.6, c.z + Math.cos(c.ry) * 1.6];
    const nearClam = (c, a, b) => { const [fx, fz] = front(c); return !c.taken && Math.hypot(a - fx, b - fz) < 1.1; };
    const takePearl = c => done => { c.taken = true; SND.key(); const n = clams.filter(o => o.taken).length; if (n === 3) { G3.key = true; C.dimOut(); }
      (n === 3 ? (...a) => C.tale("b2", ...a) : page)("しんじゅを みつけた！（" + n + " / 3）", "まるくて、ほんのり ひかる しんじゅ。<br>" + (c === clams[0] ? "この いずみは、うみの そこから わく " + cY("真水") + "。しんじゅは 真水に ぬれて いる。<br>" : c === clams[1] ? "たからものに まじって、ひとつだけ ほんものの 光。<br>" : "玉座の まの すみに、そっと おいて あった。<br>") + (n === 3 ? "これで 3つ そろった！ 拝殿の " + cB("わだつみの もん") + "に はめに いこう。<br>3つの しんじゅが ひびきあって、" + cY("真水") + "が わきだした！ " + cR("あかい クラゲ") + "たちは " + cB("マミズクラゲ") + "に かわって いく！ しつこく おいかけて くるよ。" : "<b>わだつみの もん</b>に はめれば、なくさない。のこりの しんじゅも さがそう。"), ["さがしに もどる"], () => done()); };
    const atGate = (a, b) => Math.abs(a) < 2.6 && b > -41.4 && b < -38.9;
    const trig = [
      { key: "cup", act: "石段を のぼる（第2層へ）", start: [0, -2.6], test: (x, z) => x > -2.6 && x < 2.6 && z > -1.8 && z < .6, run: () => K.go("cup") },
      ...clams.map((c, i) => ({ key: "cpearl" + i, act: "しんじゅを とる", test: (a, b) => isOpen(c) && nearClam(c, a, b), run: takePearl(c) })),
      ...clams.map((c, i) => ({ key: "cshut" + i, act: "貝が とじて いる……ひらくのを まとう", locked: true, lockMsg: "貝が とじて いる……ひらくのを まとう", test: (a, b) => !isOpen(c) && nearClam(c, a, b) })),
      { key: "cplace", act: "しんじゅを もんに はめる", test: (a, b) => !opening && carried() > 0 && atGate(a, b),
        run: done => { clams.forEach(c => { if (c.taken) c.placed = true; }); showSock(); SND.key(); const n = placedN();
          if (n < 3) { page("しんじゅを はめた（" + n + " / 3）", "かちっ。くぼみに しんじゅが おさまって、ぼうっと 光った。<br>はめた しんじゅは、クラゲに さわられても なくならないよ。", ["さがしに もどる"], () => done()); return; }
          opening = true; SND.gate(); page("もんが ひらいて いく……", "3つの しんじゅが そろって 光ると、ちりん……と 大きな 鈴が なった。<br>ごごご…と 石の もんが しずんで、おくに まるい あなが ぽっかり あいて いる。", ["もんの おくへ"], () => done()); } },
      { key: "cwait", act: "もんが ひらいて いる……", locked: true, lockMsg: "もんが ひらいて いる……", test: (a, b) => opening && opened < .9 && atGate(a, b) },
      { key: "cdown", act: fromBelow ? "あなを おりて 第4層へ" : "もんの おくへ すすむ", start: [0, -38.2], test: (a, b) => opening && opened >= .9 && atGate(a, b),
        run: done => { if (fromBelow) { K.go("cdown"); return; } const rec = C.record(3, "第3層"); C.clearGo("第3層 クリア！", "まるい あなの ふちから、ずっと 下へ……。ひくい 歌の ような 音が きこえて くる。だれかが、ねむって いるのかも しれない。", rec, "cdown"); } },
      look("gate", "もんを しらべる", (a, b) => !opening && carried() === 0 && atGate(a, b)),
      look("cup", "石段を 見あげる", near(0, -1.6, .5)), look("torii", "とりいを 見る", near(0, -8, 1.2)), look("toro", "石灯籠を 見る", (x, z) => Math.abs(x) < 1.6 && z < -12 && z > -22),
      look("hekiga1", "壁画を 見る", (x, z) => x > -14.5 && x < -8.5 && z > -11.4 && z < -10), look("hekiga2", "壁画を 見る", (x, z) => x > -14.5 && x < -8.5 && z > -14 && z < -12.6),
      look("kagami", "かがみを のぞく", near(-28, -14, 1.3)), look("misu", "みすを 見る", near(-23.6, -5.6, .9)),
      look("akoya", "いずみを のぞく", near(-25, -25.6, 1)), look("netsu", "あつい いずみを 見る", near(-28, -36.4, 1.1)), look("niwa", "庭を 見る", near(-19.6, -28.4, 1.1)),
      look("sango2", "あかい サンゴを 見る", near(8.5, -12.4, 1)), look("hako", "たからばこを 見る", near(8, -10, 1.2)), look("tana", "たなを 見る", near(14, -14, 1.2)), look("tsubo2", "つぼを 見る", near(14.2, -11.2, .7)),
      look("saidan", "おそなえを 見る", near(8, -38.9, 1.2)), look("suzu", "鈴を 見あげる", near(0, -37.6, .9)), look("taiko", "たいこを 見る", near(10.6, -27.6, .8)), look("hashira", "はしらを 見る", near(-3.8, -33.2, .9)),
      look("gyokuza", "玉座を 見る", near(22, -28.4, .9)), look("kazari", "ほらがいの かざりを 見る", near(18.6, -28.6, .9)), look("kujira2", "壁画を 見る", near(21.2, -34.2, 1)), look("maku", "まくを 見る", near(20.8, -23.8, .8)),
      ...C.trig];
    return C.wrap({ trig, occ, tick: (t, dt, mp, me) => { for (const f of ticks) f(t, dt, mp, me); } });
  }

  /* ==== 第4層「クジラの ねどこ」（2026-12-19 つくりなおし。せかいかんに あう ものを たくさん。マップは 四角で なくて いい）
     コンセプト：深海の クジラの 寝室。とても 大きな ものの 怖さ。へやで くぎらない、くらくて ひろい 1つの どうくつ。おくに ねむる クジラの かげ。
     ならび（かべで くぎらない。ひろばが つながる）：石段（ついた ところ）→ 入り口の ひろば（マリンスノー・チョウチンアンコウ）→ まんなか（こもりうたの 石）→ おく「クジラの ねどこ」
       西に クジラの ほね（鯨骨生物群集）→ その おくに こおりの くぼみ（こおりづけの ほらがい）。東に ウミユリの にわ（メンダコ・グソクムシ）
     おいかけっこの セオリー（12/19 しらべた）：いきどまりの 1本みちを つくらない。ひろばには ぐるりと まわれる 島（ほね・石・こおり・クジラ）を おく。かくれる ところを ひろばごとに ちらす。
     めあて：こおりの くぼみの「こおりづけの ほらがい」を とって、クジラの あたまの まえで ふく → クジラが めを さます → 第4層 クリア。
     真水：海の 水が こおる とき、しおは こおりの そとへ おしだされる。ふるい 海の こおりが とけると、ほとんど 真水。ほらがいを とると こおりが とけて 真水が ながれ、あかい クラゲは かえって いく。 ==== */
  // 12/21 つくりなおし（うたの じゅんばんが わからない・まつ 時間が ながい・一方通行の 距離かせぎで 工夫の 余地が ない）。
  //   配置の 基準（ルールブック）：基準の 面積 1,000〜1,500㎡、赤 150㎡に 1・紫 80㎡に 1・かくれる ところ 100㎡に 1・一周できる 島 70㎡に 1・置き物 10〜15%。
  //   まんなかの ひろば（ハブ）から 4方向。こもりうたの 石は すきな じゅんばんで きける。石を きくと、その 近くの こおりの かべが とけて、ハブへの 近道が ひらく。
  //   クジラは よこむきに ねる（ねどこを 小さく）。ほらがいを とると 真水が ながれ、赤い クラゲは マミズクラゲに かわる（ゆっくり おいかけて くる）。
  const B3R = [["kai", [-3, 3, -4, 4]], ["iri", [-6, 6, -10, -4]], ["tw", [-20, -6, -10, -6]], ["te", [6, 20, -10, -6]], ["naka", [-9, 9, -26, -10]],
    ["hone", [-26, -14, -26, -10]], ["yuri", [14, 26, -26, -10]], ["sw", [-14, -9, -22, -18]], ["se", [9, 14, -22, -18]], ["n", [-3, 3, -34, -26]],
    ["nedoko", [-11, 11, -54, -34]], ["koori", [-23, -11, -46, -36]], ["kw", [-20, -16, -36, -26]]];
  // こおりの かべで とじた ちかみち（石を きくと ひらく）
  const B3SHUT = { sw: true, se: true, kw: true };
  // となりの へやへの 口（みちしるべの 光を 出す ところ）
  const B3J = [["kai", "iri", 0, -4], ["iri", "tw", -6, -8], ["iri", "te", 6, -8], ["iri", "naka", 0, -10], ["tw", "naka", -7.5, -10], ["te", "naka", 7.5, -10], ["tw", "hone", -17, -10], ["te", "yuri", 17, -10],
    ["naka", "sw", -9, -20], ["sw", "hone", -14, -20], ["naka", "se", 9, -20], ["se", "yuri", 14, -20], ["naka", "n", 0, -26], ["n", "nedoko", 0, -34], ["nedoko", "koori", -11, -41], ["hone", "kw", -18, -26], ["kw", "koori", -18, -36]];
  const B3 = {}; B3R.forEach(([k, r]) => { B3[k] = r; });
  const room4all = (x, z) => { for (const [k, r] of B3R) if (inR(r, x, z)) return k; for (const [k, r] of B3R) if (inR(r, x + .03, z + .03) || inR(r, x - .03, z - .03)) return k; return null; };   /* 12/21 へやの さかいめの 線の 上も あるける */
  const room4 = (x, z) => { const k = room4all(x, z); return k && B3SHUT[k] ? null : k; };
  Object.assign(LOOK, {
    dup: { t: "第3層への 石段", b: "上の ほうに、わだつみの もんの まるい あなが 見える。のぼれば、第3層に もどれるよ。" },
    dsnow: { t: "マリンスノー", b: "しろい つぶが、ゆきの ように ふって くる。これは「マリンスノー」。<br>海の 上の ほうで しんだ プランクトンや ちりが あつまって、ゆっくり しずんで くる ものなんだ。ふかい 海の いきものの たべものに なる。<br>……クジラの ねいきに あわせて、ゆらゆら ゆれて いる。" },
    dlamp: { t: "チョウチンアンコウ", b: "あたまの 先の ちょうちんが、ぼうっと 光って いる。<br>光って いるのは、ちょうちんの 中に すむ 小さな いきもの（はっこう バクテリア）。くらい 海で、光に よって きた えものを たべるんだ。" },
    dbone: { t: "クジラの ほね", b: "大むかしの クジラの ほね。家より 大きい。<br>クジラが しんで 海の そこに しずむと、その からだと ほねは、なん十年も たくさんの いきものの すみかや たべものに なる。これを「鯨骨生物群集（げいこつ せいぶつ ぐんしゅう）」という。ほんとうに ある 深海の けしき。" },
    dosedax: { t: "ホネクイハナムシ", b: "ほねに ついた あかい 花のような もの。「ホネクイハナムシ」という いきもの。<br>口も おなかも なくて、ほねに 根っこのような ものを のばして くらして いる。2002年に アメリカの 海で はじめて 見つかった。日本の 海にも いる。" },
    dtab1: { t: "こもりうたの 石（1）", b: "石に うたが ほって ある。むかしから 日本で うたわれて きた「江戸（えど）の こもりうた」だ。<br><br>「ねんねん ころりよ おころりよ<br>ぼうやは よい子だ ねんねしな」" },
    dtab2: { t: "こもりうたの 石（2）", b: "石に うたの つづきが ほって ある。<br><br>「ぼうやの おもりは どこへ いった<br>あの 山 こえて 里へ いった」<br><br>……クジラは ぐっすり ねむって いる。おこすには、うたより もっと 大きな 音が いりそう。" },
    dice: { t: "こおりの くぼみ", b: "つめたい！ どうくつの すみに、あおい こおりが かたまって いる。<br>海の 水が こおる とき、しおは こおりの そとへ おしだされる。だから ふるい 海の こおりが とけると、ほとんど <b>真水</b>（しおの ない 水）に なるんだ。" },
    dhora: { t: "こおりづけの ほらがい", b: "こおりの 中に、大きな まき貝が とじこめられて いる。<br>ホラガイは、むかしから ふえの ように ふいて ならす 貝。ぼおおー…と ひくい 音が とおくまで とどく。" },
    dwhale: { t: "ねむって いる クジラ", b: "大きな クジラが、しずかに ねむって いる。むねびれが とても ながい。<br>クジラは ねむって いる ときも、ときどき 海の 上へ いきを しに いかなくては いけない。マッコウクジラは、海の 中で たてに なって、すこしの あいだ ねむる ことが わかって いる。" },
    dmenda: { t: "メンダコ", b: "まるくて ひらべったい タコ「メンダコ」。あたまの 耳みたいな ものは、ひれ。<br>ふかい 海の そこで、ひれを ぱたぱた させて およぐ。" },
    dguso: { t: "ダイオウグソクムシ", b: "ダンゴムシの なかまで、ふかい 海に すむ 大きな いきもの。<br>なにも たべずに とても ながく いきられる。日本の 水族館では、5年いじょう たべなかった ことも あるんだ。" },
    dyuri: { t: "ウミユリ", b: "花みたいだけど、ほんとうは どうぶつ。ヒトデや ウニの なかま。<br>うでを ひろげて、ながれて くる 小さな たべものを つかまえる。大むかしから すがたが あまり かわって いない「いきた かせき」。" },
  });
  function build4(K) {
    const { THREE, S, root, put, M, SPH, CYL, CONE, BOX, G, obB: obB0, obC: obC0, mk, tex, noiseTex, rr, TAU, setSeed } = K;
    const ticks = [], occ = [], CANDS = []; setSeed(173);
    const OBL = [], OCL = [], obB = (a, b, c, d) => { obB0(a, b, c, d); OBL.push([a, b, c, d]); }, obC = (x, z, r) => { obC0(x, z, r); OCL.push([x, z, r]); };
    const glow = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.35, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
    const spr = (x, y, z, sz, col, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x, y, z); s.scale.set(sz, sz, 1); S.add(s); return s; };
    const emi = (col, e, k, i = .95) => M(col, { k: "yd" + k, p: { map: null, emissive: new THREE.Color(e), emissiveIntensity: i } });
    const live = (geo, m, x, y, z, par) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = false; (par || S).add(o); return o; };
    const Y0 = .5, WH2 = 2.7;
    /* ---- ざいりょう ---- */
    const ROCKW = M("#ffffff", { k: "ydrock", p: { map: noiseTex("#4a5270", (g, Z) => { for (let i = 0; i < 60; i++) { g.fillStyle = ["#525a7a", "#424a66", "#565e80", "#3e4660"][i % 4]; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(10, 30), rr(6, 16), rr(0, 3), 0, TAU); g.fill(); }
      for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(150,170,230," + rr(.08, .22) + ")"; g.beginPath(); g.ellipse(rr(0, Z), rr(Z * .5, Z), rr(2, 8), rr(2, 5), 0, 0, TAU); g.fill(); } }, 128), roughness: .95 }, uvs: .5 });
    const SAND = M("#ffffff", { k: "ydsand", p: { map: noiseTex("#626a80", (g, Z) => { for (let i = 0; i < 420; i++) { g.fillStyle = "rgba(" + (rr(0, 1) < .5 ? "170,176,196," : "56,60,80,") + rr(.15, .4) + ")"; g.fillRect(rr(0, Z), rr(0, Z), 2, 2); } }, 256), roughness: 1 }, uvs: .22 });
    const FROST = M("#ffffff", { k: "ydfrost", p: { map: noiseTex("#8aa4c4", (g, Z) => { for (let i = 0; i < 300; i++) { g.fillStyle = "rgba(230,244,255," + rr(.1, .35) + ")"; g.fillRect(rr(0, Z), rr(0, Z), rr(2, 5), rr(1, 3)); } }, 256), roughness: .6 }, uvs: .22 });
    const STONE = M("#727a94"), ROCK = M("#56607a"), DARKV = M("#080a14", { k: "yddark", p: { map: null, roughness: 1 } }), TRIM = M("#666e88"), BONE = M("#d8d0bc", { k: "ydbone", p: { map: null, roughness: .9 } }),
      CANDLE = emi("#e8f0ff", "#8ab0ff", "can", .8), OSE = emi("#d8504a", "#a02a2a", "ose", .4), ICE = new THREE.MeshStandardMaterial({ color: "#bfe6ff", transparent: true, opacity: .62, roughness: .15, emissive: new THREE.Color("#3a7ac8"), emissiveIntensity: .35, depthWrite: false });
    /* ---- ゆか ---- */
    put(BOX(240, .2, 240), DARKV, 0, Y0 - .45, -30, { cast: false, ground: true });
    const floorR = (x0, x1, z0, z1, m) => put(BOX(x1 - x0, .3, z1 - z0), m, (x0 + x1) / 2, Y0 - .15, (z0 + z1) / 2, { cast: false, ground: true });
    for (const [k, r] of B3R) floorR(r[0], r[1], r[2], r[3], k === "koori" ? FROST : SAND);
    /* ---- かべ：へやの そとがわ だけ。ちかみちの ところも かべは つくらず、こおりの かべで ふさぐ ---- */
    const walk = (x, z) => !!room4all(x, z);
    const seg = (horiz, c, a0, a1) => { for (let a = a0; a < a1 - .01; a += 8) { const b = Math.min(a1, a + 8), L = b - a, m = (a + b) / 2;
        const P = (geo, mat, y, o) => horiz ? put(geo, mat, m, y, c, o) : put(geo, mat, c, y, m, o);   // 12/21 8mごと・ふちは かげ なし（マップが ひろく なっても 重く しない）
         const D = (w, h, t) => horiz ? BOX(w, h, t) : BOX(t, h, w);
        P(D(L, WH2, WT), ROCKW, Y0 + WH2 / 2); P(D(L + .02, .16, WT + .14), TRIM, Y0 + WH2 + .02, { cast: false });
        const bx = horiz ? [a, b, c - WT / 2, c + WT / 2] : [c - WT / 2, c + WT / 2, a, b]; obB(...bx); occ.push(bx); }
      [a0, a1].forEach(e => horiz ? put(BOX(WT + .1, WH2 + .04, WT + .1), ROCKW, e, Y0 + WH2 / 2, c) : put(BOX(WT + .1, WH2 + .04, WT + .1), ROCKW, c, Y0 + WH2 / 2, e)); };
    for (let c = -27; c <= 27; c++) { let st = null, cm = false; for (let z = -55; z <= 5; z++) { const w = z < 5 && walk(c - .5, z + .5) !== walk(c + .5, z + .5); if (w !== cm) { if (cm) seg(false, c, st, z); st = z; cm = w; } } }
    for (let c = -55; c <= 5; c++) { let st = null, cm = false; for (let x = -27; x <= 27; x++) { const w = x < 27 && walk(x + .5, c - .5) !== walk(x + .5, c + .5); if (w !== cm) { if (cm) seg(true, c, st, x); st = x; cm = w; } } }
    const moss = (x, z) => { put(SPH(.18, 8, 6), CANDLE, x, Y0 + 1.9, z, { cast: false }); CANDS.push(spr(x, Y0 + 1.95, z, 1.5, "#8ab0ff", .4)); };
    [[-2.6, 3.6], [2.6, 3.6], [-5.6, -4.4], [5.6, -4.4], [-19.6, -6.4], [19.6, -6.4], [-25.6, -18], [25.6, -18], [-8.6, -25.6], [8.6, -25.6], [-10.6, -53.6], [10.6, -53.6], [10.6, -34.4], [-22.6, -45.6]].forEach(a => moss(...a));
    const rock = (x, z, s = 1, obs = true) => { put(G("ydrk", () => new THREE.DodecahedronGeometry(1, 0)), ROCK, x, Y0 + .5 * s, z, { s: [1.2 * s, .9 * s, 1.1 * s], r: [rr(0, 1), rr(0, 3), 0] }); if (obs) obC(x, z, 1.1 * s); };
    const spike = (x, z, h = 2.2) => { put(CONE(.6, h, 7), ROCK, x, Y0 + h / 2, z); obC(x, z, .65); };   // 石じゅん（下から のびた 石の はしら）
    /* ---- 石段（第3層へ もどる） ---- */
    for (let i = 0; i < 9; i++) put(BOX(4, .3 * (i + 1), .38), STONE, 0, Y0 + .15 * (i + 1), .6 + i * .38);
    obB(-2, 2, .4, 4); [-2.2, 2.2].forEach(x => put(BOX(.16, 1, 3.6), M("#363c54"), x, Y0 + 1.5, 2.2, { r: [Math.atan2(2.7, 3.4), 0, 0] }));
    const FISH = M("#3e3a4c"), LURE = emi("#fff4c8", "#ffd870", "lure", 1.1);
    const angler = (x, z, ry, ph) => { const g = new THREE.Group(); g.position.set(x, Y0 + 2.2, z); g.rotation.y = ry; S.add(g);
      live(G("ydafb", () => new THREE.SphereGeometry(.5, 14, 10)), FISH, 0, 0, 0, g).scale.set(1, .85, 1.15); live(G("ydaft", () => new THREE.ConeGeometry(.28, .5, 8)), FISH, 0, 0, -.72, g).rotation.x = -Math.PI / 2;
      live(G("ydafm", () => new THREE.BoxGeometry(.5, .06, .08)), M("#e8e0d0"), 0, -.12, .55, g); [-.18, .18].forEach(dx => live(G("ydafe", () => new THREE.SphereGeometry(.05, 8, 6)), M("#f0f0f0"), dx, .16, .5, g));
      const st = live(G("ydafs", () => new THREE.CylinderGeometry(.02, .02, .6, 5)), FISH, 0, .55, .3, g); st.rotation.x = .7; live(G("ydafl", () => new THREE.SphereGeometry(.08, 10, 8)), LURE, 0, .78, .55, g);
      const lg = spr(x, Y0 + 3, z, 1.8, "#ffe090", .5); CANDS.push(lg);
      ticks.push(t => { g.position.y = Y0 + 2.2 + Math.sin(t * .7 + ph) * .2; g.position.x = x + Math.sin(t * .2 + ph) * 1.5; g.rotation.y = ry + Math.sin(t * .3 + ph) * .4; lg.position.set(g.position.x + Math.sin(g.rotation.y) * .55, g.position.y + .78, g.position.z + Math.cos(g.rotation.y) * .55); }); };
    angler(-14, -8, .6, 0); angler(4, -14, -2.4, 2); angler(-6, -50, .3, 4); angler(8, -40, -2, 1); angler(21, -16, 1.4, 3);
    /* ---- マリンスノー（クジラの ねいきに あわせて ゆれる） ---- */
    const snow = []; for (let i = 0; i < 80; i++) snow.push({ s: spr(0, 0, 0, rr(.12, .22), "#f4f8ff", .7), x: rr(-24, 24), z: rr(-52, 2), t: rr(0, 8), v: rr(.25, .45) });
    ticks.push((t, dt) => { const br = Math.sin(t * .45); snow.forEach(o => { o.t += dt * o.v; const u = o.t % 8 / 8; o.s.position.set(o.x + Math.sin(o.t * 1.3) * .3 + br * .5, Y0 + 3.6 - u * 3.5, o.z + br * .3); o.s.material.opacity = .6 * Math.min(1, u * 5) * Math.min(1, (1 - u) * 5); }); });
    /* ---- まんなか（ハブ）：こもりうたの 石 1まいと、まわれる 島 ---- */
    const TABM = M("#ffffff", { k: "ydtab", p: { map: (() => { const [c, g] = mk(256, 160); g.fillStyle = "#6a7290"; g.fillRect(0, 0, 256, 160); g.strokeStyle = "rgba(200,220,255,.55)"; g.lineWidth = 4; g.lineCap = "round";
      for (let r = 0; r < 4; r++) { let x = 24; while (x < 232) { const w = rr(8, 22); g.beginPath(); g.moveTo(x, 34 + r * 30); g.lineTo(x + w, 34 + r * 30 + rr(-3, 3)); g.stroke(); x += w + rr(6, 12); } }
      g.strokeStyle = "rgba(200,220,255,.4)"; g.beginPath(); g.moveTo(30, 150); g.bezierCurveTo(80, 120, 170, 120, 226, 150); g.stroke(); return tex(c); })(), roughness: .9 } });
    const tabG = [], UTA = [[-20, -25.4], [20, -25.4], [0, -18.6], [-6, -37.4]], UTN = ["クジラの ほね", "ウミユリの にわ", "まんなかの ひろば", "クジラの ねどこ"];
    const heard = [false, false, false, false]; let sung = 0, sing = -1, prog = 0, got = false;
    const tablet = (x, Z) => { put(BOX(3, .4, 1), STONE, x, Y0 + .2, Z); put(BOX(2.6, 1.8, .5), TABM, x, Y0 + 1.3, Z, { own: false }); put(BOX(2.7, .14, .6), TRIM, x, Y0 + 2.24, Z); obB(x - 1.5, x + 1.5, Z - .5, Z + .5);
      const i = tabG.length, tg = spr(x, Y0 + 1.3, Z + .4, 3, "#8ab0ff", .18); tabG.push(tg); ticks.push(t => { const on = heard[i] || sing === i; tg.material.color.set(on ? "#ffe08a" : "#8ab0ff"); tg.material.opacity = (on ? .4 : .12) + (sing === i ? .2 : .06) * Math.sin(t * (sing === i ? 4 : .5) + x); }); };
    UTA.forEach(u => tablet(...u));
    rock(-4.6, -21.6, 1.6); rock(4.6, -21.6, 1.6); rock(-5.6, -13.4, 1.1); rock(5.6, -14.6, 1.1); spike(0, -23.4, 2.4); spike(-1.6, -14, 1.8);
    /* ---- 西：クジラの ほね（鯨骨生物群集。ぐるりと まわれる 島） ---- */
    const HBX = -20;
    for (let i = 0; i < 9; i++) { const z = -12.4 - i * 1.1; put(BOX(.9, .55, .7), BONE, HBX, Y0 + .28, z, { r: [0, rr(-.15, .15), 0] }); }
    for (let i = 0; i < 4; i++) { const z = -13 - i * 2; [-1, 1].forEach(s => put(G("ydrib", () => new THREE.TorusGeometry(1.5, .11, 6, 14, Math.PI * .55)), BONE, HBX + s * .2, Y0 + .05, z, { r: [0, s > 0 ? 0 : Math.PI, Math.PI * .02], s: [1, 1.1 - i * .06, 1] })); }
    put(SPH(1.3, 12, 8), BONE, HBX, Y0 + .5, -22.2, { s: [1.3, .5, 1.1] });
    obB(HBX - 2, HBX + 2, -21, -11.6); obB(HBX - 1.7, HBX + 1.7, -23.4, -21);
    for (let i = 0; i < 20; i++) { const z = rr(-21, -12), x = HBX + rr(-.4, .4); put(CYL(.02, .02, .25, 4), OSE, x, Y0 + .6, z); put(SPH(.07, 6, 4), OSE, x, Y0 + .76, z); }
    const og = spr(HBX, Y0 + .8, -17, 6, "#ff8a7a", .12); ticks.push(t => { og.material.opacity = .08 + .05 * Math.sin(t * .6); });
    rock(-24.6, -21.2, 1.1); rock(-15.4, -13.4, 1); rock(-24.8, -15, 1);
    /* ---- 北西：こおりの くぼみ（ほらがい） ---- */
    const iceB = (x, z, w, h, d, ry = 0) => { const o = live(BOX(w, h, d), ICE, x, Y0 + h / 2, z); o.rotation.y = ry; o.renderOrder = 1; obC(x, z, Math.max(w, d) * .55); return o; };
    iceB(-20.6, -39.6, 2.2, 1.5, 1.8, .2); iceB(-14, -43.4, 1.6, 1.4, 1.6, -.3); iceB(-15, -38.6, 1.2, 1.2, 1.2, .5);
    const HX = -18, HZ = -43.6; const shellG = new THREE.Group(); shellG.position.set(HX, Y0, HZ); S.add(shellG);
    const iceBig = live(BOX(2.2, 1.7, 1.6), ICE, 0, .85, 0, shellG); iceBig.renderOrder = 1; obB(HX - 1.1, HX + 1.1, HZ - .8, HZ + .8);
    const HORA = M("#f0d8b8", { k: "ydhora", p: { emissive: new THREE.Color("#a86a3a"), emissiveIntensity: .25 } }), HORA2 = M("#b8784a");
    const hora = new THREE.Group(); hora.position.set(0, .95, 0); hora.rotation.set(.2, .6, -.3); shellG.add(hora);
    for (let i = 0; i < 6; i++) { const r = .42 - i * .06; live(G("ydhs" + i, () => new THREE.SphereGeometry(r, 12, 8)), i % 2 ? HORA2 : HORA, (i - 2.5) * .16, 0, 0, hora).scale.set(1.1, .9, .9); }
    live(G("ydhc", () => new THREE.ConeGeometry(.12, .45, 8)), HORA, -.62, 0, 0, hora).rotation.z = Math.PI / 2;
    const hg = spr(HX, Y0 + 1.2, HZ, 2.4, "#bfe6ff", .45);
    ticks.push(t => { hg.material.opacity = shellG.visible ? .3 + .15 * Math.sin(t * 1.2) : 0; });
    const melt = []; for (let i = 0; i < 10; i++) melt.push({ s: spr(HX, Y0, HZ, .18, "#bfe6ff", 0), t: rr(0, 1), v: rr(.6, 1) });   // とけた 真水の しずく
    /* ---- こおりの かべ（ちかみち）：石の うたを きくと とける ---- */
    const SHUTW = { sw: [-11.5, -20, 5, 4], se: [11.5, -20, 5, 4], kw: [-18, -31, 4, 10] }, OPENBY = ["sw", "se", null, "kw"], shutG = {};
    for (const k in SHUTW) { const [x, z, w, d] = SHUTW[k], g = new THREE.Group(); g.position.set(x, Y0, z); S.add(g); shutG[k] = g;
      const b = live(BOX(w, 2.4, d), ICE, 0, 1.2, 0, g); b.renderOrder = 1; for (let i = 0; i < 5; i++) live(BOX(rr(.6, 1.1), rr(.5, 1), rr(.6, 1.1)), ICE, rr(-w / 2, w / 2), 2.4 + rr(0, .3), rr(-d / 2, d / 2), g).rotation.y = rr(0, 3); }
    const openAnim = []; ticks.push((t, dt) => { for (const o of openAnim) { o.k = Math.min(1, o.k + dt * .6); o.g.scale.y = Math.max(.001, 1 - o.k); o.g.visible = o.k < 1; } });
    const shut = () => { for (const k in SHUTW) { B3SHUT[k] = true; shutG[k].visible = true; shutG[k].scale.y = 1; } openAnim.length = 0; };
    const openW = (k, anim) => { if (!k || !B3SHUT[k]) return; B3SHUT[k] = false; if (anim) openAnim.push({ g: shutG[k], k: 0 }); else shutG[k].visible = false; };
    /* ---- 東：ウミユリの にわ（メンダコ・グソクムシ） ---- */
    const WD = M("#2a3046");
    const MEN = M("#f8a888", { k: "ydmen" }), MEN2 = M("#ffc8b0");
    const menda = (x, z, ph) => { const g = new THREE.Group(); g.position.set(x, Y0, z); S.add(g);
      live(G("ydmb", () => new THREE.SphereGeometry(.7, 16, 8, 0, TAU, 0, Math.PI / 2)), MEN, 0, .05, 0, g).scale.set(1, .55, 1); live(G("ydmr", () => new THREE.CylinderGeometry(.78, .82, .08, 16)), MEN2, 0, .06, 0, g);
      [-1, 1].forEach(s => { const e = live(G("ydme", () => new THREE.SphereGeometry(.16, 10, 8)), MEN, s * .34, .44, 0, g); e.scale.set(.7, 1, .5); e.rotation.z = -s * .4; });
      [-1, 1].forEach(s => live(G("ydmy", () => new THREE.SphereGeometry(.05, 8, 6)), WD, s * .2, .3, .5, g));
      ticks.push(t => { g.position.y = Y0 + 1 + Math.max(0, Math.sin(t * .8 + ph)) * .8; g.children[2].rotation.z = -.4 + Math.sin(t * 5 + ph) * .3; g.children[3].rotation.z = .4 - Math.sin(t * 5 + ph) * .3; }); };
    const GUS = M("#c8c0d8", { k: "ydgus" }), GUS2 = M("#a89cc0");
    const guso = (x, z, ry, ph) => { const g = new THREE.Group(); g.position.set(x, Y0, z); g.rotation.y = ry; S.add(g);
      for (let i = 0; i < 7; i++) live(G("ydgs", () => new THREE.SphereGeometry(.5, 12, 8, 0, TAU, 0, Math.PI / 2)), i % 2 ? GUS2 : GUS, 0, .02, (i - 3) * .26, g).scale.set(1 - Math.abs(i - 3) * .07, .7, .42);
      [-1, 1].forEach(s => live(G("ydgy", () => new THREE.SphereGeometry(.07, 8, 6)), WD, s * .26, .2, .9, g)); obC(x, z, .9);
      ticks.push(t => { g.position.x = x + Math.sin(t * .15 + ph) * .3; }); };
    const YU = M("#e8d8b8", { k: "ydyu" }), YU2 = M("#b88ab8");
    const umiyuri = (x, z, h, ph) => { const g = new THREE.Group(); g.position.set(x, Y0, z); S.add(g); live(CYL(.05, .07, h, 6), YU, 0, h / 2, 0, g);
      const top = new THREE.Group(); top.position.y = h; g.add(top); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, arm = live(G("ydya", () => new THREE.CylinderGeometry(.02, .04, .8, 5)), YU2, Math.cos(a) * .3, .2, Math.sin(a) * .3, top); arm.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9); }
      ticks.push(t => { top.rotation.y = t * .2 + ph; g.rotation.z = Math.sin(t * .5 + ph) * .06; }); };
    rock(24.2, -21.6, 1.1); rock(15.4, -13.4, 1); rock(19.4, -17.6, 1.2); rock(19.6, -22.6, 1);
    menda(20, -21.4, 0); menda(18.6, -14, 2.5); guso(24.4, -12.2, .4, 0);
    [[24.2, -15.4, 1.8], [25, -16.6, 1.4], [23.6, -14.2, 1.2], [25.2, -14.4, 1.6]].forEach(([x, z, h], i) => umiyuri(x, z, h, i)); obC(24.4, -15.4, 1);
    /* ---- おく：クジラの ねどこ（わだつみの クジラ。よこむきに ねて いる。あたまは 東） ---- */
    const WB = M("#56688e", { k: "ydwb2" }), WW = M("#b8c0d4", { k: "ydww2" }), WXS = 1, WX = -2.4, WZ = -46;
    const whale = new THREE.Group(); whale.position.set(WX, Y0, WZ); whale.rotation.y = -Math.PI / 2; whale.scale.setScalar(WXS); S.add(whale);
    const body = live(G("ydwbody", () => new THREE.SphereGeometry(1, 24, 16)), WB, 0, 1.55, 0, whale); body.scale.set(2.3, 1.45, 8.2);
    live(G("ydwbel", () => new THREE.SphereGeometry(1, 24, 12, 0, TAU, Math.PI * .55, Math.PI * .45)), WW, 0, 1.6, -.4, whale).scale.set(2.15, 1.4, 7.4);
    const fins = [-1, 1].map(s => { const f = new THREE.Group(); f.position.set(s * 2, 1.1, -4.6); whale.add(f); const m = live(G("ydwfin", () => new THREE.SphereGeometry(1, 14, 8)), WW, s * 1.5, 0, 1.2, f); m.scale.set(1.7, .16, .55); m.rotation.y = s * .55; return f; });
    const fluke = new THREE.Group(); fluke.position.set(0, 1.5, 8); whale.add(fluke);
    [-1, 1].forEach(s => { const m = live(G("ydwfl", () => new THREE.SphereGeometry(1, 14, 8)), WB, s * 1.3, 0, .6, fluke); m.scale.set(1.6, .14, .7); m.rotation.y = -s * .4; });
    live(G("ydwdor", () => new THREE.ConeGeometry(.35, .7, 8)), WB, 0, 3, 4.2, whale).rotation.x = .5;
    const eyes = [-1, 1].map(s => { const e = live(G("ydweye", () => new THREE.SphereGeometry(.2, 12, 8)), M("#d8e0f4"), s * 1.75, 1.85, -5.8, whale); e.scale.set(1.2, .12, 1); return e; });   // ねて いる ときは ほそい 目（くらい からだでも 見える 色）
    const blow = []; for (let i = 0; i < 6; i++) blow.push({ s: spr(0, 0, 0, .4, "#cfe8ff", 0), t: i * .8 });   // ねいきの あわ
    const HEADX = WX + 8.2 * WXS;   // あたまの 先（x）
    for (let x = WX - 8 * WXS; x <= HEADX - .6; x += 1.4) { const k = 1 - Math.abs(x - WX) / (8.2 * WXS); obC(x, WZ, (.9 + 1.6 * Math.sqrt(Math.max(0, k))) * WXS); }
    obC(WX + 4.6 * WXS, WZ - 4.6, 1.3); obC(WX + 4.6 * WXS, WZ + 4.6, 1.3);
    const whg = spr(WX, Y0 + 2.6, WZ, 20, "#4a6aa8", .1); ticks.push(t => { whg.material.opacity = .07 + .04 * Math.sin(t * .45); });
    rock(-9.6, -40.4, 1.4); rock(8.6, -52, 1.4); rock(8.4, -37.4, 1.1); rock(5, -40.2, 1.3); spike(-9, -52.2, 2.2); spike(3.4, -36.4, 1.8);
    let awake = 0, waking = false, cleared = K.at === "ddown";   // cleared：「クリア」の ページが 出たあと（それまでは クジラに のれない。12/21）
    ticks.push((t, dt) => { const br = Math.sin(t * .45); body.scale.y = 1.45 + br * .04; body.scale.x = 2.3 + br * .03;
      if (waking) awake = Math.min(1, awake + dt * .6);
      eyes.forEach(e => { e.scale.y = .12 + awake * .88; }); fins.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * (Math.sin(t * (waking ? 1.6 : .3)) * (waking ? .25 : .04)); });
      fluke.rotation.x = Math.sin(t * (waking ? 1.2 : .25)) * (waking ? .25 : .05); whale.position.y = Y0 + awake * .6 + (waking ? Math.sin(t * 1.4) * .1 : 0);
      blow.forEach(o => { o.t += dt * .5; const u = o.t % 5 / 5; o.s.position.set(WX + 4.6 * WXS + Math.sin(o.t) * .2, Y0 + 4.4 + u * 2.6, WZ); o.s.material.opacity = .45 * Math.min(1, u * 5) * (1 - u); }); });
    /* ---- あわ ---- */
    const bub = []; for (let i = 0; i < 14; i++) bub.push({ s: spr(0, 0, 0, .22, "#cfe8ff", .6), x: rr(-24, 24), z: rr(-52, 2), t: rr(0, 6), v: rr(.4, .8) });
    ticks.push((t, dt) => bub.forEach(b => { b.t += dt * b.v; const u = b.t % 6 / 6; b.s.position.set(b.x + Math.sin(b.t * 2) * .15, Y0 + .3 + u * 3, b.z); b.s.material.opacity = .5 * Math.min(1, u * 6) * (1 - u); }));
    /* ==== しくみ（第1層と おなじ core） ==== */
    // 12/21 さわられた ときに もどる ところ：石の 前では なく、その 石で ひらいた ちかみちの 中（見まわりの 道と 赤の もちばから はなれた ところ）
    // 12/21 かくれる ところ（ぱっと 見て わからない）。かくれられる 岩・ほね・こおりには、ほのかに 光る みどりの こけと、足もとの 光の わ。近づくと 明るく なる
    const H4 = [["いわかげに かくれる", -4.6, -19.6, .9, -4.6, -21.6, -4.6, -19.5], ["いわかげに かくれる", 4.6, -19.6, .9, 4.6, -21.6, 4.6, -19.5], ["いわかげに かくれる", -5.6, -11.6, .9, -5.6, -13.4, -5.6, -11.5],
        ["ほねの かげに かくれる", -22.6, -15, .9, -21, -15, -22.7, -15], ["ほねの かげに かくれる", -17.4, -18.4, .9, -19, -18.4, -17.3, -18.4], ["いわかげに かくれる", -22.8, -21.2, .9, -24.6, -21.2, -22.7, -21.2],
        ["ウミユリの かげに かくれる", 22.6, -15.4, .9, 24.4, -15.4, 22.5, -15.4], ["いわかげに かくれる", 22.4, -21.6, .9, 24.2, -21.6, 22.3, -21.6], ["いわかげに かくれる", 15.4, -15.4, .9, 15.4, -13.4, 15.4, -15.5],
        ["いわかげに かくれる", -9.6, -38.6, .9, -9.6, -40.4, -9.6, -38.5], ["いわかげに かくれる", 8.4, -39.4, .9, 8.4, -37.4, 8.4, -39.5], ["いわかげに かくれる", 8.6, -50, .9, 8.6, -52, 8.6, -49.9],
        ["こおりの かげに かくれる", -20.6, -41.6, .9, -20.6, -39.6, -20.6, -41.7], ["こおりの かげに かくれる", -14, -41.4, .9, -14, -43.4, -14, -41.3]];
    const RINGM = new THREE.MeshBasicMaterial({ color: "#6affc0", transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const MOSS = M("#9affd8", { k: "ydhmoss", p: { map: null, emissive: new THREE.Color("#2affa8"), emissiveIntensity: 1.2 } });
    const hmk = H4.map(([, tx, tz, , hx, hz]) => { const ux = tx - hx, uz = tz - hz, ul = Math.hypot(ux, uz) || 1, fx = hx + ux / ul * 1.05, fz = hz + uz / ul * 1.05;   // 岩の 手前がわ（かくれる 口）
      const g = spr(fx, Y0 + .9, fz, 2.4, "#5affb8", .3), m = new THREE.Mesh(G("ydhring", () => new THREE.RingGeometry(.48, .7, 28)), RINGM.clone());
      m.rotation.x = -Math.PI / 2; m.position.set(tx, Y0 + .04, tz); m.visible = false; S.add(m);   /* 12/21 みどりの わは やめる（貝がらに） */
      for (let i = 0; i < 7; i++) { const a = rr(-.9, .9), c = Math.cos(a), sn = Math.sin(a); put(SPH(rr(.1, .16), 6, 4), MOSS, hx + (ux / ul * c - uz / ul * sn) * rr(.85, 1.1), Y0 + rr(.15, 1.3), hz + (uz / ul * c + ux / ul * sn) * rr(.85, 1.1)); }
      return { g, m, x: hx, z: hz }; });
    ticks.push((t, dt, mp) => { for (const o of hmk) { const d = mp ? Math.hypot(mp.x - o.x, mp.z - o.z) : 99, k = Math.max(0, Math.min(1, (9 - d) / 6)), p = .5 + .5 * Math.sin(t * 1.6 + o.x);
      o.g.material.opacity = .22 + .3 * k + .08 * p; o.m.material.opacity = (.3 + .55 * k) * (.7 + .3 * p); } });
    const CHK4 = [[-11.5, -20], [11.5, -20], [0, -15.6], [-18, -31]];
    const fromBelow = K.at === "ddown", DOOR4 = fromBelow ? [HEADX + 2.4, WZ] : [0, -2.6], SEC = 8, SECI = 12;   // 12/21 まつ 時間を みじかく（石 20→8びょう、こおり 30→12びょう）
    shut(); if (fromBelow) { heard.fill(true); sung = 4; got = true; for (const k in SHUTW) openW(k, false); }   // 第5層から もどって きた ときは、クジラは おきた まま
    // みちしるべ：へやの つながり（とじた ちかみちは とおらない）で、つぎの 口に 光を 出す
    const hops = (a, b) => { if (a === b) return [0, null]; const prev = { [a]: null }, q = [a]; while (q.length) { const r = q.shift(); if (r === b) break; for (const j of B3J) for (const [u, v] of [[j[0], j[1]], [j[1], j[0]]]) if (u === r && !B3SHUT[v] && !(v in prev)) { prev[v] = [u, j]; q.push(v); } }
      if (!(b in prev)) return [99, null]; let n = 0, c = b, first = null; while (prev[c]) { first = prev[c][1]; c = prev[c][0]; n++; } return [n, first]; };
    const nextGoal = () => { if (got) return [HEADX + 2.4, WZ]; if (sung >= 4) return [HX, HZ + 1.7]; const me = C.G3.me, rm = me ? room4(me.pos.x, me.pos.z) : null; let best = null, bn = 1e9;
      UTA.forEach((u, i) => { if (heard[i]) return; const n = rm ? hops(rm, room4(u[0], u[1] + 1.6))[0] : 0, d = me ? Math.hypot(me.pos.x - u[0], me.pos.z - u[1]) / 100 : 0; if (n + d < bn) { bn = n + d; best = [u[0], u[1] + 1.6]; } }); return best; };
    const C = core(K, { Y0, room: room4, ROOMS: B3, OBL, OCL, CANDS, CANDLE, ticks, door: DOOR4, dripMin: 2, dripMax: 5, flee: () => C.G3.key, get lostMsg() { return got ? "ほらがいは、ちゃんと もって いるよ。" : sung ? "きいた うた（" + sung + "／4）と ひらいた ちかみちは、なくならないよ。" : "石の うたを さがそう。"; },
      goal: () => { if (waking || sing >= 0) return null; const g = nextGoal(), me = C.G3.me; if (!g || !me) return g;
        const a = room4(me.pos.x, me.pos.z) || room4all(me.pos.x, me.pos.z), b = room4(g[0], g[1]); if (!a || a === b) return g; const h = hops(a, b); return h[1] ? [h[1][2], h[1][3]] : g; },
      // 12/21 配置の 基準どおり（基準の 面積 1,400㎡）：赤 9・紫 18・かくれる ところ 14・島 20いじょう・置き物 10〜15%（第1層の ものさし）。どれも 島の まわりを ぐるりと
      paths: [[[[-4.6, -5.4], [4.6, -5.4], [4.6, -8.6], [-4.6, -8.6]], 1.3, [0]],   // 入り口
        [[[-7.6, -11.4], [7.6, -11.4], [7.6, -24.6], [-7.6, -24.6]], 1.4, [0, .34, .67]],   // まんなか（ハブ）
        [[[-23.2, -11.2], [-17, -11.2], [-17, -24.4], [-23.2, -24.4]], 1.35, [0, .5]],   // クジラの ほね
        [[[17, -11.2], [22.6, -11.2], [22.6, -24.4], [17, -24.4]], 1.35, [0, .34, .67]],   // ウミユリの にわ
        [[[-9.6, -36.6], [9.6, -36.6]], 1.4, [0, .5]], [[[-9.6, -52.8], [9.6, -52.8]], 1.4, [.25, .75]],   // クジラの ねどこ（まえと うしろ）
        [[[-22.2, -37.2], [-12.2, -37.2], [-12.2, -45.2], [-22.2, -45.2]], 1.3, [0, .5]],   // こおりの くぼみ
        [[[-18.6, -8], [-7.4, -8]], 1.2, [0]], [[[7.4, -8], [18.6, -8]], 1.2, [.5]], [[[0, -27.2], [0, -32.8]], 1, [0]]],   // ほそい みち
      reds: [["naka", [-6.4, -20]], ["naka", [6.4, -24.4]], ["hone", [-24.4, -12]], ["hone", [-15.6, -24.6]], ["yuri", [24.4, -24.6]], ["yuri", [15.6, -11.4]], ["nedoko", [-9, -36.2]], ["nedoko", [9.2, -48]], ["koori", [-21.6, -44.6]]],
      help: { id: "yskHelpB3b:", t: "クジラの ねどこの ひみつ", b: "いちばん おくで、大きな " + cB("クジラ") + "が ねむって いる。<br>クジラを おこす " + cY("ほらがい") + "は、" + cB("こおりの くぼみ") + "の こおりの 中。<br>" + cY("こもりうたの 石") + " 4まいの うたを きくと、こおりが ゆるむよ。" + cY("すきな じゅんばん") + "で だいじょうぶ。<br>石の うたを きくと、ちかくの " + cB("こおりの かべ") + "が とけて、まんなかへの ちかみちが ひらく。<br>うたは 石の " + cY("すぐ そば") + "に いないと きこえない。かくれて いる あいだは とまるけど、へらないよ。<br>光の はしらが、いちばん ちかい 石を おしえて くれる。<br>" + cB("みどりに 光る こけ") + "の ある 岩・ほね・こおりには、" + cY("かくれられる") + "よ。" },
      hides: H4, hideMk: false,   /* 口の 光は 出さない（光る コケが ある）。貝がらと 魚は 出す */
      onReset: () => { sing = -1; prog = 0; shellG.visible = !got; if (got) C.G3.key = true; melt.forEach(o => { o.s.material.opacity = 0; }); },
      ambient: (t, dt) => { if (!shellG.visible) melt.forEach(o => { o.t += dt * o.v; const u = o.t % 1; o.s.position.set(HX + Math.sin(o.t * 7) * .6, Y0 + 1.4 - u * 1.3, HZ + 1 + Math.cos(o.t * 5) * .3); o.s.material.opacity = .6 * (1 - u); }); } });
    const { G3, SND, page } = C; if (fromBelow) { shellG.visible = false; G3.key = true; C.vanish(); waking = true; awake = 1; }
    const song = () => { const A = K.snd && K.snd(); if (!A) return; const AC = A.AC, t0 = AC.currentTime;   // ザトウクジラの うたの ような、ひくく のびる 声
      [[0, 180, 260, 1.6], [1.5, 260, 150, 1.8], [3.1, 140, 320, 1.2], [4.2, 320, 210, 2]].forEach(([d, f0, f1, L]) => { const o = AC.createOscillator(), g = AC.createGain(), at = t0 + .5 + d; o.type = "sine";
        o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + L); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(.16, at + .3); g.gain.exponentialRampToValueAtTime(.0008, at + L); o.connect(g).connect(A.out); o.start(at); o.stop(at + L + .05); }); };
    const horn = () => { const A = K.snd && K.snd(); if (!A) return; const AC = A.AC, at = AC.currentTime; [110, 220].forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = i ? "sine" : "triangle";
      o.frequency.setValueAtTime(f * .96, at); o.frequency.linearRampToValueAtTime(f, at + .3); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(i ? .06 : .14, at + .25); g.gain.linearRampToValueAtTime(.0008, at + 2); o.connect(g).connect(A.out); o.start(at); o.stop(at + 2.05); }); };   // ぼおおー
    const near = (x, z, r) => (a, b) => Math.hypot(a - x, b - z) < r, look = (k, act, test) => ({ key: "look:" + k, act, run: done => openLook(root, k, done), test });
    // うたを きく／こおりを とかす：ちかくに いる あいだだけ すすむ（はなれると とまる。へらない）。さわられると その 石だけ やりなおし
    const bar = document.createElement("div"); bar.style.cssText = "position:absolute;left:50%;top:27%;transform:translateX(-50%);z-index:26;pointer-events:none;display:none;width:min(62%,250px);background:rgba(30,26,50,.85);color:#ffe9b0;border-radius:14px;padding:7px 12px;text-align:center;font-weight:900;font-size:14px";
    bar.innerHTML = '<span></span><div style="height:8px;border-radius:9px;background:#4a4468;margin-top:5px;overflow:hidden"><i style="display:block;height:100%;width:0;background:#ffd88a"></i></div>'; root.appendChild(bar); const barT = bar.children[0], barI = bar.querySelector("i"); let noteT = 0;
    const NOTE = [330, 349, 440, 494, 523, 494, 440, 349], note = k => { const A = K.snd && K.snd(); if (!A) return; const o = A.AC.createOscillator(), g = A.AC.createGain(), at = A.AC.currentTime; o.type = "sine"; o.frequency.value = NOTE[k % 8]; g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(.07, at + .08); g.gain.exponentialRampToValueAtTime(.0008, at + 1.3); o.connect(g).connect(A.out); o.start(at); o.stop(at + 1.35); };
    const LINE = ["ねんねん ころりよ おころりよ", "ぼうやは よい子だ ねんねしな", "ぼうやの おもりは どこへ いった", "あの 山 こえて 里へ いった"];
    const takeHora = () => { got = true; G3.key = true; shellG.visible = false; SND.key(); C.dimOut(); DOOR4[0] = CHK4[3][0]; DOOR4[1] = CHK4[3][1];
      C.tale("b3", "こおりづけの ほらがいを みつけた！", "ほらがいに さわると、まわりの こおりが すうっと とけて、つめたい <b>真水</b>が ながれだした。<br><span style=\"color:#7a5ab0\">海の 水が こおる とき、しおは こおりの そとへ おしだされる。</span><span style=\"color:#7a5ab0\">だから ふるい 海の こおりが とけると、ほとんど 真水に なるんだ。</span><br>……" + cR("あかい クラゲ") + "たちは 真水に ふれて、" + cB("マミズクラゲ") + "に かわった。しつこく おいかけて くるよ。" + cP("むらさきの クラゲ") + "も まだ いるよ。<br>おくの " + cB("クジラの あたまの まえ") + "で、ふいて みよう。", ["クジラの ところへ"], () => { G3.grace = 2; }); };
    // 12/21 とおくて 見えない かべ・あかりは かかない（きりで ほとんど 見えない 36mから さき）
    let FAR = null, farT = 0; ticks.push((t, dt, mp) => { if (!mp || (farT -= dt) > 0) return; farT = .3;
      if (!FAR) { FAR = []; for (const o of S.children) { if (o.isMesh && !o.matrixAutoUpdate && o.geometry.boundingSphere && o.geometry.boundingSphere.radius < 9) { o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox; FAR.push([o, o.geometry.boundingSphere.center, o.castShadow && bb.max.y - bb.min.y > .4 ? 1 : 0]); } } for (const o of CANDS.concat(tabG)) FAR.push([o, o.position, -1]); }
      for (const [o, c, k] of FAR) { const d = (c.x - mp.x) ** 2 + (c.z - mp.z) ** 2; o.visible = d < 1296; if (k >= 0) o.castShadow = !!k && d < 484; } });   // かげは ちかくの かべ だけ（うすい ふちは なし）
    if (window.__ysk) window.__ysk.f4 = { UTA, heard, B3SHUT, give: () => { heard.fill(true); sung = 4; takeHora(); }, hear: i => { heard[i] = true; sung = heard.filter(Boolean).length; openW(OPENBY[i], false); }, get s() { return [sung, sing, +prog.toFixed(1), got, heard.join()]; } };
    // うたを きく／こおりを とかす：そばに いる あいだだけ すすむ（はなれたり かくれたり すると とまる。へらない）
    ticks.push((t, dt, mp) => { const on = sing >= 0 && !G3.page && !!mp; bar.style.display = on ? "" : "none"; if (!on) return;
      const ice = sing === 4, p = ice ? [HX, HZ] : UTA[sing], near2 = !G3.hid && Math.hypot(mp.x - p[0], mp.z - p[1]) < 3.3, T = ice ? SECI : SEC;   // 12/21 かくれながら きけて しまう → 石の そば 3.3m だけ。かくれて いる あいだは とまる（へらない）
      if (near2) { prog = Math.min(T, prog + dt); if ((noteT -= dt) <= 0) { noteT = 1.1; note(Math.floor(prog / 1.1)); } }
      const tx = G3.hid ? "かくれて いると、うたが きこえない……" : !near2 ? (ice ? "こおりの" : "石の") + " そばへ もどろう" : ice ? "こおりが とけて いく……" : "うたを きいて いる……"; if (barT.textContent !== tx) barT.textContent = tx; barI.style.width = (prog / T * 100).toFixed(1) + "%";
      if (ice) iceBig.scale.y = 1 - .6 * prog / T;
      if (prog < T) return; const i = sing; sing = -1; prog = 0; iceBig.scale.y = 1;
      if (ice) { takeHora(); return; }
      heard[i] = true; sung = heard.filter(Boolean).length; SND.key(); DOOR4[0] = CHK4[i][0]; DOOR4[1] = CHK4[i][1]; const w = OPENBY[i]; openW(w, true);
      page("うたを きいた（" + sung + "／4）", "「" + LINE[sung - 1] + "」<br>石が、あたたかい 色に 光った。<br>" + (w ? cB("こおりの かべ") + "が とけて、" + cY("まんなかへの ちかみち") + "が ひらいた！<br>" : "") + (sung < 4 ? "のこりの 石は あと " + (4 - sung) + "まい。光の はしらが、いちばん ちかい 石を さして いるよ。" : "4つの うたが そろった！　" + cB("こおりの くぼみ") + "で、ぴしっと 音が した……。"), ["すすむ"], () => { G3.grace = 2; }); });
    const atHead = (x, z) => Math.abs(z - WZ) < 2.8 && x > HEADX + .9 && x < HEADX + 3.6;
    const trig = [
      { key: "dup", act: "石段を のぼる（第3層へ）", start: [0, -2.6], test: (x, z) => x > -2.6 && x < 2.6 && z > -1.8 && z < .6, run: () => K.go("dup") },
      ...UTA.map((u, i) => ({ key: "duta" + i, act: "石の うたを きく", test: (x, z) => !got && sing < 0 && !heard[i] && Math.abs(x - u[0]) < 1.9 && z > u[1] + .5 && z < u[1] + 2.6,
        run: done => { sing = i; prog = 0; noteT = 0; done(); } })),
      { key: "dhora", act: "こおりを しらべる", test: (x, z) => !got && sing < 0 && x > HX - 1.8 && x < HX + 1.8 && z > HZ + .8 && z < HZ + 2.4,
        run: done => { if (sung < 4) { page("かたい こおり", "大きな まき貝が、こおりの 中に とじこめられて いる。<br>こおりは かたくて、びくとも しない。<br>" + cY("こもりうたの 石") + "の うたを 4つ ぜんぶ きこう（いま " + sung + "／4）。じゅんばんは すきで いいよ。", ["わかった"], () => done()); return; }
          sing = 4; prog = 0; noteT = 0; done(); } },
      { key: "dwake", act: "ほらがいを ふく", test: (x, z) => G3.key && !waking && atHead(x, z),
        run: done => { horn();
          page("ぼおおー……", "ほらがいを ふくと、ひくい 音が どうくつ じゅうに ひびいた。<br>大きな クジラの まぶたが、ぴくっと うごいた……。", ["クジラを 見る"], () => {
            waking = true; G3.grace = 6; song();   // ページを とじてから 目を さます ところを 見せる（ページの あいだは 3Dが とまる）
            setTimeout(() => { if (!root.isConnected) return; cleared = true; const rec = C.record(4, "第4層"); page("第4層 クリア！", "目を さました クジラが、うたで こたえた。<br>この クジラ……いつも あわで つつんで、いりぐちまで はこんで くれた <b>わだつみの クジラ</b>だ！<br>クジラが せなかを ひくく して、のって いいよ、と いって いる みたい。<br>クジラの せなかに のって、もっと ふかい 海へ……。<br>" + rec, ["クジラに のって 第5層へ", "もう いちど", "第3層へ もどる"],
              i => { if (i === 0) { K.go("ddown"); return; } if (i === 2) { K.go("dup"); return; } waking = cleared = false; awake = 0; heard.fill(false); sung = 0; got = false; shut(); DOOR4[0] = 0; DOOR4[1] = -2.6; C.reset(); C.toDoor(); }); }, 3200); done(); }); } },
      { key: "ddown", act: "クジラの せなかに のる（第5層へ）", start: [HEADX + 2.4, WZ], test: (x, z) => cleared && waking && awake >= 1 && atHead(x, z), run: () => K.go("ddown") },
      look("dup", "石段を 見あげる", near(0, -1.6, .5)), look("dsnow", "ふって くる つぶを 見る", near(0, -6.4, 1.4)), look("dlamp", "光る さかなを 見る", near(4, -13, 1.2)),
      look("dbone", "クジラの ほねを 見る", near(-17.6, -16, 1)), look("dosedax", "ほねの あかい 花を 見る", near(-22.4, -18.6, 1)),
      look("dice", "こおりを 見る", near(-18, -40.8, 1)), look("dtab1", "石の うたを よむ", near(-20, -23.6, .8)), look("dtab2", "石の うたを よむ", near(20, -23.6, .8)),
      look("dmenda", "メンダコを 見る", near(21, -18, 1)), look("dguso", "グソクムシを 見る", near(21.6, -12.6, 1)), look("dyuri", "ウミユリを 見る", near(22.6, -13.6, .8)),
      look("dwhale", "クジラを 見あげる", (x, z) => Math.abs(z - WZ) < 2.8 && x > HEADX + 3.6 && x < HEADX + 5),
      ...C.trig];
    return C.wrap({ trig, occ, tick: (t, dt, mp, me) => { for (const f of ticks) f(t, dt, mp, me); } });
  }

  /* ==== 第5層「ダイオウイカの くらやみの ま」（2026-12-19。案1で。セオリーを おさえて。クラゲに こだわらなくて いい）
     コンセプト：真水の かぎの おはなしの さいご。くらい まるい ひろまの まんなかに、大きな ダイオウイカ。おびえながら、さいごの 真水の いずみを まもって いる。
     ボスの セオリー（12/19 しらべた）：
       ・さいごの ボスは「そつぎょう しけん」：それまでの 階の どうぐを ぜんぶ つかう（ゼルダの 伝説の ダンジョンの ボスの きまり）。
         真水の かぎ（第1層）で とびら → しおひる たま（第2層）で うずを とめる → しんじゅ（第3層）で とうろう 3つ → ほらがい（第4層）で クジラを よぶ。
       ・こうげきの まえに あいず（テレグラフ）：イカの 目が ぴかっと 光ったら、ふりかえる。
       ・だんかいは 3つ。だんかいが かわる ときは ページで しらせ、あたらしい うごきを ふやす（はやさや つよさを 上げるだけに しない）。
       ・見える はんい（ビューコーン）は ゆかに 光で えがき、見つかる はんいと ぴったり おなじ に する。いわの かげは 光も とどかないし 見つからない。
       ・見つかるのは すこし たってから（目の 光に 0.7びょう いると）。すぐ ぬければ だいじょうぶ（ステルスゲームの「気づきメーター」）。
       ・見つかっても、それまでに した ことは のこる（チェックポイント）。たおさない。おびえを しずめて、なかよく なる。
     ==== */
  const B5R = [["kai", [-4, 4, -6, 4]], ["mae", [-6, 6, -14, -6]], ["hiroma", [-16, 16, -48, -14]]];
  const B5 = {}; B5R.forEach(([k, r]) => { B5[k] = r; });
  const room5 = (x, z) => { for (const [k, r] of B5R) if (inR(r, x, z)) return k; return null; };
  Object.assign(LOOK, {
    eup: { t: "わだつみの クジラ", b: "クジラが、上で まって いて くれる。<br>のれば、第4層の ねどこに もどれるよ。" },
    eika: { t: "ダイオウイカ", b: "ふかい 海に すむ、とても 大きな イカ。2本の ながい うで（触腕・しょくわん）を いれると、10メートルを こえる ことも ある。<br>目の 大きさは 27センチ くらい。ダイオウイカと ダイオウホウズキイカは、いま いきて いる 動物で いちばん 大きな 目を もって いる。<br>2004年に、国立科学博物館の 窪寺恒己（くぼでら つねみ）さんたちが、小笠原（おがさわら）の 海の 900メートルの ふかさで、生きた すがたを 世界で はじめて 写真に とった。" },
    eeye: { t: "大きな 目", b: "くらい 海の 中でも、ほんの すこしの 光を あつめて 見る ための 大きな 目。<br>ひとの 目は 2.5センチ くらい。ダイオウイカの 目は、その 10ばいも ある。" },
    etouro: { t: "しんじゅの とうろう", b: "しんじゅの 光が、やさしく ともって いる。<br>石灯籠（いしどうろう）は、むかしから 神さまへの あかりとして おかれて きた。" },
  });
  function build5(K) {
    const { THREE, S, root, put, M, SPH, CYL, CONE, BOX, G, obB: obB0, obC: obC0, mk, tex, noiseTex, rr, TAU, setSeed } = K;
    const ticks = [], occ = [], CANDS = []; setSeed(191);
    const OBL = [], OCL = [], obB = (a, b, c, d) => { obB0(a, b, c, d); OBL.push([a, b, c, d]); }, obC = (x, z, r) => { obC0(x, z, r); OCL.push([x, z, r]); };
    const glow = (() => { const [c, g] = mk(128, 128), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.95)"); gr.addColorStop(.35, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(c); })();
    const spr = (x, y, z, sz, col, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x, y, z); s.scale.set(sz, sz, 1); S.add(s); return s; };
    const live = (geo, m, x, y, z, par) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = false; (par || S).add(o); return o; };
    const Y0 = .5, WH2 = 2.8, CX = 0, CZ = -29;
    /* ---- ざいりょう ---- */
    const ROCKW = M("#ffffff", { k: "edrock", p: { map: noiseTex("#3e3a5c", (g, Z) => { for (let i = 0; i < 60; i++) { g.fillStyle = ["#463f66", "#38345a", "#4a4470", "#342f50"][i % 4]; g.beginPath(); g.ellipse(rr(0, Z), rr(0, Z), rr(10, 30), rr(6, 16), rr(0, 3), 0, TAU); g.fill(); } }, 128), roughness: .95 }, uvs: .5 });
    const SAND = M("#ffffff", { k: "edsand", p: { map: noiseTex("#4e4c66", (g, Z) => { for (let i = 0; i < 420; i++) { g.fillStyle = "rgba(" + (rr(0, 1) < .5 ? "160,156,190," : "40,40,62,") + rr(.15, .4) + ")"; g.fillRect(rr(0, Z), rr(0, Z), 2, 2); } }, 256), roughness: 1 }, uvs: .22 });
    const STONE = M("#6e7090"), ROCK = M("#4e4c6c"), DARKV = M("#06060e", { k: "eddark", p: { map: null, roughness: 1 } }), TRIM = M("#5e5e7e"), IRON = M("#3a3c4c"),
      CANDLE = M("#e8f0ff", { k: "edcan", p: { map: null, emissive: new THREE.Color("#8ab0ff"), emissiveIntensity: .8 } }), GOLDE = M("#e8c870", { k: "edgold", p: { map: null, emissive: new THREE.Color("#a07a2a"), emissiveIntensity: .3 } });
    /* ---- ゆかと かべ（ひろまの そとがわ だけ） ---- */
    put(BOX(200, .2, 200), DARKV, 0, Y0 - .45, -24, { cast: false, ground: true });
    for (const [, r] of B5R) put(BOX(r[1] - r[0], .3, r[3] - r[2]), SAND, (r[0] + r[1]) / 2, Y0 - .15, (r[2] + r[3]) / 2, { cast: false, ground: true });
    const walk = (x, z) => !!room5(x, z);
    const seg = (horiz, c, a0, a1) => { for (let a = a0; a < a1 - .01; a += 4) { const b = Math.min(a1, a + 4), L = b - a, m = (a + b) / 2;
        const P = (geo, mat, y) => horiz ? put(geo, mat, m, y, c) : put(geo, mat, c, y, m); const D = (w, h, t) => horiz ? BOX(w, h, t) : BOX(t, h, w);
        P(D(L, WH2, WT), ROCKW, Y0 + WH2 / 2); P(D(L + .02, .16, WT + .14), TRIM, Y0 + WH2 + .02);
        const bx = horiz ? [a, b, c - WT / 2, c + WT / 2] : [c - WT / 2, c + WT / 2, a, b]; obB(...bx); occ.push(bx); }
      [a0, a1].forEach(e => horiz ? put(BOX(WT + .1, WH2 + .04, WT + .1), ROCKW, e, Y0 + WH2 / 2, c) : put(BOX(WT + .1, WH2 + .04, WT + .1), ROCKW, c, Y0 + WH2 / 2, e)); };
    for (let c = -16; c <= 16; c++) { let st = null, cm = false; for (let z = -48; z <= 4; z++) { const w = z < 4 && walk(c - .5, z + .5) !== walk(c + .5, z + .5); if (w !== cm) { if (cm) seg(false, c, st, z); st = z; cm = w; } } }
    for (let c = -48; c <= 4; c++) { let st = null, cm = false; for (let x = -16; x <= 16; x++) { const w = x < 16 && walk(x + .5, c - .5) !== walk(x + .5, c + .5); if (w !== cm) { if (cm) seg(true, c, st, x); st = x; cm = w; } } }
    const moss = (x, z) => { put(SPH(.18, 8, 6), CANDLE, x, Y0 + 2, z, { cast: false }); CANDS.push(spr(x, Y0 + 2.05, z, 1.5, "#8ab0ff", .4)); };
    [[-3.6, 3.6], [3.6, 3.6], [-5.6, -10], [5.6, -10], [-15.6, -20], [15.6, -20], [-15.6, -40], [15.6, -40]].forEach(a => moss(...a));
    // すみは 石で まるく（まるい ひろまに 見える）。すみの 石は 通り道に かからない
    const corner = (x, z) => { for (let i = 0; i < 4; i++) put(G("edrk", () => new THREE.DodecahedronGeometry(1, 0)), ROCK, x + rr(-1, 1), Y0 + rr(.4, 1.4), z + rr(-1, 1), { s: [rr(1, 1.8), rr(1.2, 2.4), rr(1, 1.8)], r: [rr(0, 3), rr(0, 3), 0] }); obC(x, z, 1.8); };
    corner(-14.6, -15.4); corner(14.6, -15.4); corner(-14.6, -46.6); corner(14.6, -46.6);
    /* ---- いわ（ぐるりと まわれる 島・イカの 目から かくれる ところ） ---- */
    const COVER = [[-7, -21, 1.3], [8, -21, 1.3], [-12, -30, 1.2], [10, -27.6, 1.2], [-7, -39, 1.3], [7, -39, 1.3], [0, -42.4, 1.1]];
    // 12/21 配置の 基準（基準の 面積 1,171㎡：赤 8・紫 15・かくれる ところ 12・島 17・置き物 117〜176㎡）。ぐるりと まわれる 岩を たした（はじめの 8つは かくれる ところ）
    COVER.push([-12.6, -19.6, 1.25], [12.6, -19.6, 1.25], [-2.4, -23.4, 1.25], [2.4, -23.4, 1.25], [-5.4, -32.4, 1.25], [5.4, -32.4, 1.25], [-10.6, -44.6, 1.25], [10.6, -44.6, 1.25], [-3.6, -44.6, 1.25], [3.6, -44.6, 1.25], [-13.2, -35.6, 1.3]);
    COVER.forEach(([x, z, r]) => { put(G("edrk", () => new THREE.DodecahedronGeometry(1, 0)), ROCK, x, Y0 + 1.1, z, { s: [r * 1.05, 1.5, r * 1.05], r: [rr(0, 1), rr(0, 3), 0] }); put(G("edrk", () => new THREE.DodecahedronGeometry(1, 0)), ROCK, x + rr(-.3, .3), Y0 + 2.2, z + rr(-.3, .3), { s: [r * .7, .8, r * .7], r: [rr(0, 3), rr(0, 3), 0] }); obC(x, z, r); });
    /* ---- 石段（クジラから おりた ところ）と、上で まって いる クジラ ---- */
    for (let i = 0; i < 5; i++) put(BOX(4, .2 * (i + 1), .5), STONE, 0, Y0 + .1 * (i + 1), 1.4 + i * .5); obB(-2, 2, 1.1, 4);
    const WB = M("#56688e", { k: "edwb" }), WW = M("#b8c0d4", { k: "edww" }), WD = M("#1a2030");
    const whale = new THREE.Group(); whale.position.set(0, Y0 + 8.5, 10); whale.rotation.y = Math.PI; S.add(whale);
    { const b = live(SPH(1, 20, 14), WB, 0, 0, 0, whale); b.scale.set(1.7, 1.15, 5); const w = live(SPH(1, 20, 10), WW, 0, -.2, -.3, whale); w.scale.set(1.6, 1, 4.5);
      [-1, 1].forEach(s => { const f = live(SPH(1, 12, 8), WW, s * 2.3, -.4, -1.6, whale); f.scale.set(1.6, .14, .5); f.rotation.y = s * .5; });
      [-1, 1].forEach(s => { const f = live(SPH(1, 12, 8), WB, s * 1.1, .1, 5.2, whale); f.scale.set(1.3, .12, .55); f.rotation.y = -s * .4; });
      [-1, 1].forEach(s => live(SPH(.14, 10, 8), WD, s * 1.5, .25, -3.4, whale)); }
    ticks.push(t => { if (!whaleGo) whale.position.y = Y0 + 8.5 + Math.sin(t * .6) * .25; });
    /* ---- とびら（真水の かぎで あける） ---- */
    const gateG = new THREE.Group(); gateG.position.set(0, Y0, -14); S.add(gateG);
    for (let i = 0; i < 13; i++) { const x = -6 + .5 + i * .917; live(CYL(.09, .09, WH2, 6), IRON, x, WH2 / 2, 0, gateG); }
    live(BOX(12, .2, .24), IRON, 0, WH2 * .35, 0, gateG); live(BOX(12, .2, .24), IRON, 0, WH2 * .85, 0, gateG);
    const kh = live(SPH(.22, 10, 8), GOLDE, 0, 1.3, .18, gateG); const kg = spr(0, Y0 + 1.3, -13.7, 1.4, "#9adcff", .4);
    /* ---- うず（しおひる たまで とめる）：ひろまの おく 半分を ふさぐ ---- */
    const UZM = new THREE.MeshBasicMaterial({ color: "#6ab8e8", transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending });
    const uzu = []; for (let ix = 0; ix < 4; ix++) for (let iz = 0; iz < 3; iz++) { const g = new THREE.Group(); g.position.set(-12 + ix * 8 + (iz % 2) * 2, Y0 + .08, -38 - iz * 4); S.add(g);
      for (let k = 0; k < 3; k++) { const ring = live(G("eduz" + k, () => new THREE.TorusGeometry(.8 + k * .7, .07, 4, 28, Math.PI * 1.4)), UZM, 0, k * .03, 0, g); ring.rotation.x = -Math.PI / 2; } uzu.push(g); }
    const uzuWall = live(BOX(32, .6, .06), new THREE.MeshBasicMaterial({ color: "#6ab8e8", transparent: true, opacity: .25, depthWrite: false }), 0, Y0 + .3, -34.6);
    const tamaD = [13, -32];   // しおひる たまの だい
    put(CYL(.7, .9, .9, 10), STONE, tamaD[0], Y0 + .45, tamaD[1] - .6); put(CYL(.8, .8, .1, 10), GOLDE, tamaD[0], Y0 + .95, tamaD[1] - .6); obC(tamaD[0], tamaD[1] - .6, .9);
    const tamaS = live(SPH(.3, 14, 10), new THREE.MeshStandardMaterial({ color: "#bff0ff", emissive: new THREE.Color("#5ac8e8"), emissiveIntensity: 0, transparent: true, opacity: .9 }), tamaD[0], Y0 + 1.3, tamaD[1] - .6); tamaS.visible = false;
    /* ---- しんじゅの とうろう 3つ ---- */
    const LAMPS = [[-13, -40], [13, -40], [0, -46.2]];
    const lamps = LAMPS.map(([x, z]) => { put(CYL(.5, .6, .3, 8), STONE, x, Y0 + .15, z); put(CYL(.14, .18, 1.1, 8), STONE, x, Y0 + .85, z); put(BOX(.8, .7, .8), STONE, x, Y0 + 1.75, z); put(CONE(.75, .5, 4), STONE, x, Y0 + 2.35, z, { r: [0, Math.PI / 4, 0] }); obC(x, z, .7);
      const pearl = live(SPH(.2, 12, 8), new THREE.MeshStandardMaterial({ color: "#fff8f0", emissive: new THREE.Color("#ffe8b8"), emissiveIntensity: 1.2 }), x, Y0 + 1.75, z); pearl.visible = false;
      const lg = spr(x, Y0 + 1.8, z, 4, "#ffe8b8", 0); return { x, z, pearl, lg, lit: false }; });
    ticks.push(t => lamps.forEach((l, i) => { l.lg.material.opacity = l.lit ? .5 + .1 * Math.sin(t * 1.3 + i) : 0; }));
    /* ---- ダイオウイカ（ぬいぐるみに したく なる くらいの デフォルメ。目は 大きく、やさしく） ---- */
    const RED = M("#c8644c", { k: "edika", p: { map: null, roughness: .7, emissive: new THREE.Color("#3a1008"), emissiveIntensity: .4 } }), RED2 = M("#e89078", { k: "edika2", p: { map: null, roughness: .8 } });
    const EYEW = M("#f4f0e8", { k: "edeyew", p: { map: null, emissive: new THREE.Color("#8a8070"), emissiveIntensity: .3 } });
    const EYEM = new THREE.MeshStandardMaterial({ color: "#1a1020", emissive: new THREE.Color("#ffb060"), emissiveIntensity: .25, roughness: .3 });
    // 12/19 「実物と くらべて 足が 小さい」：実物の ひりつに なおす。胴（外套膜）を 1と すると、8本の うでは 1.2ばい、2本の 触腕は 4ばい いじょう（全長 10〜13メートルの ほとんどは 触腕）。目は 大きい まま（本物も 約27センチ）
    const sq = new THREE.Group(); sq.position.set(CX, Y0, CZ); S.add(sq);
    const bodyG = new THREE.Group(); sq.add(bodyG);
    { const m = live(SPH(1, 22, 16), RED, 0, 5.3, -.6, bodyG); m.scale.set(1.1, 1.75, 1.05); m.rotation.x = -.28;   // 胴：3.5メートル
      for (let i = 0; i < 18; i++) { const ph = rr(-1.2, 1.2), ps = rr(-.9, .9), d = live(SPH(.07, 6, 4), RED2, Math.sin(ph) * Math.cos(ps), Math.sin(ps), Math.cos(ph) * Math.cos(ps), m); }   // いろの もよう
      [-1, 1].forEach(s => { const f = live(SPH(1, 14, 8), RED2, s * .7, 6.75, -1.5, bodyG); f.scale.set(.9, .1, .6); f.rotation.set(-.3, 0, s * .3); });   // ひれ（ダイオウイカの ひれは 小さい）
      const h = live(SPH(1, 20, 14), RED, 0, 2.75, .1, bodyG); h.scale.set(1.2, 1, 1.1); }
    const eyes = [-1, 1].map(s => { live(SPH(.6, 16, 12), EYEW, s * .78, 2.9, .72, bodyG); const p = live(SPH(.37, 14, 10), EYEM, s * .9, 2.93, 1.14, bodyG); live(SPH(.1, 8, 6), M("#ffffff"), s * .84, 3.08, 1.47, bodyG); return p; });
    const SUCK = M("#f4d8c8", { k: "edsuck", p: { map: null } });
    const arms = []; for (let i = 0; i < 8; i++) { const a = ((i + .5) / 8) * TAU, root0 = new THREE.Group(); root0.position.set(Math.sin(a) * .7, 1.85, Math.cos(a) * .66 + .1); root0.rotation.set(Math.cos(a) * .72, 0, -Math.sin(a) * .72); bodyG.add(root0);
      let par = root0; const segs = []; for (let k = 0; k < 7; k++) { const sg = new THREE.Group(); sg.position.y = k ? -.6 : 0; par.add(sg); const r0 = .26 - k * .03, r1 = .26 - (k + 1) * .03; live(CYL(Math.max(.05, r1), r0, .64, 8), k % 2 ? RED : RED2, 0, -.3, 0, sg); live(SPH(.06, 6, 4), SUCK, 0, -.3, -r0 * .9, sg).rotation.y = a; segs.push(sg); par = sg; } arms.push({ a, segs }); }   // うで：4.2メートル
    // 触腕（2本）：ゆかを ぐるりと はって、ひろまの うしろへ。先に 吸盤の ある こんぼう（掌部）。上は あるける かざり（ひろまの ものの 位置は うごかない）
    const TENT = M("#b85840", { k: "edtent", p: { map: null, roughness: .8 } }), tclubs = [];
    [-1, 1].forEach(s => { const pts = [new THREE.Vector3(CX + s * .3, Y0 + 2.6, CZ + .8), new THREE.Vector3(CX + s * 1.2, Y0 + 1, CZ + 1.8), new THREE.Vector3(CX + s * 2.4, Y0 + .14, CZ + 2.6)];
      const r = s < 0 ? 5.2 : 6, a0 = s * .95, a1 = s * (Math.PI - .2); for (let k = 0; k <= 10; k++) { const th = a0 + (a1 - a0) * k / 10; pts.push(new THREE.Vector3(CX + Math.sin(th) * r, Y0 + .14, CZ + Math.cos(th) * r)); }
      const cv = new THREE.CatmullRomCurve3(pts); const tube = new THREE.Mesh(new THREE.TubeGeometry(cv, 80, .15, 8, false), TENT); tube.castShadow = false; S.add(tube);
      const end = pts[pts.length - 1], cg = new THREE.Group(); cg.position.copy(end); cg.rotation.y = a1 + s * Math.PI / 2; S.add(cg);
      const club = live(SPH(1, 12, 8), RED2, 0, .12, .5, cg); club.scale.set(.42, .2, 1.1); for (let k = 0; k < 6; k++) live(SPH(.08, 6, 4), SUCK, (k % 2 - .5) * .26, .3, .1 + k * .18, cg); tclubs.push(cg); });
    obC(CX, CZ, 3.3);
    ticks.push((t, dt) => { const calmK = calm ? 1 : 0;
      sq.position.y = Y0 + 1.6 + Math.sin(t * .8) * .18 + rise; bodyG.rotation.x = Math.sin(t * .8) * .03;
      arms.forEach((A, i) => A.segs.forEach((sg, k) => { sg.rotation.x = (k ? .1 : 0) + Math.sin(t * 1.1 + i + k * .6) * (.08 + k * .035) * (1 - calmK * .5); sg.rotation.z = Math.cos(t * .9 + i * 2 + k * .5) * .06; }));
      tclubs.forEach((c, i) => { c.children[0].rotation.y = Math.sin(t * .7 + i * 2) * .15; });
      if (look > 0) eyes.forEach(e => { e.scale.setScalar(1 + .15 * look); }); });
    // わだつみの いずみ（イカの 下に あった。さいごに 光る）
    const izumi = spr(CX, Y0 + .2, CZ, 0, "#9adcff", 0); const izP = []; for (let i = 0; i < 14; i++) izP.push({ s: spr(CX, Y0, CZ, .22, "#cfefff", 0), t: rr(0, 2), a: rr(0, TAU) });
    ticks.push((t, dt) => { const k = izumiK; izumi.scale.set(7 * k, 7 * k, 1); izumi.material.opacity = .55 * k; izP.forEach(o => { o.t += dt * .7; const u = o.t % 2 / 2; o.s.position.set(CX + Math.cos(o.a) * 1.4 * u, Y0 + .2 + Math.sin(u * Math.PI) * 2.2, CZ + Math.sin(o.a) * 1.4 * u); o.s.material.opacity = .7 * k * (1 - u); }); });
    /* ---- 目の 光（ビューコーン）：ゆかに えがく。いわで さえぎる。見つかる はんいと おなじ ---- */
    const NR = 32, cone = new THREE.BufferGeometry(), cpos = new Float32Array((NR + 2) * 3), cidx = []; for (let i = 0; i < NR; i++) cidx.push(0, i + 1, i + 2); cone.setIndex(cidx); cone.setAttribute("position", new THREE.BufferAttribute(cpos, 3));
    const coneM = new THREE.MeshBasicMaterial({ color: "#ffe0a0", transparent: true, opacity: .26, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const coneMesh = new THREE.Mesh(cone, coneM); coneMesh.frustumCulled = false; coneMesh.renderOrder = 3; S.add(coneMesh); coneMesh.visible = false;
    const rayLen = (ox, oz, dx, dz, R) => { let best = R; for (const [cx, cz, r] of COVER) { const fx = ox - cx, fz = oz - cz, b = fx * dx + fz * dz, c = fx * fx + fz * fz - r * r, disc = b * b - c; if (disc < 0) continue; const tt = -b - Math.sqrt(disc); if (tt > 0 && tt < best) best = tt; } return best; };
    const HALF = .46;   // 左右 26度
    let ang = 0, dir = 1, turnT = 8, tele = 0, sus = 0, look = 0, rise = 0, izumiK = 0, whaleGo = false;
    let gateOpen = false, drained = false, calm = false, done = false, awake = false;
    const R = () => (drained ? 15 : 13) - lamps.filter(l => l.lit).length * 1.6;
    /* ==== しくみ（ほかの 階と おなじ core。12/21 基準で 赤 8・紫 15） ==== */
    const DOOR = [0, -2.6];
    // 12/21 かくれる ところ 12（100㎡に 1）。かくれられる 岩には、みどりに 光る こけと 足もとの 光の わ（第4層と おなじ めじるし）
    const H5 = [["いわかげに かくれる", -12, -27.9, .8, -12, -30, -12, -27.8], ["いわかげに かくれる", 10, -25.5, .8, 10, -27.6, 10, -25.4],
      ["いわかげに かくれる", -7, -41.1, .8, -7, -39, -7, -41.2], ["いわかげに かくれる", 7, -41.1, .8, 7, -39, 7, -41.2],
      ["いわかげに かくれる", -12.6, -21.6, .9, -12.6, -19.6, -12.6, -21.7], ["いわかげに かくれる", 12.6, -21.6, .9, 12.6, -19.6, 12.6, -21.7],
      ["いわかげに かくれる", -2.4, -21.4, .9, -2.4, -23.4, -2.4, -21.3], ["いわかげに かくれる", 2.4, -21.4, .9, 2.4, -23.4, 2.4, -21.3],
      ["いわかげに かくれる", -7.4, -32.4, .9, -5.4, -32.4, -7.5, -32.4], ["いわかげに かくれる", 7.4, -32.4, .9, 5.4, -32.4, 7.5, -32.4],
      ["いわかげに かくれる", -10.6, -42.6, .9, -10.6, -44.6, -10.6, -42.5], ["いわかげに かくれる", 10.6, -42.6, .9, 10.6, -44.6, 10.6, -42.5]];
    { const RINGM = new THREE.MeshBasicMaterial({ color: "#6affc0", transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const MOSS = M("#9affd8", { k: "edhmoss", p: { map: null, emissive: new THREE.Color("#2affa8"), emissiveIntensity: 1.2 } });
      const hmk = H5.map(([, tx, tz, , hx, hz]) => { const ux = tx - hx, uz = tz - hz, ul = Math.hypot(ux, uz) || 1, fx = hx + ux / ul * 1.05, fz = hz + uz / ul * 1.05;
        const g = spr(fx, Y0 + .9, fz, 2.4, "#5affb8", .3), m = new THREE.Mesh(G("edhring", () => new THREE.RingGeometry(.48, .7, 28)), RINGM.clone()); m.rotation.x = -Math.PI / 2; m.position.set(tx, Y0 + .04, tz); m.visible = false; S.add(m);   /* 12/21 みどりの わは やめる（貝がらに） */
        for (let i = 0; i < 7; i++) { const a = rr(-.9, .9), c = Math.cos(a), sn = Math.sin(a); put(SPH(rr(.1, .16), 6, 4), MOSS, hx + (ux / ul * c - uz / ul * sn) * rr(1, 1.3), Y0 + rr(.2, 1.6), hz + (uz / ul * c + ux / ul * sn) * rr(1, 1.3)); }
        return { g, m, x: hx, z: hz }; });
      ticks.push((t, dt, mp) => { for (const o of hmk) { const d = mp ? Math.hypot(mp.x - o.x, mp.z - o.z) : 99, k = Math.max(0, Math.min(1, (9 - d) / 6)), p = .5 + .5 * Math.sin(t * 1.6 + o.x);
        o.g.material.opacity = .22 + .3 * k + .08 * p; o.m.material.opacity = (.3 + .55 * k) * (.7 + .3 * p); } }); }
    const C = core(K, { Y0, room: room5, ROOMS: B5, OBL, OCL, CANDS, CANDLE, ticks, door: DOOR, dripMin: 3, dripMax: 7,
      goal: () => done ? null : !gateOpen ? [0, -12.6] : !drained ? [tamaD[0] - 1.6, tamaD[1] + .4] : !calm ? (() => { const l = lamps.find(o => !o.lit); return l ? [l.x, l.z + 1.4] : null; })() : [0, -23.6],
      flee: () => drained, lostMsg: "でも、ここまでに した ことは そのまま だよ。",   // 12/21 うずが しずまると 真水が ながれこみ、赤い クラゲは マミズクラゲに かわる
      paths: [[[[-9.6, -18.6], [-4.4, -18.6], [-4.4, -23.4], [-9.6, -23.4]], 1.2, [0, .34, .67]], [[[5.4, -18.6], [10.6, -18.6], [10.6, -23.4], [5.4, -23.4]], 1.2, [.17, .5]], [[[-10.4, -36.4], [10.4, -36.4]], 1.4, [0, .5]],
        [[[-14.4, -27.6], [-9.6, -27.6], [-9.6, -32.4], [-14.4, -32.4]], 1.2, [0, .5]], [[[7.6, -25.2], [12.4, -25.2], [12.4, -30], [7.6, -30]], 1.2, [.25, .75]],
        [[[-9.4, -37], [-4.6, -37], [-4.6, -41.4], [-9.4, -41.4]], 1.2, [0]], [[[4.6, -37], [9.4, -37], [9.4, -41.4], [4.6, -41.4]], 1.2, [.5]], [[[-4.6, -7.4], [4.6, -7.4], [4.6, -12.6], [-4.6, -12.6]], 1.2, [0, .5]]],
      reds: [["mae", [-3, -9]], ["hiroma", [-8.6, -27]], ["hiroma", [6.4, -25.6]], ["hiroma", [-13.4, -24]], ["hiroma", [13.4, -24]], ["hiroma", [0, -19]], ["hiroma", [14, -36.6]], ["hiroma", [-14.6, -37]]],
      help: { id: "yskHelpB5:", t: "ダイオウイカの ひろま", b: "まんなかに、大きな " + cR("ダイオウイカ") + "が いる。<br>ゆかの " + cY("あかるい ところ") + "は、イカの 目が 見て いる ところ。はいると すこしで 見つかるよ。" + cB("いわの かげ") + "には 目が とどかない。<br>目が " + cY("ぴかっ") + "と 光ったら、ふりかえる あいず。<br>うずを しずめると、親を まもりに " + cR("わかい ダイオウイカ") + "が あらわれる。見つかると おいかけて くるよ。ぐるぐる にげて、はさまれない ように。<br>大きな 目で " + cY("とおくまで 見て いる") + "よ。いわかげに かくれれば あきらめる。<br>これまでの 階で 手に いれた ものを つかって、イカを おちつかせよう。<br>" + cB("みどりに 光る こけ") + "の ある 岩には、" + cY("かくれられる") + "よ。" },
      hides: H5, hideMk: false,
      onReset: () => { if (calm) C.G3.key = true; sus = 0; if (typeof ksReset === "function") ksReset(); },
      ambient: (t, dt, mp, SND) => {
        // かべの かわり：とびらが しまって いる あいだと、うずが ある あいだは、その さきへ いけない
        const me = C.G3.me; let pushed = false;
        if (!gateOpen && mp.z < -13.5 && Math.abs(mp.x) < 6.5) { mp.z = -13.5; pushed = true; }
        if (!drained && mp.z < -34.4) { mp.z = -34.4; pushed = true; }
        if (pushed && me && me.t) me.t.g.position.copy(mp);
        uzu.forEach((g, i) => { g.rotation.y = t * (1.2 + (i % 3) * .3) * (i % 2 ? 1 : -1); });
        // イカの 目
        coneMesh.visible = awake && !calm;
        if (!awake || calm) { sus = 0; look = Math.max(0, look - dt); return; }
        if (!drained) { ang = Math.sin(t * .42) * 1.3; tele = 0; }   // 1つめ：まえを いったり きたり
        else {   // 2つめ：ぐるりと まわる。ときどき 目が ぴかっと して（1.2びょう まって）ふりかえる
          if (tele > 0) { tele -= dt; if (tele <= 0) { dir = -dir; turnT = rr(6, 9); } }
          else { ang += dir * (.36 + .05 * (3 - lamps.filter(l => l.lit).length)) * dt; if ((turnT -= dt) <= 0) { tele = 1.2; SND.creak(false); } } }
        sq.rotation.y += (ang - sq.rotation.y) * Math.min(1, dt * 3);
        const a = sq.rotation.y, rad = R(), ox = CX + Math.sin(a) * 2.2, oz = CZ + Math.cos(a) * 2.2, y = Y0 + .05;
        cpos[0] = ox; cpos[1] = y; cpos[2] = oz;
        for (let i = 0; i <= NR; i++) { const aa = a - HALF + (2 * HALF) * i / NR, dx = Math.sin(aa), dz = Math.cos(aa), L = rayLen(ox, oz, dx, dz, rad); cpos[(i + 1) * 3] = ox + dx * L; cpos[(i + 1) * 3 + 1] = y; cpos[(i + 1) * 3 + 2] = oz + dz * L; }
        cone.attributes.position.needsUpdate = true;
        // 見つかる？（光と おなじ はんい）
        const px = mp.x - ox, pz = mp.z - oz, pd = Math.hypot(px, pz); let seen = false;
        if (!C.G3.hid && C.G3.grace <= 0 && pd < rad && pd > .01) { let da = Math.atan2(px, pz) - a; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; if (Math.abs(da) < HALF && rayLen(ox, oz, px / pd, pz / pd, rad) >= pd - .2) seen = true; }
        sus = seen ? sus + dt * 1.45 : Math.max(0, sus - dt * 1.2); look = Math.max(tele > 0 ? 1 : 0, sus);
        coneM.color.setRGB(1, .88 - .5 * sus + (tele > 0 ? .12 : 0), .63 - .45 * sus + (tele > 0 ? .37 : 0)); coneM.opacity = .24 + .2 * sus + (tele > 0 ? .14 * (.5 + .5 * Math.sin(t * 20)) : 0);
        EYEM.emissiveIntensity = .25 + 1.4 * look; EYEM.emissive.setRGB(1, .69 - .4 * sus, .38 - .3 * sus);
        if (seen && Math.random() < dt * 3) SND.beat(sus);
        if (sus >= 1) { sus = 0; if (!window.__noBig) spotted(); } } });   // __noBig：ためしの ときだけ
    const { G3, SND, page, tale } = C; G3.key = false;
    if (location.hostname === "localhost") window.__ysk5 = { get s() { return { gateOpen, drained, calm, done, awake, sus, ang, lamps: lamps.map(l => l.lit) }; }, set ang(v) { ang = v; }, F: { COVER, LAMPS, tamaD }, S, sq, get ks() { return KS; } };
    const toCP = () => C.toDoor();
    const spotted = () => { SND.bubbles(); page("ダイオウイカに 見つかった！", "大きな 目が、じっと こちらを 見た。<br>……ふわっと スミが ひろがって、まっくらに。気が つくと、さっきの ところに もどって いた。<br>でも、ここまでに した ことは そのまま だよ。", ["もう いちど"], () => { toCP(); G3.grace = 2; }); };
    /* ==== 12/19 わかい ダイオウイカ（ひろまを およぐ 5ひき）====
       子どもの イメージ「大きな キャラが 触手を のばして おいかけて くる」。手本：本物の ダイオウイカは、2本の 触腕（しょくわん）を さっと のばして えものを つかまえる。
       ゲームの 手本は「見つかると おいかけて くる、でも かくれれば あきらめる」かくれんぼ（パックマンの おばけの おいかけっこ と にげる じかん）。こだわり：1ぴき なら ぐるぐる にげれば なんとか なる、2ひき 3びきに はさまれると つかまる。
       はやさ：見つかると プレイヤー（1びょうに 4.3m）より すこし おそい 4.0m で おいかける（あかい クラゲは 4.8m）。いわかげに かくれたり、6びょう にげきると あきらめる。
       3びきは ひろまの てまえ、2ひきは うずの おく（うずが しずまってから うごきだす）。3つの とうろうが ともると、みんな しずかに なる。 */
    // 12/21 わかい ダイオウイカは はじめは いない。うずを しずめると、あぶないと 感じて、親の 大きな ダイオウイカを まもりに 3びき あらわれる（前半と 後半で あそびが がらりと かわる）
    const KS = [], KZ = [[-15, 15, -33.6, -15.4], [-15, 15, -33.6, -15.4], [-15, 15, -47, -35.4]], KH = [[-4.6, -25.4], [4.6, -25.4], [0, -36.6]];   // 12/19 5ひきに（もう 1ぴき）
    const TM = M("#dc7a58", { k: "edkika", p: { map: null, roughness: .7, emissive: new THREE.Color("#2a0a06"), emissiveIntensity: .4 } });
    KH.forEach(([x0, z0], i) => { const g = new THREE.Group(); g.position.set(x0, Y0, z0); g.scale.setScalar(1.3); S.add(g); const b = new THREE.Group(); g.add(b);   // クラゲより ひとまわり 大きい
      const ma = live(SPH(1, 16, 12), TM, 0, 1.75, -.75, b); ma.scale.set(.5, .48, 1.05); ma.rotation.x = .38;   // 胴（うしろへ のびる）
      [-1, 1].forEach(s2 => { const fn = live(SPH(1, 10, 6), RED2, s2 * .42, 2.12, -1.55, b); fn.scale.set(.42, .06, .3); fn.rotation.z = s2 * .3; });
      const hd = live(SPH(.48, 14, 10), TM, 0, 1.38, .22, b); hd.scale.set(1.05, .95, 1);
      const ey = [-1, 1].map(s2 => { live(SPH(.27, 12, 8), EYEW, s2 * .36, 1.5, .34, b); const p = live(SPH(.17, 10, 8), new THREE.MeshStandardMaterial({ color: "#1a1020", emissive: new THREE.Color("#ffb060"), emissiveIntensity: .2, roughness: .3 }), s2 * .43, 1.51, .5, b); live(SPH(.05, 6, 4), M("#ffffff"), s2 * .4, 1.6, .62, b); return p; });
      const arms = []; for (let k = 0; k < 8; k++) { const a = ((k + .5) / 8) * TAU, r0 = new THREE.Group(); r0.position.set(Math.sin(a) * .26, 1.02, .42 + Math.cos(a) * .2); r0.rotation.x = 1.15; r0.rotation.z = -Math.sin(a) * .5; b.add(r0); const c = live(CONE(.09, .95, 6), k % 2 ? TM : RED2, 0, .48, 0, r0); c.rotation.x = Math.PI; arms.push(r0); }
      const tents = [-1, 1].map(s2 => { const tg = new THREE.Group(); tg.position.set(s2 * .14, 1.05, .55); b.add(tg); const rod = live(CYL(.06, .06, 1, 6), RED2, 0, 0, .5, tg); rod.rotation.x = Math.PI / 2; const club = live(SPH(1, 8, 6), TM, 0, 0, 1, tg); club.scale.set(.14, .1, .3); tg.scale.set(1, 1, .5); return tg; });
      KS.push({ g, b, ey, arms, tents, zn: KZ[i], x0, z0, x: x0, z: z0, h: rr(0, TAU), tgt: null, tl: 0, st: "walk", stT: 0, seenT: 0, cool: 0, lastX: 0, lastZ: 0, ph: rr(0, 6), back: i >= 3 }); });
    const ksReset = () => KS.forEach(k => { k.x = k.x0; k.z = k.z0; k.tgt = null; k.st = "walk"; k.stT = 0; k.cool = 0; k.chaseT = 0; });
    const inZ = (k, x, z) => x > k.zn[0] && x < k.zn[1] && z > k.zn[2] && z < k.zn[3];
    const kCaught = () => { if (G3.page) return; SND.bubbles(); if (window.yskRun) window.yskRun.d = (window.yskRun.d || 0) + 1; page("ダイオウイカに つかまった！", "むぎゅっと、だきつかれちゃった！<br>……ふわっと スミが ひろがって、気が つくと さっきの ところに もどって いた。<br>でも、ここまでに した ことは そのまま だよ。", ["もう いちど"], () => { toCP(); ksReset(); G3.grace = 2; }); };
    ticks.push((t, dt, mp) => { if (!mp) return;
      const quiet = calm || done || !gateOpen;
      for (const k of KS) {
        k.g.visible = drained;   // うずが しずまるまでは いない
        const act = !quiet && drained && !G3.page && !G3.leaving;
        // うごき（ゆらゆら・うでの なみうち）は いつでも
        k.arms.forEach((r, j) => { r.rotation.x = 1.15 + Math.sin(t * (k.st === "chase" ? 7 : 2.4) + j * .8 + k.ph) * .14; });
        if (act) {
          const dx = mp.x - k.x, dz = mp.z - k.z, d = Math.hypot(dx, dz), hx = Math.sin(k.h), hz = Math.cos(k.h);
          const canSee = !G3.hid && G3.grace <= 0 && d < 14 && inZ(k, mp.x, mp.z) && (dx * hx + dz * hz) > .5 * d && rayLen(k.x, k.z, dx / (d || 1), dz / (d || 1), 14) >= d - .2;   // 12/19 目が 大きいので 見える はんいは あかい クラゲ（7m）の 倍の 14m
          if (k.cool > 0) k.cool -= dt;
          const turnTo = (ax, az, sp) => { let da = Math.atan2(ax, az) - k.h; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; k.h += da * Math.min(1, dt * sp); };
          const step = (tx, tz, sp) => { const ax = tx - k.x, az = tz - k.z, L = Math.hypot(ax, az); if (L < .15) return true; turnTo(ax, az, 6); const m = Math.min(L, sp * dt), nx = k.x + ax / L * m, nz = k.z + az / L * m;
            const inB = C.blocked(k.x, k.z, .7), ok = (x, z) => inZ(k, x, z) && (inB || !C.blocked(x, z, .7)); if (ok(nx, nz)) { k.x = nx; k.z = nz; k.av = 0; return false; }
            // 12/19 いわや 大きな イカに ぶつかったら、よこへ まわりこむ（まえは そこで とまって いた）。まわる 向きは しばらく おなじに
            const b0 = Math.atan2(ax, az); for (const o of [.5, 1, 1.4, 1.9]) for (const sg of (k.av ? [k.av, -k.av] : [1, -1])) { const bb = b0 + sg * o, x = k.x + Math.sin(bb) * m, z = k.z + Math.cos(bb) * m; if (ok(x, z)) { k.x = x; k.z = z; k.av = sg; turnTo(Math.sin(bb), Math.cos(bb), 6); return false; } }
            return true; };
          if (k.st === "walk") {   // うろうろ（ゆっくり）
            if (canSee && !(k.cool > 0)) { k.st = "spot"; k.stT = .4 / C.DM; SND.beat(1); }
            else { if (!k.tgt || (k.tl -= dt) <= 0) { for (let n = 0; n < 12; n++) { const x = k.zn[0] + 1.5 + rr(0, k.zn[1] - k.zn[0] - 3), z = k.zn[2] + 1.5 + rr(0, k.zn[3] - k.zn[2] - 3); if (!C.blocked(x, z, .8)) { k.tgt = [x, z]; k.tl = rr(4, 7); break; } } }
              if (k.tgt && step(k.tgt[0], k.tgt[1], 1.3 * C.DM)) k.tgt = null; } }
          else if (k.st === "spot") { turnTo(dx, dz, 8); if ((k.stT -= dt) <= 0) { k.st = "chase"; k.chaseT = 0; k.lastX = mp.x; k.lastZ = mp.z; k.lost = 0; } }   // 見つけた！（0.5びょう とまって 目が 光る）
          else if (k.st === "chase") { k.chaseT += dt;
            if (canSee) { k.lastX = mp.x; k.lastZ = mp.z; k.lost = 0; } else k.lost += dt;
            if (k.chaseT > 6 || k.lost > 1.5 || G3.hid || !inZ(k, mp.x, mp.z)) { k.st = "walk"; k.tgt = null; k.cool = 3; }   // あきらめる
            else step(k.lastX, k.lastZ, 4.0 * C.DM); }   // 12/20 ためなしの 触手は 反則球、ためると にげきれる → 触手は のばさず、からだで おいかける
          if (!G3.hid && G3.grace <= 0 && d < 1.1) { kCaught(); return; }   // からだに さわる
        } else if (quiet && calm) k.st = "walk";
        else if (!act && k.st !== "walk" && !G3.page) k.st = "walk";
        // みため
        const ch = k.st === "chase", spot = k.st === "spot";
        k.g.position.set(k.x, Y0 + .1 + Math.sin(t * 1.6 + k.ph) * .1, k.z); k.g.rotation.y = k.h; k.b.rotation.x = ch ? .18 : 0;
        k.tents.forEach((tg, j) => { tg.rotation.y = (j ? -1 : 1) * (.12 + (ch ? .06 * Math.sin(t * 7 + j) : 0)); tg.rotation.x = .55; });
        k.ey.forEach(e => { e.material.emissiveIntensity = calm ? .2 : spot ? 1.6 + .6 * Math.sin(t * 30) : ch ? 1 : .2; e.material.emissive.setRGB(...(calm ? [.45, .7, 1] : [1, .5, .3])); });
        k.b.children[0].material.emissiveIntensity = ch ? .9 + .3 * Math.sin(t * 9) : .4; } });
    const allReset = () => { gateOpen = drained = calm = done = awake = false; whaleGo = false; rise = 0; izumiK = 0; ang = 0; sus = 0; gateG.position.y = Y0; gateG.visible = true; kg.material.opacity = .4; tamaS.visible = false; tamaS.material.emissiveIntensity = 0;
      uzu.forEach(g => { g.visible = true; g.scale.setScalar(1); }); uzuWall.visible = true; lamps.forEach(l => { l.lit = false; l.pearl.visible = false; }); whale.position.set(0, Y0 + 8.5, 10); whale.rotation.set(0, Math.PI, 0);
      EYEM.emissive.setRGB(1, .69, .38); RED.color.set("#c8644c"); C.reset(); G3.key = false; DOOR[0] = 0; DOOR[1] = -2.6; C.toDoor(); };
    const anim = (sec, f, end) => { let u = 0; const tk = (t, dt) => { u = Math.min(1, u + dt / sec); f(u); if (u >= 1) { ticks.splice(ticks.indexOf(tk), 1); if (end) end(); } }; ticks.push(tk); };
    const horn = () => { const A = K.snd && K.snd(); if (!A) return; const AC = A.AC, at = AC.currentTime; [110, 220].forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = i ? "sine" : "triangle";
      o.frequency.setValueAtTime(f * .96, at); o.frequency.linearRampToValueAtTime(f, at + .3); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(i ? .06 : .14, at + .25); g.gain.linearRampToValueAtTime(.0008, at + 2); o.connect(g).connect(A.out); o.start(at); o.stop(at + 2.05); }); };
    const near = (x, z, r) => (a, b) => Math.hypot(a - x, b - z) < r, look_ = (k, act, test) => ({ key: "look:" + k, act, run: d => openLook(root, k, d), test });
    const trig = [
      { key: "eup", act: "クジラに のる（第4層へ）", start: [0, -2.6], test: (x, z) => x > -2.6 && x < 2.6 && z > -1.8 && z < .6, run: () => K.go("eup") },
      { key: "egate", act: "真水の かぎで とびらを あける", test: (x, z) => !gateOpen && Math.abs(x) < 3 && z > -13.6 && z < -11.4,
        run: d => { gateOpen = true; DOOR[0] = 0; DOOR[1] = -12; SND.gate(); kg.material.opacity = 0; anim(1.6, u => { gateG.position.y = Y0 - u * (WH2 + .1); }, () => { gateG.visible = false; });
          page("とびらが ひらいた！", "第1層の 真水の かぎで、さいごの とびらが ひらいた。<br>……ひろまの まんなかで、" + cR("大きな 目") + "が ゆっくり ひらいた。ダイオウイカだ！<br>ゆかの " + cY("あかるい ところ") + "は、イカの 目が 見て いる ところ。はいらない ように、" + cB("いわの かげ") + "を つたって すすもう。<br>まずは、東の だいで " + cY("しおひる たま") + "を かざして、おくの うずを とめよう。<br>" + cR("わかい ダイオウイカ") + "にも 気を つけて。見つかると おいかけて くるよ。", ["すすむ"], () => { awake = true; G3.grace = 1.5; d(); }); } },
      { key: "etama", act: "しおひる たまを かざす", test: (x, z) => gateOpen && !drained && Math.hypot(x - tamaD[0], z - tamaD[1] - .6) < 1.8,
        run: d => { drained = true; SND.drain(); tamaS.visible = true; anim(2.4, u => { tamaS.material.emissiveIntensity = 1.5 * Math.sin(u * Math.PI); uzu.forEach(g => g.scale.setScalar(1 - u)); uzuWall.material.opacity = .25 * (1 - u); }, () => { uzu.forEach(g => { g.visible = false; }); uzuWall.visible = false; });
          sus = 0; page("うずが しずまった！", "第2層の しおひる たまを かざすと、おくの うずが すうっと しずまった。<br>ダイオウイカが おどろいて、" + cY("ぐるりと まわりを 見はじめた") + "。目が ぴかっと 光ったら、ふりかえる あいずだよ。<br>おくの 3つの とうろうに、第3層の " + cY("しんじゅ") + "の 光を ともそう。<br>あぶないと 感じた " + cR("わかい ダイオウイカ") + "たちが 3びき、親を まもりに あらわれた！<br>真水が ながれこんで、" + cR("あかい クラゲ") + "は " + cB("マミズクラゲ") + "に かわったよ。", ["すすむ"], () => { G3.grace = 1.5; d(); }); } },
      ...lamps.map((l, i) => ({ key: "elamp" + i, act: "しんじゅを とうろうに おく", test: (x, z) => drained && !l.lit && Math.hypot(x - l.x, z - l.z) < 1.9,
        run: d => { l.lit = true; l.pearl.visible = true; SND.key(); const n = lamps.filter(o => o.lit).length; sus = 0;
          if (n < 3) { page("とうろうに 光が ともった（" + n + "／3）", "しんじゅの やさしい 光が ともった。<br>ダイオウイカの 目が、すこし おだやかに なった みたい。目の 光が とどく ところも、みじかく なったよ。", ["すすむ"], () => { G3.grace = 1.5; d(); }); return; }
          calm = true; G3.key = true; ang = Math.round(ang / TAU) * TAU; EYEM.emissive.setRGB(.45, .7, 1); EYEM.emissiveIntensity = .6; RED.color.set("#e0806a");
          page("3つの 光が ともった！", "3つの しんじゅの 光が、ひろまを やさしく てらした。<br>ダイオウイカは、もう こちらを にらまない。ふるえて いた うでも、しずかに なった。<br>……イカの まえへ いって、第4層の " + cY("ほらがい") + "を ふいて みよう。", ["すすむ"], () => d()); } })),
      { key: "ehorn", act: "ほらがいを ふく", test: (x, z) => calm && !done && Math.abs(x - CX) < 2.6 && z > CZ + 4.2 && z < CZ + 7,
        run: d => { done = true; horn(); whaleGo = true; G3.grace = 99; const w0 = whale.position.clone(); d();
          anim(3.4, u => { const k = u * u * (3 - 2 * u); whale.position.set(0, w0.y + (Y0 + 7 - w0.y) * k, w0.z + (CZ + 4 - w0.z) * k); rise = 1.2 * k; izumiK = k; }, () => page("ぼおおー……", "ほらがいの 音が ひろまに ひびいた。<br>上から、" + cB("わだつみの クジラ") + "が おりて きた。ダイオウイカの 目が まるく なる。<br>イカが ふわりと うきあがると、その 下で、なにかが あおく 光った……。", ["見る"], () => {
            tale("b4", "わだつみの いずみ", "イカが まもって いたのは、海の そこから わきでる <b>真水の いずみ</b>だった。<br>おやしきの いどの 真水も、ぜんぶ ここから きて いたんだ。<br><span style=\"color:#7a5ab0\">海の そこから 真水が わきだす「海底湧水（かいてい ゆうすい）」は 本当に ある。</span><span style=\"color:#7a5ab0\">日本でも、富山湾（とやまわん）や 鳥海山（ちょうかいさん）の ちかくの 海で 見つかって いる。</span><span style=\"color:#7a5ab0\">山に ふった 雨が、土の 中を とおって、海の そこから でて くるんだ。</span>", ["つづきを よむ"], () => {
              const rec = C.record(5, "第5層"); page("第5層 クリア！", "ダイオウイカが、ながい うでを ゆらゆら ふった。「ありがとう」と いって いる みたい。<br>クジラが、せなかに のって いいよ、と いって いる。<br>真水の かぎの おはなしは、これで おしまい。" + rec + C.runEnd(), ["クジラと 海の 上へ（まちへ）", "もう いちど", "第4層へ もどる"],
                i => { if (i === 0) { K.go("yout"); return; } if (i === 2) { K.go("eup"); return; } allReset(); }); }); })); } },
      look_("eup", "クジラを 見あげる", near(0, -1.2, .6)), look_("eika", "ダイオウイカを 見る", near(CX - 3, CZ + 3.4, .9)), look_("eeye", "大きな 目を 見る", near(CX + 3, CZ + 3.4, .9)),
      look_("etouro", "とうろうを 見る", (x, z) => lamps.some(l => Math.hypot(x - l.x, z - l.z) < 1.6)),
      ...C.trig];
    return C.wrap({ trig, occ, tick: (t, dt, mp, me) => { for (const f of ticks) f(t, dt, mp, me); } });
  }

  (window.UmiPorts = window.UmiPorts || {}).yashiki = {
    title: "クラゲの おばけやしき", sub: "第1層・しずんだ おやしき", hint: "ちかへの とびらの かぎを さがそう。クラゲに さわられないように<br>あぶない ときは たんすや カーテンに かくれよう",
    indoor: true, bgm: "fushigi", light: { hemi: ["#c8bef0", "#7a6458", 1.05], sun: ["#c8d4ff", 1.7], exp: 1.08 },
    map: { x0: -22, x1: 22, z0: -30, z1: 4, b: [],
      p: [["house", 0, 1.4, "いりぐち", "#c8543a", 0, -2.2], ["clock", -5, -1.6, "ホール", "#8a7ab0", 0, 0, 1], ["ehon", -12, -7, "絵の ろうか", "#d8a84a", 0, -2, 1], ["fish", -14, -16, "しょくどう", "#c8543a", 0, 0, 1],
        ["wave", 0, -20, "いど", "#2a6a9a", 0, -2.2], ["book", 14, -20, "しょさい", "#3a78b0", 0, -2.2], ["jelly", 16.5, -4, "ちかへ", "#7a62a8", 0, 2.4]] },
    mapCol: (x, z, y) => y === null ? [46, 40, 66] : room(x, z) === "yard" ? [150, 164, 150] : (Math.abs(x) < 1.1 && z > -9) ? [168, 66, 78] : [168, 124, 92],
    zoneY, surface, isPath: () => false, grassOk: () => false,
    sky: ["#16132a", "#241f3c", "#2e2848"], fog: [24, 64], sea: "#2a3a58", foamX: 0, sun: "#c8d4ff", blur: .6, grassCol: "#5a8a5e",
    flowers: ["#ffffff", "#c8b4ff", "#9adcff", "#f6c2a8"], gulls: [], away: ["lion", "shirokuma", "iruka"], folkMax: 3,
    spots: [[-3, -3.5], [3.5, -5], [-12, -7], [-11, -14], [-4, -18], [4, -24], [11, -15], [17, -23], [9.5, -3]],
    lines: {
      kuma: ["この おやしき、ずっと むかしから 海の そこに あるんだって", "だんろの 火、あおい いろだね。ふしぎだなあ"],
      usagi: ["ろうかの 絵の 魚、いま こっちを 見なかった？", "なかにわの いど、のぞいて みた？"],
      neko: ["しょさいの 本、ぜんぶ 海の 本みたい", "くらい ところ、ちょっと すきなんだ"],
      penguin: ["せんすいふくの 人形、かっこいいね", "ちかへの かいだん、つめたい 風が ふいて くるよ"],
      shirokuma: ["シャンデリアが クラゲの 形なんだ", "大きな 時計、ふりこだけ うごいて いるよ"],
      iruka: ["ここ、すこし しおの においが するね", "なかにわから 月が 見えるよ"],
      panda: ["しょさいの つくえに、ひかる たまが あったよ", "しょくどうの テーブル、ながーい！"],
      lion: ["こわく ないよ。ぼく、ゆうきが あるからね", "ものおきに いかりが あったよ"] },
    build };
  // 第2層（おなじ ファイルに いれて、第1層から すぐ おりられる ように する）
  window.UmiPorts.yashikib = {
    title: "クラゲの おばけやしき", sub: "第2層・やしきの ちかぐら", hint: "いどの そこの「しおひる たま」で、ふなつきばの 水を ひかせよう<br>あぶない ときは たるや かめに かくれよう",
    indoor: true, bgm: "fushigi", light: { hemi: ["#a8c4e8", "#4a5468", 1.05], sun: ["#a8c8ff", 1.5], exp: 1.08 },
    map: { x0: -28, x1: 26, z0: -36, z1: 6, b: [],
      p: [["house", 16, 2.6, "第1層へ", "#c8543a", 0, -2.2], ["tree", -16, -6, "ワインぐら", "#8a4a5a", 0, -2.2], ["fish", 1, -8, "しょくりょうこ", "#a8744a", 0, -2.2],
        ["book", 18, -16, "どうぐの へや", "#7a5a3a", 0, -2.4], ["jelly", -19, -24, "いどの そこ", "#3a8ab0", 0, -2.4], ["wave", 0, -26, "ふなつきば", "#2a6a9a", 0, -2.4]] },
    mapCol: (x, z, y) => y === null ? (inW1(x, z) ? [40, 96, 140] : [26, 24, 40]) : inW1(x, z) ? [70, 80, 96] : ({ shoku: [128, 96, 72], dougu: [128, 96, 72], minato: [120, 92, 68], ido: [74, 92, 100] })[room2(x, z)] || [104, 110, 124],
    zoneY: (x, z) => !room2(x, z) ? null : inW1(x, z) ? stairY1(x, z) : .5, surface: (x, z) => ({ shoku: "wood", dougu: "wood", minato: "wood" })[room2(x, z)] || "stone", isPath: () => false, grassOk: () => false,
    sky: ["#0c1422", "#14203a", "#1a2a44"], fog: [20, 56], sea: "#1a3048", foamX: 0, sun: "#a8c8ff", blur: .6, grassCol: "#3f7a5e",
    flowers: ["#ffffff", "#9adcff", "#c8b4ff"], gulls: [], away: ["lion", "shirokuma", "iruka"], folkMax: 3,
    spots: [[13, -4], [0, -1.6], [-16, -1.6], [1, -5.6], [18, -14], [-20, -17], [-8, -21]],
    lines: {
      kuma: ["つけものの におい、すっぱいね", "ふなつきばに 小舟が あったよ"],
      usagi: ["いどの そこから、上に 光が 見えるね", "ほした さかな、こっち 見てない？"],
      neko: ["ほした さかな、ひとつ もらえないかな", "つめたくて、ひんやり するね"],
      penguin: ["ここ、海の においが いっぱい！", "ふなつきばの 水、およげそう"],
      shirokuma: ["しおひる たまって、どんな たまかな", "ぽちゃん って 音が したよ"],
      iruka: ["海への 出口が あるね", "水の 音が すると おちつくなあ"],
      panda: ["ワインの たな、めいろ みたい", "かべに 海そうが はえてる"],
      lion: ["こわく ないよ。ちかだって へっちゃら", "ふるい 書きつけ、なんて かいて あるの？"] },
    build: build2 };
  // 第3層（2026-12-18。おなじ ファイルに いれて、第2層から すぐ おりられる ように する）
  window.UmiPorts.yashikic = {
    title: "クラゲの おばけやしき", sub: "第3層・わだつみの みや", hint: "大きな 貝の しんじゅを 3つ あつめて、拝殿の わだつみの もんに はめよう<br>あぶない ときは みすや たいこの うしろに かくれよう",
    indoor: true, bgm: "fushigi", light: { hemi: ["#a8c0e8", "#3a4458", 1.1], sun: ["#a8c8ff", 1.55], exp: 1.1 },
    map: { x0: -34, x1: 30, z0: -52, z1: 6, b: [],
      p: [["house", 0, 2.6, "第2層へ", "#c8543a", 0, -2.2], ["light", 0, -16, "参道", "#8ab8d8", 0, -2.2], ["ehon", -11.5, -12, "壁画", "#d8a84a", 0, -2.2], ["view", -25, -14, "かがみの ま", "#9a8a5a", 0, -2.4],
        ["wave", -25, -32, "宮殿の 庭", "#2a6a9a", 0, -2.4], ["crab", 9.5, -14, "宝物の 蔵", "#c8543a", 0, -2.4], ["church", 0, -33, "拝殿", "#b0604e", 0, -2.4], ["jelly", 0, -44.5, "わだつみの もん", "#7a62a8", 0, -2.4], ["sign", 21, -31, "玉座の ま", "#d8a84a", 0, -2.4]] },
    mapCol: (x, z, y) => y === null ? (inR(OKU, x, z) ? [30, 44, 80] : [20, 22, 36]) : room3(x, z) === "niwa" ? (x > -27.5 && x < -22.5 && z > -31.5 && z < -26.5 ? [58, 120, 160] : [88, 98, 112]) : ({ haiden: [128, 112, 116], gyokuza: [132, 118, 100], takara: [126, 110, 96] })[room3(x, z)] || [104, 110, 128],
    zoneY: (x, z) => room3(x, z) ? .5 : null, surface: () => "stone", isPath: () => false, grassOk: () => false,
    sky: ["#080e1c", "#0e1830", "#14203a"], fog: [20, 60], sea: "#12243a", foamX: 0, sun: "#9ac0ff", blur: .6, grassCol: "#3f7a5e",
    flowers: ["#ffffff", "#9adcff", "#c8b4ff"], gulls: [], away: ["lion", "shirokuma", "iruka"], folkMax: 3,
    spots: [[-1.5, -4], [1.2, -14], [-9, -12], [-24, -12], [-24, -35], [7, -11], [-3, -30], [18, -30]],
    lines: {
      kuma: ["とりいが ある。神社 みたい", "しんじゅ、どこに あるかな"],
      usagi: ["貝が ひらいた！ いまだよ", "かがみに なにか うつった……？"],
      neko: ["石灯籠の 火、青いね", "もんの くぼみ、3つ あるね"],
      penguin: ["ここ、神さまの おうち なのかな", "鈴が ちりんって なった"],
      shirokuma: ["かべの え、クジラが いる", "もんの むこう、なにが あるんだろう"],
      iruka: ["たからもの、きらきら", "あわが のぼって いくよ"],
      panda: ["チューブワームって、口が ないんだって", "玉座、おおきいね"],
      lion: ["こわく ないよ。ふかい ところも へっちゃら", "はしら、まっかだった みたい"] },
    build: build3 };
  // 第4層（2026-12-18。おなじ ファイルに いれて、第3層から すぐ おりられる ように する）
  window.UmiPorts.yashikid = {
    title: "クラゲの おばけやしき", sub: "第4層・クジラの ねどこ", hint: "こもりうたの 石 4まいの うたを すきな じゅんばんで きいて、こおりの ほらがいを とりだそう<br>石を きくと ちかみちが ひらく。光の はしらが めじるし",
    indoor: true, bgm: "fushigi", light: { hemi: ["#a4bce8", "#3c4660", 1.12], sun: ["#a4c0ff", 1.5], exp: 1.08 },
    map: { x0: -28, x1: 28, z0: -56, z1: 6, b: [],
      p: [["house", 0, 2.6, "第3層へ", "#c8543a", 0, -2.2], ["fish", -20, -18, "クジラの ほね", "#c8c0a8", 0, -2.4], ["wave", -17, -41, "こおりの くぼみ", "#3a8ab0", 0, -2.4],
        ["book", 0, -17, "まんなかの ひろば", "#8a94b0", 0, -2.4], ["tree", 20, -18, "ウミユリの にわ", "#b88ab8", 0, -2.4], ["jelly", 0, -44, "クジラの ねどこ", "#5c6e9e", 0, -2.4]] },
    mapCol: (x, z, y) => y === null ? [18, 20, 34] : room4(x, z) === "koori" ? [150, 184, 214] : room4(x, z) === "nedoko" ? [74, 82, 108] : [92, 98, 118],
    zoneY: (x, z) => room4(x, z) ? .5 : null, surface: () => "stone", isPath: () => false, grassOk: () => false,
    sky: ["#04070f", "#0a1020", "#0e162a"], fog: [18, 58], sea: "#0e1e34", foamX: 0, sun: "#94b4ff", blur: .6, grassCol: "#3f7a5e",
    flowers: ["#ffffff", "#9adcff", "#c8b4ff"], gulls: [], away: ["lion", "shirokuma", "iruka"], folkMax: 3,
    spots: [[-3, -6], [3, -12], [-17, -24], [-19, -41], [0, -30], [17, -24], [-6, -40], [8, -44]],
    lines: {
      kuma: ["あの クジラ、ねむってるね", "しろい つぶが ふって くるよ"],
      usagi: ["メンダコ、かわいい！", "ほらがいって、どんな 音かな"],
      neko: ["こおりの くぼみ、さむい……", "ちょうちんの さかな、光ってる"],
      penguin: ["こおり、だいすき！", "ここ、すごく ふかい 海の そこ みたい"],
      shirokuma: ["石に うたが ほって あるよ", "クジラの むねびれ、ながいね"],
      iruka: ["クジラの うた、きこえるかな", "クジラは ぼくの なかまだよ"],
      panda: ["グソクムシ、ダンゴムシ みたい", "あの ほね、クジラの ほね なんだって"],
      lion: ["こわく ないよ。クジラだって へっちゃら", "こおりの 中に なにか あるよ"] },
    build: build4 };
  // 第5層（2026-12-19。真水の かぎの おはなしの さいご。第4層で クジラに のって くる）
  window.UmiPorts.yashikie = {
    title: "クラゲの おばけやしき", sub: "第5層・ダイオウイカの ひろま", hint: "ゆかの あかるい ところは イカの 目。いわの かげを つたって すすもう<br>これまでの 階で 手に いれた ものを つかおう",
    indoor: true, bgm: "fushigi", light: { hemi: ["#a8a8e0", "#38344e", 1.1], sun: ["#b0a8ff", 1.45], exp: 1.08 },
    map: { x0: -18, x1: 18, z0: -50, z1: 6, b: [],
      p: [["house", 0, 2.6, "第4層へ", "#c8543a", 0, -2.2], ["light", 0, -14, "さいごの とびら", "#8ab8d8", 0, -2.2], ["wave", 13, -32, "しおひる たまの だい", "#3a8ab0", 0, -2.4], ["jelly", 0, -29, "ダイオウイカ", "#c8644c", 0, -2.4], ["light", 0, -46.2, "とうろう", "#e8c870", 0, -2.2]] },
    mapCol: (x, z, y) => y === null ? [16, 14, 28] : room5(x, z) === "hiroma" ? [86, 84, 110] : [96, 96, 118],
    zoneY: (x, z) => room5(x, z) ? .5 : null, surface: () => "stone", isPath: () => false, grassOk: () => false,
    sky: ["#05040c", "#0c0a1a", "#120f24"], fog: [16, 50], sea: "#0e0c22", foamX: 0, sun: "#a8a0ff", blur: .6, grassCol: "#3f7a5e",
    flowers: ["#ffffff", "#9adcff", "#c8b4ff"], gulls: [], away: ["lion", "shirokuma", "iruka"], folkMax: 2,
    spots: [[-2.4, -3], [2.4, -4], [-3, -9], [3, -10]],
    lines: {
      kuma: ["あの 目、大きいね……", "いわの かげに いれば、見えないよ"],
      usagi: ["イカの うで、10本 あるね", "とうろうに 光を ともそう"],
      neko: ["ここ、すごく ふかい……", "ゆかの 光に はいらない ように"],
      penguin: ["うずが まわってる！", "クジラが まって いて くれるよ"],
      shirokuma: ["イカさん、こわがって いるのかな", "ぴかっと したら、ふりかえる あいず"],
      iruka: ["クジラさん、ここまで はこんで くれたね", "ダイオウイカって、本当に いるんだよ"],
      panda: ["しんじゅ、まだ もってるよ", "まんなかの 下、なにか 光ってる？"],
      lion: ["こわく ないよ。……ちょっとだけ こわい", "さいごの とびらだ"] },
    build: build5 };
})();
