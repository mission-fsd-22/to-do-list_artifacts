import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { validateTaskContent, validateTaskDraft } from 'file:///C:/Workspace/to-do-list/src/task-contract.js';

const require = createRequire('C:/Workspace/to-do-list/package.json');
const { chromium } = require('playwright');
const base = 'C:/Workspace/to-do-list_artifacts/evidence/M5-P01-preview-fit';
const preview = pathToFileURL('C:/Workspace/to-do-list_artifacts/card-preview/m5-list-route-preview.html').href;
const longDelta = { format: 'quill-delta', version: 1, data: { ops: [
  { insert: 'A'.repeat(14000), attributes: { bold: true } },
  { insert: '\n', attributes: { list: 'unchecked' } },
  { insert: 'B'.repeat(14000), attributes: { italic: true } },
  { insert: '\n', attributes: { list: 'checked' } },
  { insert: 'C'.repeat(1997) + '\n' },
] } };
validateTaskContent(longDelta);
const title = 'Long valid task title '.repeat(12).slice(0, 255);
const fixtures = [
  { title, excerpt: longDelta.data.ops.map(op => op.insert).join(''), priority: 'medium', status: 'overdue', dates: ['28 Dec', '29 Dec'], startDate: '2026-12-28', dueDate: '2026-12-29' },
  { title: 'Due today', excerpt: 'Formatted text and checklist content', priority: 'medium', status: 'todo', dates: ['30 Dec', '30 Dec'], startDate: '2026-12-30', dueDate: '2026-12-30' },
  { title: 'Completed task', excerpt: 'Short detail', priority: 'low', status: 'done', dates: ['—', '—'], startDate: null, dueDate: null },
  { title: 'High priority task', excerpt: 'Short detail', priority: 'high', status: 'todo', dates: ['30 Dec', '30 Dec'], startDate: '2026-12-30', dueDate: '2026-12-30' },
  { title: 'No dates', excerpt: 'Short detail', priority: 'medium', status: 'todo', dates: ['—', '—'], startDate: null, dueDate: null },
  { title: 'Future modified time', excerpt: 'Short detail', priority: 'low', status: 'todo', dates: ['02 Jan', '—'], startDate: '2027-01-02', dueDate: null },
];
for (const item of fixtures) validateTaskDraft({ title: item.title, priority: item.priority.toUpperCase(), status: item.status === 'done' ? 'DONE' : 'TODO', startDate: item.startDate, dueDate: item.dueDate, content: item === fixtures[0] ? longDelta : { format: 'quill-delta', version: 1, data: { ops: [{ insert: item.excerpt + '\n' }] } } });
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  for (const theme of ['light', 'dark']) for (const width of [320, 390, 700, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    await page.goto(preview);
    await page.evaluate(({ theme, fixtures }) => {
      document.body.classList.toggle('dark', theme === 'dark');
      document.querySelectorAll('.card').forEach((card, index) => {
        const item = fixtures[index];
        card.className = `card ${item.priority}${item.status === 'done' ? ' done' : ''}`;
        card.querySelector('h2').textContent = item.title;
        card.querySelector('.excerpt').textContent = item.excerpt;
        card.querySelector('.labels').innerHTML = `${item.status === 'overdue' ? '<span class="label overdue">Overdue</span>' : ''}<span class="label">${item.status === 'done' ? 'Done' : 'To Do'}</span><span class="priority">${item.priority.toUpperCase()}</span>`;
        const [start, due] = card.querySelectorAll('.dates > :not(.arrow)');
        start.textContent = item.dates[0]; due.textContent = item.dates[1];
      });
      document.querySelectorAll('.card .select').forEach(input => { input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); });
    }, { theme, fixtures });
    const metrics = await page.evaluate(() => {
      const rect = el => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; };
      const rgba = value => { const m = value.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] ?? 1]; };
      const blend = (fg, bg) => fg.slice(0, 3).map((c, i) => c * fg[3] + bg[i] * (1 - fg[3]));
      const lum = rgb => { const c = rgb.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126*c[0] + .7152*c[1] + .0722*c[2]; };
      const contrast = (fg, bg) => { const a = lum(fg), b = lum(bg); return +((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2); };
      const cards = [...document.querySelectorAll('.card')].map(card => {
        const top = card.querySelector('.card-top'), check = card.querySelector('.select'), labels = card.querySelector('.labels'), dates = card.querySelector('.dates'), title = card.querySelector('h2'), excerpt = card.querySelector('.excerpt'), footer = card.querySelector('.modified');
        const bg = rgba(getComputedStyle(card).backgroundColor).slice(0,3);
        const text = rgba(getComputedStyle(card).color).slice(0,3);
        const badge = card.querySelector('.priority');
        const badgeBg = blend(rgba(getComputedStyle(badge).backgroundColor), bg);
        const overdue = card.querySelector('.overdue');
        const overdueContrast = overdue ? contrast(rgba(getComputedStyle(overdue).color).slice(0,3), rgba(getComputedStyle(overdue).backgroundColor).slice(0,3)) : null;
        return { className: card.className, card: rect(card), badgeFontPx: parseFloat(getComputedStyle(badge).fontSize), labelFontPx: parseFloat(getComputedStyle(card.querySelector('.label')).fontSize), contrast: { cardText: contrast(text,bg), priority: contrast(rgba(getComputedStyle(badge).color).slice(0,3),badgeBg), overdue: overdueContrast }, overlap: { checkboxBadges: rect(check).right > rect(labels).x, badgesOverflow: labels.scrollWidth > labels.clientWidth, topDate: rect(top).bottom > rect(dates).y, datesTitle: rect(dates).bottom > rect(title).y, titleExcerpt: rect(title).bottom > rect(excerpt).y, excerptFooter: rect(excerpt).bottom > rect(footer).y }, clipped: { title: title.scrollHeight > title.clientHeight, excerpt: excerpt.scrollHeight > excerpt.clientHeight }, regions: { top: rect(top), labels: rect(labels), dates: rect(dates), title: rect(title), excerpt: rect(excerpt), footer: rect(footer) } };
      });
      const newButton = document.querySelector('.page-head .new');
      return { pageOverflowPx: Math.max(0, document.documentElement.scrollWidth - innerWidth), columns: getComputedStyle(document.querySelector('.grid')).gridTemplateColumns.split(' ').length, cards, bulkBar: rect(document.querySelector('.bulk-tools')), bulkOverflow: document.querySelector('.bulk-tools').scrollWidth > document.querySelector('.bulk-tools').clientWidth, newContrast: contrast(rgba(getComputedStyle(newButton).color).slice(0,3), rgba(getComputedStyle(newButton).backgroundColor).slice(0,3)) };
    });
    if ([320,390].includes(width)) await page.screenshot({ path: `${base}/valid-${width}-${theme}.png`, fullPage: true });
    const fontFit = {};
    if (width === 390) for (const size of [10, 11]) {
      await page.addStyleTag({ content: `.card .label, .card .priority { font-size: ${size}px !important; }` });
      fontFit[size] = await page.evaluate(() => { const card = document.querySelector('.card'); const labels = card.querySelector('.labels'); const check = card.querySelector('.select'); return { checkboxWidth: check.getBoundingClientRect().width, labelsWidth: labels.getBoundingClientRect().width, checkboxBadgesOverlap: check.getBoundingClientRect().right > labels.getBoundingClientRect().left, labelsOverflow: labels.scrollWidth > labels.clientWidth, pageOverflowPx: Math.max(0, document.documentElement.scrollWidth - innerWidth) }; });
      if (size === 11) await page.screenshot({ path: `${base}/valid-390-${theme}-11px.png`, fullPage: true });
    }
    if (width === 390) {
      await page.addStyleTag({ content: '.card .select { flex-shrink: 0; } .card .labels { gap: 1px; } .card .label { padding: 2px; } .card .priority { padding: 3px 2px; }' });
      fontFit['11-tight'] = await page.evaluate(() => { const card = document.querySelector('.card'); const labels = card.querySelector('.labels'); const check = card.querySelector('.select'); const children = [...labels.children]; const left = card.getBoundingClientRect().left + parseFloat(getComputedStyle(card).paddingLeft); const right = card.getBoundingClientRect().right - parseFloat(getComputedStyle(card).paddingRight); return { checkboxWidth: check.getBoundingClientRect().width, checkboxInside: check.getBoundingClientRect().left >= left, lastBadgeInside: children.at(-1).getBoundingClientRect().right <= right, firstBadgeAfterCheckbox: children[0].getBoundingClientRect().left >= check.getBoundingClientRect().right, labelsOverflow: labels.scrollWidth > labels.clientWidth, pageOverflowPx: Math.max(0, document.documentElement.scrollWidth - innerWidth) }; });
      await page.screenshot({ path: `${base}/valid-390-${theme}-11px-tight.png`, fullPage: true });
      await page.addStyleTag({ content: '.card .label, .card .priority { font-size: 10px !important; }' });
      fontFit['10-tight'] = await page.evaluate(() => { const card = document.querySelector('.card'); const labels = card.querySelector('.labels'); const check = card.querySelector('.select'); const children = [...labels.children]; const left = card.getBoundingClientRect().left + parseFloat(getComputedStyle(card).paddingLeft); const right = card.getBoundingClientRect().right - parseFloat(getComputedStyle(card).paddingRight); return { checkboxWidth: check.getBoundingClientRect().width, checkboxInside: check.getBoundingClientRect().left >= left, lastBadgeInside: children.at(-1).getBoundingClientRect().right <= right, firstBadgeAfterCheckbox: children[0].getBoundingClientRect().left >= check.getBoundingClientRect().right, labelsOverflow: labels.scrollWidth > labels.clientWidth, pageOverflowPx: Math.max(0, document.documentElement.scrollWidth - innerWidth) }; });
      await page.screenshot({ path: `${base}/valid-390-${theme}-10px-tight.png`, fullPage: true });
    }
    results.push({ theme, width, ...metrics, fontFit });
    await page.close();
  }
  await writeFile(`${base}/valid-content-results.json`, JSON.stringify({ fixture: { titleCodePoints: [...title].length, deltaCodePoints: longDelta.data.ops.reduce((n,op) => n + [...op.insert].length,0), deltaOps: longDelta.data.ops.length, valid: true }, results }, null, 2));
} finally { await browser.close(); }
