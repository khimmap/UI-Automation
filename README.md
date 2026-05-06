# UI Automation Setup (Playwright + MCP)

Du an da duoc setup de chay automation test voi:
- HTML report de xem ket qua
- JUnit report de tich hop CI
- Tu dong chup screenshot, giu trace/video khi test fail
- Cau hinh MCP Playwright trong VS Code
- Test sign in theo POM + data file rieng
- Test sign up theo POM + data file rieng

## Cai dat

```bash
npm install
npx playwright install
```

## Chay test

```bash
npm test
```

## Xem report

```bash
npm run report
```

## Xem Extent report

```bash
npm run report:extent
```

File output:
- `artifacts/extent-report/index.html`
- `artifacts/playwright-report/index.html`

## Duong dan artifacts

- HTML report: `artifacts/playwright-report/`
- Extent report: `artifacts/extent-report/`
- JUnit report: `artifacts/results/junit.xml`
- JSON report: `artifacts/results/report.json`
- Screenshot/trace/video khi fail: `artifacts/test-results/`
- Failed step screenshot: `artifacts/test-results/<test-name>/failed-steps/`

## MCP Playwright

MCP server duoc cau hinh tai `.vscode/mcp.json` voi command:
- `npx @playwright/mcp@latest`

Neu VS Code yeu cau reload sau khi them MCP config, hay reload window 1 lan.

## Cau truc POM

```text
tests/
	auth/
		sign-up.spec.ts
		sign-in.spec.ts
	data/
		auth.data.ts
		sign-up.data.ts
	pages/
		BasePage.ts
		LoginPage.ts
		SignUpPage.ts
	utils/
		failed-step.ts
```

Nguyen tac su dung:
- Locators va thao tac UI dat trong `tests/pages/*`
- Test data dat trong `tests/data/*`
- File spec chi giu flow test va assertions muc nghiep vu

## Sign In Cases Da Co

- Valid login: candidate, coach, admin
- Invalid login: sai password, email khong ton tai, email sai format
- Validation: de trong email/password, de trong password

## Sign Up Cases Da Co

- Successful registration
- Duplicate email
- Empty form validation
- Invalid email format
- Short password validation
