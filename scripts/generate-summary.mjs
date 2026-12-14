// Builds summary.html (email body) from test-results/results.json
import fs from 'node:fs';

const file = 'test-results/results.json';
const runUrl = process.env.RUN_URL || '#';
const repo = process.env.REPO || '';
const branch = process.env.BRANCH || '';

let passed = 0, failed = 0, flaky = 0, skipped = 0;
const failures = [];

function walk(suite, trail = []) {
  const path = suite.title ? [...trail, suite.title] : trail;
  for (const spec of suite.specs ?? []) {
    for (const t of spec.tests ?? []) {
      const name = `${[...path, spec.title].join(' › ')} [${t.projectName}]`;
      switch (t.status) {
        case 'expected': passed++; break;
        case 'skipped': skipped++; break;
        case 'flaky': flaky++; break;
        default:
          failed++;
          failures.push(name);
      }
    }
  }
  for (const s of suite.suites ?? []) walk(s, path);
}

if (fs.existsSync(file)) {
  const report = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const s of report.suites ?? []) walk(s);
} else {
  failures.push('No results.json found - the run may have crashed before tests started.');
  failed = 1;
}

const total = passed + failed + flaky + skipped;
const ok = failed === 0;
const color = ok ? '#2e7d32' : '#c62828';

const html = `
<div style="font-family:Arial,sans-serif;max-width:640px">
  <h2 style="color:${color}">${ok ? '✅ Playwright run PASSED' : '❌ Playwright run FAILED'}</h2>
  <p><b>Repo:</b> ${repo} &nbsp; <b>Branch:</b> ${branch}</p>
  <table cellpadding="8" style="border-collapse:collapse;border:1px solid #ddd">
    <tr><td>Total</td><td><b>${total}</b></td></tr>
    <tr><td>Passed</td><td style="color:#2e7d32"><b>${passed}</b></td></tr>
    <tr><td>Failed</td><td style="color:#c62828"><b>${failed}</b></td></tr>
    <tr><td>Flaky</td><td style="color:#ef6c00"><b>${flaky}</b></td></tr>
    <tr><td>Skipped</td><td><b>${skipped}</b></td></tr>
  </table>
  ${failures.length ? `<h3>Failed tests</h3><ul>${failures.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}
  <p><a href="${runUrl}">Open the GitHub Actions run</a> for the full HTML report and downloadable artifacts.</p>
</div>`;

fs.writeFileSync('summary.html', html);
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY || '/dev/null',
  `## Playwright results\n- Total: ${total}\n- Passed: ${passed}\n- Failed: ${failed}\n- Flaky: ${flaky}\n- Skipped: ${skipped}\n`);
console.log(`total=${total} passed=${passed} failed=${failed} flaky=${flaky} skipped=${skipped}`);
