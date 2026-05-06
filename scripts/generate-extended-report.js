const fs = require('fs');
const path = require('path');

const workspaceRoot = process.cwd();
const jsonReportPath = path.join(workspaceRoot, 'artifacts', 'results', 'report.json');
const outputDir = path.join(workspaceRoot, 'artifacts', 'extent-report');
const outputPath = path.join(outputDir, 'index.html');

function rel(p) {
  return p ? path.relative(outputDir, p).replace(/\\/g, '/') : '';
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractAttachments(testResult) {
  return (testResult.attachments || [])
    .filter((attachment) => attachment.path)
    .map((attachment) => ({
      name: attachment.name,
      path: rel(attachment.path),
      contentType: attachment.contentType || '',
    }));
}

function formatDuration(duration) {
  if (typeof duration !== 'number') {
    return '0.0s';
  }
  return `${(duration / 1000).toFixed(1)}s`;
}

if (!fs.existsSync(jsonReportPath)) {
  console.error(`Missing JSON report at ${jsonReportPath}. Run npm test first.`);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(jsonReportPath, 'utf8'));
const suites = Array.isArray(report.suites) ? report.suites : [];
const rows = [];

function walkSuite(suite, parentTitles = []) {
  const nextTitles = suite.title ? [...parentTitles, suite.title] : parentTitles;

  for (const spec of suite.specs || []) {
    const test = (spec.tests || [])[0];
    const result = test?.results?.[0];
    if (!result) {
      continue;
    }

    rows.push({
      title: spec.title,
      suite: nextTitles.filter(Boolean).join(' / '),
      file: spec.file ? path.posix.join('tests', spec.file).replace(/\\/g, '/') : '',
      status: result.status,
      duration: result.duration || 0,
      attachments: extractAttachments(result),
      steps: result.steps || [],
    });
  }

  for (const child of suite.suites || []) {
    walkSuite(child, nextTitles);
  }
}

for (const suite of suites) {
  walkSuite(suite);
}

const total = rows.length;
const passed = rows.filter((row) => row.status === 'passed').length;
const failed = rows.filter((row) => row.status === 'failed').length;
const skipped = rows.filter((row) => row.status === 'skipped').length;
const totalDurationMs = rows.reduce((sum, row) => sum + row.duration, 0);

const rowsHtml = rows
  .map((row, index) => {
    const badgeClass = row.status === 'passed' ? 'badge pass' : row.status === 'failed' ? 'badge fail' : 'badge skip';
    const attachmentHtml = row.attachments.length
      ? row.attachments
          .map((attachment) => {
            const image = attachment.contentType === 'image/png' ? `<img src="${escapeHtml(attachment.path)}" alt="${escapeHtml(attachment.name)}" />` : '';
            return `<a class="attachment" href="${escapeHtml(attachment.path)}" target="_blank" rel="noreferrer">
              <div class="attachment-name">${escapeHtml(attachment.name)}</div>
              <div class="attachment-path">${escapeHtml(attachment.path)}</div>
              ${image}
            </a>`;
          })
          .join('')
      : '<div class="muted">No attachments</div>';

    const stepHtml = row.steps.length
      ? `<ul class="steps">${row.steps
          .map((step) => `<li>${escapeHtml(step.title)} <span class="muted">(${formatDuration(step.duration)})</span></li>`)
          .join('')}</ul>`
      : '<div class="muted">No nested steps captured</div>';

    return `<tr>
      <td>${index + 1}</td>
      <td>
        <div class="test-title">${escapeHtml(row.title)}</div>
        <div class="muted">${escapeHtml(row.suite || 'Root')}</div>
      </td>
      <td>${escapeHtml(row.file)}</td>
      <td><span class="${badgeClass}">${escapeHtml(row.status)}</span></td>
      <td>${formatDuration(row.duration)}</td>
      <td>${stepHtml}</td>
      <td>${attachmentHtml}</td>
    </tr>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Extent Report</title>
  <style>
    :root {
      --bg: #0f172a;
      --panel: #111827;
      --card: #1f2937;
      --text: #e5e7eb;
      --muted: #94a3b8;
      --line: #334155;
      --pass: #10b981;
      --fail: #ef4444;
      --skip: #f59e0b;
      --accent: #38bdf8;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      background: linear-gradient(180deg, #0b1120 0%, #111827 100%);
      color: var(--text);
    }
    .wrap { max-width: 1440px; margin: 0 auto; padding: 24px; }
    .hero {
      background: linear-gradient(135deg, rgba(56,189,248,.15), rgba(16,185,129,.15));
      border: 1px solid rgba(148,163,184,.25);
      border-radius: 20px;
      padding: 24px;
      margin-bottom: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,.25);
    }
    .hero h1 { margin: 0 0 8px; font-size: 34px; }
    .hero p { margin: 0; color: var(--muted); }
    .stats {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 12px;
      margin: 20px 0;
    }
    .stat {
      background: rgba(17,24,39,.92);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 16px;
      min-height: 96px;
    }
    .stat .label { color: var(--muted); font-size: 12px; text-transform: uppercase; letter-spacing: .08em; }
    .stat .value { font-size: 28px; margin-top: 10px; font-weight: 700; }
    .stat .sub { margin-top: 8px; color: var(--muted); font-size: 13px; }
    .panel {
      background: rgba(17,24,39,.95);
      border: 1px solid var(--line);
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 12px 32px rgba(0,0,0,.25);
    }
    .panel-header {
      padding: 16px 18px;
      border-bottom: 1px solid var(--line);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .panel-header h2 { margin: 0; font-size: 18px; }
    .table-wrap { overflow: auto; }
    table { width: 100%; border-collapse: collapse; min-width: 1200px; }
    th, td { padding: 14px 12px; border-bottom: 1px solid rgba(51,65,85,.7); vertical-align: top; }
    th {
      text-align: left;
      color: var(--muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: .08em;
      position: sticky;
      top: 0;
      background: #0f172a;
      z-index: 1;
    }
    td { font-size: 14px; }
    tr:hover td { background: rgba(30,41,59,.35); }
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 6px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: .08em;
    }
    .badge.pass { background: rgba(16,185,129,.15); color: #6ee7b7; }
    .badge.fail { background: rgba(239,68,68,.15); color: #fca5a5; }
    .badge.skip { background: rgba(245,158,11,.15); color: #fcd34d; }
    .test-title { font-weight: 700; margin-bottom: 4px; }
    .muted { color: var(--muted); font-size: 12px; }
    .steps { margin: 0; padding-left: 18px; }
    .steps li { margin: 0 0 4px; }
    .attachment {
      display: block;
      text-decoration: none;
      color: var(--text);
      background: rgba(30,41,59,.6);
      border: 1px solid rgba(148,163,184,.2);
      border-radius: 12px;
      padding: 10px;
      margin-bottom: 10px;
    }
    .attachment:hover { border-color: var(--accent); }
    .attachment-name { font-weight: 700; font-size: 13px; margin-bottom: 4px; }
    .attachment-path { color: var(--muted); font-size: 11px; word-break: break-all; }
    .attachment img {
      display: block;
      max-width: 260px;
      margin-top: 10px;
      border-radius: 8px;
      border: 1px solid rgba(148,163,184,.2);
    }
    .footer {
      margin-top: 14px;
      color: var(--muted);
      font-size: 12px;
    }
    @media (max-width: 1100px) {
      .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 640px) {
      .wrap { padding: 14px; }
      .hero h1 { font-size: 26px; }
      .stats { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <section class="hero">
      <h1>Extent Report</h1>
      <p>Playwright automation summary for the Intervu sign-in suite.</p>
    </section>

    <section class="stats">
      <div class="stat"><div class="label">Total Tests</div><div class="value">${total}</div><div class="sub">All executed cases</div></div>
      <div class="stat"><div class="label">Passed</div><div class="value" style="color: var(--pass)">${passed}</div><div class="sub">Successful validations</div></div>
      <div class="stat"><div class="label">Failed</div><div class="value" style="color: var(--fail)">${failed}</div><div class="sub">Cases requiring attention</div></div>
      <div class="stat"><div class="label">Skipped</div><div class="value" style="color: var(--skip)">${skipped}</div><div class="sub">Not executed</div></div>
      <div class="stat"><div class="label">Total Duration</div><div class="value">${formatDuration(totalDurationMs)}</div><div class="sub">Aggregate runtime</div></div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2>Test Details</h2>
        <div class="muted">HTML report: artifacts/playwright-report/index.html | JSON: artifacts/results/report.json</div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Test</th>
              <th>File</th>
              <th>Status</th>
              <th>Duration</th>
              <th>Steps</th>
              <th>Attachments</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <div class="footer">
      Generated at ${escapeHtml(new Date().toISOString())}
    </div>
  </div>
</body>
</html>`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, html, 'utf8');
console.log(`Extent report written to ${outputPath}`);
