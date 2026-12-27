/* 《白巢》标题主视觉、双结局过场插画、玩法说明与标题脚注 */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G;

  function bird(x, y, s, col, rot, flip) {
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + (rot || 0) + ') scale(' + (s * (flip ? -1 : 1)) + ',' + s + ')">' +
      '<path d="M 0 0 C -10 -14 -24 -18 -34 -12 C -22 -6 -12 2 -2 4 C 8 4 18 0 26 -4 L 32 -2 L 24 2 C 14 8 2 10 -6 6 L -20 14 L -14 4 Z" fill="' + (col || '#f2efe4') + '" stroke="#17221e" stroke-width="' + (1.4 / Math.max(0.5, s)) + '"/></g>';
  }

  Art.titleBG = function () {
    var defs = '<linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1614"/><stop offset=".55" stop-color="#1d3a33"/><stop offset="1" stop-color="#476b5f"/></linearGradient>' +
      '<linearGradient id="tlake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c4d46"/><stop offset="1" stop-color="#0b1715"/></linearGradient>' +
      '<radialGradient id="tmoon"><stop offset="0" stop-color="#eef8ee" stop-opacity=".9"/><stop offset=".55" stop-color="#9ad0c2" stop-opacity=".32"/><stop offset="1" stop-color="#9ad0c2" stop-opacity="0"/></radialGradient>';
    var o = '<rect width="1280" height="720" fill="url(#tsky)"/>';
    // 巨月与巨蛋壳光环
    o += '<circle cx="640" cy="208" r="330" fill="url(#tmoon)"/>';
    o += '<circle cx="640" cy="204" r="166" fill="#dfeadf" opacity=".16"/><circle cx="640" cy="204" r="188" fill="none" stroke="#d8c88e" stroke-width="2" opacity=".4"/><circle cx="640" cy="204" r="204" fill="none" stroke="#9ad0c2" stroke-width="1" stroke-dasharray="4 9" opacity=".4"/>';
    o += '<path d="M 452 204 A 188 188 0 0 1 828 204" fill="none" stroke="#f2efe4" stroke-width="5" opacity=".22"/><path d="M 466 166 L 492 186 L 514 160 L 540 184 L 566 158" stroke="#f2efe4" stroke-width="4" fill="none" opacity=".25"/>';
    // 远山与冰湖
    o += '<path d="M 0 446 L 120 392 L 230 424 L 360 368 L 490 418 L 620 386 L 760 426 L 890 372 L 1030 416 L 1150 380 L 1280 428 L 1280 470 L 0 470 Z" fill="#142924" opacity=".88"/>';
    o += '<rect x="0" y="450" width="1280" height="270" fill="url(#tlake)"/>';
    o += '<line x1="0" y1="450" x2="1280" y2="450" stroke="#9ad0c2" stroke-width="2" opacity=".4"/>';
    for (var r = 0; r < 12; r++) o += '<rect x="' + (440 + (r % 3) * 30 - r * 4) + '" y="' + (462 + r * 19) + '" width="' + (400 - r * 18) + '" height="4" rx="2" fill="#bfe8dc" opacity="' + (0.24 - r * 0.014).toFixed(3) + '"/>';
    // 左侧水中高脚白木屋（白鸦育所）
    o += '<g><line x1="128" y1="430" x2="128" y2="496" stroke="#0e1a17" stroke-width="10"/><line x1="182" y1="430" x2="182" y2="500" stroke="#0e1a17" stroke-width="10"/><line x1="262" y1="430" x2="262" y2="496" stroke="#0e1a17" stroke-width="10"/><line x1="312" y1="430" x2="312" y2="492" stroke="#0e1a17" stroke-width="10"/>' +
      '<rect x="112" y="322" width="214" height="114" fill="#cfc9b8" stroke="#111d19" stroke-width="4"/><polygon points="92,326 219,254 346,326" fill="#26332d" stroke="#0e1714" stroke-width="5"/><rect x="276" y="268" width="22" height="42" fill="#2d3b35" stroke="#0e1714" stroke-width="3"/>' +
      '<rect x="134" y="348" width="42" height="56" fill="#e8c96a" stroke="#1d251f" stroke-width="4"/><line x1="155" y1="348" x2="155" y2="404" stroke="#1d251f" stroke-width="3"/>' +
      '<circle cx="254" cy="378" r="24" fill="#e8c96a" stroke="#1d251f" stroke-width="5"/><line x1="230" y1="378" x2="278" y2="378" stroke="#1d251f" stroke-width="3"/><line x1="254" y1="354" x2="254" y2="402" stroke="#1d251f" stroke-width="3"/>' +
      '<path d="M 286 264 C 294 236 274 224 290 200" stroke="#cfe0d8" stroke-width="6" fill="none" opacity=".22"/>' +
      '<line x1="326" y1="342" x2="374" y2="342" stroke="#1d251f" stroke-width="5"/><line x1="368" y1="342" x2="368" y2="362" stroke="#1d251f" stroke-width="3"/>' +
      '<rect x="350" y="362" width="36" height="44" fill="none" stroke="#b89b52" stroke-width="3"/><ellipse cx="368" cy="392" rx="9" ry="6" fill="#f2efe4"/></g>';
    // 右侧鸟笼高塔
    o += '<g><polygon points="1052,450 1068,236 1132,236 1148,450" fill="#1c2f2a" stroke="#0c1714" stroke-width="4"/><line x1="1062" y1="316" x2="1138" y2="316" stroke="#0c1714" stroke-width="6"/><line x1="1058" y1="386" x2="1142" y2="386" stroke="#0c1714" stroke-width="6"/>' +
      '<polygon points="1040,240 1100,182 1160,240" fill="#2d3e37" stroke="#0c1714" stroke-width="4"/><line x1="1100" y1="182" x2="1100" y2="142" stroke="#c9a24e" stroke-width="4"/>' +
      '<circle cx="1100" cy="282" r="26" fill="#d9f2e8" opacity=".85" stroke="#1a2a24" stroke-width="4"/><circle cx="1100" cy="282" r="44" fill="#7fc7bd" opacity=".16"/>' +
      '<line x1="1134" y1="266" x2="1194" y2="266" stroke="#1d251f" stroke-width="5"/>' + Art.SP.cage(1190, 300, 62, 76, true) + '</g>';
    // 冰排与白方块
    o += '<polygon points="90,566 210,548 286,572 168,592" fill="#cfe4de" opacity=".3"/><polygon points="992,556 1118,542 1196,568 1062,584" fill="#cfe4de" opacity=".26"/>';
    o += '<ellipse cx="640" cy="684" rx="110" ry="13" fill="#000" opacity=".3"/><ellipse cx="640" cy="676" rx="82" ry="10" fill="#7fc7bd" opacity=".28"/>' + Art.cubeSVG(640, 624, 62, '#eef4f2', true);
    // 飞鸟群与前景枯枝、羽毛
    o += bird(380, 150, 1.1, '#f2efe4', -8) + bird(432, 112, 0.85, '#f2efe4', -4) + bird(886, 132, 1.2, '#f2efe4', 6, true) + bird(948, 174, 0.9, '#f2efe4', 12, true) + bird(804, 92, 0.72, '#f2efe4', 0);
    o += '<path d="M 0 0 L 210 0 C 150 34 118 52 60 118 M 118 24 C 96 66 102 96 74 134" stroke="#0b1512" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<path d="M 1280 0 L 1080 0 C 1140 40 1188 56 1236 130 M 1150 24 C 1178 70 1166 104 1202 138" stroke="#0b1512" stroke-width="12" fill="none" stroke-linecap="round"/>';
    o += G.feather(96, 520, 1.4, '#e8eee6', -28) + G.feather(1186, 494, 1.2, '#e8eee6', 32) + G.feather(880, 560, 1.0, '#e8eee6', 56);
    return Art.svgWrap('0 0 1280 720', o + Art.grain(), defs, 'title-svg');
  };

  Art.ENDING_LINES = {
    normal: ['露核沉入白巢，蜡封盖住了最后一丝风。', '门只开了一条缝，里面比湖底还冷。', '你把白方块留在壳里，听见春天停了。', '湖面又结了一层薄冰，白鸦没有回来。'],
    true: ['五片羽痕拼成秘印，卵座上的壳先裂开了。', '门完全洞开，吹进来的不是风，是湖水。', '白方块升到半空，裂缝里飞出了白鸦。', '冰面彻底化了。第一相，从羽毛下面醒来。']
  };

  function dais() {
    return '<rect width="960" height="540" fill="#1c2925"/>' +
      '<path d="M 150 0 L 210 0 L 210 430 L 150 430 Z M 750 0 L 810 0 L 810 430 L 750 430 Z" fill="#2d3d36" stroke="#101915" stroke-width="4"/>' +
      '<path d="M 210 440 L 210 190 Q 210 20 480 20 Q 750 20 750 190 L 750 440" fill="none" stroke="#4a5e53" stroke-width="22"/>' +
      '<rect x="0" y="430" width="960" height="110" fill="#24332d"/><line x1="0" y1="430" x2="960" y2="430" stroke="#0f1814" stroke-width="5"/>' +
      '<polygon points="0,540 280,430 320,430 90,540" fill="#182420" opacity=".5"/><polygon points="960,540 680,430 640,430 870,540" fill="#182420" opacity=".5"/>';
  }

  function normalSlide(idx) {
    if (idx === 0) {
      var o = dais() + '<ellipse cx="480" cy="250" rx="240" ry="200" fill="url(#lampGlow)"/>' +
        '<rect x="410" y="350" width="140" height="80" fill="#8e968c" stroke="#1f2622" stroke-width="4"/><polygon points="392,350 568,350 556,332 404,332" fill="#b5bdb2" stroke="#1f2622" stroke-width="3"/>' +
        '<ellipse cx="480" cy="330" rx="104" ry="32" fill="#d8cfb4" stroke="#3b3122" stroke-width="4"/><ellipse cx="480" cy="322" rx="76" ry="16" fill="#6b5d44"/>' +
        Art.cubeSVG(480, 258, 96, '#eef4f2', true) +
        Art.SP.candles(156, 430, 3, true, 1.2) + Art.SP.candles(804, 430, 3, true, 1.2) +
        G.feather(332, 176, 1.4, '#f4f0e2', -22) + G.feather(648, 158, 1.3, '#f4f0e2', 26) + G.feather(700, 330, 1.1, '#f4f0e2', 48);
      return o;
    }
    if (idx === 1) {
      var o = '<rect width="960" height="540" fill="#23332d"/><rect x="0" y="440" width="960" height="100" fill="#18241f"/>' +
        // 半开的巨门与斜射光束
        '<polygon points="640,80 840,80 940,540 420,540" fill="#e8f6ee" opacity=".26"/>' +
        '<rect x="566" y="60" width="290" height="380" fill="#111c18" stroke="#5a6e63" stroke-width="16"/>' +
        '<rect x="586" y="80" width="250" height="360" fill="#e6f7ef" opacity=".78"/>' +
        '<polygon points="586,80 770,114 770,440 586,440" fill="#46544b" stroke="#1a2420" stroke-width="5"/><circle cx="742" cy="270" r="10" fill="url(#brassG)" stroke="#1a1209" stroke-width="2"/>' +
        Art.cubeSVG(806, 252, 62, '#eef4f2', true) +
        Art.doctor(272, 442, 1.06, { coat: '#ddd7c6', mask: '#f2eee2', tilt: 7 }) +
        '<polygon points="604,440 836,440 920,540 470,540" fill="#e6f7ef" opacity=".2"/>' +
        G.feather(480, 260, 1.2, '#fff', 30) + G.feather(540, 350, 1.0, '#fff', -18) + G.feather(700, 470, 1.3, '#fff', 66);
      return o;
    }
    if (idx === 2) {
      var o = '<rect width="960" height="540" fill="#1b2723"/>' +
        '<rect x="190" y="40" width="580" height="460" fill="#121c18" stroke="#5d6e64" stroke-width="18"/>' +
        '<rect x="462" y="50" width="36" height="440" fill="#f2fbf4" opacity=".85"/><rect x="462" y="50" width="36" height="440" fill="url(#lampGlow)"/>' +
        '<rect x="200" y="50" width="262" height="440" fill="#46544b" stroke="#1a2420" stroke-width="4"/><rect x="498" y="50" width="262" height="440" fill="#414f46" stroke="#1a2420" stroke-width="4"/>' +
        '<path d="M 200 190 L 458 210 M 502 210 L 760 190 M 200 360 L 458 380 M 502 380 L 760 360" stroke="#232b27" stroke-width="14"/>' +
        '<circle cx="480" cy="284" r="26" fill="#b83c28" stroke="#2b0e08" stroke-width="4"/><path d="M 480 268 C 490 276 490 292 480 300 C 470 292 470 276 480 268 Z" fill="#f4ead2"/>' +
        Art.doctor(346, 488, 1.02, { coat: '#ddd7c6', mask: '#f2eee2', tilt: -8 }) +
        '<path d="M 384 262 L 446 272 L 466 278" stroke="#ddd7c6" stroke-width="16" stroke-linecap="round"/><circle cx="468" cy="278" r="9" fill="#dfd5bc" stroke="#2b2419" stroke-width="2"/>' +
        '<ellipse cx="346" cy="492" rx="90" ry="12" fill="#000" opacity=".4"/>';
      return o;
    }
    // normal[3] 冰封湖面大远景
    var defs = '';
    var o = '<rect width="960" height="270" fill="#4d605c"/><rect width="960" height="270" fill="#2a3a38" opacity=".45"/>' +
      '<circle cx="690" cy="96" r="54" fill="#e5ece8" opacity=".7"/><ellipse cx="690" cy="96" rx="130" ry="34" fill="#5d706c" opacity=".45"/>' +
      '<path d="M 0 264 L 120 210 L 260 246 L 410 198 L 560 252 L 730 206 L 880 248 L 960 224 L 960 276 L 0 276 Z" fill="#243330"/>' +
      '<rect x="0" y="266" width="960" height="274" fill="#9fb3b2"/>' +
      '<polygon points="0,360 260,330 470,374 760,338 960,366 960,540 0,540" fill="#b9cbc9"/>' +
      '<path d="M 40 430 L 220 408 L 350 444 L 520 412 L 720 456 L 900 422 M 220 408 L 250 352 M 520 412 L 560 360 M 350 444 L 310 520 M 720 456 L 770 522" stroke="#5b7273" stroke-width="3" fill="none"/>' +
      // 远处白巢木屋
      '<rect x="128" y="190" width="112" height="72" fill="#b9b4a4" stroke="#202b27" stroke-width="3"/><polygon points="114,192 184,146 254,192" fill="#2b3833" stroke="#18221e" stroke-width="3"/><rect x="166" y="214" width="24" height="32" fill="#7a765e" stroke="#202b27" stroke-width="2"/>' +
      // 前景冰中封存白方块
      '<ellipse cx="480" cy="478" rx="140" ry="18" fill="#5d7476" opacity=".5"/>' +
      '<polygon points="392,326 548,316 572,462 412,476" fill="#d8ecea" opacity=".5" stroke="#eef8f8" stroke-width="3"/>' +
      Art.cubeSVG(482, 396, 66, '#cfdcda', false) +
      '<path d="M 64 380 L 56 300 M 80 382 L 86 312 M 880 376 L 890 294 M 898 378 L 906 314" stroke="#3b4a43" stroke-width="4"/>';
    return o + defs;
  }

  function trueSlide(idx) {
    if (idx === 0) {
      var o = '<rect width="960" height="540" fill="#0e201d"/><circle cx="480" cy="270" r="250" fill="url(#lensGlow)"/>';
      [196, 162, 122].forEach(function (r, i) { o += '<circle cx="480" cy="270" r="' + r + '" fill="none" stroke="#d8c076" stroke-width="' + (i === 0 ? 4 : 2) + '" stroke-dasharray="' + (i === 1 ? '8 6' : 'none') + '" opacity=".8"/>'; });
      for (var i = 0; i < 5; i++) {
        var a = (i * 72 - 90) * Math.PI / 180, px = 480 + Math.cos(a) * 196, py = 270 + Math.sin(a) * 196;
        o += '<g transform="translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') rotate(' + (i * 72) + ')"><rect x="-28" y="-36" width="56" height="72" rx="4" fill="#e8dcbc" stroke="#2b2114" stroke-width="3"/></g>' +
          G.feather(px.toFixed(1), py.toFixed(1), 0.85, '#ffffff', i * 72);
      }
      o += '<g transform="translate(480,268)">' + G.feather(0, 0, 3.1, '#ffffff', 0) + '</g>' +
        '<circle cx="480" cy="268" r="74" fill="none" stroke="#ffffff" stroke-width="2" opacity=".7"/>' +
        G.feather(180, 420, 1.2, '#f4f0e2', -32) + G.feather(784, 410, 1.2, '#f4f0e2', 32);
      return o;
    }
    if (idx === 1) {
      var o = '<rect width="960" height="540" fill="#22342d"/><rect x="250" y="40" width="460" height="450" fill="#0c1c24"/>' +
        // 门内是星湖与巨月
        '<circle cx="520" cy="150" r="82" fill="#eef8f2" opacity=".9"/><circle cx="520" cy="150" r="130" fill="url(#lampGlow)"/>' +
        '<g fill="#fff"><circle cx="300" cy="86" r="2"/><circle cx="360" cy="60" r="2.5"/><circle cx="640" cy="72" r="2"/><circle cx="668" cy="210" r="2.4"/><circle cx="332" cy="180" r="2"/></g>' +
        '<rect x="250" y="290" width="460" height="200" fill="#183a40"/>' +
        '<path d="M 250 290 L 340 250 L 420 282 L 540 244 L 650 280 L 710 260 L 710 292 L 250 292 Z" fill="#244a4a"/>' +
        Art.cubeSVG(520, 212, 92, '#ffffff', true) +
        '<polygon points="450,290 590,290 690,490 330,490" fill="#bfe8dc" opacity=".25"/>' +
        // 石框与打开的双扇石门
        '<path d="M 230 500 L 230 40 L 730 40 L 730 500" fill="none" stroke="#5c6e63" stroke-width="24"/><polygon points="242,50 176,76 176,500 242,500" fill="#3d4b43" stroke="#141d18" stroke-width="4"/><polygon points="718,50 784,76 784,500 718,500" fill="#3d4b43" stroke="#141d18" stroke-width="4"/>' +
        Art.doctor(112, 490, 0.92, { coat: '#d5cfc0', mask: '#efeadd', tilt: 5 });
      for (var b = 0; b < 9; b++) o += bird(560 + b * 38, 210 - (b % 3) * 42 - b * 10, 0.65 + (b % 4) * 0.22, '#f6f3e8', -14 - b * 3, b % 2 === 0);
      return o;
    }
    if (idx === 2) {
      var o = '<rect width="960" height="540" fill="#22423d"/><rect x="0" y="392" width="960" height="148" fill="#3d6b66"/>' +
        '<circle cx="480" cy="250" r="290" fill="url(#lampGlow)"/>';
      for (var k = 0; k < 9; k++) {
        var a = (k * 40 - 160) * Math.PI / 180;
        o += '<polygon points="480,270 ' + (480 + Math.cos(a) * 520).toFixed(0) + ',' + (270 + Math.sin(a) * 520).toFixed(0) + ' ' + (480 + Math.cos(a + 0.14) * 520).toFixed(0) + ',' + (270 + Math.sin(a + 0.14) * 520).toFixed(0) + '" fill="#fff6d8" opacity=".18"/>';
      }
      // 掀开的蛋壳上盖
      o += '<g transform="translate(360,116) rotate(-26)"><path d="M -130 60 A 130 150 0 0 1 130 60 L 96 46 L 70 66 L 36 44 L 0 68 L -34 44 L -72 66 L -104 48 Z" fill="#f4efe0" stroke="#2b2418" stroke-width="4"/></g>' +
        // 下半壳托
        '<path d="M 310 308 L 350 326 L 384 304 L 420 328 L 458 306 L 496 328 L 534 306 L 572 326 L 650 306 A 170 130 0 0 1 310 308 Z" fill="#f2ecdc" stroke="#2b2418" stroke-width="4.5"/>' +
        '<ellipse cx="480" cy="448" rx="210" ry="26" fill="#18332f" opacity=".45"/>' +
        Art.cubeSVG(520, 112, 74, '#ffffff', true) +
        bird(452, 218, 1.6, '#ffffff', -28) + bird(566, 244, 1.4, '#ffffff', -12) + bird(642, 166, 1.2, '#ffffff', -20, true);
      return o;
    }
    // true[3] 春日大湖全景，白方块升天如星
    var o = '<rect width="960" height="320" fill="#9ad0c2"/><rect y="0" width="960" height="320" fill="#f2c48d" opacity=".28"/>' +
      '<circle cx="650" cy="120" r="170" fill="url(#lampGlow)"/><circle cx="650" cy="214" r="58" fill="#fff4d2" opacity=".95"/>' +
      '<rect y="292" width="960" height="248" fill="#4f8f88"/>' +
      '<path d="M 0 292 L 140 258 L 280 286 L 420 264 L 580 292 Z" fill="#3b6b62"/>' +
      // 朝阳倒影光路
      '<g fill="#fff4d2" opacity=".42"><rect x="590" y="300" width="120" height="6"/><rect x="570" y="316" width="160" height="7"/><rect x="556" y="334" width="188" height="7"/><rect x="540" y="356" width="220" height="8"/><rect x="526" y="382" width="248" height="8"/></g>' +
      // 湖心小岛与白巢木屋（暖窗）
      '<path d="M 84 312 Q 180 268 290 312 Z" fill="#2e5243"/>' +
      '<rect x="132" y="234" width="96" height="70" fill="#e6e1cf" stroke="#1d2d26" stroke-width="3"/><polygon points="120,236 180,192 240,236" fill="#384a41" stroke="#1d2d26" stroke-width="3"/><rect x="164" y="256" width="24" height="32" fill="#f2d27a" stroke="#1d2d26" stroke-width="2"/>' +
      // 白方块如新星悬在高空，白鸦群向它飞去
      '<circle cx="650" cy="110" r="120" fill="none" stroke="#ffffff" stroke-width="2" opacity=".5"/>' + Art.cubeSVG(650, 110, 108, '#ffffff', true);
    for (var f = 0; f < 12; f++) {
      var t = f / 11, bx = 240 + t * 340, by = 230 - Math.sin(t * Math.PI * 0.85) * 95 - t * 40;
      o += bird(bx.toFixed(0), by.toFixed(0), (0.6 + t * 0.7).toFixed(2), '#ffffff', -18 + t * 30, false);
    }
    o += '<polygon points="50,470 150,456 206,476 102,490" fill="#d8f0ea" opacity=".35"/><polygon points="810,452 900,442 940,462 846,472" fill="#d8f0ea" opacity=".32"/>' +
      G.feather(160, 430, 2.2, '#ffffff', -24);
    return o;
  }

  Art.endingSlide = function (which, idx) {
    var inner = which === 'true' ? trueSlide(idx) : normalSlide(idx);
    var defs = '';
    inner += '<rect width="960" height="540" filter="url(#grainF)" opacity=".09" pointer-events="none"/><rect width="960" height="540" fill="url(#vig)" pointer-events="none"/>';
    return Art.svgWrap('0 0 960 540', inner, defs, '');
  };

  Art.helpHTML = function (s) {
    var lensState = s && (s.flags.lensUnlocked || (s.inventory || []).indexOf('amber_lens') >= 0) ? '已持有琥珀虫镜：点右上角「灵视」切换显影。' : '虫镜尚未制成：外厅高立柜拿镜框、里间孵化立柜拿琥珀合成镜胚；解外厅北墙齿轮台拿齿轮修好外厅西墙磨镜台，再放镜胚打磨。';
    var html = '<div class="doc-paper" style="text-align:left;line-height:1.8">' +
      '<h3 style="margin-top:0">白巢特写版 · 玩法</h3>' +
      '<p><b>不迷路的两间屋</b>：只有「白鸦外厅」（白墙绿裙）与「孵化里间」（深青砖暖灯）两间，各四面墙；左右 ‹ › 或 ← → 只在当前房里转身，门顶铜牌写明去「里间」或「外厅」，左上角小方框罗盘亮金的那格是你现在朝向。</p>' +
      '<p><b>柜子特写 · 长按拉开</b>：空手点柜子会拉近到整屏只剩这只柜子。把鼠标放在抽屉面板上<b>按住左键别松手约半秒</b>（也可按住往下拖），进度环转满抽屉就拉开；里面的东西带 ▼，逐个点才进右侧背包。有些抽屉是空的，不用纳闷。</p>' +
      '<p><b>退出特写</b>：拉开抽屉、拿完东西<b>不会自动回房间</b>，要点屏幕正下方的金色<b>向下箭头 ↓</b>（或按 Esc / ↓ 键）才回到刚才那面墙。锁着的柜子拉近后，在右侧背包点钥匙再点柜顶的挂锁即可开。</p>' +
      '<p><b>右侧竖背包</b>：物品栏竖贴在屏幕最右边，<b>每列 6 格</b>；超过 6 格会分出第二列。右下角的<b>向左箭头</b>按钮专门折叠：点一下把多出的列折起来（按钮左上显示 <b>+N</b> 表示折进去几件），再点一下展开；物品不到 6 格时点它会把整条背包收起。</p>' +
      '<p><b>琥珀虫镜 · 灵视</b>：' + lensState + '</p>' +
      '<p><b>双结局 · 必须先封存再破壳</b>：里间西墙四相祭坛通往两个结局。面板上方「封存 / 破壳」标签可切换查看各自条件清单，按钮亮绿表示条件已齐、灰暗表示未满足（点灰按钮不会触发结局，只会提示缺哪几项）。<b>「破壳」（真结局）无法一次直通</b>：其中「先封存并回来一次」与「醒鸦露孵出白鸦」两项，必须先完成一次<b>封存</b>、在结算卡点<b>「回到门前」</b>后才能触发——回来后在祭坛拾取<b>寒髓结晶</b>，去外厅南墙石水槽淬成<b>醒鸦露</b>，再拿进里间北墙玻璃孵化箱浇露孵出白鸦，「破壳」随即点亮（其它条件仍需五张残页与左右羽印秘印）。</p>' +
      '</div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div>';
    return { title: '玩法说明', sub: '', html: html };
  };

  Art.titleFootText = function (meta) {
    meta = meta || {};
    var keys = ['spring', 'summer', 'autumn', 'winter'], n = 0;
    keys.forEach(function (k) { if (meta[k] && (meta[k].normal || meta[k].true)) n++; });
    return '湖之四相 第一相 · 春相《白巢》 · 四相星图 ' + n + '/4 · 纯离线可玩 · 自动保存';
  };
})(typeof window !== 'undefined' ? window : globalThis);
