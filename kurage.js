/* 2026-12-13 ほうそくの あそび（ためし）：クラゲを おうちへ（アイデア）
   ・海の 流れは「水は 通れる 道を 通って、高い ところから ひくい ところへ」の 計算（ポテンシャル流）で 出す
   ・いわを ゆびで うごかすと、流れが その場で かわる。クラゲ（ミズクラゲ）は 流れに のって 運ばれる
   ・1つの ステージで おしえる ほうそくは 1つ。説明は 読ませず、クリアした あとに「ナゾ カード」で わかる
   ・2026-12-13 見た目を まちと 同じ 3D（three.js）の はこにわに。水面の さざなみが 流れの 向きと はやさで うごく。
     「クラゲを 流す」と「やりなおす」を 2つに わけた（やりなおすと 流す前に もどる。いわの 場所は そのまま）
   ・軽さ：流れの 計算は マス目だけ（いわを 動かした ときだけ 解きなおす）。あそぶ あいだ まちの 3D は 止める。
     画面の こまかさは Pixel 6a で なめらかに 動く ていどに おさえる
   ・ゲームの 記録には さわらない。クリアは この端末に だけ のこす（ためしの あいだ） */
(function () {
  if (window.UmiKurage) return;
  const css = `
.kg{position:absolute;inset:0;z-index:6;display:grid;place-items:end center;padding:12px 10px calc(env(safe-area-inset-bottom,0px) + 12px);background:rgba(40,60,80,.35);font-family:var(--display,"Zen Maru Gothic",sans-serif);-webkit-user-select:none;user-select:none}
.kg *{box-sizing:border-box}
.kg .kin{position:relative;width:min(100%,460px);max-height:94vh;display:flex;flex-direction:column;background:#fffaf0;color:#5a3e26;border-radius:22px;overflow:hidden;box-shadow:0 6px 0 rgba(90,60,30,.25)}
.kg .khd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px 4px;flex:none}
.kg .khd small{display:block;font-size:12px;font-weight:700;opacity:.7}
.kg .khd b{display:block;font-size:20px;font-weight:900;line-height:1.2}
.kg .kx{all:unset;cursor:pointer;flex:none;background:#f3e9d4;border-radius:14px;padding:8px 12px;font-size:14px;font-weight:900}
.kg .kpic{margin:0 -2px}
.kg .kpic svg{display:block;width:100%;height:auto}
.kg .kpic + .klead{margin-top:-2px}
.kg .kbody{overflow:auto;padding:4px 12px 12px;display:grid;gap:8px}
.kg .klead{margin:0;font-size:15px;font-weight:700;line-height:1.6}
.kg .kch{background:#fff;border:3px solid #f0e2c6;border-radius:18px;padding:8px 10px 10px;display:grid;gap:6px}
.kg .kchh{display:flex;justify-content:space-between;align-items:baseline;gap:6px}
.kg .kchh b{font-size:16px;font-weight:900}
.kg .kchh small{font-size:11px;font-weight:700;opacity:.7}
.kg .kchl{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.kg .kchl .klv{flex-direction:column;gap:2px;padding:6px 2px;border-width:2px;border-radius:14px;text-align:center}
.kg .kchl .klv small{font-size:10px;line-height:1.3}
.kg .kchl .klv .kn{width:34px;height:34px;font-size:17px;border-radius:12px}
.kg .klv0{margin:6px 2px 0;font-size:14px;font-weight:900;color:#8a6a48;line-height:1.5}
.kg .klv{all:unset;cursor:pointer;display:flex;align-items:center;gap:12px;background:#fff;border:3px solid #f0e2c6;border-radius:18px;padding:10px 14px;box-shadow:0 3px 0 rgba(90,60,30,.15)}
.kg .klv[disabled]{opacity:.45;cursor:default}
.kg .klv .kn{flex:none;width:40px;height:40px;border-radius:14px;display:grid;place-items:center;font-size:20px;font-weight:900;color:#fff;background:#5aa9d6}
.kg .klv.ok .kn{background:#4aa874}
.kg .klv b{display:block;font-size:16px;font-weight:900}
.kg .klv small{display:block;font-size:12px;font-weight:700;opacity:.75}
.kg .kcard{width:100%;background:#fffaf0;color:#5a3e26;border:3px solid #f0e2c6;border-radius:18px;padding:14px;display:grid;gap:8px;box-shadow:0 4px 0 rgba(90,60,30,.18)}
.kg .kcard small{font-size:12px;font-weight:900;color:#e8608a}
.kg .kcard b{font-size:18px;font-weight:900;line-height:1.4}
.kg .kcard p{margin:0;font-size:14px;font-weight:700;line-height:1.7}
.kg .kcard .klife{background:#eef7fb;border-radius:12px;padding:8px 10px}
.kg .kbtns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:4px}
.kg .knazo{display:grid;gap:8px;margin-top:4px}
.kg .knazo h3{margin:6px 0 0;font-size:14px;font-weight:900}
.kg .kgo{all:unset;cursor:pointer;background:#e8608a;color:#fff;font-size:16px;font-weight:900;border-radius:18px;padding:11px 18px;box-shadow:0 4px 0 #b83e66;text-align:center;white-space:nowrap}
.kg .kgo.sub{background:#fffaf0;color:#5a3e26;box-shadow:0 4px 0 #d8c8a4}
.kg .kgo[disabled]{opacity:.55;cursor:default}
/* 3D の あそび がめん（まちと 同じ つくり） */
.kg.k3{display:block;padding:0;background:#cfe8f0}
.kg.k3 canvas.kcv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.kg.k3 .ktop{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;pointer-events:none}
.kg.k3 .kttl{background:#fffaf0;color:#5a3e26;border-radius:16px;padding:6px 14px 7px;box-shadow:0 3px 0 rgba(90,60,30,.22)}
.kg.k3 .kttl b{display:block;font-size:18px;font-weight:900;line-height:1.25}
.kg.k3 .kttl small{display:block;font-size:12px;font-weight:700;opacity:.7}
.kg.k3 .ktools{display:flex;gap:6px;pointer-events:auto}
.kg.k3 .ktb{all:unset;cursor:pointer;background:rgba(255,250,240,.94);color:#5a3e26;font-size:14px;font-weight:900;border-radius:14px;padding:9px 12px;box-shadow:0 3px 0 rgba(90,60,30,.2)}
.kg.k3 .ktb.back{background:#2a8ac8;color:#fff;box-shadow:0 3px 0 #17609a}
.kg.k3 .kq{position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 66px);margin:0 auto;max-width:440px;background:rgba(255,250,240,.94);color:#5a3e26;border-radius:14px;padding:7px 12px;font-size:14px;font-weight:900;line-height:1.55;text-align:center;box-shadow:0 3px 0 rgba(90,60,30,.18);pointer-events:none}
.kg.k3 .khint{position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 130px);text-align:center;pointer-events:none;transition:opacity .8s}
.kg.k3 .khint span{display:inline-block;background:rgba(42,138,200,.92);color:#fff;font-size:14px;font-weight:900;border-radius:14px;padding:6px 12px}
.kg.k3 .kbot{position:absolute;left:0;right:0;bottom:0;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 16px);display:grid;justify-items:center;gap:10px;pointer-events:none}
.kg.k3 .kcnt{background:rgba(255,250,240,.94);color:#5a3e26;font-size:15px;font-weight:900;border-radius:14px;padding:6px 14px;box-shadow:0 3px 0 rgba(90,60,30,.18)}
.kg.k3 .kbtnrow{display:flex;gap:10px;pointer-events:auto}
.kg.k3 .kmsg{position:absolute;inset:0;display:none;place-items:center;padding:16px;background:rgba(40,70,90,.25)}
.kg.k3 .kmsg.on{display:grid}
.kg.k3 .kmsg .kcard{max-width:420px}
.kg.k3 .kload{position:absolute;inset:0;display:grid;place-items:center;color:#5a3e26;font-size:15px;font-weight:900;background:#cfe8f0;transition:opacity .5s}
`;
  // マップ：# りく  . 水  I 流れが 入って くる  O 流れが 出ていく  H おうち  R うごかせる いわ  X うごかせない いわ
  // 2026-12-13 20もん（5しょう×4もん）。どの もんも 流れの 計算で「正しく おけば 7ひき ぜんぶ かえる」「はじめの ままでは かえれない」「前より 手数か むずかしさが ます」を たしかめた
  const LV = [
    { t: "わかれみち", q: "クラゲが 半分しか おうちに かえれないよ。どうしたら ぜんぶ かえれるかな？", hint: "ひかって いる いわは、ゆびで うごかせるよ",
      m: ["###III###", "###...###", "#.......#", "#.#####.#", "#.#####.#", "#.#####.#", "#.#####H#", "#.#####H#", "#.#####.#", "#.#####.#", "#.......#", "#R......#", "###...###", "###OOO###"] },
    { t: "ふさがった 道", q: "いわが おうちへの 道を ふさいで いるよ。どこへ うごかせば いいかな？",
      m: ["###III###", "###...###", "#.......#", "#R#####.#", "#.#####.#", "#.#####.#", "#H#####.#", "#H#####.#", "#.#####.#", "#.#####.#", "#.......#", "###...###", "###...###", "###OOO###"] },
    { t: "よこみち", q: "まん中に よこみちが あるよ。どこを ふさげば ぜんぶ かえれるかな？",
      m: ["###III###", "###...###", "#.......#", "#.#####.#", "#.#####.#", "#.......#", "#.#####.#", "#.#####.#", "#H#####.#", "#H#####.#", "#.......#", "###...###", "###.R.###", "###OOO###"] },
    { t: "わかれる ねっこ", q: "みぎの 道は とちゅうで 2つに わかれて いるよ。いわ 1つで たりるかな？",
      m: ["###III###", "###...###", "#.......#", "#.#####.#", "#.#####.#", "#.###...#", "#.###.#.#", "#H###.#.#", "#H###.#.#", "#.###.#.#", "#.......#", "###...###", "###.R.###", "###OOO###"] },
    { t: "いきどまりの いりえ", q: "おうちの いりえに、クラゲが 入って いけないよ。なぜかな？", hint: "水の もようを 見てね。流れが 見えるよ",
      m: ["###III###", "###...###", "#.......#", "#.#####.#", "#.#####H#", "#.#####H#", "#.#####R#", "#.#####.#", "#.#####.#", "#.......#", "###...###", "###...###", "###...###", "###OOO###"] },
    { t: "よこの へや", q: "おうちは よこの へやの 中。へやに 流れを 通すには？",
      m: ["###III###", "###...###", "####.####", "##...####", "##H#.####", "##H#.####", "##R#.####", "##.#.####", "##...####", "####.####", "###...###", "###...###", "###...###", "###OOO###"] },
    { t: "入り口と 出口", q: "おうちの 道に いわが 2つ。クラゲが 通れる ように するには？",
      m: ["###III###", "###...###", "#.......#", "#R#####.#", "#.#####.#", "#H#####.#", "#H#####.#", "#.#####.#", "#R#####.#", "#.#####.#", "#.......#", "###...###", "###...###", "###OOO###"] },
    { t: "ふたつの ぬけ道", q: "おうちの 先が ふさがって いるよ。ほかにも 道が 2つ あるね。",
      m: ["###III###", "###...###", "#.......#", "#.##.##.#", "#.##.##.#", "#.##.##H#", "#.##.##H#", "#.##.##R#", "#.##.##.#", "#.......#", "###...###", "###.R.###", "###...###", "###OOO###"] },
    { t: "4つの 道", q: "道が 4つ。いわ 2つで たりるかな？ わかれる ところを よく 見てね。",
      m: ["###III###", "#.......#", "#.......#", "#.#.###.#", "#.#.###.#", "#.#.#...#", "#.#H#.#.#", "#.#H#.#.#", "#.#.#.#.#", "#.#.#.#.#", "#.......#", "###...###", "###R.R###", "###OOO###"] },
    { t: "よこみちの 先", q: "よこみちで つながった 3つの 道。どこを ふさぐと いいかな？",
      m: ["###III###", "#.......#", "#.##.##.#", "#.##.##.#", "#.##.##.#", "#.......#", "#.##.##.#", "#.##H##.#", "#.##H##.#", "#.##.##.#", "#.......#", "###...###", "###R.R###", "###OOO###"] },
    { t: "いい ところの いわ", q: "いわが 1つ、もう いい ところに あるよ。のこりの 2つを どこへ？",
      m: ["###III###", "#.......#", "#.......#", "#.#.#.#.#", "#.#.#.#.#", "#R#.#.#.#", "#.#H#.#.#", "#.#H#.#.#", "#.#.#.#.#", "#.......#", "#.......#", "###...###", "###R.R###", "###OOO###"] },
    { t: "3つの いわ", q: "4つの 道が よこみちで つながって いるよ。いわ 3つで おうちへ。",
      m: ["###III###", "#.......#", "#.......#", "#.#.#.#.#", "#.#.#.#.#", "#.......#", "#.#.#.#.#", "#.#.#.#.#", "#.#.#H#.#", "#.#.#H#.#", "#.......#", "#R.....R#", "###.R.###", "###OOO###"] },
    { t: "せまくする 場所", q: "いわで 道を せまく して いるのに、かえれない クラゲが いるよ。どこを せまく すると いいかな？",
      m: ["###III###", "###...###", "###...###", "###R.R###", "###...###", "###...###", "###...###", "###...###", "###.H.###", "###.H.###", "###...###", "###...###", "###...###", "###OOO###"] },
    { t: "ひろい 海", q: "ひろい 海だよ。いわで 流れの 道を 作ろう。水の はやさも 見てね。",
      m: ["###III###", "#.......#", "#.......#", "#.R.R.R.#", "#.......#", "#.......#", "#...##..#", "#...##HH#", "#...##HH#", "#...##..#", "#.......#", "###...###", "###...###", "###OOO###"] },
    { t: "せまい 出口", q: "ひろい 海から 出口へ。おうちの よこを 通らせない ように するには？",
      m: ["###III###", "##.....##", "#.......#", "#.R...R.#", "#.......#", "#.......#", "##.....##", "###...###", "###..H###", "###..H###", "###...###", "###...###", "###...###", "###OOO###"] },
    { t: "すみの おうち", q: "ひろい 海の すみに おうち。いわ 3つで 流れを あつめよう。",
      m: ["###III###", "##.....##", "##.....##", "##R.R.R##", "##.....##", "##.....##", "##.....##", "##....###", "##...H###", "##...H###", "##....###", "###...###", "###...###", "###OOO###"] },
    { t: "うごかない いわ", q: "こい 色の いわは うごかせないよ。でも 道を ふさいで くれて いるね。", hint: "こい 色の いわは うごかないよ",
      m: ["###III###", "#.......#", "#.......#", "#X#.#.#.#", "#.#.#.#.#", "#.#.#H#.#", "#.#.#H#.#", "#.#.#R#.#", "#.#.#.#.#", "#.......#", "#.......#", "###...###", "###R.R###", "###OOO###"] },
    { t: "うらの 道", q: "よこみちと いきどまり。いままでの ちえを ぜんぶ つかおう。",
      m: ["###III###", "#.......#", "#.......#", "#.##.##.#", "#.##.##.#", "#.......#", "#.##.##.#", "#.##.##H#", "#.##.##H#", "#.##.##R#", "#.......#", "#R..R...#", "###...###", "###OOO###"] },
    { t: "くびれ", q: "ひだりの 道には せまい ところが あるよ。いわを うまく つかおう。",
      m: ["###III###", "#.......#", "#.......#", "#..###..#", "#..###..#", "##.###..#", "#..###..#", "#..###H.#", "#..###H.#", "#..###..#", "#.......#", "#R..R..R#", "###...###", "###OOO###"] },
    { t: "ウミナゾの 海", q: "さいごの 海。うごかない いわ、いきどまり、よこみち。7ひき ぜんぶ かえせるかな？",
      m: ["###III###", "#.......#", "#.......#", "#.#.#.#.#", "#.#X#.#.#", "#.......#", "#.#.#.#.#", "#.#H#.#.#", "#.#H#.#.#", "#.#R#.#.#", "#.......#", "#R..R..R#", "###...###", "###OOO###"] },
    // 2026-12-13 中級（ためし）：アカクラゲも 流されて きた。J＝アカクラゲの 入り口、K＝アカクラゲの おうち。
    // 流れの 計算で「正しく おけば 2しゅるい とも 60ぴき 中 60ぴき じぶんの おうち」「はじめの ままでは できない」「あとの もんほど 手数か 正しい おき方の すくなさが ます」を たしかめた
    { t: "まじわらない 流れ", q: "アカクラゲも 流されて きたよ。ミズクラゲは ミズクラゲの おうちへ、アカクラゲは アカクラゲの おうちへ かえそう。", hint: "クラゲは じぶんの おうちに だけ 入るよ",
      m: ["##I###J##", "##.###.##", "##.....##", "###...###", "###...###", "###...###", "##.....##", "##.###.##", "##H###K##", "##H###K##", "##.###.##", "##R###.##", "##.###.##", "##O###O##"] },
    { t: "ふたつの 入り口", q: "ミズクラゲが、アカクラゲの 道へ 行って しまうよ。どうしたら いいかな？",
      m: ["#I#####J#", "#.#####.#", "#.#####.#", "#.......#", "#R#####.#", "#.#####.#", "#H#####K#", "#H#####K#", "#.#####.#", "#.#####.#", "#.#####.#", "#.#####.#", "#.#####.#", "#O#####O#"] },
    { t: "まん中の 道", q: "どちらの おうちの 道も、下が ふさがって いるよ。いわ 2つを どこへ うごかそう？",
      m: ["#I#####J#", "#.#####.#", "#.#####.#", "#.......#", "#.##.##.#", "#.##.##.#", "#.##.##.#", "#H##.##K#", "#H##.##K#", "#.##.##.#", "#.##.##.#", "#R##.##R#", "#.##.##.#", "#O##O##O#"] },
    { t: "2つの よこみち", q: "よこみちが 2つ。2しゅるいの 流れを、うまく わけられるかな？",
      m: ["#I#####J#", "#.#####.#", "#.......#", "#.##.##.#", "#.##.##.#", "#.......#", "#.##.##.#", "#H##.##.#", "#H##.##.#", "#.##.##K#", "#.##.##K#", "#.##.##.#", "#R..R..R#", "#O##O##O#"] },
    { t: "ならんだ おうち", q: "4つの 道の まん中に、おうちが 2つ ならんで いるよ。いわ 2つで 流れを わけよう。",
      m: ["#I#####J#", "#.#####.#", "#.......#", "#.#.#.#.#", "#.#.#.#.#", "#.......#", "#.#.#.#.#", "#.#H#K#.#", "#.#H#K#.#", "#.#.#.#.#", "#.......#", "#R..X..R#", "###.R.###", "###OOO###"] },
    // 2026-12-13 上級（ためし）：ダムで 流れが 見えない。流す まで 流れは かくれて いて、流しはじめたら いわは うごかせない。
    // 流れの 計算で「正しく おけば 60ぴき 中 60ぴき おうち」「はじめの ままでは できない」「正しい おき方の わりあいが 中級より すくない」を たしかめた
    { t: "まよいみち", q: "ダムの むこうで クラゲが まって いるよ。流れは 見えない。水が どの 道を 通るか、そうぞうして いわを おこう。",
      m: ["###III###", "#.......#", "#.#####.#", "#.#...#.#", "#.#.#.#.#", "#.#.#.#.#", "#...#H..#", "###.#H###", "#...#.#.#", "#.###.#.#", "#.....#.#", "#R.R....#", "###...###", "###OOO###"] },
    { t: "3つの 道", q: "道が 3つ。おうちは ひだりの 道。水を ぜんぶ ひだりへ 行かせるには？",
      m: ["###III###", "###...###", "###...###", "#.......#", "#.##.##.#", "#.##.##.#", "#H##.##.#", "#H##.##.#", "#.##.##.#", "#.##.##.#", "#.......#", "#..R.R..#", "###...###", "###OOO###"] },
    { t: "まん中の おうち", q: "おうちは まん中の 道。まっすぐ 流れて きそう だけど、ほんとう かな？",
      m: ["###III###", "#.......#", "#.#.#.#.#", "#.#.#.#.#", "#.......#", "#.##.##.#", "#.##H##.#", "#.##H##.#", "#.##.##.#", "#.......#", "#.#.#.#.#", "#R..R..R#", "###...###", "###OOO###"] },
    { t: "たった 1つの 場所", q: "いわ 1つで できるよ。でも、おける 場所は たった 1つ。どこ かな？",
      m: ["###III###", "#.......#", "#.##.##.#", "#.##.##.#", "#.......#", "#H##.##.#", "#H##.##.#", "#.......#", "#.##.##.#", "#.##.##.#", "#.....###", "#R..R..R#", "###...###", "###OOO###"] },
    { t: "ふかい おうち", q: "おうちは 下の ほうの まん中。こまかい 道が たくさん あるよ。いわ 2つで、水を おうちへ あつめよう。",
      m: ["###III###", "#.......#", "#.#.#.#.#", "#.#.#.#.#", "#.#.#.#.#", "#.......#", "##.#.#.##", "##.#.#.##", "##.#H#.##", "##.#H#.##", "#.......#", "#R..R..R#", "###...###", "###OOO###"] },
    // 2026-12-13 超級（ためし）：w＝流れて くる じゅんばん（a＝アカ・m＝ミズ・_＝1.1びょう あき）。流して いる とちゅうで いわを うごかさないと 解けない
    { t: "きりかえ", w: "aaa____mmmm", hint: "クラゲが 流れて いる あいだも、いわは うごかせるよ", q: "アカクラゲが 先に、ミズクラゲが あとから 流れて くるよ。とちゅうで 道を きりかえよう。",
      m: ["###III###", "###...###", "####.####", "#.......#", "#.#####.#", "#K#####H#", "#.#####.#", "#R#####.#", "#.#####.#", "#.#####.#", "#.......#", "####.####", "###...###", "###OOO###"] },
    { t: "いったり きたり", w: "aa___mmm___aa", q: "アカ・ミズ・アカの じゅんに 流れて くるよ。なんど きりかえれば いいかな？",
      m: ["###III###", "###...###", "####.####", "#.......#", "#.#####.#", "#H#####K#", "#.#####.#", "#.#####R#", "#.#####.#", "#.#####.#", "#.......#", "####.####", "###...###", "###OOO###"] },
    { t: "まって もらう", w: "amamama", q: "アカクラゲと ミズクラゲが かわりばんこに 来るよ。でも おうちは 入り口と 反対がわ。",
      m: ["#JJJ#III#", "#...#...#", "##.###.##", "#.......#", "#.#####.#", "#.#####.#", "#H#####K#", "#.#####.#", "#R#####.#", "#.......#", "####.####", "###...###", "###R..###", "###OOO###"] },
    { t: "3つの 道", w: "amamama", q: "まん中の 道は 外の 海へ ぬけて しまう。いわ 3つで、じゅんばんを つくろう。",
      m: ["#JJJ#III#", "#...#...#", "##.###.##", "#.......#", "#.##.##.#", "#.##.##.#", "#H##.##K#", "#.##.##.#", "#R##R##R#", "#.......#", "####.####", "###...###", "###...###", "###OOO###"] },
    { t: "どっちを 待たせる", w: "mamamam", q: "こんどは ミズクラゲが 先に 来るよ。入り口の 形を よく 見て、どちらを 待たせるか きめよう。",
      m: ["#JJJ#III#", "#.R.#...#", "#...##.##", "#.......#", "#.##.##.#", "#.##.##.#", "#H##.##K#", "#.##R##R#", "#.##.##.#", "#.##.##.#", "#.......#", "####.####", "###...###", "###OOO###"] }
  ];
  // 章と ナゾ カード（章の さいごの もんを クリアすると 1まい）
  const CH = [
    { t: "ふさぐ", nazo: { t: "ふさぐと、のこった 道へ", p: "水は 通れる ところを 通って 流れて いく。1つの 道を ふさぐと、その 水は のこった 道へ ぜんぶ あつまるよ。", life: "川あそびで 石を ならべると、水の 流れる 道を かえられる。田んぼの 水の 入り口も 同じ しくみだよ。" } },
    { t: "ぬける 道", nazo: { t: "ぬける 道が ないと、流れは こない", p: "行き止まりの いりえには、水が 入って こない。出口が できると、はじめて 水が 通りぬけるよ。", life: "へやの まどを 1つ あけても、風は あまり 入らない。むかいの まども あけると、風が 通りぬけるよ。" } },
    { t: "えらぶ", nazo: { t: "クラゲは 流れに のって くらす", p: "クラゲは 泳ぐ 力が よわく、海の 流れに 運ばれて くらして いる。こういう 生きものを「プランクトン」と いうよ。", life: "川で ものを 落としたら、流れの 先（下流・かりゅう）を さがすと 見つかる ことが 多いよ。" } },
    { t: "はやさ", nazo: { t: "せまい ところでは、はやく なる", p: "同じ りょうの 水が せまい ところを 通ると、流れは はやく なる。せまい 道では、水の もようも はやく 走って いたね。", life: "ホースの 先を 指で すこし つぶすと、水が 遠くまで とぶ。それと 同じ ほうそくだよ。" } },
    { t: "くみあわせ", nazo: { t: "水は 通りやすい 道を たくさん 通る", p: "道が いくつも あると、水は 広くて みじかい 道ほど たくさん 流れる。ぜんぶの 道を 見てから、どこを ふさぐか きめると うまく いくよ。", life: "こんで いる 駅でも、広い 通路ほど 人が たくさん 流れる。電気も、通りやすい 線ほど たくさん 流れるよ。" } }
  ];
  CH.push({ t: "ふたつの 流れ", lv: "中級", n: 5, nazo: { t: "ふたつの 流れは まじわらない", p: "2つの 入り口から 入った 水は、同じ 道を 通っても まざらずに、ならんで 流れて いく。流れの すじは とちゅうで 交わらないから、左から 来た クラゲは 左がわ、右から 来た クラゲは 右がわを 流れるよ。", life: "大きな 川が 合わさる ところでは、色の ちがう 2つの 水が、しばらく まざらずに ならんで 流れる ことが あるよ。" } });
  CH.push({ t: "見えない 流れ", lv: "上級", n: 5, hide: 1, nazo: { t: "見えなくても、流れは よめる", p: "水は いつも 同じ きまりで 流れる。ふさげば のこった 道へ。ぬける 道が なければ 来ない。広くて みじかい 道ほど たくさん 流れる。きまりを 知って いれば、見えない 流れも 先に よめるよ。", life: "天気よほうも 同じ。風や 空気の きまりを つかって、まだ 来て いない 雨を 先に よんで いるよ。" } });   // 2026-12-13 上級（ためし）
  CH.push({ t: "じゅんばんと タイミング", lv: "超級", n: 5, nazo: { t: "止めて 待たせると、じゅんばんが つくれる", p: "流れは 交わらないから、ならんで 来た 2つの むれは、そのままでは 入れかわらない。片方の 道を ふさいで 待たせ、もう 片方を 先に 通す。道を かえてから 流しなおせば、じゅんばんを つくれる。いつ うごかすかも 大切だよ。", life: "電車の 線路の ポイントや、道路の 信号も 同じ。止めて 待たせる ものと、通す ものを、じゅんばんに きりかえて、ぶつからない ように して いるよ。" } });
  { let s0 = 0; CH.forEach(c => { c.s = s0; c.n = c.n || 4; c.lv = c.lv || "初級"; s0 += c.n; }); }   // 初級 4もん×5しょう、中級 5もん
  const chOf = li => CH.findIndex(c => li >= c.s && li < c.s + c.n), chLast = c => c.s + c.n - 1;
  const two = L => L.m[0].includes("J") || (L.w || "").includes("a");   // アカクラゲも いる 海
  const GW = 9, GH = 14, SC = 4, NX = GW * SC, NY = GH * SC, NN = NX * NY, JN = 7;   // 2026-12-13 1回に 流す クラゲは 7ひき（7は ウミナゾに よく 出てくる 数）
  const Y_WATER = .55, Y_LAND = .9, Y_JEL = .4;
  const lsKey = pid => "umiKurage2:" + (pid || "");   // 2026-12-13 20もんに したので 記録を あたらしく
  // 2026-12-13 クリアの 記録は この 端末と、プレイヤーの きろく（家族版は クラウド）の りょうほうに のこす。
  // 読む ときは 2つを あわせる（どちらかが きえても、クリアが きえない ように）
  const plOf = pid => { try { return pid && typeof players !== "undefined" && players[pid] ? players[pid] : null; } catch (e) { return null; } };
  const uni = (...ls) => [...new Set([].concat(...ls.map(l => Array.isArray(l) ? l : [])))].filter(n => Number.isInteger(n) && n >= 0 && n < 35).sort((a, b) => a - b);
  const lsRead = pid => { try { return (JSON.parse(localStorage.getItem(lsKey(pid)) || "null") || {}).c; } catch (e) { return []; } };
  const getRec = pid => { const p = plOf(pid); return { c: uni(lsRead(pid), p && p.kurage && p.kurage.c) }; };
  const setRec = (pid, r) => { const c = uni(r.c, lsRead(pid)); try { localStorage.setItem(lsKey(pid), JSON.stringify({ c })); } catch (e) {}
    const p = plOf(pid); if (!p) return; const cc = uni(c, p.kurage && p.kurage.c); p.kurage = { c: cc };
    try { if (typeof pushPlayer === "function") pushPlayer(pid, x => ({ kurage: { c: uni(cc, x.kurage && x.kurage.c) }, at: x.at })); } catch (e) {} };
  const syncRec = pid => { const p = plOf(pid); if (!p) return; const loc = uni(lsRead(pid)), cl = uni(p.kurage && p.kurage.c); if (loc.some(n => !cl.includes(n))) setRec(pid, { c: loc }); };   // この 端末に だけ ある クリアを クラウドへ
  const loadThree = () => new Promise((ok, ng) => { if (window.THREE) return ok(); const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"; sc.onload = () => ok(); sc.onerror = ng; document.head.appendChild(sc); });
  let styled = false;
  // 2026-12-13 絵本の 挿絵：日記の 挿絵と 同じ しくみ（sjPic：水さいの にじみ・紙の きめ・ぎざぎざの ふち・小物は クレヨン）。
  // ミズクラゲは ずかんの 絵（実物を たしかめて 描いた もの）を そのまま つかう。本体に sjPic が ない ときは 絵なしで 動く
  const PICS = {
    open: { bg: "shore", p: ["sun", ["splash", 70, 74, 1.1], ["splash", 214, 70, .9]], c: [["mizu", 86, 104, 96], ["mizu", 156, 118, 83, 1], ["mizu", 228, 100, 89]], alt: "大きな 波が きて、ミズクラゲたちが 流されて しまった" },
    end: { bg: "shore", u: 1, n: 1, p: [["glow", 150, 92, 1.5], ["bubbles", 40, 70, .8]], b: [["weed", 26, 150], ["weed", 276, 150, .9]], c: [["mizu", 150, 70, 89], ["mizu", 92, 84, 76], ["mizu", 208, 84, 76, 1], ["mizu", 60, 112, 69], ["mizu", 240, 112, 69, 1], ["mizu", 122, 118, 66], ["mizu", 180, 118, 66, 1]], alt: "7ひき みんな、おうちの いりえに かえって きた" },
    ch: [
      { bg: "shore", u: 1, b: [["rock", 64, 140], ["rock", 236, 142, .8]], p: [["arrow", 150, 64, 1]], c: [["mizu", 106, 92, 92], ["mizu", 196, 82, 83, 1]], alt: "いわで 道を ふさぐと、流れが かわった" },
      { bg: "shore", u: 1, b: [["weed", 36, 150], ["weed", 62, 150, .8], ["weed", 262, 150, .9]], p: [["bubbles", 230, 60, 1]], c: [["mizu", 140, 84, 96], ["mizu", 200, 104, 76, 1]], alt: "ぬけ道が できて、いりえまで 流れが とどいた" },
      { bg: "reef", u: 1, b: [["coral", 46, 142, .8], ["coral", 258, 144, .7]], p: [["school", 236, 50, 1]], c: [["mizu", 96, 78, 86], ["mizu", 156, 100, 79, 1], ["mizu", 210, 84, 73]], alt: "クラゲは 流れに のって ただよう" },
      { bg: "open", u: 1, p: [["glass", 150, 40, 1]], c: [["mizu", 110, 100, 92, 1], ["mizu", 204, 96, 79]], alt: "せまい ところを、びゅんと ぬけた" },
      { bg: "shore", u: 1, n: 1, p: [["glow", 150, 92, 1.4]], b: [["weed", 30, 150], ["weed", 272, 150, .9]], c: [["mizu", 150, 76, 89], ["mizu", 96, 98, 73], ["mizu", 204, 98, 73, 1]], alt: "おうちの いりえが、やさしく ひかって いる" },
      { bg: "shore", u: 1, b: [["weed", 30, 150], ["rock", 150, 146, .8], ["weed", 270, 150, .9]], p: [["bubbles", 150, 44, .9]], c: [["mizu", 88, 84, 90], ["mizu", 116, 116, 70, 1], ["aka", 206, 82, 92, 1], ["aka", 182, 116, 72]], alt: "ミズクラゲと アカクラゲが、ならんで 流れて いく" }
      ,{ bg: "open", u: 1, n: 1, p: [["glow", 150, 88, 1.3], ["bubbles", 56, 58, .8]], c: [["mizu", 118, 92, 90], ["mizu", 196, 98, 78, 1]], alt: "見えない 流れを よんで、おうちへ" }
      ,{ bg: "shore", u: 1, b: [["rock", 150, 144, .8], ["weed", 30, 150], ["weed", 270, 150, .9]], p: [["arrow", 150, 60, 1]], c: [["aka", 96, 88, 90], ["mizu", 206, 92, 84, 1]], alt: "じゅんばんに 道を きりかえて、おうちへ" }
    ]
  };
  const pic = P => { try { return typeof sjPic === "function" && P ? '<div class="kpic">' + sjPic(P) + '</div>' : ""; } catch (e) { return ""; } };

  function open(host, opt) {
    opt = opt || {}; syncRec(opt.pid);
    if (!styled) { const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); styled = true; }
    window.__umiTownPause = true;   // まちの 3D を 止めて、スマホを 熱く しない
    const root = document.createElement("div"); root.className = "kg";
    host.appendChild(root);
    let game = null;
    const close = () => { if (game) game.stop(); game = null; window.__umiTownPause = false; root.remove(); if (opt.onClose) opt.onClose(); };

    function card(n, btns, P) { return '<div class="kcard">' + pic(P) + '<small>ナゾ カード</small><b>' + n.t + '</b><p>' + n.p + '</p><p class="klife">くらしの なかでは：' + n.life + '</p>' + (btns ? '<div class="kbtns">' + btns + '</div>' : "") + '</div>'; }
    function menu() {
      if (game) { game.stop(); game = null; }
      root.className = "kg";
      const R = getRec(opt.pid);
      const cards = CH.filter(c => R.c.includes(chLast(c)));
      root.innerHTML = '<div class="kin"><div class="khd"><div><small>ほうそくの あそび（ためし）</small><b>クラゲを おうちへ</b></div><button type="button" class="kx">もどる</button></div><div class="kbody">' +
        pic(R.c.includes(19) ? PICS.end : PICS.open) + '<p class="klead">' + (R.c.includes(19) ? "7ひき みんな、おうちに かえれたね！ なんど でも あそべるよ。" : "") + '大きな 波で 流された ミズクラゲ 7ひきを、もとの おうちへ かえそう。いわを うごかして、海の 流れを かえてね。</p>' +
        CH.map((c, k) => (k === 0 || CH[k - 1].lv !== c.lv ? '<p class="klv0">' + c.lv + (c.lv === "中級" ? "（ためし）：アカクラゲも 流されて きた！ それぞれの おうちへ かえそう。" : c.lv === "上級" ? "（ためし）：ダムで 流れが 見えない！ 流れを よんで から、いわを おこう。" : c.lv === "超級" ? "（ためし）：流して いる とちゅうでも、いわは うごかせる！ じゅんばんと タイミングを 考えよう。" : "") + '</p>' : "") + '<div class="kch"><div class="kchh"><b>' + (k + 1) + 'しょう ' + c.t + '</b><small>' + (R.c.includes(chLast(c)) ? "ナゾ カード ゲット！" : c.n + "もん クリアで ナゾ カード") + '</small></div><div class="kchl">' +
          [...Array(c.n).keys()].map(n => { const i = c.s + n, ok = R.c.includes(i), lock = i > 0 && !R.c.includes(i - 1);
            return '<button type="button" class="klv' + (ok ? " ok" : "") + '" data-i="' + i + '"' + (lock ? " disabled" : "") + '><span class="kn">' + (ok ? "✓" : i + 1) + '</span><small>' + LV[i].t + '</small></button>'; }).join("") + '</div></div>').join("") +
        (cards.length ? '<div class="knazo"><h3>あつめた ナゾ カード（' + cards.length + ' / ' + CH.length + '）</h3>' + cards.map(c => card(c.nazo, "", PICS.ch[CH.indexOf(c)])).join("") + '</div>' : "") + '</div></div>';
      root.querySelector(".kx").onclick = close;
      root.querySelectorAll(".klv").forEach(b => b.onclick = () => { if (!b.disabled) play(+b.dataset.i); });
    }

    function play(li) {
      if (game) { game.stop(); game = null; }
      const L = LV[li];
      root.className = "kg k3";
      root.innerHTML = '<canvas class="kcv"></canvas>' +
        '<div class="ktop"><div class="kttl"><b>' + L.t + '</b><small>' + CH[chOf(li)].lv + '・' + (chOf(li) + 1) + 'しょう ' + CH[chOf(li)].t + '・' + (li + 1) + ' / ' + LV.length + '</small></div><div class="ktools"><button type="button" class="ktb back">えらぶ</button></div></div>' +
        '<p class="kq">' + L.q + '</p><div class="khint"><span></span></div>' +
        '<div class="kbot"><div class="kcnt"></div><div class="kbtnrow"><button type="button" class="kgo sub kre">やりなおす</button><button type="button" class="kgo kgo1">クラゲを 流す</button></div></div>' +
        '<div class="kmsg"></div><div class="kload">海を じゅんび しているよ…</div>';
      root.querySelector(".back").onclick = () => menu();
      const loadEl = root.querySelector(".kload");
      let stopped = false; game = { stop: () => { stopped = true; } };
      loadThree().then(() => { if (!stopped) game = build3D(li, L); })
        .catch(() => { loadEl.textContent = "3Dの どうぐが よみこめなかったよ。えらぶ を おしてね"; });
    }

    function build3D(li, L) {
      const T = window.THREE, TAU = Math.PI * 2;
      const $ = s => root.querySelector(s);
      const cv = $(".kcv"), hintEl = $(".khint"), hintTx = hintEl.querySelector("span"), msg = $(".kmsg"), cnt = $(".kcnt"), goBtn = $(".kgo1"), reBtn = $(".kre");
      const disposers = [];
      const keep = o => { disposers.push(o); return o; };
      let seed = 7 + li * 13; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const rr = (a, b) => a + rnd() * (b - a);

      // ---- マップ ----
      const base = L.m.map(r => r.split("").map(c => c === "R" ? "." : c));   // X＝うごかせない いわ（そのまま のこす）
      const rocks = []; L.m.forEach((r, y) => r.split("").forEach((c, x) => { if (c === "R") rocks.push({ x, y, x0: x, y0: y }); }));
      const at = (x, y) => (x < 0 || y < 0 || x >= GW || y >= GH) ? "#" : base[y][x];
      const rockAt = (x, y) => rocks.find(r => r.x === x && r.y === y);
      const homeCells = [], kCells = []; base.forEach((r, y) => r.forEach((c, x) => { if (c === "H") homeCells.push({ x, y }); if (c === "K") kCells.push({ x, y }); }));
      const icells = [], jcells = []; base[0].forEach((c, x) => { if (c === "I") icells.push(x); if (c === "J") jcells.push(x); });
      const WV = L.w || "", TWO = two(L), NA = WV ? WV.split("a").length - 1 : TWO ? 3 : 0, HIDE = !!CH[chOf(li)].hide, WAIT = WV ? 20 : 8;   // WV＝超級の じゅんばん。超級は 流れが もどるまで 20びょう 待てる   // HIDE＝上級：流す まで 流れが 見えない
      let shown = !HIDE, tries = 0;   // アカクラゲは 3びき（ミズクラゲ 4ひき と あわせて 7ひき）
      const ocells = []; base[GH - 1].forEach((c, x) => { if (c === "O") ocells.push(x); });

      // ---- 流れの 計算（ポテンシャル流：水は 通れる ところを、高い ところから ひくい ところへ）----
      const solid = new Uint8Array(NN), fix = new Int8Array(NN), phi = new Float32Array(NN), vx = new Float32Array(NN), vy = new Float32Array(NN);
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) phi[j * NX + i] = 1 - j / (NY - 1);
      let scale = 0, blocked = false;
      function build() {
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          const k = j * NX + i, gx = Math.floor(i / SC), gy = Math.floor(j / SC), c = at(gx, gy), edge = i === 0 || j === 0 || i === NX - 1 || j === NY - 1;
          solid[k] = (c === "#" || c === "X" || rockAt(gx, gy)) ? 1 : 0;
          fix[k] = edge && (c === "I" || c === "J") ? 1 : edge && c === "O" ? 2 : 0;
          if (fix[k] === 1) phi[k] = 1; else if (fix[k] === 2) phi[k] = 0;
        }
      }
      function solve(iter) {
        for (let n = 0; n < iter; n++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          const k = j * NX + i; if (solid[k] || fix[k]) continue;
          let s = 0, c = 0;
          if (i > 0 && !solid[k - 1]) { s += phi[k - 1]; c++; } if (i < NX - 1 && !solid[k + 1]) { s += phi[k + 1]; c++; }
          if (j > 0 && !solid[k - NX]) { s += phi[k - NX]; c++; } if (j < NY - 1 && !solid[k + NX]) { s += phi[k + NX]; c++; }
          if (c) phi[k] += 1.85 * (s / c - phi[k]);
        }
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          const k = j * NX + i; if (solid[k]) { vx[k] = vy[k] = 0; continue; }
          const p = phi[k], e = i < NX - 1 && !solid[k + 1], w = i > 0 && !solid[k - 1], s = j < NY - 1 && !solid[k + NX], nn = j > 0 && !solid[k - NX];
          vx[k] = -((e ? phi[k + 1] : p) - (w ? phi[k - 1] : p)) / ((e && w) ? 2 : 1);
          vy[k] = -((s ? phi[k + NX] : p) - (nn ? phi[k - NX] : p)) / ((s && nn) ? 2 : 1);
        }
        // 入って くる 水の りょうを いつも 同じに する（川の 水の りょうは かわらない）
        let sum = 0, num = 0;
        for (let j = 1; j < SC; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; { const c0 = at(Math.floor(i / SC), 0); if ((c0 === "I" || c0 === "J") && !solid[k]) { sum += vy[k]; num++; } } }
        // 2026-12-13 出口から 水の 中を たどって 入り口に とどかなければ、流れは ない（全部 ふさいだ ときに、計算の のこりで クラゲが 動かない ように）
        const seen = new Uint8Array(NN), qu = []; for (let k = 0; k < NN; k++) if (fix[k] === 2 && !solid[k]) { seen[k] = 1; qu.push(k); }
        let reach = false; for (let h = 0; h < qu.length && !reach; h++) { const k = qu[h], i = k % NX; if (fix[k] === 1) reach = true;
          for (const n of [i > 0 ? k - 1 : -1, i < NX - 1 ? k + 1 : -1, k - NX, k + NX]) if (n >= 0 && n < NN && !solid[n] && !seen[n]) { seen[n] = 1; qu.push(n); } }
        const avg = num && reach ? sum / num : 0;
        blocked = avg < 1e-4; scale = blocked ? 0 : 1.0 / avg;   // 入り口で 1びょうに 1マス（2026-12-13 0.75→1.0。ひろい 海で 待たせすぎない）
        flowTexUpdate();
      }
      function vel(x, y) {
        const fx = x * SC - .5, fy = y * SC - .5, i0 = Math.max(0, Math.min(NX - 2, Math.floor(fx))), j0 = Math.max(0, Math.min(NY - 2, Math.floor(fy)));
        const tx = Math.max(0, Math.min(1, fx - i0)), ty = Math.max(0, Math.min(1, fy - j0)), k = j0 * NX + i0;
        const a = (1 - tx) * (1 - ty), b = tx * (1 - ty), c = (1 - tx) * ty, d = tx * ty;
        return [(vx[k] * a + vx[k + 1] * b + vx[k + NX] * c + vx[k + NX + 1] * d) * scale, (vy[k] * a + vy[k + 1] * b + vy[k + NX] * c + vy[k + NX + 1] * d) * scale];
      }
      const hard = (x, y) => { const i = Math.floor(x * SC), j = Math.floor(y * SC); if (i < 0 || j < 0 || i >= NX || j >= NY) return false; return solid[j * NX + i] === 1; };

      // ---- 3D の じゅんび（まちと 同じ 光の つけ方）----
      const R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
      R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
      const S = new T.Scene(); S.background = new T.Color("#cfe8f0");
      const hemi = new T.HemisphereLight(0xd8ecff, 0xd8b088, 1.25); S.add(hemi);
      const sun = new T.DirectionalLight(0xffe2b8, 2.8); sun.position.set(GW / 2 - 6, 14, GH / 2 - 4); sun.target.position.set(GW / 2, 0, GH / 2); sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
      S.add(sun); S.add(sun.target);
      const cam = new T.PerspectiveCamera(38, 1, .3, 200);

      // テクスチャ（キャンバスで 描く）
      function mk(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
      function tex(c, rep) { const t = keep(new T.CanvasTexture(c)); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = rep === false ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.anisotropy = 4; return t; }
      const GRASS = (() => { const [c, g] = mk(256, 256); g.fillStyle = "#8cc46a"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { g.fillStyle = "rgba(" + (rnd() < .5 ? "70,140,60" : "170,215,120") + "," + rr(.15, .35) + ")"; g.beginPath(); g.ellipse(rr(0, 256), rr(0, 256), rr(2, 8), rr(1, 3), rr(0, 3), 0, TAU); g.fill(); } return tex(c); })();
      const STONE = (() => { const [c, g] = mk(256, 256); g.fillStyle = "#d8c4a4"; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 42) for (let x = (y / 42 % 2) * 32; x < 320; x += 64) { g.fillStyle = ["#e4d2b2", "#d6bf9a", "#ddc8a6", "#cdb48c"][Math.floor(rr(0, 4))]; g.beginPath(); g.roundRect(x - 30, y + 2, 60, 38, 10); g.fill(); } return tex(c); })();
      const SAND = (() => { const [c, g] = mk(256, 256); g.fillStyle = "#f2d9a6"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { g.fillStyle = rnd() < .5 ? "rgba(200,160,100,.35)" : "rgba(255,248,225,.6)"; g.fillRect(rr(0, 256), rr(0, 256), rr(1, 3), rr(1, 3)); }
        for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(190,170,140,.5)"; g.beginPath(); g.ellipse(rr(0, 256), rr(0, 256), rr(3, 7), rr(2, 5), rr(0, 3), 0, TAU); g.fill(); } return tex(c); })();
      // 水の もよう（くりかえしても つなぎ目が 出ない なみの もよう）
      const NOISE = (() => { const n = 128, [c, g] = mk(n, n), img = g.createImageData(n, n), d = img.data;
        // くりかえしても つなぎ目の 出ない なめらかな もよう（r＝大きな うねり、g＝光の すじ）
        function vnoise(per) { const gr = []; for (let i = 0; i < per * per; i++) gr.push(rnd()); const f = t => t * t * (3 - 2 * t);
          return (x, y) => { const fx = x / n * per, fy = y / n * per, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = f(fx - x0), ty = f(fy - y0), G2 = (a, b) => gr[((b % per + per) % per) * per + ((a % per + per) % per)];
            const a = G2(x0, y0) + (G2(x0 + 1, y0) - G2(x0, y0)) * tx, b = G2(x0, y0 + 1) + (G2(x0 + 1, y0 + 1) - G2(x0, y0 + 1)) * tx; return a + (b - a) * ty; }; }
        const A = [vnoise(4), vnoise(8), vnoise(16)], B = [vnoise(6), vnoise(12), vnoise(24)];
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = A[0](x, y) * .55 + A[1](x, y) * .3 + A[2](x, y) * .15, b = B[0](x, y) * .5 + B[1](x, y) * .33 + B[2](x, y) * .17;
          const k = (y * n + x) * 4; d[k] = a * 255; d[k + 1] = b * 255; d[k + 2] = 128; d[k + 3] = 255; }
        g.putImageData(img, 0, 0); const t = keep(new T.CanvasTexture(c)); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
      // 流れの 地図（r,g＝流れの 向きと はやさ、b＝水の ところ）
      const fdata = new Uint8Array(NN * 4), FLOW = keep(new T.DataTexture(fdata, NX, NY, T.RGBAFormat));
      FLOW.magFilter = FLOW.minFilter = T.LinearFilter; FLOW.wrapS = FLOW.wrapT = T.ClampToEdgeWrapping;
      function flowTexUpdate() { const sh = shown ? 1 : 0; for (let k = 0; k < NN; k++) { const u = Math.max(-1, Math.min(1, vx[k] * scale / 4 * sh)), v = Math.max(-1, Math.min(1, vy[k] * scale / 4 * sh));
          fdata[k * 4] = 128 + u * 127; fdata[k * 4 + 1] = 128 + v * 127; fdata[k * 4 + 2] = solid[k] ? 0 : 255; }
        // 岸からの きょり（マス目 4つで 1マス）。浅い 岸べは 水色に すけ、まん中は 深い 青に
        const dist = new Int16Array(NN).fill(99), qu = []; for (let k = 0; k < NN; k++) if (solid[k]) { dist[k] = 0; qu.push(k); }
        for (let h = 0; h < qu.length; h++) { const k = qu[h], i = k % NX, j = (k - i) / NX, d = dist[k] + 1; if (d > 8) continue;
          if (i > 0 && dist[k - 1] > d) { dist[k - 1] = d; qu.push(k - 1); } if (i < NX - 1 && dist[k + 1] > d) { dist[k + 1] = d; qu.push(k + 1); }
          if (j > 0 && dist[k - NX] > d) { dist[k - NX] = d; qu.push(k - NX); } if (j < NY - 1 && dist[k + NX] > d) { dist[k + NX] = d; qu.push(k + NX); } }
        for (let k = 0; k < NN; k++) fdata[k * 4 + 3] = Math.min(8, dist[k]) / 8 * 255;
        FLOW.needsUpdate = true; }

      const geos = [], mats = [];
      const G = g => { geos.push(g); return g; }, Mt = m => { mats.push(m); return m; };
      const mLand = Mt(new T.MeshStandardMaterial({ color: "#ffffff", map: STONE, roughness: .85 }));
      const mGrass = Mt(new T.MeshStandardMaterial({ color: "#ffffff", map: GRASS, roughness: .9 }));
      const mSand = Mt(new T.MeshStandardMaterial({ color: "#ffffff", map: SAND, roughness: 1 }));

      // 海の そこ（すな）と、はこにわの 土台
      const bed = new T.Mesh(G(new T.PlaneGeometry(GW, GH)), mSand); bed.rotation.x = -Math.PI / 2; bed.position.set(GW / 2, 0, GH / 2); bed.receiveShadow = true; S.add(bed);
      SAND.repeat.set(GW / 3, GH / 3);
      const slab = new T.Mesh(G(new T.BoxGeometry(GW + .4, .9, GH + .4)), mLand); slab.position.set(GW / 2, -.45 - .001, GH / 2); slab.receiveShadow = true; S.add(slab);
      // まわりの 大地（草原が つづいて いる ように）
      const ground = new T.Mesh(G(new T.PlaneGeometry(80, 80)), Mt(new T.MeshStandardMaterial({ color: "#a6cf86", roughness: 1 }))); ground.rotation.x = -Math.PI / 2; ground.position.set(GW / 2, -.9, GH / 2); ground.receiveShadow = true; S.add(ground);

      // りく（うごかない いわ）：石の かべと、草の 上
      const walls = []; base.forEach((r, y) => r.forEach((c, x) => { if (c === "#") walls.push({ x, y }); }));
      const boxG = G(new T.BoxGeometry(1, Y_LAND + .02, 1)), topG = G(new T.BoxGeometry(1, .16, 1));
      const wallM = new T.InstancedMesh(boxG, mLand, walls.length), topM = new T.InstancedMesh(topG, mGrass, walls.length), o3 = new T.Object3D();
      walls.forEach((w, i) => { o3.position.set(w.x + .5, (Y_LAND + .02) / 2 - .01, w.y + .5); o3.updateMatrix(); wallM.setMatrixAt(i, o3.matrix); o3.position.set(w.x + .5, Y_LAND + .07, w.y + .5); o3.updateMatrix(); topM.setMatrixAt(i, o3.matrix); });
      wallM.castShadow = wallM.receiveShadow = topM.castShadow = topM.receiveShadow = true; S.add(wallM, topM);
      // 草の 上の かざり：まるい 木と 花（まちと おそろいの 色）
      const deco = new T.Group(); S.add(deco);
      const inner = walls.filter(w => [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => at(w.x + a, w.y + b) === "#"));
      const treeG = G(new T.IcosahedronGeometry(.34, 1)), trunkG = G(new T.CylinderGeometry(.06, .08, .35, 8));
      const leafM = Mt(new T.MeshStandardMaterial({ color: "#5fa64a", roughness: .8, flatShading: true })), leafM2 = Mt(new T.MeshStandardMaterial({ color: "#7cbf5a", roughness: .8, flatShading: true })), barkM = Mt(new T.MeshStandardMaterial({ color: "#8a5a34", roughness: .9 }));
      inner.forEach((w, i) => { if (rnd() > .45) return; const g = new T.Group(), s = rr(.75, 1.1);
        const tr = new T.Mesh(trunkG, barkM); tr.position.y = .17; g.add(tr);
        [[0, .5, 0, 1], [.16, .42, .08, .7], [-.14, .44, -.06, .72]].forEach(([a, b, c, k], n) => { const l = new T.Mesh(treeG, n ? leafM2 : leafM); l.position.set(a, b, c); l.scale.setScalar(k); l.castShadow = true; g.add(l); });
        g.position.set(w.x + .5 + rr(-.15, .15), Y_LAND + .15, w.y + .5 + rr(-.15, .15)); g.scale.setScalar(s); g.rotation.y = rr(0, TAU); deco.add(g); });
      const flowerG = G(new T.SphereGeometry(.045, 8, 6)), FL = ["#f6c34a", "#f2a2c6", "#ffffff", "#c9a7e8"].map(c => Mt(new T.MeshStandardMaterial({ color: c, roughness: .6 })));
      walls.forEach(w => { const n = Math.floor(rr(0, 3)); for (let k = 0; k < n; k++) { const f = new T.Mesh(flowerG, FL[Math.floor(rr(0, 4))]); f.position.set(w.x + rr(.15, .85), Y_LAND + .17, w.y + rr(.15, .85)); deco.add(f); } });

      // 水面（流れの 地図に そって、さざなみが うごく）
      const waterU = { uFlow: { value: FLOW }, uNoise: { value: NOISE }, uT: { value: 0 }, uGrid: { value: new T.Vector2(GW, GH) }, uSun: { value: new T.Vector3(-6, 14, -4).normalize() }, uPath: { value: new T.Vector3(-.2, .85, -.5).normalize() } };
      const mWater = Mt(new T.ShaderMaterial({ uniforms: waterU, transparent: true, depthWrite: false,
        vertexShader: "varying vec2 vC; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vC = w.xz; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: [
          "uniform sampler2D uFlow, uNoise; uniform float uT; uniform vec2 uGrid; uniform vec3 uSun, uPath; varying vec2 vC; varying vec3 vW;",
          "vec3 L(vec3 c){ return pow(c, vec3(2.2)); }",
          "void main(){",
          "  vec2 fuv = clamp(vC / uGrid, vec2(.001), vec2(.999));",
          "  if (vC.y > uGrid.y) fuv.y = .999;",
          "  vec4 f = texture2D(uFlow, fuv); vec2 fl = (f.rg * 2. - 1.) * 4.; float sp = length(fl);",
          "  float p0 = fract(uT * .5), p1 = fract(uT * .5 + .5), w0 = 1. - abs(p0 * 2. - 1.);",
          "  vec2 q = vC * .35;",
          "  float a0 = texture2D(uNoise, q - fl * p0 * .22).r, a1 = texture2D(uNoise, q + vec2(.37, .21) - fl * p1 * .22).r; float n = mix(a1, a0, w0);",
          "  vec2 q2 = vC * .55;",
          "  float b0 = texture2D(uNoise, q2 - fl * p0 * .4).g, b1 = texture2D(uNoise, q2 + vec2(.5, .13) - fl * p1 * .4).g; float m = mix(b1, b0, w0);",
          // 2026-12-13 浅い 岸べは 砂が すける 水色、まん中は 深い 青。さざなみに 日の 光が きらめき、空が うっすら うつる
          "  float depth = smoothstep(.04, .5, f.a);",
          "  vec3 shallow = L(vec3(.22, .70, .72)), deep = L(vec3(.06, .33, .60)), aqua = L(vec3(.50, .86, .93)), dark = L(vec3(.03, .22, .45)), sky = L(vec3(.74, .87, .97));",
          "  float spk = clamp(sp * .45, 0., 1.);",
          "  vec3 col = mix(shallow, deep, depth);",
          "  col = mix(col, col * 1.25, smoothstep(.3, .8, n) * .5);",
          "  float ridge = 1. - smoothstep(.0, .055 + sp * .02, abs(m - .5));",
          "  float trough = 1. - smoothstep(.0, .08, abs(m - .32));",
          "  float caus = ridge * (.25 + spk * .6);",
          "  float edge = 1. - smoothstep(.5, .95, f.b);",
          "  col = mix(col, dark, trough * (.15 + spk * .3) * depth);",
          "  col = mix(col, aqua, clamp(caus * .6 + edge * .3, 0., .8));",
          // さざなみの かたむき（面の 向き）を もようから 出して、日の 光の てりかえしを 計算する
          "  float hgt = n * .6 + m * .4;",
          "  vec3 Pw = vec3(vC.x, hgt * .16, vC.y);",
          "  vec3 N = normalize(cross(dFdy(Pw), dFdx(Pw))); if (N.y < 0.) N = -N;",
          "  vec3 V = normalize(cameraPosition - vW);",
          "  float fres = pow(1. - max(dot(N, V), 0.), 3.);",
          "  col = mix(col, sky, fres * .25);",
          "  vec3 Hh = normalize(V + uSun);",
          "  float glint = pow(max(dot(N, Hh), 0.), 260.) * 1.6;",
          // 太陽の 光の 道：水面に うつる 太陽の ほうへ、きらめきが 帯に なって つづく
          "  vec3 Rf = reflect(-V, N); float path = pow(max(dot(Rf, uPath), 0.), 24.);",
          "  float spark = smoothstep(.62, .9, n * .5 + m * .5);",
          "  glint += path * spark * .55;",
          "  col += L(vec3(1., .94, .80)) * glint;",
          "  float a = mix(.5, .85, depth) + caus * .08 + edge * .08 + glint * .4 + fres * .1;",
          "  gl_FragColor = vec4(col, clamp(a, 0., .95));",
          "  #include <tonemapping_fragment>",
          "  #include <colorspace_fragment>",
          "}"].join("\n") }));
      const mCaus = Mt(new T.ShaderMaterial({ uniforms: waterU, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        vertexShader: "varying vec2 vC; void main(){ vec4 w = modelMatrix * vec4(position,1.); vC = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: [
          "uniform sampler2D uFlow, uNoise; uniform float uT; uniform vec2 uGrid; varying vec2 vC;",
          "void main(){",
          "  vec4 f = texture2D(uFlow, clamp(vC / uGrid, vec2(.001), vec2(.999)));",
          "  if (f.b < .5) discard;",
          "  vec2 fl = (f.rg * 2. - 1.) * 4.;",
          "  float p0 = fract(uT * .5), p1 = fract(uT * .5 + .5), w0 = 1. - abs(p0 * 2. - 1.);",
          "  vec2 q = vC * .9;",
          "  float c1 = mix(texture2D(uNoise, q + vec2(.3, .7) - fl * p1 * .3 + uT * vec2(.013, .021)).g, texture2D(uNoise, q - fl * p0 * .3 + uT * vec2(.013, .021)).g, w0);",
          "  float c2 = texture2D(uNoise, q * 1.37 + vec2(.61, .17) - uT * vec2(.019, .011)).g;",
          "  float web = pow(1. - abs(c1 - c2), 22.);",
          "  float shal = 1. - smoothstep(.1, .8, f.a);",
          "  gl_FragColor = vec4(vec3(1., .93, .72) * web * (.14 + shal * .2), 1.);",
          "}"].join("\n") }));
      const caus = new T.Mesh(G(new T.PlaneGeometry(GW, GH)), mCaus); caus.rotation.x = -Math.PI / 2; caus.position.set(GW / 2, .02, GH / 2); caus.renderOrder = 1; S.add(caus);
      const water = new T.Mesh(G(new T.PlaneGeometry(GW, GH, 1, 1)), mWater); water.rotation.x = -Math.PI / 2; water.position.set(GW / 2, Y_WATER, GH / 2); water.renderOrder = 2; S.add(water);
      // 入り口と 出口の しるし（水の 上の やじるし）
      function arrowTex(col) { const [c, g] = mk(64, 64); g.fillStyle = col; g.beginPath(); g.moveTo(14, 18); g.lineTo(50, 18); g.lineTo(32, 46); g.closePath(); g.fill(); return tex(c, false); }
      const mArrow = Mt(new T.MeshBasicMaterial({ map: arrowTex("#ffffff"), transparent: true, opacity: .8, depthWrite: false }));
      const arrows = [];
      icells.concat(jcells, ocells.map(x => x + 100)).forEach(v => { const x = v % 100, isO = v >= 100, a = new T.Mesh(G(new T.PlaneGeometry(.5, .5)), mArrow); a.rotation.x = -Math.PI / 2; a.position.set(x + .5, Y_WATER + .02, isO ? GH - .3 : .45); a.renderOrder = 3; S.add(a); arrows.push(a); });

      // 上級の ダム：入り口を 木の いたで せきとめる。流すと 上へ あがって、流れが 生まれる
      const dam = new T.Group(); let damY = 0;
      if (HIDE) { const mDam = Mt(new T.MeshStandardMaterial({ color: "#a8784a", roughness: .85 })), mDam2 = Mt(new T.MeshStandardMaterial({ color: "#8a5e36", roughness: .9 }));
        const xs = icells.concat(jcells), x0 = Math.min(...xs), x1 = Math.max(...xs) + 1, w = x1 - x0;
        for (let k = 0; k < 4; k++) { const b = new T.Mesh(G(new T.BoxGeometry(w + .3, .24, .2)), k % 2 ? mDam2 : mDam); b.position.set((x0 + x1) / 2, .32 + k * .26, .6); b.castShadow = true; dam.add(b); }
        [x0 - .08, x1 + .08].forEach(px => { const p = new T.Mesh(G(new T.BoxGeometry(.22, 1.5, .28)), mDam2); p.position.set(px, .75, .6); p.castShadow = true; dam.add(p); });
        S.add(dam); }
      // おうち（あたたかく ひかる いりえ と アマモ）
      const homeG = new T.Group(); S.add(homeG);
      const glowTex = (() => { const [c, g] = mk(128, 128), rg = g.createRadialGradient(64, 64, 4, 64, 64, 62); rg.addColorStop(0, "rgba(255,214,120,1)"); rg.addColorStop(1, "rgba(255,214,120,0)"); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); return tex(c, false); })();
      const mGlow = Mt(new T.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .7 }));
      const blades = [], bladeG = G(new T.PlaneGeometry(.07, .5, 1, 4)); bladeG.translate(0, .25, 0);
      const mBlade = Mt(new T.MeshStandardMaterial({ color: "#5fae5a", roughness: .8, side: T.DoubleSide }));
      const mGlowK = Mt(new T.MeshBasicMaterial({ map: glowTex, color: "#ff9a86", transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .7 }));
      homeCells.concat(kCells).forEach(h => { const gl = new T.Mesh(G(new T.PlaneGeometry(1.5, 1.5)), at(h.x, h.y) === "K" ? mGlowK : mGlow); gl.rotation.x = -Math.PI / 2; gl.position.set(h.x + .5, Y_WATER + .015, h.y + .5); gl.renderOrder = 4; homeG.add(gl);
        for (let k = 0; k < 5; k++) { const b = new T.Mesh(bladeG, mBlade); const side = k % 2 ? .12 : .88; b.position.set(h.x + side + rr(-.06, .06), 0, h.y + rr(.1, .9)); b.rotation.y = rr(0, TAU); b.userData.ph = rr(0, TAU); b.scale.y = rr(1.1, 1.5); b.renderOrder = 4; homeG.add(b); blades.push(b); } });
      function sign(cs, txt, col) { if (!cs.length) return; const mx = cs.reduce((a, h) => a + h.x + .5, 0) / cs.length, my = cs.reduce((a, h) => a + h.y + .5, 0) / cs.length, w = txt.length > 3 ? 360 : 256;
        const [c, g] = mk(w, 112); g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(6, 6, w - 12, 84, 22); g.fill(); g.strokeStyle = col; g.lineWidth = 8; g.stroke();
        g.fillStyle = "#5a3e26"; g.font = "900 " + (txt.length > 3 ? 40 : 48) + "px 'Zen Maru Gothic',sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, 50);
        g.fillStyle = "#fffaf0"; g.beginPath(); g.moveTo(w / 2 - 16, 88); g.lineTo(w / 2 + 16, 88); g.lineTo(w / 2, 108); g.closePath(); g.fill();
        const sp = new T.Sprite(Mt(new T.SpriteMaterial({ map: tex(c, false), depthTest: false }))); sp.scale.set(1.7 * w / 256, .74, 1); sp.position.set(mx, Y_LAND + 1.0, my); sp.renderOrder = 10; S.add(sp); }
      if (TWO) { sign(homeCells, "ミズクラゲ", "#6aa8d8"); sign(kCells, "アカクラゲ", "#d0604a"); } else sign(homeCells, "おうち", "#e8a23a");
      const homeLight = new T.PointLight(0xffd890, 1.4, 3, 1.5); if (homeCells.length) { homeLight.position.set(homeCells[0].x + .5, .9, homeCells[0].y + 1); S.add(homeLight); }

      // うごかせる いわ（まるい いし ＋ ゆっくり ひかる わ）
      const rockGeo = (() => { const g = G(new T.IcosahedronGeometry(.42, 2)), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .08 * Math.sin(x * 9 + z * 5) + .05 * Math.cos(y * 11); p.setXYZ(i, x * k, y * k * .78, z * k); } g.computeVertexNormals(); return g; })();
      const mRock = Mt(new T.MeshStandardMaterial({ color: "#b5a58f", roughness: .85, map: STONE }));
      const ringTex = (() => { const [c, g] = mk(128, 128); const rg = g.createRadialGradient(64, 64, 34, 64, 64, 62); rg.addColorStop(0, "rgba(255,255,255,0)"); rg.addColorStop(.55, "rgba(255,255,255,.95)"); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); return tex(c, false); })();
      rocks.forEach(r => { const g = new T.Group(); const m = new T.Mesh(rockGeo, mRock); m.castShadow = m.receiveShadow = true; m.position.y = .36; m.rotation.y = rr(0, TAU); g.add(m);
        const ring = new T.Mesh(G(new T.PlaneGeometry(1.5, 1.5)), Mt(new T.MeshBasicMaterial({ map: ringTex, color: "#fff3b0", transparent: true, depthWrite: false, depthTest: false, opacity: .8, blending: T.AdditiveBlending }))); ring.rotation.x = -Math.PI / 2; ring.position.y = Y_WATER + .03; ring.renderOrder = 4; g.add(ring);
        r.g = g; r.ring = ring; r.body = m; S.add(g); });
      // うごかせない いわ：こい 色で、ひかる わは なし
      const mFix = Mt(new T.MeshStandardMaterial({ color: "#7d6f62", roughness: .9, map: STONE }));
      base.forEach((r, y) => r.forEach((c, x) => { if (c !== "X") return; const m = new T.Mesh(rockGeo, mFix); m.castShadow = m.receiveShadow = true; m.position.set(x + .5, .38, y + .5); m.scale.set(1.12, 1.25, 1.12); m.rotation.y = rr(0, TAU); S.add(m); }));
      const placeRocks = () => rocks.forEach(r => r.g.position.set(r.x + .5, 0, r.y + .5));
      placeRocks();

      // 水に うかぶ あわ（流れの 向きと はやさが わかる）
      const DOTN = 70, dotPos = new Float32Array(DOTN * 3), dots = [];
      const dotGeo = G(new T.BufferGeometry()); dotGeo.setAttribute("position", new T.BufferAttribute(dotPos, 3));
      const dotTex = (() => { const [c, g] = mk(32, 32), rg = g.createRadialGradient(16, 16, 2, 16, 16, 15); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(0, 0, 32, 32); return tex(c, false); })();
      const dotPts = new T.Points(dotGeo, Mt(new T.PointsMaterial({ size: .16, map: dotTex, transparent: true, opacity: .85, depthWrite: false }))); dotPts.renderOrder = 5; dotPts.visible = shown; S.add(dotPts);
      let cells = [];
      const fluidCells = () => { const out = []; for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (at(x, y) !== "#" && at(x, y) !== "X" && !rockAt(x, y)) out.push({ x, y }); return out; };
      const spawnDot = d => { const c = cells[Math.floor(Math.random() * cells.length)]; d.x = c.x + Math.random(); d.y = c.y + Math.random(); d.age = 0; d.life = 3 + Math.random() * 4; return d; };

      // ミズクラゲ（すきとおった かさ・4つの わ・口の うで・ふちの みじかい 触手）
      const bellGeo = (() => { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pts.push(new T.Vector2(Math.sin(a) * .3 + .001, Math.cos(a) * .17)); } pts.push(new T.Vector2(.285, -.02)); return G(new T.LatheGeometry(pts, 24)); })();
      const mBell = Mt(new T.MeshStandardMaterial({ color: "#f4f9ff", emissive: "#cfe4f6", emissiveIntensity: .45, roughness: .2, transparent: true, opacity: .6, side: T.DoubleSide, depthWrite: false }));
      const gonG = G(new T.TorusGeometry(.055, .016, 6, 16)), mGon = Mt(new T.MeshStandardMaterial({ color: "#f29cc4", emissive: "#e07aa8", emissiveIntensity: .45, roughness: .5, transparent: true, opacity: .95 }));
      const armG = G(new T.CapsuleGeometry(.022, .2, 3, 6)); armG.translate(0, -.12, 0);
      const mArm = Mt(new T.MeshStandardMaterial({ color: "#fbeaf2", emissive: "#e8c8dc", emissiveIntensity: .3, transparent: true, opacity: .7, depthWrite: false }));
      const tentGeo = (() => { const v = []; for (let k = 0; k < 28; k++) { const a = k / 28 * TAU, x = Math.cos(a) * .28, z = Math.sin(a) * .28; v.push(x, -.02, z, x * 1.04, -.14, z * 1.04); } const g = G(new T.BufferGeometry()); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); return g; })();
      const mTent = Mt(new T.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: .55 }));
      const mHalo = Mt(new T.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 }));
      const mBellA = Mt(new T.MeshStandardMaterial({ color: "#fbe6d6", emissive: "#f0c4a8", emissiveIntensity: .4, roughness: .25, transparent: true, opacity: .78, side: T.DoubleSide, depthWrite: false }));
      const stripeGeo = (() => { const v = []; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; for (let i = 1; i < 12; i++) { const b0 = i / 12 * Math.PI / 2, b1 = (i + 1) / 12 * Math.PI / 2; v.push(Math.sin(b0) * .305 * Math.cos(a), Math.cos(b0) * .175, Math.sin(b0) * .305 * Math.sin(a), Math.sin(b1) * .305 * Math.cos(a), Math.cos(b1) * .175, Math.sin(b1) * .305 * Math.sin(a)); } } const g = G(new T.BufferGeometry()); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); return g; })();
      const mStripe = Mt(new T.LineBasicMaterial({ color: "#b8402c", transparent: true, opacity: .9 }));
      const tentGeoA = (() => { const v = []; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, x = Math.cos(a) * .27, z = Math.sin(a) * .27; v.push(x, -.02, z, x * 1.25, -.5, z * 1.25); } const g = G(new T.BufferGeometry()); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); return g; })();
      const mTentA = Mt(new T.LineBasicMaterial({ color: "#c95a44", transparent: true, opacity: .75 }));
      const armGA = G(new T.CapsuleGeometry(.03, .34, 3, 6)); armGA.translate(0, -.2, 0);
      const mArmA = Mt(new T.MeshStandardMaterial({ color: "#f4cdb6", emissive: "#e0a88c", emissiveIntensity: .3, transparent: true, opacity: .8, depthWrite: false }));
      function makeJelly(kind) {
        if (kind === "a") { const g = new T.Group(), bell = new T.Mesh(bellGeo, mBellA); bell.renderOrder = 6; g.add(bell);
          const st = new T.LineSegments(stripeGeo, mStripe); st.renderOrder = 7; bell.add(st);
          const arms = []; for (let k = 0; k < 4; k++) { const a = k / 4 * TAU, m = new T.Mesh(armGA, mArmA); m.position.set(Math.cos(a) * .04, .02, Math.sin(a) * .04); m.rotation.z = Math.cos(a) * .3; m.rotation.x = Math.sin(a) * .3; m.renderOrder = 5; g.add(m); arms.push(m); }
          const tl = new T.LineSegments(tentGeoA, mTentA); tl.renderOrder = 5; bell.add(tl);
          const halo = new T.Sprite(mHalo.clone()); mats.push(halo.material); halo.scale.set(1.3, 1.3, 1); halo.position.y = .05; g.add(halo);
          g.scale.setScalar(1.25); g.userData = { bell, arms, halo }; S.add(g); return g; }
        const g = new T.Group(), bell = new T.Mesh(bellGeo, mBell); bell.renderOrder = 6; g.add(bell);
        for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + .785, t = new T.Mesh(gonG, mGon); t.rotation.x = -Math.PI / 2; t.position.set(Math.cos(a) * .085, .075, Math.sin(a) * .085); t.renderOrder = 7; bell.add(t); }
        const arms = []; for (let k = 0; k < 4; k++) { const a = k / 4 * TAU, m = new T.Mesh(armG, mArm); m.position.set(Math.cos(a) * .04, .02, Math.sin(a) * .04); m.rotation.z = Math.cos(a) * .25; m.rotation.x = Math.sin(a) * .25; m.renderOrder = 5; g.add(m); arms.push(m); }
        const tl = new T.LineSegments(tentGeo, mTent); tl.renderOrder = 5; bell.add(tl);
        const halo = new T.Sprite(mHalo.clone()); mats.push(halo.material); halo.scale.set(1.3, 1.3, 1); halo.position.y = .05; g.add(halo);
        g.scale.setScalar(1.25); g.userData = { bell, arms, halo }; g.castShadow = true; bell.castShadow = true; S.add(g); return g;
      }

      // ---- カメラ（はこにわ ぜんたいが 画面に おさまる ように）----
      const ndc = new T.Vector3();
      function fit() {
        const w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight;
        R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
        const tilt = 1.12, top = 1 - 2 * (150 / h), bot = -1 + 2 * (130 / h);   // 上の 問題文と 下の ボタンを よける
        const pts = [[-.2, 0, -.2], [GW + .2, 0, -.2], [-.2, 0, GH + .5], [GW + .2, 0, GH + .5], [-.2, Y_LAND, -.2], [GW + .2, Y_LAND, -.2]];
        let lo = 5, hi = 80, tz = GH / 2;
        for (let it = 0; it < 26; it++) { const d = (lo + hi) / 2; place(d, tz); let ok = true, ymin = 9, ymax = -9;
          for (const p of pts) { ndc.set(p[0], p[1], p[2]).project(cam); if (Math.abs(ndc.x) > .96) ok = false; ymin = Math.min(ymin, ndc.y); ymax = Math.max(ymax, ndc.y); }
          if (ymax - ymin > top - bot) ok = false; if (ok) hi = d; else lo = d; }
        place(hi, tz);
        // 上下の まん中を、問題文と ボタンの あいだに そろえる
        for (let it = 0; it < 12; it++) { let ymin = 9, ymax = -9; for (const p of pts) { ndc.set(p[0], p[1], p[2]).project(cam); ymin = Math.min(ymin, ndc.y); ymax = Math.max(ymax, ndc.y); }
          const off = (ymin + ymax) / 2 - (top + bot) / 2; tz -= off * hi * .35; place(hi, tz); }
        function place(d, z) { cam.position.set(GW / 2, Math.sin(tilt) * d, z + Math.cos(tilt) * d); cam.lookAt(GW / 2, 0, z); cam.updateMatrixWorld(); }
      }
      fit();
      const onResize = () => fit(); addEventListener("resize", onResize);

      // ---- クラゲ と ながれの じょうたい ----
      let jel = [], state = "prep", released = 0, relT = 0, stillMsg = false;   // prep＝流す前、run＝流れて いる、end＝けっか
      const homeSpot = (n, kind) => { const hc = kind === "a" ? kCells : homeCells, c = hc[n % hc.length]; return { x: c.x + .3 + ((n * 37) % 5) / 10, y: c.y + .3 + ((n * 53) % 5) / 10 }; };
      function clearJelly() { jel.forEach(j => S.remove(j.g)); jel = []; }
      function count() { const h = jel.filter(j => j.home).length; cnt.textContent = state === "prep" ? (TWO ? "ミズクラゲ " + (JN - NA) + "ひき・アカクラゲ " + NA + "びきが まって いるよ" : "クラゲ " + JN + "ひきが まって いるよ") : "おうちに かえった：" + h + " / " + JN; return h; }
      function reveal(on) { if (!HIDE || shown === on) return; shown = on; flowTexUpdate(); dotPts.visible = on; if (on) dots.forEach(d => spawnDot(d)); }
      function setState(s) { state = s; if (s === "prep") reveal(false);
        goBtn.disabled = s !== "prep"; goBtn.textContent = s === "run" ? "ながれて いるよ…" : "クラゲを 流す";
        reBtn.textContent = s === "prep" ? "いわを もとの 場所へ" : "やりなおす"; count(); }
      let hintT = null;
      function hint(t, sec) { hintTx.textContent = t; hintEl.style.opacity = 1; clearTimeout(hintT); if (sec) hintT = setTimeout(() => hintEl.style.opacity = 0, sec * 1000); }
      if (L.hint) hint(L.hint); else if (HIDE) hint("ダムで 流れが 止まって いるよ。流すまで 流れは 見えないよ"); else hintEl.style.opacity = 0;
      goBtn.onclick = () => { if (state !== "prep") return; clearJelly(); released = 0; relT = 0; slot = 0; stillMsg = false; hintEl.style.opacity = 0; tries++; setState("run"); if (HIDE) { reveal(true); relT = 1.2; } };   // 上級：ダムが あがって 流れが 生まれてから クラゲを 流す
      reBtn.onclick = () => { msg.className = "kmsg";
        if (state === "prep") { rocks.forEach(r => { r.x = r.x0; r.y = r.y0; }); placeRocks(); build(); solve(300); cells = fluidCells(); return; }
        clearJelly(); hintEl.style.opacity = 0; setState("prep"); };
      let slot = 0;
      function release() { const kind = WV ? release.k : TWO && released % 2 === 1 ? "a" : "m", cs = kind === "a" && jcells.length ? jcells : icells;   // ミズ・アカ・ミズ… の じゅんに 流す
        const x0 = cs[0], x1 = cs[cs.length - 1] + 1; const j = { kind, x: x0 + .25 + Math.random() * (x1 - x0 - .5), y: .25, home: false, out: false, still: 0, ph: Math.random() * 6, fade: 0 }; j.g = makeJelly(j.kind); jel.push(j); released++; }

      // ---- いわを うごかす（ゆびの 先の マスへ）----
      const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 1, 0), -Y_WATER), hitP = new T.Vector3(), ptr = new T.Vector2();
      const cellOf = e => { const r = cv.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, cam); if (!ray.ray.intersectPlane(plane, hitP)) return null; return { x: Math.floor(hitP.x), y: Math.floor(hitP.z), fx: hitP.x, fy: hitP.z }; };
      let drag = null;
      cv.onpointerdown = e => { if (HIDE && state !== "prep") return;   // 上級：流しはじめたら いわは うごかせない
        const c = cellOf(e); if (!c) return;
        let r = rockAt(c.x, c.y); if (!r) r = rocks.find(q => Math.hypot(q.x + .5 - c.fx, q.y + .5 - c.fy) < .75);   // 指が すこし ずれても つかめる ように
        if (!r) return; drag = r; try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (L.hint && hintTx.textContent === L.hint) hintEl.style.opacity = 0; e.preventDefault(); };
      cv.onpointermove = e => { if (!drag) return; const c = cellOf(e); if (!c || (c.x === drag.x && c.y === drag.y)) return;
        if (at(c.x, c.y) !== "." || rockAt(c.x, c.y)) return;
        drag.x = c.x; drag.y = c.y; placeRocks(); build(); solve(160); cells = fluidCells();
        jel.forEach(j => { if (!j.home && hard(j.x, j.y)) { const ns = [[0, -1], [-1, 0], [1, 0], [0, 1]].map(([a, b]) => ({ x: Math.floor(j.x) + a, y: Math.floor(j.y) + b })).filter(p => at(p.x, p.y) !== "#" && at(p.x, p.y) !== "X" && !rockAt(p.x, p.y)); if (ns[0]) { j.x = ns[0].x + .5; j.y = ns[0].y + .5; } } }); };
      cv.onpointerup = cv.onpointercancel = () => { if (drag) { drag = null; solve(300); } };

      build(); solve(700); cells = fluidCells();
      for (let n = 0; n < DOTN; n++) dots.push(spawnDot({}));
      setState("prep");

      // ---- うごき ----
      function step(dt, t) {
        for (let n = 0; n < DOTN; n++) { const d = dots[n], v = vel(d.x, d.y); d.x += v[0] * dt; d.y += v[1] * dt; d.age += dt;
          if (d.age > d.life || d.y > GH || d.y < 0 || d.x < 0 || d.x > GW || hard(d.x, d.y)) spawnDot(d);
          const a = Math.min(1, d.age * 2, (d.life - d.age) * 2); dotPos[n * 3] = d.x; dotPos[n * 3 + 1] = Y_WATER + .03 - (1 - a) * .3; dotPos[n * 3 + 2] = d.y; }
        dotGeo.attributes.position.needsUpdate = true;
        if (state === "run") {
          relT -= dt; if (released < JN && relT <= 0) { relT = 1.1;
            if (!WV) release(); else { const k = WV[slot++]; if (k && k !== "_") { release.k = k; release(); } } }
          let still = 0;
          for (const j of jel) {
            if (j.out) continue;
            if (j.home) { const s = homeSpot(jel.filter(q => q.kind === j.kind).indexOf(j), j.kind); j.x += (s.x - j.x) * Math.min(1, dt * 1.5); j.y += (s.y - j.y) * Math.min(1, dt * 1.5); continue; }
            const v = vel(j.x, j.y); let nx = j.x + v[0] * dt + (Math.random() - .5) * .015, ny = j.y + v[1] * dt + (Math.random() - .5) * .015;
            if (hard(nx, ny)) { if (!hard(nx, j.y)) ny = j.y; else if (!hard(j.x, ny)) nx = j.x; else { nx = j.x; ny = j.y; } }
            j.x = nx; j.y = ny;
            j.still = Math.hypot(v[0], v[1]) < .04 ? j.still + dt : 0; if (j.still > 3) still++; if (j.still > WAIT) { j.out = true; j.stop = true; continue; }
            const hc = at(Math.floor(j.x), Math.floor(j.y));
            if (hc === (j.kind === "a" ? "K" : "H")) { j.home = true; count(); } else if (hc === "H" || hc === "K") j.wrong = true;   // ちがう おうちには 入らない
            else if (j.y > GH + .4 || j.y < -.5 || j.x < -.3 || j.x > GW + .3) j.out = true;
          }
          if (still && !stillMsg) { stillMsg = true; hint(blocked ? "水の 通り道が ぜんぶ ふさがって いるよ" : WV ? "流れの ない ところで、クラゲが 待って いるよ。流れが もどれば また 動くよ" : "流れの ない ところで、クラゲが 止まっちゃった", 5); }
          if (released >= JN && jel.every(j => j.home || j.out)) finish();
        }
        // 見た目を うごかす
        for (const j of jel) { const g = j.g, u = g.userData, s = Math.sin(t * 2.6 + j.ph);
          if (j.out && !j.stop) { j.fade = Math.min(1, j.fade + dt * 1.5); g.visible = j.fade < 1; g.scale.setScalar(1.25 * (1 - j.fade * .6)); }
          g.position.set(j.x, Y_JEL + Math.sin(t * 1.3 + j.ph) * .04 - (j.out && !j.stop ? j.fade * .4 : 0), j.y);
          u.bell.scale.set(1 + .08 * s, 1 - .1 * s, 1 + .08 * s);
          u.arms.forEach((a, k) => { a.rotation.z = Math.cos(k * 1.57) * .25 + Math.sin(t * 1.8 + k + j.ph) * .18; a.rotation.x = Math.sin(k * 1.57) * .25 + Math.cos(t * 1.6 + k + j.ph) * .18; });
          u.halo.material.opacity = j.home ? .55 + .2 * Math.sin(t * 1.2 + j.ph) : 0; }
        if (HIDE) { damY += ((shown ? 1.6 : 0) - damY) * Math.min(1, dt * 2.5); dam.position.y = damY; dam.visible = damY < 1.55; }
        rocks.forEach((r, i) => { r.ring.material.opacity = HIDE && state !== "prep" ? 0 : .55 + .35 * Math.sin(t * 1.6 + i); r.body.position.y = drag === r ? .5 : .36; });
        blades.forEach(b => { b.rotation.z = Math.sin(t * 1.1 + b.userData.ph) * .18; });
        arrows.forEach((a, i) => { a.material.opacity = .45 + .3 * Math.sin(t * 2 + i * .6); });
        waterU.uT.value = t;
        homeLight.intensity = 1.2 + .3 * Math.sin(t * 1.2); mGlow.opacity = .28 + .1 * Math.sin(t * 1.2);
      }
      function finish() {
        const h = count(); setState("end");
        if (h >= JN) {
          const Rc = getRec(opt.pid); if (!Rc.c.includes(li)) { Rc.c.push(li); setRec(opt.pid, Rc); }
          const nx = li + 1 < LV.length;
          const bt = (nx ? '<button type="button" class="kgo" data-a="next">つぎの 海へ</button>' : '') + '<button type="button" class="kgo sub" data-a="menu">えらぶ がめんへ</button>';
          const k = chOf(li), C = CH[k], chEnd = li === chLast(C);
          msg.innerHTML = chEnd ? '<div style="width:100%;max-width:420px;display:grid;gap:8px"><div class="kcard" style="text-align:center"><b>' + (k + 1) + 'しょう「' + C.t + '」クリア！</b><p>ナゾ カードを 手に 入れたよ</p></div>' + card(C.nazo, bt, PICS.ch[k]) + '</div>'
            : '<div class="kcard" style="text-align:center"><b>7ひき ぜんぶ おうちに かえれたね！</b><p>' + (HIDE ? (tries === 1 ? "1かいめで よめたね！ " : tries + "かいめで クリア。 ") : "") + (li - C.s + 1) + ' / ' + C.n + ' もん。あと ' + (chLast(C) - li) + 'もんで ナゾ カード だよ。</p><div class="kbtns">' + bt + '</div></div>';
        } else {
          msg.innerHTML = '<div class="kcard"><b>' + h + 'ひき かえれたよ</b><p>' + (h ? "あと " + (JN - h) + "ひき！ " : "") + (jel.some(j => j.stop) ? "流れの ない ところで 止まった クラゲが いるよ。" : "") + (jel.some(j => j.wrong && !j.home) ? "ちがう おうちの 前を 通りすぎた クラゲが いるよ。" : "") + (HIDE ? '流れが 見えたね。どこへ 流れたか おぼえて、いわを おきなおそう。' : WV ? 'クラゲが 流れて いる とちゅうでも、いわは うごかせるよ。どの じゅんばんで 来るか よく 見てね。' : 'いわを うごかして、流れを かえて みよう。水の もようが どこへ 流れて いくか 見てね。') + '</p><div class="kbtns"><button type="button" class="kgo" data-a="again">やりなおす</button></div></div>';
        }
        msg.className = "kmsg on";
        msg.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const a = b.dataset.a;
          if (a === "again") { msg.className = "kmsg"; clearJelly(); setState("prep"); }
          else if (a === "next") play(li + 1); else menu(); });
      }
      let raf = 0, lastT = 0, alive = true, t = 0;
      function frame(now) {
        if (!alive) return;
        const dt = Math.min(.05, lastT ? (now - lastT) / 1000 : .016); lastT = now;
        if (!document.hidden) { t += dt; step(dt, t); R.render(S, cam); }
        raf = requestAnimationFrame(frame);
      }
      R.render(S, cam);
      const loadEl = $(".kload"); loadEl.style.opacity = 0; setTimeout(() => loadEl.remove(), 600);
      raf = requestAnimationFrame(frame);
      function stop() { if (!alive) return; alive = false; cancelAnimationFrame(raf); clearTimeout(hintT); removeEventListener("resize", onResize);
        geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); disposers.forEach(x => x.dispose && x.dispose());
        try { R.dispose(); R.forceContextLoss(); } catch (e) {} }
      return { stop };
    }
    menu();
    return close;
  }
  window.UmiKurage = { open, version: "2026-12-13k" };
})();
