(() => {
  const meta = document.querySelector('meta[name="color-scheme"]');
  try {
    const saved = localStorage.getItem('dbxtheme');
    if (saved === 'light' || saved === 'dark') meta.content = saved;
  } catch {}
})();
addEventListener(
  'error',
  (event) => {
    const source = event.target instanceof HTMLScriptElement ? event.target.src : '';
    if (!source.includes('/js/')) return;
    try {
      if (sessionStorage.getItem('dbxretry')) return;
      sessionStorage.setItem('dbxretry', '1');
    } catch {
      return;
    }
    location.reload();
  },
  true,
);
