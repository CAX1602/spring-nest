/* 《湖之四相·春相：白巢》静态配置表 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};

  RL.GAME_ID = 'spring-nest';
  RL.SAVE_KEY = 'quad_save_spring_nest_v1';
  RL.LENS_ITEM = 'amber_lens';
  RL.START_SCENE = 'hall';
  RL.START_VIEW = 'hall_n';
  RL.START_ITEMS = [];
  RL.PAGE_TOTAL = 5;
  RL.SCENE_NAMES = { hall: '白鸦门廊', incub: '孵卵室', brew: '分液室', herb: '暖房', study: '标本书房', vault: '心室' };

  RL.ITEMS = {
    amber_lens: { name: '琥珀虫镜', short: '虫镜', desc: '右上角灵视开关显隐' },
    amber_stone: { name: '琥珀原石', short: '原石', desc: '与铜镜框合成镜胚' },
    brass_frame: { name: '铜镜框', short: '镜框', desc: '与琥珀原石合成镜胚' },
    lens_blank: { name: '琥珀镜胚', short: '镜胚', desc: '在书房磨镜台磨成虫镜' },
    crank_handle: { name: '发条把手', short: '把手', desc: '装到门廊上链机' },
    dry_seed: { name: '干枯白种', short: '枯种', desc: '与净育液泡成饱种' },
    glass_pipette: { name: '玻璃吸管', short: '吸管', desc: '从培养槽吸净育液' },
    tinderbox: { name: '火绒盒', short: '火绒', desc: '点燃心室西墙烛台' },
    pure_serum: { name: '净育液', short: '育液', desc: '与枯种泡成饱种' },
    swollen_seed: { name: '饱胀白种', short: '饱种', desc: '种进暖房苗床' },
    dew_core: { name: '白巢露核', short: '露核', desc: '安放进心室白巢卵座' },
    shears: { name: '剪羽剪', short: '羽剪', desc: '剪取白鸦标本胸羽' },
    white_feather: { name: '白鸦胸羽', short: '鸦羽', desc: '与铜丝缠成羽束' },
    beeswax: { name: '蜂蜡块', short: '蜂蜡', desc: '与缠羽合成蜡封羽印' },
    brass_wire: { name: '细铜丝', short: '铜丝', desc: '与白鸦羽缠成羽束' },
    bound_feather: { name: '铜丝缠羽', short: '缠羽', desc: '蘸蜂蜡制成羽印' },
    wax_seal: { name: '蜡封羽印', short: '羽印', desc: '封上心室白巢卵座' },
    brass_key: { name: '黄铜钥匙', short: '铜钥', desc: '开心室侧门铜锁' },
    secret_sigil: { name: '白羽秘印', short: '秘印', desc: '放上心室秘印祭台' },
    nest_key: { name: '银巢钥', short: '巢钥', desc: '开心室四相之门' }
  };

  // 6 房 × 4 视角闭环（right 环：n -> e -> s -> w -> n）
  var ROOMS = ['hall', 'incub', 'brew', 'herb', 'study', 'vault'];
  var DIR = [['n', '北'], ['e', '东'], ['s', '南'], ['w', '西']];
  var SHORT_R = { hall: '门廊', incub: '孵房', brew: '分液', herb: '暖房', study: '书房', vault: '心室' };
  RL.VIEWS = {};
  RL.VIEW_DEFAULT = {};
  ROOMS.forEach(function (r) {
    RL.VIEW_DEFAULT[r] = r + '_n';
    DIR.forEach(function (d, i) {
      var id = r + '_' + d[0];
      RL.VIEWS[id] = {
        room: r,
        title: SHORT_R[r] + '·' + d[1],
        left: r + '_' + DIR[(i + 3) % 4][0],
        right: r + '_' + DIR[(i + 1) % 4][0]
      };
    });
  });

  RL.VIEW_HS = {
    hall_n: ['door_h_inc', 'hall_clock', 'hall_bench', 'pz_gears', 'hall_win', 'hall_crest'],
    hall_e: ['npc_keeper', 'hall_shelf', 'hall_winder', 'hall_specimen', 'hall_frame', 'door_h_brew'],
    hall_s: ['hall_chart', 'hall_crate', 'hall_boiler', 'hall_jars', 'hall_win_s'],
    hall_w: ['hall_mirror', 'hall_cab', 'hall_valve', 'hall_clue_d1'],
    incub_n: ['door_inc_h', 'incub_thermo', 'incub_tray', 'pz_tilt', 'incub_win', 'incub_d2_clue'],
    incub_e: ['incub_pod', 'incub_cage', 'incub_drawer', 'incub_heater', 'incub_jars'],
    incub_s: ['incub_sink', 'incub_poster', 'incub_basket', 'incub_shelf', 'door_inc_herb'],
    incub_w: ['incub_tank', 'incub_apron', 'incub_gauge', 'incub_box'],
    brew_n: ['door_brew_h', 'brew_valves', 'brew_bottles', 'pz_sort', 'brew_pipes_e', 'brew_cab'],
    brew_s: ['brew_win', 'brew_barrel', 'brew_still', 'brew_shelf', 'door_brew_study'],
    brew_w: ['brew_vat', 'brew_chart', 'brew_taps', 'brew_crate_f'],
    brew_e: ['brew_apron', 'brew_win_e', 'brew_bench', 'brew_filter', 'brew_jars_f'],
    herb_n: ['door_herb_inc', 'herb_lamp_row', 'herb_pots', 'pz_seg', 'herb_win', 'herb_cab'],
    herb_s: ['herb_vine', 'herb_mist', 'herb_bed', 'herb_tank', 'door_herb_study'],
    herb_w: ['herb_cab_a', 'herb_frame', 'herb_ferns', 'herb_jars', 'herb_grow_clue'],
    herb_e: ['herb_pot_a', 'herb_tools_c', 'herb_hive', 'herb_bench_f'],
    study_n: ['door_study_brew', 'study_shelf_b', 'study_desk_c', 'pz_fold', 'study_win', 'study_bookcase'],
    study_e: ['study_cab_a', 'study_skull', 'study_grind', 'study_case_d', 'door_study_vault'],
    study_s: ['study_stool', 'study_table_s', 'study_globe', 'study_shelf_f', 'door_study_herb'],
    study_w: ['study_frame_w', 'study_nook', 'study_sbox', 'study_clue_s1'],
    vault_n: ['door_vault_study', 'vault_plate417', 'vault_offering_table', 'pz_eq', 'vault_lamp_e', 'vault_urn'],
    vault_s: ['vault_mural', 'vault_nest', 'vault_gate', 'vault_altar'],
    vault_w: ['vault_stele_a', 'vault_candles', 'vault_sbox', 'vault_s2_clue'],
    vault_e: ['vault_egg_a', 'vault_book', 'vault_cab_c', 'vault_sigil', 'vault_jar_f']
  };

  RL.LOOT_PLACE = {
    pz_gears: '门廊齿轮台暗格',
    pz_tilt: '温控台暖格',
    pz_fold: '折纸台底格',
    pz_seg: '生长灯台蜂蜡格',
    pz_sort: '分液架底格',
    pz_eq: '心室铜匣暗格',
    incub_box: '孵房铁盒',
    hall_winder: '上链机抽屉',
    hall_specimen: '标本柜抽屉',
    brew_vat: '培养槽取样盒',
    herb_bed: '巨花花心苗床'
  };

  RL.TOOL_RULES = {
    crank_handle: function (s) { return !!s.flags.winderOn; },
    shears: function (s) { return !!s.flags.featherCut; },
    glass_pipette: function (s) { return !!s.flags.pipetteUsed; },
    tinderbox: function (s) { return !!s.flags.candlesLit; },
    brass_key: function (s) { return !!s.flags.vaultDoorOpen; },
    nest_key: function (s) { return !!s.flags.gateKeyUsed; }
  };
  RL.PERMANENT_TOOLS = [{ id: 'amber_lens', flag: 'lensUnlocked', noteId: 'lens_note' }];

  RL.DLOCKS = {
    d1: {
      title: '铜符锁', len: 3, answer: [6, 3, 9], flag: 'dl_cab_open', initDigits: [0, 0, 0],
      hints: ['门廊西墙上有虫爬过的细痕，用灵视看。', '开琥珀虫镜灵视，暗柜上方铜牌显出三簇虫点：六、三、九。', '依次拨到 6、3、9 再按钥匙钮。']
    },
    d2: {
      title: '孔眼锁', len: 3, answer: [2, 8, 5], flag: 'dl_box_open', initDigits: [0, 0, 0],
      revealHs: 'incub_box', revealItems: ['crank_handle'],
      hints: ['孵卵室北墙铜牌刻着三簇孔眼。', '从左往右数三簇孔：2 个、8 个、5 个。', '依次拨到 2、8、5 再按钥匙钮。']
    }
  };
  RL.SLOCKS = {
    s1: {
      title: '羽符锁', symbols: ['sun', 'moon', 'wave', 'tri'], answer: ['moon', 'wave', 'sun'], flag: 'sl_sbox_open',
      initVals: ['sun', 'sun', 'sun'],
      hints: ['书房西墙铜牌在灵视下会显形。', '开琥珀虫镜灵视看书房西墙：月牙、波纹、日轮。', '从左到右拨成 月牙 → 波纹 → 日轮，再按钥匙钮。']
    },
    s2: {
      title: '烛印锁', symbols: ['sun', 'moon', 'wave', 'tri'], answer: ['tri', 'sun', 'wave'], flag: 'sl_vault_open',
      initVals: ['sun', 'sun', 'sun'],
      hints: ['心室西墙烛台点着后，上方铜牌会受热显字。', '用火绒盒点燃心室西墙三烛，抬头看铜牌：三角、日轮、波纹。', '从左到右拨成 三角 → 日轮 → 波纹，再按钥匙钮。']
    }
  };

  function featherPath(cx, cy, s, col, rot) {
    return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + (rot || 0) + ') scale(' + s + ')">' +
      '<path d="M 0 -20 C 12 -14 12 8 0 22 C -12 8 -12 -14 0 -20 Z" fill="' + (col || '#f2eee0') + '" stroke="#2b2418" stroke-width="2"/>' +
      '<line x1="0" y1="-18" x2="0" y2="28" stroke="#6b5b3e" stroke-width="2"/>' +
      '<path d="M 0 -10 L -8 -3 M 0 -2 L -9 5 M 0 6 L -7 12 M 0 -10 L 8 -3 M 0 -2 L 9 5 M 0 6 L 7 12" stroke="#8a7a5c" stroke-width="1.5"/>' +
      '</g>';
  }
  function crackPath(cx, cy, s) {
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="22" ry="27" fill="#e8e2d0" stroke="#2b2418" stroke-width="2.5"/>' +
      '<path d="M -22 2 L -10 -6 L -3 5 L 8 -7 L 15 3 L 22 -2" fill="none" stroke="#8a3224" stroke-width="3"/></g>';
  }
  function pageSVG(inner) {
    return '<svg viewBox="0 0 240 48" width="216" height="44" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="2" width="232" height="44" rx="4" fill="#d8ceb2" opacity=".22"/>' + inner + '</svg>';
  }
  RL.PAGES = {
    1: { title: '残页一', iconsHTML: function () { return pageSVG(featherPath(78, 24, 0.8, '#f4f0e2', -18) + crackPath(152, 24, 0.7) + '<circle cx="118" cy="24" r="3" fill="#b8a86a"/>'); }, text: '蛋壳白，羽更白。' },
    2: { title: '残页二', iconsHTML: function () { return pageSVG('<circle cx="70" cy="24" r="13" fill="#e8c96a" stroke="#2b2418" stroke-width="2"/><path d="M 120 38 L 120 12 M 120 24 C 104 24 102 10 104 10 C 116 10 120 20 120 24 C 136 24 138 10 136 10 C 124 10 120 20 120 24" stroke="#5b8a56" stroke-width="3" fill="none"/>' + featherPath(176, 24, 0.75, '#f4f0e2', 20)); }, text: '灯亮时，花才肯开。' },
    3: { title: '残页三', iconsHTML: function () { return pageSVG(featherPath(58, 24, 0.75, '#efe8d2', -24) + featherPath(120, 24, 0.9, '#ffffff', 0) + featherPath(182, 24, 0.75, '#efe8d2', 24)); }, text: '镜下见真羽。' },
    4: { title: '残页四', iconsHTML: function () { return pageSVG(featherPath(104, 24, 0.85, '#f4f0e2', -38) + featherPath(136, 24, 0.85, '#d8d0ba', 38) + crackPath(186, 26, 0.5)); }, text: '巢空不是因为贼。' },
    5: { title: '残页五', iconsHTML: function () { return pageSVG('<circle cx="120" cy="24" r="18" fill="none" stroke="#b8a86a" stroke-width="2.5"/>' + featherPath(64, 24, 0.7, '#f4f0e2', -50) + featherPath(120, 24, 0.8, '#ffffff', 0) + featherPath(176, 24, 0.7, '#f4f0e2', 50)); }, text: '五印合一，门向湖开。' }
  };
  RL.pageMergeHTML = function (s) {
    return '<div style="text-align:center"><div><svg viewBox="-40 -30 80 60" width="72" height="54" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="0" cy="0" r="25" fill="none" stroke="#e8cf7a" stroke-width="2"/>' +
      '<path d="M 0 -22 C 12 -14 12 8 0 22 C -12 8 -12 -14 0 -22 Z" fill="#ffffff" stroke="#2b2418" stroke-width="2"/></svg></div>' +
      '<p style="margin:4px 0;color:#efe4b8">五片羽痕拼成一枚「白羽秘印」：灵视之下，东墙取印，归位于南。</p></div>';
  };
  RL.ON_ALL_PAGES = function (s, ev) {
    s.flags.allPages = true;
    RL.note(s, 'note_pages_full', '五页合一', '五页羽痕合成白羽秘印图：灵视在偏心室东墙找秘印，安到心室南墙秘印祭台。');
    if (ev) ev.push({ t: 'say', lines: [{ who: 'narr', text: '五页拼合，羽印成形。' }] });
  };

  RL.ENDING_META = {
    gameKey: 'spring',
    code: '417',
    cubeColor: '#eef4f2',
    cubeName: '白方块',
    confirmTitle: '四相之门',
    normalLabel: '封存',
    trueLabel: '归一',
    backLabel: '再看',
    normalEndTitle: '白巢封存',
    trueEndTitle: '破壳归一',
    normalEndDesc: '你把春天封进白巢，湖在门外继续结冰。',
    trueEndDesc: '蛋壳从里面裂开，第一只白鸦飞向了湖心。',
    codeLabel: '春相密符',
    codeTip: '同站下一相自动继承；离线请记下这组三位密符。',
    otherHint: '集齐 5 张残页，并在灵视下取下安放白羽秘印，可开真结局。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/',
    portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 春相 白巢',
    returnView: 'vault_s',
    nextURL: 'https://cax1602.github.io/summer-theatre/',
    nextLabel: '下一相 · 影戏院 ›'
  };
  RL.WHO_NAMES = { keeper: '孵师' };
})(typeof window !== 'undefined' ? window : globalThis);
