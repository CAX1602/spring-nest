/* 《白巢》场景交互 B：herb / study / vault 三房 12 视角 */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var H = RL._h, say = H.say;

  function bloomFlower(s) {
    s.flags.flowerBloom = true;
    RL.revealLoot(s, 'herb_bed', ['dew_core']);
  }

  // ================= herb 暖房 =================
  RL.HANDLERS.herb_n = H.mk({
    door_herb_inc: H.door('incub', 'incub_s', '回到孵卵室南墙。'),
    herb_lamp_row: say(function (s) { return s.flags.growLightOn ? '暖房生长灯全亮了。' : '一排生长灯管，灯丝是暗的。'; }),
    herb_pots: say('盆里大多是阔叶藤，只有一盆枯枝。'),
    pz_seg: H.pl('sp_seg', '灯管阵拼出了完整光纹，暖房亮了。'),
    herb_win: say('玻璃顶外透进一点稀薄的春日。'),
    herb_cab: say('种子柜里全是空纸袋。')
  });

  RL.HANDLERS.herb_s = H.mk({
    herb_vine: say('藤蔓顺着铁架往上爬，像在找光。'),
    herb_mist: say('喷雾管里残着水珠。'),
    herb_bed: function (s, item) {
      if (item === 'swollen_seed') {
        if (s.flags.seedPlanted) return RL.evSay('苗床里已经种下了。');
        RL.take(s, 'swollen_seed');
        s.flags.seedPlanted = true;
        if (s.flags.growLightOn) { bloomFlower(s); return RL.evSay('种子破土，白花在光里开了！'); }
        return RL.evSay('种下去了，可暖房的光不够。');
      }
      if (item) return null;
      if (s.flags.seedPlanted && !s.flags.flowerBloom && s.flags.growLightOn) {
        bloomFlower(s);
        return RL.evSay('光一照，巨花猛地绽开了。');
      }
      if (s.flags.flowerBloom) return RL.evSay('巨花的花瓣已经合成了巢。');
      if (s.flags.seedPlanted) return RL.evSay('嫩芽缩在土里，缺生长灯。');
      return RL.evSay('苗床空着，土是温的，能种东西。');
    },
    herb_tank: say('暖水顺着铁管流向苗床底部。'),
    door_herb_study: H.door('study', 'study_s', '推门进标本书房。')
  });

  RL.HANDLERS.herb_w = H.mk({
    herb_cab_a: say('柜子里是干花标本，一碰就碎。'),
    herb_frame: H.pageOnce('got_p2', 2, '挂画背后塞着一页残纸。', '画框后没有别的东西了。'),
    herb_ferns: say('蕨叶背面密密麻麻全是孢子点。'),
    herb_jars: say('玻璃罐里装着去年收的种子。'),
    herb_grow_clue: H.noteOnce('growClueNote', 'note_grow', '暖房种植图', '图中苗床旁画着太阳与灯管：须先点亮生长灯阵（灯管板），种下饱种才会开出巨花。', '图上画着：灯亮，花才开。')
  });

  RL.HANDLERS.herb_e = H.mk({
    herb_pot_a: say('高大的盆栽遮住了半面墙。'),
    herb_tools_c: say('铲子、水壶，壶嘴堵住了。'),
    herb_hive: say(function (s) { return s.flags['pzDone_sp_seg'] ? '蜂箱里取过蜂蜡了。' : '木蜂箱暖烘烘的，里面封着蜂蜡。'; }),
    herb_bench_f: say('长椅上落了一层薄薄的花粉。')
  });

  // ================= study 标本书房 =================
  RL.HANDLERS.study_n = H.mk({
    door_study_brew: H.door('brew', 'brew_s', '回到分液室南墙。'),
    study_shelf_b: say('书脊上写着《羽目》《卵志》《湖底》。'),
    study_desk_c: say('摊开的笔记只画着半只翅膀。'),
    pz_fold: H.pl('sp_fold', '折翼图案拼合，台底暗格弹开。'),
    study_win: say('窗外树枝上蹲着一只真乌鸦，看着你。'),
    study_bookcase: say('整面墙的书，书页都发脆了。')
  });

  RL.HANDLERS.study_e = H.mk({
    study_cab_a: say('标本柜里陈列着鸟喙与骨钉。'),
    study_skull: say('画框里的头骨裂了一道缝。'),
    study_grind: function (s, item) {
      if (item === 'lens_blank') {
        if (s.flags.lensUnlocked) return RL.evSay('镜胚已经磨好了。');
        RL.take(s, 'lens_blank');
        RL.give(s, 'amber_lens');
        H.lensNote(s);
        return RL.evLines([RL.pickupLine('amber_lens')]);
      }
      if (item === 'amber_lens') return RL.evSay('镜面已经够亮了。');
      if (item) return null;
      return RL.evSay(s.flags.lensUnlocked ? '磨盘还在惯性里转。' : '砂轮磨镜台空着，缺一块琥珀镜胚。');
    },
    study_case_d: say('玻璃柜里摆着折好的纸鸟。'),
    door_study_vault: function (s, item) {
      if (item === 'brass_key') {
        if (s.flags.vaultDoorOpen) return RL.evSay('侧门已经开了。');
        RL.take(s, 'brass_key');
        s.flags.vaultDoorOpen = true;
        return RL.evSay('黄铜锁开了，心室侧门松动了。');
      }
      if (item) return null;
      if (!s.flags.vaultDoorOpen) return RL.evSay('侧门锁着，要一把黄铜钥匙。');
      return RL.evGoto('vault', 'vault_n', ['门后静得能听见呼吸。']);
    }
  });

  RL.HANDLERS.study_s = H.mk({
    study_stool: say('椅腿上缠着旧棉线。'),
    study_table_s: say('蜡烛泪把桌面封住了。'),
    study_globe: say('地球仪上的湖被指甲抠出了一道沟。'),
    study_shelf_f: say('书架最下层摆着白布裹着的盒子。'),
    door_study_herb: H.door('herb', 'herb_s', '回到暖房南墙。')
  });

  RL.HANDLERS.study_w = H.mk({
    study_frame_w: say('旋涡画看得久了让人头晕。'),
    study_nook: say('砚台里的墨早就干透了。'),
    study_clue_s1: say(function (s) { return s.lensOn ? '镜下浮出三枚古符，由左向右排列。' : '铜牌光溜溜的，什么也没有。'; }),
    study_sbox: function (s, item) {
      if (item) return null;
      if (!s.flags.sl_sbox_open) return RL.evModal('slock', 's1');
      if (!s.flags.got_p3) {
        s.flags.got_p3 = true;
        var ev = RL.evSay('符龛深处藏着一页残纸。');
        RL.pushPageNote(s, ev, 3);
        return ev;
      }
      return RL.evSay('符龛空了。');
    }
  });

  // ================= vault 心室 =================
  RL.HANDLERS.vault_n = H.mk({
    door_vault_study: H.door('study', 'study_e', '走回书房东墙。'),
    vault_plate417: H.noteOnce('code417Given', 'note_417', '春相密符', '心室北墙铜牌刻着三位密符 417，旁配四、一、七三组点阵。', '铜牌上刻着大大的 417。'),
    vault_offering_table: say('石桌上铺着白布，布边绣着蛋形纹。'),
    pz_eq: H.pl('sp_eq', '方程式铜匣的锁舌全缩回去了。'),
    vault_lamp_e: say('青白灯火一动不动。'),
    vault_urn: say('石瓮很沉，里面像有回声。')
  });

  RL.HANDLERS.vault_s = H.mk({
    vault_mural: say('壁画上的白鸦没有眼睛。'),
    vault_nest: function (s, item) {
      if (item === 'dew_core') {
        if (s.flags.corePlaced) return RL.evSay('露核已经在卵座上了。');
        RL.take(s, 'dew_core');
        s.flags.corePlaced = true;
        return RL.evSay('白巢露核落进卵座，亮起柔和白光。');
      }
      if (item === 'wax_seal') {
        if (s.flags.sealPlaced) return RL.evSay('羽印已经封好了。');
        RL.take(s, 'wax_seal');
        s.flags.sealPlaced = true;
        return RL.evSay('蜡封羽印盖在白巢边缘。');
      }
      if (item) return null;
      if (!s.flags.corePlaced) return RL.evSay('卵座中央空着，像在等一枚露核。');
      if (!s.flags.sealPlaced) return RL.evSay('露核还缺一道蜡封羽印封缄。');
      return RL.evSay('白巢已经封好。');
    },
    vault_gate: function (s, item) {
      if (item === 'nest_key') {
        if (s.flags.gateKeyUsed) return RL.evSay('银巢钥已经开过门了。');
        RL.take(s, 'nest_key');
        s.flags.gateKeyUsed = true;
        return RL.evSay('银钥转动，四相之门亮起白光。');
      }
      if (item) return null;
      if (!s.flags.gateKeyUsed) return RL.evSay('四相之门紧闭着，门锁要一把银巢钥。');
      return RL.evModal('confirmEnd', 'normal');
    },
    vault_altar: function (s, item) {
      if (item === 'secret_sigil') {
        if (s.flags.secretPlaced) return RL.evSay('秘印已经在祭台上了。');
        RL.take(s, 'secret_sigil');
        s.flags.secretPlaced = true;
        return RL.evSay('白羽秘印嵌进凹槽，发出一声清鸣。');
      }
      if (item) return null;
      return RL.evSay(s.flags.secretPlaced ? '秘印正在祭台上发光。' : '祭台石面上有一道羽毛形凹槽。');
    }
  });

  RL.HANDLERS.vault_w = H.mk({
    vault_stele_a: say('石碑上的字被凿去了。'),
    vault_candles: H.useTool('tinderbox', 'candlesLit', null, null, '火绒一亮，三根长明烛点着了。', function (s) {
      return RL.evSay(s.flags.candlesLit ? '三簇烛火稳稳烧着。' : '三根白烛是冷的，缺火。');
    }),
    vault_sbox: function (s, item) {
      if (item) return null;
      if (!s.flags.sl_vault_open) return RL.evModal('slock', 's2');
      return H.noteOnce('noteS2Given', 'note_s2', '烛印暗格', '暗格里刻着：巢封则春止，羽归则门开。', '暗格里刻着：巢封则春止，羽归则门开。')(s);
    },
    vault_s2_clue: say(function (s) { return s.flags.candlesLit ? '烛火烤出三枚暗符，由左向右排列。' : '铜牌冰冷，上面只有一层烟灰。'; })
  });

  RL.HANDLERS.vault_e = H.mk({
    vault_egg_a: say('巨蛋上的裂纹像一张网。'),
    vault_book: H.pageOnce('got_p5', 5, '书架夹层里滑出一页残纸。', '书架空了。'),
    vault_cab_c: say('柜子里码着白色的石块。'),
    vault_sigil: function (s, item) {
      if (item) return null;
      if (!s.lensOn) return RL.evSay('一幅旧眼画，边缘有虫蛀的孔。');
      if (s.flags.secretTaken) return RL.evSay('墙上的白羽秘印已经被取走了。');
      s.flags.secretTaken = true;
      RL.give(s, 'secret_sigil');
      return RL.evLines([RL.pickupLine('secret_sigil')]);
    },
    vault_jar_f: say('罐子里封着一根金色羽毛。')
  });
})(typeof window !== 'undefined' ? window : globalThis);
