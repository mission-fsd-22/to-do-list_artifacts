import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire('C:/Workspace/to-do-list/package.json');
const { chromium } = require('playwright');
const base = 'C:/Workspace/to-do-list_artifacts';
const preview = pathToFileURL(`${base}/card-preview/m5-confirmation-preview.html`).href;
const browser = await chromium.launch({ headless: true });
try {
  for (const type of ['delete', 'dirty']) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
      await page.goto(`${preview}?type=${type}&theme=${theme}`);
      await page.locator('iframe').contentFrame().locator('main').waitFor();
      const metrics = await page.evaluate(() => ({
        pageOverflow: document.documentElement.scrollWidth - innerWidth,
        modal: (() => { const r = document.querySelector('.modal').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })(),
        actionsFit: [...document.querySelectorAll('.actions button')].every((button) => {
          const buttonBox = button.getBoundingClientRect();
          const modalBox = document.querySelector('.modal').getBoundingClientRect();
          return buttonBox.left >= modalBox.left && buttonBox.right <= modalBox.right;
        }),
      }));
      if (metrics.pageOverflow > 0 || !metrics.actionsFit) throw new Error(`${type}/${theme}: ${JSON.stringify(metrics)}`);
      await page.screenshot({ path: `${base}/evidence/M5-P01-preview-fit/modal-${type}-390-${theme}.png` });
      console.log(`${type}/${theme}: ${JSON.stringify(metrics)}`);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
