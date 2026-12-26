/* 四相机关库 · 春相《白巢》6 机关（弹窗正文零汉字、精确求解器、任意可达局面可解） */
(function (root) {
  'use strict';
  var Art = root.Art, Plib = root.Plib, U = root.PCommon;

  function arrowPath(x, y, dir, size, color) {
    var rot = { R: 0, D: 90, L: 180, U: 270 }[dir] || 0, s = (size || 28) / 32;
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + s + ')"><path d="M -15 -6 L 3 -6 L 3 -15 L 17 0 L 3 15 L 3 6 L -15 6 Z" fill="' + (color || '#f0cf7c') + '" stroke="#1a1207" stroke-width="2.5" stroke-linejoin="round"/></g>';
  }
  function rotArc(cx, cy, r, cw, color) {
    var a0 = cw ? -140 : 140, a1 = cw ? 120 : -120;
    function pt(a) { var rad = a * Math.PI / 180; return (cx + Math.cos(rad) * r).toFixed(1) + ',' + (cy + Math.sin(rad) * r).toFixed(1); }
    var endA = (cw ? 120 : -120) * Math.PI / 180;
    var ex = cx + Math.cos(endA) * r, ey = cy + Math.sin(endA) * r;
    var tx = -Math.sin(endA) * (cw ? 1 : -1), ty = Math.cos(endA) * (cw ? 1 : -1), nx = -ty, ny = tx;
    return '<path d="M ' + pt(a0) + ' A ' + r + ' ' + r + ' 0 1 1 ' + pt(a1) + '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="' + (ex + tx * 10).toFixed(1) + ',' + (ey + ty * 10).toFixed(1) + ' ' + (ex + nx * 6).toFixed(1) + ',' + (ey + ny * 6).toFixed(1) + ' ' + (ex - nx * 6).toFixed(1) + ',' + (ey - ny * 6).toFixed(1) + '" fill="' + color + '"/>';
  }

  // ======================================================================
  // 1. sp_sort：四色药液分杯（5 杯容量 4，点源杯再点目标杯）
  // ======================================================================
  (function () {
    var CAP = 4, INIT = [
      ['c', 'r', 'y', 'c'],
      ['r', 'y', 'k', 'r'],
      ['y', 'k', 'c', 'y'],
      ['k', 'c', 'r', 'k'],
      []
    ];
    var COL = { c: '#4db6c4', r: '#d8493a', y: '#e8c446', k: '#8b5cc4' };
    function keyOf(tubes) { return tubes.map(function (t) { return t.join(''); }).sort().join('|'); }
    function canPour(tubes, src, dst) {
      if (src === dst || src < 0 || dst < 0 || src > 4 || dst > 4) return 0;
      var a = tubes[src], b = tubes[dst];
      if (!a.length || b.length >= CAP) return 0;
      var top = a[a.length - 1];
      if (b.length && b[b.length - 1] !== top) return 0;
      var n = 0;
      for (var i = a.length - 1; i >= 0 && a[i] === top; i--) n++;
      return Math.min(n, CAP - b.length);
    }
    function doPour(tubes, src, dst) {
      var n = canPour(tubes, src, dst);
      for (var i = 0; i < n; i++) tubes[dst].push(tubes[src].pop());
      return n;
    }
    function isWin(tubes) {
      for (var i = 0; i < 5; i++) {
        var t = tubes[i];
        if (!t.length) continue;
        if (t.length !== CAP) return false;
        for (var j = 1; j < t.length; j++) if (t[j] !== t[0]) return false;
      }
      return true;
    }
    function bfsSolve(tubes0) {
      var start = U.clone(tubes0), sk = keyOf(start), seen = {};
      seen[sk] = true;
      var q = [{ t: start, path: [] }], head = 0, limit = 60000;
      while (head < q.length && head < limit) {
        var cur = q[head++];
        if (isWin(cur.t)) return cur.path;
        for (var s = 0; s < 5; s++) for (var d = 0; d < 5; d++) {
          if (!canPour(cur.t, s, d)) continue;
          var a = cur.t[s], b = cur.t[d];
          if (!b.length && a.every(function (x) { return x === a[0]; })) continue;
          var nt = U.clone(cur.t);
          doPour(nt, s, d);
          var k = keyOf(nt);
          if (seen[k]) continue;
          seen[k] = true;
          q.push({ t: nt, path: cur.path.concat([{ action: 'tap', idx: s }, { action: 'tap', idx: d }]) });
        }
      }
      return null;
    }
    function computeSteps(pz) {
      var pre = pz.sel !== null ? [{ action: 'tap', idx: pz.sel }] : [];
      var steps = bfsSolve(pz.tubes);
      if (!steps) return [{ action: 'reset' }].concat(bfsSolve(INIT) || []);
      return pre.concat(steps);
    }
    function miniTube(x, y, w, h, cols, border) {
      var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#15201f" stroke="' + (border || '#a9bdb4') + '" stroke-width="2.5"/>';
      cols.forEach(function (c, i) {
        var bh = (h - 8) / 4, by = y + h - 4 - (i + 1) * bh;
        s += '<rect x="' + (x + 3) + '" y="' + by.toFixed(1) + '" width="' + (w - 6) + '" height="' + (bh + 0.5).toFixed(1) + '" fill="' + COL[c] + '"/>';
      });
      return s;
    }
    U.wrapPuzzle('sp_sort', {
      title: '分液架',
      init: function () { return { tubes: U.clone(INIT), sel: null }; },
      isSolved: function (pz) { return isWin(pz.tubes); },
      act: function (pz, action, idx) {
        idx = parseInt(idx, 10);
        if (action === 'reset') { pz.tubes = U.clone(INIT); pz.sel = null; return { ok: true }; }
        if (action === 'tap' && idx >= 0 && idx < 5) {
          if (pz.sel === null) {
            if (pz.tubes[idx].length) { pz.sel = idx; return { ok: true }; }
            return { ok: false };
          }
          if (pz.sel === idx) { pz.sel = null; return { ok: true }; }
          var n = doPour(pz.tubes, pz.sel, idx);
          pz.sel = null;
          return n > 0 ? { ok: true } : { ok: false, wrong: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '把四种颜色的药液分开：让四只杯子各自只装一种颜色且装满，剩下一只空杯。';
        if (tier === 2) return '先点要倒出的杯子，再点接收的杯子。只能倒进「同色顶层且未满」或「空杯」。右侧小图画了规则，倒乱了点 ↻ 重来。';
        var ss = computeSteps(pz), sim = { tubes: U.clone(pz.tubes), sel: pz.sel }, out = [];
        for (var i = 0; i < ss.length; i++) {
          var st = ss[i];
          if (st.action === 'reset') { sim = { tubes: U.clone(INIT), sel: null }; out.push('点 ↻ 重置'); continue; }
          var before = sim.sel;
          if (before === null && sim.tubes[st.idx].length) { sim.sel = st.idx; continue; }
          if (before !== null) {
            var n = doPour(sim.tubes, before, st.idx);
            if (before === st.idx) { sim.sel = null; continue; }
            sim.sel = null;
            if (n > 0) out.push((before + 1) + '号杯→' + (st.idx + 1) + '号杯');
          }
        }
        return out.length ? '依次操作：' + out.join('，') : '已分好。';
      },
      render: function (pz, s, ctl) {
        var o = '', W = 66, H = 290, Y0 = 34;
        for (var i = 0; i < 5; i++) {
          var tx = 42 + i * 82, t = pz.tubes[i], sel = pz.sel === i;
          o += '<g class="pz-tile" data-act="tap" data-idx="' + i + '">' +
            '<rect x="' + (tx - 7) + '" y="' + (Y0 - 8) + '" width="' + (W + 14) + '" height="' + (H + 16) + '" rx="12" fill="#f0cf7c" opacity="' + (sel ? '.2' : '0') + '"/>' +
            '<rect class="pz-bg" x="' + tx + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" rx="9" fill="#15201f" stroke="' + (sel ? '#ffd966' : '#a9bdb4') + '" stroke-width="' + (sel ? 4.5 : 3) + '"/>';
          t.forEach(function (c, j) {
            var bh = (H - 14) / CAP, by = Y0 + H - 7 - (j + 1) * bh;
            o += '<rect x="' + (tx + 5) + '" y="' + by.toFixed(1) + '" width="' + (W - 10) + '" height="' + (bh + 0.4).toFixed(1) + '" fill="' + COL[c] + '"/>';
          });
          o += Art.txt(tx + W / 2, Y0 + H + 30, (i + 1) + '', 20, sel ? '#ffd966' : '#cbbd9c') + '</g>';
        }
        o += '<rect x="464" y="18" width="222" height="392" rx="12" fill="#1b231f" stroke="#8c6b35" stroke-width="3"/>';
        ['c', 'r', 'y', 'k'].forEach(function (c, i) { o += miniTube(482 + i * 34, 36, 24, 62, [c, c, c, c]); });
        o += miniTube(482 + 4 * 34, 36, 24, 62, [], '#6d7c75') + Art.vicon('check', 656, 68, 32);
        o += '<line x1="480" y1="114" x2="670" y2="114" stroke="#4e5d54" stroke-width="2"/>';
        o += miniTube(482, 134, 34, 80, ['c', 'r']) + arrowPath(544, 174, 'R', 30) + miniTube(572, 134, 34, 80, ['r'], '#8ef0a0') + Art.vicon('check', 640, 174, 32);
        o += miniTube(482, 232, 34, 80, ['c', 'y']) + arrowPath(544, 272, 'R', 30, '#cbbd9c') + miniTube(572, 232, 34, 80, ['r'], '#eb9b82') + Art.vicon('cross', 640, 272, 30);
        o += miniTube(482, 330, 34, 68, ['r', 'r', 'r', 'r']) + arrowPath(544, 364, 'R', 26, '#cbbd9c') + miniTube(572, 330, 34, 68, ['y'], '#eb9b82') + Art.vicon('cross', 640, 364, 28);
        var st = ctl && ctl.msgBad ? Art.vicon('cross', 230, 22, 28) : (isWin(pz.tubes) ? Art.vicon('check', 230, 22, 28) : '<rect x="190" y="14" width="24" height="16" fill="' + COL.r + '"/><path d="M224 22 L246 22" stroke="#cbbd9c" stroke-width="3"/><rect x="256" y="14" width="24" height="16" fill="' + COL.r + '"/>');
        var resetBtn = '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 700 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtn, false);
      }
    });
  })();

  // ======================================================================
  // 2. sp_fold：折纸打孔（3 次冲孔机会、打穿所有层；目标 8 孔至少折 2 次）
  // ======================================================================
  (function () {
    var MAX_PUNCH = 3;
    function initial() {
      var holes = [], cells = [];
      for (var i = 0; i < 16; i++) { holes.push(false); cells.push([i]); }
      return { w: 4, h: 4, cells: cells, holes: holes, used: 0 };
    }
    function fold(pz, dir) {
      var w = pz.w, h = pz.h, nc = [];
      if ((dir === 'L' || dir === 'R') && w % 2 === 0) {
        var nw = w / 2;
        for (var r = 0; r < h; r++) for (var c = 0; c < nw; c++) {
          if (dir === 'L') nc.push(pz.cells[r * w + (nw + c)].slice().concat(pz.cells[r * w + (nw - 1 - c)]));
          else nc.push(pz.cells[r * w + c].slice().concat(pz.cells[r * w + (w - 1 - c)]));
        }
        pz.w = nw; pz.h = h; pz.cells = nc; return true;
      }
      if ((dir === 'U' || dir === 'D') && h % 2 === 0) {
        var nh = h / 2;
        for (var rr = 0; rr < nh; rr++) for (var cc = 0; cc < w; cc++) {
          if (dir === 'U') nc.push(pz.cells[(nh + rr) * w + cc].slice().concat(pz.cells[(nh - 1 - rr) * w + cc]));
          else nc.push(pz.cells[rr * w + cc].slice().concat(pz.cells[(2 * nh - 1 - rr) * w + cc]));
        }
        pz.w = w; pz.h = nh; pz.cells = nc; return true;
      }
      return false;
    }
    function punch(pz, idx) {
      if (pz.used >= MAX_PUNCH) return 'nocharge';
      var stack = pz.cells[idx];
      if (!stack || !stack.length) return false;
      stack.forEach(function (g) { pz.holes[g] = true; });
      pz.used++;
      return true;
    }
    var TARGET_HOLES = (function () {
      var t = initial(); fold(t, 'D'); fold(t, 'L');
      punch(t, 1); punch(t, 2);
      return t.holes.slice();
    })();
    function isTargetHoles(hs) { for (var i = 0; i < 16; i++) if (!!hs[i] !== TARGET_HOLES[i]) return false; return true; }
    var recipes = (function () {
      var dirs = ['L', 'R', 'U', 'D'], out = [];
      function rec(pz, seq) {
        if (seq.length >= 2 && pz.cells.length <= 4) {
          var n = pz.cells.length, found = null;
          function tryComb(ch) {
            var cp = U.clone(pz);
            for (var k = 0; k < ch.length; k++) punch(cp, ch[k]);
            return isTargetHoles(cp.holes);
          }
          for (var i = 0; i < n && !found; i++) {
            if (tryComb([i])) found = [i];
            for (var j = i + 1; j < n && !found; j++) {
              if (tryComb([i, j])) found = [i, j];
              for (var k2 = j + 1; k2 < n && !found; k2++) if (tryComb([i, j, k2])) found = [i, j, k2];
            }
          }
          if (found) out.push({ seq: seq.slice(), punches: found, cost: seq.length + found.length });
        }
        if (seq.length >= 3) return;
        for (var d = 0; d < 4; d++) {
          var cp = U.clone(pz);
          if (fold(cp, dirs[d])) rec(cp, seq.concat(dirs[d]));
        }
      }
      rec(initial(), []);
      out.sort(function (a, b) { return a.cost - b.cost; });
      return out;
    })();
    function grid16(x0, y0, sz, holes, stroke) {
      var s = '<rect x="' + (x0 - 7) + '" y="' + (y0 - 7) + '" width="' + (sz * 4 + 14) + '" height="' + (sz * 4 + 14) + '" rx="8" fill="#1a1710" stroke="' + (stroke || '#8c6b35') + '" stroke-width="3.5"/>';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
        var k = r * 4 + c, x = x0 + c * sz, y = y0 + r * sz;
        s += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (sz - 2) + '" height="' + (sz - 2) + '" fill="#e8dab6"/>';
        if (holes[k]) s += '<circle cx="' + (x + sz / 2) + '" cy="' + (y + sz / 2) + '" r="' + (sz * 0.3).toFixed(1) + '" fill="#16120b"/>';
      }
      return s;
    }
    U.wrapPuzzle('sp_fold', {
      title: '折纸台',
      init: function () { return initial(); },
      isSolved: function (pz) { return isTargetHoles(pz.holes); },
      act: function (pz, action, idx) {
        if (action === 'reset') { var n = initial(); pz.w = n.w; pz.h = n.h; pz.cells = n.cells; pz.holes = n.holes; pz.used = 0; return { ok: true }; }
        if (action === 'fold') return fold(pz, String(idx)) ? { ok: true } : { ok: false, wrong: true };
        if (action === 'punch') {
          var r = punch(pz, parseInt(idx, 10));
          if (r === 'nocharge') return { ok: false, wrong: true };
          return r ? { ok: true } : { ok: false };
        }
        return { ok: true };
      },
      solveSteps: function (pz) {
        var pristine = pz.w === 4 && pz.h === 4 && pz.used === 0 && pz.holes.every(function (h) { return !h; });
        var r = recipes[0], steps = pristine ? [] : [{ action: 'reset' }];
        r.seq.forEach(function (d) { steps.push({ action: 'fold', idx: d }); });
        r.punches.forEach(function (ci) { steps.push({ action: 'punch', idx: ci }); });
        return steps;
      },
      hint: function (pz, s, tier) {
        if (tier === 1) return '一把只能下冲 3 次的纸冲子：每次下冲会打穿当前位置所有叠在一起的纸层，洞会留在原纸上。让展开后的洞组成右侧目标花纹。';
        if (tier === 2) return '面板下方 3 根铜冲针亮着代表剩余次数，用完了点 ↻ 换新纸。只折不冲洞就少，要一次冲穿多层。四周粗箭头表示把哪一半往哪边折。';
        var r = recipes[0], map = { L: '点左侧按钮（左半向右折）', R: '点右侧按钮（右半向左折）', U: '点上方按钮（上半向下折）', D: '点下方按钮（下半向上折）' };
        return '先点 ↻ 换新纸，再依次：' + r.seq.map(function (d) { return map[d]; }).join(' → ') + '；然后在折好的纸上点格子编号 ' + r.punches.map(function (c) { return c + 1; }).join('、') + ' 各冲一次（格子角上数字是叠层数）。';
      },
      render: function (pz, s, ctl) {
        var o = '', T = 60, matX = 64, matY = 58, matW = 270, matH = 270;
        o += '<rect x="' + matX + '" y="' + matY + '" width="' + matW + '" height="' + matH + '" rx="10" fill="#262b24" stroke="#6d5732" stroke-width="4"/>' +
          '<line x1="' + (matX + matW / 2) + '" y1="' + (matY + 8) + '" x2="' + (matX + matW / 2) + '" y2="' + (matY + matH - 8) + '" stroke="#8c6b35" stroke-width="2" stroke-dasharray="6 6"/>' +
          '<line x1="' + (matX + 8) + '" y1="' + (matY + matH / 2) + '" x2="' + (matX + matW - 8) + '" y2="' + (matY + matH / 2) + '" stroke="#8c6b35" stroke-width="2" stroke-dasharray="6 6"/>';
        var PW = pz.w * T, PH = pz.h * T, PX = matX + (matW - PW) / 2, PY = matY + (matH - PH) / 2;
        o += '<rect x="' + (PX - 5) + '" y="' + (PY - 5) + '" width="' + (PW + 10) + '" height="' + (PH + 10) + '" rx="4" fill="#4b3a20" stroke="#24190b" stroke-width="3"/>';
        for (var r = 0; r < pz.h; r++) for (var c = 0; c < pz.w; c++) {
          var idx = r * pz.w + c, x = PX + c * T, y = PY + r * T, stk = pz.cells[idx];
          var shade = stk.length >= 8 ? '#d8c493' : (stk.length >= 4 ? '#e6d6ae' : '#f2e7c8');
          var anyHole = stk.some(function (g) { return pz.holes[g]; });
          o += '<g class="pz-tile" data-act="punch" data-idx="' + idx + '">' +
            '<rect class="pz-bg" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (T - 2) + '" height="' + (T - 2) + '" fill="' + shade + '" stroke="#7d6a45" stroke-width="1.8"/>' +
            Art.txt(x + 14, y + 18, stk.length + '', 13, '#7d6a45');
          if (anyHole) o += '<circle cx="' + (x + T / 2) + '" cy="' + (y + T / 2) + '" r="10" fill="#15110a" opacity=".88"/>';
          else o += '<circle cx="' + (x + T / 2) + '" cy="' + (y + T / 2) + '" r="9" fill="none" stroke="#8c7a52" stroke-width="1.6" stroke-dasharray="3 3"/>';
          o += '</g>';
        }
        function fbtn(x, y, w, h, dir, dirArrow, enabled) {
          var g = enabled ? '<g class="pz-tile" data-act="fold" data-idx="' + dir + '">' : '<g opacity=".25">';
          return g + '<rect class="pz-bg" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#2b3631" stroke="#c99a4b" stroke-width="2.5"/>' +
            arrowPath(x + w / 2, y + h / 2, dirArrow, 26) + '</g>';
        }
        o += fbtn(8, 165, 46, 56, 'L', 'R', pz.w % 2 === 0) + fbtn(344, 165, 46, 56, 'R', 'L', pz.w % 2 === 0) +
          fbtn(154, 8, 90, 38, 'U', 'D', pz.h % 2 === 0) + fbtn(154, 340, 90, 38, 'D', 'U', pz.h % 2 === 0);
        for (var p = 0; p < MAX_PUNCH; p++) {
          var on = p < (MAX_PUNCH - pz.used), px = 110 + p * 52;
          o += '<rect x="' + (px - 6) + '" y="390" width="12" height="14" rx="2" fill="' + (on ? '#f0cf7c' : '#3a3528') + '" stroke="#1a1207" stroke-width="1.5"/><polygon points="' + (px - 6) + ',404 ' + (px + 6) + ',404 ' + px + ',413" fill="' + (on ? '#f0cf7c' : '#3a3528') + '"/>';
        }
        o += '<rect x="404" y="14" width="304" height="392" rx="12" fill="#1b231f" stroke="#8c6b35" stroke-width="3"/>';
        o += '<g stroke="#cbbd9c" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M 450 38 L 438 26 M 438 26 L 446 27 M 438 26 L 439 34 M 474 38 L 486 26 M 486 26 L 478 27 M 486 26 L 485 34"/></g>';
        o += grid16(424, 56, 22, pz.holes);
        o += '<g transform="translate(632,30)"><path d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#f0cf7c" stroke="#2b1e0d" stroke-width="2"/></g>';
        o += grid16(574, 56, 26, TARGET_HOLES, '#c99a4b');
        o += '<g transform="translate(430,226)"><rect x="0" y="0" width="52" height="52" fill="#e8dab6" stroke="#8c6b35" stroke-width="2.5"/><circle cx="26" cy="26" r="8" fill="#16120b"/></g>' +
          arrowPath(520, 252, 'R', 28) +
          '<g transform="translate(562,226)"><rect x="0" y="0" width="104" height="52" fill="#e8dab6" stroke="#8c6b35" stroke-width="2.5"/><line x1="52" y1="0" x2="52" y2="52" stroke="#7d6a45" stroke-width="2"/><circle cx="26" cy="26" r="8" fill="#16120b"/><circle cx="78" cy="26" r="8" fill="#16120b"/></g>';
        o += '<rect x="426" y="312" width="262" height="74" rx="8" fill="#232d28" stroke="#5d4b2b" stroke-width="2"/>' +
          Art.txt(474, 358, '×1', 24, '#e8dab6', 'font-weight="bold"') + Art.txt(558, 358, '×4', 24, '#e6d6ae', 'font-weight="bold"') + Art.txt(642, 358, '×16', 24, '#d8c493', 'font-weight="bold"');
        var st = isTargetHoles(pz.holes) ? Art.vicon('check', 230, 22, 28) : (ctl && ctl.msgBad ? Art.vicon('cross', 230, 22, 28) : Art.txt(230, 30, (MAX_PUNCH - pz.used) + ' / ' + MAX_PUNCH, 22, '#f0dcaa', 'font-weight="bold"'));
        var resetBtn = '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 720 418', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtn, false);
      }
    });
  })();

  // ======================================================================
  // 3. sp_gears：3×3 啮合拓扑盘（网格二分图：连通即定转向，大+大重叠整箱卡死）
  // ======================================================================
  (function () {
    var TARGETS = [{ i: 2, d: -1 }, { i: 3, d: 1 }, { i: 7, d: 1 }, { i: 5, d: 1 }, { i: 1, d: 1 }];
    var INIT_CELLS = [1, 0, 2, 0, 2, 0, 2, 0, 2];
    function sim(cells, rev) {
      var r, c, i;
      for (r = 0; r < 3; r++) for (c = 0; c < 3; c++) {
        i = r * 3 + c;
        if (c < 2 && cells[i] === 2 && cells[i + 1] === 2) return { jam: true, dirs: [0, 0, 0, 0, 0, 0, 0, 0, 0] };
        if (r < 2 && cells[i] === 2 && cells[i + 3] === 2) return { jam: true, dirs: [0, 0, 0, 0, 0, 0, 0, 0, 0] };
      }
      var dirs = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      dirs[0] = rev ? -1 : 1;
      var q = [0];
      while (q.length) {
        var cur = q.shift(), rr = Math.floor(cur / 3), cc = cur % 3, nb = [];
        if (rr > 0) nb.push(cur - 3); if (cc < 2) nb.push(cur + 1); if (rr < 2) nb.push(cur + 3); if (cc > 0) nb.push(cur - 1);
        for (var k = 0; k < nb.length; k++) {
          var n = nb[k];
          if (!cells[cur] || !cells[n] || cells[cur] + cells[n] !== 3) continue;
          if (dirs[n] === 0) { dirs[n] = -dirs[cur]; q.push(n); }
        }
      }
      return { jam: false, dirs: dirs };
    }
    function matchedCount(st) { var m = 0; for (var i = 0; i < TARGETS.length; i++) if (st.dirs[TARGETS[i].i] === TARGETS[i].d) m++; return m; }
    function win(st) { return matchedCount(st) === TARGETS.length; }
    function gearSvg(cx, cy, r, col, dir, dur) {
      if (!r) return '';
      var teeth = r > 40 ? 14 : 8, g = '';
      for (var t = 0; t < teeth; t++) {
        var tw = r * 0.2, th = r * 0.24;
        g += '<rect x="' + (-tw / 2).toFixed(1) + '" y="' + (-r - th).toFixed(1) + '" width="' + tw.toFixed(1) + '" height="' + (th + 3).toFixed(1) + '" rx="1.5" fill="' + col + '" stroke="#171008" stroke-width="1.4" transform="rotate(' + (t * 360 / teeth).toFixed(1) + ')"/>';
      }
      g += '<circle r="' + r + '" fill="' + col + '" stroke="#171008" stroke-width="3.5"/><circle r="' + (r * .56).toFixed(1) + '" fill="#18201d" stroke="#171008" stroke-width="2.5"/>';
      for (var sp = 0; sp < 4; sp++) g += '<line x1="0" y1="0" x2="' + (r * .85).toFixed(1) + '" y2="0" stroke="' + col + '" stroke-width="' + (r * .12).toFixed(1) + '" transform="rotate(' + (sp * 90) + ')"/>';
      g += '<circle r="' + (r * .16).toFixed(1) + '" fill="#f4e2b0"/>';
      var inner = dir ? '<g><animateTransform attributeName="transform" type="rotate" from="0" to="' + (dir * 360) + '" dur="' + dur + 's" repeatCount="indefinite"/>' + g + '</g>' : g;
      return '<g transform="translate(' + cx + ',' + cy + ')">' + inner + '</g>';
    }
    function solveExact(pz) {
      function encode(cs, rev) { var code = 0, p = 1; for (var k = 1; k <= 8; k++) { code += cs[k] * p; p *= 3; } return code * 2 + (rev ? 1 : 0); }
      var sc = encode(pz.cells, pz.rev), seen = {}; seen[sc] = true;
      var q = [{ cs: U.clone(pz.cells), rev: !!pz.rev, steps: [] }];
      for (var head = 0; head < q.length && head < 14000; head++) {
        var cur = q[head];
        if (win(sim(cur.cs, cur.rev))) return cur.steps;
        for (var c = 0; c <= 8; c++) {
          var nc = cur.cs.slice(), nr = cur.rev;
          if (c === 0) nr = !nr;
          else nc[c] = (nc[c] + 1) % 3;
          var nk = encode(nc, nr);
          if (seen[nk]) continue;
          seen[nk] = true;
          q.push({ cs: nc, rev: nr, steps: cur.steps.concat([c === 0 ? { action: 'flipDir' } : { action: 'cycle', idx: c }]) });
        }
      }
      return [];
    }
    U.wrapPuzzle('sp_gears', {
      title: '齿轮台',
      init: function () { return { cells: INIT_CELLS.slice(), rev: false }; },
      isSolved: function (pz) { return win(sim(pz.cells, pz.rev)); },
      act: function (pz, action, idx) {
        idx = parseInt(idx, 10);
        if (action === 'reset') { pz.cells = INIT_CELLS.slice(); pz.rev = false; return { ok: true }; }
        if (action === 'flipDir') { pz.rev = !pz.rev; return { ok: true }; }
        if (action === 'cycle' && idx >= 1 && idx <= 8) { pz.cells[idx] = (pz.cells[idx] + 1) % 3; return { ok: true }; }
        return { ok: true };
      },
      solveSteps: function (pz) { return solveExact(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '左上金色小轮是动力源（下方双向箭头钮可切换正反转，亮金框表示当前反转）。只有「一小一大」齿轮互相咬住才能传动；两个大轮贴一起重叠会把整箱卡死。';
        if (tier === 2) return '看底板上的弯箭头刻印：装在这些格里的齿轮必须沿刻印方向转起来。绕一圈走奇数步的格子转向与左上相反。每点一格循环：空 → 小 → 大。';
        var ss = solveExact(pz);
        if (!ss.length) return '已经调好。';
        return '按顺序操作（格子从上到下、从左到右编号 1–9，1号固定动力轮；「拉杆」指下方换向按钮）：' + ss.map(function (x) { return x.action === 'flipDir' ? '拉杆' : (x.idx + 1); }).join(' → ');
      },
      render: function (pz) {
        var st = sim(pz.cells, pz.rev), o = '';
        var X0 = 122, Y0 = 106, D = 116;
        o += '<rect x="32" y="16" width="410" height="412" rx="14" fill="#141c19" stroke="#8c6b35" stroke-width="5"/>';
        for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
          var i = r * 3 + c, x = X0 + c * D, y = Y0 + r * D;
          var t = TARGETS.filter(function (tt) { return tt.i === i; })[0];
          var okCell = t && st.dirs[i] === t.d;
          o += '<g' + (i > 0 ? ' class="pz-tile" data-act="cycle" data-idx="' + i + '"' : '') + '>' +
            '<rect class="pz-bg" x="' + (x - 55) + '" y="' + (y - 55) + '" width="110" height="110" rx="9" fill="' + (okCell ? '#1d3a27' : '#1a2622') + '" stroke="' + (okCell ? '#8ef0a0' : '#4d6359') + '" stroke-width="' + (okCell ? 3.5 : 2) + '"/>';
          o += gearSvg(x, y, pz.cells[i] === 1 ? 30 : (pz.cells[i] === 2 ? 65 : 0), pz.cells[i] === 1 ? '#93aeb8' : '#d2a04c', st.dirs[i], pz.cells[i] === 1 ? 3.5 : 6.5);
          // 目标刻印圆牌画在齿轮上层角部（永不遮挡）
          if (t) {
            var tc = okCell ? '#8ef0a0' : '#e8cf7c';
            o += '<circle cx="' + (x - 34) + '" cy="' + (y - 34) + '" r="14" fill="#0d1614" stroke="' + tc + '" stroke-width="2.2"/>' + rotArc(x - 34, y - 34, 8.5, t.d === 1, tc);
          }
          if (i === 0) o += '<circle cx="' + (x + 34) + '" cy="' + (y - 34) + '" r="14" fill="#0d1614" stroke="#ffd966" stroke-width="2.2"/>' + rotArc(x + 34, y - 34, 8.5, !pz.rev, '#ffd966');
          o += '</g>';
        }
        o += '<rect x="462" y="16" width="326" height="412" rx="12" fill="#1b231f" stroke="#8c6b35" stroke-width="3"/>';
        // 行1：小+小 有缝不啮合（留空 10px）→ 停
        o += gearSvg(500, 68, 13, '#93aeb8', 0, 1) + gearSvg(544, 68, 13, '#93aeb8', 0, 1) +
          '<g fill="#9aa89f"><rect x="606" y="54" width="6" height="28"/><rect x="618" y="54" width="6" height="28"/></g>' + Art.vicon('cross', 690, 68, 28, '#9aa89f');
        // 行2：小+大 恰好外切啮合（13 轮齿顶 ~17，28 轮齿顶 ~36，圆心距 52 相切）→ 反向旋转 ✓
        o += gearSvg(500, 164, 13, '#93aeb8', 1, 3) + gearSvg(551, 164, 28, '#d2a04c', -1, 5) +
          rotArc(500, 164, 22, false, '#8ef0a0') + Art.vicon('check', 690, 164, 36);
        // 行3：大+大 深度重叠卡死 → ⚠
        o += gearSvg(508, 264, 28, '#d2a04c', 0, 1) + gearSvg(542, 264, 28, '#d2a04c', 0, 1) + Art.vicon('warn', 690, 264, 38);
        o += '<line x1="480" y1="316" x2="770" y2="316" stroke="#4e5d54" stroke-width="2"/>';
        // 行4：点击循环 空 → 小 → 大
        o += '<circle cx="512" cy="372" r="20" fill="none" stroke="#6d7c75" stroke-width="2.5" stroke-dasharray="5 5"/>' + arrowPath(566, 372, 'R', 24) +
          gearSvg(624, 372, 13, '#93aeb8', 0, 1) + arrowPath(676, 372, 'R', 24) + gearSvg(742, 372, 24, '#d2a04c', 0, 1);
        var m = matchedCount(st);
        var statusInner = st.jam ? Art.vicon('warn', 190, 22, 28, '#d8523a') + '<g fill="#d8523a"><rect x="224" y="8" width="7" height="28"/><rect x="238" y="8" width="7" height="28"/></g>' + Art.txt(290, 30, '0/' + TARGETS.length, 22, '#eb9b82', 'font-weight="bold"')
          : Art.vicon('check', 195, 22, 26, m === TARGETS.length ? '#8ef0a0' : '#6d7c75') + Art.txt(258, 30, m + ' / ' + TARGETS.length, 22, m === TARGETS.length ? '#8ef0a0' : '#f0dcaa', 'font-weight="bold"');
        var revBtn = '<button class="btn icon-btn" data-act="flipDir" aria-label="flipDir" style="' + (pz.rev ? 'border-color:#ffd966;box-shadow:0 0 10px rgba(240,207,124,.4)' : '') + '">' + Art.viconSVG('swap', 30) + '</button>' +
          '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 804 444', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(statusInner)) + Art.pzBottomIcons(revBtn, false);
      }
    });
  })();

  // ======================================================================
  // 4. sp_tilt：双珠重力倾斜迷宫（金珠进金孔、银珠进银孔锁定）
  // ======================================================================
  (function () {
    var WALLS = {};
    function wall(r1, c1, r2, c2) { WALLS[r1 + ',' + c1 + '>' + r2 + ',' + c2] = true; WALLS[r2 + ',' + c2 + '>' + r1 + ',' + c1] = true; }
    [[3, 2, 3, 3], [0, 1, 0, 2], [1, 2, 1, 3], [0, 2, 0, 3], [1, 3, 1, 4], [2, 0, 2, 1], [3, 0, 3, 1], [2, 1, 2, 2], [3, 1, 3, 2], [2, 3, 3, 3], [3, 1, 4, 1], [3, 3, 4, 3]].forEach(function (w) { wall(w[0], w[1], w[2], w[3]); });
    var G_T = { r: 0, c: 4 }, S_T = { r: 4, c: 0 };
    var INIT = { gr: 2, gc: 0, sr: 2, sc: 4, gl: false, sl: false };
    var DIRS = [{ dr: -1, dc: 0 }, { dr: 0, dc: 1 }, { dr: 1, dc: 0 }, { dr: 0, dc: -1 }];
    function rollOne(pz, who, d) {
      var dr = DIRS[d].dr, dc = DIRS[d].dc;
      var r = who === 0 ? pz.gr : pz.sr, c = who === 0 ? pz.gc : pz.sc;
      var lock = who === 0 ? pz.gl : pz.sl;
      if (lock) return;
      var otherR = who === 0 ? pz.sr : pz.gr, otherC = who === 0 ? pz.sc : pz.gc;
      while (true) {
        var nr = r + dr, nc = c + dc;
        if (nr < 0 || nr > 4 || nc < 0 || nc > 4 || WALLS[r + ',' + c + '>' + nr + ',' + nc]) break;
        if (nr === otherR && nc === otherC) break;
        r = nr; c = nc;
        var t = who === 0 ? G_T : S_T;
        if (r === t.r && c === t.c) { lock = true; break; }
      }
      if (who === 0) { pz.gr = r; pz.gc = c; pz.gl = lock; } else { pz.sr = r; pz.sc = c; pz.sl = lock; }
    }
    function tilt(pz, d) {
      var dr = DIRS[d].dr, dc = DIRS[d].dc;
      var projG = pz.gr * dr + pz.gc * dc, projS = pz.sr * dr + pz.sc * dc;
      if (projG >= projS) { rollOne(pz, 0, d); rollOne(pz, 1, d); } else { rollOne(pz, 1, d); rollOne(pz, 0, d); }
    }
    function isWin(pz) { return !!(pz.gl && pz.sl); }
    function bfsTilt(pz) {
      var k0 = JSON.stringify(pz), seen = {}; seen[k0] = true;
      var q = [{ p: U.clone(pz), path: [] }];
      for (var head = 0; head < q.length && head < 30000; head++) {
        var cur = q[head];
        if (isWin(cur.p)) return cur.path;
        for (var d = 0; d < 4; d++) {
          var np = U.clone(cur.p); tilt(np, d);
          var k = JSON.stringify(np);
          if (seen[k]) continue; seen[k] = true;
          q.push({ p: np, path: cur.path.concat([{ action: 'tilt', idx: d }]) });
        }
      }
      return null;
    }
    U.wrapPuzzle('sp_tilt', {
      title: '滚珠盘',
      init: function () { return U.clone(INIT); },
      isSolved: isWin,
      act: function (pz, action, idx) {
        if (action === 'reset') { var n = U.clone(INIT); Object.keys(n).forEach(function (k) { pz[k] = n[k]; }); return { ok: true }; }
        if (action === 'tilt') { tilt(pz, parseInt(idx, 10)); return { ok: true }; }
        return { ok: true };
      },
      solveSteps: function (pz) {
        var st = bfsTilt(pz);
        if (!st) st = [{ action: 'reset' }].concat(bfsTilt(INIT) || []);
        return st;
      },
      hint: function (pz, s, tier) {
        if (tier === 1) return '点盘子四周的箭头让整个盘倾斜：两颗钢珠一起往那边滚，撞到墙或另一颗球才停。金珠进金孔、银珠进银孔。';
        if (tier === 2) return '球落进自己颜色的孔就会被吸住锁定。先让一颗球进洞，或拿它当挡板帮另一颗停在半路。点 ↻ 重置。';
        var st = bfsTilt(pz);
        if (!st) return '当前卡住了，点 ↻ 重置后再按提示。';
        if (!st.length) return '两颗球都已进洞。';
        var names = ['上', '右', '下', '左'];
        return '最少 ' + st.length + ' 步：依次点倾斜箭头 ' + st.map(function (x) { return names[x.idx]; }).join(' → ');
      },
      render: function (pz) {
        var T = 60, X0 = 178, Y0 = 62, o = '';
        o += '<rect x="' + (X0 - 11) + '" y="' + (Y0 - 11) + '" width="' + (5 * T + 22) + '" height="' + (5 * T + 22) + '" rx="12" fill="#1d2523" stroke="#8c6b35" stroke-width="5"/>';
        for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) o += '<rect x="' + (X0 + c * T + 3) + '" y="' + (Y0 + r * T + 3) + '" width="' + (T - 6) + '" height="' + (T - 6) + '" fill="#2b3632" stroke="#1a211e" stroke-width="1.5"/>';
        o += '<circle cx="' + (X0 + G_T.c * T + T / 2) + '" cy="' + (Y0 + G_T.r * T + T / 2) + '" r="20" fill="#6b4c16" stroke="#f0cf7c" stroke-width="4"/>';
        o += '<circle cx="' + (X0 + S_T.c * T + T / 2) + '" cy="' + (Y0 + S_T.r * T + T / 2) + '" r="20" fill="#2b3438" stroke="#d8e4e8" stroke-width="4"/>';
        o += '<g stroke="#cbb37a" stroke-width="6" stroke-linecap="round">';
        for (var r2 = 0; r2 < 5; r2++) for (var c2 = 0; c2 < 5; c2++) {
          var x = X0 + c2 * T, y = Y0 + r2 * T;
          if (WALLS[r2 + ',' + c2 + '>' + r2 + ',' + (c2 + 1)]) o += '<line x1="' + (x + T) + '" y1="' + y + '" x2="' + (x + T) + '" y2="' + (y + T) + '"/>';
          if (WALLS[r2 + ',' + c2 + '>' + (r2 + 1) + ',' + c2]) o += '<line x1="' + x + '" y1="' + (y + T) + '" x2="' + (x + T) + '" y2="' + (y + T) + '"/>';
        }
        o += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + (5 * T) + '" height="' + (5 * T) + '" fill="none" stroke="#cbb37a" stroke-width="6"/></g>';
        var gx = X0 + pz.gc * T + T / 2, gy = Y0 + pz.gr * T + T / 2, sx = X0 + pz.sc * T + T / 2, sy = Y0 + pz.sr * T + T / 2;
        o += '<circle cx="' + gx + '" cy="' + gy + '" r="19" fill="#e0b34c" stroke="#1d1407" stroke-width="3"/><circle cx="' + (gx - 6) + '" cy="' + (gy - 6) + '" r="4.5" fill="#fff3c4"/>';
        o += '<circle cx="' + sx + '" cy="' + sy + '" r="19" fill="#d5e0e4" stroke="#1d2528" stroke-width="3"/><circle cx="' + (sx - 6) + '" cy="' + (sy - 6) + '" r="4.5" fill="#fff"/>';
        function tbtn(x, y, w, h, idx, dir) {
          return '<g class="pz-tile" data-act="tilt" data-idx="' + idx + '"><rect class="pz-bg" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#2b3732" stroke="#c99a4b" stroke-width="2.5"/>' + arrowPath(x + w / 2, y + h / 2, dir, 26) + '</g>';
        }
        o += tbtn(X0 + 2 * T - 18, Y0 - 54, 66, 34, 0, 'U') + tbtn(X0 + 2 * T - 18, Y0 + 5 * T + 18, 66, 34, 2, 'D') +
          tbtn(X0 - 64, Y0 + 2 * T - 18, 40, 66, 3, 'L') + tbtn(X0 + 5 * T + 24, Y0 + 2 * T - 18, 40, 66, 1, 'R');
        o += '<rect x="566" y="86" width="118" height="190" rx="10" fill="#1b231f" stroke="#8c6b35" stroke-width="3"/>' +
          '<circle cx="594" cy="130" r="13" fill="#e0b34c" stroke="#1d1407" stroke-width="2.5"/>' + arrowPath(628, 130, 'R', 24) + '<circle cx="658" cy="130" r="12" fill="#6b4c16" stroke="#f0cf7c" stroke-width="3.5"/>' +
          '<circle cx="594" cy="228" r="13" fill="#d5e0e4" stroke="#1d2528" stroke-width="2.5"/>' + arrowPath(628, 228, 'R', 24) + '<circle cx="658" cy="228" r="12" fill="#2b3438" stroke="#d8e4e8" stroke-width="3.5"/>';
        o += rotArc(625, 316, 22, true, '#cbbd9c');
        var st = isWin(pz) ? Art.vicon('check', 230, 22, 28) : '<circle cx="202" cy="22" r="11" fill="' + (pz.gl ? '#556040' : '#e0b34c') + '" stroke="#1d1407" stroke-width="2"/><circle cx="258" cy="22" r="11" fill="' + (pz.sl ? '#5c6d72' : '#d5e0e4') + '" stroke="#1d2528" stroke-width="2"/>';
        var resetBtn = '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 700 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtn, false);
      }
    });
  })();

  // ======================================================================
  // 5. sp_seg：灯管阵拨杆拼纹（5 个拨杆各翻转固定灯管组，拼出目标灯阵）
  // ======================================================================
  (function () {
    function mOf(cells) { var m = 0; cells.forEach(function (i) { m |= (1 << i); }); return m; }
    var V = [
      mOf([0, 1, 2, 3, 4, 10, 15, 20]),
      mOf([0, 6, 12, 18, 24, 4, 8, 16]),
      mOf([2, 7, 10, 11, 12, 13, 14, 17, 22]),
      mOf([6, 8, 10, 14, 16, 18, 20, 24]),
      mOf([20, 21, 22, 23, 24, 2, 7, 17])
    ];
    var TARGET = V[0] ^ V[2] ^ V[4];
    function solveSubset(curMask) {
      var delta = curMask ^ TARGET, best = null;
      for (var sub = 0; sub < 32; sub++) {
        var x = 0, cnt = 0;
        for (var k = 0; k < 5; k++) if (sub & (1 << k)) { x ^= V[k]; cnt++; }
        if (x === delta && (!best || cnt < best.length)) {
          best = []; for (var j = 0; j < 5; j++) if (sub & (1 << j)) best.push(j);
        }
      }
      return best;
    }
    function lampGrid(x0, y0, step, mask) {
      var s = '';
      for (var i = 0; i < 25; i++) {
        var r = Math.floor(i / 5), c = i % 5, x = x0 + c * step, y = y0 + r * step, on = !!(mask & (1 << i));
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + (step * 0.35).toFixed(1) + '" fill="' + (on ? '#ffe07a' : '#222b27') + '" stroke="' + (on ? '#fff2bc' : '#4a5852') + '" stroke-width="2.2"/>';
      }
      return s;
    }
    U.wrapPuzzle('sp_seg', {
      title: '灯管板',
      init: function () { return { mask: V[1] ^ V[3] ^ V[2] ^ V[0] }; },
      isSolved: function (pz) { return pz.mask === TARGET; },
      act: function (pz, action, idx) {
        if (action === 'flip') { pz.mask = pz.mask ^ V[parseInt(idx, 10)]; return { ok: true }; }
        return { ok: true };
      },
      solveSteps: function (pz) {
        return (solveSubset(pz.mask) || []).map(function (k) { return { action: 'flip', idx: k }; });
      },
      hint: function (pz, s, tier) {
        if (tier === 1) return '下面五个拨杆，每个上面的小圆点图标出了它控制哪几格灯：拨动它，主板上的那几格灯就会亮灭翻转。目标是拼成右上框里的灯阵。';
        if (tier === 2) return '同一个拨杆拨两次等于没动。先对照目标图看哪些灯「多亮了」或「少亮了」，再挑能抵消这些格子的拨杆。';
        var sub = solveSubset(pz.mask) || [];
        return sub.length ? '只需把这 ' + sub.length + ' 个拨杆各拨一次：从左数第 ' + sub.map(function (k) { return k + 1; }).join('、') + ' 个。' : '已经拼好了。';
      },
      render: function (pz) {
        var o = '';
        o += '<rect x="20" y="12" width="276" height="276" rx="14" fill="#18201d" stroke="#8c6b35" stroke-width="4.5"/>';
        o += lampGrid(54, 46, 52, pz.mask);
        o += arrowPath(332, 150, 'R', 34);
        o += '<rect x="366" y="36" width="190" height="228" rx="10" fill="#1a211f" stroke="#c99a4b" stroke-width="3.5"/>' +
          lampGrid(405, 80, 28, TARGET) + Art.vicon('check', 534, 238, 28, pz.mask === TARGET ? '#8ef0a0' : '#4b5e53');
        // 右侧翻转规则小图：亮灯被作用 → 熄灭
        o += '<rect x="572" y="36" width="92" height="228" rx="8" fill="#1b231f" stroke="#6d5732" stroke-width="2.5"/>';
        o += '<circle cx="606" cy="74" r="12" fill="#ffe07a" stroke="#fff2bc" stroke-width="2"/><path d="M630 62 L638 74 L630 86" stroke="#c99a4b" stroke-width="3" fill="none"/>' + arrowPath(618, 110, 'D', 22) + '<circle cx="606" cy="146" r="12" fill="#222b27" stroke="#4a5852" stroke-width="2.2"/>';
        o += '<circle cx="606" cy="196" r="12" fill="#222b27" stroke="#4a5852" stroke-width="2.2"/>' + arrowPath(632, 196, 'R', 18) + '<circle cx="648" cy="196" r="12" fill="#ffe07a" stroke="#fff2bc" stroke-width="2"/>';
        for (var k = 0; k < 5; k++) {
          var bx = 34 + k * 126, by = 308;
          o += '<g class="pz-tile" data-act="flip" data-idx="' + k + '">' +
            '<rect class="pz-bg" x="' + bx + '" y="' + by + '" width="108" height="100" rx="9" fill="#28322e" stroke="#8c6b35" stroke-width="3"/>';
          for (var i = 0; i < 25; i++) {
            var r = Math.floor(i / 5), c = i % 5, aff = !!(V[k] & (1 << i));
            o += '<circle cx="' + (bx + 24 + c * 15) + '" cy="' + (by + 12 + r * 15) + '" r="5.2" fill="' + (aff ? '#f0cf7c' : '#151b18') + '"/>';
          }
          o += '</g>';
        }
        var st = pz.mask === TARGET ? Art.vicon('check', 230, 22, 28) : statusMismatchDots(pz.mask);
        return Art.svgWrap('0 0 680 422', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st));
      }
    });
    function statusMismatchDots(mask) {
      var diff = 0; for (var i = 0; i < 25; i++) if (!!(mask & (1 << i)) !== !!(TARGET & (1 << i))) diff++;
      return '<circle cx="205" cy="22" r="11" fill="#222b27" stroke="#f0cf7c" stroke-width="2.5"/>' + Art.txt(262, 30, diff + '', 24, '#f0dcaa', 'font-weight="bold"');
    }
  })();

  // ======================================================================
  // 6. sp_eq：图形方程锁（三符号方程组）
  // ======================================================================
  U.makeEqLock('sp_eq', {
    title: '符号锁',
    syms: ['tri', 'cir', 'sq'],
    eqs: [
      { terms: [{ sym: 'tri', n: 1, sign: 1 }, { sym: 'cir', n: 1, sign: 1 }], rhs: 11 },
      { terms: [{ sym: 'tri', n: 1, sign: 1 }, { sym: 'cir', n: 1, sign: -1 }], rhs: 3 },
      { terms: [{ sym: 'tri', n: 1, sign: 1 }, { sym: 'sq', n: 1, sign: 1 }], rhs: 12 },
      { terms: [{ sym: 'cir', n: 1, sign: 1 }, { sym: 'sq', n: 1, sign: 1 }], rhs: 9 }
    ],
    targets: [
      [{ sym: 'tri', n: 1, sign: 1 }],
      [{ sym: 'sq', n: 1, sign: 1 }],
      [{ sym: 'cir', n: 1, sign: 1 }],
      [{ sym: 'tri', n: 1, sign: 1 }, { sym: 'sq', n: 1, sign: -1 }]
    ],
    answer: [7, 5, 4, 2],
    h1: '上排四行等式里，相同的彩色图形代表同一个数字。算出后对照下排四个组合，把四个拨轮拨到对应的数（拨对自动开锁，也可点钥匙）。',
    h2: '第 1、2 行相加：2 个 ▲ = 14，所以 ▲=7、●=4，再由第 3 行得 ■=5。最后一轮是 ▲−■。'
  });
})(typeof window !== 'undefined' ? window : globalThis);
