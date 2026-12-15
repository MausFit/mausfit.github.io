// Carruseles con flechas, visor de capturas y botón de compartir.
const icono = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
const suave = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');

document.querySelectorAll('.carrusel').forEach((c) => {
  const pista = c.querySelector('.pista');
  const marco = document.createElement('div');
  marco.className = 'marco';
  pista.replaceWith(marco);
  marco.append(pista);
  const flechas = [['antes', 'left', 'Anteriores', -1], ['despues', 'right', 'Siguientes', 1]].map(([clase, dibujo, texto, sentido]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `redondo ${clase}`;
    b.ariaLabel = texto;
    b.innerHTML = icono(dibujo);
    b.onclick = () => pista.scrollBy({ left: sentido * pista.clientWidth * 0.8, behavior: suave() });
    marco.append(b);
    return b;
  });
  const revisar = () => {
    flechas[0].hidden = pista.scrollLeft < 8;
    flechas[1].hidden = pista.scrollLeft + pista.clientWidth > pista.scrollWidth - 8;
  };
  pista.addEventListener('scroll', revisar, { passive: true });
  new ResizeObserver(revisar).observe(pista);
});

const visor = document.getElementById('visor');
const capturas = [...document.querySelectorAll('.promo')];
let actual = 0;
function ver(i) {
  actual = (i + capturas.length) % capturas.length;
  const origen = capturas[actual].querySelector('img');
  const img = visor.querySelector('img');
  img.src = origen.src;
  img.alt = origen.alt;
  visor.querySelector('figcaption').textContent = `${capturas[actual].innerText.trim()} · ${actual + 1} de ${capturas.length}`;
}
capturas.forEach((b, i) => b.addEventListener('click', () => { ver(i); visor.showModal(); }));
visor.addEventListener('click', (e) => {
  const mover = e.target.closest('[data-mover]');
  if (mover) ver(actual + Number(mover.dataset.mover));
  else if (!e.target.closest('figure img')) visor.close();
});
visor.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') ver(actual - 1);
  if (e.key === 'ArrowRight') ver(actual + 1);
});

document.querySelector('[data-compartir]').addEventListener('click', async (e) => {
  const texto = e.currentTarget.querySelector('span');
  const url = 'https://mausfit.github.io/';
  try {
    if (navigator.share) return await navigator.share({ title: 'MausFit', url });
    await navigator.clipboard.writeText(url);
    texto.textContent = 'Enlace copiado';
  } catch (error) {
    if (error.name === 'AbortError') return; // ha cerrado el menú de compartir
    texto.textContent = 'No se ha podido copiar';
  }
  setTimeout(() => { texto.textContent = 'Compartir'; }, 2500);
});
