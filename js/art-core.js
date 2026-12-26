/* 《白巢》美术核心：道具图标、LOOT_SPOTS、槽位常量与共享美术助手 Art.G */
(function (root) {
  'use strict';
  var Art = root.Art;
  var G = Art.G = Art.G || {};

  // 8 槽位黄金网格（互不重叠，严格避开顶栏/侧钮/底包栏）
  G.S = {
    A: [80, 234, 184, 354],
    B: [286, 86, 220, 196],
    C: [286, 304, 220, 282],
    D: [534, 270, 256, 316],
    E: [816, 86, 196, 180],
    F: [834, 286, 170, 300],
    G: [1034, 230, 172, 358],
    H: [534, 86, 256, 158]
  };

  var STROKE = 'stroke="#1a1209" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"';
  function tag(inner) { return '<g><rect x="12" y="18" width="40" height="28" rx="3" fill="#e8dab6" ' + STROKE + '/><circle cx="20" cy="26" r="2.5" fill="#1a1209"/>' + inner + '</g>'; }

  function icLens(col, bug) {
    return '<circle cx="32" cy="32" r="23" fill="url(#brassG)" ' + STROKE + '/><circle cx="32" cy="32" r="17" fill="' + col + '" stroke="#2b1d0c" stroke-width="2"/>' +
      (bug ? '<ellipse cx="32" cy="33" rx="4" ry="7" fill="#3b2410"/><circle cx="32" cy="25" r="2.6" fill="#3b2410"/><path d="M 28 30 L 23 26 M 28 34 L 22 35 M 36 30 L 41 26 M 36 34 L 42 35" stroke="#3b2410" stroke-width="1.8"/>' : '') +
      '<path d="M 22 22 L 28 17" stroke="#fff8dc" stroke-width="3.5" stroke-linecap="round"/>';
  }
  function icGem(col) {
    return '<polygon points="32,7 50,20 46,45 32,57 16,45 14,20" fill="' + col + '" ' + STROKE + '/><polygon points="32,7 41,23 32,36 22,23" fill="#ffd27a" opacity=".55"/>' +
      '<path d="M 14 20 L 22 23 M 50 20 L 41 23 M 16 45 L 32 36 L 46 45 M 32 36 L 32 57" stroke="#4a2b0c" stroke-width="1.6" fill="none"/>';
  }
  function icFrame() {
    return '<rect x="9" y="9" width="46" height="46" rx="6" fill="url(#brassG)" ' + STROKE + '/><rect x="17" y="17" width="30" height="30" rx="3" fill="#2c332c" stroke="#1a1209" stroke-width="2.5"/>' +
      '<circle cx="32" cy="32" r="6" fill="none" stroke="#c99a4b" stroke-width="2" opacity=".6"/>';
  }
  function icCrank() {
    return '<rect x="8" y="34" width="14" height="20" rx="3" fill="url(#brassG)" ' + STROKE + '/><path d="M 20 44 L 36 44 L 44 18" fill="none" stroke="#1a1209" stroke-width="9" stroke-linecap="round"/><path d="M 20 44 L 36 44 L 44 18" fill="none" stroke="#8b9692" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="39" y="6" width="11" height="20" rx="4" fill="#7d3b24" ' + STROKE + '/>';
  }
  function icSeed(plump) {
    return '<ellipse cx="32" cy="35" rx="' + (plump ? 17 : 13) + '" ry="' + (plump ? 20 : 17) + '" fill="' + (plump ? '#f2ebd4' : '#b7a680') + '" ' + STROKE + '/>' +
      (plump ? '<circle cx="32" cy="35" r="26" fill="#7fc7bd" opacity=".18"/>' : '<path d="M 22 30 Q 26 32 24 36 M 38 28 Q 35 33 39 38" stroke="#6b5a3a" stroke-width="1.8" fill="none"/>') +
      '<path d="M 32 15 Q 30 8 36 6" stroke="#4d6b3c" stroke-width="3" fill="none"/>';
  }
  function icPipette() {
    return '<g transform="rotate(32 32 32)"><rect x="24" y="4" width="16" height="15" rx="5" fill="#7fc7bd" ' + STROKE + '/><path d="M 27 19 L 37 19 L 36 50 L 32 60 L 28 50 Z" fill="#d8ebe6" ' + STROKE + '/><path d="M 28.5 34 L 35.5 34 L 35 49 L 32 56 L 29 49 Z" fill="#7fc7bd"/><line x1="30" y1="22" x2="30" y2="46" stroke="#fff" stroke-width="1.6" opacity=".7"/></g>';
  }
  function icTinder() {
    return '<rect x="12" y="28" width="34" height="26" rx="3" fill="url(#brassG)" ' + STROKE + '/><rect x="10" y="22" width="38" height="10" rx="2" fill="#5d4126" ' + STROKE + '/><rect x="43" y="14" width="8" height="26" rx="2" transform="rotate(24 47 27)" fill="#6b706e" ' + STROKE + '/>' +
      '<path d="M 47 8 L 51 3 M 52 14 L 58 12 M 44 6 L 43 1" stroke="#ffcf5c" stroke-width="3" stroke-linecap="round"/>';
  }
  function icBottle(col) {
    return '<path d="M 26 8 L 38 8 L 38 20 L 50 46 Q 52 56 42 56 L 22 56 Q 12 56 14 46 L 26 20 Z" fill="#cfe4dd" ' + STROKE + '/><path d="M 19 36 L 45 36 L 50 46 Q 52 56 42 56 L 22 56 Q 12 56 14 46 Z" fill="' + col + '"/>' +
      '<rect x="24" y="4" width="16" height="7" rx="2" fill="#8c6a3c" ' + STROKE + '/><line x1="24" y1="24" x2="20" y2="34" stroke="#fff" stroke-width="2.5" opacity=".7"/>';
  }
  function icCore() {
    return '<ellipse cx="32" cy="48" rx="23" ry="9" fill="#5d4a2e" ' + STROKE + '/><circle cx="32" cy="30" r="19" fill="#eef8f4" ' + STROKE + '/><circle cx="32" cy="30" r="26" fill="#7fc7bd" opacity=".2"/>' +
      '<path d="M 24 23 L 29 19" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="37" cy="34" r="5" fill="#7fc7bd" opacity=".6"/>';
  }
  function icShears() {
    return '<g transform="rotate(-18 32 32)"><circle cx="21" cy="46" r="8" fill="none" stroke="#c99a4b" stroke-width="5"/><circle cx="43" cy="46" r="8" fill="none" stroke="#c99a4b" stroke-width="5"/>' +
      '<path d="M 23 38 L 42 10 L 46 12 L 32 40 Z" fill="#aab4b0" ' + STROKE + '/><path d="M 41 38 L 22 10 L 18 12 L 32 40 Z" fill="#d4ded9" ' + STROKE + '/><circle cx="32" cy="31" r="3" fill="#7d5a24"/></g>';
  }
  function icFeather(col, wire) {
    var barbs = '';
    for (var i = -12; i <= 12; i += 6) barbs += '<line x1="32" y1="' + (32 + i) + '" x2="' + (32 - 11) + '" y2="' + (26 + i) + '"/><line x1="32" y1="' + (32 + i) + '" x2="' + (32 + 11) + '" y2="' + (26 + i) + '"/>';
    return '<path d="M 32 6 C 49 16 48 38 32 52 C 16 38 15 16 32 6 Z" fill="' + (col || '#f4efe0') + '" ' + STROKE + '/><g stroke="#a2957a" stroke-width="1.5">' + barbs + '</g><line x1="32" y1="8" x2="32" y2="58" stroke="#6b5b3e" stroke-width="2.6"/>' +
      (wire ? '<path d="M 22 26 L 42 30 M 21 33 L 43 37 M 23 40 L 41 44" stroke="#d8893c" stroke-width="3" fill="none"/>' : '');
  }
  function icWax() {
    return '<polygon points="18,14 46,14 56,32 46,50 18,50 8,32" fill="#e0b84c" ' + STROKE + '/>' +
      '<g fill="none" stroke="#9a741f" stroke-width="1.8"><polygon points="28,22 33,25 33,31 28,34 23,31 23,25"/><polygon points="38,22 43,25 43,31 38,34 33,31 33,25"/><polygon points="33,32 38,35 38,41 33,44 28,41 28,35"/></g>';
  }
  function icWire() {
    var s = '';
    for (var r = 22; r >= 6; r -= 4) s += '<circle cx="32" cy="32" r="' + r + '" fill="none" stroke="#1a1209" stroke-width="5"/><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="#d88b44" stroke-width="2.6"/>';
    return s + '<path d="M 52 32 Q 60 22 55 12" stroke="#d88b44" stroke-width="4" fill="none"/>';
  }
  function icSeal() {
    return '<circle cx="32" cy="34" r="22" fill="#a33826" ' + STROKE + '/><circle cx="32" cy="34" r="16" fill="none" stroke="#d86b4c" stroke-width="2"/>' +
      '<path d="M 32 21 C 40 26 40 38 32 46 C 24 38 24 26 32 21 Z" fill="#f4ead2"/><line x1="32" y1="23" x2="32" y2="50" stroke="#7d2818" stroke-width="2"/>';
  }
  function icKey(col, wing) {
    return '<g transform="rotate(-32 32 32)">' + (wing ? '<path d="M 14 22 C 4 12 4 2 10 2 C 18 4 20 14 20 22 Z" fill="#eef4f2" ' + STROKE + '/>' : '') +
      '<circle cx="18" cy="32" r="11" fill="none" stroke="#1a1209" stroke-width="9"/><circle cx="18" cy="32" r="11" fill="none" stroke="' + col + '" stroke-width="5.5"/>' +
      '<path d="M 28 32 L 56 32 M 46 32 L 46 41 M 54 32 L 54 40" stroke="#1a1209" stroke-width="9" stroke-linecap="round"/><path d="M 28 32 L 56 32 M 46 32 L 46 41 M 54 32 L 54 40" stroke="' + col + '" stroke-width="5" stroke-linecap="round"/></g>';
  }

  Art.ITEM_ICONS = {
    _default: function () { return tag('<line x1="26" y1="32" x2="40" y2="32" stroke="#5d4a2e" stroke-width="3"/>'); },
    amber_lens: function () { return icLens('#e6a23a', true); },
    amber_stone: function () { return icGem('#d98f26'); },
    brass_frame: function () { return icFrame(); },
    lens_blank: function () { return '<circle cx="32" cy="32" r="22" fill="#d9c89a" ' + STROKE + '/><path d="M 18 26 Q 30 16 44 24 M 20 38 Q 34 46 45 34" stroke="#fff6d8" stroke-width="3" fill="none" opacity=".8"/>'; },
    crank_handle: icCrank,
    dry_seed: function () { return icSeed(false); },
    swollen_seed: function () { return icSeed(true); },
    glass_pipette: icPipette,
    tinderbox: icTinder,
    pure_serum: function () { return icBottle('#7fc7bd'); },
    dew_core: icCore,
    shears: icShears,
    white_feather: function () { return icFeather('#f6f2e4', false); },
    beeswax: icWax,
    brass_wire: icWire,
    bound_feather: function () { return icFeather('#efe8d4', true); },
    wax_seal: icSeal,
    brass_key: function () { return icKey('#d9a84e', false); },
    nest_key: function () { return icKey('#e3ece8', true); },
    secret_sigil: function () { return '<circle cx="32" cy="32" r="26" fill="none" stroke="#f0cf7c" stroke-width="2.5" stroke-dasharray="4 3"/>' + icFeather('#ffffff', false); }
  };

  // 徽标落点（圆心严格落在对应热点 rect 内，且对准画出的暗格内部）
  Art.LOOT_SPOTS = {
    pz_gears: [662, 428, 0.85, 44],
    pz_tilt: [662, 428, 0.85, 44],
    pz_fold: [662, 428, 0.85, 44],
    pz_seg: [662, 428, 0.85, 44],
    pz_sort: [662, 428, 0.85, 44],
    pz_eq: [662, 428, 0.85, 44],
    incub_box: [918, 400, 0.85, 40],
    hall_winder: [396, 396, 0.85, 40],
    hall_specimen: [658, 438, 0.85, 38],
    brew_vat: [172, 472, 0.85, 36],
    herb_bed: [396, 412, 0.85, 34]
  };

  // ---------------- 场景共享助手 ----------------
  G.feather = function (cx, cy, s, col, rot) {
    return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')">' +
      '<path d="M 0 -22 C 12 -14 12 8 0 22 C -12 8 -12 -14 0 -22 Z" fill="' + (col || '#f1ece0') + '" stroke="#2c2419" stroke-width="2"/>' +
      '<line x1="0" y1="-19" x2="0" y2="28" stroke="#6b5b3e" stroke-width="1.8"/>' +
      '<path d="M 0 -10 L -8 -2 M 0 0 L -8 8 M 0 -10 L 8 -2 M 0 0 L 8 8" stroke="#9c8e72" stroke-width="1.2"/></g>';
  };

  G.sym = function (sym, cx, cy, sc, glow) {
    var s = '';
    if (sym === 'sun') s = '<circle cx="0" cy="0" r="14" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/><g stroke="#f0cf7c" stroke-width="4"><line x1="0" y1="-25" x2="0" y2="-19"/><line x1="0" y1="19" x2="0" y2="25"/><line x1="-25" y1="0" x2="-19" y2="0"/><line x1="19" y1="0" x2="25" y2="0"/></g>';
    else if (sym === 'moon') s = '<path d="M 12 -24 A 25 25 0 1 0 12 24 A 19 19 0 1 1 12 -24 Z" fill="#e8dbb0" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'wave') s = '<path d="M -24 -10 Q -12 -22 0 -10 T 24 -10 M -24 6 Q -12 -6 0 6 T 24 6" fill="none" stroke="#8fd0dc" stroke-width="5" stroke-linecap="round"/>';
    else s = '<polygon points="0,-24 24,20 -24,20" fill="#c9a24e" stroke="#1c140a" stroke-width="3.5"/>';
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + (sc || 1) + ')">' + (glow ? '<circle cx="0" cy="0" r="32" fill="url(#lensGlow)"/>' : '') + s + '</g>';
  };

  // 多排点阵（vals 每项是一排的点数），左右分列可配细分隔线
  G.dotRows = function (vals, x, y, gapY, gapX, r, col) {
    var o = '';
    for (var i = 0; i < vals.length; i++) {
      var n = vals[i], yy = y + i * gapY;
      if (i > 0) o += '<line x1="' + (x - 100) + '" y1="' + (yy - gapY / 2) + '" x2="' + (x + 100) + '" y2="' + (yy - gapY / 2) + '" stroke="#5e512f" stroke-width="1.4" opacity=".55"/>';
      for (var k = 0; k < n; k++) o += '<circle cx="' + (x - (n - 1) * gapX / 2 + k * gapX) + '" cy="' + yy + '" r="' + (r || 4.8) + '" fill="' + (col || '#3b2a12') + '"/>';
    }
    return o;
  };

  // 门（不带门牌避免越界，可加圆窗/状态灯）
  G.door = function (cx, opt) {
    opt = opt || {};
    var o = Art.SP.door(cx, { color: opt.color || '#4a3624', knobLeft: opt.knobLeft, roundWin: opt.roundWin });
    if (opt.lamp) o += '<rect x="' + (cx - 11) + '" y="' + (opt.lampY || 246) + '" width="22" height="26" rx="4" fill="#2a251d" stroke="#111" stroke-width="2"/><circle cx="' + cx + '" cy="' + ((opt.lampY || 246) + 13) + '" r="7" fill="' + (opt.lamp === 'green' ? '#7fe08a' : '#d8563c') + '" stroke="#111" stroke-width="2"/>';
    return o;
  };

  // 房间背景基调 + 管线、蛛网、墙脚青苔、地面羽毛/地毯（全部在 Art.hs 之前画，绝不遮挡）
  G.roomBase = function (opt) {
    opt = opt || {};
    var o = Art.shell({ kind: opt.stone ? 'stone' : 'normal', wall1: opt.wall1 || '#cfc9b8', wall2: opt.wall2 || '#b5ae9a', wain: opt.wain || '#3f574c', mortar: opt.mortar || '#6e756c', floorCol: opt.floorCol || 'url(#floorG)', seed: opt.seed || 17 });
    var seam = opt.pipeCol || '#7b8b7d';
    o += Art.SP.pipes([[0, 74], [1278, 74]], seam, 10);
    o += '<rect x="0" y="61" width="1280" height="3" fill="#000" opacity=".2"/>';
    o += Art.SP.web(68, 62, 76, false) + Art.SP.web(1212, 62, 76, true);
    var r = Art.rng((opt.seed || 17) * 31 + 5);
    for (var i = 0; i < 7; i++) {
      var mx = 40 + r() * 1200;
      o += '<ellipse cx="' + mx.toFixed(0) + '" cy="' + (582 + r() * 5).toFixed(0) + '" rx="' + (22 + r() * 30).toFixed(0) + '" ry="5" fill="#3e5c40" opacity=".38"/>';
    }
    o += G.feather(230 + (opt.seed % 5) * 40, 618, 0.8, '#e8e2d2', 78) + G.feather(1040 - (opt.seed % 4) * 35, 626, 0.7, '#ded6c2', -64);
    return o;
  };

  // Plib 控制台（D 槽位）：斜面台 + 专属台面微缩图 + 可开合暗格舱
  G.stand = function (s, plKey, accent, miniSVG) {
    var done = !!s.flags['pzDone_' + plKey];
    var o = Art.SP.puzzleStand(662, 316, 236, 270, accent, done);
    // 斜面上的主题徽牌
    o += '<rect x="600" y="316" width="124" height="28" rx="5" fill="#15221d" stroke="' + accent + '" stroke-width="2.2"/>' + (miniSVG || '');
    // 台体下部散热格栅与铜铆钉
    o += '<rect x="582" y="494" width="160" height="68" rx="4" fill="#202b26" stroke="#141c18" stroke-width="3"/>';
    for (var i = 0; i < 7; i++) o += '<line x1="' + (596 + i * 22) + '" y1="502" x2="' + (596 + i * 22) + '" y2="554" stroke="#0e1512" stroke-width="7"/><line x1="' + (598 + i * 22) + '" y1="502" x2="' + (598 + i * 22) + '" y2="554" stroke="#4a5c52" stroke-width="2"/>';
    // 中部暗格：未解闭合、解开后敞开黑洞（▼ 徽标恰好落在里面）
    if (done) {
      o += '<rect x="572" y="372" width="180" height="104" rx="4" fill="#120d08" stroke="#c9a14e" stroke-width="3"/><rect x="576" y="376" width="172" height="96" rx="2" fill="#1d150d"/><line x1="576" y1="470" x2="748" y2="470" stroke="#5d4329" stroke-width="5"/>';
    } else {
      o += '<rect x="572" y="372" width="180" height="104" rx="4" fill="#3b4b42" stroke="#141c17" stroke-width="3.5"/><rect x="582" y="382" width="160" height="84" rx="2" fill="none" stroke="#26322b" stroke-width="2"/>' +
        Art.brassPlate(662, 410, 46, 28, '', 12) + '<circle cx="662" cy="424" r="3.5" fill="#1d150c"/>';
    }
    return o;
  };

  G.lensCorners = function (s) {
    if (!s.lensOn) return '';
    return '<g pointer-events="none"><rect x="0" y="0" width="1280" height="720" fill="url(#lensGlow)" opacity=".55"/>' +
      '<circle cx="90" cy="110" r="16" fill="none" stroke="#f0cf7c" stroke-width="2" opacity=".35"/><circle cx="1190" cy="110" r="16" fill="none" stroke="#f0cf7c" stroke-width="2" opacity=".35"/></g>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
