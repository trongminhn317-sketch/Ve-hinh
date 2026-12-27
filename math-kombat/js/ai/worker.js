// Máy đấu chạy ở luồng riêng để lúc nó tính, hình trên màn hình không bị khựng.
import { Bot } from './bot.js';
import { newState, unpackState } from '../core/state.js';
let bot = null, g = newState();
self.onmessage = (e) => {
  const m = e.data;
  if (m.t === 'new') { bot = new Bot(m.i, m.level, m.seed, m.over || null); g = newState(); return; }
  if (!bot) return; unpackState(g, m.a); const v = bot.input(g); self.postMessage(v);
};
self.postMessage(-1); // đã sẵn sàng
