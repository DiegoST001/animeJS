/**
 * ============================================================================
 * MÓDULO 07 — LABORATORIO DE ANIMATABLE OBJECTS & ESTADO JS
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 07 inicializado.');
  initContadoresFinancieros();
  initCanvasDemo();
});

/**
 * Ejemplo 1: Dashboard de Contadores SaaS (Animación de Objeto Puro JS)
 * ¿Por qué? Te demuestra cómo animar variables de negocio sin tocar el DOM en los cálculos.
 */
function initContadoresFinancieros() {
  const btn = document.getElementById('btn-run-contadores');
  const lblIngresos = document.getElementById('lbl-ingresos');
  const lblClientes = document.getElementById('lbl-clientes');
  const lblRetencion = document.getElementById('lbl-retencion');

  if (!btn) return;

  btn.addEventListener('click', () => {
    // Objeto JS en memoria (Puro)
    const metricas = { ingresos: 0, clientes: 0, retencion: 0 };

    if (window.anime) {
      window.anime({
        targets: metricas,
        ingresos: 485900,
        clientes: 1420,
        retencion: 98.4,
        duration: 2200,
        easing: 'easeOutExpo',
        update: () => {
          lblIngresos.textContent = `$${Math.round(metricas.ingresos).toLocaleString()}`;
          lblClientes.textContent = `${Math.round(metricas.clientes).toLocaleString()}`;
          lblRetencion.textContent = `${metricas.retencion.toFixed(1)}%`;
        },
        begin: () => logMod07('Contadores -> Interpola de 0 a $485,900 en objeto JS'),
        complete: () => logMod07('Contadores -> Valores financieros finales alcanzados')
      });
    }
  });
}

/**
 * Ejemplo 2: Animación de Objeto de Geometría sobre un Lienzo Canvas 2D HTML5
 */
function initCanvasDemo() {
  const canvas = document.getElementById('canvas-demo');
  const btn = document.getElementById('btn-run-canvas');
  if (!canvas || !btn) return;

  const ctx = canvas.getContext('2d');
  const bolaObj = { x: 40, y: 60, radio: 15 };

  function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(bolaObj.x, bolaObj.y, bolaObj.radio, 0, Math.PI * 2);
    ctx.fillStyle = '#ff4757';
    ctx.fill();
  }

  dibujar();

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: bolaObj,
        x: [40, 360, 40],
        radio: [15, 32, 15],
        duration: 1800,
        easing: 'spring(1, 80, 10, 0)',
        update: dibujar,
        begin: () => logMod07('Canvas -> Animando coordenadas (x, radio) en Canvas 2D')
      });
    }
  });
}

function logMod07(msg) {
  const consola = document.getElementById('consola-mod07');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 07] ${msg}`;
  consola.prepend(li);
}
