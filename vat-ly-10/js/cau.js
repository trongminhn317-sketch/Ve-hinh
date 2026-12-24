/* Một câu hỏi trên trang: đề, chỗ trả lời, phản hồi, gợi ý từng nấc, lời giải, mô phỏng, đổi số, hỏi Claude.
   VL.veCau(c, o)   o.thi = { tra, doi(c) }            đang thi: chỉ ghi lại, không báo đúng sai
                    o.xem = { tra, diem, cham(c, k) }  đã nộp bài: hiện kết quả
                    o.ten = chữ thay cho "Câu 5",  o.khi(c) gọi sau mỗi lần trả lời */
(() => {
const { h, md, mdi, so, ic, kho, thoat } = VL;
const CHU = 'ABCD', Y = 'abcd', PHAN = { tn: 'phần I', ds: 'phần II', tln: 'phần III', tl: 'phần IV' };
VL.don = new Set(); /* việc phải dọn khi rời trang: tắt mô phỏng, đồng hồ */
VL.tenDe = de => de === 'dc' ? 'Đề cương' : `Đề ${+de.slice(1)}`;
VL.tenCau = c => `${VL.tenDe(c.de)}, ${PHAN[c.loai]} câu ${c.so}`;
let dem = 0;

/* ---------- khung mô phỏng gắn kèm ---------- */
/* x: { lq: lời "liên quan gì", kin: câu chưa làm xong, dap: những số cần che } */
VL.oMP = ([id, p = {}, xem], dong, x = {}) => {
  const d = VL.sims[id], cho = h('div');
  let ct = null;
  const xa = () => { ct?.huy(); ct = null; VL.don.delete(xa); };
  const e = h('section.mp-khung', { 'aria-label': 'Mô phỏng ' + d.ten },
    h('header', h('h3', d.ten), h('div.hang',
      h('a.nut.tran', { href: '#mo-phong-' + id, onclick: () => { VL.mangTheo = { id, p: ct ? { ...ct.S.p } : p }; } }, 'Mở trang riêng'),
      dong ? h('button.nut.tran', { type: 'button', onclick: () => { xa(); dong(); } }, 'Đóng') : null)),
    x.lq ? h('div.lq', h('h4', 'Liên quan gì tới câu này?'), h('p', { html: mdi(x.lq) }), xem ? h('p', { html: `<b>Thử xem.</b> ${mdi(xem)}` }) : null)
      : xem ? h('p', { html: mdi(xem) }) : null, cho);
  VL.don.add(xa);
  return { e, xa, hien: () => ct?.hien(), gan() { ct = VL.gan(cho, id, p, { gon: true, kin: x.kin, dap: x.dap }); return ct; } };
};
/* những con số câu này hỏi, kèm đơn vị: [[250, 'N'], …]. Mô phỏng của câu che lại tới khi làm xong; số mà đề đã cho thì không che */
const VIET_TAT = { giây: 's', mét: 'm' }, DON_VI = 'km/h|m/s²|m/s|N·m|N/m|N|kg/m³|kg|km|cm³|cm|dm³|mm|m|ms|s|°C|°|%|J|g|h|Pa|lần|giây|mét|giờ|phút';
const TIM_SO = new RegExp(String.raw`(?<![_\d,.]|_\{)[-−]?(?:\d{1,3}(?:[\u00a0\u202f ]\d{3})+|\d+)(?:,\d+)?(?:\s*\\cdot\s*10\^\{?-?\d+\}?)?(?=\s*\$?\s*(?:\\dv\{([^}]*)\}|(${DON_VI})(?![\p{L}/]))?)`, 'gu');
VL.soHoi = c => {
  if (c.loai === 'tln') return [[c.dap, c.dv || '-'], ...c.che || []]; /* '-': số không có đơn vị */
  const nhat_ = s => [...String(s ?? '').replace(/\{,\}/g, ',').replace(/(\d)\\[,;]\s?(?=\d{3})/g, '$1').matchAll(TIM_SO)].map(m => { const u = m[1] || m[2] || ''; return [VL.docSo(m[0].replace(/\\cdot/, '·').replace(/[{}]/g, '')), VIET_TAT[u] || u]; });
  const s = c.loai === 'tn' ? c.pa[c.dap] : c.loai === 'tl' ? c.giai?.dap : '', chiSo = c.loai === 'tn' && !/\p{L}{2}/u.test(String(s).replace(/\\\w+/g, '')), cho = nhat_(c.q + ' ' + JSON.stringify(c.bang || ''));
  return nhat_(s).filter(([x, u]) => isFinite(x) && x && (u || chiSo) && !cho.some(([y, w]) => Math.abs(x) === Math.abs(y) && (!u || !w || u === w)));
};

/* ---------- lời giải ---------- */
VL.veGiai = c => {
  const g = c.giai, e = h('div.giai');
  if (c.loai === 'ds') {
    e.append(h('h4', 'Lời giải'), h('ul.vs', c.y.map((y, i) => h('li', { class: y[1] ? 'dung' : '' }, h('b', Y[i] + ')'), h('div', { html: md(`**${y[1] ? 'Đúng' : 'Sai'}.** ${y[2]}`) })))));
    return e;
  }
  if (typeof g === 'string') e.append(h('h4', 'Lời giải'), h('div.doan', { html: md(g) }));
  else {
    if (g.biet?.length || g.tim) e.append(h('div.tomtat', h('b', 'Tóm tắt'), (g.biet || []).map(b => h('span', { html: mdi(b) })), g.tim ? h('span', { html: '<i>Tìm:</i> ' + mdi(g.tim) }) : null));
    e.append(h('ol.buoc', g.buoc.map(([t, m]) => h('li', h('b', { html: mdi(t) }), h('div', { html: md(m) })))));
    if (g.thu) e.append(h('div.thu', { html: md('**Thử lại.** ' + g.thu) }));
  }
  if (c.loai === 'tn') {
    const d = `**${CHU[c.dap]}.** ${c.pa[c.dap]}`;
    e.append(h('div.dapso', { html: `<b>Đáp án:</b> ${mdi(d)}` }));
    if (c.dap2 && g.dap) e.append(h('div.luuy', { html: md(g.dap) }));
    const sai = c.pa.map((p, i) => i).filter(i => !VL.dungTN(c, i) && c.vi[i]);
    if (sai.length) e.append(h('h4', 'Vì sao không chọn'), h('ul.vs', sai.map(i => h('li', h('b', CHU[i]), h('span', { html: mdi(c.vi[i]) })))));
  } else if (g.dap) e.append(h('div.dapso', { html: '<b>Đáp số:</b> ' + mdi(g.dap) }));
  return e;
};

/* ---------- hỏi Claude ngay trong trang (chỉ có khi mở trong Claude) ---------- */
const boDeBai = c => {
  const pa = c.loai === 'tn' ? '\n' + c.pa.map((p, i) => `${CHU[i]}. ${p}`).join('\n') : c.loai === 'ds' ? '\n' + c.y.map((y, i) => `${Y[i]}) ${y[0]}`).join('\n') : '';
  const g = c.giai, dung = c.loai === 'ds' ? c.y.map((y, i) => `${Y[i]}) ${y[1] ? 'Đúng' : 'Sai'}: ${y[2]}`).join('\n')
    : (c.loai === 'tn' ? `Đáp án ${CHU[c.dap]}. ` : '') + (typeof g === 'string' ? g : g.buoc.map(b => b.join(': ')).join('\n') + '\nĐáp số: ' + g.dap);
  const hinh = Array.isArray(c.hinh) ? '\nHình: ' + c.hinh.map(x => `đồ thị ${x.y} theo ${x.x} qua các điểm ${x.dg.map(d => JSON.stringify(d.p)).join(' và ')}`).join('; ') : '';
  return `<de_bai>\n${c.q}${pa}${hinh}${c.bang ? '\nBảng: ' + JSON.stringify(c.bang) : ''}\n</de_bai>\n<loi_giai_da_kiem_tra>\n${dung}\n</loi_giai_da_kiem_tra>`;
};
const LUAT = 'Bạn là giáo viên Vật lí lớp 10 ở Việt Nam. Viết tiếng Việt, câu ngắn, dễ hiểu với học sinh lớp 10. Công thức trong dòng đặt giữa $...$, công thức riêng dòng đặt giữa $$...$$. Dùng "- " để gạch đầu dòng, **chữ đậm** cho tiêu đề từng bước. Không dùng bảng, không dùng dấu # để làm tiêu đề, không dùng khối mã. Dùng số thập phân kiểu Việt Nam (7,5). Làm theo lời giải đã kiểm tra, không đưa ra đáp số khác.';
const sach = s => s.replace(/\\\[([\s\S]*?)\\\]/g, '$$$$$1$$$$').replace(/\\\(([\s\S]*?)\\\)/g, '$$$1$$').replace(/^#{1,5}\s*(.+)$/gm, '**$1**').replace(/^\s*[*•]\s+/gm, '- ').replace(/^\s*---+\s*$/gm, '');
const HET_HOI = ['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed']; /* những lỗi hỏi lại cũng vô ích */
const loiHoi = e => HET_HOI.includes(e?.code) ? 'Trang này chưa được phép hỏi Claude. Tải lại trang nếu bạn muốn cho phép.' : ({
  cancelled: 'Đã dừng.', refused: 'Claude không trả lời câu này. Thử hỏi theo cách khác.', empty_completion: 'Claude chưa viết được gì. Thử hỏi ngắn hơn.',
  session_expired: 'Phiên đăng nhập đã hết hạn. Đăng nhập lại rồi thử tiếp.', images_unavailable: 'Ở đây chưa gửi ảnh được. Gõ bài làm vào ô rồi thử lại.', image_rejected: 'Không đọc được ảnh. Chọn ảnh JPG hoặc PNG khác.',
  rate_limited: e?.reason === 'usage_limit' ? 'Bạn đã dùng hết lượt hỏi Claude lúc này. Để sau rồi thử lại.' : 'Bạn hỏi hơi nhanh. Chờ một lát rồi thử lại.'
})[e?.code] || 'Chưa hỏi được Claude, có thể do mạng. Bấm lại để thử.';
/* gửi một yêu cầu, chữ hiện dần vào ô ra; trả về toàn bộ câu trả lời hoặc null */
VL.guiClaude = async (cau, ra, nut, o = {}) => {
  const ac = new AbortController(), chuNut = nut.textContent, huy = () => ac.abort();
  VL.don.add(huy); nut.textContent = 'Dừng'; const cu = nut.onclick; nut.onclick = huy; ra.hidden = false; ra.innerHTML = '<p class="nhat">Claude đang đọc bài, thường mất chưa tới một phút…</p>';
  let kq = null, luc = 0;
  try {
    const r = await VL.hoi(cau, { signal: ac.signal, cache: false, ...o, onText: ({ text }) => { const n = performance.now(); if (n - luc > 120 && text) { luc = n; ra.innerHTML = md(sach(text)); } } });
    kq = r.text; ra.innerHTML = md(sach(kq)) + (r.truncated ? '<p class="nhat">Câu trả lời bị cắt vì quá dài. Hỏi lại phần còn thiếu nhé.</p>' : '');
  } catch (e) {
    ra.innerHTML = (e?.text ? md(sach(e.text)) : '') + `<p class="nhat">${thoat(loiHoi(ac.signal.aborted ? { code: 'cancelled' } : e))}</p>`;
    if (HET_HOI.includes(e?.code)) { VL.hoi = null; VL.hoiSan = Promise.resolve(null); }
  }
  nut.textContent = chuNut; nut.onclick = cu; nut.disabled = !VL.hoi; VL.don.delete(huy);
  return kq;
};
const oClaude = (c, traLoi) => {
  const id = 'hoi' + ++dem, o = h('textarea', { id, rows: 2, style: 'min-height:64px', placeholder: 'Ví dụ: vì sao lấy căn bậc hai ở bước 2?' }), ra = h('div.tl', { hidden: true, 'aria-live': 'polite' });
  const hoi = cauHoi => VL.guiClaude(`${LUAT}\n\n${boDeBai(c)}\n${traLoi() ? `Câu trả lời của học sinh: ${traLoi()}\n` : ''}\nHọc sinh hỏi: ${cauHoi}`, ra, nut);
  const nut = h('button.nut.chinh', { type: 'button' }, 'Hỏi');
  nut.onclick = () => { if (o.value.trim()) hoi(o.value.trim()); else o.focus(); };
  const san = ['Giảng lại thật dễ hiểu', 'Cho một ví dụ đời thường', 'Dạng này hay sai ở đâu?'];
  return h('div.claude', h('label', { for: id }, h('b', 'Hỏi Claude về câu này')), h('div.hang', san.map(s => h('button.nut', { type: 'button', onclick: () => { if (VL.hoi && nut.textContent === 'Hỏi') hoi(s); } }, s))), o, h('div.hang', nut), ra);
};
const nenAnh = async f => { /* thu nhỏ ảnh chụp bài làm trước khi gửi */
  const b = await createImageBitmap(f), z = Math.min(1, 1600 / Math.max(b.width, b.height)), cv = h('canvas', { width: Math.round(b.width * z), height: Math.round(b.height * z) });
  cv.getContext('2d').drawImage(b, 0, 0, cv.width, cv.height);
  return new Promise((r, j) => cv.toBlob(x => x ? r(x) : j(new Error('ảnh')), 'image/jpeg', .85));
};

/* ---------- giấy màu tung lên từ một chỗ trên trang: vẽ trên tấm canvas trong suốt phủ màn hình, rơi xong thì gỡ ---------- */
const MAU_GIAY = ['#5a2bb3', '#f3b52f', '#e0641c', '#1f9d68', '#1f6fd6', '#d1488a'];
VL.tungGiay = (tu, n = 34) => {
  if (VL.itDong || !tu?.isConnected) return; const r = tu.getBoundingClientRect(), W = innerWidth, H = innerHeight; if (r.bottom < 0 || r.top > H) return;
  const cv = h('canvas', { 'aria-hidden': 'true', class: 'giay-mau' }), c = cv.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2), rong = Math.min(r.width, 360) / 2, ra = Math.random; cv.width = W * d; cv.height = H * d; c.scale(d, d); document.body.append(cv);
  const P = Array.from({ length: n }, (_, i) => { const g = (-90 + (ra() - .5) * 100) * Math.PI / 180, v = 260 + ra() * 380; return { x: r.left + rong + (ra() - .5) * rong * 1.700, y: r.top + r.height * .4, vx: Math.cos(g) * v, vy: Math.sin(g) * v, q: ra() * 6.300, vq: (ra() - .5) * 14, r: 4 + ra() * 3.500, m: MAU_GIAY[i % 6] }; });
  let t = 0, truoc = performance.now(); const go = () => { cv.remove(); VL.don.delete(go); }; VL.don.add(go); /* sang trang khác thì dọn luôn */
  const ve = now => {
    if (!cv.isConnected) return;
    const dt = Math.min(.04, Math.max(0, (now - truoc) / 1000)), m = Math.exp(-1.700 * dt); truoc = now; t += dt; if (t > 1.900) { go(); return; }
    c.clearRect(0, 0, W, H); c.globalAlpha = Math.min(1, (1.900 - t) / .5);
    for (const p of P) { p.vx *= m; p.vy = p.vy * m + 720 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.q += p.vq * dt; c.save(); c.translate(p.x, p.y); c.rotate(p.q); c.scale(1, Math.cos(p.q * 1.700)); c.fillStyle = p.m; c.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.200); c.restore(); }
    requestAnimationFrame(ve);
  };
  requestAnimationFrame(ve);
};
/* chấm xong một câu: kêu một tiếng, ô vừa chọn nảy lên hoặc lắc đầu */
const baoCham = (o, dung) => { VL.am?.keu(dung ? 'dung' : 'sai'); if (dung) VL.tungGiay(o); for (const e of [o].flat()) { e.classList.remove('moi'); void e.offsetWidth; e.classList.add('moi'); } };

/* ---------- câu hỏi ---------- */
const boPa = p => p.replace(/\\(dv|text|tb)\b/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[${}\\]/g, '');
VL.veCau = (c, o = {}) => {
  const { thi, xem } = o, K = { lan: 0, daGhi: false, xong: false };
  const ph = h('div.phan-hoi', { 'aria-live': 'polite' }), goiE = h('div.phan-hoi'), mo = h('div'), lam = h('div.lam');
  const noi = (k, s) => ph.replaceChildren(h('div.' + k, { html: mdi(s) }));
  const ghi = (v, k) => { K.lan++; if (!K.daGhi) { K.daGhi = true; if (c.id) kho.traLoi(c.id, v, k); } o.khi?.(c); };
  const sao = c.id ? h('button.sao', { type: 'button', 'aria-label': 'Đánh dấu câu này để ôn lại', 'aria-pressed': kho.coSao(c.id), onclick: () => { sao.setAttribute('aria-pressed', kho.danhDau(c.id)); o.khi?.(c); } }, ic('sao')) : null;
  const D = VL.DANG?.[c.dang];

  /* --- phần trả lời: mỗi loại trả về { e, nho() dựng lại câu đã làm đúng, moi() làm lại từ đầu, noi() câu trả lời dạng chữ } --- */
  const loai = {
    tn() {
      const nut = c.pa.map((p, i) => h('button', { type: 'button', 'data-im': thi ? null : '', onclick: () => bam(i) }, h('span.chu', CHU[i]), h('span', { html: mdi(p) })));
      const khoa = i => { nut.forEach(b => { b.disabled = true; }); nut[c.dap].classList.add('dung'); if (VL.dungTN(c, i)) nut[i].classList.add('dung'); };
      const bam = i => {
        if (thi) { thi.tra[c.id] = thi.tra[c.id] === i ? undefined : i; nut.forEach((b, j) => b.setAttribute('aria-pressed', thi.tra[c.id] === j)); thi.doi(c); return; }
        K.chon = i; const d = VL.dungTN(c, i); ghi(i, d ? 1 : 0);
        if (d) { nut.forEach(b => { b.disabled = true; }); nut[i].classList.add('dung'); xongCau(`**Đúng.**${c.dap2 ? ' ' + c.giai.dap : ''}`); } else { nut[i].disabled = true; nut[i].classList.add('sai'); noi('hong', `**${CHU[i]} chưa đúng.** ${c.vi[i]}`); } baoCham(nut[i], d);
      };
      return {
        e: h('div.pa' + (c.pa.every(p => boPa(p).length < 20) ? '.ngan' : ''), nut),
        nho: a => khoa(a.v),
        moi: () => nut.forEach(b => { b.disabled = false; b.className = ''; }),
        noi: () => K.chon == null ? '' : CHU[K.chon],
        thi: v => nut.forEach((b, j) => b.setAttribute('aria-pressed', v === j)),
        xem: v => { khoa(c.dap); if (v == null) noi('hong', 'Bạn bỏ trống câu này.'); else if (VL.dungTN(c, v)) { nut[v].classList.add('dung'); noi('dat', '**Đúng.**'); } else { nut[v].classList.add('sai'); noi('hong', `**Bạn chọn ${CHU[v]}.** ${c.vi[v]}`); } }
      };
    },
    ds() {
      let chon = [null, null, null, null];
      const hang = c.y.map((y, i) => {
        const n = [true, false].map(v => h('button', { type: 'button', 'aria-pressed': false, onclick: () => { chon[i] = chon[i] === v && thi ? null : v; hien(); if (thi) { thi.tra[c.id] = chon.some(x => x != null) ? [...chon] : undefined; thi.doi(c); } } }, v ? 'Đúng' : 'Sai')), vi = h('div.vi', { hidden: true });
        return { n, vi, e: h('div.y', h('b', Y[i] + ')'), h('div', { html: mdi(y[0]) }), h('div.chon', { role: 'group', 'aria-label': `Ý ${Y[i]}` }, n), vi) };
      });
      const hien = () => hang.forEach((r, i) => r.n.forEach((b, j) => b.setAttribute('aria-pressed', chon[i] === !j)));
      const cham = () => {
        let n = 0;
        hang.forEach((r, i) => {
          const d = chon[i] === c.y[i][1]; n += d ? 1 : 0;
          r.n.forEach((b, j) => { b.disabled = true; const la = !j; if (chon[i] === la) { b.setAttribute('aria-pressed', false); b.className = d ? 'dung' : 'sai'; } });
          r.vi.hidden = false; r.vi.innerHTML = md(`${d ? '' : `**${chon[i] == null ? 'Bỏ trống' : 'Chưa đúng'}.** `}Ý này **${c.y[i][1] ? 'đúng' : 'sai'}**. ${c.y[i][2]}`);
        });
        return n;
      };
      const nut = h('button.nut.chinh', { type: 'button', 'data-im': '', onclick: () => {
        const thieu = chon.flatMap((x, i) => x == null ? [Y[i] + ')'] : []);
        if (thieu.length) { VL.am?.keu('bam', { to: .6 }); return noi('goi', `Còn ý ${thieu.join(', ')} chưa chọn.`); }
        const n = cham(), k = VL.diemDS(n); ghi([...chon], k); nut.hidden = true;
        xongCau(`**Đúng ${n}/4 ý**, được ${so(k)} điểm.${n < 4 ? ' Phần II chấm: 1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1 điểm.' : ''}`, n === 4 ? 'dat' : 'hong');
        VL.am?.keu(n === 4 ? 'dung' : 'sai'); if (n === 4) VL.tungGiay(hang[0].e); hang.forEach(r => r.n.forEach(b => b.classList.toggle('moi', b.matches('.dung,.sai'))));
      } }, 'Chấm câu này');
      return {
        e: h('div', h('div.ds-y', hang.map(r => r.e)), thi || xem ? null : h('div.lam', nut)),
        nho: a => { chon = [...a.v]; hien(); cham(); nut.hidden = true; },
        moi: () => { chon = [null, null, null, null]; nut.hidden = false; hang.forEach(r => { r.vi.hidden = true; r.n.forEach(b => { b.disabled = false; b.className = ''; b.setAttribute('aria-pressed', false); }); }); },
        noi: () => chon.map((x, i) => x == null ? '' : `${Y[i]}) ${x ? 'Đúng' : 'Sai'}`).filter(Boolean).join('; '),
        thi: v => { if (v) { chon = [...v]; hien(); } },
        xem: v => { chon = v ? [...v] : [null, null, null, null]; hien(); const n = cham(); noi(n === 4 ? 'dat' : 'hong', `**Đúng ${n}/4 ý**, được ${so(VL.diemDS(n))} điểm.`); }
      };
    },
    tln() {
      const id = 'dap' + ++dem;
      const i = h('input.nhap', { id, type: 'text', inputmode: 'decimal', autocomplete: 'off', oninput: () => { i.classList.remove('sai'); if (thi) { thi.tra[c.id] = i.value.trim() || undefined; thi.doi(c); } }, onkeydown: e => { if (e.key === 'Enter' && !thi) nut.click(); } });
      const nut = h('button.nut.chinh', { type: 'button', 'data-im': '', onclick: () => {
        const x = VL.docSo(i.value);
        if (!isFinite(x)) { VL.am?.keu('bam', { to: .6 }); noi('goi', i.value.trim() ? 'Gõ một con số, ví dụ 7,5 hoặc 1,2·10^3 hoặc 4/3.' : 'Gõ kết quả của bạn vào ô trước đã.'); i.focus(); return; }
        const d = VL.dungSo(c, x); K.chon = x; ghi(x, d ? 1 : 0); i.classList.toggle('dung', d); i.classList.toggle('sai', !d); baoCham(i, d);
        if (d) { i.disabled = nut.disabled = true; xongCau(`**Đúng.** ${typeof c.giai === 'object' ? c.giai.dap : ''}`); return; }
        const n = (c.giai.nham || []).find(([v]) => VL.gan_(x, v, .006));
        noi('hong', `**Chưa đúng.** ${n ? n[1] : c.giai.sai?.(x) || 'Xem lại cách đặt phép tính và đơn vị.'}`);
      } }, 'Kiểm tra');
      const khoa = v => { i.value = typeof v === 'number' ? so(v, 6).replace(/\u00a0/g, ' ') : v ?? ''; i.disabled = nut.disabled = true; };
      return {
        e: h('div.dien', h('label', { for: id }, 'Đáp số'), i, c.dv ? h('span', { html: mdi(c.dv) }) : null, thi || xem ? null : nut),
        nho: a => { khoa(a.v); i.classList.add('dung'); },
        moi: () => { i.disabled = nut.disabled = false; i.value = ''; i.className = 'nhap'; },
        noi: () => i.value,
        thi: v => { i.value = v ?? ''; },
        xem: v => { khoa(v); const x = VL.docSo(v ?? ''), d = isFinite(x) && VL.dungSo(c, x); i.classList.add(d ? 'dung' : 'sai'); noi(d ? 'dat' : 'hong', d ? '**Đúng.**' : `${v ? '**Chưa đúng.**' : 'Bạn bỏ trống câu này.'} Đáp số: ${c.giai.dap}`); }
      };
    },
    tl() {
      const id = 'bai' + ++dem;
      const o_ = h('textarea', { id, placeholder: 'Viết lời giải ở đây, hoặc làm ra giấy rồi tự chấm.', oninput: () => { if (thi) { thi.tra[c.id] = o_.value.trim() ? o_.value : undefined; thi.doi(c); } else if (c.id && !xem) { kho.d.n[c.id] = { v: o_.value, t: Date.now() }; kho.luu(); } } });
      if (!thi && !xem && c.id) o_.value = kho.d.n[c.id]?.v || '';
      const tk = c.thang.map(([d, s]) => ({ d, i: h('input', { type: 'checkbox', onchange: () => tinh(true) }), s }));
      const tong = h('b'), diem = () => tk.reduce((a, x) => a + (x.i.checked ? x.d : 0), 0);
      const tinh = luu => { const k = +diem().toFixed(2); tong.textContent = `Bạn được ${so(k)} / 1 điểm`; if (!luu) return; if (xem) xem.cham(c, k); else { K.daGhi = false; ghi(tk.map(x => x.i.checked ? 1 : 0), k); } };
      const thang = h('div.giai', { hidden: true }, h('h4', 'Tự chấm: đánh dấu ý bạn đã làm được'), h('ul.thang', tk.map(x => h('li', h('label', x.i, h('span', { html: `<b>${so(x.d)} điểm.</b> ${mdi(x.s)}` }))))), tong);
      const nut = h('button.nut.chinh', { type: 'button', onclick: () => { thang.hidden = false; moGiai(true); nut.hidden = true; tinh(false); } }, 'Xem lời giải và tự chấm');
      const hangNut = h('div.hang', nut), e = h('div.tuluan', h('label.vh', { for: id }, 'Bài làm'), o_, thi ? null : hangNut);
      /* Claude chấm: đọc bài gõ hoặc ảnh chụp bài làm trên giấy */
      if (!thi) VL.hoiSan.then(async sample => {
        if (!sample || !e.isConnected) return;
        const anhDuoc = (await sample.limits?.().catch(() => null))?.images; let anh = [];
        if (!e.isConnected) return;
        const ra = h('div.tl', { hidden: true, 'aria-live': 'polite' }), tenAnh = h('span.nhat'), f = h('input.vh', { type: 'file', accept: anhDuoc?.mediaTypes?.join(',') || 'image/*', multiple: true, id: id + 'anh', onchange: () => { anh = [...f.files].slice(0, Math.min(3, anhDuoc?.maxCount || 3)); tenAnh.textContent = anh.length ? `Đã chọn ${anh.length} ảnh` : ''; } });
        const cham = h('button.nut', { type: 'button' }, 'Nhờ Claude chấm');
        cham.onclick = async () => {
          if (!o_.value.trim() && !anh.length) { noi('goi', anhDuoc ? 'Viết bài làm vào ô trên, hoặc chụp ảnh bài làm trên giấy rồi chọn ảnh.' : 'Viết bài làm vào ô trên trước đã.'); return; }
          const im = anh.length ? await Promise.all(anh.map(nenAnh)).catch(() => null) : [];
          if (!im) { noi('goi', 'Không đọc được ảnh. Chọn ảnh JPG hoặc PNG khác.'); return; }
          const s = await VL.guiClaude(`${LUAT}\n\nChấm bài tự luận của học sinh theo thang điểm. Dòng đầu tiên viết đúng dạng "Điểm: x/1" với x là bội của 0,25. Sau đó nhận xét từng ý của thang điểm (đạt hay chưa, sai ở dòng nào, vì sao), rồi nói một việc nên sửa trước tiên. Không chép lại toàn bộ lời giải. Bài làm có thể dùng cách khác, đúng vật lí thì vẫn cho điểm.\n\n${boDeBai(c)}\n<thang_diem>\n${c.thang.map(([d, s]) => `${so(d)} điểm: ${s}`).join('\n')}\n</thang_diem>\n<bai_lam_cua_hoc_sinh>\n${o_.value.trim() || '(xem ảnh)'}\n</bai_lam_cua_hoc_sinh>`, ra, cham, im.length ? { images: im } : {});
          const m = s?.match(/Điểm\s*:?\**\s*:?\s*([\d.,]+)/i), k = m ? VL.kep(Math.round(VL.docSo(m[1]) * 4) / 4, 0, 1) : NaN;
          if (isFinite(k)) { if (k >= .999) { VL.am?.keu('dat'); VL.tungGiay(ra); } else VL.am?.keu('bip'); if (xem) xem.cham(c, k); else { K.daGhi = false; ghi('claude', k); } }
        };
        thang.before(h('div.claude', h('b', 'Claude chấm bài'), h('div.hang', cham, anhDuoc ? h('label.nut', { for: id + 'anh' }, ic('anh'), 'Ảnh bài làm') : null, anhDuoc ? f : null, tenAnh), ra));
      });
      e.append(thang);
      return {
        e, nho: a => { if (Array.isArray(a.v)) tk.forEach((x, i) => { x.i.checked = !!a.v[i]; }); noi(a.k >= 1 ? 'dat' : 'goi', `Lần trước câu này được ${so(a.k)} điểm.`); },
        moi: () => { thang.hidden = true; nut.hidden = false; tk.forEach(x => { x.i.checked = false; }); }, noi: () => o_.value.slice(0, 3000),
        thi: v => { o_.value = v ?? ''; },
        xem: v => { o_.value = v ?? ''; const k = xem.diem[c.id]; if (k != null) noi(k >= 1 ? 'dat' : 'goi', `Câu này được ${so(k)} điểm.`); else noi('goi', 'Tự luận do bạn tự chấm. Mở lời giải rồi đánh dấu những ý đã làm được.'); }
      };
    }
  }[c.loai]();

  /* --- các nút dưới câu --- */
  const dangMo = new Set();
  const moSim = (s, duoi = '') => dong => { const x = VL.oMP(s, dong, { lq: VL.LQ[c.id + duoi] ?? VL.LQ[c.nhu + duoi], kin: !xem && !K.xong && !(giaiE && !giaiE.hidden), dap: VL.soHoi(c) }); dangMo.add(x); return x; };
  const hienSo = () => dangMo.forEach(x => x.hien());
  const lamLai = h('button.nut', { type: 'button', hidden: true, onclick: () => { loai.moi(); K.daGhi = K.xong = false; K.chon = null; ph.replaceChildren(); goiE.replaceChildren(); nGoi && (nGoi.i = 0, capGoi()); lamLai.hidden = true; if (giaiE && !giaiE.hidden) moGiai(false); } }, ic('lai'), 'Làm lại');
  const xongCau = (s, k = 'dat') => { K.xong = true; noi(k, s); lamLai.hidden = false; hienSo(); };
  let giaiE = null;
  const nGiai = h('button.nut', { type: 'button', 'aria-expanded': false, onclick: () => moGiai(!giaiE || giaiE.hidden) }, 'Lời giải');
  const moGiai = b => { if (b && !giaiE) mo.prepend(giaiE = VL.veGiai(c)); if (b) hienSo(); if (giaiE) giaiE.hidden = !b; nGiai.setAttribute('aria-expanded', b); nGiai.setAttribute('aria-pressed', b); };
  /* gợi ý: mỗi lần bấm mở thêm một nấc */
  const gois = c.goi || c.giai?.goi || D?.goi || [];
  const nGoi = gois.length && !xem ? h('button.nut', { type: 'button', onclick: () => { goiE.append(h('div.goi', { html: mdi(`**Gợi ý${gois.length > 1 ? ' ' + (nGoi.i + 1) : ''}.** ${gois[nGoi.i++]}`) })); capGoi(); } }) : null;
  const capGoi = () => { const con = gois.length - nGoi.i; nGoi.replaceChildren(ic('bong'), !nGoi.i ? 'Gợi ý' : con ? 'Gợi ý tiếp' : 'Hết gợi ý'); nGoi.disabled = !con; };
  if (nGoi) { nGoi.i = 0; capGoi(); }
  /* nút bật tắt một khung bên dưới */
  const batTat = (chu, bt, tao) => {
    let k = null;
    const n = h('button.nut', { type: 'button', 'aria-pressed': false, onclick: () => { if (k) { k.xa?.(); k.e.remove(); k = null; n.setAttribute('aria-pressed', false); return; } k = tao(() => { k?.e.remove(); k = null; n.setAttribute('aria-pressed', false); n.focus(); }); k.e.style.marginTop = '16px'; mo.append(k.e); k.gan?.(); n.setAttribute('aria-pressed', true); } }, bt ? ic(bt) : null, chu);
    return n;
  };
  if (!thi) {
    lam.append(...[nGoi, nGiai, c.sim && VL.sims[c.sim[0]] ? batTat('Mô phỏng câu này', 'thinghiem', moSim(c.sim)) : null,
      c.sim2 ? batTat(VL.sims[c.sim2[0]].ten, 'thinghiem', moSim(c.sim2, '+2')) : null,
      c.id && c.giai?.mau && VL.MAU[c.giai.mau].ngau ? batTat('Đổi số làm lại', 'lai', d => VL.veDoiSo(c.giai.mau, d)) : null, lamLai].filter(Boolean));
    if (c.id) VL.hoiSan.then(s => { if (s) lam.append(batTat('Hỏi Claude', '', () => ({ e: oClaude(c, loai.noi) }))); });
  }
  const e = h('article.cau', { id: c.id ? 'c-' + c.id : null, tabindex: -1 },
    c.id || o.ten ? h('header', h('b', o.ten || `Câu ${c.so}`), o.phu ? h('span', o.phu) : null, D && !thi && !o.anDang ? h('a.nhan-dang', { href: '#dang-' + c.dang }, D.ten) : null, sao) : null,
    h('div.de', { html: md(c.q) }), c.hinh ? VL.hinh(c.hinh, !thi) : null, c.bang ? VL.veBang(c.bang) : null, loai.e, ph, goiE, lam, mo);
  if (thi) loai.thi(thi.tra[c.id]);
  else if (xem) loai.xem(xem.tra[c.id]);
  else { const a = c.id && kho.d.a[c.id]; if (a && a.v != null && (a.k >= 1 || c.loai === 'tl')) { try { loai.nho(a); if (c.loai !== 'tl') { K.daGhi = true; xongCau('**Đúng.** Bạn đã làm đúng câu này.'); } } catch { loai.moi(); } } }
  return e;
};

/* ---------- đổi số: cùng dạng, số khác ---------- */
VL.cauDoiSo = mau => {
  const m = VL.MAU[mau], p = { ...Object.fromEntries(m.nhap.map(n => [n[0], n[3]])), ...m.ngau() }, g = VL.giai(mau, p);
  return { loai: 'tln', dang: m.dang, q: m.de(p), dap: g.kq[m.hoi], dv: m.dv, giai: g, sim: m.sim(p), ...(mau === 'sai-so' ? { sai: .0051 } : {}) };
};
VL.veDoiSo = (mau, dong) => {
  const cho = h('div');
  const moi = () => cho.replaceChildren(VL.veCau(VL.cauDoiSo(mau)));
  moi();
  return { e: h('section.mp-khung', { 'aria-label': 'Đổi số' }, h('header', h('h3', 'Đổi số: ' + VL.MAU[mau].ten), h('div.hang', h('button.nut', { type: 'button', onclick: moi }, ic('lai'), 'Số khác'), dong ? h('button.nut.tran', { type: 'button', onclick: dong }, 'Đóng') : null)), cho) };
};

/* ---------- phiếu trả lời: ô nào làm rồi, đúng hay sai ---------- */
const TEN_PHAN = { tn: 'Phần I. Trắc nghiệm', ds: 'Phần II. Đúng – sai', tln: 'Phần III. Trả lời ngắn', tl: 'Phần IV. Tự luận' };
VL.ttKho = c => { const a = kho.d.a[c.id]; return !a ? '' : a.k >= .999 ? 'dung' : a.k > 0 ? 'motphan' : 'sai'; };
const NOI_TT = { '': 'chưa làm', co: 'đã trả lời', dung: 'đúng', sai: 'chưa đúng', motphan: 'đúng một phần' };
VL.phieu = (ds, tt, toi) => {
  const o = new Map(), nhom = ['tn', 'ds', 'tln', 'tl'].map(k => [k, ds.filter(c => c.loai === k)]).filter(x => x[1].length);
  const e = h('div.phieu.dai', nhom.map(([k, cs]) => [nhom.length > 1 ? h('h3', TEN_PHAN[k]) : null, h('div.o', cs.map(c => { const a = h('a', { href: '#cau-' + c.id, onclick: ev => { if (ev.ctrlKey || ev.metaKey) return; ev.preventDefault(); toi(c); } }, String(ds.dem ? ds.indexOf(c) + 1 : c.so)); o.set(c, a); return a; }))]));
  const cap = () => { for (const [c, a] of o) { const t = tt(c); a.className = t; a.setAttribute('aria-label', `Câu ${ds.dem ? ds.indexOf(c) + 1 : c.so}: ${NOI_TT[t]}`); } };
  cap();
  return { e, cap };
};

/* ---------- danh sách câu có phiếu bên cạnh; dựng dần để trang mở nhanh ---------- */
VL.dsCau = (cho, ds, o = {}) => {
  const trai = h('div.trai'), dem = h('span'), vach = h('i');
  const veMot = i => { const c = ds[i]; if (o.dau?.(c, i)) trai.append(o.dau(c, i)); trai.append(VL.veCau(c, { ...o.cau?.(c, i), khi: () => cap() })); };
  let i = 0, hen = 0;
  const tiep = n => { clearTimeout(hen); for (let k = 0; k < n && i < ds.length; k++) veMot(i++); if (i < ds.length) hen = setTimeout(() => tiep(6), 30); };
  const toi = c => { if (i < ds.length && ds.indexOf(c) >= i) tiep(ds.length); ben.classList.remove('mo'); nutMo.setAttribute('aria-expanded', false); VL.cuonToi(document.getElementById('c-' + c.id)); };
  const ph = VL.phieu(ds, VL.ttKho, toi);
  const cap = () => { ph.cap(); const lam = ds.filter(c => kho.d.a[c.id]), dung = lam.filter(c => kho.d.a[c.id].k >= .999).length; dem.textContent = lam.length ? `Đã làm ${lam.length}/${ds.length} câu, đúng ${dung}` : `${ds.length} câu, chưa làm câu nào`; vach.style.width = lam.length / ds.length * 100 + '%'; };
  const nutMo = h('button.nut.tran.chi-nho', { type: 'button', 'aria-expanded': false, onclick: () => nutMo.setAttribute('aria-expanded', ben.classList.toggle('mo')) }, 'Phiếu câu hỏi');
  const ben = h('aside.ben', { 'aria-label': 'Phiếu câu hỏi' }, h('div.thanh-thi', dem, nutMo), h('div.vach', vach), ph.e);
  cho.append(h('div.lam-de', ben, trai));
  tiep(8); cap();
  VL.don.add(() => clearTimeout(hen)); kho.cbs.add(cap); VL.don.add(() => kho.cbs.delete(cap));
  return { toi, cap };
};
})();
