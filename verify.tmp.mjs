import { chromium } from 'playwright-core';

const BASE = 'http://localhost:4322';
const pages = ['/', '/en/', '/tools/', '/en/tools/', '/tools/profit-margin-calculator/', '/en/tools/rewards', '/blog/discount-formula-excel-google-sheets/', '/en/blog/why-20-plus-10-is-not-30-percent-off/', '/en/tools/cashback-rewards-calculator/'];
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const issues = [];
const errs = [];
for (const w of [320, 360, 375, 414, 768, 1280]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 768, hasTouch: w < 768 });
  await ctx.addInitScript(() => { try { localStorage.setItem('discount-calculator-consent-v1', JSON.stringify({ analytics: false })); } catch {} });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errs.push(`${w} ${page.url()} :: ${e.message}`));
  for (const p of pages) {
    const res = await page.goto(BASE + p, { waitUntil: 'load', timeout: 45000 }).catch(() => null);
    await page.waitForTimeout(120);
    if (res && res.status() !== 200) issues.push(`status ${res.status()} ${p}`);
    const d = await page.evaluate(() => {
      const vw = window.innerWidth;
      const docW = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const small = [];
      document.querySelectorAll('input,select').forEach((el) => {
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < 16) small.push(`${el.tagName.toLowerCase()}#${el.id}:${fs}px`);
      });
      return { overflow: docW - vw, small: [...new Set(small)] };
    });
    if (d.overflow > 0) issues.push(`overflow ${d.overflow} @${w} ${p}`);
    if (w < 768 && d.small.length) issues.push(`input<16px @${w} ${p}: ${d.small.join(',')}`);
  }
  await ctx.close();
}
// functional: currency live update + all 10 tools calculate
const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true });
await ctx.addInitScript(() => { try { localStorage.setItem('discount-calculator-consent-v1', JSON.stringify({ analytics: false })); } catch {} });
const page = await ctx.newPage();
page.on('pageerror', (e) => errs.push('func ' + e.message));
await page.goto(BASE + '/', { waitUntil: 'load' });
await page.evaluate(() => document.querySelector('[data-calculator-form]').requestSubmit());
await page.selectOption('[data-currency]', 'EUR');
const cur = await page.locator('[data-main-value]').textContent();

const kinds = ['percentage-calculator', 'vat-sales-tax-calculator', 'double-discount-calculator', 'triple-discount-calculator', 'unit-price-comparator', 'multibuy-offer-calculator', 'profit-margin-calculator', 'volume-discount-calculator', 'price-increase-recovery-calculator', 'cashback-rewards-calculator'];
const toolResults = [];
for (const k of kinds) {
  for (const prefix of ['', 'en/']) {
    await page.goto(BASE + '/' + prefix + 'tools/' + k + '/', { waitUntil: 'load' });
    await page.evaluate(() => document.querySelector('[data-tool-form]').requestSubmit());
    await page.waitForTimeout(120);
    const v = await page.locator('[data-result-main]').textContent();
    const err = await page.locator('[data-result-error]').textContent().catch(() => '');
    toolResults.push({ k, lang: prefix ? 'en' : 'es', v: v?.trim(), err: err?.trim() });
  }
}
console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
console.log('ERRORS:', errs.length ? [...new Set(errs)].join('\n') : 'none');
console.log('currency after switch:', cur);
const empty = toolResults.filter((t) => !t.v || t.v === '—' || t.err);
console.log('tool results empty/error:', JSON.stringify(empty));
console.log('sample:', JSON.stringify(toolResults.slice(0, 4)));
await browser.close();
