/* Khuôn lời giải cho những câu cùng kiểu lặp lại ở nhiều đề. Mỗi khuôn trả về đúng các tham số còn lại của tn / tln / tl.
   Nạp sau decuong.js, trước de01.js. */
(() => {
const { tx, so, eq, te, giai: G } = VL, r = VL.R;
const ab = (g, dau) => ({ ...g, buoc: g.buoc.map(([t, m], i) => [(dau[i] ? dau[i] + ') ' : '') + t, m]) });
const V = 'v (m/s)', S = 't (s)', bay = [0, .1, .2, .3, .4, .5];
VL.K = {
  ab,
  /* câu lặp lại của đề cương: dùng lại lời giải và mô phỏng của câu gốc, o chỉ ghi phần khác. Ô bỏ trống trong o.vi thì giữ lí do gốc */
  nhu(id, o = {}) { const { id: _, de, so: n, ...c } = VL.CAU[id]; return { ...c, nhu: id, ...o, ...(o.vi ? { vi: c.vi.map((x, i) => o.vi[i] ?? x) } : {}) }; },
  /* đồ thị kèm đề: p là các điểm gãy, xt yt là số ghi trên trục */
  vt: (p, xt, yt, ten = '', o = {}) => ({ x: S, y: V, xt, yt, dg: [{ p, m: o.m || 'q-v' }], ten, ...o }),
  dt: (p, xt, yt, ten, x = 't (s)', y = 'd (m)') => ({ x, y, xt, yt, dg: [{ p, m: 'q-v' }], ten }),

  /* III.1: ném ngang, hỏi tầm xa */
  voi: (h, v0, xem) => { const g = G('nem-ngang', { h, v0, g: 10 }); return [+g.kq.L.toFixed(3), 'm', g, ['tha-hang', { che: 'voi', v0, h, cach: Math.max(1, Math.round(g.kq.L * .7)), gio: 0, g: 10 }, xem || 'Kéo chỗ đứng tới đúng khoảng cách bạn tính, rồi thử thêm gió.']]; },
  /* III.2: thang máy đi lên theo đồ thị hình thang, hỏi lực căng ở giai đoạn 1 hoặc 3 */
  thang(m, V, t1, t2, t3, doan) {
    const dau = doan === 1, a = dau ? V / t1 : -V / (t3 - t2), g = G('thang-may', { m, a, g: 10, v0: dau ? 0 : V, v: dau ? V : 0, t: dau ? t1 : t3 - t2 });
    return [g.kq.T, 'N', { ...g, biet: [`$m=${tx(m)}\\dv{kg}$`, dau ? `đồ thị: từ $0$ đến $${tx(t1)}\\dv{s}$, $v$ tăng từ $0$ lên $${tx(V)}\\dv{m/s}$` : `đồ thị: từ $${tx(t2)}$ đến $${tx(t3)}\\dv{s}$, $v$ giảm từ $${tx(V)}\\dv{m/s}$ về $0$`, '$g=10\\dv{m/s²}$'] },
      ['thang-may', { che: 'hang', chieu: 'len', m, V, t1, t2: t2 - t1, t3: t3 - t2, g: 10 }, dau ? 'Xem lực căng lúc tăng tốc, lúc chạy đều và lúc hãm: ba giá trị khác nhau.' : 'Thang vẫn đi lên nhưng đang hãm: xem lực căng tụt xuống dưới trọng lượng.'],
      { hinh: [VL.K.vt([[0, 0], [t1, V], [t2, V], [t3, 0]], Array.from({ length: 6 }, (_, i) => i * t3 / 5), [1, 2, 3])] }];
  },
  /* III.3: dây thứ ba giữ cân bằng hai dây vuông góc */
  neo(F1, F2, vat, day) {
    const g = G('hop-luc', { F1, F2, goc: 90 }), F = +g.kq.F.toFixed(3);
    return [F, 'N', { ...g, biet: [`$T_1=${tx(F1)}\\dv{N}$`, `$T_2=${tx(F2)}\\dv{N}$`, '$\\vec T_1\\perp\\vec T_2$', 'đứng cân bằng'], tim: `lực căng $T_3$ của ${day} thứ ba`, buoc: [
      ['Viết điều kiện cân bằng', `${vat} đứng yên nên hợp lực theo phương ngang bằng 0: $$\\vec T_1+\\vec T_2+\\vec T_3=\\vec0\\Rightarrow\\vec T_3=-(\\vec T_1+\\vec T_2)$$(1)\nDây thứ ba kéo ngược chiều và bằng độ lớn hợp lực của hai dây kia.`],
      ['Tính hợp lực của hai dây vuông góc', `$$T_{12}=\\sqrt{T_1^2+T_2^2}=\\sqrt{${tx(F1)}^2+${tx(F2)}^2}=\\sqrt{${tx(F1 * F1 + F2 * F2)}}=${tx(F)}\\dv{N}$$(2)`],
      ['Suy ra lực căng dây thứ ba', `$$T_3=T_{12}=${tx(F)}\\dv{N}$$(3)\nDây này phải đặt lệch với phương của $\\vec T_1$ (kéo dài về phía sau) một góc $\\beta$ có $\\tan\\beta=\\dfrac{T_2}{T_1}=\\dfrac{${tx(F2)}}{${tx(F1)}}$, tức $\\beta\\approx${tx(Math.atan2(F2, F1) * 180 / Math.PI, 1)}^\\circ$.`]],
      dap: `$T_3=${tx(F)}\\dv{N}$`, goi: ['Đứng cân bằng thì tổng ba lực căng bằng bao nhiêu?', 'Tìm hợp lực của hai dây đầu trước. Hai dây vuông góc với nhau.', 'Dây thứ ba phải triệt tiêu đúng hợp lực đó.'] },
      ['hop-luc', { che: 'hai', canh: 'tru', F1, F2, goc: 90, can: true }, 'Mũi tên $\\vec F_3$ là dây thứ ba. Đổi góc giữa hai dây xem $\\vec F_3$ đổi thế nào.']];
  },
  /* III.4: xe đang chạy thì hãm */
  ham: (m, Fh, Fc, xe = 'oto', v = 72) => { const g = G('ham', { m, Fh, Fc, tan: m >= 10000 }); return [+g.kq.a.toFixed(3), 'm/s²', g, ['phanh', { che: 'luc', m, Fh, Fc, v, xe }, 'Hai mũi tên lực cùng hướng về phía sau. Tăng khối lượng xem gia tốc nhỏ đi.']]; },

  /* IV.1: thả liên tiếp từ máy bay */
  tha(h, v0, dt, may = 'máy bay', vat = 'kiện hàng') {
    const g = G('tha-lien-tiep', { h, v0, dt, g: 10 }), { t, L, dx } = g.kq;
    return [{ ...ab(g, ['', 'a', 'a', 'b']), dap: `a) $t${eq(t, 2)}\\dv{s}$, $L${eq(L, 2)}\\dv{m}$; b) $\\Delta x${eq(dx, 2)}\\dv{m}$` },
      [[.25, `Tính đúng thời gian rơi $t${eq(t, 2)}\\dv{s}$`], [.25, `Tính đúng tầm bay xa $L${eq(L, 2)}\\dv{m}$`], [.25, `Lập luận: hai ${vat} rơi như nhau nên khoảng cách hai điểm rơi bằng quãng ${may} bay trong $\\Delta t$`], [.25, `Tính đúng $\\Delta x${eq(dx, 2)}\\dv{m}$`]],
      ['tha-hang', { che: 'lien', h, v0, dt, g: 10 }, `Các ${vat} đang rơi luôn nằm thẳng hàng ngay dưới ${may}. Vì sao?`]];
  },
  /* IV.2: động cơ ion */
  ion(m, F, T) {
    const g = G('ion', { m, F, T }), { a, v, s, t } = g.kq;
    return [{ ...ab(g, ['a', 'b', 'b', 'b']), dap: `a) $a=${te(a)}\\dv{m/s²}$; b) $v${eq(v, 2)}\\dv{m/s}$, $s${eq(s, 0)}\\dv{m}${eq(s / 1000, 1)}\\dv{km}$` },
      [[.25, `Viết $a=\\dfrac Fm$ và tính đúng $a=${te(a)}\\dv{m/s²}$`], [.25, `Đổi đúng $${tx(T)}\\dv{giờ}=${tx(t)}\\dv{s}$`], [.25, `Tính đúng $v${eq(v, 2)}\\dv{m/s}$`], [.25, `Tính đúng $s${eq(s, 0)}\\dv{m}$`]],
      ['ion', { m, F, T }, 'Lực chỉ bằng sức nặng vài tờ giấy mà đẩy liên tục nhiều giờ nên tốc độ cứ tăng mãi.']];
  },
  /* IV.3: đồ thị v–t hình thang; ca = hỏi cả gia tốc lúc tăng tốc */
  hinhThang(Vm, t1, t2, t3, xt, vat = 'xe', ca = false) {
    const g = G('hinh-thang', { V: Vm, t1, t2, t3 }), { a1, a3, s, s1, s2, s3 } = g.kq, c = `$$a_3=\\dfrac{0-${tx(Vm)}}{${tx(t3)}-${tx(t2)}}${eq(a3, 2)}\\dv{m/s²}$$(${ca ? 2 : 1})\nDấu trừ cho biết gia tốc ngược chiều chuyển động: ${vat} chậm dần đều, mỗi giây tốc độ giảm $${tx(-a3, 2)}\\dv{m/s}$.`, k = ca ? 2 : 1;
    return [{ ...g, tim: ca ? 'gia tốc lúc tăng tốc, lúc giảm tốc; tổng quãng đường' : 'gia tốc lúc giảm tốc; tổng quãng đường', buoc: [
      ['a) Tính gia tốc', `Gia tốc là độ dốc của đồ thị $v-t$: $a=\\dfrac{\\Delta v}{\\Delta t}$.\n` + (ca ? `Giai đoạn tăng tốc: $$a_1=\\dfrac{${tx(Vm)}-0}{${tx(t1)}-0}${eq(a1, 2)}\\dv{m/s²}$$(1)\nGiai đoạn giảm tốc: ` : '') + c],
      ['b) Chia hình dưới đồ thị', `Quãng đường bằng diện tích dưới đường $v-t$. Chia thành tam giác, chữ nhật, tam giác: $$s_1=\\tfrac12\\cdot${tx(t1)}\\cdot${tx(Vm)}=${tx(s1)}\\dv{m}$$(${k + 1})$$s_2=(${tx(t2)}-${tx(t1)})\\cdot${tx(Vm)}=${tx(s2)}\\dv{m}$$(${k + 2})$$s_3=\\tfrac12\\cdot(${tx(t3)}-${tx(t2)})\\cdot${tx(Vm)}=${tx(s3)}\\dv{m}$$(${k + 3})`],
      ['b) Cộng lại', `$$s=${tx(s1)}+${tx(s2)}+${tx(s3)}=${tx(s)}\\dv{m}$$(${k + 4})`]],
      dap: `a) ${ca ? `$a_1${eq(a1, 2)}\\dv{m/s²}$, ` : ''}$a_3${eq(a3, 2)}\\dv{m/s²}$; b) $s=${tx(s)}\\dv{m}$` },
      ca ? [[.25, `Tính đúng $a_1${eq(a1, 2)}\\dv{m/s²}$`], [.25, `Tính đúng $a_3${eq(a3, 2)}\\dv{m/s²}$, có dấu trừ`], [.25, 'Nêu quãng đường là diện tích dưới đồ thị $v-t$ và chia đúng các phần'], [.25, `Tính đúng $s=${tx(s)}\\dv{m}$`]]
        : [[.25, 'Viết đúng $a=\\dfrac{\\Delta v}{\\Delta t}$ và đọc đúng số trên đồ thị'], [.25, `Tính đúng $a${eq(a3, 2)}\\dv{m/s²}$, có dấu trừ`], [.25, 'Nêu quãng đường là diện tích dưới đồ thị $v-t$ và chia đúng các phần'], [.25, `Tính đúng $s=${tx(s)}\\dv{m}$`]],
      ['do-thi', { che: 'vt', pts: [[0, 0], [t1, Vm], [t2, Vm], [t3, 0]] }, 'Diện tích được tô dần khi xe chạy. Kéo một đỉnh của đồ thị xem quãng đường đổi ra sao.'],
      { hinh: [VL.K.vt([[0, 0], [t1, Vm], [t2, Vm], [t3, 0]], xt, [Vm / 3, 2 * Vm / 3, Vm])] }];
  },
  /* I.12: đồ thị v–t của vật rơi, đường thẳng qua gốc tới (t, v). hoi: g | s (quãng đường tới T) | v (tốc độ lúc T) */
  roiDoThi(t, v, hoi, T = t) {
    const g = v / t, vT = g * T, s = vT * T / 2, dau = ['Đọc gia tốc từ đồ thị', `Đồ thị $v-t$ là đường thẳng qua gốc toạ độ nên vật nhanh dần đều. Độ dốc của đường là gia tốc: $$g=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{${tx(v)}-0}{${tx(t)}-0}${eq(g, 2)}\\dv{m/s²}$$(1)`];
    return {
      biet: [`đồ thị qua $(0;\\,0)$ và $(${tx(t)}\\dv{s};\\,${VL.txx(v, 1)}\\dv{m/s})$`, '$v_0=0$'], tim: { g: 'gia tốc rơi tự do $g$', s: `quãng đường rơi trong $${tx(T)}\\dv{s}$ đầu`, v: `tốc độ lúc $t=${tx(T)}\\dv{s}$` }[hoi],
      buoc: hoi === 'g' ? [dau, ['Kiểm tra ở vạch khác', `Mỗi $0,1\\dv{s}$ tốc độ tăng đều $${tx(g * .1, 2)}\\dv{m/s}$, đúng là một đường thẳng.`]] : hoi === 'v' ? [dau, ['Tính tốc độ', `$$v=gt=${tx(g, 2)}\\cdot${tx(T)}${eq(vT, 2)}\\dv{m/s}$$(2)`]]
        : [['Đọc tốc độ trên đồ thị', `Lúc $t=${tx(T)}\\dv{s}$, đồ thị cho $v=${tx(vT, 2)}\\dv{m/s}$.`], ['Tính quãng đường bằng diện tích', `Phần dưới đường $v-t$ từ $0$ đến $${tx(T)}\\dv{s}$ là tam giác vuông: $$s=\\tfrac12\\cdot t\\cdot v=\\tfrac12\\cdot${tx(T)}\\cdot${tx(vT, 2)}${eq(s, 3)}\\dv{m}$$(1)`]],
      thu: hoi === 's' ? `Gia tốc $g=\\dfrac{${tx(vT, 2)}}{${tx(T)}}${eq(g, 2)}\\dv{m/s²}$, nên $s=\\tfrac12gt^2=\\tfrac12\\cdot${tx(g, 2)}\\cdot${tx(T)}^2${eq(s, 3)}\\dv{m}$.` : hoi === 'v' ? `$${tx(T)}\\dv{s}$ nằm giữa hai vạch $0,3$ và $0,4\\dv{s}$, tốc độ cũng nằm giữa $3$ và $4\\dv{m/s}$.` : `Lúc $0,2\\dv{s}$: $v=${tx(g, 2)}\\cdot0,2=${tx(g * .2, 2)}\\dv{m/s}$, khớp với đường trên hình.`,
      dap: { g: `$g${eq(g, 2)}\\dv{m/s²}$`, s: `$s${eq(s, 3)}\\dv{m}$`, v: `$v${eq(vT, 2)}\\dv{m/s}$` }[hoi], kq: { g, s, v: vT },
      goi: { g: ['Trên đồ thị $v-t$, đại lượng nào là độ dốc?', 'Lấy điểm cuối đường: tốc độ chia cho thời gian.'], s: ['Trên đồ thị $v-t$, quãng đường là diện tích phần dưới đường.', 'Phần đó là hình gì? Đáy và chiều cao bằng bao nhiêu?'], v: ['Đường thẳng qua gốc: tốc độ tỉ lệ thuận với thời gian.', 'Tìm độ dốc trước, rồi nhân với thời gian.'] }[hoi],
      sai: x => hoi === 'g' ? `Với gia tốc ${so(x, 2)} m/s² thì lúc ${so(t)} s vật phải đạt ${so(x * t, 2)} m/s, còn đồ thị cho ${VL.sx(v, 1)} m/s.` : hoi === 'v' ? `Tốc độ ${so(x, 2)} m/s ứng với lúc ${so(x / g, 2)} s trên đồ thị, không phải ${so(T)} s.` : `Đi ${so(x, 3)} m trong ${so(T)} s là tốc độ trung bình ${so(x / T, 2)} m/s. Vật nhanh dần từ 0 đến ${so(vT, 2)} m/s nên tốc độ trung bình phải là ${so(vT / 2, 2)} m/s.`,
      nham: hoi === 'g' ? [[v, `Đó là tốc độ lúc ${so(t)} s. Gia tốc phải chia tốc độ cho thời gian.`], [2 * g, 'Gấp đôi độ dốc của đường. Công thức $g=\\dfrac{2s}{t^2}$ dùng với quãng đường, còn đây là đồ thị vận tốc: $g=\\dfrac vt$.'], [g / 4, `Lấy $\\dfrac{v}{t}$ rồi chia nhầm. Đọc lại: $\\dfrac{${tx(v)}}{${tx(t)}}$.`]]
        : hoi === 's' ? [[vT * T, 'Đó là $v\\cdot t$, đúng cho chuyển động đều với tốc độ cuối. Vật nhanh dần từ 0 nên phải lấy nửa: diện tích **tam giác**.'], [vT, `Đó là tốc độ lúc ${so(T)} s, chưa phải quãng đường.`]] : []
    };
  },
  roiHinh: (t, v, yt = [1, 2, 3], net = []) => ({ hinh: [VL.K.vt([[0, 0], [t, v]], bay.filter(x => x <= t + .001), yt, '', { net })] }),
  roiSim: (xem, g) => ['roi', { che: 'chup', kk: false, a: 'bi', h: 1.3, dt: .1, ...(g ? { g } : {}) }, xem || 'Thả bi, đọc bảng vị trí và đồ thị rồi tự tính $g$.'],
  /* bảng số liệu rơi tự do */
  bang: (t, s, ten = 'Quãng đường $s$ (m)', c = 3) => ({ bang: [['Thời gian $t$ (s)', ...t.map(x => so(x))], [ten, ...s.map(x => VL.sx(x, c))]] })
};
})();
