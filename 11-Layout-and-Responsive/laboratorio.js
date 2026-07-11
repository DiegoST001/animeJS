/**
 * ============================================================================
 * MÓDULO 11 — LABORATORIO DE LAYOUT & RESPONSIVE (FLIP & LAYOUT STATES)
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 11 inicializado.');
  initFlipLayoutSwitcher();
});

/**
 * Switcher Interactivo Grid <-> Lista con Técnica FLIP
 * ¿Por qué? Te demuestra cómo medir rectángulos (getBoundingClientRect) e interpolar deltas inversos.
 */
function initFlipLayoutSwitcher() {
  const btnToggle = document.getElementById('btn-toggle-grid');
  const contenedor = document.getElementById('flip-container');

  if (!btnToggle || !contenedor) return;

  btnToggle.addEventListener('click', () => {
    const items = Array.from(contenedor.querySelectorAll('.flip-item'));

    // PASO 1 (First): Medimos las posiciones iniciales de cada ítem
    const iniciales = items.map(el => el.getBoundingClientRect());

    // PASO 2 (Last): Mutamos el layout CSS (mutación estructural inmediata)
    contenedor.classList.toggle('modo-lista');

    // PASO 3 & 4 (Invert & Play): Calculamos el delta y animamos el retorno hacia (0, 0)
    items.forEach((item, idx) => {
      const initRect = iniciales[idx];
      const finalRect = item.getBoundingClientRect();

      const deltaX = initRect.left - finalRect.left;
      const deltaY = initRect.top - finalRect.top;

      if (window.anime) {
        window.anime({
          targets: item,
          translateX: [deltaX, 0],
          translateY: [deltaY, 0],
          duration: 700,
          easing: 'spring(1, 80, 10, 0)'
        });
      }
    });

    logMod11(`Técnica FLIP -> Transición ejecutada (${contenedor.classList.contains('modo-lista') ? 'Lista' : 'Grid'})`);
  });
}

function logMod11(msg) {
  const consola = document.getElementById('consola-mod11');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 11] ${msg}`;
  consola.prepend(li);
}
