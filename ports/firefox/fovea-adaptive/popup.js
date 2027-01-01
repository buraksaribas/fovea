const buttons = Array.from(document.querySelectorAll('.option'));
const statusEl = document.getElementById('status');
const mql = window.matchMedia('(prefers-color-scheme: dark)');

function render(mode) {
  for (const btn of buttons) {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-checked', String(active));
  }
  if (mode === 'auto') {
    statusEl.textContent = mql.matches ? 'Auto (Dusk)' : 'Auto (Paper)';
  } else {
    statusEl.textContent = mode === 'dusk' ? 'Dusk' : 'Paper';
  }
}

async function init() {
  const stored = await browser.storage.local.get({ mode: 'auto' });
  render(stored.mode || 'auto');
}

for (const btn of buttons) {
  btn.addEventListener('click', async () => {
    const mode = btn.dataset.mode;
    await browser.storage.local.set({ mode });
    render(mode);
  });
}

init();
