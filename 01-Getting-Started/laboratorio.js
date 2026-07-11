/**
 * ============================================================================
 * MÓDULO 01 — LABORATORIO DE INSTALACIÓN E IMPORTACIONES
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 01 inicializado.');

  initVanillaDemo();
  initSimuladorReact();
});

/**
 * Demostración 1: Selección en Vanilla JS y animación en cadena
 * ¿Por qué? Te permite comprobar cómo Anime.js v4 maneja selectores de grupo y clases CSS.
 */
function initVanillaDemo() {
  const btn = document.getElementById('btn-run-vanilla');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: '.caja-vanilla',
        translateX: [0, 150, 0],
        rotate: [0, 180, 0],
        duration: 1600,
        // Escalonamos cada caja por 150 milisegundos
        delay: window.anime.stagger(150),
        easing: 'easeInOutQuad',
        begin: () => logMod01('Vanilla JS -> Iniciando secuencia escalonada'),
        complete: () => logMod01('Vanilla JS -> Secuencia completada')
      });
    }
  });
}

/**
 * Demostración 2: Simulador de Ciclo de Vida de React (Montaje / Desmontaje)
 * ¿Por qué? Te muestra en vivo por qué es vital pausar la animación cuando un componente se desmonta.
 */
function initSimuladorReact() {
  const btnMontar = document.getElementById('btn-montar-react');
  const btnDesmontar = document.getElementById('btn-desmontar-react');
  const zonaReact = document.getElementById('zona-react-demo');

  let animacionReactActual = null;

  btnMontar?.addEventListener('click', () => {
    zonaReact.innerHTML = `
      <div id="caja-react" class="box-demo" style="background: linear-gradient(135deg, #61dafb, #21a1f1); width: 80px; height: 80px;"></div>
    `;
    const cajaReact = document.getElementById('caja-react');

    if (window.anime) {
      animacionReactActual = window.anime({
        targets: cajaReact,
        translateY: [-60, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod01('Simulador React -> Componente montado y animado')
      });
    }
  });

  btnDesmontar?.addEventListener('click', () => {
    if (animacionReactActual) {
      // LIMPIEZA CRÍTICA: Pausamos la animación en curso antes de destruir el nodo DOM
      animacionReactActual.pause();
      logMod01('Simulador React -> Animación pausada y liberada en memoria (Cleanup)');
    }
    zonaReact.innerHTML = `<p style="color: var(--text-dim);">Componente desmontado.</p>`;
  });
}

function logMod01(msg) {
  const consola = document.getElementById('consola-mod01');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 01] ${msg}`;
  consola.prepend(li);
}
