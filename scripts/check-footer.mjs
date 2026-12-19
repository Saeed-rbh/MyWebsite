import assert from 'node:assert/strict';
import test from 'node:test';
import { applyControlContrast, contrastRatio } from '../src/components/Footer/footerContrast.js';

test('footer labels and the active link stay readable across light and dark backgrounds', () => {
  for (const theme of ['dark', 'cfe', 'profile']) {
    const colors = new Map();
    const control = { dataset: {}, style: { setProperty: (key, value) => colors.set(key, value) } };
    for (let step = 0; step <= 510; step++) {
      const shade = Math.abs(step - 255);
      const background = [shade, shade, shade];
      applyControlContrast(control, [background], theme, step <= 255 ? 'light' : 'dark');
      for (const key of ['--footer-text', '--footer-active-text']) {
        const rgb = colors.get(key).match(/\d+/g).map(Number);
        assert(contrastRatio(rgb, background) >= 4.5, [theme, key, shade, rgb].join(' '));
      }
    }
  }
});
