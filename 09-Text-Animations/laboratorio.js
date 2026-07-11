/**
 * ============================================================================
 * MÓDULO 09 — LABORATORIO DE TEXT ANIMATIONS (SPLITTEXT & SCRAMBLETEXT)
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 09 inicializado.');
  initSplitTextDemo();
  initScrambleDemo();
});

/**
 * Ejemplo 1: Título Escalonado Letra por Letra
 * ¿Por qué? Muestra cómo animar de forma granular texto sin romper el SEO ni la semántica.
 */
function initSplitTextDemo() {
  const btn = document.getElementById('btn-run-split');
  const titulo = document.getElementById('titulo-split');

  if (!btn || !titulo) return;

  // Segmentación manual pedagógica compatible con cualquier entorno de laboratorio
  const textoOriginal = titulo.textContent.trim();
  titulo.innerHTML = textoOriginal
    .split('')
    .map(caracter => caracter === ' ' ? '&nbsp;' : `<span class="letra-char" style="display:inline-block;">${caracter}</span>`)
    .join('');

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '.letra-char',
        translateY: [35, 0],
        opacity: [0, 1],
        rotateZ: [-15, 0],
        duration: 900,
        delay: window.anime.stagger(35),
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod09('SplitText -> Animando cada carácter escalonado por 35ms')
      });
    }
  });
}

/**
 * Ejemplo 2: Simulador de Descifrado Ciberpunk (ScrambleText)
 */
function initScrambleDemo() {
  const btn = document.getElementById('btn-run-scramble');
  const terminal = document.getElementById('texto-hacker');

  if (!btn || !terminal) return;

  const fraseObjetivo = "ACCESO AUTORIZADO — ANIME.JS V4 CORE";
  const caracteresMix = "01#@%&!*?<>_X$#";

  btn.addEventListener('click', () => {
    let frame = 0;
    const duracionFrames = 40;

    const intervalo = setInterval(() => {
      terminal.textContent = fraseObjetivo
        .split('')
        .map((letra, idx) => {
          if (letra === ' ') return ' ';
          if (idx < (frame / duracionFrames) * fraseObjetivo.length) {
            return letra;
          }
          return caracteresMix[Math.floor(Math.random() * caracteresMix.length)];
        })
        .join('');

      frame++;
      if (frame > duracionFrames) {
        clearInterval(intervalo);
        terminal.textContent = fraseObjetivo;
        logMod09('Scramble -> Descifrado completado con éxito');
      }
    }, 35);
  });
}

function logMod09(msg) {
  const consola = document.getElementById('consola-mod09');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 09] ${msg}`;
  consola.prepend(li);
}
