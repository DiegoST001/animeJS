/**
 * ============================================================================
 * MÓDULO 12 — LABORATORIO DE SCOPE & CONTEXT
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 12 inicializado.');
  initScopeAislamiento();
});

/**
 * Simulador de Aislamiento por Scope en Widgets
 * ¿Por qué? Te demuestra en vivo cómo una animación para '.caja-widget' solo afecta al contenedor raíz asignado.
 */
function initScopeAislamiento() {
  const btnWidgetA = document.getElementById('btn-anim-widget-a');
  const btnWidgetB = document.getElementById('btn-anim-widget-b');
  const btnRevert = document.getElementById('btn-revert-todo');

  btnWidgetA?.addEventListener('click', () => {
    // Aislamiento al contenedor Widget A
    const cajasA = document.querySelectorAll('#widget-a .caja-comun');
    if (window.anime) {
      window.anime({
        targets: cajasA,
        translateX: [0, 150, 0],
        rotate: '1turn',
        duration: 1200,
        easing: 'easeInOutQuad',
        begin: () => logMod12('Scope A -> Animando EXCLUSIVAMENTE .caja-comun en Widget A')
      });
    }
  });

  btnWidgetB?.addEventListener('click', () => {
    // Aislamiento al contenedor Widget B
    const cajasB = document.querySelectorAll('#widget-b .caja-comun');
    if (window.anime) {
      window.anime({
        targets: cajasB,
        scale: [1, 1.35, 1],
        duration: 1000,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod12('Scope B -> Animando EXCLUSIVAMENTE .caja-comun en Widget B')
      });
    }
  });

  btnRevert?.addEventListener('click', () => {
    // Limpieza total y restauración de estilos en línea
    document.querySelectorAll('.caja-comun').forEach(el => {
      el.style.transform = '';
    });
    logMod12('Revert -> Estilos en línea limpios y memoria liberada');
  });
}

function logMod12(msg) {
  const consola = document.getElementById('consola-mod12');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 12] ${msg}`;
  consola.prepend(li);
}
