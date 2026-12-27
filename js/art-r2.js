/* 《白巢》特写版美术 R2：孵化里间 inner 四面（深青釉砖 + 琥珀暖灯，与外厅强反差一眼分清） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, SP = Art.SP, S = G.S, RL = root.RL;
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }

  // inner_n：孵化箱台(C) + 滚珠温控台(D) + 孵化立柜(F)
  Art.SCENES.inner_n = function (s) {
    var o = G.baseInner(201, true) + '<ellipse cx="640" cy="618" rx="280" ry="24" fill="none" stroke="#8c6b35" stroke-width="2" opacity=".4"/>';
    // A/B 槽纯装饰：蒸汽铜管与温度计组
    o += SP.pipes([[80, 130], [240, 130], [240, 420]], '#a8823e', 13) + SP.valve(240, 260, 24, '#b34730');
    o += '<rect x="310" y="104" width="164" height="140" rx="8" fill="#132b27" stroke="#a8823e" stroke-width="3"/>' +
      '<rect x="336" y="126" width="14" height="96" rx="7" fill="#e8efe8" stroke="#111" stroke-width="2"/><rect x="339" y="168" width="8" height="52" fill="#d8523a"/>' +
      '<rect x="380" y="126" width="14" height="96" rx="7" fill="#e8efe8" stroke="#111" stroke-width="2"/><rect x="383" y="150" width="8" height="70" fill="#d8523a"/>';
    o += SP.lamp(909, 160, s.flags.ventOpen);
    // C 玻璃孵化箱（弱交互）
    var inc = SP.cabinet(298, 486, 186, 100, { rows: 1, col: '#4d3824' }) + SP.jar(345, 486, 54, 120, '#f4efe2', '#6fb7ab') + SP.jar(436, 486, 54, 120, '#f4efe2', '#6fb7ab');
    inc += s.flags.pzDone_sp_tilt ? '<circle cx="436" cy="432" r="22" fill="#ffe39a" opacity=".22"/>' : '';
    if (s.flags.hatchlingBorn) {
      // 破壳后：蛋壳碎片 + 站在箱顶的发光小白鸦
      inc += '<circle cx="391" cy="330" r="58" fill="#fff6d8" opacity=".22"/>' +
        '<g stroke="#3b2c18" stroke-width="2.5"><polygon points="364,376 378,360 392,378" fill="#f6f1e2"/><polygon points="392,378 408,362 418,378" fill="#f6f1e2"/></g>' +
        '<ellipse cx="391" cy="356" rx="22" ry="20" fill="#fbf8ee" stroke="#3b2c18" stroke-width="2.5"/><circle cx="394" cy="332" r="17" fill="#fffdf6" stroke="#3b2c18" stroke-width="2.5"/>' +
        '<ellipse cx="380" cy="358" rx="10" ry="6" fill="#eee7d4" stroke="#3b2c18" stroke-width="2" transform="rotate(-20 380 358)"/>' +
        '<polygon points="409,330 421,335 409,339" fill="#e8b23c" stroke="#3b2c18" stroke-width="2"/><circle cx="399" cy="328" r="2.8" fill="#14110d"/><circle cx="387" cy="328" r="2.4" fill="#14110d"/>';
    }
    o += hs('hs_incubator', inc, 'C');
    // D 滚珠温控台机关
    o += hs('pz_tilt', G.stand(s, 'sp_tilt', 'D', '#4db6c4', G.miniPl.sp_tilt(s.flags.pzDone_sp_tilt)), 'D');
    // F 孵化立柜（特写）
    var cab = SP.cabinet(812, 318, 194, 268, { rows: 2, col: '#c8b994', top: '#ded2b2' }) + Art.brassPlate(909, 300, 110, 24, '', 12);
    o += hs('cab_incub', cab, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // inner_e：浇水壶(B) + 苗床(C) + 灯管板(D) + 园艺空木箱(F)，E 槽画暖色生长灯阵列（随 growLightOn 亮暗）
  Art.SCENES.inner_e = function (s) {
    var glow = s.flags.growLightOn;
    var o = G.baseInner(202, glow) + (glow ? '<circle cx="391" cy="350" r="300" fill="url(#lampGlow)" opacity=".85"/>' : '');
    // B 墙上挂铜浇水壶（空壶弱交互）
    var can = '<path d="M 338 174 Q 338 132 382 132 L 402 132 L 402 206 L 338 206 Z" fill="#c99a4b" stroke="#2b1e0e" stroke-width="3.5"/><path d="M 402 158 L 448 128 L 456 138 L 410 174 Z" fill="#c99a4b" stroke="#2b1e0e" stroke-width="3"/><path d="M 338 150 C 314 150 314 192 338 192" fill="none" stroke="#c99a4b" stroke-width="7"/>' + Art.brassPlate(391, 236, 118, 22, '', 12);
    o += hs('hs_can', can, 'B');
    // C 生长苗床：种下后画绿芽；开花后画大白花与托出的种核（▼ 落点在花心 391,388）
    var bed = '<rect x="308" y="452" width="16" height="134" fill="#4b3521" stroke="#1b120a" stroke-width="2.5"/><rect x="458" y="452" width="16" height="134" fill="#4b3521" stroke="#1b120a" stroke-width="2.5"/>' +
      '<rect x="298" y="412" width="186" height="44" rx="5" fill="#7d5836" stroke="#22160b" stroke-width="3.5"/><rect x="308" y="418" width="166" height="20" rx="4" fill="#3b2b19"/>';
    if (s.flags.seedHeartRevealed) {
      // 花已开（种核收走后花仍在）
      bed += '<path d="M 391 414 L 391 392" stroke="#4c8b56" stroke-width="6"/>' +
        '<g fill="#f7f3e6" stroke="#3b3120" stroke-width="2.5"><ellipse cx="391" cy="368" rx="16" ry="24"/><ellipse cx="391" cy="368" rx="16" ry="24" transform="rotate(72 391 388)"/><ellipse cx="391" cy="368" rx="16" ry="24" transform="rotate(144 391 388)"/><ellipse cx="391" cy="368" rx="16" ry="24" transform="rotate(216 391 388)"/><ellipse cx="391" cy="368" rx="16" ry="24" transform="rotate(288 391 388)"/></g>';
      if (!s.flags.looted_hs_bed_seed_heart && !RL.has(s, 'seed_heart') && !s.flags.heartPlaced) {
        // 由 pendingLoot 层在 (391,388) 画 ▼ 徽章，花心画托座光环
        bed += '<circle cx="391" cy="388" r="34" fill="#ffe39a" opacity=".2"/>';
      } else bed += '<circle cx="391" cy="388" r="10" fill="#e8b84c" stroke="#4d3610" stroke-width="2"/>';
    } else if (s.flags.seedPlanted) {
      bed += '<path d="M 391 418 L 391 384 M 391 398 C 378 388 370 390 368 382 M 391 392 C 404 382 412 384 414 376" stroke="#67b56b" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }
    o += hs('hs_bed', bed, 'C');
    // D 灯管板机关
    o += hs('pz_seg', G.stand(s, 'sp_seg', 'D', '#f0b44c', G.miniPl.sp_seg(glow)), 'D');
    // F 园艺空木箱（特写全空）
    var potBox = SP.crate(810, 452, 198, 134) + '<rect x="806" y="444" width="206" height="14" fill="#7a5b39" stroke="#22160b" stroke-width="2.5"/>' + '<g fill="#b86b4b" stroke="#3b1e10" stroke-width="2"><polygon points="836,444 856,428 866,444"/><polygon points="918,444 932,432 942,444"/></g>';
    o += hs('cab_herb_pot', potBox, 'F');
    // E 生长灯管阵列（非交互大装饰，明确显示灯开/灯关状态！）
    var lampBar = '<rect x="804" y="106" width="210" height="126" rx="10" fill="#142b27" stroke="#a8823e" stroke-width="3.5"/>';
    for (var i = 0; i < 4; i++) {
      lampBar += '<rect x="' + (822 + i * 46) + '" y="122" width="16" height="94" rx="8" fill="' + (glow ? '#ffe39a' : '#354d46') + '" stroke="#0e1b18" stroke-width="2.5"/>';
      if (glow) lampBar += '<rect x="' + (824 + i * 46) + '" y="126" width="12" height="86" rx="6" fill="#fff6d4" opacity=".55" filter="url(#blur6)"/>';
    }
    o += lampBar;
    return o + G.lensOverlayCorners(s);
  };

  // inner_s：羽符箱(B) + 方程柜(C) + 挂锁铁盒(F)；A 排风扇、E 油布/符号壁画（随 ventOpen 变化）
  Art.SCENES.inner_s = function (s) {
    var vent = s.flags.ventOpen;
    var o = G.baseInner(203, true) + SP.rug(600, 622, 260, 20, '#2b4a42');
    // A 排风扇装饰（解 sp_tilt 后扇叶转）
    var fan = '<circle cx="172" cy="406" r="76" fill="#132924" stroke="#a8823e" stroke-width="6"/>';
    if (vent) fan += '<g><animateTransform attributeName="transform" type="rotate" from="0 172 406" to="360 172 406" dur="1.6s" repeatCount="indefinite"/>';
    for (var b = 0; b < 4; b++) fan += '<path d="M 172 406 C 190 364 220 366 222 384 C 206 398 188 406 172 406 Z" fill="#5d8c80" stroke="#1a302a" stroke-width="2" transform="rotate(' + (b * 90) + ' 172 406)"/>';
    if (vent) fan += '</g>';
    fan += '<circle cx="172" cy="406" r="10" fill="url(#brassG)" stroke="#1d1409" stroke-width="2"/>';
    o += fan;
    // B 羽符箱（油布未吹开时画油布包着；吹开后露箱，解开后敞开露 ▼）
    var sb;
    if (!vent) {
      sb = '<path d="M 300 108 L 482 108 L 496 244 L 288 246 Z" fill="#9a8f6b" stroke="#3b3120" stroke-width="3.5"/><path d="M 300 148 L 486 150 M 306 198 L 490 196" stroke="#6b5f42" stroke-width="3"/><circle cx="391" cy="146" r="16" fill="#6b5f42" stroke="#2b2416" stroke-width="2.5"/>';
    } else {
      sb = '<rect x="314" y="118" width="154" height="122" rx="6" fill="#2b3c36" stroke="#c99a4b" stroke-width="3.5"/>';
      if (!s.flags.s1Open) {
        sb += '<rect x="326" y="130" width="130" height="98" rx="5" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3"/>' +
          '<circle cx="356" cy="178" r="16" fill="#efe2c0" stroke="#1d1409" stroke-width="2.5"/><path d="M 362 166 A 14 14 0 1 0 362 190 A 11 11 0 1 1 362 166 Z" fill="#2b3c36"/>' +
          '<circle cx="391" cy="178" r="14" fill="#4ba4d9" stroke="#1d1409" stroke-width="2"/><circle cx="426" cy="178" r="15" fill="#f0cf7c" stroke="#1d1409" stroke-width="2"/>';
      } else {
        sb += '<rect x="326" y="146" width="130" height="80" fill="#120d08" stroke="#c99a4b" stroke-width="3"/>';
      }
    }
    o += hs('hs_sbox', sb, 'B');
    // C 方程柜（Plib sp_eq）
    o += hs('pz_eq', G.stand(s, 'sp_eq', 'C', '#8b5cc4', G.miniPl.sp_eq()), 'C');
    // F 挂锁特写铁盒
    var wb = '<rect x="814" y="322" width="190" height="264" rx="8" fill="#4f5d5b" stroke="#141d1b" stroke-width="4"/><rect x="828" y="340" width="162" height="70" rx="4" fill="#657673" stroke="#222e2c" stroke-width="2.5"/>' +
      '<rect x="884" y="344" width="50" height="54" rx="6" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/>';
    if (!s.flags.wallboxUnlocked) wb += '<path d="M 892 348 L 892 332 A 17 17 0 0 1 926 332 L 926 348" fill="none" stroke="#c99a4b" stroke-width="8"/>';
    else wb += '<rect x="896" y="362" width="26" height="18" rx="3" fill="#1d1409"/>';
    wb += Art.brassPlate(909, 438, 120, 26, '', 12);
    o += hs('cab_wallbox', wb, 'F');
    // E 油布遮挡的壁画 → ventOpen 后露出 弯月 → 波浪 → 太阳 三个大符号（s1 线索！）
    var mural = '<rect x="802" y="102" width="214" height="136" rx="8" fill="#142b27" stroke="#a8823e" stroke-width="3.5"/>';
    if (!vent) {
      mural += '<path d="M 808 108 L 1010 108 L 1014 232 L 804 234 Z" fill="#8f8463" stroke="#3b3120" stroke-width="3"/><path d="M 816 140 L 1004 142" stroke="#665b40" stroke-width="3"/>';
    } else {
      // 月
      mural += '<path d="M 852 136 A 28 28 0 1 0 852 196 A 22 22 0 1 1 852 136 Z" fill="#efe5cb" stroke="#1a1207" stroke-width="3"/>';
      mural += Art.txt(884, 174, '→', 24, '#f0dcaa', 'font-weight="bold"');
      // 波浪
      mural += '<path d="M 902 152 Q 912 138 922 152 T 942 152 M 902 174 Q 912 160 922 174 T 942 174" fill="none" stroke="#8fd0dc" stroke-width="6" stroke-linecap="round"/>';
      mural += Art.txt(954, 174, '→', 22, '#f0dcaa', 'font-weight="bold"');
      // 太阳
      mural += '<circle cx="984" cy="164" r="18" fill="#f0cf7c" stroke="#3b2b10" stroke-width="3"/>';
    }
    o += mural;
    return o + G.lensOverlayCorners(s);
  };

  // inner_w：回外厅门(A) + 左羽槽(C) + 四相祭坛主座(D) + 右暗槽(F)，E 槽挂 417 密符铜牌
  Art.SCENES.inner_w = function (s) {
    var o = G.baseInner(204, true) + SP.rug(620, 622, 300, 24, '#3a5644');
    // A 回外厅门：冷青玻璃圆窗 + 「外厅」铜牌
    var door = SP.door(172, { color: '#3f6a62', roundWin: 'glow', knobLeft: false }) + Art.brassPlate(172, 196, 108, 28, '外厅', 17);
    door += '<path d="M 152 358 L 192 358 M 172 338 L 172 378" stroke="#d9f2ec" stroke-width="4" opacity=".7"/>';
    o += hs('door_to_outer', door, 'A');
    // C 左羽槽
    var fs = '<polygon points="326,340 456,316 468,546 316,566" fill="#2a4a40" stroke="#c99a4b" stroke-width="3.5"/><rect x="338" y="366" width="108" height="140" rx="14" fill="#132923" stroke="#8c6b35" stroke-width="2.5"/>' +
      '<g transform="translate(391,436) rotate(15) scale(1.5)">' + '<path d="M 0 -24 C 16 -14 16 12 0 24 C -16 12 -16 -14 0 -24 Z" fill="' + (s.flags.sealPlaced ? '#f4efe2' : '#243f36') + '" stroke="' + (s.flags.sealPlaced ? '#ffd966' : '#6d8c80') + '" stroke-width="2.5"/>' + (s.flags.sealPlaced ? '<circle cy="-4" r="7" fill="#d8533a"/>' : '') + '</g>';
    o += hs('hs_feather_slot', fs, 'C');
    // D 四相祭坛主座（放种核与开 confirmEnd）
    var done6 = ['sp_sort', 'sp_fold', 'sp_gears', 'sp_tilt', 'sp_seg', 'sp_eq'].every(function (k) { return !!s.flags['pzDone_' + k]; });
    var alt = '<polygon points="540,356 754,356 778,320 516,320" fill="#d8d2be" stroke="#1d2b25" stroke-width="4"/><polygon points="554,356 740,356 752,586 542,586" fill="#bcc8bc" stroke="#1d2b25" stroke-width="4"/>' +
      '<ellipse cx="647" cy="320" rx="66" ry="16" fill="#4b5e53" stroke="#1d2b25" stroke-width="3"/>' +
      '<circle cx="647" cy="320" r="46" fill="none" stroke="' + (s.flags.heartPlaced ? '#ffd966' : '#7fc7bd') + '" stroke-width="4"/>';
    if (s.flags.heartPlaced) alt += Art.cubeSVG(647, 300, 48, '#eef4f2', true);
    else alt += '<polygon points="647,292 668,308 668,332 647,346 626,332 626,308" fill="#223b33" stroke="#7fc7bd" stroke-width="3" stroke-dasharray="5 4"/>';
    alt += '<circle cx="570" cy="430" r="12" fill="' + (done6 ? '#8ef0a0' : '#3d5248') + '" stroke="#16241d" stroke-width="2.5"/><circle cx="724" cy="430" r="12" fill="' + (done6 ? '#8ef0a0' : '#3d5248') + '" stroke="#16241d" stroke-width="2.5"/>';
    o += hs('hs_altar', alt, 'D');
    // F 右暗槽
    var ss = '<rect x="812" y="340" width="194" height="232" rx="10" fill="#2a4a40" stroke="#c99a4b" stroke-width="3.5"/><rect x="832" y="364" width="154" height="180" rx="10" fill="#132923" stroke="#8c6b35" stroke-width="2.5"/>' +
      '<polygon points="909,388 954,454 909,520 864,454" fill="' + (s.flags.sigilPlaced ? '#ffd966' : '#1c3a32') + '" stroke="' + (s.flags.sigilPlaced ? '#fff2bc' : '#6d8c80') + '" stroke-width="3"/>';
    o += hs('hs_sigil_slot', ss, 'F');
    // B 白鸦浮雕画纯装饰
    o += SP.picture(391, 176, 180, 128, 'moth', '#a8823e');
    // E 417 密符大铜牌（纯装饰一眼可抄）
    o += '<rect x="806" y="104" width="206" height="128" rx="10" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="4"/>' +
      Art.txt(909, 182, '417', 58, '#23190c', 'font-weight="bold" letter-spacing="6"') +
      '<circle cx="820" cy="118" r="3.5" fill="#3b2a10"/><circle cx="998" cy="118" r="3.5" fill="#3b2a10"/>';
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
