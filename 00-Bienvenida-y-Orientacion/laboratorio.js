/**
 * ============================================================================
 * MÓDULO 00 — LABORATORIO DE BIENVENIDA A ANIME.JS V4
 * Archivo pedagógico con comentarios línea a línea explicando el porqué de cada decisión
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 00 inicializado correctamente.');

  // 1. Inicializamos la Tarjeta de Ejemplo Sencillo (Demostración de Traslación y Escala)
  initEjemploSencillo();

  // 2. Inicializamos la Tarjeta de Ejemplo Intermedio (Controlador de Física Spring)
  initEjemploIntermedio();

  // 3. Inicializamos el Mini-Proyecto Práctico (Tarjeta Interactiva con Micro-Interacción)
  initProyectoPractico();
});

/**
 * EJEMPLO SENCILLO: Hola Mundo Animado en v4
 * ¿Por qué? Demuestra cómo seleccionar un nodo DOM y aplicar una transición geométrica básica.
 */
function initEjemploSencillo() {
  const caja = document.getElementById('caja-ejemplo-1');
  const btn = document.getElementById('btn-ejemplo-1');

  if (!caja || !btn) return;

  btn.addEventListener('click', () => {
    // Si la librería Anime.js está disponible globalmente:
    if (window.anime) {
      window.anime({
        targets: caja,                  // Seleccionamos el elemento DOM
        translateX: [0, 200, 0],        // Mover 200px a la derecha y regresar
        rotate: '1turn',                // Girar 360 grados exactamente
        duration: 1400,                 // Duración en milisegundos
        easing: 'easeInOutQuad',        // Suavizado cuadrático al inicio y al final
        begin: () => logEvento('Ejemplo Sencillo -> Inicio de animación'),
        complete: () => logEvento('Ejemplo Sencillo -> Animación completada')
      });
    }
  });
}

/**
 * EJEMPLO INTERMEDIO: Control de Física Realista Spring
 * ¿Por qué? Muestra la enorme superioridad de Anime.js v4 sobre CSS Transitions al simular física.
 */
function initEjemploIntermedio() {
  const bola = document.getElementById('caja-ejemplo-2');
  const btn = document.getElementById('btn-ejemplo-2');

  if (!bola || !btn) return;

  btn.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: bola,
        translateY: [-80, 0],
        scaleX: [1.3, 1],
        scaleY: [0.7, 1],
        duration: 1200,
        // Usamos una curva elástica para simular el impacto contra el suelo
        easing: 'easeOutElastic(1, .5)',
        begin: () => logEvento('Ejemplo Intermedio -> Simulación elástica iniciada'),
        complete: () => logEvento('Ejemplo Intermedio -> Bola en reposo')
      });
    }
  });
}

/**
 * PROYECTO PRÁCTICO: Tarjeta de Producto con Hover Táctil y Brillo Cinematográfico
 * ¿Por qué? Demuestra cómo se integran estas técnicas en componentes profesionales reales.
 */
function initProyectoPractico() {
  const tarjeta = document.getElementById('tarjeta-proyecto');
  const btnAccion = document.getElementById('btn-proyecto');

  if (!tarjeta || !btnAccion) return;

  btnAccion.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: tarjeta,
        scale: [1, 1.05, 1],
        rotateZ: [0, 2, -2, 0],
        duration: 900,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logEvento('Proyecto Práctico -> Micro-interacción activada')
      });
    }
  });
}

/**
 * Registra eventos en vivo en la consola visual de la página
 */
function logEvento(mensaje) {
  const consola = document.getElementById('consola-log');
  if (!consola) return;
  const li = document.createElement('li');
  const hora = new Date().toLocaleTimeString();
  li.innerHTML = `<strong>[${hora}]</strong> ${mensaje}`;
  consola.prepend(li);
}
