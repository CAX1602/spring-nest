/* 《白巢》特写版美术 R1：白鸦外厅 outer 四面（冷白墙面 + 苔绿护墙 + 冰青湖窗） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, SP = Art.SP, S = G.S;
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }

  // outer_n：挂物钩架(A) + 白漆高立柜(C) + 齿轮台(D) + 暖炉(F)
  Art.SCENES.outer_n = function (s) {
    var o = G.baseOuter(101) + SP.rug(520, 622, 260, 22, '#365046');
    // 未用槽位画纯装饰：窗(B)、挂画(E)
    o += SP.window(391, { w: 160, top: 108, sill: 252, view: 'lake', glass: '#6e9a96' });
    o += SP.picture(909, 170, 160, 110, 'egg', '#8a6b3a');
    // A 挂物钩架（弱交互）
    var hook = '<rect x="98" y="298" width="150" height="22" rx="4" fill="#5d432b" stroke="#1d140b" stroke-width="3"/>';
    [124, 172, 220].forEach(function (x) { hook += '<path d="M ' + x + ' 320 L ' + x + ' 336 Q ' + x + ' 348 ' + (x + 10) + ' 342" fill="none" stroke="#c99a4b" stroke-width="5" stroke-linecap="round"/>'; });
    hook += '<path d="M 104 322 L 144 322 L 152 476 Q 124 490 96 476 Z" fill="#dcd6c6" stroke="#2b2418" stroke-width="3"/><path d="M 112 330 L 136 330 L 140 462 L 104 462 Z" fill="#c9c2b0" opacity=".5"/>';
    o += hs('hs_hook', hook, 'A');
    // C 白漆高立柜（特写柜）：两扇抽屉把手，画闭合/抽屉拉开一点状态
    var tallCab = SP.cabinet(300, 312, 182, 274, { rows: 2, col: '#e2dac6', top: '#efe8d6', openRow: s.flags['cuOpen_cab_tall_d0'] ? 0 : -1 });
    tallCab += Art.brassPlate(391, 296, 104, 24, '', 12) + '<ellipse cx="391" cy="312" rx="46" ry="8" fill="#f0cf7c" opacity=".35"/>';
    o += hs('cab_tall', tallCab, 'C');
    // D 齿轮台
    o += hs('pz_gears', G.stand(s, 'sp_gears', 'D', '#c99a4b', G.miniPl.sp_gears(s.flags.pzDone_sp_gears)), 'D');
    // F 暖炉弱交互
    var stove = '<rect x="846" y="350" width="126" height="236" rx="8" fill="url(#ironG)" stroke="#121615" stroke-width="3.5"/>' +
      '<rect x="888" y="244" width="42" height="108" fill="url(#ironG)" stroke="#121615" stroke-width="3"/>' +
      '<rect x="864" y="422" width="90" height="82" rx="4" fill="#1b201d" stroke="#0e100f" stroke-width="3"/>' +
      '<rect x="872" y="430" width="74" height="66" fill="' + (s.flags.pzDone_sp_gears ? '#d8642b' : '#2d3732') + '" opacity=".85"/>' +
      '<line x1="890" y1="428" x2="890" y2="498" stroke="#111" stroke-width="6"/><line x1="914" y1="428" x2="914" y2="498" stroke="#111" stroke-width="6"/>';
    o += hs('hs_stove', stove, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // outer_e：通里间玻璃门(A) + 门牌(B) + 鞋柜(C)；D/F 摆长椅雨伞桶纯装饰
  Art.SCENES.outer_e = function (s) {
    var o = G.baseOuter(102) + SP.bench(530, 210, '#46685a') + SP.barrel(844, 500, 74, 86);
    // A 玻璃门：暖绿灯窗 + 「里间」铜牌 + 暖灯小图标
    var door = SP.door(172, { color: '#466f58', roundWin: 'glow' }) + Art.brassPlate(172, 196, 108, 28, '里间', 17);
    door += '<g transform="translate(172,366)"><circle r="22" fill="#f3cf78" stroke="#3a2810" stroke-width="2.5"/><path d="M -12 20 L -18 34 L 18 34 L 12 20 Z" fill="#3f574c" stroke="#1d2b23" stroke-width="2.5"/></g>';
    o += hs('door_to_inner', door, 'A');
    // B 目的地图标牌：画暖灯 + 花盆苗（纯图形告诉玩家门后是什么房）
    var plaque = '<rect x="300" y="114" width="182" height="118" rx="8" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>' +
      '<circle cx="348" cy="154" r="20" fill="#fff1c4" stroke="#5c4318" stroke-width="3"/><path d="M 334 178 L 362 178 L 370 196 L 326 196 Z" fill="#6d5b2c" stroke="#3b2a10" stroke-width="2"/>' +
      '<path d="M 434 206 L 426 178 L 446 178 L 438 206 Z" fill="#8a4b2c" stroke="#3b1e10" stroke-width="2"/><path d="M 436 178 C 424 164 428 150 436 146 C 446 152 448 166 436 178 Z" fill="#4c8b56" stroke="#1e3a24" stroke-width="2"/>' +
      '<path d="M 380 168 L 404 168 M 396 158 L 406 168 L 396 178" stroke="#3b2a10" stroke-width="4" fill="none"/>';
    o += hs('hs_door_plaque', plaque, 'B');
    // C 鞋柜（特写柜）
    var shoeCab = SP.cabinet(300, 336, 182, 250, { rows: 2, col: '#6b5036', top: '#8a6948' }) + Art.brassPlate(391, 320, 96, 22, '', 12);
    shoeCab += '<path d="M 342 588 L 368 588 M 412 588 L 438 588" stroke="#1d140b" stroke-width="6"/>';
    o += hs('cab_shoes', shoeCab, 'C');
    // E 高挂窗纯装饰
    o += SP.window(909, { w: 156, top: 104, sill: 244, view: 'moon', glass: '#4d6e70' });
    return o + G.lensOverlayCorners(s);
  };

  // outer_s：墙挂小铁盒(B) + 矮木柜(C) + 分液架(D) + 石水槽(F)
  Art.SCENES.outer_s = function (s) {
    var o = G.baseOuter(103) + SP.pipes([[0, 96], [264, 96], [264, 280]], '#8d7a4e', 10) + SP.valve(264, 196, 18, '#a8422e') + SP.rug(560, 622, 260, 20, '#4b4430');
    // B 墙挂小铁盒（特写空盒）
    var miniBox = '<rect x="322" y="118" width="138" height="106" rx="6" fill="#586562" stroke="#18201e" stroke-width="3.5"/><rect x="336" y="132" width="110" height="76" rx="3" fill="#6b7a76" stroke="#26312f" stroke-width="2.5"/><rect x="376" y="162" width="30" height="14" rx="3" fill="url(#brassG)" stroke="#1d1409" stroke-width="2"/>';
    o += hs('cab_iron_mini', miniBox, 'B');
    // C 矮木柜（特写）
    var cab = SP.cabinet(302, 350, 178, 236, { rows: 2, col: '#5d4630', top: '#7a5d3e' }) + SP.bottles(320, 350, ['#4db6c4', '#d8493a', '#e8c446']);
    o += hs('cab_brew', cab, 'C');
    // D 分液架机关
    o += hs('pz_sort', G.stand(s, 'sp_sort', 'D', '#4db6c4', G.miniPl.sp_sort()), 'D');
    // F 石水槽
    var sink = '<path d="M 812 432 L 1006 432 L 988 496 L 830 496 Z" fill="#7d847d" stroke="#232723" stroke-width="3.5"/>' +
      '<ellipse cx="909" cy="434" rx="96" ry="13" fill="#4db6c4" stroke="#1f3b3c" stroke-width="3"/><path d="M 846 444 L 844 586 M 972 444 L 974 586" stroke="#4d534e" stroke-width="14"/>' +
      '<path d="M 909 422 L 909 384 Q 909 370 925 374" fill="none" stroke="url(#brassG)" stroke-width="9" stroke-linecap="round"/>';
    o += hs('hs_sink', sink, 'F');
    // E 管道压力表纯装饰
    o += '<rect x="812" y="112" width="192" height="116" rx="8" fill="#2b3a33" stroke="#6d5732" stroke-width="3"/>' + Art.clockFace(868, 170, 34, 2, 20) + Art.clockFace(948, 170, 34, 5, 40);
    return o + G.lensOverlayCorners(s);
  };

  // outer_w：密码铜匣(B) + 磨镜台(C) + 折纸台(D) + 虫迹暗墙(E) + 空书桌柜(F)
  Art.SCENES.outer_w = function (s) {
    var o = G.baseOuter(104) + SP.rug(600, 622, 280, 22, '#365046');
    // B 密码铜匣（dlock）：开前闭合铜盒，开后暗舱露 ▼
    var db = '<rect x="314" y="114" width="154" height="122" rx="8" fill="#3b2c19" stroke="#1d140a" stroke-width="3.5"/>';
    if (!s.flags.d1Open) {
      db += '<rect x="326" y="126" width="130" height="98" rx="5" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3"/>' +
        '<rect x="344" y="158" width="94" height="34" rx="4" fill="#24190b"/>' +
        Art.txt(391, 183, '???', 24, '#f0cf7c', 'font-weight="bold"');
    } else {
      db += '<rect x="326" y="146" width="130" height="80" fill="#120d08" stroke="#c99a4b" stroke-width="3"/>';
    }
    o += hs('hs_dbox', db, 'B');
    // C 磨镜台：根据 grinderFixed 画有/无齿轮
    var gr = SP.table(292, 198, 436, { col: '#4d3824', topCol: '#6b4f33' }) +
      '<polygon points="340,436 366,318 416,318 442,436" fill="#35423b" stroke="#141c17" stroke-width="3"/>' +
      '<circle cx="391" cy="312" r="44" fill="' + (s.flags.grinderFixed ? '#a9bdb4' : '#6e7d76') + '" stroke="#1d2622" stroke-width="4"/><circle cx="391" cy="312" r="10" fill="url(#brassG)" stroke="#1d1409" stroke-width="2"/>';
    gr += s.flags.grinderFixed ? G.gear(391, 312, 20, '#d2a04c') : '<circle cx="391" cy="312" r="14" fill="none" stroke="#d8523a" stroke-width="3" stroke-dasharray="4 3"/>';
    o += hs('hs_grinder', gr, 'C');
    // D 折纸台机关
    o += hs('pz_fold', G.stand(s, 'sp_fold', 'D', '#e8dcc0', G.miniPl.sp_fold()), 'D');
    // E 虫迹暗墙：平时浅虫斑，灵视下显出 5 / 2 / 8 三堆发光点
    var bw = '<rect x="804" y="104" width="210" height="134" rx="6" fill="' + (s.lensOn ? '#24382d' : '#c2baa4') + '" stroke="' + (s.lensOn ? '#d6b864' : '#a89e86') + '" stroke-width="' + (s.lensOn ? 3 : 1.5) + '"/>';
    if (!s.lensOn) {
      bw += '<g fill="#8f866f" opacity=".55"><circle cx="846" cy="154" r="3"/><circle cx="858" cy="170" r="2.5"/><circle cx="914" cy="150" r="3"/><circle cx="968" cy="172" r="3"/><circle cx="980" cy="150" r="2.5"/></g>';
    } else {
      function dotGroup(n, gx) {
        var t = '<rect x="' + (gx - 28) + '" y="118" width="56" height="106" rx="6" fill="#101a14" stroke="#f0cf7c" stroke-width="2"/>';
        for (var i = 0; i < n; i++) {
          var col = i % 5, row = Math.floor(i / 5), rowN = Math.min(5, n - row * 5);
          var cnt = row === 0 ? Math.min(5, n) : (n - 5);
          var dx = gx + (col - (Math.min(5, n) - 1) / 2) * 10;
          // 两行均匀排列：第一行 ceil(n/2) 第二行 floor(n/2) 更易一眼数
          var perR = Math.ceil(n / 2), r2 = Math.floor(i / perR), c2 = i % perR, n2 = r2 === 0 ? perR : (n - perR);
          var px = gx + (c2 - (n2 - 1) / 2) * 11, py = 158 + (r2 - (n > 1 ? 0.5 : 0)) * 24;
          t += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.4" fill="#ffd966" stroke="#5c3d10" stroke-width="1.5"/>';
        }
        return t;
      }
      bw += dotGroup(5, 846) + dotGroup(2, 909) + dotGroup(8, 972);
    }
    o += hs('hs_bugwall', bw, 'E');
    // F 旧书桌（两个空抽屉特写柜）
    var desk = SP.cabinet(812, 340, 194, 246, { rows: 2, col: '#6f5238', top: '#8a6a48' }) + '<rect x="804" y="322" width="210" height="18" rx="3" fill="#8a6a48" stroke="#1d140b" stroke-width="3"/>' + SP.bottles(830, 322, ['#3b4d42']) ;
    o += hs('cab_desk', desk, 'F');
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
