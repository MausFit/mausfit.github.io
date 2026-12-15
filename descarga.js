// Pone el número, el tamaño y la fecha de la última versión publicada en el repositorio MausFit-Releases.
fetch('https://api.github.com/repos/marcovarasperez/MausFit-Releases/releases?per_page=10')
  .then((r) => (r.ok ? r.json() : []))
  .then((versiones) => {
    const v = versiones.find((x) => x.assets.some((a) => a.name.endsWith('.apk')));
    if (!v) return;
    const apk = v.assets.find((a) => a.name.endsWith('.apk'));
    const fecha = new Date(v.published_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    const poner = (dato, texto) => { document.querySelector(`[${dato}]`).textContent = texto; };
    poner('data-numero', v.tag_name.replace(/^v/, ''));
    poner('data-tamano', `${Math.round(apk.size / 1e6)} MB`);
    poner('data-version', `Versión de prueba, en desarrollo. Publicada el ${fecha}.`);
  })
  .catch(() => {});
