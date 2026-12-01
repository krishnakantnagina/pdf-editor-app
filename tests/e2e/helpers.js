// Shared helpers for the end-to-end tests.
//
// Fixture PDFs are generated here with pdf-lib, so no binary test asset is
// committed, and the text of an exported PDF is read back with pdf.js in the
// browser, which is the same engine the app itself uses.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Inject the vendored pdf-lib UMD bundle before any app script runs: `app.js`
// reads `window.PDFLib` at module load, so this has to be an init script and
// not a call after `goto`.
export async function installPdfLib(page) {
  const src = readFileSync(path.join(ROOT, 'lib/pdf-lib.min.js'), 'utf8');
  await page.addInitScript((code) => {
    if (!window.PDFLib) new Function('self', 'window', code)(window, window);
  }, src);
}

// The service worker serves js/app.js from its cache, so a run after an earlier
// run can see an old build. Tests never need it: block registration so every
// page load is a real load.
export async function blockServiceWorker(page) {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      get: () => ({ register: () => Promise.resolve(), ready: new Promise(() => {}) }),
    });
  });
}

// A one-page PDF with real, extractable text. `lines` are drawn top to bottom.
export async function makeFixture(page, lines = ['Confidential account 1234', 'Public note here']) {
  return page.evaluate(async (lines) => {
    const { PDFDocument, StandardFonts, rgb } = window.PDFLib;
    const doc = await PDFDocument.create();
    const pg = doc.addPage([595, 842]);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    lines.forEach((text, i) => {
      pg.drawText(text, { x: 60, y: 760 - i * 40, size: 18, font, color: rgb(0, 0, 0) });
    });
    return Array.from(await doc.save());
  }, lines);
}

// Put a PDF into the app the way a user does: through the hidden file input.
export async function openPdf(page, bytes, name = 'fixture.pdf') {
  await page.setInputFiles('#filePdf', { name, mimeType: 'application/pdf', buffer: Buffer.from(bytes) });
  await page.waitForFunction(() => window.__pdfEditor && window.__pdfEditor.S.pages.length > 0, null, { timeout: 30_000 });
  // Wait for the first page to be painted, not just parsed.
  await page.waitForFunction(() => document.querySelectorAll('#viewer .page canvas.overlay').length > 0, null, { timeout: 30_000 });
  await page.waitForFunction(() => document.querySelector('#busy').classList.contains('hidden'), null, { timeout: 30_000 });
}

// Build the PDF the Save button would produce, and read its text back with
// pdf.js, so an assertion is about the real bytes rather than the state object.
export async function exportedText(page) {
  return page.evaluate(async () => {
    const bytes = await window.__pdfEditor.buildPdf();
    const { pdfjsLib } = await import('./js/core.js');
    const doc = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
    const pages = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const pg = await doc.getPage(i);
      const c = await pg.getTextContent();
      pages.push(c.items.map((it) => it.str).join(' '));
    }
    return { pages, length: bytes.length, count: doc.numPages };
  });
}

// Choose a tool from the editor's bottom toolbar.
export async function pickTool(page, tool) {
  await page.locator(`#toolbar .tool[data-tool="${tool}"]`).click();
}

// Drag on the first page overlay from one point to another, in CSS pixels
// relative to the overlay's top-left corner.
export async function dragOnPage(page, from, to) {
  const box = await page.locator('#viewer .page').first().boundingBox();
  const steps = 8;
  await page.mouse.move(box.x + from.x, box.y + from.y);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(box.x + from.x + ((to.x - from.x) * i) / steps, box.y + from.y + ((to.y - from.y) * i) / steps);
  }
  await page.mouse.up();
}

// The sheet is the app's only modal: title, body, footer buttons.
export function sheet(page) {
  return {
    root: page.locator('#sheetBackdrop'),
    title: page.locator('#sheetTitle'),
    body: page.locator('#sheetBody'),
    button: (label) => page.locator('#sheetFoot button', { hasText: label }),
    toolCard: (label) => page.locator('#toolCards .tool-card', { hasText: label }),
  };
}

export async function openTools(page) {
  await page.locator('.tab[data-view="tools"]').click();
}

export async function waitForToast(page, text) {
  await page.waitForFunction((t) => {
    const el = document.querySelector('#toast');
    return el && el.textContent.includes(t) && el.classList.contains('show');
  }, text, { timeout: 30_000 });
}
