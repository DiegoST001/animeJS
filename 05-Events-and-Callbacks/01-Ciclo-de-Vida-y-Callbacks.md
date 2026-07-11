# Módulo 05 — Lección 01: Ciclo de Vida y Callbacks

> **Nivel**: 2 (Intermedio)  
> **Referencia Oficial**: [Events / Callbacks](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar los callbacks fundamentales del motor: `begin`, `update`, `complete`, `loopBegin` y `loopComplete`.
2. Comprender por qué `update` es la herramienta idónea para sincronizar UI secundaria (barras de porcentaje, contadores numéricos, sonido).
3. Escribir animaciones con manejo asíncrono y promesas (`anim.finished`).

---

## 🔄 2. El Ciclo de Vida en v4

Cada instancia de Anime.js emite señales en momentos precisos de su ejecución:

```
[begin] ──► [update en cada fotograma 60/120 FPS] ──► [loopComplete (si loop > 1)] ──► [complete]
```

### Tabla de Callbacks Principales

| Callback | Firma | ¿Cuándo se dispara? y "Porqué" |
| :--- | :--- | :--- |
| `begin` | `(anim) => {}` | Se ejecuta **una sola vez** tras el retardo (`delay`), justo en el primer fotograma visible. Ideal para mostrar elementos ocultos. |
| `update` | `(anim) => {}` | Se ejecuta en **cada fotograma** del motor. Recibe la instancia con `anim.progress` y `anim.currentTime`. |
| `complete` | `(anim) => {}` | Se ejecuta al finalizar toda la animación o todas sus repeticiones. Ideal para desencadenar el siguiente paso o limpiar estado. |
| `loopComplete` | `(anim) => {}` | Se ejecuta cada vez que el temporizador completa una vuelta de un bucle. |

---

## 💻 3. Ejemplo Práctico: Barra de Progreso Sincronizada

```javascript
anime({
  targets: '.progreso-barra',
  width: '100%',
  duration: 2500,
  easing: 'easeInOutQuad',
  begin: () => {
    document.querySelector('.estado-texto').textContent = 'Cargando recursos...';
  },
  update: (anim) => {
    // Sincronizamos el número porcentual exacto
    document.querySelector('.porcentaje-texto').textContent = `${Math.round(anim.progress)}%`;
  },
  complete: () => {
    document.querySelector('.estado-texto').textContent = '¡Carga Finalizada!';
  }
});
```
