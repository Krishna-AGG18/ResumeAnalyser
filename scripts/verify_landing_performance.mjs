import puppeteer from 'puppeteer-core';
import path from 'path';

async function main() {
  console.log('Testing landing page smoothness and visual integrity...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-vsync', '--window-size=1600,1050'],
    defaultViewport: { width: 1600, height: 1050 }
  });

  try {
    const page = await browser.newPage();
    page.on('console', msg => console.log('BROWSER:', msg.text()));

    // 1. Initial Page Load
    console.log('Navigating to http://localhost:3000/ ...');
    const startLoad = Date.now();
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
    const loadTime = Date.now() - startLoad;
    console.log(`Page reached network idle in ${loadTime}ms.`);

    // Screenshot Hero
    await page.screenshot({
      path: path.resolve('screenshots/32_hero_optimized.png'),
      fullPage: false
    });
    console.log('Saved screenshots/32_hero_optimized.png');

    // 2. Scroll to How It Works (Pipeline Section)
    console.log('Scrolling to #how-it-works...');
    await page.evaluate(() => {
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'instant' });
    });
    await new Promise(r => setTimeout(r, 1200));

    await page.screenshot({
      path: path.resolve('screenshots/33_pipeline_optimized.png'),
      fullPage: false
    });
    console.log('Saved screenshots/33_pipeline_optimized.png');

    // 3. Scroll to Semantic Matching / Features
    console.log('Scrolling to #features...');
    await page.evaluate(() => {
      document.getElementById('features')?.scrollIntoView({ behavior: 'instant' });
    });
    await new Promise(r => setTimeout(r, 1200));

    await page.screenshot({
      path: path.resolve('screenshots/34_semantic_optimized.png'),
      fullPage: false
    });
    console.log('Saved screenshots/34_semantic_optimized.png');

    // 4. Scroll to Bottom (Builder Section)
    console.log('Scrolling to #builder...');
    await page.evaluate(() => {
      document.getElementById('builder')?.scrollIntoView({ behavior: 'instant' });
    });
    await new Promise(r => setTimeout(r, 1200));

    await page.screenshot({
      path: path.resolve('screenshots/35_builder_optimized.png'),
      fullPage: false
    });
    console.log('Saved screenshots/35_builder_optimized.png');

    // 5. Verify FPS / Canvas Count across scroll
    const activeCanvases = await page.evaluate(() => {
      return document.querySelectorAll('canvas').length;
    });
    console.log(`Active mounted canvases near bottom: ${activeCanvases}`);

    console.log('PERFORMANCE & VISUAL AUDIT COMPLETE.');
  } finally {
    await browser.close();
  }
}

main().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

