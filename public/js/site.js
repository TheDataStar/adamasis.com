const toggle = document.getElementById('theme-toggle');
const label = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'Paper mode' : 'Night mode';
  toggle.title = next;
  toggle.setAttribute('aria-label', `Switch to ${next.toLowerCase()}`);
};
label();
toggle.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  if (dark) document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
  document.querySelector('meta[name="theme-color"]').content = dark ? '#15171a' : '#f7f4ec';
  try { localStorage.setItem('theme', dark ? 'dark' : 'paper'); } catch {}
  label();
});
const menu = document.getElementById('menu-toggle');
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
  document.documentElement.classList.toggle('menu-open', open);
};
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
});
document.querySelectorAll('.prose pre').forEach((pre) => {
  const lang = pre.dataset.language;
  const bar = document.createElement('div');
  bar.className = 'code-bar';
  const name = document.createElement('span');
  name.textContent = lang && lang !== 'plaintext' ? lang : 'code';
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = 'Copy';
  bar.append(name, copy);
  copy.addEventListener('click', async (e) => {
    await navigator.clipboard.writeText(pre.innerText);
    e.target.textContent = 'Copied';
    setTimeout(() => (e.target.textContent = 'Copy'), 1500);
  });
  pre.before(bar);
});
// "Copy BibTeX" buttons in Cite this.
document.querySelectorAll('button.copy').forEach((b) =>
  b.addEventListener('click', async () => {
    await navigator.clipboard.writeText(b.dataset.copy ?? '');
    b.textContent = 'Copied';
  }),
);
if ('serviceWorker' in navigator && !['localhost', '127.0.0.1'].includes(location.hostname)) {
  navigator.serviceWorker.register('/sw.js');
}
