/* 《白巢》特写版声明式通关：普通结局 → 回门前 → 真结局（覆盖长按、空柜、锁柜、右背包折叠、读档、双结局） */
(function (root) {
  'use strict';
  var RL = root.RL;
  var S = [];
  function face(v) { S.push({ op: 'face', view: v }); }
  function hs(id, item) { S.push(item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }); }
  function cuE(id) { S.push({ op: 'cuEnter', id: id }); }
  function pull(key, expectLocked) { S.push(expectLocked ? { op: 'cuPull', key: key, expectLocked: true } : { op: 'cuPull', key: key }); }
  function take(key, id) { S.push(id !== undefined ? { op: 'cuTake', key: key, id: id } : { op: 'cuTake', key: key }); }
  function exit() { S.push({ op: 'cuExit' }); }
  function shot(name) { S.push({ op: 'shot', name: name }); }

  // ===== 外厅北墙：高立柜特写 + 长按 + 空抽屉 + 下拉箭头不自动恢复 =====
  cuE('cab_tall');
  pull('d0');
  take('d0', 'brass_rim');
  take('d0'); // 残页 1
  pull('d1'); // 下格全空抽屉
  shot('cu-open-and-empty-drawer');
  exit(); // 只有点 ↓ 才回房间
  hs('hs_stove');
  { const s0 = S.length; } // 保持结构清晰

  // 外厅东墙：鞋柜一有一空 + 门旁铜牌
  face('outer_e');
  cuE('cab_shoes');
  pull('d0'); take('d0', 'dry_seed');
  pull('d1');
  exit();
  hs('hs_door_plaque');

  // 外厅南墙：分液架解药、矮柜残页 4、单格全空小铁盒、水槽弱交互
  face('outer_s');
  hs('pz_sort'); S.push({ op: 'solve', id: 'sp_sort' }); hs('pz_sort');
  cuE('cab_brew'); pull('d0'); take('d0'); exit();
  cuE('cab_iron_mini'); pull('d0'); shot('cu-tiny-empty-box'); exit();
  hs('hs_sink');

  // 外厅西墙：折纸得残页 5、空书桌抽屉
  face('outer_w');
  hs('pz_fold'); S.push({ op: 'solve', id: 'sp_fold' });
  cuE('cab_desk'); pull('d0'); pull('d1'); shot('cu-desk-both-empty'); exit();

  // 回外厅北墙解齿轮台拿传动齿轮
  face('outer_n');
  hs('pz_gears'); S.push({ op: 'solve', id: 'sp_gears' }); hs('pz_gears');
  S.push({ op: 'saveLoad' }); // 场景态读档测试 1

  // 跨唯一一扇门去里间（落 inner_w），转北墙解滚珠、开孵化立柜
  face('outer_e'); hs('door_to_inner');
  face('inner_n');
  hs('pz_tilt'); S.push({ op: 'solve', id: 'sp_tilt' });
  cuE('cab_incub'); pull('d0'); take('d0', 'amber_stone'); take('d0'); exit();
  hs('hs_incubator');

  // 里间东墙：生长灯、空木箱、空水壶弱交互
  face('inner_e');
  hs('pz_seg'); S.push({ op: 'solve', id: 'sp_seg' });
  cuE('cab_herb_pot'); pull('d0'); pull('d1'); exit();
  hs('hs_can');

  // 里间南墙：方程柜拿蜂蜡、吹开的羽符锁拿小铜钥、7 件背包测折叠
  face('inner_s');
  hs('pz_eq'); S.push({ op: 'solve', id: 'sp_eq' }); hs('pz_eq');
  hs('hs_sbox'); S.push({ op: 'slock', which: 's1' }); hs('hs_sbox');
  shot('inv-expanded-7');
  S.push({ op: 'invFold' });
  shot('inv-collapsed-6plus1');
  S.push({ op: 'invFold' }); // 展开回去

  // 挂锁铁盒：空手特写 → 长按锁抖动拉不开 → 右侧选小铜钥点挂锁 → 长按拉开 → 拿秘印与残页 3
  cuE('cab_wallbox');
  pull('d0', true);
  shot('cu-locked-box');
  S.push({ op: 'cuUnlock', item: 'small_key' });
  pull('d0');
  shot('cu-wallbox-open-items');
  take('d0', 'secret_sigil');
  take('d0'); // 残页 3
  exit();

  // 合成透镜粗胚
  S.push({ op: 'comb', a: 'brass_rim', b: 'amber_stone' });

  // 回外厅西墙修磨镜机、磨虫镜、开灵视照虫迹得密码、开 d1 拿白羽、做蜡封羽
  face('inner_w'); hs('door_to_outer');
  face('outer_w');
  hs('hs_grinder', 'gear_part');
  hs('hs_grinder', 'lens_blank');
  hs('hs_bugwall'); // 灵视关闭时点一下：不得报出密码
  S.push({ op: 'lens', on: true });
  hs('hs_bugwall');
  shot('lens-bugwall-on');
  S.push({ op: 'lens', on: false });
  hs('hs_dbox'); S.push({ op: 'dlock', which: 'd1' }); hs('hs_dbox');
  S.push({ op: 'comb', a: 'beeswax', b: 'white_feather' });
  S.push({ op: 'check', item: 'bound_feather', pages: 5 });

  // 回里间西墙安放羽印与秘印，苗床种浸种糊开花拿种核，放回主座
  face('outer_e'); hs('door_to_inner');
  hs('hs_feather_slot', 'bound_feather');
  hs('hs_sigil_slot', 'secret_sigil');
  S.push({ op: 'comb', a: 'dry_seed', b: 'nutrient' });
  face('inner_e');
  hs('hs_bed', 'seed_paste');
  hs('hs_bed'); // 收白髓种核
  face('inner_w');
  hs('hs_altar', 'seed_heart');

  // 此时包内只剩永久透镜（≤6 件），再测一次一列内折叠收合整个背包条并展开
  S.push({ op: 'invFold' });
  S.push({ op: 'invFold' });
  S.push({ op: 'check', pages: 5, flag: 'sealPlaced', item: 'amber_lens' });
  S.push({ op: 'check', flag: 'sigilPlaced' });
  S.push({ op: 'saveLoad' }); // 读档后透镜仍在

  // 普通结局：空手点祭坛开四相门 → 先试破壳被正确拦下 → 再点亮的「封存」走完普通结局
  hs('hs_altar');
  shot('confirm-normal-lit-true-dim');
  S.push({ op: 'tryEndBlocked', which: 'true' });
  shot('confirm-true-blocked-list');
  S.push({ op: 'confirmEnd', which: 'normal' }, { op: 'cinemaSkip' });
  RL.STEPS = S;

  // 封存归来后：祭坛渗出寒髓，但破壳仍需做完封后仪式才能开启
  RL.STEPS_TRUE = [
    { op: 'hs', id: 'hs_altar' },            // 收祭坛上露出的 ▼ 寒髓结晶（优先领露出物，不开面板）
    { op: 'check', item: 'cold_marrow' },
    { op: 'hs', id: 'hs_altar' },            // 无露出物后点开四相门
    { op: 'tryEndBlocked', which: 'true' },  // 光回来不孵白鸦依然开不了破壳
    { op: 'closeModal' },
    { op: 'hs', id: 'door_to_outer' },       // 回外厅（outer_e）
    { op: 'face', view: 'outer_s' },
    { op: 'hs', id: 'hs_sink', item: 'cold_marrow' }, // 淬寒髓成露，露出醒鸦露
    { op: 'check', flag: 'marrowQuenched' },
    { op: 'hs', id: 'hs_sink' },             // 亲手点 ▼ 收醒鸦露
    { op: 'check', item: 'dew_wake' },
    { op: 'face', view: 'outer_e' },
    { op: 'hs', id: 'door_to_inner' },       // 回里间（inner_w）
    { op: 'face', view: 'inner_n' },
    { op: 'hs', id: 'hs_incubator', item: 'dew_wake' }, // 浇露孵出白鸦
    { op: 'check', flag: 'hatchlingBorn' },
    { op: 'shot', name: 'chick-hatched' },
    { op: 'face', view: 'inner_w' },
    { op: 'hs', id: 'hs_altar' },
    { op: 'shot', name: 'confirm-true-lit-both' },
    { op: 'confirmEnd', which: 'true' },
    { op: 'cinemaSkip' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
