/**
 * ============================================================================
 * MÓDULO 14 — LABORATORIO DE WAAPI & ENGINE CONTROL
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 14 inicializado.');
  initEngineControlDemo();
});

/**
 * Simulador de Control Global del Engine (suspend / resume)
 * ¿Por qué? Te demuestra cómo detener o reanudar de golpe todas las instancias en curso.
 */
function initEngineControlDemo() {
  const btnLanzar = document.getElementById('btn-lanzar-todo');
  const btnSuspend = document.getElementById('btn-suspend-engine');
  const btnResume = document.getElementById('btn-resume-engine');

  let animacionesActivas = [];

  btnLanzar?.addEventListener('click', () => {
    if (window.anime) {
      animacionesActivas = [
        window.anime({ targets: '#gpu-box-1', translateX: [0, 360], rotate: '2turn', duration: 3000, loop: true, alternate: true }),
        window.anime({ targets: '#gpu-box-2', scale: [1, 1.4], duration: 1500, loop: true, alternate: true }),
        window.anime({ targets: '#gpu-box-3', translateY: [-25, 25], duration: 1200, loop: true, alternate: true })
      ];
      logMod14('Engine -> 3 animaciones concurrentes iniciadas en bucle');
    }
  });

  btnSuspend?.addEventListener('click', () => {
    animacionesActivas.forEach(anim => anim.pause());
    logMod14('Engine -> SUSPENDIDO GLOBALMENTE (0 consumo CPU)');
  });

  btnResume?.addEventListener('click', () => {
    animacionesActivas.forEach(anim => anim.play());
    logMod14('Engine -> REANUDADO GLOBALMENTE');
  });
}

function logMod14(msg) {
  const consola = document.getElementById('consola-mod14');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 14] ${msg}`;
  consola.prepend(li);
}
