/* 《白巢》声明式通关步骤：普通结局全流程 + 回门前真结局 */
(function (root) {
  'use strict';
  var RL = root.RL;
  function hs(id, item) { var o = { op: 'hs', id: id }; if (item) o.item = item; return o; }
  function face(v) { return { op: 'face', view: v }; }
  function comb(a, b) { return { op: 'comb', a: a, b: b }; }
  function solve(id) { return { op: 'solve', id: id }; }

  RL.STEPS = [
    // 1. 门廊动力齿轮台 -> 羽剪 + 铜钥
    hs('pz_gears'), solve('sp_gears'), hs('pz_gears'), hs('pz_gears'),
    { op: 'check', item: 'shears' },
    face('hall_w'), hs('hall_cab'), { op: 'dlock', which: 'd1' }, hs('hall_cab'),
    face('hall_e'), hs('hall_specimen', 'shears'), hs('hall_specimen'), hs('hall_frame'),
    face('hall_n'), hs('door_h_inc'),

    // 2. 孵房温控台 -> 原石 + 枯种；d2 铁盒 -> 把手 + 残页1
    hs('pz_tilt'), solve('sp_tilt'), hs('pz_tilt'), hs('pz_tilt'), hs('incub_d2_clue'),
    face('incub_w'), hs('incub_box'), { op: 'dlock', which: 'd2' }, hs('incub_box'), hs('incub_box'),
    face('incub_s'), hs('door_inc_herb'),

    // 3. 暖房生长灯 -> 蜂蜡 + growLightOn；挂画残页2
    hs('pz_seg'), solve('sp_seg'), hs('pz_seg'),
    face('herb_w'), hs('herb_frame'),
    face('herb_s'), hs('door_herb_study'),

    // 4. 书房折纸台 -> 吸管 + 火绒；s1 符锁 -> 残页3
    face('study_n'), hs('pz_fold'), solve('sp_fold'), hs('pz_fold'), hs('pz_fold'),
    face('study_w'), hs('study_sbox'), { op: 'slock', which: 's1' }, hs('study_sbox'),
    face('study_n'), hs('door_study_brew'),

    // 5. 分液室 sp_sort -> 铜丝；吸管抽净育液；三组合成
    face('brew_n'), hs('pz_sort'), solve('sp_sort'), hs('pz_sort'),
    face('brew_w'), hs('brew_vat', 'glass_pipette'), hs('brew_vat'),
    comb('dry_seed', 'pure_serum'), comb('white_feather', 'brass_wire'), comb('bound_feather', 'beeswax'),

    // 6. 回门廊上上链发条 -> 铜镜框 -> 镜胚；第一次读档
    face('brew_n'), hs('door_brew_h'),
    hs('hall_winder', 'crank_handle'), hs('hall_winder'),
    comb('amber_stone', 'brass_frame'),
    { op: 'check', item: 'lens_blank', pages: 4, noModal: true },
    { op: 'saveLoad' },

    // 7. 暖房种下饱种 -> 巨花绽放 -> 露核
    face('hall_n'), hs('door_h_inc'), face('incub_s'), hs('door_inc_herb'), face('herb_s'),
    hs('herb_bed', 'swollen_seed'), hs('herb_bed'),

    // 8. 书房磨镜台 -> 琥珀虫镜；灵视开看符文再关；第二次读档
    hs('door_herb_study'), face('study_e'), hs('study_grind', 'lens_blank'),
    { op: 'check', item: 'amber_lens', flag: 'lensUnlocked' },
    face('study_w'), { op: 'lens', on: true }, hs('study_clue_s1'), { op: 'lens', on: false },
    { op: 'saveLoad' },

    // 9. 铜钥开心室侧门 -> 进心室
    face('study_e'), hs('door_study_vault', 'brass_key'), hs('door_study_vault'),
    hs('pz_eq'), solve('sp_eq'), hs('pz_eq'), hs('vault_plate417'),

    // 10. 心室西墙烛台 + s2 烛印锁
    face('vault_w'), hs('vault_candles', 'tinderbox'),
    hs('vault_sbox'), { op: 'slock', which: 's2' }, hs('vault_sbox'), hs('vault_s2_clue'),

    // 11. 心室东墙残页5 + 灵视取白羽秘印
    face('vault_e'), hs('vault_book'), { op: 'check', pages: 5, flag: 'allPages' },
    { op: 'lens', on: true }, hs('vault_sigil'), { op: 'lens', on: false },

    // 12. 心室南墙安放露核/羽印/秘印，银钥开门，第三次读档后启终局
    face('vault_s'),
    hs('vault_nest', 'dew_core'), hs('vault_nest', 'wax_seal'),
    hs('vault_altar', 'secret_sigil'), hs('vault_gate', 'nest_key'),
    { op: 'check', flag: 'gateKeyUsed', noModal: true },
    { op: 'saveLoad' },
    hs('vault_gate'), { op: 'confirmEnd', which: 'normal' }, { op: 'cinemaSkip' }
  ];

  RL.STEPS_TRUE = [
    { op: 'check', view: 'vault_s', noModal: true },
    hs('vault_gate'), { op: 'confirmEnd', which: 'true' }, { op: 'cinemaSkip' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
