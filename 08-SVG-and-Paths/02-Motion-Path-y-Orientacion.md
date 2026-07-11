# Módulo 08 — Lección 02: Animación por Rutas Vectoriales (`createMotionPath`)

> **Nivel**: 4 (Avanzado / Experto)  
> **Referencia Oficial**: [SVG -> createMotionPath](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Animar cualquier elemento DOM o SVG para que siga el recorrido exacto de una curva vectorial utilizando `createMotionPath(pathSelector)`.
2. Comprender por qué es clave activar el parámetro de auto-orientación en curvas complejas para que el objeto gire apuntando hacia la dirección de avance.

---

## 🛤️ 2. El "Porqué" de `createMotionPath`

Crear un objeto que se mueve en círculos, ondas sinusoidales o trayectorias irregulares usando solo matemáticas trigonométricas en JavaScript es sumamente complejo y difícil de ajustar en diseño.
Con **`createMotionPath`**, simplemente dibujas tu ruta en Adobe Illustrator o Figma, copias la etiqueta `<path>` en tu HTML y le dices a Anime.js que guíe tu elemento por esa ruta.

---

## 💻 3. Implementación Estándar en v4

```javascript
import { animate, createMotionPath } from 'animejs';

// 1. Convertimos el path SVG en un controlador de movimiento
const ruta = createMotionPath('#curva-guia');

// 2. Animamos el elemento para que siga la ruta
animate('.cohete', {
  translateX: ruta.x,
  translateY: ruta.y,
  rotate: ruta.angle, // Auto-orienta el cohete hacia la curva
  duration: 4000,
  loop: true,
  easing: 'linear'
});
```
