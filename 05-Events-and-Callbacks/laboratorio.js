/**
 * ============================================================================
 * MÓDULO 05 — LABORATORIO DE EVENTS & CALLBACKS
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 05 inicializado.');

  initBarraProgresoCallbacks();
  initSimuladorScroll();
});

/**
 * Ejemplo 1: Barra de Carga Sincronizada con Callbacks (begin, update, complete)
 * ¿Por qué? Te demuestra cómo actualizar texto numérico y estilos del DOM en cada fotograma.
 */
function initBarraProgresoCallbacks() {
  const btn = document.getElementById('btn-run-callbacks');
  const barra = document.getElementById('barra-visual');
  const textoPorcentaje = document.getElementById('texto-porcentaje');
  const textoEstado = document.getElementById('texto-estado');

  if (!btn || !barra) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: barra,
        width: ['0%', '100%'],
        duration: 2600,
        easing: 'easeInOutQuad',
        begin: () => {
          textoEstado.textContent = 'Estado: CARGANDO RECURSOS...';
          logMod05('Callback begin -> Animación iniciada en 0%');
        },
        update: (anim) => {
          // Sincronizamos el progreso numérico redondeado
          textoPorcentaje.textContent = `${Math.round(anim.progress)}%`;
        },
        complete: () => {
          textoEstado.textContent = 'Estado: ¡COMPLETADO!';
          logMod05('Callback complete -> Carga finalizada al 100%');
        }
      });
    }
  });
}

/**
 * Ejemplo 2: Simulador de Sincronización al Scroll (onScroll / seek)
 */
function initSimuladorScroll() {
  const sliderScroll = document.getElementById('slider-simulador-scroll');
  const elementoScroll = document.getElementById('caja-scroll-sync');

  if (!sliderScroll || !elementoScroll) return;

  let animScroll = null;

  if (window.anime) {
    animScroll = window.anime({
      targets: elementoScroll,
      translateX: [0, 360],
      rotate: [0, 360],
      scale: [1, 1.4],
      duration: 1000,
      autoplay: false,
      easing: 'linear'
    });
  }

  sliderScroll.addEventListener('input', (e) => {
    if (animScroll) {
      const porcentaje = e.target.value / 100;
      animScroll.seek(porcentaje * animScroll.duration);
      logMod05(`onScroll -> Sincronizado a ${Math.round(porcentaje * 100)}% del scroll`);
    }
  });
}

function logMod05(msg) {
  const consola = document.getElementById('consola-mod05');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 05] ${msg}`;
  consola.prepend(li);
}
