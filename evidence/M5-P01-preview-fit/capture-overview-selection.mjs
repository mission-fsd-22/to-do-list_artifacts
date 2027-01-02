import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire('C:/Workspace/to-do-list/package.json');
const { chromium } = require('playwright');
const base = 'C:/Workspace/to-do-list_artifacts';
const preview = pathToFileURL(`${base}/card-preview/m5-list-route-preview.html`).href;
const original = pathToFileURL(`${base}/evidence/M5-P01-preview-fit/m5-list-route-pre-correction.html`).href;
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [320, 700, 701, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    await page.goto(preview);
    const visible = await page.locator('#overview-toggle').isVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (visible !== (width <= 700) || overflow > 0) throw new Error(`${width}: toggle=${visible}, overflow=${overflow}`);
    console.log(`${width}: toggle=${visible}, overflow=${overflow}`);
    await page.close();
  }
  for (const theme of ['light', 'dark']) {
    const before = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    await before.goto(original);
    const previousPositions = await before.evaluate(() => ({ filtersTop: document.querySelector('.filter-cards').getBoundingClientRect().top, gridTop: document.querySelector('.grid').getBoundingClientRect().top }));
    await before.close();
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    await page.goto(preview);
    if (theme === 'dark') await page.evaluate(() => document.body.classList.add('dark'));
    const toggle = page.locator('#overview-toggle');
    if (!(await toggle.isVisible())) throw new Error(`Missing mobile toggle in ${theme}`);
    if ((await toggle.getAttribute('aria-label')) !== 'Collapse task overview') throw new Error(`Wrong expanded label in ${theme}`);
    const positions = await page.evaluate(() => ({ filtersTop: document.querySelector('.filter-cards').getBoundingClientRect().top, gridTop: document.querySelector('.grid').getBoundingClientRect().top, toggleBottom: document.querySelector('#overview-toggle').getBoundingClientRect().bottom }));
    if (positions.toggleBottom > positions.filtersTop || positions.filtersTop !== previousPositions.filtersTop || positions.gridTop !== previousPositions.gridTop) throw new Error(`${theme}: layout drift ${JSON.stringify({ previousPositions, positions })}`);
    await toggle.click();
    if (await page.locator('#stats').isVisible()) throw new Error(`Overview did not collapse in ${theme}`);
    if ((await toggle.getAttribute('aria-label')) !== 'Expand task overview') throw new Error(`Wrong collapsed label in ${theme}`);
    await page.screenshot({ path: `${base}/evidence/M5-P01-preview-fit/overview-collapsed-390-${theme}.png`, fullPage: true });
    await toggle.click();
    if (!(await page.locator('#stats').isVisible())) throw new Error(`Overview did not expand in ${theme}`);
    await page.screenshot({ path: `${base}/evidence/M5-P01-preview-fit/overview-expanded-390-${theme}.png`, fullPage: true });
    await page.locator('#select-page').click();
    const result = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('.card')];
      const first = cards[0];
      const checkbox = first.querySelector('.select');
      const badges = first.querySelector('.labels');
      return {
        pageOverflow: document.documentElement.scrollWidth - innerWidth,
        allChecked: cards.every(card => card.querySelector('.select').checked),
        cardBorderWidth: getComputedStyle(first).borderTopWidth,
        cardOutlineStyle: getComputedStyle(first).outlineStyle,
        badgeFontPx: parseFloat(getComputedStyle(first.querySelector('.label')).fontSize),
        checkboxWidth: checkbox.getBoundingClientRect().width,
        badgeAfterCheckbox: badges.getBoundingClientRect().left >= checkbox.getBoundingClientRect().right,
      };
    });
    if (result.pageOverflow > 0 || !result.allChecked || result.cardBorderWidth !== '0px' || result.cardOutlineStyle !== 'none' || result.badgeFontPx !== 10 || result.checkboxWidth !== 16 || !result.badgeAfterCheckbox) throw new Error(`${theme}: ${JSON.stringify(result)}`);
    await page.screenshot({ path: `${base}/evidence/M5-P01-preview-fit/selected-no-outline-390-${theme}.png`, fullPage: true });
    console.log(`${theme}: ${JSON.stringify({ ...result, previousPositions, positions })}`);
    await page.close();
  }
} finally {
  await browser.close();
}
