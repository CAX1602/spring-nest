/* 《白巢》特写版静态配置：2 房 × 4 面 = 8 视角、右侧竖背包、特写柜、锁、残页、结局元数据 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};

  RL.GAME_ID = 'spring-nest';
  RL.SAVE_KEY = 'quad_save_spring_nest_v2'; // v2 独立存档；跨作 meta key 不变，已有点亮印章保留
  RL.LENS_ITEM = 'amber_lens';
  RL.START_SCENE = 'outer';
  RL.START_VIEW = 'outer_n';
  RL.START_ITEMS = [];
  RL.UI_CFG = { verticalInventory: true, invPerCol: 6, closeUp: true, holdMs: 650, compass: true };
  RL.DESIGN_TARGET = { minViews: 8, minRooms: 2 };

  // 6 个墙面黄金槽位（均在 x 80..1020 内，右侧 x>1060 完全留给竖背包，永不相交）
  RL.SLOT_RECTS = {
    A: [80, 236, 184, 350],
    B: [286, 90, 210, 172],
    C: [286, 290, 210, 296],
    D: [522, 270, 250, 316],
    E: [798, 90, 222, 164],
    F: [798, 278, 222, 308]
  };

  RL.ITEMS = {
    brass_rim: { name: '黄铜镜框', short: '镜框', desc: '和琥珀原石合成透镜粗胚' },
    amber_stone: { name: '琥珀原石', short: '琥珀', desc: '和铜镜框合成透镜粗胚' },
    lens_blank: { name: '透镜粗胚', short: '镜胚', desc: '放上外厅西墙的磨镜台打磨' },
    gear_part: { name: '传动齿轮', short: '齿轮', desc: '装进外厅磨镜台修好转轮' },
    amber_lens: { name: '琥珀虫镜', short: '虫镜', desc: '点右上角灵视看虫迹隐字（永不收）' },
    nutrient: { name: '四色育液', short: '育液', desc: '和干种子混成浸种糊' },
    dry_seed: { name: '干种子', short: '种子', desc: '和营养液混成浸种糊' },
    seed_paste: { name: '浸种糊', short: '种糊', desc: '种进里间东侧的生长苗床' },
    seed_heart: { name: '白髓种核', short: '种核', desc: '放进里间西墙四相祭坛主座' },
    beeswax: { name: '蜂蜡块', short: '蜂蜡', desc: '和白鸦羽合成蜡封羽印' },
    white_feather: { name: '白鸦羽', short: '白羽', desc: '和蜂蜡合成蜡封羽印' },
    bound_feather: { name: '蜡封羽印', short: '羽印', desc: '放进里间西墙祭坛左侧羽槽' },
    small_key: { name: '小铜钥', short: '小钥', desc: '开里间南墙挂锁铁盒（特写里点锁）' },
    secret_sigil: { name: '羽纹秘印', short: '秘印', desc: '放进里间西墙祭坛右侧暗槽' },
    cold_marrow: { name: '寒髓结晶', short: '寒髓', desc: '放进外厅南墙石水槽里淬成露' },
    dew_wake: { name: '醒鸦露', short: '鸦露', desc: '浇进里间北墙玻璃孵化箱唤醒白蛋' }
  };

  // 两房：outer 白鸦外厅（冷白苔绿）、inner 孵化里间（深青釉砖+暖金灯）
  var roomSpec = [
    { room: 'outer', prefix: 'outer', roomName: '白鸦外厅', dot: '#7fc7bd' },
    { room: 'inner', prefix: 'inner', roomName: '孵化里间', dot: '#f0b44c' }
  ];
  var dirCN = { n: '北', e: '东', s: '南', w: '西' };
  // 每视角热点 id 表（必须与 Art.SCENES 里 Art.hs 画出的 id 完全一致）
  var hsTable = {
    outer_n: ['hs_hook', 'cab_tall', 'pz_gears', 'hs_stove'],
    outer_e: ['door_to_inner', 'hs_door_plaque', 'cab_shoes'],
    outer_s: ['pz_sort', 'cab_brew', 'cab_iron_mini', 'hs_sink'],
    outer_w: ['hs_dbox', 'hs_grinder', 'pz_fold', 'hs_bugwall', 'cab_desk'],
    inner_n: ['pz_tilt', 'cab_incub', 'hs_incubator'],
    inner_e: ['pz_seg', 'hs_bed', 'cab_herb_pot', 'hs_can'],
    inner_s: ['hs_sbox', 'pz_eq', 'cab_wallbox'],
    inner_w: ['door_to_outer', 'hs_feather_slot', 'hs_altar', 'hs_sigil_slot']
  };
  RL.VIEWS = {}; RL.VIEW_DEFAULT = { outer: 'outer_n', inner: 'inner_w' }; RL.VIEW_HS = {};
  roomSpec.forEach(function (rs) {
    var order = ['n', 'e', 's', 'w'];
    order.forEach(function (d, i) {
      var id = rs.prefix + '_' + d;
      RL.VIEWS[id] = {
        room: rs.room,
        title: rs.roomName + ' · ' + dirCN[d],
        dir: d, roomDot: rs.dot,
        left: rs.prefix + '_' + order[(i + 3) % 4],
        right: rs.prefix + '_' + order[(i + 1) % 4]
      };
      RL.VIEW_HS[id] = hsTable[id].slice();
    });
  });

  // 标准两抽屉特写柜模板：box=[356,108,568,400]、d0/d1 拉开互不相交且避开挂锁与退出箭头
  function twoDrawers(items0, pages0, items1, pages1) {
    return [
      { key: 'd0', kind: 'drawer', rect: [392, 172, 496, 108], pullDy: 20, items: items0 || [], pages: pages0 || [] },
      { key: 'd1', kind: 'drawer', rect: [392, 342, 496, 108], pullDy: 20, items: items1 || [], pages: pages1 || [] }
    ];
  }
  RL.ZOOMABLE = {
    cab_tall: {
      label: '白漆高立柜', color: '#e2dac6', wall: '#38524a', box: [356, 108, 568, 400],
      parts: twoDrawers(['brass_rim'], [1], [], []) // 上格有镜框与残页 1，下格全空
    },
    cab_shoes: {
      label: '门边矮鞋柜', color: '#6b5036', wall: '#33483f', box: [356, 108, 568, 400],
      parts: twoDrawers(['dry_seed'], [], [], []) // 上格干种子，下格全空
    },
    cab_brew: {
      label: '分液矮木柜', color: '#5d4630', wall: '#33483f', box: [356, 108, 568, 400],
      parts: twoDrawers([], [4], [], []) // 上格残页 4，下格全空
    },
    cab_desk: {
      label: '旧书桌抽屉', color: '#6f5238', wall: '#33483f', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], []) // 两个空抽屉（纯空柜体验）
    },
    cab_iron_mini: {
      label: '墙挂小铁盒', color: '#586562', wall: '#33483f', box: [386, 152, 508, 250], legH: 34,
      parts: [{ key: 'd0', kind: 'drawer', rect: [424, 212, 432, 108], pullDy: 20, items: [], pages: [] }]
    },
    cab_incub: {
      label: '孵化立柜', color: '#c8b994', wall: '#1d3b36', box: [356, 108, 568, 400],
      parts: twoDrawers(['amber_stone'], [2], [], []) // 上格琥珀原石与残页 2，下格空
    },
    cab_herb_pot: {
      label: '园艺空木箱', color: '#6a4f32', wall: '#1d3b36', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], []) // 整只空木箱
    },
    cab_wallbox: {
      label: '挂锁铁盒', color: '#4f5d5b', wall: '#1d3b36', box: [366, 136, 548, 300], legH: 34,
      lockFlag: 'wallboxUnlocked', itemUnlock: { item: 'small_key', flag: 'wallboxUnlocked' },
      parts: [{ key: 'd0', kind: 'drawer', rect: [404, 210, 472, 108], pullDy: 20, items: ['secret_sigil'], pages: [3] }]
    }
  };

  RL.LOOT_PLACE = {
    pz_gears: '外厅齿轮台暗舱',
    pz_sort: '外厅分液架下格',
    pz_eq: '里间方程柜暗舱',
    hs_dbox: '外厅西墙密码匣',
    hs_sbox: '里间羽符箱',
    hs_bed: '里间生长苗床',
    hs_altar: '里间四相祭坛',
    hs_sink: '外厅石水槽'
  };

  RL.DLOCKS = {
    d1: {
      title: '密码铜匣', len: 3, answer: [5, 2, 8], flag: 'd1Open',
      revealHs: 'hs_dbox', revealItems: ['white_feather'], initDigits: [0, 0, 0],
      hints: [
        '密码藏在外厅西墙那面看似空白的虫迹墙里，得用琥珀虫镜照出来。',
        '先做成琥珀虫镜：高立柜拿镜框、孵化立柜拿琥珀原石合成镜胚，再用齿轮修好磨镜台打磨。开灵视看虫迹墙的三堆光点。',
        '三堆虫点依次是 5、2、8，把密码匣三轮拨到 5、2、8 点钥匙。'
      ]
    }
  };
  RL.SLOCKS = {
    s1: {
      title: '羽符箱', symbols: ['moon', 'wave', 'sun', 'tri'], answer: ['moon', 'wave', 'sun'],
      flag: 's1Open', revealHs: 'hs_sbox', revealItems: ['small_key'], initVals: ['sun', 'sun', 'sun'],
      hints: [
        '里间南墙羽符箱上的三个转盘，要对照同面墙上的符号壁画。',
        '壁画被油布盖着：先解开里间北墙的滚珠温控台让排风扇转起来，吹开油布就能看见三个符号。',
        '壁画从左到右是弯月、波浪、太阳。把三轮拨成这三样后点钥匙。'
      ]
    }
  };

  RL.TOOL_RULES = {
    small_key: function (s) { return !!s.flags.wallboxUnlocked; }
  };
  RL.PERMANENT_TOOLS = [{ id: 'amber_lens', flag: 'lensUnlocked', noteId: 'lens_note' }];

  RL.PAGE_TOTAL = 5;
  function pageIcon(kind) {
    var inner = '';
    if (kind === 1) inner = '<path d="M 60 10 C 76 18 74 38 60 50 C 46 38 44 18 60 10 Z" fill="#7fc7bd" stroke="#24190c" stroke-width="3"/><line x1="60" y1="12" x2="60" y2="54" stroke="#24190c" stroke-width="3"/>';
    else if (kind === 2) inner = '<ellipse cx="60" cy="32" rx="20" ry="24" fill="#efe5cb" stroke="#24190c" stroke-width="3"/><path d="M 48 28 L 56 34 L 64 26 L 72 36" fill="none" stroke="#8a2c1c" stroke-width="3"/>';
    else if (kind === 3) inner = '<polygon points="60,8 76,26 60,52 44,26" fill="#c99a4b" stroke="#24190c" stroke-width="3"/><circle cx="60" cy="27" r="5" fill="#24190c"/>';
    else if (kind === 4) inner = '<circle cx="60" cy="30" r="20" fill="none" stroke="#7fc7bd" stroke-width="4"/><circle cx="60" cy="30" r="7" fill="#c99a4b"/>';
    else inner = '<polygon points="60,6 70,24 90,30 70,36 60,54 50,36 30,30 50,24" fill="#f0cf7c" stroke="#24190c" stroke-width="3"/>';
    return function () {
      return '<svg viewBox="0 0 120 62" width="110" height="56" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="3" width="112" height="56" rx="4" fill="#efe3c2" stroke="#8c6b35" stroke-width="2"/>' + inner + '</svg>';
    };
  }
  RL.PAGES = {
    1: { title: '育巢手记 · 一', iconsHTML: pageIcon(1), text: '羽落进没有蛋的巢里。' },
    2: { title: '育巢手记 · 二', iconsHTML: pageIcon(2), text: '壳裂的时候别出声。' },
    3: { title: '育巢手记 · 三', iconsHTML: pageIcon(3), text: '左羽槽，右暗槽。' },
    4: { title: '育巢手记 · 四', iconsHTML: pageIcon(4), text: '四色液混匀才喂。' },
    5: { title: '育巢手记 · 五', iconsHTML: pageIcon(5), text: '五羽齐聚，白鸦破壳。' }
  };
  RL.pageMergeHTML = function () { return '<b>五页合一：</b>左羽印、右秘印、中央白髓种核，白巢门即可破壳归一。'; };

  RL.WHO_NAMES = { keeper: '孵师' };
  RL.INTRO_LINES = [
    { who: 'narr', text: '外厅冷，里间暖。' },
    { who: 'narr', text: '白鸦回来了，巢里却是空的。' }
  ];
  RL.ENDING_META = {
    gameKey: 'spring', code: '417', cubeColor: '#eef4f2', cubeName: '白方块',
    confirmTitle: '四相之门', normalLabel: '封存', trueLabel: '破壳', backLabel: '再看',
    normalEndTitle: '封存之春', trueEndTitle: '破壳归一',
    normalEndDesc: '白方块封进了铅盒。点「回到门前」回到育所，看看封存留下了什么。',
    normalNote:'破壳须先「封存」一次：回来后在祭坛取寒髓，淬露孵出白鸦。',
    trueNote:'下面条件全部打勾后，「破壳」即点亮可开。',
    trueEndDesc: '蛋壳从里面裂开，第一只白鸦飞向了湖心。',
    codeLabel: '春相密符', codeTip: '同站下一相自动继承；离线请记下这组三位密符。',
    otherHint: '破壳要先封存一次：点「回到门前」完成封后仪式再来。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/', portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 春相 白巢',
    returnView: 'inner_w',
    nextURL: 'https://cax1602.github.io/summer-theatre/', nextLabel: '下一相 · 影戏院 ›'
  };
})(typeof window !== 'undefined' ? window : globalThis);
