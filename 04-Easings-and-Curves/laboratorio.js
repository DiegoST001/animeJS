/**
 * ============================================================================
 * MÓDULO 04 — LABORATORIO DE EASINGS & FÍSICA SPRING
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 04 inicializado.');
  initCarreraDeEasings();
  initSpringInspector();
});

/**
 * Ejemplo 1: Carrera Simultánea de Easings
 * ¿Por qué? Te permite ver en vivo cómo el mismo recorrido y duración producen sensaciones opuestas.
 */
function initCarreraDeEasings() {
  const btn = document.getElementById('btn-run-carrera');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      // 1. Lineal (Velocidad constante y robótica)
      window.anime({
        targets: '#track-linear',
        translateX: [0, 500],
        duration: 1600,
        easing: 'linear'
      });

      // 2. easeOutQuad (Desaceleración suave para UI)
      window.anime({
        targets: '#track-quad',
        translateX: [0, 500],
        duration: 1600,
        easing: 'easeOutQuad'
      });

      // 3. Spring (Rebote elástico y orgánico)
      window.anime({
        targets: '#track-spring',
        translateX: [0, 500],
        duration: 1600,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod04('Carrera -> Lanzando las 3 pistas en paralelo')
      });
    }
  });
}

/**
 * Ejemplo 2: Simulador interactivo de amortiguación Spring
 */
function initSpringInspector() {
  const btnRigido = document.getElementById('btn-spring-rigido');
  const btnSuave = document.getElementById('btn-spring-suave');
  const bola = document.getElementById('bola-spring');

  btnRigido?.addEventListener('click', () => {
    if (window.anime && bola) {
      window.anime({
        targets: bola,
        translateX: [0, 380, 0],
        duration: 1400,
        // Rigidez alta (95) y poca amortiguación (8) = Gran rebote rápido
        easing: 'spring(1, 95, 8, 0)',
        begin: () => logMod04('Spring Rígido -> spring(1, 95, 8, 0) ejecutado')
      });
    }
  });

  btnSuave?.addEventListener('click', () => {
    if (window.anime && bola) {
      window.anime({
        targets: bola,
        translateX: [0, 380, 0],
        duration: 1400,
        // Rigidez suave (40) y amortiguación alta (20) = Aterrizaje sedoso sin oscilar
        easing: 'spring(1, 40, 20, 0)',
        begin: () => logMod04('Spring Suave -> spring(1, 40, 20, 0) ejecutado')
      });
    }
  });
}

function logMod04(msg) {
  const consola = document.getElementById('consola-mod04');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 04] ${msg}`;
  consola.prepend(li);
}
