/* 《白巢》特写版交互 B：孵化里间 inner 四面（n/e/s/w）与苗床开花共享判定 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = RL.HANDLERS || {};
  function say(t) { return RL.evSay(t); }

  // 三条件独立持久 flag（种糊已种、生长灯已亮），达成即开花露出种核；任意先后顺序都不死锁
  RL.tryBloom = function (s) {
    if (!s.flags.seedPlanted || !s.flags.growLightOn || s.flags.seedHeartRevealed) return null;
    s.flags.seedHeartRevealed = true;
    RL.revealLoot(s, 'hs_bed', ['seed_heart']);
    return say('巨花开了，托出一枚白核。');
  };

  RL.HANDLERS.inner_n = function (s, id, item) {
    if (id === 'cab_incub') return root.RL.zoomCabFallback(s, id, item);
    if (id === 'pz_tilt') {
      if (!s.flags.pzDone_sp_tilt) return RL.evModal('sp_tilt');
      return null;
    }
    if (id === 'hs_incubator') {
      if (item === 'dew_wake') {
        if (s.flags.hatchlingBorn) return say('白鸦已经孵出来了。');
        RL.take(s, 'dew_wake'); s.flags.hatchlingBorn = true;
        RL.sweepTools(s);
        return say('醒鸦露落进蛋壳——一只白鸦破壳探出头！');
      }
      if (item === 'cold_marrow') return say('寒髓太硬，先去外厅南墙水槽淬成露。');
      if (item) return say('孵化箱用不上这个。');
      if (s.flags.hatchlingBorn) return say('幼雏抖了抖翅膀，望向四相之门。');
      if (s.flags.afterSeal) return say('箱里的白蛋在等一滴活水。');
      return say(s.flags.ventOpen ? '排风扇吹着，蛋壳轻轻的响。' : '箱里白蛋动了一下，又停了。');
    }
    return null;
  };

  RL.HANDLERS.inner_e = function (s, id, item) {
    if (id === 'cab_herb_pot') return root.RL.zoomCabFallback(s, id, item);
    if (id === 'pz_seg') {
      if (!s.flags.pzDone_sp_seg) return RL.evModal('sp_seg');
      return null;
    }
    if (id === 'hs_bed') {
      if (item === 'seed_paste') {
        if (s.flags.seedPlanted) return say('土里已经种了。');
        RL.take(s, 'seed_paste'); s.flags.seedPlanted = true;
        RL.sweepTools(s);
        var ev = say('种糊埋进了温土。');
        var bEv = RL.tryBloom(s);
        if (bEv) ev = ev.concat(bEv);
        return ev;
      }
      if (item) return say('苗床用不上这个。');
      if (!s.flags.seedPlanted) return say('苗床的土是温的，还空着。');
      if (!s.flags.growLightOn) return say('土里的芽顶着壳，头顶的灯还没亮。');
      var b2 = RL.tryBloom(s);
      if (b2) return b2;
      return say('花已经开过了。');
    }
    if (id === 'hs_can') {
      return say('浇水壶是空的，底都锈穿了。');
    }
    return null;
  };

  RL.HANDLERS.inner_s = function (s, id, item) {
    if (id === 'cab_wallbox') return root.RL.zoomCabFallback(s, id, item);
    if (id === 'pz_eq') {
      if (!s.flags.pzDone_sp_eq) return RL.evModal('sp_eq');
      return null;
    }
    if (id === 'hs_sbox') {
      if (item) return say('符箱不认这个。');
      if (!s.flags.ventOpen) return say('箱子被油布压着：去里间北墙把滚珠温控台解开，让排风扇吹开油布。');
      if (!s.flags.s1Open) return RL.evModal('slock', 's1');
      return null;
    }
    return null;
  };

  RL.HANDLERS.inner_w = function (s, id, item) {
    if (id === 'door_to_outer') {
      if (item) return say('门不用这个开。');
      return RL.evGoto('outer', 'outer_e', ['外厅凉气扑过来。']);
    }
    if (id === 'hs_feather_slot') {
      if (item === 'bound_feather') {
        if (s.flags.sealPlaced) return say('羽印已经安在槽里了。');
        RL.take(s, 'bound_feather'); s.flags.sealPlaced = true;
        RL.sweepTools(s);
        return say('蜡封白羽嵌进了左羽槽。');
      }
      if (item) return say('这槽只收蜡封的羽印。');
      return s.flags.sealPlaced ? say('左羽槽泛着微光。') : say('左侧羽槽空着，形状像一片封了蜡的羽毛。');
    }
    if (id === 'hs_sigil_slot') {
      if (item === 'secret_sigil') {
        if (s.flags.sigilPlaced) return say('秘印已经嵌在暗槽里。');
        RL.take(s, 'secret_sigil'); s.flags.sigilPlaced = true;
        RL.sweepTools(s);
        return say('羽纹秘印落进右暗槽，石门后传来一声轻响。');
      }
      if (item) return say('这暗槽只认羽纹秘印。');
      return s.flags.sigilPlaced ? say('右暗槽亮着细光。') : say('右侧暗槽刻着羽纹，空着。');
    }
    if (id === 'hs_altar') {
      if (item === 'seed_heart') {
        if (s.flags.heartPlaced) return say('白髓种核已经在主座上了。');
        RL.take(s, 'seed_heart'); s.flags.heartPlaced = true;
        RL.sweepTools(s);
        return say('白髓种核落进主座，四相之门亮了第一圈纹。');
      }
      if (item) return say('主座要的是白髓种核。');
      return [{ t: 'modal', id: 'confirmEnd', key: 'normal' }];
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
