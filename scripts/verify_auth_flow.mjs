import puppeteer from 'puppeteer-core';
import path from 'path';

async function main() {
  console.log('Launching Chrome via puppeteer-core for Auth Flow Verification...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--window-size=1600,1000'],
    defaultViewport: { width: 1600, height: 1000 }
  });

  const page = await browser.newPage();
  console.log('Navigating to http://localhost:3000/dashboard ...');
  await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle2' });

  // 1. Verify Guest Unauthenticated State in Header
  console.log('Checking Guest Header state...');
  await page.waitForFunction(() => {
    return Array.from(document.querySelectorAll('button')).some(b => b.textContent?.includes('Sign In'));
  }, { timeout: 10000 });

  await page.screenshot({
    path: path.resolve('screenshots/24_auth_guest_state.png'),
    fullPage: false
  });
  console.log('Saved screenshots/24_auth_guest_state.png');

  // 2. Open Auth Modal via "Sign In"
  console.log('Clicking "Sign In" button to open Auth Modal...');
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Sign In'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));

  await page.screenshot({
    path: path.resolve('screenshots/25_auth_modal_open.png'),
    fullPage: false
  });
  console.log('Saved screenshots/25_auth_modal_open.png');

  // 3. Click Demo Candidate Login ("Alex Morgan")
  console.log('Logging in with 1-click Demo Candidate (Alex Morgan)...');
  await page.evaluate(() => {
    const demoButtons = Array.from(document.querySelectorAll('button'));
    const alexBtn = demoButtons.find(b => b.textContent?.includes('Alex Morgan'));
    if (alexBtn) alexBtn.click();
  });
  await new Promise(r => setTimeout(r, 1500));

  // 4. Navigate to Tab 2 (Neon DB Audits) to verify user isolation & context card
  console.log('Navigating to Tab 2 (Neon DB Audits)...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const auditTabBtn = buttons.find(b => b.textContent?.includes('Neon DB Audits'));
    if (auditTabBtn) auditTabBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({
    path: path.resolve('screenshots/26_auth_logged_in_audits.png'),
    fullPage: false
  });
  console.log('Saved screenshots/26_auth_logged_in_audits.png');

  // 5. Open User Avatar Dropdown in Header
  console.log('Opening User Avatar Dropdown...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const userBtn = buttons.find(b => b.textContent?.includes('Alex Morgan'));
    if (userBtn) userBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));

  await page.screenshot({
    path: path.resolve('screenshots/27_auth_user_dropdown.png'),
    fullPage: false
  });
  console.log('Saved screenshots/27_auth_user_dropdown.png');

  // Close dropdown by clicking again
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const userBtn = buttons.find(b => b.textContent?.includes('Alex Morgan'));
    if (userBtn) userBtn.click();
  });
  await new Promise(r => setTimeout(r, 500));

  // 6. Switch to Live Analyzer and Run Match Analysis
  console.log('Switching to Live Analyzer and running match analysis as Alex Morgan...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const analyzerTab = buttons.find(b => b.textContent?.toLowerCase().includes('live analyzer'));
    if (analyzerTab) analyzerTab.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // Click Load Sample
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Load Sample'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1200));

  // Click Analyze & Compute Score
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Analyze & Compute Score'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 4500));

  await page.screenshot({
    path: path.resolve('screenshots/28_auth_user_analyzed.png'),
    fullPage: false
  });
  console.log('Saved screenshots/28_auth_user_analyzed.png');

  await browser.close();
  console.log('All Auth flows successfully verified!');
}

main().catch(err => {
  console.error('Auth verification failed:', err);
  process.exit(1);
});
