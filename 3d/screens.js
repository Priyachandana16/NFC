// What the phone shows after a tap. Drawn once per screen on a canvas, blue and white only.
// Example content: placeholders, never real people, ratings or prices.
import { canvas, logo } from './intro.js';

export const SW = 640, SH = 1360;
const NAVY = '#071b4d', B = '#1262e8', SOFT = '#eef4fc', LINE = '#d5e2f5', MUTE = '#64719a', SKY = '#5b9bff';
let head = 'sans-serif', body = 'sans-serif';
export const setFonts = (h, b) => { head = h; body = b; };

const rr = (g, x, y, w, h, r, fill) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); };
const txt = (g, s, x, y, size, color = NAVY, align = 'left', f = body, w = 500) => { g.font = `${w} ${size}px ${f}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
const grad = (g, x, y, w, h, a, b) => { const l = g.createLinearGradient(x, y, x + w, y + h); l.addColorStop(0, a); l.addColorStop(1, b); return l; };
const icon = (g, d, x, y, size, color, lw = 1.75) => { // 24px line icons
  const k = size / 24; g.save(); g.translate(x - size / 2, y - size / 2); g.scale(k, k); g.strokeStyle = color; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(d)); g.restore();
};
const I = {
  user: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4.5 20.500a7.500 7.500 0 0 1 15 0',
  phone: 'M8.6 4H5.5A1.500 1.500 0 0 0 4 5.600C4.500 13.300 10.700 19.500 18.400 20A1.500 1.500 0 0 0 20 18.500v-3.100l-4.500-1.700-1.800 2.200a13 13 0 0 1-5.600-5.600l2.200-1.800z',
  chat: 'M20.500 11.500a8.500 8.500 0 0 1-12.600 7.400L3.500 20.500l1.600-4.300a8.500 8.500 0 1 1 15.400-4.700z',
  mail: 'M5.500 5h13A2.500 2.500 0 0 1 21 7.500v9a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500v-9A2.500 2.500 0 0 1 5.500 5zM3.500 7.500l8.500 6 8.500-6',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18',
  link: 'M10 14a4.500 4.500 0 0 0 6.400 0l3-3a4.500 4.500 0 0 0-6.400-6.400l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1',
  send: 'M4 12l16-8-5 16-3.500-6.500z',
};
const star = (g, x, y, r, fill) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .46 : r; g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = r * .22; g.strokeStyle = g.fillStyle = fill; g.fill(); g.stroke(); };
const button = (g, s, y = 1170) => { rr(g, 44, y, 552, 104, 52, B); txt(g, s, 320, y + 65, 34, '#fff', 'center'); };
// soft abstract picture, stands in for a photo
const art = (g, x, y, w, h, r, n) => {
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.clip();
  const c = [['#0d49c9', '#5b9bff'], ['#a9c9ff', '#e6f0ff'], ['#071b4d', '#1262e8'], ['#5b9bff', '#cfe1ff'], ['#1262e8', '#0a2f8f'], ['#dbe9ff', '#8db8ff']][n % 6];
  g.fillStyle = grad(g, x, y, w, h, c[0], c[1]); g.fillRect(x, y, w, h);
  g.globalAlpha = .28; g.fillStyle = '#fff'; g.beginPath(); g.arc(x + w * (n % 2 ? .22 : .8), y + h * .24, Math.min(w, h) * .3, 0, 7); g.fill();
  g.globalAlpha = .2; g.fillStyle = n % 2 ? '#1262e8' : '#fff'; g.beginPath(); g.moveTo(x, y + h); g.bezierCurveTo(x + w * .3, y + h * .45, x + w * .6, y + h * 1.05, x + w, y + h * .55); g.lineTo(x + w, y + h); g.fill();
  g.restore();
};

const draw = {
  contact(g) {
    g.fillStyle = grad(g, 0, 0, 640, 560, '#2b7bff', '#0a45cc'); g.fillRect(0, 0, 640, 520);
    g.fillStyle = '#fff'; g.beginPath(); g.arc(320, 270, 92, 0, 7); g.fill(); icon(g, I.user, 320, 266, 100, B, 1.6);
    txt(g, 'Your name', 320, 428, 50, '#fff', 'center', head); txt(g, 'Founder, Your brand', 320, 474, 27, 'rgba(255,255,255,.82)', 'center');
    [I.phone, I.chat, I.mail, I.globe].forEach((d, i) => { rr(g, 44 + i * 142, 566, 126, 126, 38, SOFT); icon(g, d, 107 + i * 142, 629, 48, B); });
    [['Mobile', '+91 00000 00000'], ['Email', 'you@yourbrand.in'], ['Website', 'yourbrand.in']].forEach(([a, b], i) => { const y = 780 + i * 122; txt(g, a, 48, y, 25, MUTE); txt(g, b, 48, y + 42, 34); g.fillStyle = LINE; g.fillRect(48, y + 68, 544, 2); });
    button(g, 'Save contact');
  },
  portfolio(g) {
    txt(g, 'Selected work', 44, 196, 54, NAVY, 'left', head); txt(g, 'Your name, designer', 46, 242, 28, MUTE);
    art(g, 44, 288, 552, 372, 36, 0); txt(g, 'Brand identity', 78, 618, 34, '#fff');
    art(g, 44, 682, 265, 300, 36, 2); art(g, 331, 682, 265, 300, 36, 1); art(g, 44, 1004, 265, 130, 32, 3); art(g, 331, 1004, 265, 130, 32, 4);
    button(g, 'See all projects');
  },
  whatsapp(g) {
    g.fillStyle = SOFT; g.fillRect(0, 0, 640, SH); g.fillStyle = '#fff'; g.fillRect(0, 0, 640, 236);
    g.fillStyle = B; g.beginPath(); g.arc(90, 168, 44, 0, 7); g.fill(); logo(g, 90, 168, 56, '#fff');
    txt(g, 'Your business', 156, 163, 34); txt(g, 'Usually replies fast', 156, 200, 25, MUTE);
    rr(g, 172, 300, 424, 150, 34, B); txt(g, 'Hi! I just tapped', 206, 364, 33, '#fff'); txt(g, 'your card.', 206, 408, 33, '#fff');
    rr(g, 44, 480, 420, 150, 34, '#fff'); txt(g, 'Welcome! How can', 78, 544, 33); txt(g, 'we help you today?', 78, 588, 33);
    rr(g, 212, 660, 384, 106, 34, B); txt(g, 'Your price list?', 246, 724, 33, '#fff');
    rr(g, 44, 796, 340, 250, 34, '#fff'); art(g, 60, 812, 308, 160, 24, 0); txt(g, 'Sent just now', 78, 1020, 28, MUTE);
    rr(g, 44, 1176, 440, 96, 48, '#fff'); txt(g, 'Message', 84, 1236, 31, MUTE); g.fillStyle = B; g.beginPath(); g.arc(548, 1224, 48, 0, 7); g.fill(); icon(g, I.send, 545, 1225, 44, '#fff');
  },
  instagram(g) {
    txt(g, '@yourpage', 44, 176, 40, NAVY, 'left', head);
    g.strokeStyle = grad(g, 44, 220, 170, 170, SKY, '#0a45cc'); g.lineWidth = 9; g.beginPath(); g.arc(130, 306, 82, 0, 7); g.stroke(); g.fillStyle = B; g.beginPath(); g.arc(130, 306, 68, 0, 7); g.fill(); logo(g, 130, 306, 86, '#fff');
    txt(g, 'Your brand', 252, 292, 36); txt(g, 'What you make, in one line', 252, 334, 26, MUTE);
    rr(g, 44, 430, 552, 88, 44, B); txt(g, 'Follow', 320, 486, 32, '#fff', 'center');
    for (let i = 0; i < 12; i++) art(g, 8 + (i % 3) * 210, 556 + Math.floor(i / 3) * 210, 204, 204, 14, [0, 1, 2, 3, 4, 5, 5, 0, 3, 1, 2, 4][i]);
  },
  reviews(g) {
    art(g, 0, 0, 640, 470, 0, 4); g.fillStyle = '#fff'; g.beginPath(); g.arc(320, 470, 96, 0, 7); g.fill(); g.fillStyle = B; g.beginPath(); g.arc(320, 470, 82, 0, 7); g.fill(); logo(g, 320, 470, 104, '#fff');
    txt(g, 'Your business', 320, 648, 48, NAVY, 'center', head); txt(g, 'How was your visit?', 320, 700, 31, MUTE, 'center');
    for (let i = 0; i < 5; i++) star(g, 100 + i * 110, 812, 40, B);
    rr(g, 44, 910, 552, 214, 34, SOFT); txt(g, 'Tell others about it', 80, 976, 31, MUTE);
    button(g, 'Post review');
  },
  menu(g) {
    txt(g, 'Menu', 44, 204, 66, NAVY, 'left', head);
    ['Coffee', 'Food', 'Sweet'].forEach((s, i) => { rr(g, 44 + i * 170, 244, 154, 70, 35, i ? SOFT : B); txt(g, s, 121 + i * 170, 290, 28, i ? NAVY : '#fff', 'center'); });
    [['Filter coffee', 'Strong, with foam'], ['Masala chai', 'Ginger and cardamom'], ['Cold brew', 'Slow, for 16 hours'], ['Hot chocolate', 'Dark and creamy'], ['Lemon tea', 'Light and fresh']].forEach(([a, b], i) => { const y = 356 + i * 160; art(g, 44, y, 132, 132, 32, i); txt(g, a, 208, y + 60, 37); txt(g, b, 208, y + 102, 27, MUTE); });
    button(g, 'Order at the table');
  },
  playlist(g) {
    g.fillStyle = grad(g, 0, 0, 200, SH, '#1c69f0', '#071b4d'); g.fillRect(0, 0, 640, SH);
    art(g, 70, 190, 500, 500, 48, 3); g.save(); g.globalAlpha = .95; logo(g, 320, 440, 250, '#fff'); g.restore();
    txt(g, 'Morning playlist', 70, 790, 52, '#fff', 'left', head); txt(g, 'Your favourite songs', 72, 838, 30, 'rgba(255,255,255,.75)');
    rr(g, 70, 906, 500, 10, 5, 'rgba(255,255,255,.28)'); rr(g, 70, 906, 190, 10, 5, '#fff'); g.fillStyle = '#fff'; g.beginPath(); g.arc(260, 911, 15, 0, 7); g.fill();
    g.beginPath(); g.arc(320, 1080, 80, 0, 7); g.fill(); g.fillStyle = B; g.fillRect(294, 1046, 18, 68); g.fillRect(328, 1046, 18, 68);
    g.fillStyle = '#fff'; [[176, -1], [464, 1]].forEach(([x, s]) => { [0, 30].forEach(o => { g.beginPath(); g.moveTo(x + s * (o - 28), 1052); g.lineTo(x + s * (o + 2), 1080); g.lineTo(x + s * (o - 28), 1108); g.fill(); }); });
  },
  link(g) {
    rr(g, 44, 128, 552, 76, 38, SOFT); txt(g, 'yourwebsite.com', 320, 177, 29, MUTE, 'center');
    art(g, 44, 240, 552, 420, 40, 0); icon(g, I.link, 320, 450, 170, '#fff', 1.6);
    txt(g, 'Any link', 44, 760, 62, NAVY, 'left', head); txt(g, 'A form, a map, a video, a shop.', 46, 814, 32, MUTE); txt(g, 'If it has a link, one tap opens it.', 46, 860, 32, MUTE);
    ['Form', 'Map', 'Video', 'Shop'].forEach((s, i) => { rr(g, 44 + i * 140, 930, 126, 126, 36, SOFT); txt(g, s, 107 + i * 140, 1003, 28, NAVY, 'center'); });
    button(g, 'Open');
  },
};
export const ids = Object.keys(draw);
export function screen(id) {
  const [c, g] = canvas(SW, SH); g.fillStyle = '#fff'; g.fillRect(0, 0, SW, SH); draw[id](g);
  // status bar
  const light = ['contact', 'reviews', 'playlist'].includes(id) ? '#fff' : NAVY;
  txt(g, '7:00', 92, 72, 29, light, 'center'); rr(g, 218, 28, 204, 58, 29, '#030711');
  g.strokeStyle = light; g.lineWidth = 3; g.beginPath(); g.roundRect(530, 48, 46, 24, 7); g.stroke(); rr(g, 535, 53, 28, 14, 3, light);
  rr(g, 215, 1330, 210, 9, 5, light === '#fff' && id === 'playlist' ? '#fff' : NAVY);
  return c;
}
