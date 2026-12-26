(() => {
  const meta = document.querySelector('meta[name="color-scheme"]');
  try {
    const saved = localStorage.getItem('dbxtheme');
    if (saved === 'light' || saved === 'dark') meta.content = saved;
  } catch {}
})();
(() => {
  const LINES = [
    ['ru', 'Приложение загрузилось не полностью. Проверьте соединение и обновите страницу.'],
    ['en', 'The app did not load completely. Check your connection and reload the page.'],
    ['de', 'Die App wurde nicht vollständig geladen. Prüfe die Verbindung und lade die Seite neu.'],
  ];
  let failed = false;
  let reloading = false;
  const claimRetry = () => {
    try {
      if (sessionStorage.getItem('dbxretry')) return false;
      sessionStorage.setItem('dbxretry', '1');
      return true;
    } catch {
      return false;
    }
  };
  const showMessage = () => {
    if (document.getElementById('loaderror')) return;
    const box = document.createElement('section');
    box.id = 'loaderror';
    box.className = 'panel empty';
    box.setAttribute('role', 'alert');
    for (const [lang, text] of LINES) {
      const line = document.createElement('p');
      line.lang = lang;
      line.textContent = text;
      box.append(line);
    }
    const button = document.createElement('button');
    button.className = 'primary';
    button.textContent = 'Обновить · Reload · Neu laden';
    button.onclick = () => location.reload();
    box.append(button);
    document.getElementById('main').before(box);
  };
  addEventListener(
    'error',
    ({ target }) => {
      if (!(target instanceof HTMLScriptElement) || !target.defer || reloading) return;
      failed = true;
      if (claimRetry()) {
        reloading = true;
        location.reload();
      } else if (document.readyState === 'loading') addEventListener('DOMContentLoaded', showMessage, { once: true });
      else showMessage();
    },
    true,
  );
  addEventListener('load', () => {
    if (failed) return;
    try {
      sessionStorage.removeItem('dbxretry');
    } catch {}
  });
})();
