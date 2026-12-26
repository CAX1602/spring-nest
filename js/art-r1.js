/* 《白巢》场景美术 R1：hall 白鸦门廊 与 incub 孵卵室（各 4 视角） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, S = G.S;

  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }
  function gaps(seed) {
    var o = Art.SP.rug(640, 622, 200, 21, '#365046');
    [275, 520, 802, 1022].forEach(function (x, i) {
      o += Art.SP.pipes([[x, 74], [x, 146]], i % 2 ? '#6f7f74' : '#8a7a52', 8);
      o += Art.SP.valve(x, 112, 9, i % 2 ? '#9a4b32' : '#4f7c72') + '<circle cx="' + x + '" cy="146" r="6" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>';
    });
    return o;
  }
  function base(seed) { return G.roomBase({ seed: seed }) + gaps(seed); }

  function crowSVG(cut) {
    var o = '<line x1="604" y1="368" x2="720" y2="368" stroke="#c99a4b" stroke-width="6" stroke-linecap="round"/><rect x="650" y="366" width="24" height="14" fill="#4b3521" stroke="#1b120a" stroke-width="2"/>';
    o += '<path d="M 622 336 L 588 350 L 596 326 L 626 318 Z" fill="#1c1d1b" stroke="#0d0d0b" stroke-width="2.5"/>';
    o += '<ellipse cx="656" cy="330" rx="42" ry="25" fill="#262825" stroke="#0d0d0b" stroke-width="3"/>';
    o += '<path d="M 630 320 C 648 310 674 318 680 340 C 662 348 640 344 630 334 Z" fill="#191a18" stroke="#0c0c0a" stroke-width="2"/>';
    o += '<ellipse cx="680" cy="334" rx="17" ry="14" fill="' + (cut ? '#77746b' : '#f3efe2') + '" stroke="#1b1a15" stroke-width="2"/>';
    if (cut) o += '<path d="M 668 328 L 674 331 M 678 336 L 684 338 M 672 340 L 678 342" stroke="#3b382f" stroke-width="2"/>';
    o += '<circle cx="694" cy="306" r="16" fill="#222422" stroke="#0d0d0b" stroke-width="3"/><polygon points="708,301 726,308 707,312" fill="#b8a26a" stroke="#1b150b" stroke-width="2"/><circle cx="698" cy="302" r="3" fill="#e8d48a"/>';
    return o;
  }

  // ================= hall_n =================
  Art.SCENES.hall_n = function (s) {
    var o = base(101);
    var crest = Art.brassPlate(662, 108, 228, 118, '', 16) +
      '<ellipse cx="662" cy="166" rx="24" ry="30" fill="#efe8d2" stroke="#2b1e0e" stroke-width="3"/><path d="M 640 164 L 652 158 L 660 168 L 670 157 L 684 163" stroke="#7d5a28" stroke-width="2.5" fill="none"/>' +
      G.feather(612, 166, 1.15, '#e8dec2', -28) + G.feather(712, 166, 1.15, '#e8dec2', 28);
    var gearsMini = '';
    [632, 662, 692].forEach(function (x, i) { gearsMini += '<circle cx="' + x + '" cy="330" r="9" fill="none" stroke="#e8cf7a" stroke-width="3"/><circle cx="' + x + '" cy="330" r="3" fill="' + (s.flags.pzDone_sp_gears ? '#8ef0a0' : '#c99a4b') + '"/>'; });
    var pegRail = '<rect x="300" y="318" width="192" height="24" rx="3" fill="#5d422a" stroke="#1d140b" stroke-width="2.5"/><circle cx="326" cy="330" r="4" fill="#c99a4b"/><circle cx="396" cy="330" r="4" fill="#c99a4b"/><circle cx="466" cy="330" r="4" fill="#c99a4b"/><path d="M 318 334 L 336 334 L 340 408 L 314 408 Z" fill="#6b7f72" stroke="#1c2822" stroke-width="2"/>';
    o += hs('door_h_inc', G.door(172, { color: '#4a3624', roundWin: 'glow' }), 'A');
    o += hs('hall_clock', Art.SP.clock(396, 104, 4, 17) + Art.brassPlate(396, 258, 104, 20, '', 12), 'B');
    o += hs('hall_bench', pegRail + Art.SP.bench(292, 208, '#3f574c'), 'C');
    o += hs('pz_gears', G.stand(s, 'sp_gears', '#b8a86a', gearsMini), 'D');
    o += hs('hall_win', Art.SP.window(914, { w: 156, top: 100, sill: 248, view: 'lake', glass: '#6e9a96', curtain: '#3f574c' }), 'E');
    o += hs('hall_crest', crest, 'H');
    return o;
  };

  // ================= hall_e =================
  Art.SCENES.hall_e = function (s) {
    var o = base(102);
    var keeper = Art.doctor(172, 588, 1, { coat: '#ddd7c6', mask: '#f2eee2', tilt: -4 }) +
      '<circle cx="210" cy="494" r="44" fill="url(#lampGlow)"/><rect x="198" y="480" width="24" height="30" rx="3" fill="#3d3222" stroke="#15100a" stroke-width="2.5"/><rect x="203" y="485" width="14" height="20" fill="#f2d27a"/>';
    var shelf = Art.SP.shelf(296, 104, 200, '', 21) + '<path d="M 330 216 L 330 262 M 338 216 L 340 258 M 452 216 L 452 264" stroke="#5c6b45" stroke-width="3"/><ellipse cx="328" cy="252" rx="9" ry="14" fill="#6d7d50" stroke="#28321e" stroke-width="2"/><ellipse cx="454" cy="254" rx="9" ry="14" fill="#7d6d46" stroke="#332816" stroke-width="2"/>';
    // 上链机
    var wOn = s.flags.winderOn;
    var winder = Art.SP.table(292, 208, 430) +
      '<rect x="322" y="314" width="148" height="116" rx="5" fill="#4b3826" stroke="#19110a" stroke-width="3.5"/><rect x="330" y="320" width="132" height="22" rx="3" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>' +
      '<circle cx="352" cy="331" r="6" fill="' + (wOn ? '#8ef0a0' : '#5a2c1e') + '" stroke="#1a120a" stroke-width="1.5"/><circle cx="396" cy="331" r="6" fill="' + (wOn ? '#e8cf6a' : '#333') + '" stroke="#1a120a" stroke-width="1.5"/>';
    if (wOn) {
      winder += '<rect x="330" y="346" width="132" height="80" rx="3" fill="#140e08" stroke="#b88d44" stroke-width="3"/><polygon points="334,412 458,412 466,428 326,428" fill="#6b4f33" stroke="#1b130b" stroke-width="2.5"/>';
      winder += '<path d="M 470 368 L 492 368 L 492 340" stroke="#2b2f2e" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="485" y="322" width="14" height="24" rx="4" fill="#7d3b24" stroke="#1a1209" stroke-width="2.5"/>';
    } else {
      winder += '<rect x="330" y="346" width="132" height="80" rx="3" fill="#5c4530" stroke="#1e150d" stroke-width="3"/><rect x="384" y="378" width="24" height="18" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>' +
        '<rect x="470" y="360" width="18" height="18" fill="#22251f" stroke="#c99a4b" stroke-width="2.5"/>';
    }
    // 标本柜（D）
    var specCab = Art.SP.cabinet(556, 380, 212, 206, { rows: 2, openRow: s.flags.featherCut ? 0 : -1 });
    if (s.flags.featherCut && !s.flags.looted_hall_specimen_white_feather) specCab += G.feather(660, 438, 0.9, '#f5f0e2', -12);
    var frame = Art.SP.picture(914, 172, 150, 120, 'moth', '#b8a46a') + (s.flags.got_p4 ? '' : '<polygon points="956,228 978,228 976,246 962,242" fill="#e8dcbc" stroke="#2b2114" stroke-width="1.8"/>');
    o += hs('npc_keeper', keeper, 'A');
    o += hs('hall_shelf', shelf, 'B');
    o += hs('hall_winder', winder, 'C');
    o += hs('hall_specimen', specCab + crowSVG(s.flags.featherCut), 'D');
    o += hs('hall_frame', frame, 'E');
    o += hs('door_h_brew', G.door(1120, { color: '#3f574c', roundWin: '#26343a' }), 'G');
    return o;
  };

  // ================= hall_s =================
  Art.SCENES.hall_s = function (s) {
    var o = base(103);
    var crate = '<g fill="none" stroke="#a88d5e" stroke-width="5"><circle cx="396" cy="352" r="30"/><circle cx="396" cy="352" r="21"/></g>' +
      Art.SP.crate(294, 478, 108, 106) + Art.SP.barrel(410, 458, 88, 126) + Art.SP.crate(308, 416, 74, 60);
    var pGlow = s.flags.gearsPower || s.flags.pzDone_sp_gears;
    var boiler = '<rect x="652" y="274" width="20" height="26" fill="#3a3f3c" stroke="#141815" stroke-width="2.5"/>' +
      '<path d="M 568 580 L 568 318 Q 568 286 662 286 Q 756 286 756 318 L 756 580 Z" fill="url(#ironG)" stroke="#121614" stroke-width="3.5"/>' +
      '<rect x="564" y="366" width="196" height="12" fill="#8d6d38" stroke="#1d150b" stroke-width="2"/><rect x="564" y="464" width="196" height="12" fill="#8d6d38" stroke="#1d150b" stroke-width="2"/>' +
      Art.clockFace(662, 330, 28, 2, 40) +
      '<rect x="604" y="500" width="116" height="58" rx="4" fill="#151816" stroke="#0b0d0c" stroke-width="3"/>' +
      '<rect x="610" y="506" width="104" height="46" fill="' + (pGlow ? '#c95b2b' : '#232a26') + '" opacity="' + (pGlow ? '.75' : '1') + '"/>' +
      '<line x1="626" y1="504" x2="626" y2="556" stroke="#111" stroke-width="6"/><line x1="648" y1="504" x2="648" y2="556" stroke="#111" stroke-width="6"/><line x1="670" y1="504" x2="670" y2="556" stroke="#111" stroke-width="6"/><line x1="692" y1="504" x2="692" y2="556" stroke="#111" stroke-width="6"/>';
    var jars = Art.SP.cabinet(842, 448, 154, 138, { rows: 2 }) +
      Art.SP.jar(874, 440, 42, 96, '#e8dcc4', '#7fc7bd') + Art.SP.jar(920, 440, 46, 118, '#d8b46a', '#4d857e') + Art.SP.jar(966, 440, 38, 88, '#f0ead8', '#6fb7b2');
    o += hs('hall_chart', Art.SP.picture(396, 180, 172, 132, 'egg'), 'B');
    o += hs('hall_crate', crate, 'C');
    o += hs('hall_boiler', boiler, 'D');
    o += hs('hall_jars', jars, 'F');
    o += hs('hall_win_s', Art.SP.window(1120, { w: 132, top: 250, sill: 440, view: 'lake', glass: '#6e9a96' }), 'G');
    return o;
  };

  // ================= hall_w =================
  Art.SCENES.hall_w = function (s) {
    var o = base(104);
    var mirror = '<ellipse cx="396" cy="182" rx="74" ry="90" fill="url(#brassG)" stroke="#1d140a" stroke-width="3.5"/><ellipse cx="396" cy="182" rx="59" ry="75" fill="#5b7370" stroke="#2b2115" stroke-width="3"/>' +
      '<path d="M 356 226 L 412 116 M 372 238 L 430 124" stroke="#dcebe6" stroke-width="7" opacity=".18"/>';
    var cab = Art.SP.cabinet(296, 330, 200, 254, { rows: 2, openRow: s.flags.dl_cab_open ? 0 : -1 });
    if (!s.flags.dl_cab_open) {
      cab += '<rect x="340" y="362" width="112" height="40" rx="4" fill="url(#brassG)" stroke="#1d140a" stroke-width="2.5"/>';
      for (var i = 0; i < 3; i++) cab += '<rect x="' + (348 + i * 35) + '" y="369" width="26" height="26" fill="#f2ead2" stroke="#1d140a" stroke-width="2"/><line x1="' + (356 + i * 35) + '" y1="382" x2="' + (366 + i * 35) + '" y2="382" stroke="#3b2a12" stroke-width="3"/>';
    } else if (!s.flags.d1NoteGiven) {
      cab += '<rect x="334" y="392" width="64" height="44" transform="rotate(-6 366 414)" fill="#e8dcbc" stroke="#2b2114" stroke-width="2"/><path d="M 344 404 L 384 400 M 344 414 L 380 410" stroke="#5d4a2e" stroke-width="2"/>';
    }
    var valve = Art.SP.pipes([[896, 290], [896, 582]], '#6f7f74', 16) + Art.SP.pipes([[846, 350], [990, 350]], '#7d6c48', 12) +
      Art.SP.valve(896, 350, 30, '#b8482e') + Art.clockFace(950, 438, 24, 3, 20) +
      '<rect x="846" y="506" width="100" height="52" rx="3" fill="#3f574c" stroke="#16241d" stroke-width="2.5"/>';
    var clue = Art.brassPlate(662, 102, 236, 124, '', 14);
    if (s.lensOn) {
      clue += '<ellipse cx="662" cy="164" rx="112" ry="56" fill="#ffcf5c" opacity=".22"/>' + G.dotRows([6, 3, 9], 662, 128, 34, 22, 5.2, '#6b3406');
    } else {
      clue += '<g stroke="#5d4a26" stroke-width="1.6" opacity=".38" fill="none"><path d="M 592 128 Q 630 122 664 130 T 732 128"/><path d="M 604 162 Q 644 170 682 160 T 726 164"/><path d="M 584 196 Q 624 188 668 198 T 738 194"/></g>';
    }
    o += hs('hall_mirror', mirror, 'B');
    o += hs('hall_cab', cab, 'C');
    o += hs('hall_valve', valve, 'F');
    o += hs('hall_clue_d1', clue, 'H');
    return o + G.lensCorners(s);
  };

  // ================= incub_n =================
  Art.SCENES.incub_n = function (s) {
    var o = base(201);
    var thermo = '<rect x="324" y="98" width="144" height="168" rx="6" fill="#5d432b" stroke="#1b120a" stroke-width="3"/><rect x="388" y="114" width="16" height="118" rx="8" fill="#e8ece2" stroke="#1d2622" stroke-width="2.5"/>' +
      '<circle cx="396" cy="236" r="16" fill="#b83726" stroke="#1d120c" stroke-width="2.5"/><rect x="392" y="' + (s.flags.incubWarm ? 128 : 208) + '" width="8" height="' + (s.flags.incubWarm ? 108 : 28) + '" fill="#c93e2b"/>';
    for (var t = 0; t < 8; t++) thermo += '<line x1="406" y1="' + (122 + t * 13) + '" x2="' + (t % 2 ? 414 : 418) + '" y2="' + (122 + t * 13) + '" stroke="#d8caa6" stroke-width="2"/>';
    var tray = Art.SP.table(292, 208, 430) + '<rect x="310" y="392" width="172" height="38" rx="4" fill="#7d5d3b" stroke="#1d140b" stroke-width="3"/>';
    [330, 362, 394, 426, 458].forEach(function (x) { tray += '<ellipse cx="' + x + '" cy="388" rx="14" ry="18" fill="#efe8d4" stroke="#2b2418" stroke-width="2"/>'; });
    tray += '<rect x="308" y="322" width="176" height="10" fill="#6b4e31" stroke="#1d140b" stroke-width="2"/><path d="M 324 322 A 14 14 0 0 1 352 322 Z" fill="#efe8d4" stroke="#2b2418" stroke-width="2"/><path d="M 418 322 A 14 14 0 0 1 446 322 Z" fill="#efe8d4" stroke="#2b2418" stroke-width="2"/>';
    var mini = '<path d="M 616 334 L 632 322 L 652 338 L 676 322 L 708 334" fill="none" stroke="#9fd8cf" stroke-width="3"/><circle cx="' + (s.flags.pzDone_sp_tilt ? 632 : 626) + '" cy="' + (s.flags.pzDone_sp_tilt ? 322 : 330) + '" r="5" fill="#f0cf7c"/><circle cx="' + (s.flags.pzDone_sp_tilt ? 692 : 700) + '" cy="' + (s.flags.pzDone_sp_tilt ? 322 : 328) + '" r="5" fill="#d8ded9"/>';
    var d2c = Art.brassPlate(662, 100, 236, 128, '', 14) + G.dotRows([2, 8, 5], 662, 126, 36, 21, 5.2, '#241a0c');
    o += hs('door_inc_h', G.door(172, { color: '#4a3624', roundWin: 'glow' }), 'A');
    o += hs('incub_thermo', thermo, 'B');
    o += hs('incub_tray', tray, 'C');
    o += hs('pz_tilt', G.stand(s, 'sp_tilt', '#7fc7bd', mini), 'D');
    o += hs('incub_win', Art.SP.window(914, { w: 156, top: 100, sill: 248, view: 'lake', glass: '#7fa9a4' }), 'E');
    o += hs('incub_d2_clue', d2c, 'H');
    return o;
  };

  // ================= incub_e =================
  Art.SCENES.incub_e = function (s) {
    var o = base(202);
    var pod = Art.SP.cabinet(88, 448, 168, 138, { rows: 2 }) + Art.SP.jar(172, 440, 126, 168, '#efe8d4', '#7fc7bd') +
      '<path d="M 136 378 A 36 28 0 0 0 208 378 L 198 370 L 186 380 L 172 368 L 158 380 L 146 370 Z" fill="#f4efe0" stroke="#2b2418" stroke-width="2.5"/>';
    var cage = Art.SP.cage(396, 102, 124, 134, true) + Art.brassPlate(396, 250, 112, 22, '', 12);
    var stoveOn = s.flags.incubWarm || s.flags.pzDone_sp_tilt;
    var stove = '<rect x="646" y="276" width="32" height="86" fill="url(#ironG)" stroke="#121615" stroke-width="3"/>' +
      '<rect x="572" y="360" width="180" height="184" rx="8" fill="#2c3230" stroke="#101312" stroke-width="3.5"/><ellipse cx="662" cy="356" rx="56" ry="12" fill="#3d4542" stroke="#121615" stroke-width="3"/>' +
      '<rect x="608" y="410" width="108" height="84" rx="4" fill="#181b19" stroke="#0e100f" stroke-width="3"/><rect x="616" y="420" width="92" height="64" fill="' + (stoveOn ? '#d8642b' : '#252b28') + '"/>' +
      '<line x1="632" y1="418" x2="632" y2="488" stroke="#111" stroke-width="7"/><line x1="654" y1="418" x2="654" y2="488" stroke="#111" stroke-width="7"/><line x1="676" y1="418" x2="676" y2="488" stroke="#111" stroke-width="7"/>' +
      (stoveOn ? '<circle cx="662" cy="452" r="80" fill="url(#redGlow)"/>' : '') +
      '<rect x="580" y="544" width="16" height="44" fill="#1b1f1d"/><rect x="728" y="544" width="16" height="44" fill="#1b1f1d"/>';
    var jars = Art.SP.cabinet(842, 456, 154, 130, { rows: 2 }) +
      Art.SP.jar(874, 448, 40, 112, '#e8dcc4', '#7fc7bd') + Art.SP.jar(920, 448, 44, 138, '#d8b46a', '#4d857e') + Art.SP.jar(966, 448, 38, 98, '#f0ead8', '#6fb7b2');
    o += hs('incub_pod', pod, 'A');
    o += hs('incub_cage', cage, 'B');
    o += hs('incub_drawer', Art.SP.cabinet(296, 330, 200, 254, { rows: 3, cols: 2 }), 'C');
    o += hs('incub_heater', stove, 'D');
    o += hs('incub_jars', jars, 'F');
    return o;
  };

  // ================= incub_s =================
  Art.SCENES.incub_s = function (s) {
    var o = base(203);
    var sink = '<rect x="112" y="272" width="120" height="96" rx="3" fill="#5d432b" stroke="#1b120a" stroke-width="3"/><rect x="122" y="282" width="100" height="76" fill="#6e8a84" stroke="#2b2115" stroke-width="2"/>' +
      Art.SP.table(90, 164, 440) + '<path d="M 108 436 L 236 436 L 218 466 L 126 466 Z" fill="#d8d4c4" stroke="#2b251a" stroke-width="3"/><ellipse cx="172" cy="436" rx="64" ry="12" fill="#9db8b0" stroke="#2b251a" stroke-width="2.5"/><path d="M 166 432 L 166 412 Q 166 402 180 406" stroke="#b88d44" stroke-width="6" fill="none"/>';
    var basket = Art.SP.crate(580, 350, 164, 114) +
      '<ellipse cx="626" cy="346" rx="30" ry="20" fill="#b5a582" stroke="#3b2f1d" stroke-width="2.5"/><ellipse cx="696" cy="348" rx="28" ry="18" fill="#c2b38e" stroke="#3b2f1d" stroke-width="2.5"/>' +
      '<path d="M 566 470 L 758 470 L 738 586 L 586 586 Z" fill="#8c6c42" stroke="#2b1e10" stroke-width="3"/>' +
      '<path d="M 572 494 L 752 494 M 578 518 L 748 518 M 582 542 L 744 542 M 586 564 L 740 564" stroke="#5d4326" stroke-width="3"/>' +
      '<path d="M 590 470 A 24 22 0 0 1 638 470 Z M 648 470 A 26 24 0 0 1 700 470 Z M 696 470 A 20 18 0 0 1 736 470 Z" fill="#f2ecdc" stroke="#2b2418" stroke-width="2.5"/>';
    o += hs('incub_sink', sink, 'A');
    o += hs('incub_poster', Art.SP.picture(396, 180, 168, 128, 'egg', '#4a3624'), 'B');
    o += hs('incub_basket', basket, 'D');
    o += hs('incub_shelf', Art.SP.cabinet(842, 330, 154, 256, { rows: 3 }), 'F');
    o += hs('door_inc_herb', G.door(1120, { color: '#3f574c', roundWin: '#26343a' }), 'G');
    return o;
  };

  // ================= incub_w =================
  Art.SCENES.incub_w = function (s) {
    var o = base(204);
    var tank = Art.SP.pipes([[136, 444], [136, 584]], '#6f7f74', 12) + Art.SP.pipes([[208, 444], [208, 584]], '#6f7f74', 12) +
      '<rect x="102" y="268" width="140" height="178" rx="8" fill="url(#ironG)" stroke="#121615" stroke-width="3.5"/><rect x="98" y="312" width="148" height="10" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/><rect x="98" y="392" width="148" height="10" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>' +
      '<rect x="218" y="290" width="12" height="132" rx="4" fill="#cfe8e0" stroke="#1a1209" stroke-width="2"/><rect x="220" y="338" width="8" height="82" fill="#7fc7bd"/>';
    var apron = '<rect x="302" y="110" width="188" height="16" rx="3" fill="#5d422a" stroke="#1d140b" stroke-width="2.5"/><circle cx="352" cy="118" r="5" fill="#c99a4b"/><circle cx="440" cy="118" r="5" fill="#c99a4b"/>' +
      '<path d="M 352 118 L 372 146 L 420 146 L 440 118 M 372 146 L 340 266 L 452 266 L 420 146 Z" fill="#d6cdb4" stroke="#3b3122" stroke-width="3" fill-rule="evenodd"/>' +
      '<rect x="374" y="190" width="44" height="36" fill="#c2b798" stroke="#4b3e2c" stroke-width="2"/><ellipse cx="366" cy="176" rx="12" ry="9" fill="#6b5b43" opacity=".4"/>';
    var gBoard = '<rect x="554" y="292" width="216" height="276" rx="6" fill="#34453b" stroke="#141d17" stroke-width="3.5"/>';
    [598, 662, 726].forEach(function (x, i) {
      gBoard += '<circle cx="' + x + '" cy="348" r="27" fill="#e8dcbc" stroke="#1a1209" stroke-width="3"/><line x1="' + x + '" y1="348" x2="' + (x - 12 + i * 12) + '" y2="330" stroke="#9c2f20" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="348" r="4" fill="#1a1209"/>' +
        Art.SP.pipes([[x, 375], [x, 552]], '#8d7549', 10);
    });
    var box = Art.SP.cabinet(842, 330, 154, 256, { rows: 2, openRow: s.flags.dl_box_open ? 0 : -1 });
    if (!s.flags.dl_box_open) {
      box += '<rect x="862" y="358" width="114" height="40" rx="4" fill="url(#brassG)" stroke="#1d140a" stroke-width="2.5"/>';
      for (var k = 0; k < 3; k++) box += '<rect x="' + (870 + k * 36) + '" y="365" width="26" height="26" fill="#1e1810"/><circle cx="' + (883 + k * 36) + '" cy="378" r="4" fill="#d8c496"/>';
    } else if (!s.flags.got_p1) {
      box += '<polygon points="884,432 954,428 960,450 880,452" fill="#e8dcbc" stroke="#2b2114" stroke-width="2"/>';
    }
    o += hs('incub_tank', tank, 'A');
    o += hs('incub_apron', apron, 'B');
    o += hs('incub_gauge', gBoard, 'D');
    o += hs('incub_box', box, 'F');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
