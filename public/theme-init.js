// Apply the saved theme before first paint. Kept external so the site's CSP allows it.
try {
  const saved = localStorage.getItem('darkMode');
  const dark = saved !== null ? JSON.parse(saved) : true;
  if (dark) document.documentElement.classList.add('dark');
} catch {
  document.documentElement.classList.add('dark');
}
