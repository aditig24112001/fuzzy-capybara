const fs = require('fs');
const { JSDOM } = require('jsdom');

(async () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const js = fs.readFileSync('js/main.js', 'utf8');
  const inlined = html.replace('<script src="js/main.js"></script>', `<script>\n${js}\n</script>`);

  const dom = new JSDOM(inlined, { runScripts: 'dangerously', resources: 'usable', url: 'http://localhost:8000/' });
  const { window } = dom;

  // Wait for scripts to run
  await new Promise((resolve) => {
    window.document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
    // fallback
    setTimeout(resolve, 500);
  });

  try {
    // open modal and display first question without invoking inline onclick handlers
    const modal = window.document.getElementById('qna-modal');
    modal && modal.classList.remove('hidden');
    if (typeof window.displayQuestion === 'function') {
      window.displayQuestion();
    }

    const yes = window.document.getElementById('yes-btn');
    const img = window.document.getElementById('cat-gif-img');
    const container = window.document.getElementById('cat-gif');

    if (!yes || !img || !container) {
      console.error('Required elements missing in DOM');
      process.exit(2);
    }

    // click YES
    yes.click();

    // small delay to let showCatGif run
    await new Promise(r => setTimeout(r, 150));

    console.log('After click: cat-gif hidden?', container.classList.contains('hidden'));
    console.log('After click: img src:', img.src);

    // wait for hide timeout (default 2500 ms in code)
    await new Promise(r => setTimeout(r, 2700));

    console.log('After timeout: cat-gif hidden?', container.classList.contains('hidden'));
    process.exit(0);
  } catch (e) {
    console.error('Test error:', e);
    process.exit(3);
  }
})();