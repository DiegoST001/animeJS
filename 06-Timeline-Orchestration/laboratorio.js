/**
 * ============================================================================
 * MÓDULO 06 — LABORATORIO DE TIMELINE ORCHESTRATION
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 06 inicializado.');
  initTimelineOrquestador();
});

/**
 * Ejemplo 1: Orquestador Cinematográfico con Offsets de Solapamiento ('-=500')
 * ¿Por qué? Te demuestra cómo una secuencia se siente conectada y fluida al superponer el tiempo.
 */
function initTimelineOrquestador() {
  const btnPlay = document.getElementById('btn-tl-play');
  const btnRestart = document.getElementById('btn-tl-restart');

  if (!btnPlay) return;

  let tl = null;

  if (window.anime && window.anime.timeline) {
    // En CDN v3/v4 se crea con anime.timeline()
    tl = window.anime.timeline({
      autoplay: false,
      easing: 'easeOutExpo',
      duration: 900
    });

    tl.add({
      targets: '#step-1',
      translateY: [-40, 0],
      opacity: [0, 1],
      begin: () => logMod06('Timeline -> Paso 1 (Header) entrando')
    })
    // Solapamos la entrada del paso 2 en -500ms
    .add({
      targets: '#step-2',
      translateX: [-40, 0],
      opacity: [0, 1],
      begin: () => logMod06('Timeline -> Paso 2 (Imagen) entrando con offset -500ms')
    }, '-=500')
    // Solapamos el paso 3 en -500ms
    .add({
      targets: '#step-3',
      scale: [0.8, 1],
      opacity: [0, 1],
      begin: () => logMod06('Timeline -> Paso 3 (Botón CTA) entrando con offset -500ms')
    }, '-=500');
  }

  btnPlay.addEventListener('click', () => {
    if (tl) {
      tl.play();
      logMod06('Timeline -> Reproduciendo secuencia orquestada');
    }
  });

  btnRestart.addEventListener('click', () => {
    if (tl) {
      tl.restart();
      logMod06('Timeline -> Reiniciando secuencia desde el origen 0ms');
    }
  });
}

function logMod06(msg) {
  const consola = document.getElementById('consola-mod06');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 06] ${msg}`;
  consola.prepend(li);
}
