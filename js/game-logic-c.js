/* 《白巢》特写版：组合、机关奖励、分级里程碑提示、结局条件与透镜保护钩子 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  function say(t) { return RL.evSay(t); }

  RL.COMBO_LIST = [
    { a: 'brass_rim', b: 'amber_stone', run: function (s) { RL.take(s, 'brass_rim'); RL.take(s, 'amber_stone'); RL.give(s, 'lens_blank'); return RL.evLines([RL.pickupLine('lens_blank')]); } },
    { a: 'dry_seed', b: 'nutrient', run: function (s) { RL.take(s, 'dry_seed'); RL.take(s, 'nutrient'); RL.give(s, 'seed_paste'); return RL.evLines([RL.pickupLine('seed_paste')]); } },
    { a: 'beeswax', b: 'white_feather', run: function (s) { RL.take(s, 'beeswax'); RL.take(s, 'white_feather'); RL.give(s, 'bound_feather'); return RL.evLines([RL.pickupLine('bound_feather')]); } }
  ];

  RL.PZ_REWARDS = {
    sp_gears: function (s) { RL.revealLoot(s, 'pz_gears', ['gear_part']); return say('齿轮台暗舱弹开了。'); },
    sp_sort: function (s) { RL.revealLoot(s, 'pz_sort', ['nutrient']); return say('四色育液流进了净瓶。'); },
    sp_eq: function (s) { RL.revealLoot(s, 'pz_eq', ['beeswax']); return say('方程柜暗舱滚出一块蜂蜡。'); },
    sp_tilt: function (s) { s.flags.ventOpen = true; return say('排风扇转起来，吹开了里间南墙的油布。'); },
    sp_seg: function (s) {
      s.flags.growLightOn = true;
      var ev = say('生长灯全亮了，苗床亮起暖光。');
      var b = RL.tryBloom ? RL.tryBloom(s) : null;
      if (b) ev = ev.concat(b);
      return ev;
    },
    sp_fold: function (s) {
      var ev = say('纸鹤展开，折出一页手记。');
      RL.pushPageNote(s, ev, 5);
      return ev;
    }
  };

  RL.CLAIM_ITEM_HOOKS = {
    amber_lens: function (s) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '琥珀虫镜', '右上角「灵视」开关可切换虫镜显影，照出隐藏虫迹。');
    }
  };

  function plDone(s) { return ['sp_sort', 'sp_fold', 'sp_gears', 'sp_tilt', 'sp_seg', 'sp_eq'].every(function (k) { return !!s.flags['pzDone_' + k]; }); }
  function plCount(s) { var n = 0; ['sp_sort', 'sp_fold', 'sp_gears', 'sp_tilt', 'sp_seg', 'sp_eq'].forEach(function (k) { if (s.flags['pzDone_' + k]) n++; }); return n; }

  // 里程碑按推进逻辑排列，全部用持久 flag / pages 判断 done，不会因工具消耗倒退
  RL.MILESTONES = [
    { room: 'outer', done: function (s) { return !!s.flags.cuCl_cab_tall_d0_brass_rim; }, h1: '先开你正对面这台白漆高立柜。', h2: '空手点外厅北墙的高立柜拉近镜头，长按上格抽屉面板别松手拉开，点里面的镜框。', h3: '点高立柜进特写 → 按住上抽屉约半秒拉开 → 点黄铜镜框收入右侧背包 → 点下方 ↓ 回房间。' },
    { room: 'outer', done: function (s) { return !!s.flags.pzDone_sp_sort && s.flags.looted_pz_sort_nutrient; }, h1: '外厅南墙的分液架把四色药水分开。', h2: '去外厅南墙解分液架，解开暗舱会露出育液，再点一下 ▼ 才收进包。', h3: '在外厅南墙解开分液架机关，随后再点一次机台领走「四色育液」。' },
    { room: 'outer', done: function (s) { return !!s.flags.cuCl_cab_shoes_d0_dry_seed; }, h1: '外厅东墙门边的鞋柜里有一颗种子。', h2: '外厅东墙矮鞋柜，特写后拉上面那个抽屉（下面那格是空的）。', h3: '鞋柜上抽屉 d0 里藏着干种子，下抽屉是空的；长按上抽屉拉开点种子。' },
    { room: 'outer', done: function (s) { return s.flags.seedPlanted; }, h1: '干种子和营养液要在右侧背包里先混合。', h2: '点右侧背包的干种子再点育液（或反序）合成浸种糊，拿去里间东墙苗床种下。', h3: '合成「浸种糊」，拿它去里间东墙点生长苗床种下。' },
    { room: 'inner', done: function (s) { return s.flags.growLightOn; }, h1: '里间东墙苗床头顶的灯管还没亮。', h2: '里间东墙灯管板机关解开后会点亮暖色生长灯。', h3: '解开里间东墙的灯管板拼纹机关（sp_seg），生长灯就会亮起。' },
    { room: 'inner', done: function (s) { return s.flags.heartPlaced; }, h1: '把开出来的白髓种核放进祭坛主座。', h2: '种下浸种糊且生长灯亮后苗床会开出种核（记得亲手点收），拿去里间西墙四相祭坛点主座安放。', h3: '种核在苗床以 ▼ 露出需点收；选中背包里的种核再点里间西墙中央四相祭坛安放。' },
    { room: 'inner', prereq: function (s) { return s.flags.heartPlaced && plDone(s) && !s.flags.endingSeen_normal; }, done: function (s) { return !!s.flags.endingSeen_normal; }, h1: '破壳必须先经历一次「封存」。', h2: '去点祭坛选「封存」走完普通结局，结算卡点「回到门前」，回来后祭坛上会出现新东西。', h3: '现在点祭坛选「封存」看普通结局，然后点结算卡「回到门前」，点祭坛上的 ▼ 拿寒髓。' },
    { room: 'inner', prereq: function (s) { return !!s.flags.afterSeal; }, done: function (s) { return !!s.flags.hatchlingBorn; }, h1: '封存留下的寒髓能孵出白鸦。', h2: '在祭坛拿寒髓结晶 → 去外厅南墙石水槽淬成醒鸦露（点 ▼ 收）→ 回里间北墙浇进玻璃孵化箱。', h3: '步骤：祭坛点 ▼ 拿寒髓 → 外厅南墙水槽用寒髓淬露再点 ▼ 收醒鸦露 → 里间北墙孵化箱用醒鸦露孵出白鸦。' },
    { room: 'any', prereq: function (s) { return s.flags.heartPlaced; }, done: function (s) { return s.flags.heartPlaced && plDone(s); }, h1: '种核已归位，还差六座机关没全解开。', h2: '两间屋子各有一到三座机关台（齿轮、分液、折纸、滚珠、灯管、方程），全解才能开普通结局。', h3: '普通结局需要 6 个机关全部解开（pzDone），然后点里间西墙祭坛空手选「封存」。' },
    { room: 'any', prereq: function (s) { return s.flags.heartPlaced && plDone(s) && !s.flags.endingSeen_normal; }, done: function (s) { return !!s.flags.endingSeen_normal; }, h1: '去里间西墙祭坛先做一次「封存」。', h2: '破壳要先封存回来才能触发。点祭坛选「封存」，结算卡点「回到门前」，再在祭坛收新露出的寒髓。', h3: '先选 normal「封存」通关普通结局 → 回门前 → 拿寒髓到外厅南墙水槽淬露 → 到里间北墙孵化箱孵白鸦。' },
    { room: 'any', prereq: function (s) { return !!s.flags.afterSeal; }, done: function (s) { return !!s.flags.hatchlingBorn; }, h1: '完成封后仪式才能点亮破壳。', h2: '祭坛收寒髓结晶，到外厅南墙石水槽淬成醒鸦露收进瓶，再回里间北墙玻璃孵化箱浇露孵出白鸦。', h3: '寒髓→外厅南水槽淬炼→收醒鸦露→里间北孵化箱浇露（hatchlingBorn=true）后再回祭坛选破壳。' },
    { room: 'any', done: function (s) { return s.flags.lensUnlocked || RL.has(s, 'amber_lens'); }, h1: '想做琥珀虫镜，先凑镜框和琥珀，还要修好磨镜机。', h2: '镜框在外厅高立柜、琥珀在里间孵化立柜（都是长按拉开）；齿轮由外厅北墙齿轮台露出，装到磨镜台上。', h3: '镜框+琥珀合成透镜粗胚；齿轮台得齿轮装进外厅西墙磨镜台，再放镜胚打磨即得虫镜。' },
    { room: 'any', done: function (s) { return s.flags.looted_hs_dbox_white_feather || s.flags.sealPlaced; }, h1: '密码铜匣的三位密码藏在虫迹墙里。', h2: '开启右上角灵视（琥珀虫镜）看外厅西墙虫迹暗墙的三组点数。', h3: '虫迹点阵是 5、2、8。在外厅西墙点开密码铜匣拨到 528，再点暗舱 ▼ 领白鸦羽。' },
    { room: 'any', done: function (s) { return s.flags.looted_pz_eq_beeswax || s.flags.sealPlaced; }, h1: '蜂蜡在里间的方程柜里。', h2: '里间南墙中间的符号方程锁柜，解开图形方程后暗舱露出蜂蜡，再点一下收走。', h3: '解开里间南墙方程柜（sp_eq），再点机台领蜂蜡块。' },
    { room: 'any', done: function (s) { return s.flags.sealPlaced; }, h1: '蜡封羽印要白羽加蜂蜡。', h2: '右侧背包里把蜂蜡和白鸦羽点在一起合成蜡封羽印，拿去里间西墙祭坛左侧羽槽。', h3: '合成 bound_feather 后，选中它点里间西墙左侧羽槽安放。' },
    { room: 'inner', done: function (s) { return s.flags.ventOpen; }, h1: '里间南墙的羽符箱被油布压着。', h2: '里间北墙滚珠温控台（双珠滚珠机关）解开后排风扇会吹开油布。', h3: '解开里间北墙滚珠盘（sp_tilt），里间南墙油布就会吹开露出壁画和羽符箱。' },
    { room: 'inner', done: function (s) { return s.flags.looted_hs_sbox_small_key || s.flags.wallboxUnlocked; }, h1: '羽符箱密码就是壁画上从左到右的三样符号。', h2: '看里间南墙吹开油布露出的壁画：弯月、波浪、太阳。点羽符箱拨成这三样。', h3: 'slock 依次拨成 moon（弯月）、wave（波浪）、sun（太阳）后点钥匙，再点箱子领小铜钥。' },
    { room: 'any', done: function (s) { return s.flags.wallboxUnlocked; }, h1: '里间南墙右边那只挂锁铁盒，得在特写里开锁。', h2: '空手点挂锁铁盒拉近 → 右侧背包选小铜钥 → 点铁盒上方的挂锁（或进特写前直接用钥匙点铁盒）。', h3: '选中 small_key 后点铁盒挂锁即可解锁（小铜钥会自动收掉），随后长按拉开抽屉。' },
    { room: 'any', done: function (s) { return s.flags.sigilPlaced; }, h1: '羽纹秘印要嵌进祭坛右侧暗槽。', h2: '打开里间南墙挂锁铁盒，里面除了秘印还有一张残页，两个都点走，再把秘印拿去里间西墙右暗槽。', h3: '铁盒里收走 secret_sigil 后，在里间西墙选中秘印点右侧暗槽（hs_sigil_slot）安放。' },
    { room: 'any', done: function (s) { return s.pages.length >= 5; }, h1: '五张残页分别藏在抽屉、密码旁和折纸里。', h2: '高立柜上抽屉（残页1）、孵化立柜上抽屉（残页2）、挂锁铁盒（残页3）、外厅矮木柜（残页4）、折纸台（残页5）。', h3: '残页位置：1 外厅高立柜、2 里间孵化立柜、3 里间挂锁铁盒（小铜钥开）、4 外厅分液矮木柜、5 解开折纸台机关自动获得。' },
    { room: 'any', prereq: function (s) { return !!s.flags.hatchlingBorn; }, done: function (s) { return !!s.flags.endingSeen_true; }, h1: '白鸦已孵出，看清单还差哪项就去补哪项。', h2: '点里间西墙四相祭坛选「破壳」标签看真实清单：5 残页、左羽印（蜡封羽）、右秘印都要齐。', h3: '条件：先封存回来 + 醒鸦露孵白鸦 + 5 残页 + 左羽槽蜡封羽印 + 右暗槽羽纹秘印；全绿后点祭坛「破壳」。' }
  ];

  // 从普通结局点「回到门前」才触发的世界变化：祭坛渗出寒髓结晶（reveal→claim）
  RL.ON_RETURN_ENDING_GAME = function (s) {
    s.flags.afterSeal = true;
    RL.revealLoot(s, 'hs_altar', ['cold_marrow']);
  };
  RL.ON_RETURN_ENDING_LINES = function (s) {
    return s.flags.hatchlingBorn
      ? [{ who: 'narr', text: '檐下白鸦在等你。' }]
      : [{ who: 'narr', text: '铅盒裂了一道细缝。' }, { who: 'narr', text: '祭坛上渗出一点寒光。' }];
  };

  RL.ENDING_CHECK = function (s, which) {
    if (which === 'normal') return { ok: plDone(s) && !!s.flags.heartPlaced };
    return {
      ok: plDone(s) && !!s.flags.heartPlaced && !!s.flags.afterSeal && !!s.flags.hatchlingBorn &&
          s.pages.length >= 5 && !!s.flags.sealPlaced && !!s.flags.sigilPlaced
    };
  };
  RL.endingRequirements = function (s, which) {
    function row(ic, lbl, num, ok) {
      return { html: ic + '<span class="end-lbl">' + lbl + '</span>' + (num ? '<span class="end-num">' + num + '</span>' : ''), ok: !!ok };
    }
    var gearIc = '<svg viewBox="0 0 40 40" width="28" height="28"><circle cx="20" cy="20" r="12" fill="#c99a4b" stroke="#1d1407" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="#1d1407"/></svg>';
    var cubeIc = '<svg viewBox="0 0 40 40" width="28" height="28"><polygon points="20,5 33,13 33,27 20,35 7,27 7,13" fill="#eef4f2" stroke="#1d1407" stroke-width="2.5"/></svg>';
    if (which !== 'true') {
      return [
        row(gearIc, '六座机关', plCount(s) + '/6', plDone(s)),
        row(cubeIc, '白髓种核入祭座', s.flags.heartPlaced ? '1/1' : '0/1', !!s.flags.heartPlaced)
      ];
    }
    var loopIc = '<svg viewBox="0 0 40 40" width="28" height="28"><circle cx="20" cy="20" r="12" fill="none" stroke="#f0cf7c" stroke-width="3"/><polygon points="33,20 24,14 24,26" fill="#f0cf7c"/></svg>';
    var eggIc = '<svg viewBox="0 0 40 40" width="28" height="28"><ellipse cx="20" cy="21" rx="11" ry="14" fill="#f4efe2" stroke="#3b2b14" stroke-width="2.5"/></svg>';
    var pageIc2 = '<svg viewBox="0 0 40 40" width="28" height="28"><rect x="9" y="6" width="22" height="28" rx="2" fill="#efe3c2" stroke="#3b2b14" stroke-width="2.5"/></svg>';
    var feIc = '<svg viewBox="0 0 40 40" width="28" height="28"><path d="M 20 5 C 32 12 30 28 20 36 C 10 28 8 12 20 5 Z" fill="#f0cf7c" stroke="#3b2b14" stroke-width="2.5"/></svg>';
    var pN = s.pages.length, sN = (s.flags.sealPlaced ? 1 : 0) + (s.flags.sigilPlaced ? 1 : 0);
    return [
      row(loopIc, '先封存并回来一次', '', !!s.flags.afterSeal),
      row(eggIc, '醒鸦露孵出白鸦', '', !!s.flags.hatchlingBorn),
      row(pageIc2, '五张残页', pN + '/5', pN >= 5),
      row(feIc, '左羽印与右秘印', sN + '/2', sN === 2)
    ];
  };
})(typeof window !== 'undefined' ? window : globalThis);
