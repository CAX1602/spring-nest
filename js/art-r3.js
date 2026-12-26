/* 《白巢》场景美术 R3：study 标本书房 与 vault 心室（各 4 视角） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, S = G.S;

  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }
  function studyBase(seed) {
    var o = G.roomBase({ seed: seed, wall1: '#c4bca4', wall2: '#a59c84', wain: '#3a4a3e', pipeCol: '#7d6a45' }) + Art.SP.rug(640, 622, 195, 21, '#53382a');
    o += Art.SP.pipes([[275, 76], [275, 578]], '#6d5b3a', 8) + Art.SP.pipes([[1022, 76], [1022, 578]], '#6d5b3a', 8);
    return o;
  }
  function vaultBase(seed) {
    var o = G.roomBase({ seed: seed, stone: true, wall1: '#9ea69b', wall2: '#7f887d', mortar: '#4e574f', pipeCol: '#7d6f48' });
    o += '<rect x="0" y="504" width="1280" height="74" fill="#3d4a42" opacity=".55"/><rect x="0" y="500" width="1280" height="8" fill="#252e28" stroke="#111612" stroke-width="2"/>';
    o += '<ellipse cx="640" cy="624" rx="250" ry="26" fill="none" stroke="#c9b06a" stroke-width="2" opacity=".35"/><ellipse cx="640" cy="624" rx="190" ry="18" fill="none" stroke="#c9b06a" stroke-width="1.5" opacity=".28"/>';
    return o;
  }
  function bookStack(x, y, n) {
    var o = '', cols = ['#6e2c22', '#3f5b4c', '#3c4d63', '#7d5a2c'];
    for (var i = 0; i < n; i++) o += '<rect x="' + (x + (i % 2) * 5) + '" y="' + (y - 20 - i * 19) + '" width="86" height="18" rx="2" fill="' + cols[i % 4] + '" stroke="#17100a" stroke-width="2"/><line x1="' + (x + 8) + '" y1="' + (y - 11 - i * 19) + '" x2="' + (x + 78) + '" y2="' + (y - 11 - i * 19) + '" stroke="#d8caa6" stroke-width="2" opacity=".5"/>';
    return o;
  }
  function runePlaque() { return Art.brassPlate(662, 100, 236, 128, '', 14); }

  // ================= study_n =================
  Art.SCENES.study_n = function (s) {
    var o = studyBase(501);
    var shelf = Art.SP.shelf(296, 102, 200, '', 81) + bookStack(330, 272, 3) + bookStack(428, 272, 2) + '<rect x="316" y="272" width="200" height="8" fill="#5a412b" stroke="#1b130b" stroke-width="2"/>';
    var board = '<rect x="314" y="310" width="164" height="70" rx="3" fill="#3d2e20" stroke="#17100a" stroke-width="2.5"/>' + G.feather(344, 345, 0.9, '#e8e0cc', -14) + G.feather(396, 345, 1.05, '#c9bea2', 0) + G.feather(448, 345, 0.9, '#e8e0cc', 14);
    var desk = board + Art.SP.table(292, 208, 430) +
      '<polygon points="346,430 382,414 396,420 410,414 446,430" fill="#efe4c4" stroke="#2b2114" stroke-width="2"/><rect x="454" y="408" width="18" height="22" rx="3" fill="#1d1b18" stroke="#0e0d0b" stroke-width="2"/>' + G.feather(466, 396, 0.55, '#f2eee0', 24);
    var mini = '<polygon points="662,318 678,330 662,341 646,330" fill="#f2ecdc" stroke="#1a1209" stroke-width="2"/><line x1="662" y1="318" x2="662" y2="341" stroke="#7d6b4a" stroke-width="1.6"/>';
    o += hs('door_study_brew', G.door(172, { color: '#4a3624', roundWin: 'glow' }), 'A');
    o += hs('study_shelf_b', shelf, 'B');
    o += hs('study_desk_c', desk, 'C');
    o += hs('pz_fold', G.stand(s, 'sp_fold', '#b8a86a', mini), 'D');
    o += hs('study_win', Art.SP.window(914, { w: 156, top: 100, sill: 248, view: 'moon', glass: '#4c666e', curtain: '#4b3622' }), 'E');
    o += hs('study_bookcase', Art.SP.shelf(842, 306, 154, 'tall', 85) + '<rect x="842" y="536" width="154" height="50" fill="#4b3622" stroke="#1b130b" stroke-width="3"/>', 'F');
    return o;
  };

  // ================= study_e =================
  Art.SCENES.study_e = function (s) {
    var o = studyBase(502);
    var grind = Art.SP.table(292, 208, 430) +
      '<path d="M 356 430 L 366 372 L 396 352 L 426 372 L 436 430" fill="none" stroke="#2d3432" stroke-width="10" stroke-linejoin="round"/>' +
      '<circle cx="396" cy="352" r="52" fill="#8d8b80" stroke="#23221e" stroke-width="3.5"/><circle cx="396" cy="352" r="38" fill="none" stroke="#6b6960" stroke-width="2"/><circle cx="396" cy="352" r="24" fill="none" stroke="#76746b" stroke-width="1.5"/>' +
      (s.flags.lensUnlocked ? '<circle cx="396" cy="352" r="44" fill="none" stroke="#e6a23a" stroke-width="3" opacity=".55"/>' : '') +
      '<circle cx="396" cy="352" r="13" fill="url(#brassG)" stroke="#1d140a" stroke-width="3"/><circle cx="396" cy="352" r="4" fill="#1d140a"/>' +
      '<line x1="396" y1="364" x2="396" y2="572" stroke="#4a5350" stroke-width="5"/><rect x="366" y="568" width="60" height="10" rx="3" fill="#5d432b" stroke="#1b120a" stroke-width="2"/>' +
      (s.flags.lensUnlocked ? '<circle cx="432" cy="330" r="20" fill="#e6a23a" opacity=".22"/>' : '');
    var dcase = Art.SP.cabinet(556, 458, 212, 128) +
      '<rect x="572" y="306" width="180" height="148" rx="4" fill="url(#glassG)" stroke="#3b2e1c" stroke-width="3.5"/>' +
      '<polygon points="602,396 634,366 654,388 632,396" fill="#f2ecdc" stroke="#2b2418" stroke-width="2"/><polygon points="660,404 694,372 718,396 688,404" fill="#e6dec6" stroke="#2b2418" stroke-width="2"/><polygon points="624,340 652,318 674,338" fill="#f6f2e6" stroke="#2b2418" stroke-width="2"/>' +
      '<line x1="662" y1="308" x2="662" y2="452" stroke="#5d4a2e" stroke-width="3" opacity=".5"/>';
    var vOpen = s.flags.vaultDoorOpen;
    var vdoor = G.door(1120, { color: '#3a443e', lamp: vOpen ? 'green' : 'red', lampY: 246 });
    if (!vOpen) {
      vdoor += '<g transform="rotate(-10 1120 410)"><rect x="1040" y="398" width="160" height="20" fill="#2c3230" stroke="#0e1110" stroke-width="3"/>' +
        '<rect x="1036" y="432" width="168" height="14" fill="#4a5250" stroke="#0e1110" stroke-width="2.5"/></g>' +
        '<path d="M 1106 416 L 1106 404 A 14 14 0 0 1 1134 404 L 1134 416" fill="none" stroke="#c99a4b" stroke-width="7"/><rect x="1100" y="414" width="40" height="38" rx="4" fill="url(#brassG)" stroke="#1d140a" stroke-width="3"/><circle cx="1120" cy="430" r="4" fill="#1d140a"/>';
    } else {
      vdoor += '<polygon points="1036,240 1072,254 1072,588 1036,588" fill="#101b17" opacity=".85"/><polygon points="1072,254 1096,264 1096,588 1072,588" fill="#7fc7bd" opacity=".18"/>';
    }
    o += hs('study_cab_a', Art.SP.cabinet(88, 300, 168, 286, { rows: 4 }), 'A');
    o += hs('study_skull', Art.SP.picture(396, 180, 152, 122, 'skull'), 'B');
    o += hs('study_grind', grind, 'C');
    o += hs('study_case_d', dcase, 'D');
    o += hs('door_study_vault', vdoor, 'G');
    return o;
  };

  // ================= study_s =================
  Art.SCENES.study_s = function (s) {
    var o = studyBase(503);
    var stool = '<rect x="102" y="270" width="140" height="14" fill="#5d432b" stroke="#1b120a" stroke-width="2.5"/><path d="M 136 284 L 126 368 L 210 368 L 200 284 Z" fill="#8c7852" stroke="#2b2114" stroke-width="2.5"/><circle cx="168" cy="326" r="8" fill="none" stroke="#4b3c28" stroke-width="3"/>' +
      '<line x1="126" y1="506" x2="114" y2="586" stroke="#4b3521" stroke-width="8"/><line x1="166" y1="506" x2="166" y2="586" stroke="#4b3521" stroke-width="8"/><line x1="206" y1="506" x2="218" y2="586" stroke="#4b3521" stroke-width="8"/>' +
      '<ellipse cx="166" cy="500" rx="58" ry="13" fill="#6b4f33" stroke="#1d140b" stroke-width="3"/>' + bookStack(186, 586, 3);
    var tab = Art.SP.table(292, 208, 430) + Art.SP.candles(396, 430, 3, true, 0.85) + '<polygon points="314,430 336,416 354,420 372,416 386,430" fill="#e8dcbc" stroke="#2b2114" stroke-width="2"/>';
    var globe = '<path d="M 662 444 L 662 580 M 662 560 L 618 586 M 662 560 L 706 586" stroke="#4b3521" stroke-width="10" stroke-linecap="round"/>' +
      '<circle cx="662" cy="372" r="78" fill="none" stroke="url(#brassG)" stroke-width="8"/><circle cx="662" cy="372" r="62" fill="#4d7872" stroke="#1d2e2a" stroke-width="3"/>' +
      '<path d="M 622 336 Q 648 322 664 346 T 700 362 Q 688 396 656 390 T 622 336" fill="#c8b98e" opacity=".85"/><ellipse cx="662" cy="410" rx="32" ry="14" fill="#2f514c"/>';
    o += hs('study_stool', stool, 'A');
    o += hs('study_table_s', tab, 'C');
    o += hs('study_globe', globe, 'D');
    o += hs('study_shelf_f', Art.SP.shelf(842, 306, 154, 'tall', 92) + '<rect x="842" y="536" width="154" height="50" fill="#4b3622" stroke="#1b130b" stroke-width="3"/>', 'F');
    o += hs('door_study_herb', G.door(1120, { color: '#3f574c', roundWin: 'glow' }), 'G');
    return o;
  };

  // ================= study_w =================
  Art.SCENES.study_w = function (s) {
    var o = studyBase(504);
    var nook = Art.SP.lamp(396, 348, true) + Art.SP.table(292, 208, 430) + bookStack(314, 430, 3) + '<rect x="388" y="416" width="58" height="14" transform="skewX(-18)" fill="#efe4c4" stroke="#2b2114" stroke-width="2"/>' + G.feather(460, 404, 0.55, '#e8e0cc', 20);
    var box = Art.SP.cabinet(842, 330, 154, 256, { rows: 2, openRow: s.flags.sl_sbox_open ? 0 : -1, col: '#4a3b2c' });
    if (!s.flags.sl_sbox_open) {
      [878, 920, 962].forEach(function (x, i) { box += '<circle cx="' + x + '" cy="388" r="14" fill="url(#brassG)" stroke="#1d140a" stroke-width="2.5"/><line x1="' + x + '" y1="388" x2="' + (x + (i - 1) * 8) + '" y2="378" stroke="#2b1e0e" stroke-width="3" stroke-linecap="round"/>'; });
    } else if (!s.flags.got_p3) {
      box += '<rect x="880" y="386" width="78" height="50" rx="2" fill="#e8dcbc" stroke="#2b2114" stroke-width="2"/><path d="M 890 398 L 948 398 M 890 410 L 940 410 M 890 422 L 932 422" stroke="#6b5535" stroke-width="2"/>';
    }
    var clue = runePlaque();
    if (s.lensOn) {
      clue += '<ellipse cx="662" cy="164" rx="112" ry="56" fill="#ffcf5c" opacity=".24"/>' +
        G.sym('moon', 588, 164, 1.05, true) + G.sym('wave', 662, 164, 1.05, true) + G.sym('sun', 736, 164, 1.05, true) +
        '<polygon points="624,158 634,164 624,170" fill="#5d3b12"/><polygon points="696,158 706,164 696,170" fill="#5d3b12"/>';
    } else {
      clue += '<circle cx="588" cy="164" r="16" fill="#7d6b42" opacity=".16"/><circle cx="662" cy="164" r="16" fill="#7d6b42" opacity=".14"/><circle cx="736" cy="164" r="16" fill="#7d6b42" opacity=".16"/>';
    }
    o += hs('study_frame_w', Art.SP.picture(396, 180, 158, 122, 'spiral'), 'B');
    o += hs('study_nook', nook, 'C');
    o += hs('study_sbox', box, 'F');
    o += hs('study_clue_s1', clue, 'H');
    return o + G.lensCorners(s);
  };

  // ================= vault_n =================
  Art.SCENES.vault_n = function (s) {
    var o = vaultBase(601);
    var p417 = Art.brassPlate(396, 106, 196, 156, '', 16) + Art.txt(396, 196, '417', 54, '#23180a', 'font-weight="bold" font-family="Georgia,serif" letter-spacing="5"') +
      '<g fill="#3b2810"><circle cx="330" cy="232" r="3.4"/><circle cx="338" cy="232" r="3.4"/><circle cx="330" cy="241" r="3.4"/><circle cx="338" cy="241" r="3.4"/>' +
      '<circle cx="396" cy="236" r="4.2"/>' +
      '<circle cx="444" cy="232" r="3.1"/><circle cx="451" cy="232" r="3.1"/><circle cx="458" cy="232" r="3.1"/><circle cx="465" cy="232" r="3.1"/><circle cx="447" cy="241" r="3.1"/><circle cx="454" cy="241" r="3.1"/><circle cx="461" cy="241" r="3.1"/></g>';
    var tab = Art.SP.table(292, 208, 430, { col: '#5d645c', topCol: '#b5bdb2' }) +
      '<polygon points="336,430 456,430 448,522 344,522" fill="#e6dfc8" stroke="#4b4436" stroke-width="2"/><path d="M 366 446 L 426 446" stroke="#8c7d5d" stroke-width="2"/>' +
      Art.SP.candles(366, 430, 2, true, 0.7) + G.feather(436, 420, 0.8, '#f6f2e4', 48);
    var mini = '<circle cx="630" cy="330" r="7" fill="#eef4f2"/><line x1="642" y1="330" x2="656" y2="330" stroke="#b8a86a" stroke-width="2.5"/><polygon points="668,321 677,338 659,338" fill="#e8c96a"/><line x1="680" y1="330" x2="696" y2="330" stroke="#b8a86a" stroke-width="2.5"/><circle cx="708" cy="330" r="6" fill="none" stroke="#7fc7bd" stroke-width="2.5"/>';
    var lamp = '<path d="M 846 254 L 846 144 Q 846 96 914 96 Q 982 96 982 144 L 982 254" fill="none" stroke="#b8a86a" stroke-width="6" opacity=".7"/>' + Art.SP.lamp(914, 184, true);
    var urn = Art.SP.cabinet(842, 470, 154, 116) +
      '<path d="M 882 466 C 858 430 864 380 890 364 L 888 344 L 950 344 L 948 364 C 974 380 980 430 956 466 Z" fill="#9ea69b" stroke="#2b312b" stroke-width="3"/>' +
      '<path d="M 890 374 C 866 368 856 394 872 412 M 948 374 C 972 368 982 394 966 412" fill="none" stroke="#7f887d" stroke-width="7"/><rect x="880" y="334" width="78" height="12" rx="3" fill="#b5bdb2" stroke="#2b312b" stroke-width="2.5"/>';
    o += hs('door_vault_study', G.door(172, { color: '#3a443e', roundWin: '#26343a' }), 'A');
    o += hs('vault_plate417', p417, 'B');
    o += hs('vault_offering_table', tab, 'C');
    o += hs('pz_eq', G.stand(s, 'sp_eq', '#eef4f2', mini), 'D');
    o += hs('vault_lamp_e', lamp, 'E');
    o += hs('vault_urn', urn, 'F');
    return o;
  };

  // ================= vault_s =================
  Art.SCENES.vault_s = function (s) {
    var o = vaultBase(602);
    var mural = '<rect x="302" y="98" width="188" height="166" rx="4" fill="#2f423b" stroke="#b8a86a" stroke-width="5"/><rect x="314" y="110" width="164" height="142" fill="none" stroke="#c99a4b" stroke-width="1.5" opacity=".5"/>' +
      '<g fill="#f0ece0" stroke="#1d2823" stroke-width="2.5"><path d="M 396 166 C 362 134 334 130 324 142 C 340 162 364 180 386 188 Z"/><path d="M 396 166 C 430 134 458 130 468 142 C 452 162 428 180 406 188 Z"/><ellipse cx="396" cy="182" rx="18" ry="28"/><circle cx="404" cy="158" r="12"/><polygon points="414,154 430,160 414,165" fill="#c9a24e"/><polygon points="384,204 378,232 396,220 414,232 408,204"/></g>';
    // 白巢卵座
    var nest = Art.SP.pillar(344, 430, 104, 588, '#b5bdb2') +
      '<line x1="350" y1="304" x2="350" y2="352" stroke="#c9b894" stroke-width="1.6"/><line x1="442" y1="304" x2="442" y2="352" stroke="#c9b894" stroke-width="1.6"/>' +
      G.feather(350, 360, 0.72, '#efe9d8', -8) + G.feather(442, 360, 0.72, '#efe9d8', 8) +
      '<ellipse cx="396" cy="422" rx="68" ry="22" fill="#d8cfb4" stroke="#3b3122" stroke-width="3"/><ellipse cx="396" cy="417" rx="52" ry="12" fill="#6b5d44"/>' +
      '<path d="M 334 424 Q 396 444 458 424 M 342 432 Q 396 450 450 432" stroke="#9c8d6c" stroke-width="2.5" fill="none"/>';
    if (s.flags.corePlaced) nest += '<circle cx="396" cy="398" r="56" fill="url(#lampGlow)"/>' + Art.cubeSVG(396, 398, 38, '#eef4f2', true);
    if (s.flags.sealPlaced) nest += '<path d="M 366 420 L 386 438 M 426 420 L 406 438" stroke="#a83222" stroke-width="6"/><circle cx="396" cy="436" r="14" fill="#b83c28" stroke="#3b120b" stroke-width="2.5"/><path d="M 396 428 C 402 433 402 441 396 445 C 390 441 390 433 396 428 Z" fill="#f4ead2"/>';
    // 四相之门
    var openG = s.flags.gateKeyUsed;
    var gate = Art.SP.archDoor(662, { w: 148, h: 304, stone: '#d8d4c4', inner: openG ? '#d9f2ea' : '#182622', glow: '#eef4f2', keyhole: false });
    if (openG) {
      gate += '<ellipse cx="662" cy="448" rx="76" ry="136" fill="#eef4f2" opacity=".5"/><polygon points="600,586 724,586 784,616 540,616" fill="#eef4f2" opacity=".24"/>';
    } else {
      gate += '<rect x="584" y="418" width="156" height="24" rx="3" fill="#2d3532" stroke="#0f1412" stroke-width="3"/><rect x="642" y="432" width="40" height="40" rx="5" fill="url(#brassG)" stroke="#1d140a" stroke-width="3"/><circle cx="662" cy="448" r="5" fill="#1d140a"/>';
    }
    gate += Art.cubeSVG(662, openG ? 408 : 426, 42, '#eef4f2', openG);
    // 秘印祭台
    var alt = '<polygon points="842,312 919,284 996,312" fill="#c5ccc0" stroke="#232a24" stroke-width="3"/><rect x="848" y="310" width="142" height="278" fill="#b5bdb2" stroke="#232a24" stroke-width="3.5"/><rect x="860" y="324" width="118" height="240" fill="none" stroke="#7d867c" stroke-width="2"/>' + Art.brassPlate(919, 524, 98, 22, '', 12);
    if (s.flags.secretPlaced) {
      alt += '<circle cx="919" cy="418" r="66" fill="url(#lampGlow)"/>' + G.feather(919, 416, 2.1, '#ffffff', 0) + '<circle cx="919" cy="416" r="52" fill="none" stroke="#f0cf7c" stroke-width="2" stroke-dasharray="5 4"/>';
    } else {
      alt += '<g transform="translate(919,416) scale(2.0)"><path d="M 0 -22 C 12 -14 12 8 0 22 C -12 8 -12 -14 0 -22 Z" fill="#4a524b" stroke="#262c28" stroke-width="3"/><line x1="0" y1="-19" x2="0" y2="28" stroke="#2b312c" stroke-width="2"/></g>';
    }
    o += hs('vault_mural', mural, 'B');
    o += hs('vault_nest', nest, 'C');
    o += hs('vault_gate', gate, 'D');
    o += hs('vault_altar', alt, 'F');
    return o;
  };

  // ================= vault_w =================
  Art.SCENES.vault_w = function (s) {
    var o = vaultBase(603);
    var stele = '<rect x="104" y="262" width="136" height="324" fill="#aeb6ab" stroke="#262d27" stroke-width="3.5"/><rect x="116" y="278" width="112" height="292" fill="none" stroke="#7a847a" stroke-width="2"/>' +
      '<ellipse cx="172" cy="326" rx="22" ry="28" fill="none" stroke="#5d675e" stroke-width="3"/><path d="M 132 380 L 212 380 M 132 402 L 206 402 M 132 424 L 212 424 M 132 446 L 196 446 M 132 492 L 210 492 M 132 514 L 202 514" stroke="#5d675e" stroke-width="3" opacity=".6"/>';
    var lit = s.flags.candlesLit;
    var cand = Art.SP.table(292, 208, 430, { topCol: '#7d6b45' }) +
      '<path d="M 396 430 L 396 382 M 396 402 C 366 402 348 392 348 378 M 396 402 C 426 402 444 392 444 378" fill="none" stroke="#c99a4b" stroke-width="7" stroke-linecap="round"/><ellipse cx="396" cy="430" rx="30" ry="7" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>';
    [348, 396, 444].forEach(function (x, i) {
      var h = i === 1 ? 52 : 40;
      cand += '<rect x="' + (x - 8) + '" y="' + (378 - h) + '" width="16" height="' + h + '" rx="2" fill="#f2ead2" stroke="#3b2f1d" stroke-width="2"/><line x1="' + x + '" y1="' + (378 - h) + '" x2="' + x + '" y2="' + (370 - h) + '" stroke="#1d140a" stroke-width="2.5"/>';
      if (lit) {
        cand += '<circle cx="' + x + '" cy="' + (352 - h) + '" r="34" fill="url(#lampGlow)"/><path d="M ' + x + ' ' + (348 - h) + ' C ' + (x + 8) + ' ' + (360 - h) + ' ' + (x + 6) + ' ' + (370 - h) + ' ' + x + ' ' + (370 - h) + ' C ' + (x - 7) + ' ' + (370 - h) + ' ' + (x - 7) + ' ' + (360 - h) + ' ' + x + ' ' + (348 - h) + ' Z" fill="#ffcf5c" stroke="#d86a1e" stroke-width="1.5"/>';
      }
    });
    var box = Art.SP.cabinet(842, 330, 154, 256, { rows: 2, openRow: s.flags.sl_vault_open ? 0 : -1, col: '#3f4c44' });
    if (!s.flags.sl_vault_open) {
      [878, 920, 962].forEach(function (x) { box += '<circle cx="' + x + '" cy="388" r="14" fill="url(#brassG)" stroke="#1d140a" stroke-width="2.5"/><circle cx="' + x + '" cy="388" r="5" fill="#2b1e0e"/>'; });
    } else {
      box += Art.brassPlate(919, 372, 104, 46, '', 12) + '<path d="M 880 386 L 958 386 M 884 398 L 952 398" stroke="#3b2810" stroke-width="3"/>';
    }
    var clue = runePlaque();
    if (lit) {
      clue += '<ellipse cx="662" cy="164" rx="112" ry="56" fill="#ffb84d" opacity=".22"/>' +
        G.sym('tri', 588, 164, 1.0, true) + G.sym('sun', 662, 164, 1.0, true) + G.sym('wave', 736, 164, 1.0, true) +
        '<polygon points="624,158 634,164 624,170" fill="#5d3b12"/><polygon points="696,158 706,164 696,170" fill="#5d3b12"/>';
    } else {
      clue += '<g fill="#3b352c" opacity=".3"><ellipse cx="588" cy="164" rx="26" ry="20"/><ellipse cx="662" cy="164" rx="24" ry="22"/><ellipse cx="736" cy="164" rx="28" ry="18"/></g>';
    }
    o += hs('vault_stele_a', stele, 'A');
    o += hs('vault_candles', cand, 'C');
    o += hs('vault_sbox', box, 'F');
    o += hs('vault_s2_clue', clue, 'H');
    return o;
  };

  // ================= vault_e =================
  Art.SCENES.vault_e = function (s) {
    var o = vaultBase(604);
    var egg = '<path d="M 122 490 L 106 586 M 222 490 L 238 586 M 106 534 L 238 534" stroke="#4b3521" stroke-width="11" stroke-linecap="round"/>' +
      '<ellipse cx="172" cy="402" rx="62" ry="88" fill="#f2eee0" stroke="#2b2418" stroke-width="3.5"/><ellipse cx="152" cy="368" rx="18" ry="34" fill="#fff" opacity=".4"/>' +
      '<path d="M 112 404 L 132 388 L 148 410 L 168 386 L 188 408 L 206 390 L 232 402" fill="none" stroke="#8a4b32" stroke-width="3.5"/>' +
      '<path d="M 168 386 L 176 356 M 188 408 L 182 438" stroke="#8a4b32" stroke-width="2.5"/>';
    var book = Art.SP.shelf(296, 112, 200, '', 95) + '<rect x="338" y="232" width="116" height="34" rx="2" fill="#e8dcbc" stroke="#2b2114" stroke-width="2.5"/>' +
      (s.flags.got_p5 ? '' : '<g transform="translate(396,249) scale(.45)">' + Art.viconInner('check', '#8a6d2f') + '</g><polygon points="452,264 472,264 470,280 456,276" fill="#efe4c4" stroke="#2b2114" stroke-width="1.6"/>') +
      '<rect x="326" y="268" width="140" height="8" fill="#5a412b" stroke="#1b130b" stroke-width="2"/>';
    var eye = Art.SP.picture(914, 174, 152, 122, 'eye', '#8f8a7a');
    if (s.lensOn) {
      eye += '<circle cx="914" cy="172" r="68" fill="url(#lensGlow)"/>';
      for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; eye += '<circle cx="' + (914 + Math.cos(a) * 56).toFixed(1) + '" cy="' + (172 + Math.sin(a) * 48).toFixed(1) + '" r="3.2" fill="#f0cf7c"/>'; }
      if (!s.flags.secretTaken) eye += G.feather(914, 170, 1.85, '#ffffff', -10);
      else eye += '<ellipse cx="914" cy="170" rx="22" ry="40" fill="none" stroke="#f0cf7c" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>';
    }
    var jars = Art.SP.cabinet(842, 448, 154, 138, { rows: 2 }) +
      Art.SP.jar(874, 440, 42, 96, '#e8dcc4', '#7fc7bd') + Art.SP.jar(920, 440, 48, 122, '#f5d878', '#b8d8cc') + Art.SP.jar(966, 440, 38, 88, '#f0ead8', '#6fb7b2') + G.feather(920, 392, 0.8, '#d89b2e', 8);
    o += hs('vault_egg_a', egg, 'A');
    o += hs('vault_book', book, 'B');
    o += hs('vault_cab_c', Art.SP.cabinet(296, 330, 200, 254, { rows: 3, col: '#4b4f48' }), 'C');
    o += hs('vault_sigil', eye, 'E');
    o += hs('vault_jar_f', jars, 'F');
    return o + G.lensCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
