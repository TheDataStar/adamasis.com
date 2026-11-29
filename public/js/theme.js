// Runs before first paint so the saved theme applies without a flash.
document.documentElement.classList.add('js');
try {
  // Night mode is the default; only a saved choice of paper mode turns it off.
  if (localStorage.getItem('theme') === 'paper') {
    delete document.documentElement.dataset.theme;
    document.querySelector('meta[name="theme-color"]').content = '#f7f4ec';
  }
} catch {}
