// Phòng chơi với bạn bè.
import { h, btn } from './dom.js';
export function online(app) { return { el: h('section', null, h('header.top', null, btn('‹', () => app.back(), 'round', { 'data-snd': 'back' }), h('h2', null, 'Chơi với bạn bè'))) }; }
