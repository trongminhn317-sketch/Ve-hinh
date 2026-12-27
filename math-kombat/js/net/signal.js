// Hai đường nhắn tin công cộng để hai máy tìm thấy nhau. Chỉ dùng lúc bắt tay, còn trận đấu thì hai máy nói chuyện thẳng với nhau.
const PRE = 'mkombat1-';
// Máy chuyển tiếp (turn:) chỉ dùng khi hai mạng không cho nối thẳng. Muốn thêm máy riêng thì thêm một dòng { urls, username, credential } vào đây.
export const RTC = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }], iceCandidatePoolSize: 2 };
const rnd = (n = 8) => { const a = crypto.getRandomValues(new Uint8Array(n)); return [...a].map((x) => (x % 36).toString(36)).join(''); };

// ---------- máy chủ PeerJS: gửi từng mảnh địa chỉ ngay khi có ----------
export class PeerSig {
  constructor(code, host, cb, tok) { this.cb = cb; this.host = host; this.hostId = PRE + code; this.id = host ? this.hostId : `${this.hostId}-${rnd(6)}`; this.up = 0; this.dead = 0; this.tries = 0; this.tok = tok || rnd(); this.q = []; this.open(); }
  ready() { this.up = 1; this.tries = 0; this.cb.up && this.cb.up('peer'); const q = this.q; this.q = []; q.forEach((x) => this.raw(x)); }
  open() {
    if (this.dead) return; let w; try { w = this.w = new WebSocket(`wss://0.peerjs.com/peerjs?key=peerjs&id=${this.id}&token=${this.tok}&version=1.5.4`); } catch (e) { this.fail(); return; }
    w.onmessage = (ev) => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } if (w !== this.w) return; if (m.type === 'OPEN') this.ready(); else if (m.type === 'ID-TAKEN') { this.cb.taken && this.cb.taken(); } else if (m.type === 'EXPIRE') { this.cb.nobody && this.cb.nobody(); } else if (m.payload && typeof m.payload === 'object') { const q = m.payload, id = String(q.connectionId || '').split('_'), d = q.sdp && q.sdp.sdp; if (m.type === 'OFFER' && d) this.cb.msg(m.src, { k: 'offer', sdp: d, sid: id[1], n: +id[2] || 0, cid: q.connectionId }, this); else if (m.type === 'ANSWER' && d) this.cb.msg(m.src, d === 'full' ? { k: 'answer', full: 1 } : { k: 'answer', sdp: d }, this); else if (m.type === 'CANDIDATE' && q.candidate) this.cb.msg(m.src, { k: 'ice', c: q.candidate }, this); } else if (m.type === 'ERROR') this.fail(); };
    w.onclose = () => { if (w !== this.w) return; this.up = 0; this.fail(); }; w.onerror = () => {}; clearInterval(this.hb); w.onopen = () => setTimeout(() => { if (w === this.w && w.readyState === 1 && !this.up && !this.dead) this.ready(); }, 1500); // nối lại bằng mã cũ thì máy chủ không chào nữa this.hb = setInterval(() => { if (w.readyState === 1) w.send('{"type":"HEARTBEAT"}'); }, 5000);
  }
  fail() { if (this.dead) return; clearTimeout(this.rt); this.rt = setTimeout(() => this.open(), Math.min(12000, 900 * 2 ** this.tries++)); this.cb.down && this.cb.down('peer'); }
  // trang vừa ngủ dậy: ống cũ có thể đã chết mà không báo, nên thay ống mới
  wake() { if (this.dead) return; const w = this.w; clearTimeout(this.rt); this.tries = 0; this.up = 0; this.w = null; if (w) try { w.close(); } catch (e) { /* đã đóng */ } this.open(); }
  raw(m) { if (this.w && this.w.readyState === 1 && this.up) this.w.send(JSON.stringify(m)); else if (this.q.length < 60) this.q.push(m); }
  // máy chủ chỉ chuyển những gói đúng khuôn của thư viện PeerJS, nên thông tin riêng được nhét vào connectionId
  send(to, p) { const dst = to || this.hostId, cid = p.cid || (p.sid ? `dc_${p.sid}_${p.n || 0}` : this.cid || 'dc_x_0'); if (p.k === 'offer') { this.cid = cid; this.raw({ type: 'OFFER', dst, payload: { sdp: { type: 'offer', sdp: p.sdp }, type: 'data', connectionId: cid, label: cid, serialization: 'binary', reliable: false } }); } else if (p.k === 'answer') this.raw({ type: 'ANSWER', dst, payload: { sdp: { type: 'answer', sdp: p.full ? 'full' : p.sdp }, type: 'data', connectionId: cid } }); else this.raw({ type: 'CANDIDATE', dst, payload: { candidate: p.c, type: 'data', connectionId: cid } }); }
  close() { this.dead = 1; clearInterval(this.hb); clearTimeout(this.rt); try { this.w.onclose = null; this.w.close(); } catch (e) { /* đã đóng */ } }
}

// ---------- dự phòng: máy chủ theo dõi của WebTorrent, gửi một lần đủ cả gói địa chỉ ----------
const TR = ['wss://tracker.openwebtorrent.com', 'wss://tracker.webtorrent.dev'];
export class TrackSig {
  constructor(code, host, cb) { this.cb = cb; this.host = host; this.ih = 'mathkombat-v1--' + code; this.id = '-MK0001-' + rnd(12); this.W = []; this.dead = 0; this.off = null; TR.forEach((u, i) => this.open(u, i)); this.iv = setInterval(() => this.W.forEach((w) => this.hello(w)), 24000); }
  open(u, i) { if (this.dead) return; let w; try { w = new WebSocket(u); } catch (e) { return; } this.W[i] = w; w.onopen = () => { this.cb.up && this.cb.up('track'); this.hello(w); }; w.onclose = () => { if (!this.dead) setTimeout(() => this.open(u, i), 9000); }; w.onmessage = (ev) => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } if (m.info_hash !== this.ih) return; if (m.offer && this.host) this.cb.msg('t:' + m.peer_id, { k: 'offer', sdp: m.offer.sdp, sid: String(m.offer_id).trim(), oid: m.offer_id }, this); else if (m.answer && !this.host) this.cb.msg('t:' + m.peer_id, { k: 'answer', sdp: m.answer.sdp, oid: m.offer_id }, this); }; }
  wake() { TR.forEach((u, i) => { const w = this.W[i]; if (w) { w.onclose = null; try { w.close(); } catch (e) { /* đã đóng */ } } this.open(u, i); }); }
  hello(w) { if (!w || w.readyState !== 1) return; const m = { action: 'announce', info_hash: this.ih, peer_id: this.id, uploaded: 0, downloaded: 0, left: this.host ? 0 : 1, numwant: this.off ? 1 : 0 }; if (this.off) m.offers = [{ offer: { type: 'offer', sdp: this.off.sdp }, offer_id: this.off.oid }]; w.send(JSON.stringify(m)); }
  offer(sdp, sid) { this.off = { sdp, oid: sid.padEnd(20, ' ').slice(0, 20) }; this.W.forEach((w) => this.hello(w)); }
  send(to, p) { if (p.k !== 'answer') return; for (const w of this.W) if (w && w.readyState === 1) w.send(JSON.stringify({ action: 'announce', info_hash: this.ih, peer_id: this.id, to_peer_id: to.slice(2), answer: { type: 'answer', sdp: p.sdp }, offer_id: p.oid })); }
  close() { this.dead = 1; clearInterval(this.iv); for (const w of this.W) try { w.close(); } catch (e) { /* đã đóng */ } }
}
export const newSid = () => rnd(16);
