import { test, expect } from '../../src/fixtures/test-fixtures';

// Data-driven: country -> expected capital, resolved through a dynamic XPath.
const data = [
  { country: 'Afghanistan', capital: 'Kabul' },
  { country: 'France', capital: 'Paris' },
  { country: 'India', capital: 'New Delhi' },
  { country: 'Japan', capital: 'Tokyo' },
];

test.describe('Capitals of the world @capitals', () => {
  for (const { country, capital } of data) {
    test(`capital of ${country} is ${capital}`, async ({ capitalsPage }) => {
      await capitalsPage.open();
      await expect(capitalsPage.capitalCell(country)).toHaveText(capital);
    });
  }
});
