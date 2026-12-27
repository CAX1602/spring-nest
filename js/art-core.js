/* 《白巢》特写版美术核心：槽位、LOOT 落点、14 件专属道具图标与场景组件助手 Art.G */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, SP = Art.SP;
  var G = Art.G = {};
  G.S = RL.SLOT_RECTS;
  G.gear = function (cx, cy, r, col) { var s = '<g transform="translate(' + cx + ',' + cy + ')">'; for (var i = 0; i < 8; i++) s += '<rect x="-3.5" y="' + (-r - 4) + '" width="7" height="9" fill="' + col + '" stroke="#1d1409" stroke-width="1.5" transform="rotate(' + (i * 45) + ')"/>'; return s + '<circle r="' + r + '" fill="' + col + '" stroke="#1d1409" stroke-width="3"/><circle r="' + (r * .42).toFixed(1) + '" fill="#1d2a24" stroke="#1d1409" stroke-width="2"/></g>'; };

  // ▼ 落点：严格落在对应热点槽位 rect 与画出的敞开暗舱内部
  Art.LOOT_SPOTS = {
    pz_gears: [647, 422, 0.85, 38],
    pz_sort: [647, 422, 0.85, 38],
    pz_eq: [391, 422, 0.85, 38],
    hs_dbox: [391, 186, 0.8, 36],
    hs_sbox: [391, 186, 0.8, 36],
    hs_bed: [391, 388, 0.85, 38],
    hs_altar: [647, 324, 0.85, 34],
    hs_sink: [909, 436, 0.85, 34]
  };

  // 道具 64×64 专属图标（统一深色粗描边 + 铜高光）
  var DK = 'stroke="#1d1409" stroke-width="3" stroke-linejoin="round"';
  function gearG(cx, cy, r, col) {
    var s = '<g transform="translate(' + cx + ',' + cy + ')">';
    for (var i = 0; i < 8; i++) s += '<rect x="-3.5" y="' + (-r - 4) + '" width="7" height="9" fill="' + col + '" stroke="#1d1409" stroke-width="1.5" transform="rotate(' + (i * 45) + ')"/>';
    return s + '<circle r="' + r + '" fill="' + col + '" stroke="#1d1409" stroke-width="3"/><circle r="' + (r * .42).toFixed(1) + '" fill="#1d2a24" stroke="#1d1409" stroke-width="2"/></g>';
  }
  function featherG(col, waxed) {
    return '<g transform="rotate(32 32 32)"><path d="M 32 6 C 49 16 48 38 32 52 C 16 38 15 16 32 6 Z" fill="' + col + '" ' + DK + '/>' +
      '<path d="M 32 12 L 22 20 M 32 20 L 21 28 M 32 28 L 22 36 M 32 12 L 42 20 M 32 20 L 43 28 M 32 28 L 42 36" stroke="#8d826c" stroke-width="2"/>' +
      '<line x1="32" y1="8" x2="32" y2="59" stroke="#6b5b3e" stroke-width="2.6"/>' +
      (waxed ? '<circle cx="32" cy="24" r="11" fill="#d8533a" stroke="#5e1b10" stroke-width="2.5"/><circle cx="32" cy="24" r="5" fill="none" stroke="#7c2214" stroke-width="2"/>' : '') + '</g>';
  }
  Art.ITEM_ICONS = {
    _default: function () { return '<circle cx="32" cy="32" r="20" fill="#c99a4b" ' + DK + '/>'; },
    brass_rim: function () { return '<circle cx="32" cy="32" r="24" fill="url(#brassG)" ' + DK + '/><circle cx="32" cy="32" r="15" fill="#283c35" stroke="#1d1409" stroke-width="3"/><rect x="22" y="6" width="20" height="8" rx="2" fill="#8c6b35" ' + DK + '/>'; },
    amber_stone: function () { return '<polygon points="32,6 51,20 48,46 29,58 12,44 14,18" fill="#e8a43c" ' + DK + '/><polygon points="32,12 44,22 36,32 22,26" fill="#ffe2a0" opacity=".65"/><ellipse cx="33" cy="38" rx="4" ry="6" fill="#4b2b10" opacity=".65"/>'; },
    lens_blank: function () { return '<circle cx="32" cy="32" r="24" fill="url(#brassG)" ' + DK + '/><circle cx="32" cy="32" r="17" fill="#f0b44c" stroke="#3a2410" stroke-width="2.5"/><polygon points="20,38 40,18 44,24 25,44" fill="#fff3c4" opacity=".6"/>'; },
    gear_part: function () { return gearG(32, 32, 19, '#d2a04c'); },
    amber_lens: function () { return '<circle cx="32" cy="32" r="25" fill="url(#brassG)" ' + DK + '/><circle cx="32" cy="32" r="18" fill="#f2b647" stroke="#5c3a10" stroke-width="2.5"/><path d="M 20 38 L 39 20" stroke="#fff6cf" stroke-width="5" stroke-linecap="round" opacity=".85"/><circle cx="36" cy="36" r="3" fill="#3a2410"/>'; },
    nutrient: function () { return '<rect x="25" y="8" width="14" height="8" fill="#8a6b3a" ' + DK + '/><path d="M 20 16 L 44 16 L 48 52 Q 32 58 16 52 Z" fill="#d9ebe4" ' + DK + '/><path d="M 18 34 L 46 34 L 47 51 Q 32 56 17 51 Z" fill="#4db6c4"/><rect x="18" y="22" width="28" height="8" fill="#d8493a"/><rect x="18" y="30" width="28" height="4" fill="#e8c446"/>'; },
    dry_seed: function () { return '<ellipse cx="32" cy="34" rx="15" ry="21" fill="#b89a62" ' + DK + '/><path d="M 32 14 C 27 26 27 40 32 52" fill="none" stroke="#6b512c" stroke-width="2.5"/><path d="M 32 14 Q 38 6 45 9" fill="none" stroke="#5c7a44" stroke-width="3" stroke-linecap="round"/>'; },
    seed_paste: function () { return '<ellipse cx="32" cy="44" rx="24" ry="11" fill="#8a6b3c" ' + DK + '/><path d="M 14 40 Q 32 22 50 40 Z" fill="#a7b86a" ' + DK + '/><ellipse cx="26" cy="35" rx="5" ry="3.5" fill="#5c6b34"/><ellipse cx="38" cy="37" rx="5" ry="3.5" fill="#5c6b34"/>'; },
    seed_heart: function () { return '<circle cx="32" cy="32" r="24" fill="#eef8f4" opacity=".35"/><polygon points="32,9 49,20 49,43 32,55 15,43 15,20" fill="#f6f2e4" ' + DK + '/><polygon points="32,9 49,20 32,31 15,20" fill="#ffffff"/><circle cx="32" cy="31" r="7" fill="#7fc7bd"/>'; },
    beeswax: function () { return '<polygon points="14,22 38,14 52,24 50,48 26,54 12,44" fill="#e8be4e" ' + DK + '/><polygon points="14,22 38,14 52,24 28,32" fill="#ffe07a" stroke="#5c3d12" stroke-width="2"/><circle cx="28" cy="40" r="3" fill="#9a6e1e"/><circle cx="39" cy="37" r="3" fill="#9a6e1e"/>'; },
    white_feather: function () { return featherG('#f5f1e6', false); },
    bound_feather: function () { return featherG('#efe8d4', true); },
    small_key: function () { return '<g transform="rotate(-30 32 32)"><circle cx="19" cy="32" r="11" fill="none" stroke="#d8a94e" stroke-width="6"/><circle cx="19" cy="32" r="11" fill="none" ' + DK + '/><path d="M 29 32 L 53 32 M 45 32 L 45 41 M 51 32 L 51 39" stroke="#d8a94e" stroke-width="6" stroke-linecap="round"/><path d="M 29 32 L 53 32" stroke="#1d1409" stroke-width="1.5"/></g>'; },
    secret_sigil: function () { return '<polygon points="32,5 54,19 54,45 32,59 10,45 10,19" fill="#263c35" ' + DK + '/><path d="M 32 14 C 42 20 40 36 32 44 C 24 36 22 20 32 14 Z" fill="#ffd966" stroke="#4d3610" stroke-width="2.5"/><line x1="32" y1="15" x2="32" y2="46" stroke="#4d3610" stroke-width="2"/>'; },
    cold_marrow: function () { return '<polygon points="30,6 46,22 40,52 22,54 16,26" fill="#bceef2" ' + DK + '/><polygon points="30,6 38,24 26,46" fill="#ffffff" opacity=".7"/><polygon points="46,28 56,40 44,54" fill="#8fd0dc" ' + DK + '/>'; },
    dew_wake: function () { return '<circle cx="32" cy="32" r="26" fill="#bdf4ff" opacity=".22"/><rect x="26" y="6" width="12" height="9" rx="2" fill="#c99a4b" ' + DK + '/><path d="M 22 16 L 42 16 L 48 48 Q 32 58 16 48 Z" fill="#d8fbf8" ' + DK + '/><path d="M 19 38 L 45 38 L 47 48 Q 32 56 17 48 Z" fill="#7fd8d0"/><path d="M 32 26 C 38 34 38 42 32 44 C 26 42 26 34 32 26 Z" fill="#ffffff"/>'; }
  };

  // 两房背景：外厅冷白苔绿护墙；里间深青釉砖暖灯
  G.baseOuter = function (seed, floorCol) {
    var o = Art.shell({ kind: 'normal', wall1: '#d8d1bf', wall2: '#bfb7a2', wain: '#3f574c', floorCol: floorCol || 'url(#floorG)', seed: seed || 11 });
    o += SP.pipes([[0, 74], [1278, 74]], '#7d8c80', 10);
    o += Art.SP.web(70, 64, 64, false) + Art.SP.web(1210, 64, 64, true);
    return o;
  };
  G.baseInner = function (seed, warm) {
    var o = Art.shell({ kind: 'stone', wall1: '#26504a', wall2: '#1c3d38', mortar: '#14302b', floorCol: warm ? '#26312a' : '#1a2b28', seed: seed || 23 });
    // 釉砖高光格缝（精细小砖纹，与外厅护墙板截然不同）
    o += '<g stroke="#356b62" stroke-width="1.6" opacity=".38" pointer-events="none">';
    for (var y = 110; y < 466; y += 34) o += '<line x1="0" y1="' + y + '" x2="1280" y2="' + y + '"/>';
    o += '</g>';
    if (warm !== false) o += '<circle cx="640" cy="120" r="560" fill="url(#lampGlow)" opacity=".5"/>';
    o += SP.pipes([[0, 72], [1278, 72]], '#a8823e', 11);
    return o;
  };

  // 机关控制台（带专属台面徽记 + 解后敞开暗舱）：放在 slotKey 槽位正中央
  G.stand = function (s, plKey, slotKey, accent, miniSVG) {
    var slot = G.S[slotKey], cx = slot[0] + slot[2] / 2, w = Math.min(slot[2] - 12, 230);
    var done = !!s.flags['pzDone_' + plKey];
    var o = SP.puzzleStand(cx, 316, w, 270, accent, done);
    // 斜面徽牌位置画在台顶小徽牌里（不与舱体冲突）
    o += '<g transform="translate(' + cx + ',330)">' + (miniSVG || '') + '</g>';
    // 台面下方主舱门（未解闭合带铜锁扣；解开敞黑洞露 ▼）
    var hx = cx - (w * 0.5 - 24), hw = w - 48;
    o += '<rect x="' + (cx - w / 2 + 18) + '" y="370" width="' + (w - 36) + '" height="158" rx="5" fill="#26362f" stroke="#16221c" stroke-width="2.5"/>';
    if (done) {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="96" rx="4" fill="#100b06" stroke="#c9a14e" stroke-width="3"/><rect x="' + (hx + 4) + '" y="378" width="' + (hw - 8) + '" height="88" rx="2" fill="#1b140c"/>' +
        '<line x1="' + hx + '" y1="468" x2="' + (hx + hw) + '" y2="468" stroke="#5d4329" stroke-width="4"/>';
    } else {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="96" rx="4" fill="#35473f" stroke="#141c17" stroke-width="3.5"/>' +
        '<rect x="' + (hx + 10) + '" y="384" width="' + (hw - 20) + '" height="76" rx="3" fill="none" stroke="#24352d" stroke-width="2.5"/>' +
        Art.brassPlate(cx, 410, 44, 26, '', 12);
    }
    // 底部散热格栅改到台脚两侧小格
    for (var i = 0; i < 4; i++) o += '<rect x="' + (cx - 42 + i * 22) + '" y="532" width="10" height="36" rx="2" fill="#16221c" stroke="#0c120f" stroke-width="1.5"/>';
    return o;
  };

  // 6 个机关台各自的微缩符号（放在台顶斜面）
  G.miniPl = {
    sp_gears: function (done) { return gearG(-26, 0, 11, '#d2a04c') + gearG(2, 0, 14, '#93aeb8') + '<circle cx="28" cy="0" r="6" fill="' + (done ? '#8ef0a0' : '#6d7c75') + '"/>'; },
    sp_sort: function () { return ['#4db6c4', '#d8493a', '#e8c446', '#8b5cc4'].map(function (c, i) { return '<rect x="' + (-34 + i * 18) + '" y="-10" width="13" height="20" rx="2" fill="' + c + '" stroke="#101614" stroke-width="1.8"/>'; }).join(''); },
    sp_eq: function () { return '<polygon points="-30,-10 -18,10 -42,10" fill="#d94b3d" stroke="#111" stroke-width="2"/><circle cx="0" cy="0" r="11" fill="#4ba4d9" stroke="#111" stroke-width="2"/><rect x="16" y="-10" width="22" height="20" fill="#e0b844" stroke="#111" stroke-width="2"/>'; },
    sp_tilt: function (done) { return '<circle cx="-20" cy="' + (done ? -4 : 4) + '" r="10" fill="#e0b34c" stroke="#1d1407" stroke-width="2.5"/><circle cx="20" cy="' + (done ? 4 : -4) + '" r="10" fill="#d5e0e4" stroke="#1d2528" stroke-width="2.5"/>'; },
    sp_seg: function (done) { var s = ''; for (var i = 0; i < 5; i++) s += '<circle cx="' + (-32 + i * 16) + '" cy="0" r="5.5" fill="' + (done ? '#ffe07a' : '#4b5e53') + '" stroke="#111" stroke-width="1.5"/>'; return s; },
    sp_fold: function () { return '<polygon points="0,-13 30,0 0,13 -30,0" fill="#efe2c4" stroke="#3b2b14" stroke-width="2.5"/><line x1="0" y1="-13" x2="0" y2="13" stroke="#8c6b35" stroke-width="2"/>'; }
  };

  G.feather = function (cx, cy, sc, col, rot) {
    return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + (rot || 0) + ') scale(' + (sc || 1) + ')">' +
      '<path d="M 0 -22 C 12 -14 12 8 0 22 C -12 8 -12 -14 0 -22 Z" fill="' + (col || '#f1ece0') + '" stroke="#2c2419" stroke-width="2"/>' +
      '<line x1="0" y1="-19" x2="0" y2="28" stroke="#6b5b3e" stroke-width="1.8"/>' +
      '<path d="M 0 -10 L -8 -2 M 0 0 L -8 8 M 0 -10 L 8 -2 M 0 0 L 8 8" stroke="#9c8e72" stroke-width="1.2"/></g>';
  };

  G.lensOverlayCorners = function (s) {
    if (!s.lensOn) return '';
    return '<g pointer-events="none"><rect width="1280" height="720" fill="url(#lensGlow)" opacity=".6"/></g>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
