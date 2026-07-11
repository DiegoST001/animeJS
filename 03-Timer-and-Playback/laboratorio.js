/**
 * ============================================================================
 * MÓDULO 03 — LABORATORIO DE TIMER & PLAYBACK SETTINGS
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 03 inicializado.');

  initControlReproductor();
  initStopMotionDemo();
});

/**
 * Ejemplo 1: Reproductor Multimedia con Control en Vivo (Play, Pause, Restart, Seek)
 * ¿Por qué? Demuestra el control total que ofrece Anime.js v4 sobre el tiempo de ejecución.
 */
function initControlReproductor() {
  const caja = document.getElementById('caja-reproductor');
  const btnPlay = document.getElementById('btn-play');
  const btnPause = document.getElementById('btn-pause');
  const btnRestart = document.getElementById('btn-restart');
  const sliderSeek = document.getElementById('slider-seek');

  if (!caja || !btnPlay) return;

  let anim = null;

  if (window.anime) {
    anim = window.anime({
      targets: caja,
      translateX: [0, 400],
      rotate: '2turn',
      duration: 3000,
      autoplay: false,
      easing: 'easeInOutCubic',
      update: (inst) => {
        // Actualizamos la barra deslizante con el progreso real (0 a 100)
        if (sliderSeek) {
          sliderSeek.value = inst.progress;
        }
      }
    });
  }

  btnPlay.addEventListener('click', () => {
    anim?.play();
    logMod03('Reproductor -> play() ejecutado');
  });

  btnPause.addEventListener('click', () => {
    anim?.pause();
    logMod03(`Reproductor -> pause() en progreso: ${anim?.progress.toFixed(1)}%`);
  });

  btnRestart.addEventListener('click', () => {
    anim?.restart();
    logMod03('Reproductor -> restart() ejecutado desde 0ms');
  });

  sliderSeek?.addEventListener('input', (e) => {
    if (anim) {
      // Calculamos el tiempo exacto basado en el porcentaje del slider
      const targetTime = (e.target.value / 100) * anim.duration;
      anim.seek(targetTime);
      logMod03(`Reproductor -> seek() saltando a ${Math.round(targetTime)}ms`);
    }
  });
}

/**
 * Ejemplo 2: Comparativa de frameRate normal (60 FPS) vs Retro Stop-Motion (12 FPS)
 */
function initStopMotionDemo() {
  const btn = document.getElementById('btn-stopmotion');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '#caja-retro',
        translateX: [0, 300, 0],
        duration: 2400,
        // Limitar los refrescos visuales a 12 FPS crea una estética retro de animación cuadro a cuadro
        frameRate: 12,
        easing: 'linear',
        begin: () => logMod03('Stop-Motion -> Animando a 12 fotogramas por segundo')
      });
    }
  });
}

function logMod03(msg) {
  const consola = document.getElementById('consola-mod03');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 03] ${msg}`;
  consola.prepend(li);
}
