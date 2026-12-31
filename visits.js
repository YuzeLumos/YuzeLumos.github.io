// One public count for both languages. The browser stores a time, not a visitor ID.
(() => {
  const footer = document.getElementById('visits');
  if (!footer || location.origin !== 'https://yuzelumos.github.io') return;
  const endpoint = 'https://counterapi.com/api/yuzelumos.github.io/view/academic-homepage';
  const windowMs = 30 * 60 * 1000;
  const key = 'zy-home-visit';

  function show(total) {
    if (!Number.isSafeInteger(total) || total < 0) return;
    for (const text of footer.querySelectorAll('[lang]')) {
      text.querySelector('strong').textContent = total.toLocaleString(text.lang);
    }
    if (footer.hidden) {
      footer.hidden = false;
      if (location.hash === '#visits') footer.scrollIntoView({block:'end'});
    }
  }

  function previous() {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { return {}; }
  }

  async function update() {
    const last = previous();
    const elapsed = Date.now() - last.time;
    const repeat = elapsed >= 0 && elapsed < windowMs;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(endpoint + (repeat ? '?readOnly=true&timeline=total' : ''), {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) return;
      const {value} = await response.json();
      if (!Number.isSafeInteger(value) || value < 0) return;
      // A cached read can briefly trail the total returned by the write.
      const total = repeat && Number.isSafeInteger(last.total) ? Math.max(last.total, value) : value;
      show(total);
      try { localStorage.setItem(key, JSON.stringify({time: Date.now(), total})); }
      catch { /* Storage may be disabled. */ }
    } catch { /* Keep the last known value, never invent a count. */ }
    finally { clearTimeout(timeout); }
  }

  async function start() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', start);
    const last = previous();
    if (Date.now() - last.time < windowMs) show(last.total);
    // Serialize simultaneous tabs so only the first one records a visit.
    if (navigator.locks) {
      try { await navigator.locks.request(key, update); return; }
      catch { /* Lock manager unavailable. */ }
    }
    await update();
  }
  document.addEventListener('visibilitychange', start);
  start();
})();
