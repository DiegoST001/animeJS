# Módulo 08 — Lección 01: SVG Morphing (`morphTo`) y Trazado (`createDrawable`)

> **Nivel**: 4 (Avanzado / Experto)  
> **Referencia Oficial**: [SVG -> morphTo & createDrawable](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar la transformación fluida entre dos formas geométricas vectoriales usando `morphTo(pathSelector)`.
2. Comprender por qué las formas SVG deben tener una cantidad de puntos compatible o dejar que el motor normalice los vértices.
3. Crear el efecto clásico de dibujo de firmas e iconos en vivo mediante `createDrawable`.

---

## ✏️ 2. El "Porqué" de `createDrawable` (Trazados Lineales)

En SVG, el efecto de "dibujar con lápiz en vivo" se logra manipulando `stroke-dasharray` y `stroke-dashoffset`. En CSS tradicional, tienes que medir la longitud exacta con JavaScript (`path.getTotalLength()`) y escribir código verboso.

**Anime.js v4 lo automatiza con `createDrawable()`**: calcula la longitud del trazo automáticamente y expone una propiedad animable limpia de `0` a `1` (o de `0%` a `100%`).

---

## 💻 3. Ejemplo Práctico: Morphing y Dibujo

```javascript
import { animate, morphTo, createDrawable } from 'animejs';

// 1. Morphing de un círculo a una estrella
animate('#svg-circulo', {
  d: morphTo('#svg-estrella'),
  duration: 1400,
  easing: 'easeInOutCubic'
});

// 2. Dibujo en vivo de un icono vectorial
const trazo = createDrawable('#icono-check');
animate(trazo, {
  draw: [0, 1], // Dibuja de 0% a 100% de la longitud
  duration: 1200,
  easing: 'easeOutExpo'
});
```
