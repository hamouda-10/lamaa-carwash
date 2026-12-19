(() => {
  const button = document.getElementById('adminInstall');
  const header = document.querySelector('.adminHeader');
  const onAdmin = /^(?:[a-z0-9-]+\.)?(?:lamaa-admin|admin-lamaa|lamaa-adm)\.pages\.dev$/.test(location.hostname);
  if (header && 'ResizeObserver' in window) {
    new ResizeObserver(() => document.body.style.setProperty('--admin-header', `${header.offsetHeight}px`)).observe(header);
  }
  if (!onAdmin) {
    if (button) button.href = 'https://lamaa-admin.pages.dev/install';
    return;
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {});
  const standalone = window.matchMedia('(display-mode: standalone)');
  let related = false;
  function render() {
    if (!button) return;
    const installed = window.__adminInstalled || standalone.matches || navigator.standalone === true || related;
    button.textContent = installed ? 'التطبيق متثبت ✓' : 'ثبّت التطبيق';
    button.classList.toggle('is-installed', !!installed);
  }
  async function checkRelated() {
    if (typeof navigator.getInstalledRelatedApps === 'function') {
      try { related = (await navigator.getInstalledRelatedApps()).some(app => app.platform === 'webapp' && (app.id === `${location.origin}/` || app.id === '/' || app.url === `${location.origin}/admin-manifest.webmanifest`)); } catch (_) {}
    }
    render();
  }
  window.addEventListener('appinstalled', render);
  if (typeof standalone.addEventListener === 'function') standalone.addEventListener('change', render);
  window.addEventListener('pageshow', checkRelated);
  window.addEventListener('focus', checkRelated);
  render();
  checkRelated();
  if (button) button.addEventListener('click', async e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const event = window.__bip;
    if (!event || button.classList.contains('is-installed')) return;
    e.preventDefault();
    window.__bip = null;
    try { await event.prompt(); } catch (_) { location.assign(button.href); }
  });
})();
