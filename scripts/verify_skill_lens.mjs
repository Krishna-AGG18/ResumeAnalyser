import puppeteer from 'puppeteer-core';
import path from 'path';

async function main() {
  console.log('Launching Chrome via puppeteer-core...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--window-size=1600,1000'],
    defaultViewport: { width: 1600, height: 1000 }
  });

  const page = await browser.newPage();
  console.log('Navigating to http://localhost:3000/dashboard ...');
  await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle2' });

  // 1. Click "Load Sample" button
  console.log('Finding and clicking "Load Sample"...');
  await page.waitForFunction(() => {
    return Array.from(document.querySelectorAll('button')).some(b => b.textContent?.includes('Load Sample'));
  }, { timeout: 10000 });

  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Load Sample'));
    if (btn) btn.click();
  });

  await new Promise(r => setTimeout(r, 1200));

  // 2. Toggle "Skill Lens" on Resume Panel
  console.log('Toggling Skill Lens on Resume Panel...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const lensBtn = buttons.find(b => b.textContent?.includes('Skill Lens'));
    if (lensBtn) lensBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // Capture screenshot of Resume Skill Lens
  await page.screenshot({
    path: path.resolve('screenshots/21_skill_lens_resume_highlight.png'),
    fullPage: false
  });
  console.log('Saved screenshots/21_skill_lens_resume_highlight.png');

  // 3. Toggle "Skill Lens" on Target Job Panel
  console.log('Toggling Skill Lens on Target Job Panel...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const lensButtons = buttons.filter(b => b.textContent?.includes('Skill Lens'));
    if (lensButtons.length > 0) {
      lensButtons[lensButtons.length - 1].click();
    }
  });
  await new Promise(r => setTimeout(r, 1000));

  // Capture screenshot of both panels with Visual Skill Lens active
  await page.screenshot({
    path: path.resolve('screenshots/22_skill_lens_both_panels.png'),
    fullPage: false
  });
  console.log('Saved screenshots/22_skill_lens_both_panels.png');

  // 4. Test clicking a missing skill inside the Job Lens to verify auto-injection
  console.log('Testing click auto-injection on missing skill in Job Lens...');
  const injectedSkill = await page.evaluate(() => {
    const canvasButtons = Array.from(document.querySelectorAll('button[title*="Missing Requirement"]'));
    if (canvasButtons.length > 0) {
      const firstMissing = canvasButtons[0];
      const text = firstMissing.textContent?.trim();
      firstMissing.click();
      return text;
    }
    return null;
  });
  console.log('Injected skill result:', injectedSkill);
  await new Promise(r => setTimeout(r, 1000));

  // 5. Run analysis to verify scoring with highlighted lens
  console.log('Clicking "Analyze & Compute Score"...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const analyzeBtn = buttons.find(b => b.textContent?.includes('Analyze & Compute Score'));
    if (analyzeBtn) analyzeBtn.click();
  });

  await new Promise(r => setTimeout(r, 4000));

  await page.screenshot({
    path: path.resolve('screenshots/23_skill_lens_with_score_results.png'),
    fullPage: false
  });
  console.log('Saved screenshots/23_skill_lens_with_score_results.png');

  await browser.close();
  console.log('Verification completed successfully!');
}

main().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});
