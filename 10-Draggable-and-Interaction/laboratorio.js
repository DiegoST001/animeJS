/**
 * ============================================================================
 * MÓDULO 10 — LABORATORIO DE DRAGGABLE AND INTERACTION
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 10 inicializado.');
  initDraggableSimulador();
});

/**
 * Simulador Pedagógico Interactivo de Arrastre Táctil y Slider Horizontal
 * ¿Por qué? Te permite experimentar tanto con el arrastre libre 2D con inercia como con restricciones axiales.
 */
function initDraggableSimulador() {
  const tarjetaLibre = document.getElementById('caja-drag-libre');
  const sliderX = document.getElementById('thumb-slider-x');

  if (!tarjetaLibre || !sliderX) return;

  // Implementación pedagógica interactiva con eventos de mouse y física Anime.js
  configurarArrastreInteractivo(tarjetaLibre, false);
  configurarArrastreInteractivo(sliderX, true);
}

function configurarArrastreInteractivo(elemento, soloEjeX) {
  let presionado = false;
  let offsetX = 0;
  let offsetY = 0;

  elemento.addEventListener('mousedown', (e) => {
    presionado = true;
    offsetX = e.clientX - elemento.offsetLeft;
    offsetY = e.clientY - elemento.offsetTop;

    // Efecto visual de elevación táctil (Grab)
    if (window.anime) {
      window.anime({
        targets: elemento,
        scale: 1.08,
        duration: 200,
        easing: 'easeOutQuad'
      });
    }
    logMod10(`onGrab -> Elemento [${elemento.id}] presionado y elevado`);
  });

  document.addEventListener('mousemove', (e) => {
    if (!presionado) return;

    let nuevoX = e.clientX - offsetX;
    elemento.style.left = `${nuevoX}px`;

    if (!soloEjeX) {
      let nuevoY = e.clientY - offsetY;
      elemento.style.top = `${nuevoY}px`;
    }
  });

  document.addEventListener('mouseup', () => {
    if (!presionado) return;
    presionado = false;

    // Efecto de retorno físico al soltar (Release)
    if (window.anime) {
      window.anime({
        targets: elemento,
        scale: 1,
        duration: 400,
        easing: 'spring(1, 80, 10, 0)'
      });
    }
    logMod10(`onRelease -> Elemento [${elemento.id}] soltado con resorte Spring`);
  });
}

function logMod10(msg) {
  const consola = document.getElementById('consola-mod10');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 10] ${msg}`;
  consola.prepend(li);
}
