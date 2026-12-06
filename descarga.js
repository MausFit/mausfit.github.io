// El botón baja siempre el último APK publicado en las versiones (Releases) de este repositorio.
// Mientras no haya ninguno, la página muestra «Próximamente».
fetch('https://api.github.com/repos/MausFit/mausfit.github.io/releases?per_page=10')
  .then((r) => (r.ok ? r.json() : []))
  .then((versiones) => {
    const v = versiones.find((x) => x.assets.some((a) => a.name.endsWith('.apk')));
    if (!v) return;
    const apk = v.assets.find((a) => a.name.endsWith('.apk'));
    document.querySelectorAll('[data-descarga]').forEach((b) => {
      b.href = apk.browser_download_url;
      b.classList.remove('pronto');
      b.removeAttribute('aria-disabled');
      b.textContent = b.dataset.descarga;
    });
    const fecha = new Date(v.published_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    const poner = (dato, texto) => { document.querySelector(`[${dato}]`).textContent = texto; };
    poner('data-numero', v.tag_name.replace(/^v/, ''));
    poner('data-tamano', `${Math.round(apk.size / 1e6)} MB`);
    poner('data-version', `Versión de prueba, en desarrollo. Publicada el ${fecha}.`);
  })
  .catch(() => {});
