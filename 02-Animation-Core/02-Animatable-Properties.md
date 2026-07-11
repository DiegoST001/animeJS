# Módulo 02 — Lección 02: Propiedades Animables (CSS, Transforms & Atributos)

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [Animation -> Animatable properties](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Diferenciar la animación de propiedades CSS computadas (`opacity`, `backgroundColor`) frente a transformaciones por hardware (`translateX`, `rotate`, `scale`).
2. Comprender por qué **siempre** debes priorizar `transform` sobre propiedades de layout (`left`, `top`, `margin`).
3. Animar atributos de etiquetas HTML/SVG directos (como `value` en inputs o `cx` en círculos).

---

## 🚀 2. El "Porqué" del Rendimiento: Transformaciones vs. Layout

En los motores de renderizado web, animar propiedades como `width`, `height`, `left` o `top` obliga al navegador a recalcular la geometría de toda la página en cada fotograma (**Reflow/Layout Churn**), lo cual destruye el rendimiento.

**Anime.js v4 te permite escribir transformaciones de forma nativa:**
- En lugar de `left: 100`, escribes `translateX: 100`.
- El motor aplica `transform: translate3d(...)` por debajo, delegando el movimiento a la GPU del dispositivo sin causar reflows.

---

## 📋 3. Catálogo de Propiedades Transform en v4

```javascript
anime({
  targets: '.elemento',
  translateX: 250,        // Mover horizontalmente (px)
  translateY: -50,        // Mover verticalmente (px)
  translateZ: 100,        // Profundidad 3D (px)
  rotate: '1turn',        // Rotación 2D (grados, turn, rad)
  rotateX: 45,            // Rotación eje X 3D
  scale: 1.25,            // Escalado proporcional (1 = 100%)
  scaleX: [1, 1.5],       // Estirar en eje X
  skewX: 15               // Sesgo horizontal
});
```
