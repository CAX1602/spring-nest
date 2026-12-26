/* 《白巢》场景交互 A：hall / incub / brew 三房 12 视角 + 共享助手 */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};

  RL._h = {
    mk: function (map) {
      return function (s, id, item) {
        var f = map[id];
        if (!f) return null;
        return f(s, item || null);
      };
    },
    say: function (t) {
      return function (s) { return RL.evSay(typeof t === 'function' ? t(s) : t); };
    },
    door: function (scene, view, line) {
      return function () { return RL.evGoto(scene, view, line ? [line] : null); };
    },
    pl: function (plKey, label) {
      return function (s, item) {
        if (item) return null;
        if (!s.flags['pzDone_' + plKey]) return RL.evModal(plKey);
        return RL.evSay(label || '机关已经咬合到位。');
      };
    },
    useTool: function (tool, flag, hsId, lootItems, line, postFn) {
      return function (s, item) {
        if (item === tool) {
          if (s.flags[flag]) return RL.evSay('这里已经处置好了。');
          RL.take(s, tool);
          s.flags[flag] = true;
          if (hsId && lootItems) RL.revealLoot(s, hsId, lootItems);
          return RL.evSay(line);
        }
        if (item) return null;
        if (postFn) return postFn(s);
        return RL.evSay(s.flags[flag] ? '已经处置好了。' : '这里还缺件称手的工具。');
      };
    },
    pageOnce: function (flag, n, line, afterLine) {
      return function (s, item) {
        if (item) return null;
        if (s.flags[flag]) return RL.evSay(afterLine || '这里已经翻过了。');
        s.flags[flag] = true;
        var ev = RL.evSay(line || '找到一页残纸。');
        RL.pushPageNote(s, ev, n);
        return ev;
      };
    },
    noteOnce: function (flag, noteId, title, text, line) {
      return function (s, item) {
        if (item) return null;
        if (!s.flags[flag]) { s.flags[flag] = true; RL.note(s, noteId, title, text); }
        return RL.evSay(line);
      };
    },
    lockNote: function (lockFlag, flag, noteId, title, text, line, afterLine) {
      return function (s, item) {
        if (item) return null;
        if (!s.flags[lockFlag]) return null;
        return RL._h.noteOnce(flag, noteId, title, text, line || afterLine || '里面空空的。')(s);
      };
    },
    lensNote: function (s) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '琥珀虫镜', '右上角「灵视」开关切换灵视，能显出虫迹点阵、古符与白羽秘印。');
    }
  };
  var H = RL._h, say = H.say;

  // ================= hall 白鸦门廊 =================
  RL.HANDLERS.hall_n = H.mk({
    door_h_inc: H.door('incub', 'incub_n', '推门进孵卵室。'),
    hall_clock: H.noteOnce('clockNoteGiven', 'note_clock', '停摆挂钟', '门廊挂钟停在 4 点 17 分，与心室铜牌上的 417 数字相互呼应。', '钟停在四点十七分。'),
    hall_bench: say(function (s) { return s.flags.featherCut ? '长椅上落着一根断羽梗。' : '绿绒长椅，坐过很多人。'; }),
    pz_gears: H.pl('sp_gears', '齿轮咬合着，动力送到了各房。'),
    hall_win: say('冰面化了，湖水还是黑的。'),
    hall_crest: say('门廊徽记：一圈白羽围着一枚蛋。')
  });

  RL.HANDLERS.hall_e = H.mk({
    npc_keeper: function (s, item) {
      if (item) return null;
      s.flags._npcN = (s.flags._npcN || 0) + 1;
      var t = s.flags._npcN % 2 === 1 ? '它不认蛋壳。' : '羽白，心未必白。';
      return RL.evLines([{ who: 'keeper', text: t }]);
    },
    hall_shelf: say('架上是旧的孵卵登记册，字迹被潮气泡开了。'),
    hall_winder: H.useTool('crank_handle', 'winderOn', 'hall_winder', ['brass_frame'], '发条咔哒上紧，暗格弹开了。', function (s) {
      return RL.evSay(s.flags.winderOn ? '上链机转得很稳。' : '上链机空着轴心，缺一把发条把手。');
    }),
    hall_specimen: H.useTool('shears', 'featherCut', 'hall_specimen', ['white_feather'], '剪下一根白鸦胸羽。', function (s) {
      return RL.evSay(s.flags.featherCut ? '标本胸口秃了一块。' : '白鸦胸羽长得很紧，得用剪羽剪。');
    }),
    hall_frame: H.pageOnce('got_p4', 4, '画框后夹着一页残纸。', '画框后只剩两枚锈钉。'),
    door_h_brew: H.door('brew', 'brew_n', '推门进分液室。')
  });

  RL.HANDLERS.hall_s = H.mk({
    hall_chart: say('旧图：蛋壳裂在春分，方块落在湖心。'),
    hall_crate: say('木箱钉死了，里面是干草。'),
    hall_boiler: say(function (s) { return s.flags['pzDone_sp_gears'] ? '锅炉压力上来了。' : '压力表指针垂着，动力柜没合上。'; }),
    hall_jars: say('罐子里泡着蛋壳膜。'),
    hall_win_s: say('窗外雾气贴着水面走。')
  });

  RL.HANDLERS.hall_w = H.mk({
    hall_mirror: say('铜框镜里，白灰泥墙显得更冷了。'),
    hall_cab: function (s, item) {
      if (item) return null;
      if (!s.flags.dl_cab_open) return RL.evModal('dlock', 'd1');
      return H.noteOnce('d1NoteGiven', 'note_d1', '暗柜刻痕', '柜底刻着：巢以白覆黑，春序藏于 417。', '柜底刻着一行小字。')(s);
    },
    hall_valve: say(function (s) { return s.flags.sortFlowOn ? '管子里的药液开始流动了。' : '阀轮锈住了，管道空响。'; }),
    hall_clue_d1: say(function (s) { return s.lensOn ? '虫迹在镜下聚成三簇点。' : '墙上只有几道模糊的爬痕。'; })
  });

  // ================= incub 孵卵室 =================
  RL.HANDLERS.incub_n = H.mk({
    door_inc_h: H.door('hall', 'hall_n', '回到白鸦门廊。'),
    incub_thermo: say(function (s) { return s.flags.incubWarm ? '温度计爬到了红线以上。' : '水银柱缩在最底下。'; }),
    incub_tray: say('蛋托里的蛋都凉透了。'),
    pz_tilt: H.pl('sp_tilt', '双珠归位，温控台低声嗡鸣。'),
    incub_win: say('能看见湖对岸光秃秃的柳枝。'),
    incub_d2_clue: H.noteOnce('d2ClueNote', 'note_d2_clue', '孔眼铜牌', '孵房北墙铜牌三簇孔眼数：2、8、5。', '铜牌三簇孔眼：二、八、五。')
  });

  RL.HANDLERS.incub_e = H.mk({
    incub_pod: say('玻璃罩里空荡荡的，垫着碎蛋壳。'),
    incub_cage: say('笼里那只白鸟把眼睛闭上了。'),
    incub_drawer: say('抽屉里全是标签，写着同一个编号。'),
    incub_heater: say(function (s) { return s.flags['pzDone_sp_tilt'] ? '炉膛里烧着暗红的炭。' : '炉膛冰冷，风门打不开。'; }),
    incub_jars: say('泡着未成形的小爪。')
  });

  RL.HANDLERS.incub_s = H.mk({
    incub_sink: say('铁盆里积着融雪水。'),
    incub_poster: say('图上画着破壳，破壳处涂成了一团白。'),
    incub_basket: say('一筐碎壳，捡不出完整的。'),
    incub_shelf: say('柜子里只有旧纱布。'),
    door_inc_herb: H.door('herb', 'herb_n', '推门进暖房。')
  });

  RL.HANDLERS.incub_w = H.mk({
    incub_tank: say('高位水箱滴着水，管线通向暖房。'),
    incub_apron: say('麻布围裙上印着深色羽渍。'),
    incub_gauge: say('三只气压表，指针都指着零。'),
    incub_box: function (s, item) {
      if (item) return null;
      if (!s.flags.dl_box_open) return RL.evModal('dlock', 'd2');
      if (!s.flags.got_p1) {
        s.flags.got_p1 = true;
        var ev = RL.evSay('铁盒底层压着一页残纸。');
        RL.pushPageNote(s, ev, 1);
        return ev;
      }
      return RL.evSay('铁盒空了。');
    }
  });

  // ================= brew 分液室 =================
  RL.HANDLERS.brew_n = H.mk({
    door_brew_h: H.door('hall', 'hall_e', '回到门廊东侧。'),
    brew_valves: say('四色管路：青、红、黄、紫，通向各房。'),
    brew_bottles: say('试剂瓶都空了，标签褪色。'),
    pz_sort: H.pl('sp_sort', '四色药液各归其管。'),
    brew_pipes_e: say('铜管接缝处凝着水珠。'),
    brew_cab: say('药柜里只剩一股苦味。')
  });

  RL.HANDLERS.brew_s = H.mk({
    brew_win: say('窗外的湖平线上没有船。'),
    brew_barrel: say('铁箍桶里晃着半桶清水。'),
    brew_still: say('蒸馏器蛇管里留着残液。'),
    brew_shelf: say('滤纸堆得整整齐齐。'),
    door_brew_study: H.door('study', 'study_n', '推门进标本书房。')
  });

  RL.HANDLERS.brew_w = H.mk({
    brew_vat: H.useTool('glass_pipette', 'pipetteUsed', 'brew_vat', ['pure_serum'], '吸管抽满一瓶净育液。', function (s) {
      return RL.evSay(s.flags.pipetteUsed ? '培养槽里的原液已经取过了。' : '槽里浮着一层净育液，徒手碰不得。');
    }),
    brew_chart: H.noteOnce('brewChartNote', 'note_brew', '配液便签', '净育液可泡胀枯种；琥珀原石配铜镜框可磨灵视镜。', '便签画着种子遇液膨胀。'),
    brew_taps: say('龙头拧开只有空气。'),
    brew_crate_f: say('木箱里是成捆的空瓶木托。')
  });

  RL.HANDLERS.brew_e = H.mk({
    brew_apron: say('橡胶围裙硬得像壳。'),
    brew_win_e: say('玻璃上全是水汽凝成的虫迹。'),
    brew_bench: say('长椅缝里卡着半截玻璃棒。'),
    brew_filter: say('压滤机滤布干透了。'),
    brew_jars_f: say('广口瓶里泡着白色根须。')
  });
})(typeof window !== 'undefined' ? window : globalThis);
