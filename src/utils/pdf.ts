import { Page, TestInfo } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { PDFParse } from 'pdf-parse';

/**
 * Prints the current page to PDF (Chromium only) and attaches it to the report.
 * Returns the saved file path.
 */
export async function savePageAsPdf(
  page: Page,
  testInfo: TestInfo,
  fileName: string,
): Promise<string> {
  const dir = testInfo.outputPath('pdfs');
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, fileName);
  await page.pdf({ path: filePath, format: 'A4', printBackground: true });
  await testInfo.attach(fileName, { path: filePath, contentType: 'application/pdf' });
  return filePath;
}

/** Extracts all text from a PDF file. */
export async function readPdfText(filePath: string): Promise<string> {
  const parser = new PDFParse({ data: fs.readFileSync(filePath) });
  try {
    const result = await parser.getText();
    return result.text;
  } finally {
    await parser.destroy();
  }
}

/** Whitespace-insensitive "contains" so PDF line breaks/spacing don't cause false failures. */
export function pdfContains(pdfText: string, expected: string): boolean {
  const squash = (s: string) => s.replace(/\s+/g, '').toLowerCase();
  return squash(pdfText).includes(squash(expected));
}
