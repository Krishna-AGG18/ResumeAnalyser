import puppeteer from 'puppeteer-core';

async function main() {
  console.log('Benchmarking landing page performance...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-vsync', '--window-size=1600,1050']
  });

  try {
    const page = await browser.newPage();
    const client = await page.target().createCDPSession();
    await client.send('Performance.enable');

    const startTime = Date.now();
    await page.goto('http://localhost:3000/', { waitUntil: 'load' });
    const loadDuration = Date.now() - startTime;

    // Collect performance metrics
    const perfMetrics = await client.send('Performance.getMetrics');
    const metricMap = {};
    for (const m of perfMetrics.metrics) {
      metricMap[m.name] = m.value;
    }

    // Inspect WebGL canvases and animation loops
    const webglInfo = await page.evaluate(() => {
      const canvases = Array.from(document.querySelectorAll('canvas'));
      const videos = Array.from(document.querySelectorAll('video'));
      return {
        canvasCount: canvases.length,
        canvasDetails: canvases.map(c => ({
          width: c.width,
          height: c.height,
          style: c.getAttribute('style')
        })),
        videoCount: videos.length
      };
    });

    console.log('--- Initial Benchmark Results ---');
    console.log(`Page Load Duration: ${loadDuration}ms`);
    console.log(`JS Heap Used: ${Math.round((metricMap.JSHeapUsedSize || 0) / 1024 / 1024)} MB`);
    console.log(`JS Heap Total: ${Math.round((metricMap.JSHeapTotalSize || 0) / 1024 / 1024)} MB`);
    console.log(`DOM Node Count: ${metricMap.Nodes || 0}`);
    console.log(`Layout Count: ${metricMap.LayoutCount || 0}`);
    console.log(`Canvas Elements: ${webglInfo.canvasCount}`);
    console.log(`Video Elements: ${webglInfo.videoCount}`);
    console.log('Canvases:', JSON.stringify(webglInfo.canvasDetails, null, 2));

  } finally {
    await browser.close();
  }
}

main().catch(console.error);

