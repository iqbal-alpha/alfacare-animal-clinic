const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function waitForAllImages(page) {
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 6000);
        });
      })
    );
  });
}

async function switchLocale(page, code) {
  await page.evaluate((targetCode) => {
    const btn = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent && b.textContent.trim() === targetCode
    );
    if (btn) btn.click();
  }, code);
  await new Promise((r) => setTimeout(r, 600));
}

async function getHeroClip(page, width, maxHeight) {
  return page.evaluate((w, maxH) => {
    const header = document.querySelector('header');
    const hero = document.querySelector('header + section') || document.querySelector('section');
    const total = Math.ceil((header ? header.offsetHeight : 0) + (hero ? hero.offsetHeight : 0));
    return {
      x: 0,
      y: 0,
      width: w,
      height: maxH ? Math.min(maxH, total) : total,
    };
  }, width, maxHeight);
}

async function capture() {
  const rootDir = path.join(__dirname, '..');
  const outputDir = path.join(rootDir, 'docs', 'screenshots');
  const captureDir = path.join(rootDir, 'capture');
  const withCapture = process.argv.includes('--with-capture') || process.env.CAPTURE_UPWORK === '1';

  fs.mkdirSync(outputDir, { recursive: true });
  if (withCapture) {
    fs.mkdirSync(captureDir, { recursive: true });
  }

  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,1200'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1200, deviceScaleFactor: 1.5 });

    const targetUrl = process.env.APP_URL || 'http://localhost:3005';
    console.log(`Navigating to ${targetUrl}...`);
    await page.goto(targetUrl, { waitUntil: 'networkidle0', timeout: 60000 });
    await waitForAllImages(page);
    await new Promise((r) => setTimeout(r, 800));
    await page.evaluate(() => {
      document.querySelectorAll('nextjs-portal').forEach((el) => el.remove());
    });

    // 1. Hero Showcase (Desktop Indonesian)
    console.log('Capturing 01-hero-showcase.png...');
    await page.screenshot({
      path: path.join(outputDir, '01-hero-showcase.png'),
      clip: await getHeroClip(page, 1440),
    });

    // 1b. Hero English Version
    console.log('Capturing 01-hero-english.png...');
    await switchLocale(page, 'EN');
    await page.screenshot({
      path: path.join(outputDir, '01-hero-english.png'),
      clip: await getHeroClip(page, 1440),
    });

    // Optional: Refresh Upwork portfolio captures in capture/ (EN desktop framed with Navbar)
    if (withCapture) {
      console.log('Refreshing EN portfolio captures in capture/...');
      await page.setViewport({ width: 1440, height: 1040, deviceScaleFactor: 1 });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await new Promise((r) => setTimeout(r, 500));
      await page.screenshot({
        path: path.join(captureDir, '01-hero-showcase.jpg'),
        type: 'jpeg',
        quality: 92,
        clip: await getHeroClip(page, 1440),
      });

      const portfolioShots = [
        { selector: '#services', file: '02-clinical-services.jpg', height: 920 },
        { selector: '#estimator', file: '03-cost-estimator.jpg', height: 960 },
        { selector: '#booking', file: '04-booking-funnel.jpg', height: 1020 },
        { selector: '#cases', file: '05-case-studies.jpg', height: 920 },
      ];
      for (const shot of portfolioShots) {
        await page.setViewport({ width: 1440, height: shot.height, deviceScaleFactor: 1 });
        await page.evaluate((sel) => {
          document.querySelector(sel)?.scrollIntoView({ behavior: 'instant' });
        }, shot.selector);
        await waitForAllImages(page);
        await new Promise((r) => setTimeout(r, 500));
        await page.screenshot({
          path: path.join(captureDir, shot.file),
          type: 'jpeg',
          quality: 92,
        });
      }
      await page.setViewport({ width: 1440, height: 1200, deviceScaleFactor: 1.5 });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    }

    // Switch back to ID for section screenshots
    await switchLocale(page, 'ID');

    // 1c. Hero Mobile Viewport
    console.log('Capturing 01-hero-mobile.png...');
    const mobilePage = await browser.newPage();
    await mobilePage.setViewport({
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    await mobilePage.goto(targetUrl, { waitUntil: 'networkidle0', timeout: 60000 });
    await waitForAllImages(mobilePage);
    await new Promise((r) => setTimeout(r, 800));
    await mobilePage.evaluate(() => {
      document.querySelectorAll('nextjs-portal').forEach((el) => el.remove());
    });
    await mobilePage.screenshot({
      path: path.join(outputDir, '01-hero-mobile.png'),
      clip: await getHeroClip(mobilePage, 390, 844),
    });
    await mobilePage.close();

    // Hide sticky header and floating fixed bar before per-section element captures
    await page.evaluate(() => {
      document.querySelectorAll('nextjs-portal').forEach((el) => el.remove());
      const header = document.querySelector('header');
      if (header) header.style.display = 'none';
      document.querySelectorAll('.fixed').forEach((el) => {
        el.style.display = 'none';
      });
    });

    const sectionShots = [
      { selector: '#services', file: '02-services-showcase.png' },
      { selector: '#estimator', file: '03-pricing-estimator.png' },
      { selector: '#booking', file: '04-booking-funnel.png', fillDemo: true },
      { selector: '#cases', file: '05-clinical-case-studies.png' },
      { selector: '#emergency', file: '06-emergency-triage-guide.png' },
      { selector: '#location', file: '07-clinic-location.png' },
      { selector: 'footer', file: '08-footer.png' },
    ];

    for (const shot of sectionShots) {
      console.log(`Capturing ${shot.file}...`);
      const el = await page.$(shot.selector);
      if (!el) continue;
      await page.evaluate((sel) => {
        document.querySelector(sel)?.scrollIntoView({ behavior: 'instant' });
      }, shot.selector);
      if (shot.fillDemo) {
        await page.evaluate(() => {
          const nameInput = document.querySelector('input[placeholder*="Milo"]');
          if (nameInput) {
            nameInput.value = 'Milo (Persian Cat)';
            nameInput.dispatchEvent(new Event('input', { bubbles: true }));
          }
        });
      }
      await waitForAllImages(page);
      await new Promise((r) => setTimeout(r, 600));
      await el.screenshot({ path: path.join(outputDir, shot.file) });
    }

    console.log('All screenshots refreshed cleanly.');
  } finally {
    await browser.close();
  }
}

capture().catch((err) => {
  console.error('Capture error:', err);
  process.exit(1);
});
