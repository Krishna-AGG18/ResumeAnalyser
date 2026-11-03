import puppeteer from 'puppeteer-core';
import path from 'path';

async function main() {
  console.log('Launching Chrome via puppeteer-core for Protected Dashboard & Clean JD UI verification...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--window-size=1600,1050'],
    defaultViewport: { width: 1600, height: 1050 }
  });

  try {
    const page = await browser.newPage();
    page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
    page.on('pageerror', err => console.error('BROWSER ERROR:', err));

    // 1. Clear session storage / local storage to test unauthenticated access
    console.log('Navigating to http://localhost:3000/ to clear state...');
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });

    // 2. Direct navigation to /dashboard as unauthenticated user
    console.log('Navigating directly to http://localhost:3000/dashboard as unauthenticated guest...');
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1000));

    // Verify Protected Gate renders
    await page.waitForFunction(() => {
      const text = document.body.innerText.toUpperCase();
      return text.includes('AUTHENTICATION REQUIRED') && text.includes('ACCESS RESTRICTED');
    }, { timeout: 10000 });

    console.log('Protected Gate rendered successfully for unauthenticated user.');

    await page.screenshot({
      path: path.resolve('screenshots/29_protected_gate.png'),
      fullPage: false
    });
    console.log('Saved screenshots/29_protected_gate.png');

    // 3. Click Demo Candidate login button on the Protected Gate
    console.log('Clicking 1-Click Demo Login (Alex Morgan · Candidate)...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const alexBtn = buttons.find(b => b.textContent?.includes('Alex Morgan'));
      if (alexBtn) alexBtn.click();
    });

    // Wait for Dashboard to render
    console.log('Waiting for Live Match & Scoring Engine dashboard to unlock...');
    await page.waitForFunction(() => {
      const text = document.body.innerText.toUpperCase();
      return text.includes('LIVE MATCH & SCORING ENGINE') && text.includes('CANDIDATE RESUME');
    }, { timeout: 15000 });

    console.log('Dashboard unlocked and rendered successfully!');

    // 4. Verify removal of "Sample" elements
    const sampleCheck = await page.evaluate(() => {
      const text = document.body.innerText.toUpperCase();
      const buttons = Array.from(document.querySelectorAll('button')).map(b => (b.textContent || '').toUpperCase());
      const hasLoadSampleBtn = buttons.some(b => b.includes('LOAD SAMPLE'));
      const hasSampleRolesBtn = buttons.some(b => b.includes('SAMPLE ROLES'));
      const hasBenchmarkCards = text.includes('BENCHMARK') && (text.includes('SENIOR FULL-STACK ENGINEER') || text.includes('FRONTEND UI/UX SPECIALIST'));
      return {
        hasLoadSampleBtn,
        hasSampleRolesBtn,
        hasBenchmarkCards
      };
    });

    console.log('Sample check results:', sampleCheck);
    if (sampleCheck.hasLoadSampleBtn) {
      throw new Error('Load Sample button is still visible!');
    }
    if (sampleCheck.hasSampleRolesBtn) {
      throw new Error('Sample Roles button is still visible!');
    }
    if (sampleCheck.hasBenchmarkCards) {
      throw new Error('Benchmark cards are still rendering in target job panel!');
    }

    // 5. Screenshot clean, symmetrical Target Job Description & Candidate Resume panels
    await page.screenshot({
      path: path.resolve('screenshots/30_clean_target_job_panel.png'),
      fullPage: false
    });
    console.log('Saved screenshots/30_clean_target_job_panel.png');

    // 6. Test Sign Out from header dropdown
    console.log('Testing Sign Out from header dropdown...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const userBtn = buttons.find(b => b.textContent?.includes('Alex Morgan'));
      if (userBtn) userBtn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const signOutBtn = buttons.find(b => b.textContent?.includes('Sign Out'));
      if (signOutBtn) signOutBtn.click();
    });
    await new Promise(r => setTimeout(r, 1500));

    // After sign out, user should be on landing page (or gate)
    const afterLogoutText = await page.evaluate(() => document.body.innerText);
    console.log('Current URL after logout:', page.url());
    console.log('Snippet after logout:', afterLogoutText.substring(0, 150));

    // Try navigating back to /dashboard to verify gate blocks access again
    console.log('Attempting re-entry to /dashboard without authentication...');
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1000));

    await page.waitForFunction(() => {
      const text = document.body.innerText.toUpperCase();
      return text.includes('AUTHENTICATION REQUIRED') && text.includes('ACCESS RESTRICTED');
    }, { timeout: 10000 });

    console.log('Re-entry blocked: Protected Gate active!');

    await page.screenshot({
      path: path.resolve('screenshots/31_post_logout_gate.png'),
      fullPage: false
    });
    console.log('Saved screenshots/31_post_logout_gate.png');

    console.log('ALL VERIFICATIONS PASSED WITH 100% SUCCESS!');
  } finally {
    await browser.close();
  }
}

main().catch(err => {
  console.error('Verification script failed:', err);
  process.exit(1);
});
