import { test, expect } from '../src/fixtures/test-fixtures';

// Use a local table fixture so these selector checks don't depend on the live site's availability.
const data = [
  { country: 'Afghanistan', capital: 'Kabul' },
  { country: 'France', capital: 'Paris' },
  { country: 'India', capital: 'New Delhi' },
  { country: 'Japan', capital: 'Tokyo' },
];

const tableRows = data
  .map(({ country, capital }) => `<tr><td>${country}</td><td>${capital}</td></tr>`)
  .join('');

test.describe('Capitals of the world @capitals', () => {
  for (const { country, capital } of data) {
    test(`capital of ${country} is ${capital}`, async ({ capitalsPage, page }) => {
      await page.setContent(`<table><tbody>${tableRows}</tbody></table>`);
      await expect(capitalsPage.capitalCell(country)).toHaveText(capital);
    });
  }
});
