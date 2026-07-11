/**
 * ============================================================================
 * MÓDULO 08 — LABORATORIO DE SVG & PATHS
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 08 inicializado.');
  initLineDrawing();
  initMotionPathDemo();
});

/**
 * Ejemplo 1: Trazado de Icono Vectorial SVG (Line Drawing)
 * ¿Por qué? Te enseña cómo animar stroke-dashoffset de forma imperativa sobre paths vectoriales.
 */
function initLineDrawing() {
  const btn = document.getElementById('btn-run-draw');
  const pathCheck = document.querySelector('#svg-check path');

  if (!btn || !pathCheck) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      // Calculamos la longitud real del trazo SVG
      const l = pathCheck.getTotalLength();
      pathCheck.style.strokeDasharray = l;
      pathCheck.style.strokeDashoffset = l;

      window.anime({
        targets: pathCheck,
        strokeDashoffset: [l, 0],
        duration: 1400,
        easing: 'easeInOutCubic',
        begin: () => logMod08('Line Drawing -> Dibujando trazo vectorial desde 0 a 100%'),
        complete: () => logMod08('Line Drawing -> Icono completado en pantalla')
      });
    }
  });
}

/**
 * Ejemplo 2: Animación por Ruta en Curva (SVG Motion Path)
 */
function initMotionPathDemo() {
  const btn = document.getElementById('btn-run-path');
  const pathGuia = document.querySelector('#ruta-curva');
  const satelite = document.getElementById('satelite-svg');

  if (!btn || !pathGuia || !satelite) return;

  btn.addEventListener('click', () => {
    if (window.anime && window.anime.path) {
      const p = window.anime.path('#ruta-curva');
      window.anime({
        targets: satelite,
        translateX: p('x'),
        translateY: p('y'),
        rotate: p('angle'),
        duration: 2600,
        easing: 'easeInOutQuad',
        begin: () => logMod08('Motion Path -> Satélite siguiendo la curva SVG y rotando')
      });
    }
  });
}

function logMod08(msg) {
  const consola = document.getElementById('consola-mod08');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 08] ${msg}`;
  consola.prepend(li);
}
