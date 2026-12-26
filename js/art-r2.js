/* 《白巢》场景美术 R2：brew 分液室 与 herb 暖房（各 4 视角） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, S = G.S;
  var SC4 = ['#4db6c4', '#d8493a', '#e8c446', '#8b5cc4'];

  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }

  function brewBase(seed) {
    var o = G.roomBase({ seed: seed, pipeCol: '#8d7a4e' }) + Art.SP.rug(640, 622, 190, 20, '#4b4430');
    for (var i = 0; i < 4; i++) o += Art.SP.pipes([[0, 66 + i * 7], [1278, 66 + i * 7]], SC4[i], 4.5);
    [275, 520, 802, 1022].forEach(function (x, i) { o += Art.SP.pipes([[x, 76], [x, 146]], SC4[i % 4], 8); o += '<circle cx="' + x + '" cy="146" r="6.5" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>'; });
    return o;
  }
  function herbBase(s, seed) {
    var o = G.roomBase({ seed: seed, wall1: '#d6d2be', wall2: '#bcb8a2', wain: '#456353', pipeCol: '#5d7d6a' }) + Art.SP.rug(640, 622, 210, 22, '#3f6b52');
    [275, 520, 802, 1022].forEach(function (x, i) {
      o += '<path d="M ' + x + ' 60 Q ' + (x + 8) + ' 140 ' + x + ' 226" stroke="#3f6b42" stroke-width="4" fill="none"/>';
      for (var k = 0; k < 5; k++) {
        var yy = 86 + k * 28, side = (k + i) % 2 ? 1 : -1;
        o += '<ellipse cx="' + (x + side * 11) + '" cy="' + yy + '" rx="11" ry="6" transform="rotate(' + (side * 28) + ' ' + (x + side * 11) + ' ' + yy + ')" fill="#4d8052" stroke="#1d3522" stroke-width="1.6"/>';
      }
    });
    if (s.flags.growLightOn) o += '<ellipse cx="640" cy="210" rx="560" ry="250" fill="#7fc7bd" opacity=".09"/>';
    return o;
  }
  function pegRail(x, w) { return '<rect x="' + x + '" y="318" width="' + w + '" height="22" rx="3" fill="#5d422a" stroke="#1d140b" stroke-width="2.5"/><circle cx="' + (x + 24) + '" cy="329" r="4" fill="#c99a4b"/><circle cx="' + (x + w - 24) + '" cy="329" r="4" fill="#c99a4b"/>'; }
  function flowerHead(cx, cy) {
    var o = '';
    for (var i = 0; i < 8; i++) o += '<ellipse cx="0" cy="-26" rx="15" ry="26" fill="#f3efe2" stroke="#3b3628" stroke-width="2" transform="rotate(' + (i * 45) + ')"/>';
    for (var j = 0; j < 6; j++) o += '<ellipse cx="0" cy="-16" rx="10" ry="17" fill="#ffffff" stroke="#5c5544" stroke-width="1.6" transform="rotate(' + (j * 60 + 30) + ')"/>';
    return '<g transform="translate(' + cx + ',' + cy + ')">' + o + '<circle cx="0" cy="0" r="12" fill="#e8c96a" stroke="#3b2e14" stroke-width="2.5"/><circle cx="-3" cy="-3" r="3" fill="#7fc7bd"/></g>';
  }

  // ================= brew_n =================
  Art.SCENES.brew_n = function (s) {
    var o = brewBase(301);
    var vb = '<rect x="302" y="98" width="188" height="166" rx="5" fill="#3c4a42" stroke="#141d17" stroke-width="3"/>';
    SC4.forEach(function (c, i) { var x = 328 + i * 45; vb += Art.SP.pipes([[x, 98], [x, 262]], c, 11) + Art.SP.valve(x, 168, 17, c); });
    var bottles = Art.SP.table(292, 208, 430) + '<rect x="310" y="360" width="156" height="9" fill="#6b4e31" stroke="#1d140b" stroke-width="2"/>' +
      Art.SP.bottles(324, 360, [SC4[1], SC4[2], SC4[3]]) + Art.SP.bottles(312, 430, [SC4[0], SC4[1], SC4[2]]) + Art.SP.bottles(404, 430, [SC4[3], SC4[0]]);
    var mini = '';
    SC4.forEach(function (c, i) { var h = s.flags.pzDone_sp_sort ? 18 : 8 + ((i * 7) % 12); mini += '<rect x="' + (624 + i * 23) + '" y="' + (339 - h) + '" width="13" height="' + h + '" fill="' + c + '" stroke="#0d1613" stroke-width="1.5"/>'; });
    var pe = '<rect x="834" y="98" width="160" height="154" rx="5" fill="#4a3b28" stroke="#1b130b" stroke-width="3"/>' + Art.clockFace(914, 152, 34, 5, 10) +
      SC4.map(function (c, i) { return Art.SP.pipes([[856 + i * 38, 196], [856 + i * 38, 252]], c, 9); }).join('');
    o += hs('door_brew_h', G.door(172, { color: '#3f574c', roundWin: 'glow' }), 'A');
    o += hs('brew_valves', vb, 'B');
    o += hs('brew_bottles', bottles, 'C');
    o += hs('pz_sort', G.stand(s, 'sp_sort', '#7fc7bd', mini), 'D');
    o += hs('brew_pipes_e', pe, 'E');
    o += hs('brew_cab', Art.SP.cabinet(842, 330, 154, 256, { rows: 3 }), 'F');
    return o;
  };

  // ================= brew_s =================
  Art.SCENES.brew_s = function (s) {
    var o = brewBase(302);
    var bar = Art.SP.pipes([[350, 308], [350, 416]], '#8a744a', 10) + '<polygon points="326,414 374,414 354,442" fill="url(#brassG)" stroke="#1d140a" stroke-width="2.5"/>' +
      Art.SP.barrel(300, 456, 94, 128) + Art.SP.crate(402, 476, 98, 108);
    var still = Art.SP.pipes([[724, 350], [756, 350], [756, 520]], '#b87a40', 10) +
      '<path d="M 576 560 Q 560 456 622 422 L 626 330 Q 626 296 662 294 Q 698 296 698 330 L 702 422 Q 764 456 748 560 Z" fill="#b97a40" stroke="#261609" stroke-width="3.5"/>' +
      '<ellipse cx="662" cy="512" rx="88" ry="48" fill="#a66832" stroke="#261609" stroke-width="3"/>' +
      '<path d="M 604 470 Q 616 440 640 434" stroke="#f5d598" stroke-width="6" fill="none" opacity=".45"/>' +
      '<rect x="570" y="560" width="184" height="26" rx="4" fill="#2b2f2d" stroke="#101211" stroke-width="3"/>' +
      '<path d="M 756 392 C 724 392 724 416 756 416 C 786 416 786 440 756 440 C 724 440 724 464 756 464" fill="none" stroke="#d8b46a" stroke-width="7"/>';
    o += hs('brew_win', Art.SP.window(396, { w: 170, top: 108, sill: 262, view: 'lake', glass: '#7fa9a4', curtain: '#3f574c' }), 'B');
    o += hs('brew_barrel', bar, 'C');
    o += hs('brew_still', still, 'D');
    o += hs('brew_shelf', Art.SP.shelf(842, 306, 154, 'tall', 62) + '<rect x="842" y="536" width="154" height="50" fill="#4b3622" stroke="#1b130b" stroke-width="3"/>', 'F');
    o += hs('door_brew_study', G.door(1120, { color: '#4a3624', roundWin: '#26343a' }), 'G');
    return o;
  };

  // ================= brew_w =================
  Art.SCENES.brew_w = function (s) {
    var o = brewBase(303);
    var vat = Art.SP.pipes([[124, 528], [124, 586]], '#3c4440', 14) + Art.SP.pipes([[220, 528], [220, 586]], '#3c4440', 14) +
      '<rect x="106" y="268" width="132" height="268" rx="14" fill="#9cc4bd" opacity=".3"/>' +
      '<path d="M 110 292 L 234 292 L 234 522 Q 234 532 222 532 L 122 532 Q 110 532 110 522 Z" fill="#4d857e" opacity=".58"/>' +
      '<ellipse cx="172" cy="292" rx="60" ry="9" fill="#7fc7bd" opacity=".6"/>' +
      '<circle cx="146" cy="360" r="4" fill="#d8f4ee" opacity=".5"/><circle cx="198" cy="402" r="3" fill="#d8f4ee" opacity=".5"/><circle cx="164" cy="322" r="3" fill="#d8f4ee" opacity=".5"/>' +
      '<rect x="106" y="268" width="132" height="268" rx="14" fill="none" stroke="#1d2825" stroke-width="3.5"/>' +
      '<rect x="100" y="298" width="144" height="10" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/><rect x="100" y="520" width="144" height="10" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>' +
      '<rect x="118" y="256" width="108" height="14" rx="3" fill="#4b3622" stroke="#19110a" stroke-width="3"/>';
    if (s.flags.pipetteUsed) vat += '<rect x="112" y="426" width="120" height="82" rx="4" fill="#120d08" stroke="#c99a4b" stroke-width="3"/><line x1="116" y1="502" x2="228" y2="502" stroke="#5d4329" stroke-width="4"/>';
    else vat += '<rect x="112" y="426" width="120" height="82" rx="4" fill="#4d6b64" stroke="#17221e" stroke-width="3"/><rect x="152" y="460" width="40" height="12" rx="3" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>';
    // 配液图：四色滴汇入一滴青液
    var chart = '<rect x="310" y="100" width="172" height="162" rx="4" fill="#e3d6b4" stroke="#2b2114" stroke-width="3"/>';
    SC4.forEach(function (c, i) { chart += '<g transform="translate(' + (336 + i * 40) + ',136) scale(.62)">' + Art.viconInner('drop', c) + '</g>'; });
    chart += '<path d="M 396 164 L 396 194 M 386 186 L 396 198 L 406 186" stroke="#3b2b18" stroke-width="4" fill="none"/><g transform="translate(396,228) scale(1.05)">' + Art.viconInner('drop', '#7fc7bd') + '</g>';
    var taps = Art.SP.table(292, 208, 430) + '<rect x="310" y="418" width="172" height="16" rx="3" fill="#7d8a85" stroke="#1b211f" stroke-width="2.5"/>';
    [336, 396, 456].forEach(function (x) { taps += '<path d="M ' + x + ' 420 L ' + x + ' 388 Q ' + x + ' 374 ' + (x + 14) + ' 378 L ' + (x + 14) + ' 388" fill="none" stroke="#c99a4b" stroke-width="7"/><line x1="' + (x - 10) + '" y1="382" x2="' + (x + 10) + '" y2="382" stroke="#8a6428" stroke-width="5" stroke-linecap="round"/>'; });
    var crates = Art.SP.barrel(850, 462, 76, 122) + Art.SP.barrel(932, 462, 68, 122) + Art.SP.crate(856, 372, 140, 88) + Art.SP.crate(878, 302, 100, 68);
    o += hs('brew_vat', vat, 'A');
    o += hs('brew_chart', chart, 'B');
    o += hs('brew_taps', taps, 'C');
    o += hs('brew_crate_f', crates, 'F');
    return o;
  };

  // ================= brew_e =================
  Art.SCENES.brew_e = function (s) {
    var o = brewBase(304);
    var apron = '<rect x="96" y="256" width="152" height="16" rx="3" fill="#5d422a" stroke="#1d140b" stroke-width="2.5"/>' +
      '<path d="M 132 272 L 148 306 L 196 306 L 212 272 M 148 306 L 120 538 L 224 538 L 196 306 Z" fill="#3b4d42" stroke="#141d17" stroke-width="3"/>' +
      '<rect x="148" y="360" width="48" height="40" fill="#2f3f35" stroke="#141d17" stroke-width="2"/>' +
      Art.SP.crate(104, 542, 136, 44);
    var press = '<rect x="568" y="292" width="18" height="294" fill="#2b3130" stroke="#101211" stroke-width="3"/><rect x="742" y="292" width="18" height="294" fill="#2b3130" stroke="#101211" stroke-width="3"/><rect x="560" y="284" width="208" height="16" fill="#3c4442" stroke="#111" stroke-width="3"/>';
    for (var i = 0; i < 6; i++) press += '<rect x="594" y="' + (316 + i * 38) + '" width="136" height="30" rx="3" fill="' + (i % 2 ? '#6d7a73' : '#4f5b55') + '" stroke="#141a17" stroke-width="2.5"/>';
    press += Art.SP.valve(738, 372, 22, '#b8a86a') + '<rect x="560" y="574" width="208" height="14" fill="#222725"/>';
    var jars = Art.SP.cabinet(842, 448, 154, 138, { rows: 2 }) +
      Art.SP.jar(874, 440, 42, 96, '#d8493a', '#c9624c') + Art.SP.jar(920, 440, 46, 118, '#e8c446', '#d8b456') + Art.SP.jar(966, 440, 38, 88, '#4db6c4', '#6fb7b2');
    o += hs('brew_apron', apron, 'A');
    o += hs('brew_win_e', Art.SP.window(396, { w: 170, top: 108, sill: 262, view: 'none', glass: '#87a89f' }), 'B');
    o += hs('brew_bench', pegRail(300, 192) + Art.SP.bench(292, 208, '#3f574c'), 'C');
    o += hs('brew_filter', press, 'D');
    o += hs('brew_jars_f', jars, 'F');
    return o;
  };

  // ================= herb_n =================
  Art.SCENES.herb_n = function (s) {
    var o = herbBase(s, 401);
    var on = s.flags.growLightOn;
    var lp = '<rect x="302" y="100" width="188" height="162" rx="6" fill="#263830" stroke="#121c16" stroke-width="3"/>';
    if (on) lp += '<ellipse cx="396" cy="180" rx="110" ry="90" fill="#7fc7bd" opacity=".2"/>';
    for (var i = 0; i < 4; i++) {
      var yy = 122 + i * 34;
      lp += '<rect x="320" y="' + yy + '" width="152" height="12" rx="6" fill="' + (on ? '#c9fff4' : '#3b4c46') + '" stroke="#111c18" stroke-width="2"/>';
      if (on) lp += '<rect x="320" y="' + (yy - 5) + '" width="152" height="22" rx="10" fill="#7fc7bd" opacity=".22"/>';
    }
    var pots = Art.SP.table(292, 208, 430) + Art.SP.plant(340, 414, 0.85, true) + Art.SP.plant(448, 418, 0.7, false);
    var mini = '';
    for (var k = 0; k < 5; k++) mini += '<rect x="' + (626 + k * 18) + '" y="322" width="12" height="16" rx="2" fill="' + (s.flags.pzDone_sp_seg ? '#c9fff4' : (k % 2 ? '#355148' : '#6b8c80')) + '" stroke="#101b16" stroke-width="1.5"/>';
    o += hs('door_herb_inc', G.door(172, { color: '#3f574c', roundWin: 'glow' }), 'A');
    o += hs('herb_lamp_row', lp, 'B');
    o += hs('herb_pots', pots, 'C');
    o += hs('pz_seg', G.stand(s, 'sp_seg', '#7fc7bd', mini), 'D');
    o += hs('herb_win', Art.SP.window(914, { w: 156, top: 100, sill: 248, view: 'sun', glass: '#b8d8cc' }), 'E');
    o += hs('herb_cab', Art.SP.cabinet(842, 330, 154, 256, { rows: 4, cols: 2 }), 'F');
    return o;
  };

  // ================= herb_s =================
  Art.SCENES.herb_s = function (s) {
    var o = herbBase(s, 402);
    var trellis = '<g stroke="#6b4f33" stroke-width="6"><line x1="108" y1="252" x2="108" y2="586"/><line x1="236" y1="252" x2="236" y2="586"/><line x1="104" y1="264" x2="240" y2="264"/><line x1="104" y1="340" x2="240" y2="340"/><line x1="104" y1="416" x2="240" y2="416"/></g>';
    for (var v = 0; v < 8; v++) trellis += '<ellipse cx="' + (124 + (v * 37) % 96) + '" cy="' + (278 + v * 18) + '" rx="16" ry="9" transform="rotate(' + ((v % 2 ? 1 : -1) * 30) + ' ' + (124 + (v * 37) % 96) + ' ' + (278 + v * 18) + ')" fill="#4c7d4f" stroke="#1c3320" stroke-width="2"/>';
    trellis += '<path d="M 152 536 L 196 536 L 202 578 L 146 578 Z" fill="#6d8a80" stroke="#1b2622" stroke-width="2.5"/><path d="M 196 544 L 218 530" stroke="#6d8a80" stroke-width="6"/>';
    var mist = Art.SP.pipes([[320, 120], [472, 120], [472, 254]], '#b8a86a', 10) + Art.SP.pipes([[320, 120], [320, 254]], '#b8a86a', 10) + Art.SP.valve(396, 176, 24, '#4d857e');
    [344, 396, 448].forEach(function (x) { mist += '<circle cx="' + x + '" cy="272" r="3" fill="#7fc7bd"/><circle cx="' + (x - 7) + '" cy="282" r="2.4" fill="#7fc7bd"/><circle cx="' + (x + 7) + '" cy="282" r="2.4" fill="#7fc7bd"/>'; });
    // 苗床与巨花
    var bed = Art.SP.table(292, 208, 430) +
      '<rect x="302" y="370" width="188" height="60" rx="4" fill="#6b4f33" stroke="#1d140b" stroke-width="3"/><rect x="306" y="366" width="180" height="12" rx="3" fill="#3a2919" stroke="#1d140b" stroke-width="2"/>';
    if (s.flags.flowerBloom) {
      bed += '<path d="M 396 368 C 392 352 400 342 396 332" stroke="#4d7a49" stroke-width="9" fill="none"/>' +
        '<ellipse cx="364" cy="360" rx="22" ry="8" transform="rotate(-22 364 360)" fill="#55885a" stroke="#1e3823" stroke-width="2"/><ellipse cx="428" cy="360" rx="22" ry="8" transform="rotate(22 428 360)" fill="#55885a" stroke="#1e3823" stroke-width="2"/>' +
        flowerHead(396, 326) +
        '<rect x="312" y="366" width="168" height="88" rx="5" fill="#171009" stroke="#7d5d3b" stroke-width="5"/><ellipse cx="360" cy="446" rx="26" ry="7" fill="#e8e2d0" opacity=".65"/><ellipse cx="434" cy="448" rx="24" ry="6" fill="#f5f0e2" opacity=".65"/>';
    } else if (s.flags.seedPlanted) {
      bed += '<path d="M 396 368 L 396 344 M 396 352 C 382 350 378 340 380 336 C 392 336 396 346 396 352 M 396 352 C 410 350 414 340 412 336 C 400 336 396 346 396 352" stroke="#5c9a5e" stroke-width="4" fill="none"/>';
    } else {
      bed += '<path d="M 320 376 L 470 376 M 324 382 L 466 382" stroke="#24190e" stroke-width="2"/><line x1="452" y1="368" x2="452" y2="344" stroke="#c9b894" stroke-width="4"/><rect x="440" y="336" width="24" height="14" fill="#e3d6b4" stroke="#3b2e1c" stroke-width="2"/>';
    }
    var tank = '<rect x="592" y="522" width="18" height="64" fill="#2b3530"/><rect x="714" y="522" width="18" height="64" fill="#2b3530"/>' +
      '<rect x="574" y="304" width="176" height="222" rx="14" fill="url(#ironG)" stroke="#111715" stroke-width="3.5"/><rect x="622" y="322" width="80" height="160" rx="8" fill="#9cc4bd" opacity=".35"/><rect x="626" y="366" width="72" height="114" rx="5" fill="#7fc7bd" opacity=".55"/>' +
      Art.SP.pipes([[574, 470], [548, 470], [548, 580]], '#b8a86a', 10);
    o += hs('herb_vine', trellis, 'A');
    o += hs('herb_mist', mist, 'B');
    o += hs('herb_bed', bed, 'C');
    o += hs('herb_tank', tank, 'D');
    o += hs('door_herb_study', G.door(1120, { color: '#4a3624', roundWin: '#26343a' }), 'G');
    return o;
  };

  // ================= herb_w =================
  Art.SCENES.herb_w = function (s) {
    var o = herbBase(s, 403);
    var ferns = Art.SP.cabinet(296, 460, 200, 126) + Art.SP.plant(332, 450, 0.85, true) + Art.SP.plant(396, 452, 1.0, true) + Art.SP.plant(458, 450, 0.8, true);
    var jars = Art.SP.cabinet(842, 448, 154, 138, { rows: 2 }) +
      Art.SP.jar(874, 440, 42, 96, '#c9a86a', '#d8c49a') + Art.SP.jar(920, 440, 46, 118, '#7d5a3c', '#b8d8cc') + Art.SP.jar(966, 440, 38, 88, '#9ab87d', '#7fc7bd');
    var clue = Art.brassPlate(662, 104, 232, 120, '', 14) + '<g transform="translate(592,164)">' + Art.viconInner('sun', '#d89b2e') + '</g>' +
      '<path d="M 632 164 L 680 164 M 670 154 L 682 164 L 670 174" stroke="#3b2a12" stroke-width="5" fill="none" stroke-linecap="round"/>' + flowerHead(728, 164);
    o += hs('herb_cab_a', Art.SP.cabinet(88, 270, 168, 316, { rows: 4 }), 'A');
    o += hs('herb_frame', Art.SP.picture(396, 182, 158, 124, 'egg', '#b8a46a') + (s.flags.got_p2 ? '' : '<polygon points="456,240 478,240 474,258 460,254" fill="#e8dcbc" stroke="#2b2114" stroke-width="1.8"/>'), 'B');
    o += hs('herb_ferns', ferns, 'C');
    o += hs('herb_jars', jars, 'F');
    o += hs('herb_grow_clue', clue, 'H');
    return o;
  };

  // ================= herb_e =================
  Art.SCENES.herb_e = function (s) {
    var o = herbBase(s, 404);
    var tree = '<rect x="112" y="534" width="120" height="52" fill="#5d432b" stroke="#1b120a" stroke-width="3"/>' +
      '<path d="M 166 534 L 166 390 M 166 440 L 132 402 M 170 420 L 210 382" stroke="#4b3521" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<g fill="#3f6b45" stroke="#182d1d" stroke-width="2.5"><ellipse cx="172" cy="318" rx="64" ry="46"/><ellipse cx="124" cy="358" rx="44" ry="34"/><ellipse cx="222" cy="352" rx="44" ry="36"/><ellipse cx="170" cy="368" rx="58" ry="38" fill="#4f8056"/></g>' +
      Art.SP.plant(172, 524, 0.9, true);
    var tools = Art.SP.table(292, 208, 430) +
      '<line x1="318" y1="584" x2="352" y2="318" stroke="#8a6a42" stroke-width="7" stroke-linecap="round"/><path d="M 304 584 L 334 584 L 340 548 L 310 548 Z" fill="#6d7872" stroke="#1b211e" stroke-width="2.5"/>' +
      '<line x1="474" y1="584" x2="448" y2="326" stroke="#8a6a42" stroke-width="6"/><rect x="430" y="320" width="40" height="10" fill="#6d7872" stroke="#1b211e" stroke-width="2"/>' +
      '<path d="M 376 430 L 418 430 L 424 424 L 424 430 L 428 430 L 426 428" fill="#7d9a8e"/><ellipse cx="396" cy="418" rx="22" ry="14" fill="#7d9a8e" stroke="#1d2a24" stroke-width="2.5"/>';
    var hive = Art.SP.table(560, 204, 500) +
      '<rect x="580" y="446" width="164" height="52" fill="#c49b5c" stroke="#2b1e10" stroke-width="3"/><rect x="584" y="394" width="156" height="50" fill="#b88d4e" stroke="#2b1e10" stroke-width="3"/><rect x="590" y="344" width="144" height="48" fill="#c49b5c" stroke="#2b1e10" stroke-width="3"/>' +
      '<path d="M 584 344 L 740 344 L 728 326 L 596 326 Z" fill="#6b4f33" stroke="#1d140b" stroke-width="3"/><rect x="640" y="480" width="44" height="12" rx="4" fill="#1d140b"/>' +
      '<circle cx="610" cy="310" r="3.5" fill="#e8c446" stroke="#1a120a" stroke-width="1.5"/><circle cx="716" cy="306" r="3.5" fill="#e8c446" stroke="#1a120a" stroke-width="1.5"/>';
    var bench = Art.SP.bench(838, 160, '#3f574c') + '<ellipse cx="918" cy="366" rx="44" ry="12" fill="#d6bd7a" stroke="#3b2d14" stroke-width="2.5"/><path d="M 890 364 C 890 340 946 340 946 364 Z" fill="#c9ad67" stroke="#3b2d14" stroke-width="2.5"/>';
    o += hs('herb_pot_a', tree, 'A');
    o += hs('herb_tools_c', tools, 'C');
    o += hs('herb_hive', hive, 'D');
    o += hs('herb_bench_f', bench, 'F');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
