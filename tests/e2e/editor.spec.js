import { test, expect } from '@playwright/test';
import {
  installPdfLib, blockServiceWorker, makeFixture, openPdf, exportedText,
  pickTool, dragOnPage, sheet, waitForToast,
} from './helpers.js';

test.beforeEach(async ({ page }) => {
  await blockServiceWorker(page);
  await page.goto('/index.html');
  await installPdfLib(page);
});

test('adding text is written into the saved PDF', async ({ page }) => {
  const bytes = await makeFixture(page);
  await openPdf(page, bytes);

  // Add text: the Text tool makes a tap open the editor, and Done commits it.
  await pickTool(page, 'text');
  const pageBox = await page.locator('#viewer .page').first().boundingBox();
  await page.mouse.click(pageBox.x + pageBox.width / 2, pageBox.y + 160);

  const s = sheet(page);
  await expect(s.title).toHaveText('Add text');
  await s.body.locator('textarea').fill('Stamped by the e2e test');
  await s.button('Done').click();

  // One annotation, of type text, holding the typed string.
  await page.waitForFunction(() => window.__pdfEditor.S.pages[0].annots.length === 1);
  const annot = await page.evaluate(() => window.__pdfEditor.S.pages[0].annots[0]);
  expect(annot.type).toBe('text');
  expect(annot.text).toBe('Stamped by the e2e test');

  // The real export must contain the new text next to the original text.
  const out = await exportedText(page);
  expect(out.count).toBe(1);
  const text = out.pages[0];
  expect(text).toContain('Stamped by the e2e test');
  expect(text).toContain('Public note here');
});

test('saving downloads a PDF the browser can read back', async ({ page }) => {
  const bytes = await makeFixture(page);
  await openPdf(page, bytes);

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#btnSave').click();
  await sheet(page).button('Download').click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toMatch(/\.pdf$/);
  const file = await download.path();
  const { readFileSync } = await import('node:fs');
  const head = readFileSync(file).subarray(0, 5).toString('latin1');
  expect(head).toBe('%PDF-');
  await waitForToast(page, 'Saved');
});

test('redacted text is not in the exported PDF and Extract text withholds it', async ({ page }) => {
  const bytes = await makeFixture(page, ['Confidential account 1234', 'Public note here']);
  await openPdf(page, bytes);

  // Redact the first line.
  await pickTool(page, 'redact');
  await dragOnPage(page, { x: 40, y: 40 }, { x: 420, y: 95 });
  await page.waitForFunction(() => window.__pdfEditor.S.pages[0].annots.some((a) => a.type === 'redact'));

  // Saving flattens a redacted page into an image, so the secret cannot be
  // recovered from the bytes at all.
  const out = await exportedText(page);
  expect(out.pages.join(' ')).not.toContain('Confidential account 1234');

  // Extract text must not hand the text back either. It either withholds the
  // page or shows a warning; the secret must not appear in the box.
  await page.locator('.tab[data-view="tools"]').click();
  await page.locator('#toolCards .tool-card', { hasText: 'Extract text' }).click();
  const s = sheet(page);
  await expect(s.title).toHaveText('Extracted text');
  const shown = await s.body.locator('textarea').inputValue();
  expect(shown).not.toContain('Confidential account 1234');
});

test('unredacted text can still be extracted', async ({ page }) => {
  const bytes = await makeFixture(page, ['Confidential account 1234', 'Public note here']);
  await openPdf(page, bytes);

  await page.locator('.tab[data-view="tools"]').click();
  await page.locator('#toolCards .tool-card', { hasText: 'Extract text' }).click();
  const s = sheet(page);
  await expect(s.title).toHaveText('Extracted text');
  const shown = await s.body.locator('textarea').inputValue();
  expect(shown).toContain('Confidential account 1234');
  expect(shown).toContain('Public note here');
});

test('undo and redo step through a text edit', async ({ page }) => {
  const bytes = await makeFixture(page);
  await openPdf(page, bytes);

  await pickTool(page, 'text');
  const pageBox = await page.locator('#viewer .page').first().boundingBox();
  await page.mouse.click(pageBox.x + pageBox.width / 2, pageBox.y + 200);
  await sheet(page).body.locator('textarea').fill('Undo me');
  await sheet(page).button('Done').click();
  await page.waitForFunction(() => window.__pdfEditor.S.pages[0].annots.length === 1);

  await expect(page.locator('#btnUndo')).toBeEnabled();
  await page.locator('#btnUndo').click();
  await page.waitForFunction(() => window.__pdfEditor.S.pages[0].annots.length === 0);
  await expect(page.locator('#btnRedo')).toBeEnabled();

  await page.locator('#btnRedo').click();
  await page.waitForFunction(() => window.__pdfEditor.S.pages[0].annots.length === 1);
  const text = await page.evaluate(() => window.__pdfEditor.S.pages[0].annots[0].text);
  expect(text).toBe('Undo me');

  // The redone state is what gets exported.
  const out = await exportedText(page);
  expect(out.pages[0]).toContain('Undo me');
});
