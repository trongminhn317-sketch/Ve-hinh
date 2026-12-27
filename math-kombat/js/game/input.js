// Bàn phím và tay cầm → một số nguyên chứa các bit nút bấm. Nút chạm trên điện thoại nằm ở touch.js.
import { B } from '../core/const.js';

export const ACT = [
  ['L', 'Sang trái', B.L], ['R', 'Sang phải', B.R], ['U', 'Nhảy', B.U], ['D', 'Phím xuống', B.D], ['W', 'Đòn nhẹ W', B.W], ['E', 'Đòn mạnh E', B.E],
  ['S1', 'Chiêu 1', B.S1W], ['S2', 'Chiêu 2', B.S2W], ['S3', 'Chiêu 3', B.S3W], ['MOD', 'Giữ kèm chiêu: bản E', 0], ['S1E', 'Chiêu 1 bản E', B.S1E], ['S2E', 'Chiêu 2 bản E', B.S2E], ['S3E', 'Chiêu 3 bản E', B.S3E],
  ['ULT', 'Chiêu cuối, Bung ra', B.ULT], ['DASH', 'Lướt', B.DASH],
];
export const DEF_KEYS = {
  solo: { L: 'ArrowLeft', R: 'ArrowRight', U: 'ArrowUp', D: 'ArrowDown', W: 'KeyW', E: 'KeyE', S1: 'KeyA', S2: 'KeyS', S3: 'KeyD', MOD: 'ShiftLeft', S1E: 'KeyZ', S2E: 'KeyX', S3E: 'KeyC', ULT: 'KeyR', DASH: 'Space' },
  p1: { L: 'KeyA', R: 'KeyD', U: 'KeyW', D: 'KeyS', W: 'KeyF', E: 'KeyG', S1: 'KeyR', S2: 'KeyT', S3: 'KeyY', MOD: 'KeyB', S1E: '', S2E: '', S3E: '', ULT: 'KeyV', DASH: 'KeyH' },
  p2: { L: 'ArrowLeft', R: 'ArrowRight', U: 'ArrowUp', D: 'ArrowDown', W: 'KeyK', E: 'KeyL', S1: 'KeyI', S2: 'KeyO', S3: 'KeyP', MOD: 'Period', S1E: '', S2E: '', S3E: '', ULT: 'Slash', DASH: 'Semicolon' },
};
const NAMES = { ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: 'Cách', ShiftLeft: 'Shift', ShiftRight: 'Shift phải', ControlLeft: 'Ctrl', ControlRight: 'Ctrl phải', AltLeft: 'Alt', AltRight: 'Alt phải', Enter: 'Enter', Tab: 'Tab', CapsLock: 'Caps', Backspace: '⌫', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backslash: '\\', BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`' };
export const keyName = (c) => (!c ? '…' : NAMES[c] || c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Num '));

export class Input {
  constructor(set) {
    this.set = set; this.held = new Set(); this.tap = new Set(); this.gap = new Set(); this.was = new Set(); this.on = 0; this.listen = null; this.padHeld = {};
    addEventListener('keydown', (e) => {
      if (this.listen) { e.preventDefault(); e.stopPropagation(); const f = this.listen; this.listen = null; f(e.code); return; }
      if (!this.on || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.ctrlKey && e.code === 'KeyR') return; if (this.used(e.code)) e.preventDefault(); if (e.repeat) return;
      // nhả ra rồi bấm lại ngay trong một khung hình: chen một khung trống để luật đấu thấy đủ hai lần bấm
      if (this.was.has(e.code) && !this.held.has(e.code)) this.gap.add(e.code); this.held.add(e.code); this.tap.add(e.code);
    }, true);
    addEventListener('keyup', (e) => { this.held.delete(e.code); if (this.on && this.used(e.code)) e.preventDefault(); }, true);
    addEventListener('blur', () => this.clear()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.clear(); });
  }
  clear() { this.held.clear(); this.tap.clear(); this.gap.clear(); this.was.clear(); }
  used(c) { for (const k of this.layouts || ['solo']) { const m = this.set.keys[k]; for (const a in m) if (m[a] === c) return true; } return false; }
  key(c) { return !!c && !this.gap.has(c) && (this.held.has(c) || this.tap.has(c)); }
  keys(lay) { const m = this.set.keys[lay]; let v = 0; const mod = this.key(m.MOD); for (const [a, , bit] of ACT) if (bit && this.key(m[a])) v |= mod && (a === 'S1' || a === 'S2' || a === 'S3') ? bit << 1 : bit; return v; }
  // sau khi mọi người chơi đã đọc nút trong khung này
  next() { this.was = new Set([...this.held, ...this.tap].filter((c) => !this.gap.has(c))); this.tap.clear(); if (this.gap.size) { for (const c of this.gap) this.tap.add(c); this.gap.clear(); } }

  // ---------- tay cầm ----------
  pads() { try { return [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter((p) => p && p.connected && p.buttons.length >= 8); } catch (e) { return []; } }
  pad(n) {
    const p = this.pads()[n]; if (!p) return 0; const b = (i) => p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.4), x = p.axes[0] || 0, y = p.axes[1] || 0; let v = 0;
    if (x < -0.45 || b(14)) v |= B.L; if (x > 0.45 || b(15)) v |= B.R; if (y < -0.55 || b(12)) v |= B.U; if (y > 0.55 || b(13)) v |= B.D;
    const mod = b(7); if (b(2)) v |= B.W; if (b(3)) v |= B.E; if (b(0)) v |= mod ? B.S1E : B.S1W; if (b(1)) v |= mod ? B.S2E : B.S2W; if (b(5)) v |= mod ? B.S3E : B.S3W; if (b(6)) v |= B.ULT; if (b(4)) v |= B.DASH; return v;
  }
  padStart() { let r = false; this.pads().forEach((p, i) => { const on = p.buttons[9] && p.buttons[9].pressed; if (on && !this.padHeld[i]) r = true; this.padHeld[i] = on; }); return r; }
  buzz(n, k, ms) { const p = this.pads()[n]; if (p && p.vibrationActuator && p.vibrationActuator.playEffect) p.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: k, weakMagnitude: k * 0.6 }).catch(() => {}); }
}
