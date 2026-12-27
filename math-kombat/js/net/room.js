// Phòng chơi: chủ phòng giữ mã 5 ký tự, khách gõ mã là hai máy nối thẳng với nhau (WebRTC).
// Kênh 'c' chắc chắn tới nơi, đúng thứ tự: lời chào, chọn người, bắt đầu. Kênh 'i' nhanh, mất gói cũng không sao: nút bấm.
import { PeerSig, TrackSig, RTC, newSid } from './signal.js';
export const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(5))].map((x) => ABC[x % ABC.length]).join('');
export const canPlay = () => typeof RTCPeerConnection === 'function' && typeof WebSocket === 'function';

class Link {
  constructor(cb) {
    this.cb = cb; const pc = (this.pc = new RTCPeerConnection(RTC)); this.open = 0; this.dead = 0; this.ice = []; this.last = performance.now(); this.born = this.last;
    pc.onicecandidate = (e) => { if (e.candidate && cb.ice) cb.ice(e.candidate.toJSON ? e.candidate.toJSON() : e.candidate); }; pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') this.end(); }; pc.ondatachannel = (e) => this.chan(e.channel);
  }
  make() { this.chan(this.pc.createDataChannel('c', { ordered: true })); this.chan(this.pc.createDataChannel('i', { ordered: false, maxRetransmits: 0 })); }
  chan(d) { if (d.label === 'c') this.c = d; else { this.i = d; d.binaryType = 'arraybuffer'; } d.onopen = () => { if (!this.open && this.c && this.c.readyState === 'open' && this.i && this.i.readyState === 'open') { this.open = 1; this.cb.open(this); } }; d.onclose = () => this.end(); d.onmessage = (e) => { this.last = performance.now(); if (typeof e.data === 'string') this.cb.json(JSON.parse(e.data), this); else this.cb.bin(e.data, this); }; }
  async offer(full) { this.make(); await this.pc.setLocalDescription(await this.pc.createOffer()); if (full) await this.gather(); return this.pc.localDescription.sdp; }
  async answer(sdp, full) { await this.pc.setRemoteDescription({ type: 'offer', sdp }); this.flush(); await this.pc.setLocalDescription(await this.pc.createAnswer()); if (full) await this.gather(); return this.pc.localDescription.sdp; }
  async accept(sdp) { if (this.pc.signalingState !== 'have-local-offer') return; await this.pc.setRemoteDescription({ type: 'answer', sdp }); this.flush(); }
  add(c) { if (this.pc.remoteDescription) this.pc.addIceCandidate(c).catch(() => {}); else this.ice.push(c); } flush() { const q = this.ice; this.ice = []; q.forEach((c) => this.pc.addIceCandidate(c).catch(() => {})); }
  gather(ms = 2200) { const pc = this.pc; if (pc.iceGatheringState === 'complete') return Promise.resolve(); return new Promise((ok) => { const t = setTimeout(ok, ms); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); }); }
  json(o) { if (this.c && this.c.readyState === 'open') { this.c.send(JSON.stringify(o)); return true; } return false; } bin(b) { if (this.i && this.i.readyState === 'open' && this.i.bufferedAmount < 60000) { this.i.send(b); return true; } return false; }
  end() { if (this.dead) return; this.dead = 1; try { this.pc.close(); } catch (e) { /* đã đóng */ } this.cb.end(this); }
}

export class Room {
  // on(tên, dữ liệu): 'state' (opening | waiting | linking | open | lost | left | full | nobody | failed), 'msg', 'bin', 'code'
  constructor(on, o = {}) { this.on = on; this.state = ''; this.sid = newSid(); this.peerSid = null; this.link = null; this.att = new Map(); this.sig = []; this.rtt = 0; this.closed = 0; this.o = o; this.iv = setInterval(() => this.beat(), 500); let off = 0; this.eye = () => { if (document.hidden) off = performance.now(); else if (off && performance.now() - off > 2500) { off = 0; this.wake(); } }; this.net = () => this.wake(); if (typeof document !== 'undefined') { document.addEventListener('visibilitychange', this.eye); addEventListener('online', this.net); addEventListener('pageshow', this.eye); } }
  // vừa quay lại trang, hoặc vừa có mạng lại: mở lại đường nhắn tin, khách thì gọi lại ngay
  wake() { if (this.closed || this.halt || (this.link && !this.link.dead && performance.now() - this.link.last < 1500)) return; this.sig.forEach((s) => s.wake()); if (!this.isHost) { this.t0 = performance.now(); this.lastDial = Math.min(this.lastDial || 0, performance.now() - 4200); } }
  set(s) { if (this.state !== s && !this.closed) { this.state = s; this.on('state', s); } }
  // ---------- chủ phòng ----------
  host(code = newCode(), tok = newSid()) {
    this.isHost = 1; this.tok = tok; this.code = code; this.set('opening'); this.on('code', code); this.sig.forEach((s) => s.close()); const cb = { up: () => { if (!this.link) this.set('waiting'); }, msg: (from, p, s) => this.hostMsg(from, p, s), taken: () => { if (!this.link) this.host(newCode()); }, nobody: () => {} }; this.sig = [new PeerSig(code, 1, cb, tok), ...(this.o.noTrack ? [] : [new TrackSig(code, 1, cb)])];
  }
  async hostMsg(from, p, s) {
    const key = from; if (p.k === 'ice') { const a = this.att.get(key); if (a) a.add(p.c); return; } if (p.k !== 'offer' || !p.sdp) return; const sid = p.sid; if (this.peerSid && this.peerSid !== sid && this.link && !this.link.dead) { s.send(from, { k: 'answer', full: 1, oid: p.oid, cid: p.cid }); return; } if (this.done && this.done.has(sid + p.n)) return; const old = this.att.get(key); if (old && old.off === p.sdp) return; if (old && !old.open) old.end();
    const track = from.startsWith('t:'); if (track && this.link && !this.link.dead && performance.now() - this.link.last < 1500) return; const L = this.make(sid, (c) => { if (!track) s.send(from, { k: 'ice', c, cid: p.cid }); }); L.off = p.sdp; this.att.set(key, L); if (!this.link) this.set('linking'); try { const sdp = await L.answer(p.sdp, track); s.send(from, { k: 'answer', sdp, oid: p.oid, cid: p.cid }); } catch (e) { L.end(); }
  }
  // ---------- khách ----------
  join(code, sid) { this.isHost = 0; this.code = code; if (sid) this.sid = sid; this.set('opening'); this.t0 = performance.now(); this.miss = 0; this.dial(1); }
  dial(first) {
    if (this.closed) return; this.lastDial = performance.now(); this.nd = (this.nd || 0) + 1; const mk = (track) => { const cb = { up: () => { if (!this.link && this.state !== 'nobody') this.set('linking'); }, nobody: () => { if (++this.miss >= 2 && !this.link) this.set('nobody'); }, msg: (from, p) => { if (p.full) { this.set('full'); this.stop(); return; } const L = track ? this.lt : this.lp; if (!L || L.dead) return; if (p.k === 'answer') { this.miss = -5; if (this.state === 'nobody') this.set('linking'); this.met ||= performance.now(); L.accept(p.sdp).catch(() => {}); } else if (p.k === 'ice') L.add(p.c); } }; return track ? new TrackSig(this.code, 0, cb) : new PeerSig(this.code, 0, cb); };
    if (!this.sp) { this.sp = mk(0); this.sig.push(this.sp); } if (this.lp && !this.lp.open) this.lp.end(); const L = (this.lp = this.make(null, (c) => this.sp.send(null, { k: 'ice', c }))); L.offer(0).then((sdp) => this.sp.send(null, { k: 'offer', sdp, sid: this.sid, n: this.nd })).catch(() => {});
    if (!this.o.noTrack) setTimeout(() => { if (this.closed || (this.link && !this.link.dead)) return; if (!this.st) { this.st = mk(1); this.sig.push(this.st); } if (this.lt && !this.lt.open) this.lt.end(); const T = (this.lt = this.make(null, null)); T.offer(1).then((sdp) => this.st.offer(sdp, this.sid)).catch(() => {}); }, first ? 3500 : 2000);
  }
  stop() { this.halt = 1; this.sig.forEach((s) => s.close()); this.sig = []; }
  make(sid, ice) {
    return new Link({ ice, open: (L) => { if (this.closed) { L.end(); return; } const old = this.link; this.link = L; if (sid) this.peerSid = sid; for (const [k, a] of this.att) if (a !== L) { if (!a.open) a.end(); this.att.delete(k); } if (old && old !== L) { old.quiet = 1; old.end(); } for (const x of [this.lp, this.lt]) if (x && x !== L && !x.open) x.end(); this.set('open'); this.on('link', L); }, json: (m, L) => { if (L !== this.link) return; if (m.t === 'ping') { L.json({ t: 'pong', a: m.a }); return; } if (m.t === 'pong') { const r = performance.now() - m.a; this.rtt = this.rtt ? this.rtt * 0.8 + r * 0.2 : r; return; } if (m.t === 'bye') { this.bye = 1; this.on('msg', m); L.end(); return; } this.on('msg', m); }, bin: (b, L) => { if (L === this.link) this.on('bin', b); }, end: (L) => { if (L === this.link && !L.quiet) { this.link = null; if (!this.closed) { this.set(this.bye ? 'left' : 'lost'); this.lostAt = performance.now(); if (this.bye && this.isHost) { this.bye = 0; this.peerSid = null; } } } } });
  }
  // nhịp nửa giây: đo độ trễ, phát hiện mất nối, khách tự gọi lại
  beat() {
    if (this.closed) return; const now = performance.now(), L = this.link; if (L) { L.json({ t: 'ping', a: now }); if (now - L.last > 6000) L.end(); return; } if (this.isHost || this.halt || this.bye) return; if (this.state === 'lost') { if (now - this.lastDial > 5000) this.dial(0); return; }
    if (!this.met && this.state === 'linking' && now - this.t0 > 7500) this.set('nobody');
    // chưa thấy chủ phòng thì cứ gọi lại vài phút, vì chủ phòng hay đang mở Zalo để gửi đường dẫn; đã gặp mà không nối được thì báo sau 32 giây
    if (this.met && now - this.met > 32000) { this.set('failed'); this.stop(); } else if (!this.met && now - this.t0 > 240000) { this.set('failed'); this.stop(); } else if (now - this.lastDial > (this.state === 'nobody' ? 4500 : 11000)) this.dial(0);
  }
  json(o) { return !!(this.link && this.link.json(o)); } bin(b) { return !!(this.link && this.link.bin(b)); }
  // trận đã nối thẳng rồi thì vẫn giữ máy chủ nhắn tin để nối lại khi rớt mạng
  close() { if (this.closed) return; this.json({ t: 'bye' }); this.closed = 1; clearInterval(this.iv); if (typeof document !== 'undefined') { document.removeEventListener('visibilitychange', this.eye); removeEventListener('online', this.net); removeEventListener('pageshow', this.eye); } const L = this.link; setTimeout(() => { if (L) L.end(); for (const [, a] of this.att) a.end(); for (const x of [this.lp, this.lt]) if (x) x.end(); this.sig.forEach((s) => s.close()); }, 120); }
}
