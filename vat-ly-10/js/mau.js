/* Mẫu lời giải theo số.
   Mỗi mẫu dùng cho ba việc: lời giải câu trong đề, máy giải (người học nhập số của mình) và đổi số để luyện thêm.
     nhap   [[khoá, nhãn, đơn vị, giá trị đầu]]
     giai(p, hoi)  -> { biet, tim, buoc:[[tiêu đề, chữ]], thu, dap, goi:[...], sai(x), nham:[[giá trị, vì sao ra số đó]], kq:{} }
     de(p), hoi, dv, ngau()   đề bài sinh từ số ngẫu nhiên, đại lượng hỏi, đơn vị, bộ số ngẫu nhiên
     sim(p) mô phỏng tương ứng */
(() => {
const { tx, te, so, eq, R, chonNgau: ch } = VL;
const MAU = VL.MAU = {}, mau = (id, o) => { o.id = id; MAU[id] = o; };
VL.giai = (id, p = {}, o = {}) => {
  const m = MAU[id], q = Object.fromEntries(m.nhap.map(n => [n[0], n[3]]));
  Object.assign(q, p);
  const g = m.giai(q, o.hoi || m.hoi);
  if (!g.dap) g.dap = g.kl;
  return { ...g, ...o, mau: id, p: q };
};
const B = (k, v, dv, d = 4) => `$${k}=${tx(v, d)}\\dv{${dv}}$`;
const gan = (a, b, e = .012) => Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * e);
VL.gan_ = gan;

/* ===== Chương 1 ===== */
mau('sai-so', {
  ten: 'Sai số của phép đo trực tiếp', dang: 'sai-so', hoi: 'tb', dv: 's',
  nhap: [['A', 'Các lần đo, cách nhau bằng dấu chấm phẩy', '', '0,80; 0,82; 0,78'], ['dc', 'Sai số dụng cụ $\\Delta A_{dc}$', '', .01]],
  giai(p) {
    const a = (Array.isArray(p.A) ? p.A : String(p.A).split(/[;\n]/).map(VL.docSo)).filter(isFinite), n = a.length, tb = a.reduce((x, y) => x + y, 0) / n;
    const d = a.map(x => Math.abs(x - tb)), dn = d.reduce((x, y) => x + y, 0) / n, D = dn + p.dc, sig = D / tb * 100;
    const cs = Math.max(...a.map(x => (String(x).split('.')[1] || '').length), (String(p.dc).split('.')[1] || '').length), k = p.dv || '', c = Math.min(cs + 1, 5);
    return {
      biet: [`$n=${n}$ lần đo`, B('\\Delta A_{dc}', p.dc, k)], tim: 'giá trị trung bình, sai số tuyệt đối và sai số tỉ đối',
      buoc: [
        ['Tính giá trị trung bình', `$$\\tb{A}=\\dfrac{A_1+A_2+\\dots+A_n}{n}=\\dfrac{${a.map(x => tx(x, 5)).join('+')}}{${n}}${eq(tb, c)}\\dv{${k}}$$(1)`],
        ['Tính sai số ngẫu nhiên từng lần rồi lấy trung bình', `${a.map((x, i) => `$\\Delta A_{${i + 1}}=|${tx(tb, c)}-${tx(x, 5)}|${eq(d[i], c)}$`).join('; ')}\n$$\\tb{\\Delta A}=\\dfrac{${d.map(x => tx(x, c)).join('+')}}{${n}}${eq(dn, c)}\\dv{${k}}$$(2)`],
        ['Cộng sai số dụng cụ', `$$\\Delta A=\\tb{\\Delta A}+\\Delta A_{dc}=${tx(dn, c)}+${tx(p.dc, 5)}${eq(dn + p.dc, c)}\\dv{${k}}$$(3)`],
        ['Tính sai số tỉ đối và viết kết quả', `$$\\delta A=\\dfrac{\\Delta A}{\\tb{A}}\\cdot100\\%=\\dfrac{${tx(D, c)}}{${tx(tb, c)}}\\cdot100\\%${eq(sig, 2)}\\%$$(4)\nViết $\\tb A$ và $\\Delta A$ cùng số chữ số thập phân: $A=${VL.txx(tb, cs)}\\pm${VL.txx(Math.max(D, 10 ** -cs), cs)}\\dv{${k}}$.`]
      ],
      kl: `$\\tb{A}${eq(tb, c)}\\dv{${k}}$, $\\Delta A${eq(D, c)}\\dv{${k}}$, $\\delta A${eq(sig, 2)}\\%$`,
      thu: `Giá trị trung bình nằm giữa số nhỏ nhất $${tx(Math.min(...a), 5)}$ và số lớn nhất $${tx(Math.max(...a), 5)}$.`,
      goi: ['Cộng tất cả các lần đo rồi chia cho số lần đo.', 'Sai số mỗi lần là độ lệch so với trung bình, luôn lấy giá trị tuyệt đối.'],
      kq: { tb, D, sig }, sai: x => `Tổng các lần đo là ${so(tb * n, c)}. Nếu trung bình là ${so(x, 4)} thì ${n} lần cộng lại phải bằng ${so(x * n, c)}.`
    };
  },
  ngau() { const c = Math.round(80 + Math.random() * 120), l = ch([[-2, 0, 2], [-1, 0, 1], [-3, 1, 2], [-4, 2, 2]]); return { A: l.map(e => (c + e) / 100), dc: .01, dv: 's' }; },
  de: p => `Đo thời gian một vật chuyển động ba lần được: ${p.A.map(x => VL.sx(x, 2) + ' s').join('; ')}. Tính thời gian trung bình.`,
  sim: p => ['sai-so', { che: 'nhap' }]
});
mau('sai-so-ti-doi', {
  ten: 'Sai số tỉ đối', dang: 'sai-so', hoi: 'sig', dv: '%',
  nhap: [['tb', 'Giá trị trung bình $\\overline A$', '', 15.24], ['D', 'Sai số tuyệt đối $\\Delta A$', '', .05]],
  giai(p) {
    const s = p.D / p.tb * 100, k = p.dv || '';
    return {
      biet: [B('\\tb{A}', p.tb, k), B('\\Delta A', p.D, k)], tim: 'sai số tỉ đối $\\delta A$',
      buoc: [['Dùng định nghĩa sai số tỉ đối', `$$\\delta A=\\dfrac{\\Delta A}{\\tb A}\\cdot100\\%$$(1)`], ['Thay số', `$$\\delta A=\\dfrac{${tx(p.D, 4)}}{${tx(p.tb, 4)}}\\cdot100\\%=${tx(s, 4)}\\%\\approx${tx(s, 2)}\\%$$(2)`]],
      thu: `$${tx(s, 2)}\\%$ của $${tx(p.tb, 4)}$ là $${tx(p.tb * +s.toFixed(2) / 100, 3)}$, xấp xỉ $\\Delta A=${tx(p.D, 4)}$.`,
      kl: `$\\delta A\\approx${tx(s, 2)}\\%$`, kq: { sig: s },
      goi: ['Sai số tỉ đối cho biết sai số tuyệt đối chiếm bao nhiêu phần trăm giá trị đo.', 'Lấy $\\Delta A$ chia cho $\\overline A$ rồi nhân 100%.'],
      sai: x => `Nếu sai số tỉ đối là ${so(x, 3)}% thì sai số tuyệt đối phải là ${so(x / 100 * p.tb, 4)}, khác ${so(p.D, 4)}.`,
      nham: [[p.D / p.tb, 'Mới chia mà chưa nhân 100 để đổi ra phần trăm.'], [p.tb / p.D, 'Chia ngược: phải lấy sai số chia cho giá trị trung bình.']]
    };
  },
  ngau: () => ({ tb: ch([12.5, 20, 25, 40, 50, 8, 16]), D: ch([.05, .1, .02, .2]) }),
  de: p => `Kết quả một phép đo có giá trị trung bình ${so(p.tb)} cm và sai số tuyệt đối ${so(p.D)} cm. Sai số tỉ đối là bao nhiêu phần trăm (lấy hai chữ số thập phân)?`,
  sim: () => ['sai-so', {}]
});

/* ===== Chương 2 ===== */
mau('do-dich-chuyen', {
  ten: 'Độ dịch chuyển khi đi hai chặng vuông góc', dang: 'do-dich-chuyen', hoi: 'd', dv: 'm',
  nhap: [['a', 'Chặng thứ nhất', 'm', 300], ['b', 'Chặng thứ hai, vuông góc', 'm', 400]],
  giai(p, hoi) {
    const d = Math.hypot(p.a, p.b), s = p.a + p.b, k = p.dv || 'm', g = VL.do_(Math.atan2(p.b, p.a));
    return {
      biet: [B('AB', p.a, k), B('BC', p.b, k), 'hai chặng vuông góc'], tim: hoi === 's' ? 'quãng đường $s$' : 'độ lớn độ dịch chuyển $d$',
      buoc: [['Vẽ hình', 'Đi từ $A$ đến $B$ rồi rẽ vuông góc đến $C$. Độ dịch chuyển là đoạn thẳng nối điểm đầu $A$ với điểm cuối $C$, tức là cạnh huyền của tam giác vuông $ABC$.'],
        ['Dùng định lí Pythagore', `$$d=\\sqrt{AB^2+BC^2}=\\sqrt{${tx(p.a)}^2+${tx(p.b)}^2}${eq(d, 2)}\\dv{${k}}$$(1)`],
        ['So với quãng đường', `Quãng đường thì cộng cả hai chặng: $s=${tx(p.a)}+${tx(p.b)}=${tx(s)}\\dv{${k}}$, dài hơn độ dịch chuyển. Hướng của độ dịch chuyển lệch $${tx(g, 1)}^\\circ$ so với chặng thứ nhất.`]],
      thu: `$${tx(d, 2)}^2${eq(d * d, 0)}$ và $${tx(p.a)}^2+${tx(p.b)}^2=${tx(p.a ** 2 + p.b ** 2, 0)}$.`, kl: `$d${eq(d, 2)}\\dv{${k}}$`, kq: { d, s },
      goi: ['Độ dịch chuyển chỉ quan tâm điểm đầu và điểm cuối, không quan tâm đi vòng thế nào.', 'Hai chặng vuông góc nên nối điểm đầu với điểm cuối được cạnh huyền.'],
      sai: x => `Nếu $d=${tx(x, 2)}$ thì $d^2=${tx(x * x, 0)}$, trong khi $${tx(p.a)}^2+${tx(p.b)}^2=${tx(p.a ** 2 + p.b ** 2, 0)}$.`,
      nham: [[s, 'Đó là quãng đường (cộng độ dài hai chặng), không phải độ dịch chuyển.'], [Math.abs(p.a - p.b), 'Trừ hai chặng chỉ đúng khi đi ngược chiều trên cùng một đường thẳng.']]
    };
  },
  ngau: () => { const [a, b] = ch([[3, 4], [6, 8], [5, 12], [8, 15], [4, 3], [12, 5]]), k = ch([10, 50, 100]); return { a: a * k, b: b * k }; },
  de: p => `Một người đi ${so(p.a)} m về hướng Đông rồi rẽ sang hướng Bắc đi tiếp ${so(p.b)} m. Độ lớn độ dịch chuyển của người đó là bao nhiêu mét?`,
  sim: p => ['do-dich-chuyen', { a: p.a, b: p.b, goc: 90 }]
});
mau('dung-xe', {
  ten: 'Phản ứng rồi phanh: có dừng kịp không?', dang: 'dung-xe', hoi: 's', dv: 'm',
  nhap: [['v', 'Tốc độ', 'km/h', 72], ['t', 'Thời gian phản ứng', 's', .5], ['a', 'Độ lớn gia tốc khi phanh', 'm/s²', 4], ['D', 'Khoảng cách tới vật cản', 'm', 65]],
  giai(p, hoi) {
    const v = p.v / 3.6, s1 = v * p.t, s2 = v * v / 2 / p.a, s = s1 + s2, kip = s <= p.D + 1e-9;
    return {
      biet: [`$v_0=${tx(p.v, 1)}\\dv{km/h}${eq(v, 2)}\\dv{m/s}$`, B('t_{pu}', p.t, 's'), B('|a|', p.a, 'm/s²'), ...(p.D ? [B('D', p.D, 'm')] : [])],
      tim: { s1: 'quãng đường trong lúc phản ứng', s2: 'quãng đường phanh', s: 'quãng đường từ lúc thấy vật cản đến khi dừng' }[hoi] || 'xe có dừng kịp không',
      buoc: [['Quãng đường trong lúc phản ứng', `Chân chưa đạp phanh nên xe vẫn chạy đều: $$s_1=v_0t_{pu}=${tx(v, 2)}\\cdot${tx(p.t)}${eq(s1, 2)}\\dv{m}$$(1)`],
        ['Quãng đường phanh', `Xe chậm dần đều tới khi $v=0$. Từ $v^2-v_0^2=2as$ với $a=-${tx(p.a)}\\dv{m/s²}$: $$s_2=\\dfrac{0-v_0^2}{2a}=\\dfrac{${tx(v, 2)}^2}{2\\cdot${tx(p.a)}}${eq(s2, 2)}\\dv{m}$$(2)`],
        ['Tổng quãng đường và so sánh', `$$s=s_1+s_2=${tx(s1, 2)}+${tx(s2, 2)}${eq(s, 2)}\\dv{m}$$(3)` + (p.D ? `\n$${tx(s, 2)}${kip ? '\\le' : '>'}${tx(p.D)}$ nên xe ${kip ? `dừng kịp, còn cách vật cản $${tx(p.D - s, 2)}\\dv{m}$` : `không dừng kịp, vượt quá $${tx(s - p.D, 2)}\\dv{m}$`}.` : '')]],
      thu: `Thời gian phanh $\\dfrac{${tx(v, 2)}}{${tx(p.a)}}=${tx(v / p.a, 2)}\\dv{s}$, tốc độ trung bình khi phanh $${tx(v / 2, 2)}\\dv{m/s}$, quãng phanh $${tx(v / 2, 2)}\\cdot${tx(v / p.a, 2)}\\approx${tx(s2, 2)}\\dv{m}$.`,
      kl: hoi === 's1' ? `$s_1${eq(s1, 2)}\\dv{m}$` : `$s${eq(s, 2)}\\dv{m}$${p.D ? (kip ? ', xe dừng kịp' : ', xe không dừng kịp') : ''}`, kq: { v, s1, s2, s },
      goi: ['Đổi km/h ra m/s: chia cho 3,6.', 'Trong thời gian phản ứng xe chưa phanh, vẫn đi thẳng đều.', 'Khi phanh dùng $v^2-v_0^2=2as$ với $v=0$.'],
      sai: x => hoi === 's1' ? `Đi ${so(x, 2)} m trong ${so(p.t)} s thì tốc độ là ${so(x / p.t, 2)} m/s, tức ${so(x / p.t * 3.6, 1)} km/h, khác ${so(p.v)} km/h.` : `Trừ đoạn phản ứng ${so(s1, 2)} m thì còn ${so(x - s1, 2)} m để phanh. Phanh hết đoạn đó từ ${so(v, 2)} m/s cần gia tốc ${so(v * v / 2 / Math.max(.01, x - s1), 2)} m/s², khác ${so(p.a)} m/s².`,
      nham: [[p.v * p.t, 'Nhân thẳng km/h với giây. Phải đổi tốc độ sang m/s trước.'], ...(hoi === 's1' ? [] : [[s2, 'Mới tính quãng đường phanh, chưa cộng đoạn xe chạy trong lúc phản ứng.'], [s1, 'Mới tính đoạn xe chạy trong lúc phản ứng, chưa cộng quãng đường phanh.']])]
    };
  },
  ngau: () => ({ v: ch([36, 54, 72, 90]), t: ch([.4, .5, .6, .8, 1]), a: ch([4, 5]), D: 0 }),
  de: p => `Ô tô chạy ${so(p.v)} km/h, người lái phản ứng sau ${so(p.t)} s rồi phanh với gia tốc có độ lớn ${so(p.a)} m/s². Từ lúc thấy vật cản đến khi dừng, xe đi được bao nhiêu mét (lấy hai chữ số thập phân)?`,
  sim: p => ['phanh', { v: p.v, t: p.t, a: p.a, D: p.D || 60 }]
});
mau('bien-doi-deu', {
  ten: 'Chuyển động thẳng biến đổi đều', dang: 'bien-doi-deu', hoi: 's', dv: 'm',
  nhap: [['v0', 'Tốc độ đầu $v_0$', 'm/s', 0], ['v', 'Tốc độ sau $v$', 'm/s', 15], ['t', 'Thời gian $t$', 's', 6]],
  giai(p, hoi) {
    const a = (p.v - p.v0) / p.t, s = (p.v + p.v0) / 2 * p.t;
    return {
      biet: [B('v_0', p.v0, 'm/s'), B('v', p.v, 'm/s'), B('t', p.t, 's')], tim: hoi === 'a' ? 'gia tốc $a$' : 'gia tốc $a$ và quãng đường $s$',
      buoc: [['Tính gia tốc', `$$a=\\dfrac{v-v_0}{t}=\\dfrac{${tx(p.v)}-${tx(p.v0)}}{${tx(p.t)}}${eq(a, 2)}\\dv{m/s²}$$(1)\n${a > 0 ? '$a$ cùng dấu với $v$: chuyển động nhanh dần đều.' : a < 0 ? '$a$ trái dấu với $v$: chuyển động chậm dần đều.' : 'Chuyển động thẳng đều.'}`],
        ['Tính quãng đường', `$$s=v_0t+\\tfrac12at^2=${tx(p.v0)}\\cdot${tx(p.t)}+\\tfrac12\\cdot${a < 0 ? `(${tx(a, 3)})` : tx(a, 3)}\\cdot${tx(p.t)}^2${eq(s, 2)}\\dv{m}$$(2)`]],
      thu: `Tốc độ trung bình $\\dfrac{${tx(p.v0)}+${tx(p.v)}}{2}=${tx((p.v + p.v0) / 2, 2)}\\dv{m/s}$, nhân $${tx(p.t)}\\dv{s}$ được $${tx(s, 2)}\\dv{m}$.`,
      kl: `$a${eq(a, 2)}\\dv{m/s²}$; $s${eq(s, 2)}\\dv{m}$`, kq: { a, s },
      goi: ['Gia tốc là độ thay đổi vận tốc trong mỗi giây.', 'Vận tốc tăng đều thì quãng đường bằng tốc độ trung bình nhân thời gian.'],
      sai: x => hoi === 'a' ? `Với gia tốc ${so(x, 2)} m/s², sau ${so(p.t)} s vận tốc là ${so(p.v0 + x * p.t, 2)} m/s, khác ${so(p.v)} m/s.` : `Đi ${so(x, 2)} m trong ${so(p.t)} s thì tốc độ trung bình là ${so(x / p.t, 2)} m/s, trong khi vận tốc tăng đều từ ${so(p.v0)} đến ${so(p.v)} m/s.`,
      nham: hoi === 'a' ? [] : [[p.v * p.t, 'Lấy tốc độ cuối nhân thời gian là coi xe chạy đều suốt với tốc độ cuối.'], [a * p.t * p.t, 'Thiếu hệ số ½ trong $\\tfrac12at^2$.']]
    };
  },
  ngau: () => { const a = ch([.5, 1, 1.5, 2, 2.5]), t = ch([4, 6, 8, 10]), v0 = ch([0, 0, 5, 10]); return { v0, v: v0 + a * t, t }; },
  de: p => `Một xe đang chạy ${so(p.v0)} m/s thì tăng tốc đều, sau ${so(p.t)} s đạt ${so(p.v)} m/s. Quãng đường xe đi được trong thời gian đó là bao nhiêu mét?`,
  sim: p => ['do-thi', { che: 'vt', pts: [[0, p.v0], [p.t, p.v]] }]
});
mau('hinh-thang', {
  ten: 'Đồ thị v – t hình thang: tăng tốc, chạy đều, phanh', dang: 'do-thi-vt', hoi: 's', dv: 'm',
  nhap: [['V', 'Tốc độ lớn nhất', 'm/s', 30], ['t1', 'Hết tăng tốc lúc', 's', 3], ['t2', 'Bắt đầu phanh lúc', 's', 12], ['t3', 'Dừng lúc', 's', 18]],
  giai(p, hoi) {
    const { V, t1, t2, t3 } = p, a1 = V / t1, a3 = -V / (t3 - t2), s1 = V * t1 / 2, s2 = V * (t2 - t1), s3 = V * (t3 - t2) / 2, s = s1 + s2 + s3;
    return {
      biet: [`từ $0$ đến $${tx(t1)}\\dv{s}$: $v$ tăng từ $0$ đến $${tx(V)}\\dv{m/s}$`, `từ $${tx(t1)}$ đến $${tx(t2)}\\dv{s}$: $v=${tx(V)}\\dv{m/s}$`, `từ $${tx(t2)}$ đến $${tx(t3)}\\dv{s}$: $v$ giảm về $0$`], tim: { a: 'gia tốc', s: 'quãng đường' }[hoi] || 'gia tốc từng giai đoạn và quãng đường',
      buoc: [['Tính gia tốc từng giai đoạn', `Gia tốc là độ dốc của đồ thị $v-t$: $a=\\dfrac{\\Delta v}{\\Delta t}$.\n- Tăng tốc: $a_1=\\dfrac{${tx(V)}-0}{${tx(t1)}-0}${eq(a1, 2)}\\dv{m/s²}$\n- Chạy đều: $a_2=0$\n- Phanh: $a_3=\\dfrac{0-${tx(V)}}{${tx(t3)}-${tx(t2)}}${eq(a3, 2)}\\dv{m/s²}$ (dấu trừ vì chậm dần)`],
        ['Tính quãng đường bằng diện tích dưới đồ thị', `$$s_1=\\tfrac12\\cdot${tx(t1)}\\cdot${tx(V)}=${tx(s1)}\\dv{m}$$(1)$$s_2=${tx(V)}\\cdot(${tx(t2)}-${tx(t1)})=${tx(s2)}\\dv{m}$$(2)$$s_3=\\tfrac12\\cdot(${tx(t3)}-${tx(t2)})\\cdot${tx(V)}=${tx(s3)}\\dv{m}$$(3)`],
        ['Cộng lại', `$$s=${tx(s1)}+${tx(s2)}+${tx(s3)}=${tx(s)}\\dv{m}$$(4)`]],
      thu: `Tính theo hình thang: $s=\\dfrac{(${tx(t3)}+${tx(t2 - t1)})\\cdot${tx(V)}}{2}=${tx((t3 + t2 - t1) * V / 2)}\\dv{m}$.`,
      kl: `$a_1${eq(a1, 2)}\\dv{m/s²}$, $a_3${eq(a3, 2)}\\dv{m/s²}$, $s=${tx(s)}\\dv{m}$, tốc độ trung bình $${tx(s / t3, 2)}\\dv{m/s}$`, kq: { a1, a3, s, s1, s2, s3, vtb: s / t3 },
      goi: ['Trên đồ thị $v-t$, độ dốc là gia tốc, diện tích dưới đường là độ dịch chuyển.', 'Chia hình dưới đồ thị thành tam giác, chữ nhật, tam giác.'],
      sai: x => `Nếu đi ${so(x, 1)} m trong ${so(t3)} s thì tốc độ trung bình là ${so(x / t3, 2)} m/s. Đếm diện tích: phần chạy đều một mình đã là ${so(s2)} m.`,
      nham: [[V * t3, 'Coi xe chạy đều với tốc độ lớn nhất suốt cả thời gian.'], [s2, 'Mới tính đoạn chạy đều, thiếu hai tam giác lúc tăng tốc và lúc phanh.'], [2 * s1 + s2 + 2 * s3, 'Hai tam giác phải chia đôi.']]
    };
  },
  ngau: () => { const V = ch([10, 12, 15, 20, 24, 30]), t1 = ch([2, 4, 5, 6]), t2 = t1 + ch([6, 8, 10]); return { V, t1, t2, t3: t2 + ch([2, 4, 5]) }; },
  de: p => `Tàu điện khởi hành, tăng tốc đều trong ${so(p.t1)} s đạt ${so(p.V)} m/s, chạy đều đến giây thứ ${so(p.t2)} thì phanh chậm dần đều và dừng ở giây thứ ${so(p.t3)}. Quãng đường tàu đi được là bao nhiêu mét?`,
  sim: p => ['do-thi', { che: 'vt', pts: [[0, 0], [p.t1, p.V], [p.t2, p.V], [p.t3, 0]] }]
});
mau('cong-van-toc', {
  ten: 'Cộng vận tốc', dang: 'cong-van-toc', hoi: 'v', dv: 'm/s',
  nhap: [['a', 'Vận tốc so với nước (hoặc sàn, không khí) $v_{12}$', 'm/s', 5], ['b', 'Vận tốc của nước (hoặc tàu, gió) $v_{23}$', 'm/s', 3], ['goc', 'Góc giữa hai vận tốc', '°', 90]],
  giai(p) {
    const c = Math.cos(VL.rad(p.goc)), v = Math.sqrt(Math.max(0, p.a ** 2 + p.b ** 2 + 2 * p.a * p.b * c));
    const f = p.goc === 0 ? `v_{13}=v_{12}+v_{23}=${tx(p.a)}+${tx(p.b)}` : p.goc === 180 ? `v_{13}=|v_{12}-v_{23}|=|${tx(p.a)}-${tx(p.b)}|` : p.goc === 90 ? `v_{13}=\\sqrt{v_{12}^2+v_{23}^2}=\\sqrt{${tx(p.a)}^2+${tx(p.b)}^2}` : `v_{13}=\\sqrt{v_{12}^2+v_{23}^2+2v_{12}v_{23}\\cos\\alpha}=\\sqrt{${tx(p.a)}^2+${tx(p.b)}^2+2\\cdot${tx(p.a)}\\cdot${tx(p.b)}\\cdot\\cos${tx(p.goc)}^\\circ}`;
    return {
      biet: [B('v_{12}', p.a, 'm/s'), B('v_{23}', p.b, 'm/s'), `góc $${tx(p.goc)}^\\circ$`], tim: 'vận tốc so với bờ (đất) $v_{13}$',
      buoc: [['Đặt tên', '(1) là vật, (2) là môi trường mang vật đi (nước, tàu, thang cuốn, không khí), (3) là bờ hoặc mặt đất.'], ['Viết công thức cộng vận tốc', '$$\\vec v_{13}=\\vec v_{12}+\\vec v_{23}$$(1)'], ['Chuyển sang độ lớn theo góc giữa hai vận tốc', `$$${f}${eq(v, 2)}\\dv{m/s}$$(2)`]],
      thu: `Kết quả phải nằm giữa $|v_{12}-v_{23}|=${tx(Math.abs(p.a - p.b))}$ và $v_{12}+v_{23}=${tx(p.a + p.b)}$: đúng.`, kl: `$v_{13}${eq(v, 2)}\\dv{m/s}$`, kq: { v },
      goi: ['Gọi tên ba vật: vật, môi trường, bờ.', 'Vẽ hai mũi tên vận tốc nối đuôi nhau rồi nối điểm đầu với điểm cuối.'],
      sai: x => p.goc === 90 ? `Hai vận tốc vuông góc thì $v^2=${tx(p.a)}^2+${tx(p.b)}^2=${tx(p.a ** 2 + p.b ** 2)}$, còn $${tx(x, 2)}^2=${tx(x * x, 2)}$.` : `Kết quả phải nằm giữa ${so(Math.abs(p.a - p.b))} và ${so(p.a + p.b)} m/s; với góc ${so(p.goc)}° thì $v^2=${tx(v * v, 2)}$, còn $${tx(x, 2)}^2=${tx(x * x, 2)}$.`,
      nham: [[p.a + p.b, 'Cộng thẳng hai số chỉ đúng khi hai vận tốc cùng chiều.']].filter(([x]) => !gan(x, v))
    };
  },
  ngau: () => { const [a, b, goc] = ch([[4, 3, 90], [8, 6, 90], [12, 5, 90], [6, 2, 0], [6, 2, 180], [5, 1.5, 180], [2.4, 1, 90]]); return { a, b, goc }; },
  de: p => `Thuyền chạy ${so(p.a)} m/s so với nước, nước chảy ${so(p.b)} m/s so với bờ, ${p.goc === 0 ? 'thuyền xuôi dòng' : p.goc === 180 ? 'thuyền ngược dòng' : 'mũi thuyền vuông góc với dòng nước'}. Tốc độ của thuyền so với bờ là bao nhiêu m/s?`,
  sim: p => p.goc === 90 ? ['song', { che: 'pha', vt: p.a, vn: p.b, goc: 0 }] : ['tuong-doi', { che: 'thuyen', a: p.a, b: p.goc ? -p.b : p.b }]
});
mau('gap-nhau', {
  ten: 'Hai xe gặp nhau', dang: 'do-thi-dt', hoi: 't', dv: 'h',
  nhap: [['v1', 'Tốc độ xe A', 'km/h', 60], ['v2', 'Tốc độ xe B', 'km/h', 40], ['d0', 'Xe B xuất phát trước xe A', 'km', 20]],
  giai(p) {
    const t = p.d0 / (p.v1 - p.v2), d = p.v1 * t;
    return {
      biet: [B('v_A', p.v1, 'km/h'), B('v_B', p.v2, 'km/h'), B('d_0', p.d0, 'km')], tim: 'thời điểm và chỗ hai xe gặp nhau',
      buoc: [['Viết phương trình độ dịch chuyển', `Gốc tại chỗ xe A xuất phát: $$d_A=${tx(p.v1)}t,\\qquad d_B=${tx(p.d0)}+${tx(p.v2)}t$$(1)`], ['Gặp nhau khi $d_A=d_B$', `$$${tx(p.v1)}t=${tx(p.d0)}+${tx(p.v2)}t\\Rightarrow t=\\dfrac{${tx(p.d0)}}{${tx(p.v1)}-${tx(p.v2)}}${eq(t, 3)}\\dv{h}$$(2)`], ['Tính chỗ gặp', `$$d_A=${tx(p.v1)}\\cdot${tx(t, 3)}${eq(d, 2)}\\dv{km}$$(3)`]],
      thu: `$d_B=${tx(p.d0)}+${tx(p.v2)}\\cdot${tx(t, 3)}\\approx${tx(p.d0 + p.v2 * t, 2)}\\dv{km}$, bằng $d_A$.`, kl: `$t${eq(t, 3)}\\dv{h}$, cách chỗ xe A xuất phát $${tx(d, 2)}\\dv{km}$`, kq: { t, d },
      goi: ['Viết độ dịch chuyển của mỗi xe theo $t$.', 'Lúc gặp nhau hai độ dịch chuyển bằng nhau.'], sai: x => `Sau ${so(x, 3)} h xe A ở ${so(p.v1 * x, 2)} km, xe B ở ${so(p.d0 + p.v2 * x, 2)} km: chưa trùng nhau.`
    };
  },
  ngau: () => { const v2 = ch([30, 36, 40, 45]), e = ch([10, 15, 20, 30]), t = ch([.5, 1, 1.5, 2]); return { v1: v2 + e, v2, d0: e * t }; },
  de: p => `Xe B xuất phát trước xe A ${so(p.d0)} km, hai xe chạy cùng chiều với tốc độ ${so(p.v2)} km/h và ${so(p.v1)} km/h. Sau bao nhiêu giờ xe A đuổi kịp xe B?`,
  sim: p => ['hai-xe', { v1: p.v1, v2: p.v2, d0: p.d0 }]
});
mau('roi', {
  ten: 'Rơi tự do', dang: 'roi', hoi: 't', dv: 's', nhap: [['h', 'Độ cao $h$', 'm', 45], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p, hoi) {
    const t = Math.sqrt(2 * p.h / p.g), v = p.g * t;
    return {
      biet: [B('h', p.h, 'm'), B('g', p.g, 'm/s²'), '$v_0=0$'], tim: hoi === 'v' ? 'tốc độ chạm đất $v$' : 'thời gian rơi $t$',
      buoc: hoi === 'v' ? [['Dùng công thức không chứa thời gian', `$$v^2-0=2gh\\Rightarrow v=\\sqrt{2gh}$$(1)`], ['Thay số', `$$v=\\sqrt{2\\cdot${tx(p.g)}\\cdot${tx(p.h)}}=\\sqrt{${tx(2 * p.g * p.h)}}${eq(v, 1)}\\dv{m/s}$$(2)`]]
        : [['Tính thời gian rơi', `Từ $h=\\tfrac12gt^2$: $$t=\\sqrt{\\dfrac{2h}{g}}=\\sqrt{\\dfrac{2\\cdot${tx(p.h)}}{${tx(p.g)}}}${eq(t, 2)}\\dv{s}$$(1)`], ['Tính tốc độ chạm đất', `$$v=gt=${tx(p.g)}\\cdot${tx(t, 2)}${eq(v, 2)}\\dv{m/s}$$(2)`]],
      thu: `Tính ngược: $h=\\dfrac{v^2}{2g}=\\dfrac{${tx(v, 2)}^2}{2\\cdot${tx(p.g)}}\\approx${tx(v ** 2 / 2 / p.g, 1)}\\dv{m}$.`, kl: hoi === 'v' ? `$v${eq(v, 1)}\\dv{m/s}$` : `$t${eq(t, 2)}\\dv{s}$, $v${eq(v, 2)}\\dv{m/s}$`, kq: { t, v },
      goi: hoi === 'v' ? ['Vật rơi không vận tốc đầu, gia tốc $g$, biết quãng đường $h$. Công thức nào liên hệ $v$ và $s$ mà không cần $t$?'] : ['Vật rơi tự do không vận tốc đầu: $h=\\tfrac12gt^2$.', 'Rút $t^2$ ra trước rồi mới lấy căn.'],
      sai: x => hoi === 'v' ? `Muốn đạt ${so(x, 2)} m/s phải rơi từ độ cao ${so(x * x / 2 / p.g, 2)} m, không phải ${so(p.h)} m.` : `Trong ${so(x, 2)} s vật rơi được ${so(p.g * x * x / 2, 2)} m, không phải ${so(p.h)} m.`,
      nham: hoi === 'v' ? [[2 * p.g * p.h, 'Đó là $v^2$, còn phải lấy căn.'], [p.g * p.h, 'Tích $gh$ không phải vận tốc.']] : [[2 * p.h / p.g, 'Đó là $t^2$, còn phải lấy căn.'], [Math.sqrt(p.h / p.g), 'Thiếu số 2: $t^2=\\dfrac{2h}{g}$.']]
    };
  },
  ngau: () => ({ h: ch([5, 20, 45, 80, 125, 180]), g: 10 }), de: p => `Thả một vật rơi tự do từ độ cao ${so(p.h)} m, lấy g = ${so(p.g)} m/s². Sau bao nhiêu giây vật chạm đất?`, sim: p => ['roi', { kk: false, h: p.h, a: 'bi', b: 'ta', g: String(p.g) }]
});
mau('roi-bang', {
  ten: 'Tìm g từ bảng quãng đường – thời gian', dang: 'roi', hoi: 'g', dv: 'm/s²', nhap: [['t', 'Thời gian rơi $t$', 's', .4], ['s', 'Quãng đường rơi $s$', 'm', .784], ['T', 'Tính tốc độ lúc', 's', .4]],
  giai(p, hoi) {
    const g = 2 * p.s / p.t ** 2, v = g * p.T;
    return {
      biet: [`tại $t=${tx(p.t)}\\dv{s}$ có $s=${tx(p.s, 4)}\\dv{m}$`, '$v_0=0$'], tim: hoi === 'v' ? `tốc độ lúc $t=${tx(p.T)}\\dv{s}$` : 'gia tốc rơi tự do $g$',
      buoc: [['Tính gia tốc từ một cột của bảng', `Rơi tự do từ trạng thái nghỉ nên $s=\\tfrac12gt^2$: $$g=\\dfrac{2s}{t^2}=\\dfrac{2\\cdot${tx(p.s, 4)}}{${tx(p.t)}^2}${eq(g, 2)}\\dv{m/s²}$$(1)`], ...(hoi === 'v' ? [['Tính tốc độ', `$$v=gt=${tx(g, 2)}\\cdot${tx(p.T)}${eq(v, 2)}\\dv{m/s}$$(2)`]] : [])],
      kl: hoi === 'v' ? `$v${eq(v, 2)}\\dv{m/s}$` : `$g${eq(g, 2)}\\dv{m/s²}$`, kq: { g, v },
      goi: ['Vật thả từ trạng thái nghỉ nên $s=\\tfrac12gt^2$. Chọn một cột bất kì trong bảng.', ...(hoi === 'v' ? ['Có $g$ rồi thì tốc độ tại thời điểm $t$ là $v=gt$.'] : [])],
      sai: x => hoi === 'v' ? `Nếu $v=${tx(x, 3)}\\dv{m/s}$ ở ${so(p.T)} s thì quãng đường $s=\\dfrac{v}{2}t=${tx(x / 2 * p.T, 3)}\\dv{m}$, khác bảng số liệu ($${tx(.5 * g * p.T ** 2, 3)}\\dv{m}$).` : `Với $g=${tx(x, 2)}$ thì sau ${so(p.t)} s vật rơi ${so(x * p.t ** 2 / 2, 3)} m, khác ${so(p.s, 4)} m trong bảng.`,
      nham: hoi === 'v' ? [[p.s / p.t, 'Đó là tốc độ trung bình $s/t$. Vật nhanh dần nên tốc độ tức thời ở cuối gấp đôi.']] : [[p.s / p.t ** 2, 'Thiếu số 2: từ $s=\\tfrac12gt^2$ suy ra $g=\\dfrac{2s}{t^2}$.']]
    };
  },
  ngau: () => { const t = ch([.2, .3, .4, .5, .6]), g = ch([9.8, 9.8, 10, 9.7]); return { t, s: +(g * t * t / 2).toFixed(4), T: t }; }, de: p => `Thả rơi tự do một viên bi từ trạng thái nghỉ, cổng quang điện ghi: sau ${so(p.t)} s bi rơi được ${so(p.s, 4)} m. Gia tốc rơi tự do suy ra từ số liệu này là bao nhiêu m/s²?`, sim: () => ['roi', { che: 'chup', kk: false, a: 'bi', h: 1.3 }]
});
mau('nem-ngang', {
  ten: 'Ném ngang', dang: 'nem-ngang', hoi: 'L', dv: 'm', nhap: [['h', 'Độ cao $h$', 'm', 45], ['v0', 'Tốc độ ném ngang $v_0$', 'm/s', 40], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p, hoi) {
    const { h, v0, g } = p, t = Math.sqrt(2 * h / g), L = v0 * t, v = Math.sqrt(v0 ** 2 + 2 * g * h);
    return {
      biet: [B('h', h, 'm'), B('v_0', v0, 'm/s'), B('g', g, 'm/s²')], tim: { t: 'thời gian rơi $t$', L: 'tầm xa $L$', v: 'tốc độ chạm đất $v$' }[hoi] || 'thời gian rơi và tầm xa',
      buoc: [['Tách chuyển động', 'Theo phương ngang không có lực nào nên vật chuyển động thẳng đều: $x=v_0t$. Theo phương thẳng đứng vật rơi tự do: $y=\\tfrac12gt^2$.'],
        ['Tính thời gian rơi', `Chạm đất khi $y=h$: $$t=\\sqrt{\\dfrac{2h}{g}}=\\sqrt{\\dfrac{2\\cdot${tx(h)}}{${tx(g)}}}${eq(t, 2)}\\dv{s}$$(1)`],
        ['Tính tầm xa', `$$L=v_0t=${tx(v0)}\\cdot${tx(t, 2)}${eq(L, 2)}\\dv{m}$$(2)`],
        ...(hoi === 'v' ? [['Tính tốc độ chạm đất', `$$v=\\sqrt{v_0^2+(gt)^2}=\\sqrt{${tx(v0)}^2+${tx(g * t, 2)}^2}${eq(v, 2)}\\dv{m/s}$$(3)`]] : [])],
      thu: `Trong $${tx(t, 2)}\\dv{s}$ vật rơi được $\\tfrac12\\cdot${tx(g)}\\cdot${tx(t, 2)}^2\\approx${tx(h, 1)}\\dv{m}$, đúng bằng $h$.`, kl: hoi === 't' ? `$t${eq(t, 2)}\\dv{s}$` : hoi === 'v' ? `$v${eq(v, 2)}\\dv{m/s}$` : `$t${eq(t, 2)}\\dv{s}$, $L${eq(L, 2)}\\dv{m}$`, kq: { t, L, v },
      goi: ['Chuyển động ngang không làm vật rơi nhanh hay chậm đi. Xét riêng phương thẳng đứng: rơi $h$ mất bao lâu?', 'Trong đúng khoảng thời gian đó, vật đi ngang đều với tốc độ $v_0$.'],
      sai: x => `Đi ngang ${so(x, 2)} m với ${so(v0)} m/s mất ${so(x / v0, 2)} s. Trong thời gian đó vật rơi được ${so(g * (x / v0) ** 2 / 2, 2)} m, không phải ${so(h)} m.`,
      nham: [[v0 * 2 * h / g, 'Quên lấy căn khi tính thời gian rơi.'], [v0 * Math.sqrt(h / g), 'Thiếu số 2 trong $t=\\sqrt{2h/g}$.'], [t, 'Đó là thời gian rơi, chưa nhân với tốc độ ngang.'], [v0 * h / g, 'Kiểm tra lại công thức thời gian rơi: $t=\\sqrt{2h/g}$.']]
    };
  },
  ngau: () => ({ h: ch([5, 20, 45, 80, 125, 1.8, 3.2]), v0: ch([5, 8, 10, 15, 20, 25, 30, 40]), g: 10 }), de: p => `Ném ngang một vật từ độ cao ${so(p.h)} m với tốc độ ${so(p.v0)} m/s, bỏ qua sức cản, g = ${so(p.g)} m/s². Tầm xa của vật là bao nhiêu mét?`, sim: p => ['nem', { che: 'ngang', h: p.h, v0: p.v0, g: String(p.g) }]
});
mau('tha-lien-tiep', {
  ten: 'Thả vật liên tiếp từ máy bay', dang: 'nem-ngang', hoi: 'dx', dv: 'm', nhap: [['h', 'Độ cao bay $h$', 'm', 45], ['v0', 'Tốc độ bay $v_0$', 'm/s', 12], ['dt', 'Thả cách nhau $\\Delta t$', 's', .75], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p, hoi) {
    const g = MAU['nem-ngang'].giai(p, 'L'), dx = p.v0 * p.dt;
    return { ...g, biet: [...g.biet, B('\\Delta t', p.dt, 's')], tim: 'thời gian rơi, tầm xa, khoảng cách hai điểm chạm đất liên tiếp',
      buoc: [...g.buoc, ['So hai điểm chạm đất liên tiếp', `Mỗi vật rơi trong cùng thời gian $t$ và cùng bay ngang $L$. Vật sau được thả ở chỗ xa hơn đúng quãng máy bay đi trong $\\Delta t$, nên điểm rơi cũng lệch đúng chừng đó: $$\\Delta x=v_0\\,\\Delta t=${tx(p.v0)}\\cdot${tx(p.dt)}${eq(dx, 2)}\\dv{m}$$(3)`]],
      kl: `$t${eq(g.kq.t, 2)}\\dv{s}$; $L${eq(g.kq.L, 2)}\\dv{m}$; $\\Delta x${eq(dx, 2)}\\dv{m}$`, kq: { ...g.kq, dx }, goi: [...g.goi, 'Vật thứ hai được thả sau $\\Delta t$ giây. Lúc đó máy bay đã đi thêm bao xa?'],
      sai: x => `Khoảng cách ${so(x, 2)} m tương ứng với máy bay đi trong ${so(x / p.v0, 2)} s, trong khi hai lần thả cách nhau ${so(p.dt)} s.`, nham: [[g.kq.L, 'Đó là tầm xa của một vật, không phải khoảng cách giữa hai điểm rơi.']] };
  },
  ngau: () => ({ h: ch([20, 45, 80, 125]), v0: ch([10, 12, 20, 30, 40]), dt: ch([.5, .75, 1, 1.2, 1.5]), g: 10 }), de: p => `Máy bay bay ngang ở độ cao ${so(p.h)} m với tốc độ ${so(p.v0)} m/s, cứ ${so(p.dt)} s thả một gói hàng. Hai điểm chạm đất liên tiếp cách nhau bao nhiêu mét?`, sim: p => ['tha-hang', { che: 'lien', h: p.h, v0: p.v0, dt: p.dt, g: p.g }]
});
mau('nem-xien', {
  ten: 'Ném xiên từ mặt đất', dang: 'nem-xien', hoi: 'L', dv: 'm', nhap: [['v0', 'Tốc độ ném $v_0$', 'm/s', 20], ['al', 'Góc ném $\\alpha$', '°', 30], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p) {
    const { v0, al, g } = p, r = VL.rad(al), vy = v0 * Math.sin(r), H = vy * vy / 2 / g, L = v0 * v0 * Math.sin(2 * r) / g, t = vy / g;
    return {
      biet: [B('v_0', v0, 'm/s'), `$\\alpha=${tx(al)}^\\circ$`, B('g', g, 'm/s²')], tim: 'tầm cao và tầm xa',
      buoc: [['Tách vận tốc ban đầu', `$$v_{0x}=v_0\\cos\\alpha${eq(v0 * Math.cos(r), 2)}\\dv{m/s},\\qquad v_{0y}=v_0\\sin\\alpha${eq(vy, 2)}\\dv{m/s}$$(1)`], ['Thời gian lên tới điểm cao nhất', `Tại đỉnh $v_y=0$: $$t_1=\\dfrac{v_{0y}}{g}=\\dfrac{${tx(vy, 2)}}{${tx(g)}}${eq(t, 2)}\\dv{s}$$(2)`], ['Tầm cao', `$$H=\\dfrac{v_0^2\\sin^2\\alpha}{2g}=\\dfrac{${tx(vy, 2)}^2}{2\\cdot${tx(g)}}${eq(H, 2)}\\dv{m}$$(3)`], ['Tầm xa', `Rơi xuống mất đúng $t_1$ nữa nên thời gian bay là $2t_1$: $$L=v_{0x}\\cdot2t_1=\\dfrac{v_0^2\\sin2\\alpha}{g}=\\dfrac{${tx(v0)}^2\\cdot\\sin${tx(2 * al)}^\\circ}{${tx(g)}}${eq(L, 2)}\\dv{m}$$(4)`]],
      thu: `Tầm xa lớn nhất có thể với tốc độ này là $\\dfrac{v_0^2}{g}=${tx(v0 * v0 / g, 2)}\\dv{m}$ (khi $\\alpha=45^\\circ$); $L$ vừa tính không vượt quá.`, kl: `$H${eq(H, 2)}\\dv{m}$; $L${eq(L, 2)}\\dv{m}$`, kq: { H, L, t: 2 * t },
      goi: ['Tách $v_0$ thành hai phần: ngang $v_0\\cos\\alpha$, đứng $v_0\\sin\\alpha$.', 'Lên tới đỉnh thì vận tốc đứng bằng 0.'], sai: x => `Bay ngang ${so(x, 2)} m với ${so(v0 * Math.cos(r), 2)} m/s mất ${so(x / (v0 * Math.cos(r)), 2)} s, trong khi ném lên với ${so(vy, 2)} m/s thì chạm đất sau $2\\cdot\\dfrac{${tx(vy, 2)}}{${tx(g)}}$ s.`,
      nham: [[v0 * v0 * Math.sin(r) / g, 'Trong công thức tầm xa là $\\sin2\\alpha$, không phải $\\sin\\alpha$.'], [L / 2, 'Mới tính tới điểm cao nhất, còn nửa sau lúc rơi xuống.']]
    };
  },
  ngau: () => ({ v0: ch([10, 20, 30, 40]), al: ch([15, 30, 45, 60, 75]), g: 10 }), de: p => `Ném một vật từ mặt đất với tốc độ ${so(p.v0)} m/s, góc ném ${so(p.al)}°, g = ${so(p.g)} m/s², bỏ qua sức cản. Tầm xa của vật là bao nhiêu mét (lấy hai chữ số thập phân)?`, sim: p => ['nem', { v0: p.v0, goc: p.al, g: String(p.g) }]
});

/* ===== Chương 3 ===== */
mau('hop-luc', {
  ten: 'Hợp của hai lực', dang: 'hop-luc', hoi: 'F', dv: 'N', nhap: [['F1', 'Lực $F_1$', 'N', 90], ['F2', 'Lực $F_2$', 'N', 120], ['goc', 'Góc giữa hai lực $\\alpha$', '°', 90]],
  giai(p) {
    const { F1, F2, goc } = p, F = Math.sqrt(Math.max(0, F1 * F1 + F2 * F2 + 2 * F1 * F2 * Math.cos(VL.rad(goc)))), bang = F1 === F2 && goc === 120, lon = Math.max(F1, F2) >= 1e4, a = tx(lon ? F1 / 1e3 : F1), b = tx(lon ? F2 / 1e3 : F2), F2_ = F * F / (lon ? 1e6 : 1);
    return {
      biet: [B('F_1', F1, 'N'), B('F_2', F2, 'N'), `$\\alpha=${tx(goc)}^\\circ$`], tim: 'độ lớn hợp lực $F$',
      buoc: goc === 90 ? [['Chọn công thức', 'Hai lực vuông góc nên hình bình hành là hình chữ nhật, hợp lực là đường chéo: $$F=\\sqrt{F_1^2+F_2^2}$$(1)'], ['Thay số', `$$F=\\sqrt{${tx(F1)}^2+${tx(F2)}^2}=\\sqrt{${tx(F1 * F1 + F2 * F2, 0)}}${eq(F, 1)}\\dv{N}$$(2)`]]
        : [['Chọn công thức', 'Theo quy tắc hình bình hành: $$F=\\sqrt{F_1^2+F_2^2+2F_1F_2\\cos\\alpha}$$(1)'], ['Thay số', (lon ? `Đổi ra kN cho gọn: $F_1=${a}\\dv{kN}$, $F_2=${b}\\dv{kN}$. ` : '') + `$$F^2=${a}^2+${b}^2+2\\cdot${a}\\cdot${b}\\cdot\\cos${tx(goc)}^\\circ${eq(F2_, 1)}$$(2)$$F=\\sqrt{${tx(F2_, 1)}}${lon ? eq(F / 1e3, 2) + '\\dv{kN}' + eq(F, 0) : eq(F, 1)}\\dv{N}$$(3)` + (bang ? '\nHai lực bằng nhau hợp góc $120^\\circ$: hình bình hành là hình thoi ghép từ hai tam giác đều, nên hợp lực bằng đúng mỗi lực.' : '')]],
      thu: `Hợp lực phải nằm giữa $|F_1-F_2|=${tx(Math.abs(F1 - F2))}\\dv{N}$ và $F_1+F_2=${tx(F1 + F2)}\\dv{N}$: thoả mãn.`, kl: `$F${eq(F, 1)}\\dv{N}$`, kq: { F },
      goi: ['Vẽ hai lực chung gốc rồi dựng hình bình hành.', goc === 90 ? 'Hai lực vuông góc thì đường chéo tính bằng Pythagore.' : 'Dùng công thức có $\\cos\\alpha$. Chú ý $\\cos120^\\circ=-0{,}5$.'],
      sai: x => goc === 90 ? `Nếu hợp lực là ${so(x)} N thì $F^2=${tx(x * x, 0)}$, còn $F_1^2+F_2^2=${tx(F1 * F1 + F2 * F2, 0)}$.` : `Nếu hợp lực là ${so(x)} N thì $\\cos\\alpha=\\dfrac{F^2-F_1^2-F_2^2}{2F_1F_2}=${tx((x * x - F1 * F1 - F2 * F2) / 2 / F1 / F2, 2)}$, còn $\\cos${tx(goc)}^\\circ=${tx(Math.cos(VL.rad(goc)), 2)}$.`,
      nham: [[F1 + F2, 'Cộng thẳng độ lớn chỉ đúng khi hai lực cùng chiều.'], [Math.abs(F1 - F2), 'Trừ thẳng chỉ đúng khi hai lực ngược chiều.'], ...(goc === 90 ? [] : [[Math.hypot(F1, F2), 'Công thức Pythagore chỉ đúng khi hai lực vuông góc.'], [Math.sqrt(F1 * F1 + F2 * F2 + F1 * F2 * 2 * Math.abs(Math.cos(VL.rad(goc)))), 'Sai dấu: $\\cos$ của góc tù là số âm.']])].filter(([x]) => !gan(x, F))
    };
  },
  ngau: () => { const [a, b, goc] = ch([[3, 4, 90], [6, 8, 90], [5, 12, 90], [8, 15, 90], [10, 10, 120], [20, 20, 60], [7, 24, 90]]), k = ch([1, 5, 10, 100]); return { F1: a * k, F2: b * k, goc }; },
  de: p => `Hai lực ${so(p.F1)} N và ${so(p.F2)} N cùng đặt vào một vật, hợp với nhau góc ${so(p.goc)}°. Hợp lực có độ lớn bao nhiêu niutơn (lấy một chữ số thập phân)?`, sim: p => ['hop-luc', { F1: p.F1, F2: p.F2, goc: p.goc }]
});
mau('drone', {
  ten: 'Vật lơ lửng trong gió: lực đẩy vừa chống trọng lực vừa chống gió', dang: 'hop-luc', hoi: 'T', dv: 'N', nhap: [['m', 'Khối lượng $m$', 'kg', 9], ['Fg', 'Lực gió $F_g$ (ngang)', 'N', 120], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p) {
    const P = p.m * p.g, T = Math.hypot(P, p.Fg);
    return {
      biet: [B('m', p.m, 'kg'), B('F_g', p.Fg, 'N'), B('g', p.g, 'm/s²'), 'đứng yên'], tim: `độ lớn ${p.ten || 'lực của cánh quạt'}`,
      buoc: [['Kể các lực', `Trọng lực $P=mg=${tx(p.m)}\\cdot${tx(p.g)}=${tx(P)}\\dv{N}$ hướng xuống; lực gió $F_g=${tx(p.Fg)}\\dv{N}$ nằm ngang; ${p.ten || 'lực của cánh quạt'} $\\vec T$.`],
        ['Viết điều kiện đứng yên', '$$\\vec P+\\vec F_g+\\vec T=\\vec0\\Rightarrow\\vec T=-(\\vec P+\\vec F_g)$$(1)\nVậy $T$ bằng độ lớn hợp lực của $\\vec P$ và $\\vec F_g$, mà hai lực này vuông góc.'],
        ['Thay số', `$$T=\\sqrt{P^2+F_g^2}=\\sqrt{${tx(P)}^2+${tx(p.Fg)}^2}${eq(T, 1)}\\dv{N}$$(2)`]],
      thu: `$T$ phải lớn hơn từng lực riêng $${tx(P)}\\dv{N}$, $${tx(p.Fg)}\\dv{N}$ và nhỏ hơn tổng $${tx(P + p.Fg)}\\dv{N}$: đúng.`, kl: `$T${eq(T, 1)}\\dv{N}$`, kq: { T, P },
      goi: ['Vật đứng yên thì hợp lực bằng 0. Kể đủ các lực tác dụng lên vật.', 'Trọng lực thẳng đứng, gió nằm ngang: hai lực vuông góc.'],
      sai: x => `Lực ${so(x)} N có thành phần đứng ${so(P)} N để giữ vật thì thành phần ngang ${x >= P ? `là $\\sqrt{${tx(x)}^2-${tx(P)}^2}=${tx(Math.sqrt(Math.max(0, x * x - P * P)), 1)}\\dv{N}$, không cân bằng được gió ${so(p.Fg)} N` : 'không còn gì để chống gió, thậm chí không đủ đỡ trọng lượng'}.`,
      nham: [[P + p.Fg, 'Cộng thẳng hai lực vuông góc. Phải dùng Pythagore.'], [Math.abs(P - p.Fg), 'Trừ hai lực vuông góc. Phải dùng Pythagore.'], [P, 'Mới chống trọng lực, chưa chống gió.'], [p.Fg, 'Mới chống gió, chưa đỡ trọng lượng.']]
    };
  },
  ngau: () => { const [a, b] = ch([[3, 4], [4, 3], [6, 8], [5, 12], [8, 6], [9, 12]]); return { m: a, Fg: b * 10, g: 10 }; }, de: p => `Một thiết bị bay khối lượng ${so(p.m)} kg đứng yên trên không trong gió ngang ${so(p.Fg)} N, g = ${so(p.g)} m/s². Lực của cánh quạt có độ lớn bao nhiêu niutơn?`, sim: p => ['hop-luc', { che: 'drone', m: p.m, Fg: p.Fg, g: p.g }]
});
mau('ma-sat', {
  ten: 'Đẩy vật trên sàn có ma sát', dang: 'ma-sat', hoi: 'a', dv: 'm/s²', nhap: [['m', 'Khối lượng $m$', 'kg', 40], ['mu', 'Hệ số ma sát $\\mu$', '', .25], ['F', 'Lực đẩy ngang $F$', 'N', 140], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p, hoi) {
    const N = p.m * p.g, Fm = p.mu * N, a = (p.F - Fm) / p.m;
    return {
      biet: [B('m', p.m, 'kg'), `$\\mu=${tx(p.mu)}$`, ...(p.F ? [B('F', p.F, 'N')] : []), B('g', p.g, 'm/s²')], tim: hoi === 'Fms' ? 'lực ma sát' : 'gia tốc $a$',
      buoc: [['Tính phản lực của sàn', `Theo phương thẳng đứng vật không chuyển động: $$N=P=mg=${tx(p.m)}\\cdot${tx(p.g)}=${tx(N)}\\dv{N}$$(1)`], ['Tính lực ma sát', `$$F_{ms}=\\mu N=${tx(p.mu)}\\cdot${tx(N)}${eq(Fm, 2)}\\dv{N}$$(2)`],
        ...(hoi === 'Fms' ? [] : [['Viết định luật II Newton theo phương ngang', p.F > Fm ? `$F=${tx(p.F)}\\dv{N}>F_{ms}$ nên vật chuyển động nhanh dần: $$a=\\dfrac{F-F_{ms}}{m}=\\dfrac{${tx(p.F)}-${tx(Fm, 2)}}{${tx(p.m)}}${eq(a, 2)}\\dv{m/s²}$$(3)` : `$F=${tx(p.F)}\\dv{N}\\le F_{ms}$ nên lực đẩy không thắng được ma sát, vật không tăng tốc được.`]])],
      thu: hoi === 'Fms' ? null : `$ma+F_{ms}=${tx(p.m)}\\cdot${tx(a, 2)}+${tx(Fm, 2)}=${tx(p.m * a + Fm, 1)}\\dv{N}$, đúng bằng lực đẩy.`, kl: hoi === 'Fms' ? `$F_{ms}${eq(Fm, 2)}\\dv{N}$` : `$F_{ms}${eq(Fm, 2)}\\dv{N}$, $a${eq(Math.max(0, a), 2)}\\dv{m/s²}$`, kq: { N, Fms: Fm, a },
      goi: ['Trên sàn ngang, sàn đỡ vật bằng đúng trọng lượng: $N=P=mg$.', 'Lực ma sát $F_{ms}=\\mu N$ ngược chiều chuyển động.', ...(hoi === 'Fms' ? [] : ['Chỉ phần lực đẩy còn dư sau khi thắng ma sát mới gây gia tốc.'])],
      sai: x => hoi === 'Fms' ? `Lực ${so(x)} N ứng với hệ số ma sát ${so(x / N, 3)}, khác ${so(p.mu)}.` : `Gia tốc ${so(x, 2)} m/s² cần hợp lực ${so(p.m * x, 1)} N. Lực đẩy ${so(p.F)} N trừ đi chừng đó còn ${so(p.F - p.m * x, 1)} N cho ma sát, ứng với $\\mu=${tx((p.F - p.m * x) / N, 3)}$.`,
      nham: hoi === 'Fms' ? [[p.mu * p.m, 'Nhân $\\mu$ với khối lượng. Phải nhân với phản lực $N=mg$.']] : [[p.F / p.m, 'Quên trừ lực ma sát.'], [Fm / p.m, 'Đó là gia tốc do riêng ma sát gây ra.']]
    };
  },
  ngau: () => { const m = ch([10, 20, 25, 40, 50]), mu = ch([.1, .2, .25, .3]), a = ch([.5, 1, 1.5, 2]); return { m, mu, g: 10, F: +(mu * m * 10 + m * a).toFixed(2) }; },
  de: p => `Đẩy thùng hàng ${so(p.m)} kg trên sàn ngang bằng lực ngang ${so(p.F)} N, hệ số ma sát trượt ${so(p.mu)}, g = ${so(p.g)} m/s². Gia tốc của thùng là bao nhiêu m/s²?`, sim: p => ['ma-sat', { m: p.m, mt: p.mu, mn: Math.max(p.mu, +(p.mu * 1.2).toFixed(2)), F: p.F, g: p.g }]
});
mau('thang-may', {
  ten: 'Thang máy, cần cẩu: lực căng dây và số chỉ cân', dang: 'thang-may', hoi: 'T', dv: 'N', nhap: [['m', 'Khối lượng $m$', 'kg', 900], ['a', 'Gia tốc $a$ (dương là hướng lên)', 'm/s²', 1.5], ['g', 'Gia tốc rơi tự do $g$', 'm/s²', 10]],
  giai(p) {
    const T = p.m * (p.g + p.a), P = p.m * p.g, dt = p.v != null, k = p.kh || 'T';
    return {
      biet: [B('m', p.m, 'kg'), ...(dt ? [`đồ thị: $v$ từ $${tx(p.v0 || 0)}$ đến $${tx(p.v)}\\dv{m/s}$ trong $${tx(p.t)}\\dv{s}$`] : [B('a', p.a, 'm/s²')]), B('g', p.g, 'm/s²')], tim: p.tim || 'lực căng dây cáp $T$',
      buoc: [...(dt ? [['Đọc gia tốc từ đồ thị', `$$a=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{${tx(p.v)}-${tx(p.v0 || 0)}}{${tx(p.t)}}${eq(p.a, 2)}\\dv{m/s²}$$(1)`]] : []),
        ['Viết định luật II Newton', `Chọn chiều dương hướng lên. Vật chịu lực $\\vec ${k}$ hướng lên và trọng lực $\\vec P$ hướng xuống: $$${k}-P=ma\\Rightarrow ${k}=m(g+a)$$(${dt ? 2 : 1})`], ['Thay số', `$$${k}=${tx(p.m)}\\cdot(${tx(p.g)}${p.a < 0 ? '-' : '+'}${tx(Math.abs(p.a), 3)})${eq(T, 1)}\\dv{N}$$(${dt ? 3 : 2})`]],
      thu: `Trọng lượng $P=${tx(P)}\\dv{N}$. Gia tốc hướng ${p.a > 0 ? 'lên' : p.a < 0 ? 'xuống' : 'bằng 0'} nên $${k}$ ${p.a > 0 ? 'lớn hơn' : p.a < 0 ? 'nhỏ hơn' : 'bằng'} $P$: hợp lí.`, kl: `$${k}${eq(T, 1)}\\dv{N}$`, kq: { T, P, a: p.a },
      goi: [...(dt ? ['Độ dốc của đoạn đồ thị $v-t$ trong thời gian đó chính là gia tốc.'] : []), `Hai lực tác dụng: $${k}$ hướng lên, $P$ hướng xuống. Hiệu của chúng gây ra gia tốc.`],
      sai: x => `Lực ${so(x)} N trừ trọng lượng ${so(P)} N còn ${so(x - P)} N, gây gia tốc ${so((x - P) / p.m, 2)} m/s², khác ${so(p.a, 2)} m/s².`,
      nham: [[P, 'Bằng trọng lượng chỉ đúng khi thang đứng yên hoặc chạy đều.'], [Math.abs(p.m * p.a), 'Đó là hợp lực $ma$, chưa cộng trọng lượng.'], [p.m * (p.g - p.a), 'Sai dấu gia tốc: kiểm tra xem gia tốc hướng lên hay hướng xuống.']].filter(([x]) => !gan(x, T, .004))
    };
  },
  ngau: () => ({ m: ch([50, 60, 500, 800, 1000]), a: ch([-2, -1.5, -1, .5, 1, 1.5, 2]), g: 10 }), de: p => `Thang máy khối lượng ${so(p.m)} kg ${p.a > 0 ? 'đi lên nhanh dần' : 'đi lên chậm dần'} đều với gia tốc có độ lớn ${so(Math.abs(p.a))} m/s², g = ${so(p.g)} m/s². Lực căng dây cáp là bao nhiêu niutơn?`, sim: p => ['thang-may', { m: p.m, a: p.a, g: p.g }]
});
mau('ham', {
  ten: 'Lực hãm và gia tốc', dang: 'newton2', hoi: 'a', dv: 'm/s²', nhap: [['m', 'Khối lượng $m$', 'kg', 50000], ['Fh', 'Lực hãm $F_h$', 'N', 35000], ['Fc', 'Lực cản khác $F_c$', 'N', 5000]],
  giai(p) {
    const F = p.Fh + p.Fc, a = -F / p.m;
    return {
      biet: [...(p.tan ? [`$m=${tx(p.m / 1000)}\\dv{tấn}=${tx(p.m)}\\dv{kg}$`] : [B('m', p.m, 'kg')]), B('F_h', p.Fh, 'N'), B('F_c', p.Fc, 'N'), 'chiều dương là chiều chuyển động'], tim: 'gia tốc $a$ (kể cả dấu)',
      buoc: [['Kể các lực theo phương ngang', 'Lực hãm và lực cản đều ngược chiều chuyển động, nên đều mang dấu trừ.'], ['Viết định luật II Newton', '$$-F_h-F_c=ma\\Rightarrow a=-\\dfrac{F_h+F_c}{m}$$(1)'], ['Thay số', `$$a=-\\dfrac{${tx(p.Fh)}+${tx(p.Fc)}}{${tx(p.m)}}${eq(a, 2)}\\dv{m/s²}$$(2)\nDấu trừ cho biết gia tốc ngược chiều chuyển động: xe chậm dần đều.`]],
      thu: `$m|a|=${tx(p.m)}\\cdot${tx(-a, 3)}=${tx(-p.m * a)}\\dv{N}=F_h+F_c$.`, kl: `$a${eq(a, 2)}\\dv{m/s²}$`, kq: { a },
      goi: ['Hai lực này cùng cản trở chuyển động: chúng cộng hay trừ với nhau?', 'Chọn chiều dương là chiều chuyển động thì lực cản mang dấu gì?'],
      sai: x => x > 0 && gan(x, -a) ? 'Độ lớn đúng rồi, còn dấu. Xe đang chậm lại, chiều dương là chiều chuyển động thì gia tốc mang dấu gì?' : `Gia tốc ${so(x, 3)} m/s² ứng với hợp lực ${so(p.m * x)} N, trong khi hai lực cản cộng lại là ${so(F)} N.`,
      nham: [[-(p.Fh - p.Fc) / p.m, 'Lấy hiệu hai lực. Cả hai cùng ngược chiều chuyển động nên phải cộng.'], [-p.Fh / p.m, 'Mới tính lực hãm, quên lực cản.']]
    };
  },
  ngau: () => { const m = ch([1000, 1200, 2000, 5000, 20000]), a = ch([.5, 1, 1.5, 2, 2.5]), F = m * a, c = Math.round(F * ch([.1, .2, .25])); return { m, Fh: F - c, Fc: c }; }, de: p => `Xe khối lượng ${so(p.m)} kg đang chạy thì phanh, lực hãm ${so(p.Fh)} N, lực cản ${so(p.Fc)} N. Lấy chiều dương là chiều chuyển động, gia tốc của xe là bao nhiêu m/s²?`, sim: p => ['phanh', { che: 'luc', m: p.m, Fh: p.Fh, Fc: p.Fc, v: 72 }]
});
mau('ion', {
  ten: 'Lực nhỏ tác dụng lâu: động cơ ion', dang: 'ion', hoi: 'v', dv: 'm/s', nhap: [['m', 'Khối lượng tàu $m$', 'kg', 1000], ['F', 'Lực đẩy $F$', 'N', .2], ['T', 'Thời gian chạy động cơ', 'giờ', 10]],
  giai(p) {
    const a = p.F / p.m, t = p.T * 3600, v = a * t, s = a * t * t / 2;
    return {
      biet: [B('m', p.m, 'kg'), B('F', p.F, 'N'), `$t=${tx(p.T)}\\dv{giờ}=${tx(t)}\\dv{s}$`, '$v_0=0$'], tim: 'gia tốc, tốc độ và quãng đường',
      buoc: [['Tính gia tốc', `Lực đẩy là lực duy nhất: $$a=\\dfrac{F}{m}=\\dfrac{${tx(p.F)}}{${tx(p.m)}}=${te(a)}\\dv{m/s²}$$(1)`], ['Đổi thời gian ra giây', `$t=${tx(p.T)}\\cdot3600=${tx(t)}\\dv{s}$`], ['Tính tốc độ', `$$v=v_0+at=${te(a)}\\cdot${tx(t)}${eq(v, 2)}\\dv{m/s}$$(2)`], ['Tính quãng đường', `$$s=\\tfrac12at^2=\\tfrac12\\cdot${te(a)}\\cdot${tx(t)}^2${eq(s, 0)}\\dv{m}${eq(s / 1000, 1)}\\dv{km}$$(3)`]],
      thu: `Tốc độ trung bình $${tx(v / 2, 2)}\\dv{m/s}$ nhân $${tx(t)}\\dv{s}$ được $${tx(v / 2 * t, 0)}\\dv{m}$.`, kl: `$a=${te(a)}\\dv{m/s²}$; $v${eq(v, 2)}\\dv{m/s}$; $s${eq(s, 0)}\\dv{m}$`, kq: { a, v, s, t },
      goi: ['Không có lực cản nên $a=F/m$, rất nhỏ nhưng không đổi.', 'Đổi giờ ra giây trước khi dùng $v=at$.'], sai: x => `Đạt ${so(x, 2)} m/s sau ${so(t)} s thì gia tốc là ${so(x / t, 6)} m/s², còn $\\dfrac Fm=${tx(a, 6)}\\dv{m/s²}$.`,
      nham: [[a * p.T, 'Để thời gian theo giờ. Phải đổi ra giây.'], [a * p.T * 60, 'Mới đổi ra phút. Phải đổi ra giây.']]
    };
  },
  ngau: () => ({ m: ch([400, 500, 800, 1000]), F: ch([.1, .2, .25, .4]), T: ch([5, 8, 10, 20]) }), de: p => `Tàu vũ trụ ${so(p.m)} kg ở xa mọi thiên thể, động cơ ion đẩy lực ${so(p.F)} N không đổi, ban đầu đứng yên. Sau ${so(p.T)} giờ tàu đạt tốc độ bao nhiêu m/s?`, sim: p => ['ion', { m: p.m, F: p.F, T: p.T }]
});
mau('acsimet', {
  ten: 'Lực đẩy Archimedes và thể tích vật', dang: 'acsimet', hoi: 'V', dv: 'dm³', nhap: [['P', 'Số chỉ lực kế ngoài không khí', 'N', 12], ['F', 'Số chỉ khi nhúng chìm', 'N', 8], ['rho', 'Khối lượng riêng chất lỏng $\\rho$', 'kg/m³', 1000], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p, hoi) {
    const FA = p.P - p.F, V = FA / p.rho / p.g, rv = p.P / p.g / V;
    return {
      biet: [B('P', p.P, 'N'), `số chỉ khi nhúng $${tx(p.F)}\\dv{N}$`, B('\\rho', p.rho, 'kg/m³'), B('g', p.g, 'm/s²')], tim: hoi === 'FA' ? 'lực đẩy Archimedes' : 'thể tích vật $V$',
      buoc: [['Tính lực đẩy Archimedes', `Vật đứng yên trong nước: lực kế kéo lên, nước đẩy lên, trọng lực kéo xuống. Lực kế chỉ ít đi bao nhiêu thì nước đẩy bấy nhiêu: $$F_A=P-F=${tx(p.P)}-${tx(p.F)}=${tx(FA)}\\dv{N}$$(1)`], ['Suy ra thể tích', `Vật chìm hoàn toàn nên $F_A=\\rho gV$: $$V=\\dfrac{F_A}{\\rho g}=\\dfrac{${tx(FA)}}{${tx(p.rho)}\\cdot${tx(p.g)}}=${te(V)}\\dv{m³}=${tx(V * 1000, 3)}\\dv{dm³}$$(2)`]],
      thu: `Vật ${so(V * 1000, 3)} dm³ nặng ${so(p.P / p.g, 2)} kg có khối lượng riêng ${so(rv, 0)} kg/m³, ${rv > p.rho ? 'lớn hơn chất lỏng nên đúng là chìm' : 'kiểm tra lại đề: vật này phải nổi'}.`, kl: hoi === 'FA' ? `$F_A=${tx(FA)}\\dv{N}$` : `$V=${tx(V * 1000, 3)}\\dv{dm³}$`, kq: { FA, V: V * 1000, rv },
      goi: ['Số chỉ lực kế giảm đi vì nước đẩy vật lên. Lực đẩy bằng bao nhiêu?', 'Vật chìm hoàn toàn thì $F_A=\\rho gV$ với $V$ là thể tích cả vật.', 'Kết quả ra $\\text{m}^3$, nhớ $1\\dv{m³}=1000\\dv{dm³}$.'],
      sai: x => `Vật thể tích ${so(x, 4)} dm³ chìm trong chất lỏng này bị đẩy ${so(x / 1000 * p.rho * p.g, 2)} N, trong khi lực kế giảm ${so(FA)} N.`, nham: [[p.P / p.rho / p.g * 1000, 'Dùng cả trọng lượng thay cho lực đẩy.'], [V, 'Đó là số đo theo $\\text{m}^3$, còn phải đổi sang $\\text{dm}^3$.'], [p.F / p.rho / p.g * 1000, 'Dùng số chỉ lực kế khi nhúng thay cho lực đẩy.']]
    };
  },
  ngau: () => { const V = ch([.2, .25, .4, .5, .8]), F = ch([3, 4, 6, 8, 10]); return { P: +(F + V * 10).toFixed(2), F, rho: 1000, g: 10 }; }, de: p => `Treo một vật vào lực kế: ngoài không khí lực kế chỉ ${so(p.P)} N, nhúng chìm trong nước chỉ ${so(p.F)} N. Cho ρ = 1000 kg/m³, g = 10 m/s². Thể tích vật là bao nhiêu dm³?`, sim: p => ['acsimet', { che: 'luc-ke', P: p.P, V: (p.P - p.F) / p.rho / p.g * 1000, rho: p.rho, g: p.g }]
});
mau('moment', {
  ten: 'Moment lực', dang: 'moment', hoi: 'M', dv: 'N·m', nhap: [['F', 'Lực $F$', 'N', 15], ['d', 'Cánh tay đòn $d$', 'm', .8]],
  giai(p) {
    const M = p.F * p.d;
    return {
      biet: [B('F', p.F, 'N'), B('d', p.d, 'm'), 'lực vuông góc với tay đòn'], tim: 'moment lực $M$', buoc: [['Xác định cánh tay đòn', 'Cánh tay đòn là khoảng cách từ trục quay đến giá của lực. Lực vuông góc nên $d$ chính là khoảng cách từ trục đến điểm đặt lực.'], ['Tính moment', `$$M=F\\cdot d=${tx(p.F)}\\cdot${tx(p.d)}${eq(M, 3)}\\dv{N·m}$$(1)`]],
      thu: `$\\dfrac{M}{d}=\\dfrac{${tx(M, 3)}}{${tx(p.d)}}=${tx(p.F)}\\dv{N}$.`, kl: `$M${eq(M, 3)}\\dv{N·m}$`, kq: { M }, goi: ['Moment lực đo tác dụng làm quay: lực nhân với cánh tay đòn.'], sai: x => `Moment ${so(x, 3)} N·m với tay đòn ${so(p.d)} m thì lực phải là ${so(x / p.d, 2)} N, khác ${so(p.F)} N.`, nham: [[p.F / p.d, 'Chia lực cho tay đòn. Moment là tích.'], [p.F * p.d * 100, 'Để tay đòn theo xentimét. Phải đổi ra mét.']]
    };
  },
  ngau: () => ({ F: ch([10, 15, 20, 25, 40, 50]), d: ch([.2, .3, .4, .5, .8]) }), de: p => `Tác dụng lực ${so(p.F)} N vuông góc vào tay cờ-lê, cách tâm bu-lông ${so(p.d * 100)} cm. Moment lực là bao nhiêu N·m?`, sim: p => ['don-bay', { che: 'cole', F: p.F, d: p.d }]
});
mau('don-ganh', {
  ten: 'Đòn gánh: vai đặt ở đâu?', dang: 'moment', hoi: 'd1', dv: 'm', nhap: [['P1', 'Đầu trước $P_1$', 'N', 200], ['P2', 'Đầu sau $P_2$', 'N', 100], ['L', 'Chiều dài đòn $L$', 'm', 1.5]],
  giai(p) {
    const d1 = p.P2 * p.L / (p.P1 + p.P2), d2 = p.L - d1;
    return {
      biet: [B('P_1', p.P1, 'N'), B('P_2', p.P2, 'N'), B('L', p.L, 'm')], tim: 'khoảng cách từ vai đến đầu trước $d_1$',
      buoc: [['Viết quy tắc moment với trục quay ở vai', `$$P_1d_1=P_2d_2,\\qquad d_1+d_2=${tx(p.L)}\\dv{m}$$(1)`], ['Thay $d_2=L-d_1$', `$$${tx(p.P1)}d_1=${tx(p.P2)}(${tx(p.L)}-d_1)\\Rightarrow ${tx(p.P1 + p.P2)}d_1=${tx(p.P2 * p.L)}$$(2)`], ['Tính', `$$d_1=\\dfrac{${tx(p.P2 * p.L)}}{${tx(p.P1 + p.P2)}}${eq(d1, 3)}\\dv{m}$$(3)`]],
      thu: `$P_1d_1=${tx(p.P1 * d1, 2)}\\dv{N·m}$ và $P_2d_2=${tx(p.P2)}\\cdot${tx(d2, 3)}=${tx(p.P2 * d2, 2)}\\dv{N·m}$: bằng nhau.`, kl: `$d_1${eq(d1, 3)}\\dv{m}$`, kq: { d1, d2 },
      goi: ['Vai là trục quay. Hai moment hai bên phải bằng nhau.', 'Đầu nặng hơn phải gần vai hơn.'], sai: x => `Vai cách đầu trước ${so(x, 3)} m thì cách đầu sau ${so(p.L - x, 3)} m. Moment hai bên là ${so(p.P1 * x, 1)} và ${so(p.P2 * (p.L - x), 1)} N·m, không bằng nhau.`,
      nham: [[d2, 'Đó là khoảng cách đến đầu sau.'], [p.L / 2, 'Đặt giữa chỉ cân bằng khi hai đầu nặng bằng nhau.']].filter(([x]) => !gan(x, d1))
    };
  },
  ngau: () => { const [a, b] = ch([[200, 100], [300, 200], [250, 150], [400, 100], [150, 100], [240, 160]]); return { P1: a, P2: b, L: ch([1.2, 1.5, 1.6, 1.8]) }; }, de: p => `Đòn gánh dài ${so(p.L)} m (bỏ qua trọng lượng), đầu trước treo ${so(p.P1)} N, đầu sau treo ${so(p.P2)} N. Để đòn nằm ngang, vai đặt cách đầu trước bao nhiêu mét?`, sim: p => ['don-bay', { che: 'ganh', P1: p.P1, P2: p.P2, L: p.L, x: p.L / 2 }]
});
mau('nghieng', {
  ten: 'Kéo vật lên mặt phẳng nghiêng', dang: 'nghieng', hoi: 'F', dv: 'N', nhap: [['m', 'Khối lượng $m$', 'kg', 80], ['h', 'Độ cao $h$', 'm', 1.2], ['l', 'Chiều dài mặt nghiêng $l$', 'm', 3], ['g', 'Gia tốc $g$', 'm/s²', 10]],
  giai(p) {
    const P = p.m * p.g, F = P * p.h / p.l;
    return {
      biet: [B('m', p.m, 'kg'), B('h', p.h, 'm'), B('l', p.l, 'm'), B('g', p.g, 'm/s²'), 'bỏ qua ma sát'], tim: 'lực đẩy nhỏ nhất dọc theo mặt nghiêng',
      buoc: [['Tính trọng lượng', `$$P=mg=${tx(p.m)}\\cdot${tx(p.g)}=${tx(P)}\\dv{N}$$(1)`], ['Phân tích trọng lực', `Tách $\\vec P$ thành thành phần vuông góc với mặt nghiêng (mặt nghiêng đỡ) và thành phần song song $P_x=P\\sin\\alpha$ kéo vật tụt xuống, với $\\sin\\alpha=\\dfrac hl=\\dfrac{${tx(p.h)}}{${tx(p.l)}}${eq(p.h / p.l, 3)}$.`], ['Tính lực cần đẩy', `Đẩy đều thì lực đẩy vừa bằng $P_x$: $$F=P\\sin\\alpha=P\\,\\dfrac hl=${tx(P)}\\cdot\\dfrac{${tx(p.h)}}{${tx(p.l)}}${eq(F, 1)}\\dv{N}$$(2)`]],
      thu: `Công đẩy $F\\cdot l=${tx(F, 1)}\\cdot${tx(p.l)}=${tx(F * p.l, 0)}\\dv{J}$, bằng công nhấc thẳng $P\\cdot h=${tx(P)}\\cdot${tx(p.h)}=${tx(P * p.h, 0)}\\dv{J}$: nhẹ hơn $${tx(p.l / p.h, 2)}$ lần thì đi dài hơn bấy nhiêu lần.`, kl: `$F${eq(F, 1)}\\dv{N}$`, kq: { F, P },
      goi: ['Chỉ thành phần trọng lực dọc theo mặt nghiêng mới kéo vật tụt xuống.', 'Trong tam giác vuông, $\\sin\\alpha=\\dfrac hl$.'], sai: x => `Lực ${so(x)} N đẩy suốt ${so(p.l)} m thực hiện công ${so(x * p.l)} J, trong khi nâng vật lên cao ${so(p.h)} m cần ${so(P * p.h)} J.`,
      nham: [[P, 'Đó là lực nhấc thẳng đứng, chưa dùng tới mặt nghiêng.'], [P * p.l / p.h, 'Nhân ngược tỉ số: mặt nghiêng làm lực nhỏ đi, không lớn lên.'], [p.m * p.h / p.l, 'Quên nhân $g$.']]
    };
  },
  ngau: () => ({ m: ch([40, 50, 60, 80, 100]), h: ch([.6, .8, 1, 1.2]), l: ch([2, 2.5, 3, 4]), g: 10 }), de: p => `Dùng tấm ván dài ${so(p.l)} m đẩy thùng hàng ${so(p.m)} kg lên sàn xe cao ${so(p.h)} m, bỏ qua ma sát, g = ${so(p.g)} m/s². Lực đẩy nhỏ nhất dọc theo ván là bao nhiêu niutơn?`, sim: p => ['nghieng', { m: p.m, h: p.h, l: p.l, g: p.g, mu: 0 }]
});
mau('va-cham', {
  ten: 'Kéo dài thời gian va chạm để giảm lực', dang: 'va-cham', hoi: 'F', dv: 'N', nhap: [['m', 'Khối lượng $m$', 'kg', 60], ['v', 'Tốc độ ngay trước va chạm', 'm/s', 14.14], ['dt', 'Thời gian dừng lại $\\Delta t$', 's', .7]],
  giai(p) {
    const a = p.v / p.dt, F = p.m * a;
    return {
      biet: [B('m', p.m, 'kg'), B('v', p.v, 'm/s'), B('\\Delta t', p.dt, 's')], tim: 'lực trung bình làm vật dừng lại', buoc: [['Tính độ lớn gia tốc trung bình', `$$a=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{${tx(p.v)}}{${tx(p.dt, 4)}}${eq(a, 1)}\\dv{m/s²}$$(1)`], ['Dùng định luật II Newton', `$$F=ma=\\dfrac{m\\,\\Delta v}{\\Delta t}=${tx(p.m)}\\cdot${tx(a, 1)}\\approx${tx(F, 0)}\\dv{N}$$(2)`]],
      thu: `$F\\cdot\\Delta t=${tx(F, 0)}\\cdot${tx(p.dt, 4)}\\approx${tx(F * p.dt, 0)}$ và $m\\,\\Delta v=${tx(p.m * p.v, 0)}\\dv{kg·m/s}$.`, kl: `$F\\approx${tx(F, 0)}\\dv{N}$, gấp ${so(F / p.m / 10, 1)} lần trọng lượng`, kq: { F, a }, goi: ['Vận tốc giảm về 0 trong $\\Delta t$. Gia tốc trung bình là bao nhiêu?', 'Dùng $F=ma$.'], sai: x => `Lực ${so(x)} N gây gia tốc ${so(x / p.m, 1)} m/s², dừng từ ${so(p.v, 1)} m/s cần ${so(p.v * p.m / x, 3)} s, không phải ${so(p.dt, 3)} s.`, nham: [[p.m * p.v, 'Đó là động lượng $mv$, còn phải chia cho thời gian.'], [p.m * p.v * p.dt, 'Nhân với thời gian. Phải chia.']]
    };
  },
  ngau: () => ({ m: ch([50, 60, 70]), v: ch([5, 8, 10]), dt: ch([.05, .1, .2, .5]) }), de: p => `Người nặng ${so(p.m)} kg tiếp đất ở ${so(p.v)} m/s và dừng lại trong ${so(p.dt)} s. Lực trung bình làm người dừng lại là bao nhiêu niutơn?`, sim: p => ['tiep-dat', { m: p.m }]
});
})();
