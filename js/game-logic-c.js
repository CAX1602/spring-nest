/* 《白巢》组合、机关奖励、里程碑提示、结局条件与开局旁白 */
(function (root) {
  'use strict';
  var RL = root.RL;

  RL.COMBO_LIST = [
    { a: 'amber_stone', b: 'brass_frame', run: function (s) { RL.take(s, 'amber_stone'); RL.take(s, 'brass_frame'); RL.give(s, 'lens_blank'); s.flags.made_lens_blank = true; return RL.evLines([RL.pickupLine('lens_blank')]); } },
    { a: 'dry_seed', b: 'pure_serum', run: function (s) { RL.take(s, 'dry_seed'); RL.take(s, 'pure_serum'); RL.give(s, 'swollen_seed'); s.flags.made_swollen_seed = true; return RL.evLines([RL.pickupLine('swollen_seed')]); } },
    { a: 'white_feather', b: 'brass_wire', run: function (s) { RL.take(s, 'white_feather'); RL.take(s, 'brass_wire'); RL.give(s, 'bound_feather'); s.flags.made_bound_feather = true; return RL.evLines([RL.pickupLine('bound_feather')]); } },
    { a: 'bound_feather', b: 'beeswax', run: function (s) { RL.take(s, 'bound_feather'); RL.take(s, 'beeswax'); RL.give(s, 'wax_seal'); s.flags.made_wax_seal = true; return RL.evLines([RL.pickupLine('wax_seal')]); } }
  ];

  RL.PZ_REWARDS = {
    sp_gears: function (s) { s.flags.gearsPower = true; RL.revealLoot(s, 'pz_gears', ['shears', 'brass_key']); return RL.evSay('齿轮盘停稳，动力柜底格弹开了。'); },
    sp_tilt: function (s) { s.flags.incubWarm = true; RL.revealLoot(s, 'pz_tilt', ['amber_stone', 'dry_seed']); return RL.evSay('双珠归位，温控台暖格弹开了。'); },
    sp_sort: function (s) { s.flags.sortFlowOn = true; RL.revealLoot(s, 'pz_sort', ['brass_wire']); return RL.evSay('四色药液分流成功，底格露出一卷细铜丝。'); },
    sp_seg: function (s) {
      s.flags.growLightOn = true;
      RL.revealLoot(s, 'pz_seg', ['beeswax']);
      if (s.flags.seedPlanted && !s.flags.flowerBloom) { s.flags.flowerBloom = true; RL.revealLoot(s, 'herb_bed', ['dew_core']); return RL.evSay('生长灯全亮，蜂蜡格弹开，暖房的巨花也开了！'); }
      return RL.evSay('生长灯全亮了，台面暖格里有一块蜂蜡。');
    },
    sp_fold: function (s) { s.flags.foldDone = true; RL.revealLoot(s, 'pz_fold', ['glass_pipette', 'tinderbox']); return RL.evSay('折翼重合，折纸台底格弹开了。'); },
    sp_eq: function (s) { s.flags.vaultSealOpen = true; RL.revealLoot(s, 'pz_eq', ['nest_key']); return RL.evSay('方程式解开，铜匣暗格里露出一把银钥。'); }
  };

  RL.CLAIM_ITEM_HOOKS = {
    amber_lens: function (s) { RL._h.lensNote(s); }
  };

  function pzN(s) {
    var k = ['sp_gears', 'sp_tilt', 'sp_sort', 'sp_seg', 'sp_fold', 'sp_eq'], n = 0;
    for (var i = 0; i < k.length; i++) if (s.flags['pzDone_' + k[i]]) n++;
    return n;
  }
  function allPz(s) { return pzN(s) === 6; }

  // [room, done(s), h1, h2, h3]（done 全部基于持久 flag / 残页，消耗道具后不倒退）
  var MS = [
    ['hall', function (s) { return s.flags.pzDone_sp_gears; }, '门廊北墙的动力齿轮台还没合上。', '点门廊·北中间的绿铜斜面台（齿轮台）。', '去门廊·北点 D 位齿轮台，解开 3×3 齿轮啮合机关。'],
    ['hall', function (s) { return s.flags.looted_pz_gears_shears && s.flags.looted_pz_gears_brass_key; }, '齿轮台弹开的暗格里有东西没拿。', '点齿轮台里金色 ▼ 徽章，把两件东西都收进包。', '连点两次齿轮台热点，收走剪羽剪和黄铜钥匙。'],
    ['hall', function (s) { return s.flags.looted_hall_specimen_white_feather; }, '标本台里的白鸦胸羽需要剪下来。', '用齿轮台里拿到的剪羽剪点门廊·东的白鸦标本。', '在背包点剪羽剪，再点门廊·东 D 位标本柜，然后空手点它收下白鸦胸羽。'],
    ['hall', function (s) { return s.flags.featherCut ? true : false; }, '剪羽剪用完会自动收走，别慌。', '检查背包：剪羽剪已完成使命收纳，胸羽在标本抽屉里点取。', '若胸羽没拿到，空手点门廊·东标本柜上方的 ▼ 徽章。'],
    ['incub', function (s) { return s.flags.pzDone_sp_tilt; }, '孵卵室北墙的温控台太冷，解开双珠倾斜盘。', '点孵房·北 D 位的滚珠温控台。', '去孵房·北解开 sp_tilt 双珠迷宫机关。'],
    ['incub', function (s) { return s.flags.looted_pz_tilt_amber_stone && s.flags.looted_pz_tilt_dry_seed; }, '温控台暖格里露出了两件东西。', '点温控台上的 ▼ 徽章两次，把琥珀原石和干枯白种拿走。', '连点两次孵房·北温控台热点收齐原石与枯种。'],
    ['incub', function (s) { return s.flags.dl_box_open; }, '孵房西墙有个三位孔眼锁铁盒。', '对照孵房·北上方的孔眼铜牌（三簇点：2、8、5）拨铁盒。', '点孵房·西 F 位铁盒，把数字拨成 2、8、5 提交。'],
    ['brew', function (s) { return s.flags.pzDone_sp_sort; }, '分液室北墙的四色分液架还没分好。', '点分液·北 D 位分液架控制台。', '解开 brew 的 sp_sort 四色分杯机关。'],
    ['brew', function (s) { return s.flags.looted_pz_sort_brass_wire; }, '分液架底格露出了一卷细铜丝。', '点分液架上的 ▼ 徽章把细铜丝拿进背包。', '点 brew_n 的分液架热点一次领取细铜丝。'],
    ['brew', function (s) { return s.flags.pipetteUsed; }, '培养槽里的净育液要用玻璃吸管取。', '先去书房折纸台（study）解开折纸机关拿玻璃吸管，再来分液·西 A 位培养槽。', '拿到玻璃吸管后，在背包选中它点分液·西的 brew_vat 培养槽，再空手点 ▼ 收净育液。'],
    ['herb', function (s) { return s.flags.pzDone_sp_seg; }, '暖房北墙的生长灯阵是暗的，先点亮它。', '点暖房·北 D 位灯管板控制台，解开灯管组合。', '解开 herb 的 sp_seg 机关，growLightOn 就会亮起并露出蜂蜡。'],
    ['herb', function (s) { return s.flags.looted_pz_seg_beeswax; }, '生长灯台暖格里有一块蜂蜡。', '点生长灯台的 ▼ 徽章收走蜂蜡块。', '点 herb_n 的 pz_seg 热点收蜂蜡。'],
    ['herb', function (s) { return s.flags.flowerBloom && s.flags.looted_herb_bed_dew_core; }, '把泡好的白种种进暖房南墙的苗床。', '枯种 + 净育液 合成饱胀白种，点种进 herb_s 的苗床（需生长灯已亮）。', 'comb 枯种和净育液得饱种，对 herb_s C 位苗床使用，再点苗床 ▼ 收白巢露核。'],
    ['study', function (s) { return s.flags.pzDone_sp_fold; }, '书房北墙的标本折纸台藏着工具。', '点书房·北 D 位折纸台控制台解开折纸打孔。', '解开 study 的 sp_fold 机关。'],
    ['study', function (s) { return s.flags.looted_pz_fold_glass_pipette && s.flags.looted_pz_fold_tinderbox; }, '折纸台底格露出了两件工具。', '连点折纸台 ▼ 徽章两次，收下玻璃吸管和火绒盒。', '在 study_n 连点 pz_fold 两次收齐吸管与火绒盒。'],
    ['study', function (s) { return s.flags.lensUnlocked; }, '磨制琥珀虫镜需要镜胚和磨镜台。', '琥珀原石 + 铜镜框 组合成镜胚；铜镜框在门廊上链机里（先用发条把手开上链机）。', '发条把手来自孵房 d2 铁盒（258）。把手装到 hall_e 的 hall_winder 得铜镜框，与 pz_tilt 的原石合成镜胚，再去 study_e 的 study_grind 磨镜台使用镜胚。'],
    ['vault', function (s) { return s.flags.vaultDoorOpen; }, '进心室要先开书房东墙的黄铜侧门。', '黄铜钥匙在门廊齿轮台奖励里。拿到后去书房·东 G 位侧门。', '对 study_e 的 door_study_vault 使用黄铜钥匙，再空手点它进入心室。'],
    ['vault', function (s) { return s.flags.pzDone_sp_eq && s.flags.looted_pz_eq_nest_key; }, '心室内的方程式铜匣藏着开终局门的银巢钥。', '点心室·北 D 位方程式铜匣控制台（sp_eq）并解开，再点 ▼ 收银巢钥。', '在 vault_n 解开 sp_eq，然后点 pz_eq 一次收 nest_key。'],

    // room:'any' 主线兜底链（按完整通关顺序，done 用持久 flag 永不倒退）
    ['any', function (s) { return s.flags.pzDone_sp_gears && s.flags.looted_pz_gears_shears && s.flags.looted_pz_gears_brass_key; }, '先恢复门廊动力：门廊·北齿轮台。', '解开 hall_n 的 sp_gears，并点两次 ▼ 收下剪羽剪和黄铜钥匙。', '在 hall_n 解开齿轮台，连点两次 pz_gears 拿齐羽剪和铜钥。'],
    ['any', function (s) { return s.flags.pzDone_sp_tilt && s.flags.looted_pz_tilt_dry_seed; }, '去孵卵室解温控台，拿原石与枯种。', '门廊·北 A 位门去孵房，解孵房·北温控台 sp_tilt 并收两次 ▼。', '从 hall_n 点 door_h_inc 进孵房，解 sp_tilt 后连点两次 pz_tilt。'],
    ['any', function (s) { return s.flags.dl_box_open && s.flags.looted_incub_box_crank_handle; }, '孵房西墙铁盒里有发条把手。', '解孵房·北孔眼铜牌线索（2、8、5），开孵房·西铁盒 d2 并拿走把手。', '孵房·西点 incub_box，数字拨 258 提交，再空手点一次收发条把手。'],
    ['any', function (s) { return s.flags.winderOn && s.flags.looted_hall_winder_brass_frame; }, '把发条把手装到门廊上链机，取出铜镜框。', '回门廊·东 C 位上链机，用发条把手启动并收 ▼ 里的铜镜框。', '在 hall_e 对 hall_winder 使用 crank_handle，再点 hall_winder 收 brass_frame。'],
    ['any', function (s) { return s.flags.pzDone_sp_seg && s.flags.looted_pz_seg_beeswax; }, '先去暖房点亮生长灯，顺便拿蜂蜡。', '孵房·南 G 位门进暖房，解暖房·北 sp_seg 灯管阵并收蜂蜡。', '在 herb_n 解 sp_seg，点 pz_seg 收 beeswax，生长灯亮起。'],
    ['any', function (s) { return s.flags.pzDone_sp_fold && s.flags.looted_pz_fold_glass_pipette; }, '去标本书房解折纸台，拿玻璃吸管和火绒盒。', '暖房·南 G 位门进书房，解书房·北 sp_fold 折纸机关并点两次 ▼。', '在 study_n 解 sp_fold，连点两次 pz_fold 拿吸管与火绒盒。'],
    ['any', function (s) { return s.flags.pzDone_sp_sort && s.flags.looted_pz_sort_brass_wire && s.flags.pipetteUsed && s.flags.looted_brew_vat_pure_serum; }, '分液室拿细铜丝，并用吸管抽净育液。', '书房·北 A 位门去分液室：解 sp_sort 收铜丝；再用玻璃吸管点分液·西培养槽并收净育液。', '在 brew_n 解 sp_sort 收 brass_wire；到 brew_w 用 glass_pipette 点 brew_vat，再点一次收 pure_serum。'],
    ['any', function (s) { return s.flags.made_swollen_seed && s.flags.made_wax_seal; }, '在背包里完成三组合成。', '枯种+净育液=饱种；鸦羽+铜丝=缠羽；缠羽+蜂蜡=蜡封羽印（铜丝在分液架，蜂蜡在灯台）。', '背包依次组合：dry_seed+pure_serum、white_feather+brass_wire、bound_feather+beeswax。'],
    ['any', function (s) { return s.flags.lensUnlocked; }, '合成镜胚并在书房磨成琥珀虫镜。', '琥珀原石+铜镜框=琥珀镜胚；带着镜胚去书房·东 C 位磨镜台加工。', 'comb(amber_stone, brass_frame) 得 lens_blank，到 study_e 用 lens_blank 点 study_grind。'],
    ['any', function (s) { return s.flags.flowerBloom && s.flags.looted_herb_bed_dew_core; }, '让暖房巨花绽放，取得白巢露核。', '带着饱胀白种去暖房·南苗床种下（生长灯须已亮），再点 ▼ 收露核。', '到 herb_s 对 herb_bed 使用 swollen_seed，再空手点 herb_bed 收 dew_core。'],
    ['any', function (s) { return s.flags.vaultDoorOpen && s.flags.pzDone_sp_eq && s.flags.looted_pz_eq_nest_key; }, '进心室解开方程式铜匣。', '用黄铜钥匙开书房·东心室侧门进入，解心室·北 sp_eq 收银巢钥。', 'study_e 的 door_study_vault 用 brass_key 开门再点进 vault_n，解 sp_eq 收 nest_key。'],
    ['any', function (s) { return s.flags.corePlaced && s.flags.sealPlaced; }, '把心室南墙的白巢卵座安放好。', '对心室·南 C 位白巢卵座分别使用白巢露核与蜡封羽印。', '在 vault_s 依次用 dew_core 和 wax_seal 点 vault_nest。'],
    ['any', function (s) { return s.flags.gateKeyUsed; }, '用银巢钥解锁心室四相之门。', '对心室·南 D 位的四相之门使用银巢钥，即可开启终局面板。', '在 vault_s 对 vault_gate 使用 nest_key，然后空手点它选择结局。'],
    ['any', function (s) { return s.pages.length >= RL.PAGE_TOTAL; }, '想开真结局？先把 5 张残页找齐（可在提示里逐条问）。', '残页位置：门廊·东挂画、孵房铁盒底层（开 d2 后）、暖房·西挂画、书房符龛（开 s1 后）、心室·东书架。', 'hall_e 点 hall_frame；incub_w 开 d2 后点 incub_box；herb_w 点 herb_frame；study_w 开 s1（月波日）后点 study_sbox；vault_e 点 vault_book。'],
    ['any', function (s) { return s.flags.secretPlaced; }, '真结局还差一枚透镜下才显形的白羽秘印。', '用心室西墙烛台线索需先点火绒：火绒盒点 vault_w 烛台（可解 s2）。秘印本身在 vault_e 用灵视找。', '到 vault_e 打开右上角「灵视」（lens on），点 E 位旧眼画 vault_sigil 取下白羽秘印，关灵视后到 vault_s 对 vault_altar 使用它。']
  ];
  RL.MILESTONES = MS.map(function (m) {
    return { room: m[0], done: m[1], h1: m[2], h2: m[3], h3: m[4] };
  });

  RL.ENDING_CHECK = function (s, which) {
    var base = allPz(s) && !!s.flags.corePlaced && !!s.flags.sealPlaced;
    if (which === 'true') return { ok: !!(base && s.pages.length >= RL.PAGE_TOTAL && s.flags.secretPlaced) };
    return { ok: !!base };
  };

  RL.endingRequirements = function (s, which) {
    function row(inner, txt) {
      return { html: '<svg viewBox="-32 -32 64 64" width="24" height="24" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg><span style="font-size:16px;letter-spacing:.08em">' + txt + '</span>', ok: false };
    }
    var isT = which === 'true';
    var r1 = row('<circle cx="0" cy="0" r="13" fill="none" stroke="#b8d8c8" stroke-width="5"/><circle cx="0" cy="0" r="4" fill="#b8d8c8"/>', pzN(s) + '/6');
    r1.ok = allPz(s);
    var r2 = row('<path d="M 0 -22 C 12 -4 18 6 18 13 A 18 18 0 1 1 -18 13 C -18 6 -12 -4 0 -22 Z" fill="#7fc7bd" stroke="#10201c" stroke-width="3"/>', (s.flags.corePlaced ? 1 : 0) + '/1');
    r2.ok = !!s.flags.corePlaced;
    var r3 = row('<circle cx="-6" cy="-2" r="11" fill="none" stroke="#e8c96a" stroke-width="6"/><path d="M 4 -2 L 24 -2 M 16 -2 L 16 9 M 23 -2 L 23 7" stroke="#e8c96a" stroke-width="5" stroke-linecap="round"/>', isT ? ((s.pages.length >= RL.PAGE_TOTAL ? 1 : 0) + (s.flags.secretPlaced ? 1 : 0)) + '/2' : (s.flags.sealPlaced ? 1 : 0) + '/1');
    r3.ok = isT ? (s.pages.length >= RL.PAGE_TOTAL && !!s.flags.secretPlaced) : !!s.flags.sealPlaced;
    var r4 = row('<rect x="-12" y="-20" width="24" height="40" rx="2" fill="#e8dfc2" stroke="#2b2418" stroke-width="3"/><path d="M -6 -8 L 6 -8 M -6 0 L 6 0 M -6 8 L 4 8" stroke="#5b4a2e" stroke-width="2.5"/>', s.pages.length + '/' + RL.PAGE_TOTAL);
    r4.ok = s.pages.length >= RL.PAGE_TOTAL;
    return [r1, r2, r3, r4];
  };

  RL.INTRO_LINES = [
    { who: 'narr', text: '冰面开了，白鸦死在巢里。' },
    { who: 'narr', text: '每一枚蛋都是空的。' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
