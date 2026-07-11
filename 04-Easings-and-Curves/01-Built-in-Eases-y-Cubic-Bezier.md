# Módulo 04 — Lección 01: Easings Integrados y Curvas Bézier

> **Nivel**: 2 (Intermedio)  
> **Referencia Oficial**: [Easings -> Built-in eases & Cubic Bézier](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Entender el "porqué" matemático del *Easing* (tasa de cambio en el tiempo) y cómo humaniza el movimiento artificial en interfaces web.
2. Dominar la nomenclatura de las curvas integradas (`in`, `out`, `inOut` combinadas con `Quad`, `Cubic`, `Expo`, `Elastic`, `Bounce`).
3. Construir curvas de aceleración a medida con `cubicBezier(x1, y1, x2, y2)`.

---

## 📈 2. El "Porqué" del Easing: Física y Percepción Visual

En el mundo físico, los objetos rara vez comienzan o se detienen a una velocidad constante instantánea. Tienen inercia y fricción.
- **`in` (Aceleración)**: El movimiento empieza lento y cobra velocidad.
- **`out` (Desaceleración — RECOMENDADO EN UI)**: El movimiento entra rápido a la pantalla y se frena suavemente al llegar a su destino. Es el patrón más placentero para menús, modales y tarjetas.
- **`inOut`**: Acelera al inicio y desacelera al final.

---

## 📋 3. Sintaxis de Curvas Bézier en v4

Si las curvas integradas no coinciden con el manual de marca de diseño, Anime.js v4 permite importar funciones Bézier exactas:
```javascript
import { animate, cubicBezier } from 'animejs';

animate('.tarjeta', {
  translateX: 300,
  duration: 1000,
  // Curva personalizada estilo Apple Material
  easing: cubicBezier(0.25, 1, 0.5, 1)
});
```
