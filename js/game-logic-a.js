/* 《白巢》特写版交互 A：白鸦外厅 outer 四面（n/e/s/w） */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = RL.HANDLERS || {};
  function say(t) { return RL.evSay(t); }

  // 所有特写柜若玩家拿着道具在房间点它：统一交给场景物品分支处理（空手点已在引擎层拦截进特写）
  function zoomCabFallback(s, id, item) {
    if (!item) return null;
    if (id === 'cab_wallbox' && item === 'small_key') {
      var r = RL.cuUnlockWithItem(s, 'cab_wallbox', 'small_key');
      var ev = r.events || [];
      if (r.ok) ev.push({ t: 'closeup', id: 'cab_wallbox' }); // 钥匙开完锁顺势拉近柜子
      return ev;
    }
    return say('空手点柜子才能拉开抽屉。');
  }
  RL.zoomCabFallback = zoomCabFallback;

  RL.HANDLERS.outer_n = function (s, id, item) {
    if (id === 'cab_tall') return zoomCabFallback(s, id, item);
    if (id === 'pz_gears') {
      if (!s.flags.pzDone_sp_gears) return RL.evModal('sp_gears');
      return null; // 若有机台露出物已在引擎层优先领走；全拿完无额外交互
    }
    if (id === 'hs_hook') {
      if (item) return say('挂不上这里。');
      return say('外袍早被拿走了。');
    }
    if (id === 'hs_stove') {
      if (item) return say('炉子用不上这个。');
      return say(s.flags.pzDone_sp_gears ? '暖气管开始热了。' : '炉膛还是凉的。');
    }
    return null;
  };

  RL.HANDLERS.outer_e = function (s, id, item) {
    if (id === 'cab_shoes') return zoomCabFallback(s, id, item);
    if (id === 'door_to_inner') {
      if (item) return say('门不用这个开。');
      return RL.evGoto('inner', 'inner_w', ['里间暖灯亮着。']);
    }
    if (id === 'hs_door_plaque') {
      return say('铜牌刻着暖灯苗床：里面就是孵化里间。');
    }
    return null;
  };

  RL.HANDLERS.outer_s = function (s, id, item) {
    if (id === 'cab_brew' || id === 'cab_iron_mini') return zoomCabFallback(s, id, item);
    if (id === 'pz_sort') {
      if (!s.flags.pzDone_sp_sort) return RL.evModal('sp_sort');
      return null;
    }
    if (id === 'hs_sink') {
      if (item === 'clean_cup') return null;
      if (item) return say('水槽不用这个。');
      return say('水是从湖里引来的。');
    }
    return null;
  };

  RL.HANDLERS.outer_w = function (s, id, item) {
    if (id === 'cab_desk') return zoomCabFallback(s, id, item);
    if (id === 'pz_fold') {
      if (!s.flags.pzDone_sp_fold) return RL.evModal('sp_fold');
      return null;
    }
    if (id === 'hs_dbox') {
      if (item) return say('密码匣要拨对三位数。');
      if (!s.flags.d1Open) return RL.evModal('dlock', 'd1');
      return null;
    }
    if (id === 'hs_bugwall') {
      if (s.lensOn || RL.has(s, 'amber_lens')) {
        return say('三排虫迹点：5、2、8。');
      }
      return say('只有浅虫斑，肉眼看不清。');
    }
    if (id === 'hs_grinder') {
      if (item === 'gear_part') {
        if (s.flags.grinderFixed) return say('转轮已经装好了。');
        RL.take(s, 'gear_part'); s.flags.grinderFixed = true;
        return say('齿轮咬合上了，磨轮能转了。');
      }
      if (item === 'lens_blank') {
        if (!s.flags.grinderFixed) return say('磨轮缺个传动齿轮，空转不了。');
        RL.take(s, 'lens_blank'); RL.give(s, 'amber_lens');
        s.flags.lensUnlocked = true;
        RL.note(s, 'lens_note', '琥珀虫镜', '右上角「灵视」开关可让虫镜显影，照出隐藏的虫迹。');
        RL.CLAIM_ITEM_HOOKS && RL.CLAIM_ITEM_HOOKS.amber_lens && RL.CLAIM_ITEM_HOOKS.amber_lens(s, []);
        return RL.evLines([RL.pickupLine('amber_lens')]);
      }
      if (item) return say('磨不了这个。');
      if (!s.flags.grinderFixed) return say('砂轮是死的，轴上空了一块齿轮位。');
      if (s.flags.pzDone_sp_gears || RL.has(s, 'gear_part')) return say('磨轮修好了，放上透镜粗胚就能磨。');
      return say('磨镜机空转着，能磨透光的石头。');
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
