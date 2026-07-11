/**
 * ============================================================================
 * MÓDULO 16 — PROYECTO FINAL MASTERCLASS (INTEGRACIÓN GLOBAL V4)
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 16 (Masterclass Final) inicializado.');

  initFondoCanvasGenerativo();
  initMasterTimeline();
  initTarjetasDraggableSpring();
});

/**
 * 1. Fondo Generativo en Canvas 2D animando un objeto puro de estado JS
 * ¿Por qué? Crea una atmósfera inmersiva sin sobrecargar el DOM de elementos flotantes.
 */
function initFondoCanvasGenerativo() {
  const canvas = document.getElementById('canvas-hero-bg');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth || 1000;
  canvas.height = 320;

  const particulas = Array.from({ length: 18 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radio: Math.random() * 4 + 2,
    alpha: Math.random() * 0.5 + 0.2
  }));

  function renderParticulas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particulas.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 71, 87, ${p.alpha})`;
      ctx.fill();
    });
  }

  if (window.anime) {
    window.anime({
      targets: particulas,
      y: (el) => el.y - window.anime.random(30, 80),
      alpha: [0.2, 0.7, 0.2],
      duration: () => window.anime.random(2500, 4500),
      loop: true,
      direction: 'alternate',
      easing: 'easeInOutQuad',
      update: renderParticulas
    });
  }
}

/**
 * 2. Orquestador Maestro (Timeline) para la entrada cinematográfica del Hero
 * ¿Por qué? Conecta cabecera, titular tipográfico, botones y tarjetas en una sola secuencia coherente.
 */
function initMasterTimeline() {
  const btnReplay = document.getElementById('btn-replay-master');

  let tl = null;

  if (window.anime && window.anime.timeline) {
    tl = window.anime.timeline({
      easing: 'easeOutExpo',
      duration: 800
    });

    tl.add({
      targets: '.hero-badge-final',
      translateY: [-20, 0],
      opacity: [0, 1]
    })
    .add({
      targets: '.hero-titular-final',
      translateY: [35, 0],
      opacity: [0, 1]
    }, '-=500')
    .add({
      targets: '.hero-subtitular-final',
      translateY: [25, 0],
      opacity: [0, 1]
    }, '-=500')
    .add({
      targets: '.card-final-item',
      scale: [0.85, 1],
      opacity: [0, 1],
      translateY: [30, 0],
      delay: window.anime.stagger(120),
      easing: 'spring(1, 80, 10, 0)'
    }, '-=400');
  }

  btnReplay?.addEventListener('click', () => {
    tl?.restart();
    logMod16('Masterclass -> Reproduciendo Timeline global desde el inicio');
  });
}

/**
 * 3. Tarjetas Interactivas con elevación táctil e inercia física
 */
function initTarjetasDraggableSpring() {
  const tarjetas = document.querySelectorAll('.card-final-item');

  tarjetas.forEach((tarjeta, idx) => {
    tarjeta.addEventListener('mouseenter', () => {
      if (window.anime) {
        window.anime({
          targets: tarjeta,
          translateY: -8,
          scale: 1.03,
          duration: 350,
          easing: 'spring(1, 80, 10, 0)'
        });
      }
    });

    tarjeta.addEventListener('mouseleave', () => {
      if (window.anime) {
        window.anime({
          targets: tarjeta,
          translateY: 0,
          scale: 1,
          duration: 450,
          easing: 'spring(1, 80, 10, 0)'
        });
      }
    });
  });
}

function logMod16(msg) {
  const consola = document.getElementById('consola-mod16');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MASTERCLASS] ${msg}`;
  consola.prepend(li);
}
