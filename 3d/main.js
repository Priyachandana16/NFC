import { create } from './intro.js';
import { createTap } from './tap.js';

// The opening
const el = document.getElementById('intro');
if (el) try { window.NFCIntro = create(el); } catch (e) { el.classList.add('no3d'); console.error(e); }

// The card and phone further down the page. React starts it when it is close to the screen.
window.NFCTap = createTap;
dispatchEvent(new Event('nfc3d:ready'));
