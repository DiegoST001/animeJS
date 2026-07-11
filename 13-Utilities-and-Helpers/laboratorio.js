/**
 * ============================================================================
 * MÓDULO 13 — LABORATORIO DE UTILITIES & HELPERS
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 13 inicializado.');
  initMatrizStagger();
  initGeneradorRandom();
});

/**
 * Ejemplo 1: Onda Expansiva en Matriz 2D de 24 Celdas (stagger desde centro)
 * ¿Por qué? Te enseña visualmente cómo calcula el motor la distancia espacial en cuadrículas.
 */
function initMatrizStagger() {
  const btnCentro = document.getElementById('btn-onda-centro');
  const btnPrimero = document.getElementById('btn-onda-primero');

  btnCentro?.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '.celda-matriz',
        scale: [0.2, 1],
        opacity: [0.3, 1],
        translateY: [20, 0],
        delay: window.anime.stagger(60, {
          grid: [6, 4],
          from: 'center'
        }),
        duration: 800,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod13('Stagger -> Propagando onda espacial DESDE EL CENTRO')
      });
    }
  });

  btnPrimero?.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '.celda-matriz',
        scale: [0.2, 1],
        opacity: [0.3, 1],
        translateY: [20, 0],
        delay: window.anime.stagger(60, {
          grid: [6, 4],
          from: 0
        }),
        duration: 800,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod13('Stagger -> Propagando onda DESDE LA ESQUINA (índice 0)')
      });
    }
  });
}

/**
 * Ejemplo 2: Generador Aleatorio de Partículas con Helpers
 */
function initGeneradorRandom() {
  const btn = document.getElementById('btn-random-burst');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '.bola-random',
        translateX: () => window.anime.random(-150, 150),
        translateY: () => window.anime.random(-60, 60),
        scale: () => window.anime.random(5, 15) / 10,
        duration: 1200,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod13('Random Helper -> Calculando dispersión aleatoria por partícula')
      });
    }
  });
}

function logMod13(msg) {
  const consola = document.getElementById('consola-mod13');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 13] ${msg}`;
  consola.prepend(li);
}
