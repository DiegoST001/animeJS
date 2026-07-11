/**
 * ============================================================================
 * MÓDULO 02 — LABORATORIO DE ANIMATION CORE (TARGETS, PROPIEDADES Y KEYFRAMES)
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 02 inicializado.');

  initFuncionesDinamicas();
  initKeyframesDemo();
});

/**
 * Ejemplo 1: Funciones Dinámicas por índice (i)
 * ¿Por qué? Muestra cómo animar una colección calculando distancias únicas sin bucles manuales.
 */
function initFuncionesDinamicas() {
  const btn = document.getElementById('btn-run-dinamico');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '.barra-dinamica',
        // Calculamos la traslación dependiendo del índice (i = 0, 1, 2...)
        translateX: (el, i) => (i + 1) * 70,
        // Escala vertical variable basada en el índice
        scaleY: (el, i) => 1 + (i * 0.35),
        duration: 1200,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod02('Funciones Dinámicas -> Calculando posiciones por índice (i)')
      });
    }
  });
}

/**
 * Ejemplo 2: Property Keyframes con duraciones y easings individuales
 * ¿Por qué? Te enseña a programar secuencias multipaso complejas dentro de un mismo target.
 */
function initKeyframesDemo() {
  const btn = document.getElementById('btn-run-keyframes');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '#caja-kf',
        translateX: [
          { value: 180, duration: 600, easing: 'easeOutQuad' },
          { value: 0, duration: 800, delay: 150, easing: 'spring(1, 80, 10, 0)' }
        ],
        rotate: [
          { value: '180deg', duration: 600 },
          { value: '360deg', duration: 800, delay: 150 }
        ],
        begin: () => logMod02('Keyframes -> Ejecutando etapa 1 (traslación + rotación)'),
        complete: () => logMod02('Keyframes -> Secuencia de retorno completada')
      });
    }
  });
}

function logMod02(msg) {
  const consola = document.getElementById('consola-mod02');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 02] ${msg}`;
  consola.prepend(li);
}
