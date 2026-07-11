# Módulo 04 — Lección 02: Física Elástica (Spring Physics), Steps e Irregular

> **Nivel**: 2 (Intermedio)  
> **Referencia Oficial**: [Easings -> Spring & Steps](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar los 4 parámetros del motor físico `spring(mass, stiffness, damping, velocity)`.
2. Comprender por qué las animaciones basadas en resortes no tienen una duración fija en segundos, sino que terminan cuando la energía cinética se disipa.
3. Utilizar `steps(numberOfSteps)` para animaciones de spritesheet y efectos escalonados retro.

---

## 🌀 2. Anatomía de `spring(mass, stiffness, damping, velocity)`

A diferencia de las curvas Bézier, el resorte calcula una ecuación de movimiento armónico amortiguado:

| Parámetro | Significado Físico | Rango Recomendado | ¿Qué produce visualmente? |
| :--- | :--- | :--- | :--- |
| **`mass` (Masa)** | Peso del objeto animado | `1` a `10` | A mayor masa, mayor inercia y rebotes más largos y lentos. |
| **`stiffness` (Rigidez)** | Tensión del resorte | `1` a `100` | Un resorte rígido (80-100) reacciona rapidísimo y con firmeza. |
| **`damping` (Amortiguación)** | Fricción del aire | `1` a `30` | Si es bajo (5-10), rebota mucho. Si es alto (20-30), se frena sin oscilar. |
| **`velocity` (Velocidad)** | Impulso inicial | `0` a `10` | Fuerza que lanza el objeto al arrancar. |

---

## 💻 3. Ejemplo Práctico: Resorte Realista vs. Spritesheet con Steps

```javascript
import { animate, spring, steps } from 'animejs';

// 1. Botón con física táctil natural (Spring)
animate('#btn-resorte', {
  scale: [0.9, 1],
  easing: spring(1, 80, 10, 0)
});

// 2. Animación de personaje retro en 8 cuadros (Steps)
animate('.personaje-sprite', {
  backgroundPositionX: '-640px',
  duration: 800,
  easing: steps(8), // Salta exactamente de un cuadro al siguiente en 8 pasos
  loop: true
});
```
